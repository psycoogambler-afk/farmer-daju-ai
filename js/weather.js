/* Open-Meteo: free, no key, for non-commercial use. A forecast model, not an official IMD warning. */
const Weather = (() => {
  // Town coordinates are approximate. Use "My village" in the Weather page for your own spot.
  const PLACES = { Gangtok: [27.33, 88.61], Pakyong: [27.23, 88.59], Namchi: [27.17, 88.36], Soreng: [27.17, 88.20], Gyalshing: [27.29, 88.26], Mangan: [27.51, 88.53] };
  async function load(place, coords) {
    const [lat, lon] = coords || PLACES[place] || PLACES.Gangtok;
    const key = `wx:${lat},${lon}`;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=5`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json(); data.fetched = Date.now(); data.stale = false;
      try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
      return data;
    } catch (e) {
      try { const old = JSON.parse(localStorage.getItem(key)); if (old) { old.stale = true; return old; } } catch (x) {}
      return null;
    }
  }
  return { PLACES, load };
})();
