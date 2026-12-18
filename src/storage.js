/* Ium AAC — local profile storage (localStorage only; nothing leaves the device). */
(function () {
  var KEY = 'ium-aac-profile-v1';

  function defaults() {
    return {
      version: 1,
      lang: 'ko',
      onboarded: false,
      settings: {
        inputMode: 'touch',      // touch | dwell | scan | keyboard
        dwellMs: 1200,
        scanMode: 'auto',        // 'auto' | 'manual'
        scanSpeedMs: 1500,
        tileSize: 'md',          // sm | md | lg | xl
        theme: 'light',          // light | dark
        contrast: 'normal',      // normal | high
        colorSafe: false,
        reduceMotion: false,
        wideSpacing: false,
        symbols: 'both',         // both | text
        speechRate: 1,
        speakOnTap: true,
        bigOverlay: true,
        voiceURI: ''
      },
      customTiles: [],
      hiddenTiles: [],
      card: { name: '', contact: '', note: '' },
      history: []
    };
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function merge(base, incoming) {
    if (!incoming || typeof incoming !== 'object') return base;
    var out = clone(base);
    if (incoming.lang === 'ko' || incoming.lang === 'en') out.lang = incoming.lang;
    if (typeof incoming.onboarded === 'boolean') out.onboarded = incoming.onboarded;
    if (incoming.settings && typeof incoming.settings === 'object') {
      Object.keys(out.settings).forEach(function (k) {
        if (k in incoming.settings) out.settings[k] = incoming.settings[k];
      });
    }
    // clamp numeric settings into their supported ranges
    var s = out.settings;
    s.dwellMs = clamp(Number(s.dwellMs) || 1200, 400, 3000);
    s.scanSpeedMs = clamp(Number(s.scanSpeedMs) || 1500, 600, 4000);
    s.speechRate = clamp(Number(s.speechRate) || 1, 0.5, 1.6);
    if (['touch', 'dwell', 'scan', 'keyboard'].indexOf(s.inputMode) < 0) s.inputMode = 'touch';
    if (['auto', 'manual'].indexOf(s.scanMode) < 0) s.scanMode = 'auto';
    if (['sm', 'md', 'lg', 'xl'].indexOf(s.tileSize) < 0) s.tileSize = 'md';
    if (['light', 'dark'].indexOf(s.theme) < 0) s.theme = 'light';
    if (['normal', 'high'].indexOf(s.contrast) < 0) s.contrast = 'normal';
    if (['both', 'text'].indexOf(s.symbols) < 0) s.symbols = 'both';
    ['colorSafe', 'reduceMotion', 'wideSpacing', 'speakOnTap', 'bigOverlay'].forEach(function (k) {
      s[k] = !!s[k];
    });
    s.voiceURI = String(s.voiceURI || '');

    if (Array.isArray(incoming.customTiles)) {
      out.customTiles = incoming.customTiles.filter(function (t) {
        return t && typeof t.ko === 'string' && t.ko.trim() && typeof t.cat === 'string';
      }).slice(0, 200).map(function (t) {
        return {
          id: String(t.id || ('c-' + Math.random().toString(36).slice(2, 9))),
          ko: String(t.ko).slice(0, 24), en: String(t.en || t.ko).slice(0, 30),
          icon: String(t.icon || 'me'), cat: String(t.cat)
        };
      });
    }
    if (Array.isArray(incoming.hiddenTiles)) {
      out.hiddenTiles = incoming.hiddenTiles.map(String).slice(0, 400);
    }
    if (incoming.card && typeof incoming.card === 'object') {
      out.card = {
        name: String(incoming.card.name || '').slice(0, 60),
        contact: String(incoming.card.contact || '').slice(0, 80),
        note: String(incoming.card.note || '').slice(0, 200)
      };
    }
    if (Array.isArray(incoming.history)) {
      out.history = incoming.history.filter(function (h) {
        return h && typeof h.text === 'string';
      }).slice(0, 50).map(function (h) {
        return { text: String(h.text).slice(0, 300), ts: Number(h.ts) || Date.now(), src: String(h.src || 'talk') };
      });
    }
    return out;
  }

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      return merge(defaults(), JSON.parse(raw));
    } catch (e) {
      return defaults();
    }
  }

  function save(profile) {
    try { localStorage.setItem(KEY, JSON.stringify(profile)); return true; }
    catch (e) { return false; }
  }

  function clear() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  window.IUM = window.IUM || {};
  window.IUM.STORAGE = { KEY: KEY, defaults: defaults, load: load, save: save, clear: clear, merge: merge };
})();
