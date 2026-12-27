/* Free browser speech (Web Speech API). Recognition needs HTTPS or localhost and, in most browsers, internet. */
const Voice = (() => {
  const CODE = { en: 'en-IN', hi: 'hi-IN', ne: 'ne-NP' };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  function listen(lang, onText, onError, onEnd) {
    if (!SR || !window.isSecureContext) { onError('noMic'); onEnd(); return; }
    if (rec) { rec.abort(); rec = null; }
    rec = new SR(); rec.lang = CODE[lang]; rec.interimResults = false;
    rec.onresult = e => onText(e.results[0][0].transcript);
    rec.onerror = e => onError(e.error === 'not-allowed' ? 'micDenied' : 'micFail');
    rec.onend = () => { rec = null; onEnd(); };
    rec.start();
  }
  function speak(text, lang, notify) {
    const s = window.speechSynthesis;
    if (!s) return notify('noTts');
    s.cancel();
    const voices = s.getVoices(), find = p => voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(p));
    let v = find(lang);
    // Many phones have no Nepali voice. A Hindi voice can read Devanagari; tell the farmer.
    if (!v && lang === 'ne') { v = find('hi'); if (v) notify('neViaHi'); }
    if (!v && voices.length) return notify('noTts');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = v ? v.lang : CODE[lang]; if (v) u.voice = v; u.rate = 0.92;
    s.speak(u);
  }
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
  return { listen, speak };
})();
