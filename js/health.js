/* Recommendation engine. Pure functions: used by the browser and by tests/test_health.js */
(function (root) {
  const PROFILES = {
    // Starting values only. Change them in Settings to suit your heap and sensor.
    heap:   { mLow: 40, mHigh: 60, tLow: 40, tHigh: 65 },  // active hot heap or pit
    vermi:  { mLow: 50, mHigh: 60, tLow: 15, tHigh: 30 },  // earthworm bed
    curing: { mLow: 40, mHigh: 55, tLow: 0,  tHigh: 45 }   // finishing / maturing
  };
  const num = v => typeof v === 'number' && isFinite(v);
  function assess(r, profile, th, ctx) {
    th = th || PROFILES[profile] || PROFILES.heap; ctx = ctx || {};
    const tips = [], out = { level: 'unknown', status: 'noData', tips };
    const t = r && num(r.t) && r.t > -50 && r.t < 100 ? r.t : null;   // DS18B20 reports -127 when unplugged
    const m = r && num(r.m) && r.m >= 0 && r.m <= 100 ? r.m : null;
    if (t === null && m === null) { tips.push('checkSensors'); return out; }
    let level = 0; const bump = (l, s) => { if (l > level) { level = l; out.status = s; } };
    if (m !== null) {
      if (m > th.mHigh) { tips.push('tooWet'); bump(m > th.mHigh + 10 ? 2 : 1, 'wet'); }
      else if (m < th.mLow) { tips.push('tooDry'); bump(m < th.mLow - 15 ? 2 : 1, 'dry'); }
    }
    if (t !== null) {
      if (t > th.tHigh) { tips.push(profile === 'vermi' ? 'wormHot' : 'tooHot'); bump(2, 'hot'); }
      else if (t < th.tLow) { tips.push(profile === 'vermi' ? 'wormCold' : 'cooling'); bump(1, 'cool'); }
    }
    if (ctx.rain >= 5 && profile) tips.push('rainCover');
    if (t === null || m === null) { tips.push('checkSensors'); if (level === 0) return out; }
    if (level === 0) { out.status = 'healthy'; tips.push('keepMoist', 'airflow', 'turnWhen'); }
    out.level = ['good', 'warn', 'bad'][level];
    return out;
  }
  const api = { PROFILES, assess };
  if (typeof module !== 'undefined') module.exports = api; else root.Health = api;
})(this);
