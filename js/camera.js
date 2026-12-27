/* Camera + offline visual check. This is colour/texture RULES, not a trained AI model.
   It gives no percentage confidence: only "clear sign" or "weak sign". */
const Camera = (() => {
  let stream = null;
  async function start(video, facing) {
    if (!navigator.mediaDevices || !window.isSecureContext) throw new Error('camSecure');
    stop();
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: facing || 'environment' } }, audio: false });
    video.srcObject = stream; await video.play();
  }
  function stop() { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
  const running = () => !!stream;

  function toCanvas(src, w, h, max) {
    const k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  function analyse(canvas, kind) {
    const d = toCanvas(canvas, canvas.width, canvas.height, 200);
    const px = d.getContext('2d').getImageData(0, 0, d.width, d.height).data;
    const n = px.length / 4;
    let green = 0, brown = 0, dark = 0, pale = 0, white = 0, gloss = 0, yellow = 0, synth = 0, sum = 0;
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b), c = max - min, s = max ? c / max : 0;
      let h = 0;
      if (c) h = max === r ? ((g - b) / c + 6) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4;
      h *= 60; sum += max;
      if (h >= 70 && h < 165 && s > 0.25 && max > 0.2) green++;
      if (h >= 10 && h < 45 && s > 0.25 && max >= 0.2 && max < 0.65) brown++;
      if (max < 0.28) dark++;
      if (h >= 20 && h < 55 && s > 0.15 && s < 0.55 && max >= 0.6) pale++;
      if (s < 0.12 && max > 0.72) white++;
      if (s < 0.2 && max > 0.92) gloss++;
      if (h >= 40 && h < 68 && s > 0.45 && max > 0.5) yellow++;
      if (h >= 180 && h < 330 && s > 0.45 && max > 0.35) synth++;
    }
    const f = { green: green / n, brown: brown / n, dark: dark / n, pale: pale / n, white: white / n, gloss: gloss / n, yellow: yellow / n, synth: synth / n, light: sum / n };
    const found = [], add = (id, v, weak, clear) => { if (v >= weak) found.push({ id, strength: v >= clear ? 'clear' : 'weak' }); };
    if (f.light < 0.15) return { features: f, found: [{ id: 'tooDark', strength: 'clear' }] };
    if (kind === 'plant') {
      if (f.green + f.yellow + f.brown < 0.12) return { features: f, found: [{ id: 'noPlant', strength: 'weak' }] };
      add('leafYellow', f.yellow, 0.08, 0.2);
      add('leafSpots', f.brown, 0.08, 0.22);
      if (!found.length) found.push({ id: 'leafGreen', strength: f.green > 0.3 ? 'clear' : 'weak' });
    } else {
      add('synthetic', f.synth, 0.015, 0.06);
      add('mould', f.white, 0.05, 0.15);
      if (f.dark > 0.3 && f.gloss > 0.006) add('looksWet', f.dark, 0.3, 0.55);
      add('looksDry', f.pale, 0.2, 0.4);
      add('fresh', f.green + f.yellow, 0.1, 0.25);
      if (!found.length) found.push(f.brown + f.dark > 0.45 ? { id: 'decomposing', strength: 'weak' } : { id: 'unclear', strength: 'weak' });
    }
    return { features: f, found };
  }
  return { start, stop, running, analyse, toCanvas };
})();
