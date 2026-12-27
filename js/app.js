(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const autoLang = () => { for (const l of navigator.languages || [navigator.language]) { const c = l.slice(0, 2).toLowerCase(); if (LANGS.includes(c)) return c; } return 'en'; };

const S = Object.assign({ lang: null, profile: 'heap', th: {}, place: 'Gangtok', coords: null, elev: '', materials: [], demo: true }, load('daju.settings', {}));
let lang = S.lang || autoLang();
const t = (k, v) => tr(lang, k, v);
const save = () => keep('daju.settings', S);
const limits = () => S.th[S.profile] || Health.PROFILES[S.profile];

const DEMO = { t: 42.5, m: 48, daysT: [42, 51, 57, 50, 48, 47, 46], daysM: [37, 41, 43, 41, 40, 40, 40] };
let data = { connected: false, latest: null, days: [], rows: [], api: false, ollama: false };
let wx = null, chat = load('daju.chat', []), log = load('daju.log', []), photo = null, lastStatus = null;

/* Optional Google Gemini. The key is typed by the user and kept only in this browser, never in the project files. */
const GEMINI = ['gemini-3.8-flash', 'gemini-3.1-flash-lite'];
const gkey = () => load('daju.gkey', '');
const hasAI = () => !!gkey() || data.ollama;
const RULES = l => `You are Farmer Daju, a respectful farming helper for small farmers in Sikkim, India. Answer only in ${{ en: 'English', hi: 'Hindi', ne: 'Nepali (Devanagari script)' }[l]}, in short simple plain-text steps. Sikkim farming is organic: never suggest synthetic fertilisers or pesticides. Never invent government schemes, doses or local facts. A photo cannot show temperature, moisture percentage or nutrients, or confirm a disease. If unsure, say so and advise the Krishi Vigyan Kendra or Kisan Call Centre 1800-180-1551.`;
async function aiText(question, image, kind) {
  const prompt = image ? `This is a photo of ${kind === 'plant' ? 'a plant leaf' : 'a compost heap'}. Say what is visible, the possible problem, causes, what to do and prevention. State uncertainty.` : question;
  if (gkey()) {
    const parts = [{ text: prompt }];
    if (image) parts.push({ inline_data: { mime_type: 'image/jpeg', data: image } });
    for (const model of GEMINI) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST', signal: AbortSignal.timeout(45000),
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gkey() },
          body: JSON.stringify({ system_instruction: { parts: [{ text: RULES(lang) }] }, contents: [{ parts }] }) });
        if (r.status === 401 || r.status === 403) return null;
        if (!r.ok) continue;
        const text = (await r.json()).candidates?.[0]?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join('').trim();
        if (text) return text;
      } catch (e) {}
    }
    return null;
  }
  const j = await post(image ? 'api/ai/analyze' : 'api/ai/chat', image ? { image, lang, kind } : { question, lang });
  return j && j.text || null;
}
// S.mode is 'live' or 'demo' once chosen. Before that: demo only until the first real reading.
let seen = load('daju.seen', false);
const demo = () => S.mode ? S.mode === 'demo' : !data.connected && !seen && !data.rows.length;

/* Live readings straight from the Arduino over USB (Web Serial: Chrome/Edge on a computer). */
let usb = null, hist = load('daju.hist', []), histAt = 0, autoCam = false, facing = 'environment';
const num = (v, lo, hi) => typeof v === 'number' && v >= lo && v <= hi ? v : null;
function usbLine(line) {
  let d; try { d = JSON.parse(line); } catch (e) { return; }
  const r = { ts: Date.now() / 1000, temp: num(d.temp, -50, 100), moisture: num(d.moisture, 0, 100) };
  usb.latest = r;
  if (Date.now() - histAt >= 60000 && (r.temp !== null || r.moisture !== null)) { histAt = Date.now(); hist.unshift(r); hist = hist.slice(0, 2000); keep('daju.hist', hist); }
}
function localData() {
  const by = {}, since = Date.now() / 1000 - 7 * 86400;
  hist.filter(r => r.ts >= since).forEach(r => { const d = new Date(r.ts * 1000).toLocaleDateString('en-CA'); (by[d] = by[d] || []).push(r); });
  const avg = (a, k) => { const v = a.map(x => x[k]).filter(x => x !== null); return v.length ? +(v.reduce((p, c) => p + c, 0) / v.length).toFixed(1) : null; };
  return { rows: hist, days: Object.keys(by).sort().map(d => ({ day: d, temp: avg(by[d], 'temp'), moisture: avg(by[d], 'moisture') })) };
}
async function connectUsb() {
  try {
    const port = await navigator.serial.requestPort();
    await port.open({ baudRate: 9600 });
    usb = { latest: null }; S.mode = 'live'; save(); render();
    const dec = new TextDecoderStream(); port.readable.pipeTo(dec.writable).catch(() => {});
    const reader = dec.readable.getReader(); let buf = '';
    try {
      for (;;) {
        const { value, done } = await reader.read(); if (done) break;
        const lines = (buf + value).split('\n'); buf = lines.pop().slice(-500);
        lines.forEach(l => usbLine(l.trim()));
      }
    } finally { usb = null; await port.close().catch(() => {}); refresh(); }
  } catch (e) { if (e.name !== 'NotFoundError') { usb = null; toast('usbFail'); render(); } }
}
const reading = () => demo() ? { t: DEMO.t, m: DEMO.m } : data.connected && data.latest ? { t: data.latest.temp, m: data.latest.moisture } : { t: null, m: null };
const rainToday = () => wx && !wx.stale ? wx.daily.precipitation_sum[0] : 0;
const result = () => Health.assess(reading(), S.profile, limits(), { rain: rainToday() });
const fmtT = v => typeof v === 'number' ? v.toFixed(1) + ' °C' : '— °C';
const fmtM = v => typeof v === 'number' ? Math.round(v) + '%' : '—%';
const time = ts => new Date(ts).toLocaleTimeString(lang + '-IN', { hour: '2-digit', minute: '2-digit' });
const ago = () => { if (demo()) return t('justNow'); if (!data.latest) return '—'; const n = Math.floor((Date.now() - data.latest.ts * 1000) / 60000); return n < 1 ? t('justNow') : t('minAgo', { n }); };
const action = st => t({ healthy: 'aMoist', wet: 'aWet', dry: 'aDry', hot: 'aHot', cool: 'aCool' }[st] || 'aCheck');
const icon = (n, cls) => `<svg class="${cls || ''}"><use href="#i-${n}"/></svg>`;
const head = (i, k, extra) => `<div class="ch">${icon(i)}<span>${t(k)}</span>${extra || ''}</div>`;
function toast(k) { const e = $('#toast'); e.textContent = t(k); e.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(() => e.style.display = 'none', 5000); }
function addLog(key, extra) { log.unshift({ ts: Date.now(), key, extra }); log = log.slice(0, 20); keep('daju.log', log); }

const NAV = [['overview', 'home'], ['camera', 'camera'], ['sensors', 'bars'], ['recs', 'bulb'], ['history', 'clock'], ['daju', 'chat'], ['health', 'leaf'], ['weather', 'cloud'], ['settings', 'gear']];
const page = () => NAV.some(n => n[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'overview';

function chart(T1, M1, labels) {
  const W = 480, H = 224, x = i => 62 + i * (395 / Math.max(1, labels.length - 1)), y = v => 195 - Math.max(0, Math.min(75, v)) * 2.2;
  const line = (a, c) => `<polyline fill="none" stroke="${c}" stroke-width="3" points="${a.map((v, i) => v == null ? '' : x(i) + ',' + y(v)).join(' ')}"/>` + a.map((v, i) => v == null ? '' : `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${c}"><title>${v}</title></circle>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('trend')}">
  <circle cx="220" cy="12" r="6" fill="#f57c14"/><text x="232" y="16" font-size="12">${t('tempS')} (°C)</text><circle cx="360" cy="12" r="6" fill="#1e88e5"/><text x="372" y="16" font-size="12">${t('moist')} (%)</text>
  ${[0, 25, 50, 75].map(v => `<line x1="45" x2="470" y1="${y(v)}" y2="${y(v)}" stroke="#d8ded8"/><text x="32" y="${y(v) + 4}" font-size="12" text-anchor="end">${v}</text>`).join('')}
  ${labels.map((l, i) => `<line y1="30" y2="195" x1="${x(i)}" x2="${x(i)}" stroke="#eef1ee"/><text x="${x(i)}" y="219" font-size="12" text-anchor="middle">${esc(l)}</text>`).join('')}
  ${line(T1, '#f57c14')}${line(M1, '#1e88e5')}</svg>`;
}
function trendSvg() {
  if (demo()) return chart(DEMO.daysT, DEMO.daysM, DEMO.daysT.map((_, i) => `${t('day')} ${i + 1}`));
  if (!data.days.length) return `<p class="pad">${t('noHist')}</p>`;
  return chart(data.days.map(d => d.temp), data.days.map(d => d.moisture), data.days.map(d => d.day.slice(5)));
}
const stats = () => { const r = reading(), h = result(); return `<div class="stats">
  <div class="card stat">${icon('temp')}<div><span>${t('temp')}</span><b>${fmtT(r.t)}</b></div></div>
  <div class="card stat">${icon('drop')}<div><span>${t('moist')}</span><b>${fmtM(r.m)}</b></div></div>
  <div class="card stat">${icon('sprout')}<div><span>${t('heap')}</span><b class="badge ${h.level === 'good' ? '' : h.level === 'bad' ? 'bad' : 'warn'}">${t(h.status)}</b></div></div>
  <div class="card stat">${icon('clock')}<div><span>${t('lastUpdated')}</span><b class="updText">${ago()}</b></div></div></div>`; };
const tips = () => { const th = limits(), list = result().tips.map(k => t(k, { a: th.mLow, b: th.mHigh }));
  if (S.materials.some(m => m === 'mKitchen' || m === 'mGreen') && !S.materials.includes('mLeaves')) list.push(t('needBrown'));
  if (+S.elev >= 1800) list.push(t('highElev'));
  return list; };
const tipList = () => `<ul>${tips().map(x => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
const verdictKey = () => ({ good: 'goodC', warn: 'warnC', bad: 'badC', unknown: 'unknownC' }[result().level]);
const logList = () => { const items = log.slice(0, 3).map(l => [l.ts, t(l.key) + (l.extra ? ': ' + t(l.extra) : '')]);
  if (demo() && !items.length) { const n = Date.now(); items.push([n, t('logSensor')], [n - 3e5, t('logStatus') + ': ' + t('healthy')], [n - 6e5, t('logCam') + ': OK']); }
  return `<ul class="log">${items.map(i => `<li>${time(i[0])} – ${esc(i[1])}</li>`).join('')}</ul>`; };

const views = {
overview: () => { const r = reading(), h = result(); return `${stats()}
<div class="mid">
 <section class="card">${head('video', 'liveCam', `<span class="live">${!photo && demo() ? t('sample') : ''}</span>`)}
  <div class="cb"><div class="cam">${photo ? `<img src="${photo.url}" alt="">` : demo() ? '<img src="assets/camera-sample.jpg" alt="">' : `<span class="nophoto">${t('noPhoto')}</span>`}</div>
  <div class="center"><a class="btn" href="#camera" id="goCam">${icon('camera')}${t('openCam')}</a></div>
  <div class="row">${icon('check')}<span>${t('visual')} ${photo ? esc(t('f_' + photo.found[0].id)) : t(demo() ? 'surface' : 'noPhoto')}</span></div>
  <div class="note">${icon('warn')}<span>${t('camNote')}</span></div></div></section>
 <section class="hero"><img src="assets/compost-heap.jpg" alt=""><div class="verdict ${h.level === 'good' ? '' : h.level === 'bad' ? 'bad' : 'warn'}">${icon(h.level === 'good' ? 'check' : 'warn')}<span>${t(verdictKey())}</span></div></section>
 <section class="card recs">${head('bulb', 'recs')}${tipList()}</section>
</div>
<div class="bottom">
 <section class="card">${head('trend', 'trend')}<div class="cb">${trendSvg()}</div></section>
 <section class="card">${head('bars', 'readings')}<div class="cb"><div class="kv">${icon('temp')}${t('tempS')}<b>${fmtT(r.t)}</b></div><div class="kv">${icon('drop')}${t('moist')}<b>${fmtM(r.m)}</b></div><div class="kv">${icon('check')}${t('status')}<b class="${h.level === 'good' ? '' : 'warn'}" style="color:var(--g)">${t(h.status)}</b></div></div></section>
 <section class="card">${head('spark', 'insights')}<div class="cb"><div class="ins">${icon('leaf')}<div>${t('detected')}<br><b>${photo ? esc(t('f_' + photo.found[0].id)) : t(demo() ? 'organic' : 'noPhoto')}</b></div></div><div class="ins">${icon('check')}<div>${t('action')}<br><b>${action(h.status)}</b></div></div></div></section>
 <section class="card">${head('doc', 'activity')}<div class="cb">${logList()}</div></section>
</div>`; },

camera: () => `<h2>${t('camTitle')}</h2><p>${t('step1')}</p><div class="two">
<section class="card pad">
 <label class="field">${t('photoOf')}<select id="kind"><option value="compost">${t('kindC')}</option><option value="plant">${t('kindP')}</option></select></label>
 <div class="cam hidden" id="vbox"><video id="video" playsinline muted autoplay></video></div>
 <canvas id="canvas" class="preview hidden"></canvas>
 <div class="actions"><label class="btn">${icon('camera')}${t('takePhoto')}<input id="shot" type="file" accept="image/*" capture="environment" hidden></label>
 <label class="btn alt">${t('upload')}<input id="file" type="file" accept="image/*" hidden></label>
 <button class="btn alt" id="openCam">${t('openCam')}</button><button class="btn hidden" id="snap">${icon('camera')}${t('capture')}</button><button class="btn alt hidden" id="flip">${t('switchCam')}</button><button class="btn alt hidden" id="stop">${t('stopCam')}</button>
 ${data.cam ? `<button class="btn alt" id="espCam">ESP32-CAM</button>` : ''}
 <button class="btn" id="analyse">${icon('check')}${t('checkC')}</button></div>
 <div class="note">${icon('warn')}<span>${t('camNote')}</span></div></section>
<section class="card pad" id="out"><p>${t('noPhoto')}</p></section></div>`,

sensors: () => `<h2>${t('sensors')}</h2>${stats()}<div class="actions"><button class="btn" data-say="temp">${icon('temp')}${t('checkT')}</button><button class="btn" data-say="moist">${icon('drop')}${t('checkM')}</button><a class="btn alt" href="#recs">${t('what')}</a></div><section class="card">${head('trend', 'trend')}<div class="cb">${trendSvg()}</div></section>`,

recs: () => `<h2>${t('what')}</h2><section class="card recs">${head('bulb', 'recs')}${tipList()}</section><div class="actions"><button class="btn" id="readTips">${icon('speak')}${t('listen')}</button><a class="btn alt" href="#daju">${t('askDaju')}</a></div>`,

health: () => { const th = limits(), h = result(); return `<h2>${t('health')}</h2>${stats()}<div class="two"><section class="card pad">
 <label class="field">${t('compostType')}<select id="profile">${['heap', 'vermi', 'curing'].map(p => `<option value="${p}" ${p === S.profile ? 'selected' : ''}>${t(p + 'T')}</option>`).join('')}</select></label>
 <h3>${t('materials')}</h3>${['mKitchen', 'mManure', 'mLeaves', 'mGreen'].map(m => `<p><label><input type="checkbox" class="mat" value="${m}" ${S.materials.includes(m) ? 'checked' : ''}> ${t(m)}</label></p>`).join('')}
 <h3>${t('range')}</h3><p>${t('tempS')}: ${th.tLow}–${th.tHigh} °C</p><p>${t('moist')}: ${th.mLow}–${th.mHigh}%</p></section>
 <section class="card pad"><h3>${t(verdictKey())} — ${t(h.status)}</h3>${tipList()}</section></div>`; },

daju: () => `<h2>${t('daju')}</h2><section class="card">${head('chat', 'daju')}<div class="chat" id="chat" aria-live="polite">
 <div class="msg">${esc(Daju.answer('namaste', lang, {}).text)}</div>
 ${chat.map((m, i) => `<div class="msg ${m.me ? 'me' : ''}">${esc(m.text)}${m.me ? '' : `${m.ai ? `<small>${t('aiModel')}</small>` : ''}<br><button data-read="${i}">${icon('speak')}${t('listen')}</button>`}</div>`).join('')}</div>
 <form class="ask" id="ask"><button type="button" class="btn mic" id="mic" aria-label="${t('speak')}" title="${t('speak')}">${icon('mic')}</button><input id="q" placeholder="${t('typeQ')}" autocomplete="off" maxlength="500"><button class="btn">${t('send')}</button></form></section>
 <div class="actions">${['My compost smells bad|मेरी कम्पोस्ट से बदबू आ रही है|मेरो कम्पोस्टबाट गन्ध आउँछ', 'When should I add water?|पानी कब डालूँ?|पानी कहिले हाल्ने?', 'What should I do?|मुझे क्या करना चाहिए?|मैले के गर्नुपर्छ?', 'How to make vermicompost?|वर्मीकम्पोस्ट कैसे बनाएँ?|गँड्यौला मल कसरी बनाउने?'].map(x => `<button class="btn alt" data-q="${x.split('|')[LANGS.indexOf(lang)]}">${x.split('|')[LANGS.indexOf(lang)]}</button>`).join('')}</div>`,

weather: () => { const d = wx && wx.daily, c = wx && wx.current; return `<h2>${t('weather')}</h2><div class="two"><section class="card pad">
 <label class="field">${t('location')}<select id="place">${Object.keys(Weather.PLACES).map(p => `<option ${p === S.place && !S.coords ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
 <label class="field">${t('village')}<input id="coords" placeholder="27.33, 88.61" value="${S.coords ? S.coords.join(', ') : ''}"></label>
 <label class="field">${t('elev')}<input id="elev" type="number" min="200" max="6000" value="${esc(S.elev)}"></label>
 <div class="actions"><button class="btn" id="saveLoc">${t('save')}</button><button class="btn alt" id="gps">${t('useGps')}</button></div></section>
 <section class="card pad">${!wx ? `<p>${t('wxNone')}</p>` : `${wx.stale ? `<p class="note">${t('wxStale')}</p>` : ''}
  <h3>${t('airT')}: ${c.temperature_2m} °C</h3><p>${t('humidity')}: ${c.relative_humidity_2m}% · ${t('rain')}: ${c.precipitation} mm</p><p>${t('lastUpdated')}: ${new Date(wx.fetched).toLocaleString(lang + '-IN')}</p>
  ${d.precipitation_sum.some(v => v >= 30) ? `<p class="note">${icon('warn')}${t('rainWarn')}</p>` : ''}
  <h3>${t('forecast')}</h3><div class="scroll"><table><tr><th>${t('date')}</th><th>°C</th><th>${t('rain')}</th></tr>${d.time.map((x, i) => `<tr><td>${x.slice(5)}</td><td>${d.temperature_2m_min[i]}–${d.temperature_2m_max[i]}</td><td>${d.precipitation_sum[i]} mm (${d.precipitation_probability_max[i] ?? '—'}%)</td></tr>`).join('')}</table></div>`}
  <p><small>${t('wxSrc')} <a href="https://mausam.imd.gov.in/" target="_blank" rel="noopener">mausam.imd.gov.in</a></small></p></section></div>
 <section class="card pad" style="margin-top:16px"><h3>${t('help')}</h3><p><a href="tel:18001801551">${t('kcc')}</a></p><p>${t('kvk')}</p></section>`; },

history: () => `<h2>${t('history')}</h2><section class="card">${head('trend', 'trend')}<div class="cb">${trendSvg()}</div></section><div class="actions"><button class="btn" id="csv">${t('export')}</button></div>
 <section class="card pad scroll">${data.rows.length ? `<table><tr><th>${t('time')}</th><th>°C</th><th>${t('moist')} %</th></tr>${data.rows.slice(0, 200).map(r => `<tr><td>${new Date(r.ts * 1000).toLocaleString(lang + '-IN')}</td><td>${r.temp ?? '—'}</td><td>${r.moisture ?? '—'}</td></tr>`).join('')}</table>` : `<p>${t('noHist')}</p>`}</section>
 <section class="card pad" style="margin-top:16px"><h3>${t('activity')}</h3>${logList()}</section>`,

settings: () => { const th = limits(); return `<h2>${t('settings')}</h2><div class="two"><section class="card pad"><h3>${t('language')}</h3><div class="actions">${[['en', 'English'], ['hi', 'हिन्दी'], ['ne', 'नेपाली']].map(l => `<button class="btn ${lang === l[0] ? '' : 'alt'}" data-lang="${l[0]}">${l[1]}</button>`).join('')}<button class="btn alt" data-lang="">${t('auto')}</button></div></section>
 <section class="card pad"><h3>${t('thresholds')} — ${t(S.profile + 'T')}</h3><form id="limits">${['mLow', 'mHigh', 'tLow', 'tHigh'].map(k => `<label class="field">${t(k)}<input name="${k}" type="number" required min="0" max="100" value="${th[k]}"></label>`).join('')}<div class="actions"><button class="btn">${t('save')}</button><button type="button" class="btn alt" id="reset">${t('reset')}</button></div></form></section></div>
 <section class="card pad" style="margin-top:16px"><h3>${t('gTitle')}</h3><p>${t('gNote')}</p>${gkey() ? `<p><b>${t('gOn')}</b></p>` : ''}
 <form id="gform"><label class="field">${t('gKey')}<input id="gkey" type="password" autocomplete="off" required></label><div class="actions"><button class="btn">${t('save')}</button><button type="button" class="btn alt" id="gdel">${t('gRemove')}</button></div></form></section>`; }
};

/* photo findings: title, causes, action, prevention in [en,hi,ne] */
const F = {
 synthetic:[['Possible plastic or other non-organic item','Waste not sorted','Pick it out by hand with gloves','Sort waste before adding'],['प्लास्टिक या अजैविक चीज़ हो सकती है','कचरा छाँटा नहीं गया','दस्ताने पहनकर निकालें','डालने से पहले कचरा छाँटें'],['प्लास्टिक वा अजैविक वस्तु हुन सक्छ','फोहोर नछुट्याइएको','पन्जा लगाएर निकाल्नुहोस्','हाल्नुअघि फोहोर छुट्याउनुहोस्']],
 mould:[['White, mould-like patches','Helpful fungi, or a dry or airless spot','Smell and touch-check; turn the heap, wear a mask','Mix layers and keep even moisture'],['सफ़ेद फफूंद जैसे धब्बे','अच्छी फफूंद, या सूखी/बिना हवा वाली जगह','गंध और नमी जाँचें; मास्क पहनकर पलटें','परतें मिलाएँ, नमी एक-सी रखें'],['सेतो ढुसीजस्तो दाग','राम्रो ढुसी, वा सुख्खा/हावा नपुगेको ठाउँ','गन्ध र चिस्यान जाँच्नुहोस्; मास्क लगाएर पल्टाउनुहोस्','तह मिसाउनुहोस्, चिस्यान समान राख्नुहोस्']],
 looksWet:[['Looks dark and wet','Rain, too much water or too many peels','Squeeze a handful; if water drips add dry leaves and turn','Cover from rain and make a drain'],['गहरा और गीला दिखता है','बारिश, ज़्यादा पानी या ज़्यादा छिलके','मुट्ठी दबाएँ; पानी टपके तो सूखे पत्ते मिलाकर पलटें','बारिश से ढकें, नाली बनाएँ'],['गाढा र भिजेको देखिन्छ','वर्षा, धेरै पानी वा धेरै बोक्रा','मुठी निचोर्नुहोस्; पानी चुहिए सुकेका पात मिसाएर पल्टाउनुहोस्','वर्षाबाट छोप्नुहोस्, निकास बनाउनुहोस्']],
 looksDry:[['Looks pale and dry','Sun, wind or too much dry material','Check inside by hand; sprinkle water slowly and mix','Keep shaded and covered'],['फीका और सूखा दिखता है','धूप, हवा या ज़्यादा सूखी सामग्री','अंदर हाथ से जाँचें; धीरे पानी छिड़कें','छाँव में ढक कर रखें'],['फिक्का र सुख्खा देखिन्छ','घाम, हावा वा धेरै सुख्खा सामग्री','भित्र हातले जाँच्नुहोस्; बिस्तारै पानी छर्कनुहोस्','छहारीमा छोपेर राख्नुहोस्']],
 fresh:[['Fresh or not yet rotted material','Recently added waste','Chop large pieces, cover with dry material, give it time','Add small chopped pieces'],['ताज़ी, बिना सड़ी सामग्री','हाल में डाला कचरा','बड़े टुकड़े काटें, सूखी सामग्री से ढकें, समय दें','छोटे कटे टुकड़े डालें'],['ताजा, नकुहिएको सामग्री','भर्खरै हालेको फोहोर','ठूला टुक्रा काट्नुहोस्, सुख्खा सामग्रीले छोप्नुहोस्, समय दिनुहोस्','सानो काटेर हाल्नुहोस्']],
 decomposing:[['Dark decomposing material','Normal composting','Check temperature and moisture with sensors','Turn and check regularly'],['गहरी सड़ती सामग्री','सामान्य कम्पोस्टिंग','सेंसर से तापमान और नमी जाँचें','नियमित पलटें और जाँचें'],['गाढा कुहिँदै गरेको सामग्री','सामान्य कम्पोस्टिङ','सेन्सरले तापक्रम र चिस्यान जाँच्नुहोस्','नियमित पल्टाउनुहोस् र जाँच्नुहोस्']],
 leafYellow:[['Yellow colour on leaf','Water, nutrients, age or disease','Check soil moisture; show the leaf to KVK','Good drainage and well-made compost'],['पत्ती पर पीलापन','पानी, पोषण, उम्र या रोग','मिट्टी की नमी जाँचें; पत्ती KVK को दिखाएँ','अच्छी निकासी और पकी कम्पोस्ट'],['पातमा पहेँलोपन','पानी, पोषण, उमेर वा रोग','माटोको चिस्यान जाँच्नुहोस्; पात KVK लाई देखाउनुहोस्','राम्रो निकास र पाकेको कम्पोस्ट']],
 leafSpots:[['Brown marks or damage on leaf','Insects, infection, sun or cold','Remove badly hit leaves; ask KVK before spraying','Watch plants often'],['पत्ती पर भूरे दाग या नुकसान','कीट, संक्रमण, धूप या ठंड','ज़्यादा खराब पत्ते हटाएँ; छिड़काव से पहले KVK से पूछें','पौधों को अक्सर देखें'],['पातमा खैरो दाग वा क्षति','कीरा, सङ्क्रमण, घाम वा चिसो','धेरै बिग्रेका पात हटाउनुहोस्; छर्कनुअघि KVK लाई सोध्नुहोस्','बिरुवा बारम्बार हेर्नुहोस्']],
 leafGreen:[['Mostly green, no large colour change seen','—','Keep watching','Regular care'],['ज़्यादातर हरी, बड़ा रंग बदलाव नहीं','—','नज़र रखें','नियमित देखभाल'],['प्रायः हरियो, ठूलो रङ परिवर्तन देखिएन','—','हेरिरहनुहोस्','नियमित हेरचाह']],
 tooDark:[['Photo is too dark','Low light','Take the photo again in daylight','Avoid shadows'],['फोटो बहुत अंधेरी है','कम रोशनी','दिन में दोबारा लें','छाया से बचें'],['फोटो धेरै अँध्यारो छ','कम उज्यालो','दिनमा फेरि खिच्नुहोस्','छायाँबाट बच्नुहोस्']],
 noPlant:[['No leaf clearly seen','Wrong subject or too far','Fill the photo with one leaf','Plain background helps'],['पत्ती साफ़ नहीं दिखी','दूरी या गलत विषय','एक पत्ती पास से लें','सादा पीछे का हिस्सा रखें'],['पात स्पष्ट देखिएन','टाढा वा गलत विषय','एउटा पात नजिकबाट खिच्नुहोस्','सादा पृष्ठभूमि राख्नुहोस्']],
 unclear:[['Cannot tell from this photo','Unclear view','Take a closer photo and check by hand','Good light'],['इस फोटो से पता नहीं चलता','साफ़ नहीं','पास से फोटो लें, हाथ से जाँचें','अच्छी रोशनी'],['यो फोटोबाट भन्न सकिँदैन','स्पष्ट छैन','नजिकबाट खिच्नुहोस्, हातले जाँच्नुहोस्','राम्रो उज्यालो']]
};
for (const k in F) T['f_' + k] = F[k].map(x => x[0]);

function showPhoto(extra) {
  const out = $('#out'); if (!out || !photo) return;
  const i = LANGS.indexOf(lang);
  out.innerHTML = photo.found.map(f => { const x = F[f.id][i]; return `<h3>${t('sees')}: ${x[0]}</h3><p><b>${t('problem')}:</b> ${x[0]}</p><p><b>${t('conf')}:</b> ${t(f.strength)}</p><p><b>${t('causes')}:</b> ${x[1]}</p><p><b>${t('act')}:</b> ${x[2]}</p><p><b>${t('prevent')}:</b> ${x[3]}</p>`; }).join('<hr>')
   + `<p class="note">${icon('warn')}<span>${t('basic')}</span></p><div class="actions"><button class="btn" id="readPhoto">${icon('speak')}${t('listen')}</button>${hasAI() ? `<button class="btn alt" id="aiPhoto">${t('aiTry')}</button>` : ''}</div>${extra || ''}`;
  $('#readPhoto').onclick = () => Voice.speak(photo.found.map(f => F[f.id][i][0] + '. ' + F[f.id][i][2]).join('. '), lang, toast);
  const ai = $('#aiPhoto'); if (ai) ai.onclick = async () => {
    ai.textContent = t('wait'); ai.disabled = true;
    const text = await aiText('', photo.url.split(',')[1], photo.kind);
    showPhoto(`<h3>${t('aiModel')}</h3><p style="white-space:pre-line">${esc(text || t('aiFail'))}</p>`);
  };
}
async function post(url, body) { try { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return r.ok ? await r.json() : null; } catch (e) { return null; } }

async function ask(q) {
  q = q.trim(); if (!q) return;
  const heard = detectLang(q, lang); if (heard !== lang) setLang(heard, true);
  const r = reading(), a = Daju.answer(q, lang, { t: r.t, m: r.m, demo: demo(), th: limits(), result: result() });
  chat.push({ me: true, text: q }); let reply = { text: a.text };
  if (!a.known && hasAI()) { const text = await aiText(q); reply = text ? { text, ai: true } : { text: t('aiFail') + '\n' + a.text }; }
  chat.push(reply); chat = chat.slice(-30); keep('daju.chat', chat);
  render(); if (page() === 'daju') $('#chat').scrollTop = 1e9;
}

function setLang(l, remember) { lang = l || autoLang(); if (remember) { S.lang = l || null; save(); } render(); }

function bindPage() {
  const on = (sel, ev, fn) => $$(sel).forEach(e => e.addEventListener(ev, fn));
  on('#goCam', 'click', () => autoCam = true);
  on('[data-lang]', 'click', e => setLang(e.currentTarget.dataset.lang, true));
  on('[data-say]', 'click', e => { const r = reading(), isT = e.currentTarget.dataset.say === 'temp'; const s = `${demo() ? t('demo') + '. ' : ''}${t(isT ? 'tempS' : 'moist')}: ${isT ? fmtT(r.t) : fmtM(r.m)}`; Voice.speak(s, lang, toast); refresh(); });
  on('#readTips', 'click', () => Voice.speak(tips().join(' '), lang, toast));
  on('#profile', 'change', e => { S.profile = e.target.value; save(); render(); });
  on('.mat', 'change', () => { S.materials = $$('.mat:checked').map(x => x.value); save(); render(); });
  on('#limits', 'submit', e => { e.preventDefault(); const o = {}; new FormData(e.target).forEach((v, k) => o[k] = +v); if (o.mLow >= o.mHigh || o.tLow >= o.tHigh) return toast('badLimits'); S.th[S.profile] = o; save(); render(); toast('saved'); });
  on('#reset', 'click', () => { delete S.th[S.profile]; save(); render(); });
  on('#gform', 'submit', e => { e.preventDefault(); keep('daju.gkey', $('#gkey').value.trim()); render(); toast('saved'); });
  on('#gdel', 'click', () => { try { localStorage.removeItem('daju.gkey'); } catch (x) {} render(); });
  on('#ask', 'submit', e => { e.preventDefault(); ask($('#q').value); });
  on('[data-q]', 'click', e => ask(e.currentTarget.dataset.q));
  on('[data-read]', 'click', e => { const m = chat[+e.currentTarget.dataset.read]; Voice.speak(m.text, detectLang(m.text, lang), toast); });
  on('#mic', 'click', e => { const b = e.currentTarget; b.classList.add('rec'); Voice.listen(lang, ask, toast, () => b.classList.remove('rec')); });
  on('#place', 'change', e => { S.place = e.target.value; S.coords = null; save(); weather(); });
  on('#saveLoc', 'click', () => { const c = $('#coords').value.split(',').map(Number); S.coords = $('#coords').value.trim() && c.length === 2 && c.every(isFinite) && Math.abs(c[0]) <= 90 && Math.abs(c[1]) <= 180 ? c : null; S.elev = $('#elev').value; save(); toast('saved'); weather(); });
  on('#gps', 'click', () => navigator.geolocation && navigator.geolocation.getCurrentPosition(p => { S.coords = [+p.coords.latitude.toFixed(2), +p.coords.longitude.toFixed(2)]; if (p.coords.altitude) S.elev = Math.round(p.coords.altitude); save(); weather(); }, () => toast('wxNone')));
  on('#csv', 'click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['time,temperature_c,moisture_pct\n' + data.rows.map(r => `${new Date(r.ts * 1000).toISOString()},${r.temp ?? ''},${r.moisture ?? ''}`).join('\n')], { type: 'text/csv' })); a.download = 'compost-readings.csv'; a.click(); });
  if (page() === 'camera') {
    const canvas = $('#canvas'), video = $('#video'); let ready = false;
    const put = c => { canvas.width = c.width; canvas.height = c.height; canvas.getContext('2d').drawImage(c, 0, 0); canvas.classList.remove('hidden'); ready = true; };
    const pick = async e => { const f = e.target.files[0]; if (!f) return; Camera.stop(); ['#vbox', '#snap', '#flip', '#stop'].forEach(q => $(q).classList.add('hidden')); $('#openCam').classList.remove('hidden'); try { const b = await createImageBitmap(f); put(Camera.toCanvas(b, b.width, b.height, 1024)); } catch (x) { toast('micFail'); } };
    on('#shot', 'change', pick); on('#file', 'change', pick);
    const show = live => { ['#vbox', '#snap', '#flip', '#stop'].forEach(q => $(q).classList.toggle('hidden', !live)); $('#openCam').classList.toggle('hidden', live); };
    const open = () => { canvas.classList.add('hidden'); ready = false; show(true); Camera.start(video, facing).catch(e => { show(false); toast(e.name === 'NotAllowedError' ? 'camDenied' : 'camSecure'); }); };
    const stop = () => { Camera.stop(); show(false); };
    on('#openCam', 'click', open);
    on('#flip', 'click', () => { facing = facing === 'environment' ? 'user' : 'environment'; open(); });
    on('#stop', 'click', stop);
    on('#snap', 'click', () => { if (video.videoWidth) { put(Camera.toCanvas(video, video.videoWidth, video.videoHeight, 1024)); stop(); } });
    if (autoCam) { autoCam = false; open(); }
    on('#espCam', 'click', async () => { try { const r = await fetch('api/esp32cam'); if (!r.ok) throw 0; const b = await createImageBitmap(await r.blob()); put(Camera.toCanvas(b, b.width, b.height, 1024)); } catch (x) { toast('camSecure'); } });
    on('#analyse', 'click', () => {
      if (!ready && Camera.running()) put(Camera.toCanvas(video, video.videoWidth, video.videoHeight, 1024));
      if (!ready) return toast('noPhoto');
      const kind = $('#kind').value;
      photo = Object.assign(Camera.analyse(canvas, kind), { kind, url: canvas.toDataURL('image/jpeg', 0.85) });
      addLog('logCam'); showPhoto();
    });
    showPhoto();
  }
}

function chrome() {
  document.documentElement.lang = lang; $('#lang').value = lang;
  $$('[data-i]').forEach(e => e.textContent = t(e.dataset.i));
  $('#nav').innerHTML = NAV.map(([p, i]) => `<a href="#${p}" class="${p === page() ? 'on' : ''}">${icon(i)}<span>${t(p)}</span></a>`).join('');
  const st = demo() ? 'demo' : data.connected ? 'online' : 'offline';
  $$('[data-mode]').forEach(b => { const on = (b.dataset.mode === 'demo') === demo(); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('#usb').classList.toggle('hidden', demo() || data.connected || !!usb || !navigator.serial);
  $('#pill').className = 'pill ' + (st === 'online' ? '' : st === 'demo' ? 'demo' : 'off');
  $('#pill span').innerHTML = `${t('deviceC')} <b>${t(st)}</b>`;
  $('#demoBar span').textContent = t(demo() ? 'demoBar' : 'liveBar');
  $('#demoBar').classList.toggle('hidden', !demo() && data.connected);
  $$('.updText').forEach(e => e.textContent = ago());
  $('#askFab').classList.toggle('hidden', page() === 'daju');
}
function render() {
  Camera.stop();
  $('#page').innerHTML = views[page()]();
  chrome(); bindPage();
}

async function refresh() {
  try {
    const r = await fetch('api/status', { cache: 'no-store' }); if (!r.ok) throw 0;
    const s = await r.json(), h = await (await fetch('api/readings?days=7', { cache: 'no-store' })).json();
    data = { api: true, connected: s.connected, latest: s.latest, ollama: s.ollama, cam: s.cam, days: h.days, rows: h.rows };
  } catch (e) { data = Object.assign({ api: false, connected: false, latest: null, ollama: false, cam: false }, localData()); }
  if (usb) { const fresh = !!usb.latest && Date.now() / 1000 - usb.latest.ts < 20; data = Object.assign(data, localData(), { connected: fresh, latest: fresh ? usb.latest : null }); }
  if (data.connected) {
    if (!seen) { seen = true; keep('daju.seen', true); }
    const st = result().status;
    if (st !== lastStatus) { addLog('logStatus', st); if (lastStatus && st !== 'healthy') toast('alert'); lastStatus = st; }
  }
  // Do not rebuild pages where the farmer is typing or holding a photo.
  if (['overview', 'sensors', 'recs', 'history'].includes(page())) render(); else chrome();
}
async function weather() { wx = await Weather.load(S.place, S.coords); if (['weather', 'overview', 'recs'].includes(page())) render(); }

$('#lang').addEventListener('change', e => setLang(e.target.value, true));
$('#refresh').addEventListener('click', () => { refresh(); weather(); });
$$('[data-mode]').forEach(b => b.addEventListener('click', () => { S.mode = b.dataset.mode; save(); render(); }));
$('#usb').addEventListener('click', connectUsb);
$('#askFab').addEventListener('click', () => location.hash = 'daju');
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
window.addEventListener('offline', () => { if (wx) wx.stale = true; });
window.addEventListener('online', weather);
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
render(); refresh(); weather(); setInterval(refresh, 5000); setInterval(weather, 18e5);
})();
