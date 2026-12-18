/* Ium AAC — speech output wrapper around the device's built-in SpeechSynthesis.
   Never throws; reports whether an utterance was actually handed to the engine. */
(function () {
  var lastError = null;

  function synth() {
    try { return (typeof window !== 'undefined' && window.speechSynthesis) ? window.speechSynthesis : null; }
    catch (e) { return null; }
  }

  function supported() {
    return !!(synth() && typeof window.SpeechSynthesisUtterance === 'function');
  }

  function voices(lang) {
    var s = synth();
    if (!s || typeof s.getVoices !== 'function') return [];
    var all = [];
    try { all = s.getVoices() || []; } catch (e) { all = []; }
    if (!lang) return all;
    var prefix = lang.slice(0, 2).toLowerCase();
    return all.filter(function (v) { return String(v.lang || '').toLowerCase().indexOf(prefix) === 0; });
  }

  function pickVoice(lang, voiceURI) {
    var list = voices(lang);
    if (!list.length) return null;
    if (voiceURI) {
      for (var i = 0; i < list.length; i++) if (list[i].voiceURI === voiceURI || list[i].name === voiceURI) return list[i];
    }
    var local = list.filter(function (v) { return v.localService; });
    return (local.length ? local : list)[0];
  }

  /**
   * Speak `text`. opts: { lang, rate, voiceURI, onstart, onend }
   * returns true if the utterance was handed to the engine.
   */
  function speak(text, opts) {
    opts = opts || {};
    text = String(text == null ? '' : text).trim();
    if (!text) return false;
    var s = synth();
    if (!s) { lastError = 'unsupported'; opts.onerror && opts.onerror('unsupported'); return false; }
    var lang = opts.lang || 'ko-KR';
    try {
      if (typeof s.cancel === 'function') s.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = lang;
      var rate = Number(opts.rate);
      u.rate = isFinite(rate) ? Math.min(2, Math.max(0.5, rate)) : 1;
      var v = pickVoice(lang, opts.voiceURI);
      if (v) u.voice = v;
      u.onstart = function () { opts.onstart && opts.onstart(); };
      u.onend = function () { opts.onend && opts.onend(); };
      u.onerror = function (ev) { lastError = (ev && ev.error) || 'error'; opts.onend && opts.onend(); };
      s.speak(u);
      return true;
    } catch (e) {
      lastError = String(e && e.message || e);
      opts.onerror && opts.onerror(lastError);
      return false;
    }
  }

  function cancel() {
    var s = synth();
    try { if (s && typeof s.cancel === 'function') s.cancel(); } catch (e) {}
  }

  window.IUM = window.IUM || {};
  window.IUM.SPEECH = {
    supported: supported, voices: voices, speak: speak, cancel: cancel,
    lastError: function () { return lastError; }
  };
})();
