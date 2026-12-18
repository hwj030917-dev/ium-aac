/* Ium AAC — application logic (vanilla JS, no dependencies, no network). */
(function () {
  'use strict';
  var ICONS = window.IUM.ICONS, BOARD = window.IUM.BOARD, I18N = window.IUM.I18N;
  var STORAGE = window.IUM.STORAGE, SPEECH = window.IUM.SPEECH, ACCESS = window.IUM.ACCESS;

  var profile = STORAGE.load();
  var state = {
    screen: 'talk',
    cat: 'core',
    sentence: [],
    pain: { regions: [], level: 0, sensations: [], timing: null },
    overlayTimer: null,
    overlayToken: 0,
    welcomeMode: 'touch',
    toastTimer: null
  };
  var scanner = ACCESS.Scanner();
  var $ = function (id) { return document.getElementById(id); };
  var SVG_NS = 'http://www.w3.org/2000/svg';

  // ── Helpers ───────────────────────────────────────────────────────────
  function t(key) {
    var dict = I18N[profile.lang] || I18N.ko;
    if (key in dict) return dict[key];
    return I18N.ko[key] != null ? I18N.ko[key] : key;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) {
    var inner = ICONS[id] || ICONS.me;
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  function speechLang() { return profile.lang === 'ko' ? 'ko-KR' : 'en-US'; }
  function tileLabel(tile) { return profile.lang === 'ko' ? tile.ko : tile.en; }
  function tileSay(tile) { return profile.lang === 'ko' ? (tile.sayKo || tile.ko) : (tile.sayEn || tile.en); }
  function allTiles() { return BOARD.tiles.concat(profile.customTiles || []); }
  function findTile(id) {
    var all = allTiles();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function catDef(id) {
    for (var i = 0; i < BOARD.categories.length; i++) if (BOARD.categories[i].id === id) return BOARD.categories[i];
    return BOARD.categories[0];
  }
  function visibleTiles(cat) {
    var hidden = profile.hiddenTiles || [];
    return allTiles().filter(function (tl) { return tl.cat === cat && hidden.indexOf(tl.id) < 0; });
  }
  function chunk(arr, n) {
    var out = [];
    for (var i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
    return out;
  }
  function save() { STORAGE.save(profile); }

  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { el.hidden = true; }, 3400);
  }

  function isModalOpen() {
    return !$('welcome').hidden || !$('pain-card-modal').hidden || !$('speak-overlay').hidden;
  }

  // ── Settings → DOM ────────────────────────────────────────────────────
  function applySettings() {
    var s = profile.settings, de = document.documentElement;
    de.lang = profile.lang;
    de.dataset.theme = s.theme;
    de.dataset.contrast = s.contrast;
    de.dataset.tile = s.tileSize;
    de.dataset.colorsafe = s.colorSafe ? 'true' : 'false';
    de.dataset.motion = s.reduceMotion ? 'true' : 'false';
    de.dataset.spacing = s.wideSpacing ? 'wide' : 'normal';
    de.dataset.symbols = s.symbols;
    updateStatus();
  }

  function hintForMode() {
    var s = profile.settings;
    if (s.inputMode === 'dwell') return t('hint_dwell').replace('{s}', (s.dwellMs / 1000).toFixed(1));
    if (s.inputMode === 'scan') return s.scanMode === 'manual' ? t('hint_scan_manual') : t('hint_scan_auto');
    if (s.inputMode === 'keyboard') return t('hint_keyboard');
    return t('hint_touch');
  }
  function updateStatus() {
    var s = profile.settings;
    $('mode-chip').textContent = t('mode_badge') + ' · ' + t('mode_' + s.inputMode);
    $('status-hint').textContent = hintForMode();
  }

  // ── i18n ──────────────────────────────────────────────────────────────
  function applyLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });
    $('brand-name').textContent = t('brand');
    $('brand-tagline').textContent = t('tagline');
    $('footer-text').textContent = t('footer_offline');
    $('lang-toggle').textContent = t('langButton');
    $('lang-toggle').setAttribute('aria-label', t('langButtonAria'));
    $('skip-link').textContent = t('skip');
    $('type-input').setAttribute('placeholder', t('type_placeholder'));
    $('import-paste').setAttribute('placeholder', t('import_placeholder'));
    $('card-name').setAttribute('placeholder', t('card_name_ph'));
    $('card-contact').setAttribute('placeholder', t('card_contact_ph'));
    $('card-note').setAttribute('placeholder', t('card_note_ph'));
    document.title = profile.lang === 'ko'
      ? '이음말 · Ium AAC — 손끝에서 목소리까지'
      : 'Ium AAC · 이음말 — From fingertips to voice';
    document.querySelector('.main-nav').setAttribute('aria-label', profile.lang === 'ko' ? '주요 화면' : 'Main screens');
    $('sentence').setAttribute('aria-label', t('aria_sentence'));
    $('tile-grid').setAttribute('aria-label', t('aria_tiles'));
    $('cat-tabs').setAttribute('aria-label', t('cat_nav'));
  }

  // ── Speech ────────────────────────────────────────────────────────────
  function showOverlay(text) {
    var s = profile.settings;
    if (!s.bigOverlay) return;
    var ov = $('speak-overlay');
    if (ov.hidden) state.overlayReturn = document.activeElement;
    $('speak-overlay-text').textContent = text;
    ov.hidden = false;
    try { $('speak-overlay-close').focus({ preventScroll: true }); } catch (e) {}
    state.overlayToken++;
    var token = state.overlayToken;
    if (state.overlayTimer) clearTimeout(state.overlayTimer);
    state.overlayTimer = setTimeout(function () {
      if (token === state.overlayToken) hideOverlay();
    }, Math.max(2600, Math.min(9000, text.length * 160)));
  }
  function hideOverlay() {
    state.overlayToken++;
    if (state.overlayTimer) { clearTimeout(state.overlayTimer); state.overlayTimer = null; }
    var ov = $('speak-overlay');
    if (ov.hidden) return;
    ov.hidden = true;
    var back = state.overlayReturn;
    state.overlayReturn = null;
    if (back && document.contains(back) && typeof back.focus === 'function') {
      try { back.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function doSpeak(text, opts) {
    opts = opts || {};
    var s = profile.settings;
    var ok = SPEECH.speak(text, {
      lang: speechLang(), rate: s.speechRate, voiceURI: s.voiceURI,
      onend: function () { if (opts.overlay) hideOverlay(); }
    });
    if (!ok) toast(t('toast_no_tts'));
    return ok;
  }

  function pushHistory(text, src) {
    profile.history.unshift({ text: String(text).slice(0, 300), ts: Date.now(), src: src || 'talk' });
    if (profile.history.length > 50) profile.history.length = 50;
    save();
  }

  // Main "speak" for anything that is a message (records history + optional overlay).
  function sayMessage(text, src, useOverlay) {
    text = String(text || '').trim();
    if (!text) return false;
    pushHistory(text, src);
    if (useOverlay !== false) showOverlay(text);
    var ok = doSpeak(text, { overlay: useOverlay !== false });
    if (state.screen === 'history') renderHistory();
    return ok;
  }

  // ── Talk screen ───────────────────────────────────────────────────────
  function renderTabs() {
    var wrap = $('cat-tabs');
    wrap.innerHTML = '';
    BOARD.categories.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-tab' + (c.id === state.cat ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', c.id === state.cat ? 'true' : 'false');
      btn.setAttribute('data-cat', c.id);
      btn.setAttribute('data-dwell', '');
      btn.style.setProperty('--hue', 'var(--h-' + c.hue + ')');
      btn.style.setProperty('--hue-soft', 'var(--h-' + c.hue + '-soft)');
      btn.style.setProperty('--hue-ink', 'var(--h-' + c.hue + '-ink)');
      btn.innerHTML = icon(c.icon) + '<span>' + esc(profile.lang === 'ko' ? c.ko : c.en) + '</span>' +
        '<span class="tab-count">' + visibleTiles(c.id).length + '</span>';
      btn.addEventListener('click', function () { selectCategory(c.id); });
      wrap.appendChild(btn);
    });
  }

  function renderTiles() {
    var grid = $('tile-grid');
    var c = catDef(state.cat);
    grid.dataset.hue = c.hue;
    var tiles = visibleTiles(state.cat);
    grid.innerHTML = '';
    tiles.forEach(function (tl) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tile';
      btn.setAttribute('data-tile-id', tl.id);
      btn.setAttribute('data-dwell', '');
      if (tl.action) btn.setAttribute('data-action', tl.action);
      btn.setAttribute('aria-label', tileLabel(tl));
      btn.innerHTML = '<span class="tile-icon">' + icon(tl.icon) + '</span><span class="tile-word">' + esc(tileLabel(tl)) + '</span>';
      btn.addEventListener('click', function () { onTile(tl); });
      grid.appendChild(btn);
    });
    grid.hidden = tiles.length === 0;
  }

  function renderQuick() {
    var wrap = $('quick');
    wrap.innerHTML = '';
    BOARD.quick.forEach(function (q) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-btn';
      btn.setAttribute('data-dwell', '');
      btn.setAttribute('data-quick-id', q.id);
      btn.innerHTML = icon(q.icon) + '<span>' + esc(profile.lang === 'ko' ? q.ko : q.en) + '</span>';
      btn.addEventListener('click', function () {
        sayMessage(profile.lang === 'ko' ? q.ko : q.en, 'quick');
      });
      wrap.appendChild(btn);
    });
  }

  function renderSentence() {
    var wrap = $('sentence');
    wrap.innerHTML = '';
    wrap.hidden = state.sentence.length === 0;
    $('sentence-empty').hidden = state.sentence.length !== 0;
    state.sentence.forEach(function (tl, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sentence-chip';
      btn.setAttribute('data-dwell', '');
      btn.setAttribute('aria-label', t('tile_remove_aria').replace('{w}', tileLabel(tl)));
      btn.innerHTML = '<span class="chip-ic">' + icon(tl.icon) + '</span><span>' + esc(tileLabel(tl)) + '</span><span class="chip-x" aria-hidden="true">×</span>';
      btn.addEventListener('click', function () {
        state.sentence.splice(i, 1);
        renderSentence();
        refreshScanner();
      });
      wrap.appendChild(btn);
    });
    refreshScanner();
  }

  function onTile(tl) {
    if (tl.action === 'pain') { switchScreen('pain'); return; }
    state.sentence.push(tl);
    renderSentence();
    if (profile.settings.speakOnTap) {
      doSpeak(tileSay(tl), { overlay: false });
    }
  }

  function selectCategory(id) {
    state.cat = id;
    renderTabs();
    renderTiles();
    refreshScanner();
  }

  function sentenceText() {
    return state.sentence.map(tileSay).join(' ');
  }

  function speakSentence() {
    var text = sentenceText();
    if (!text) return;
    sayMessage(text, 'talk');
  }

  function backspace() {
    if (!state.sentence.length) return;
    state.sentence.pop();
    renderSentence();
  }

  function clearSentence() {
    state.sentence = [];
    renderSentence();
  }

  function speakTyped() {
    var input = $('type-input');
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    sayMessage(text, 'typed');
  }

  // ── Pain screen ───────────────────────────────────────────────────────
  var BODY_BASE =
    '<ellipse cx="100" cy="46" rx="25" ry="29" class="body-fill"/>' +
    '<ellipse cx="74" cy="49" rx="4.5" ry="8" class="body-fill"/>' +
    '<ellipse cx="126" cy="49" rx="4.5" ry="8" class="body-fill"/>' +
    '<rect x="88" y="70" width="24" height="20" rx="6" class="body-fill"/>' +
    '<ellipse cx="71" cy="100" rx="15" ry="13" class="body-fill"/>' +
    '<ellipse cx="129" cy="100" rx="15" ry="13" class="body-fill"/>' +
    '<path d="M74 92 C84 86 116 86 126 92 L133 140 C135 168 133 196 127 232 L73 232 C67 196 65 168 67 140 Z" class="body-fill"/>' +
    '<path d="M60 98 C50 106 46 130 44 160 L40 206 C39 216 45 222 52 220 C58 218 60 212 61 204 L68 160 C70 136 72 116 76 104 Z" class="body-fill"/>' +
    '<path d="M140 98 C150 106 154 130 156 160 L160 206 C161 216 155 222 148 220 C142 218 140 212 139 204 L132 160 C130 136 128 116 124 104 Z" class="body-fill"/>' +
    '<circle cx="47" cy="218" r="11" class="body-fill"/><circle cx="153" cy="218" r="11" class="body-fill"/>' +
    '<path d="M73 230 L100 230 L99 298 L95 356 L75 356 L71 298 Z" class="body-fill"/>' +
    '<path d="M127 230 L100 230 L101 298 L105 356 L125 356 L129 298 Z" class="body-fill"/>' +
    '<ellipse cx="84" cy="360" rx="15" ry="9" class="body-fill"/><ellipse cx="116" cy="360" rx="15" ry="9" class="body-fill"/>';

  var REGION_SHAPES = {
    head: '<ellipse cx="100" cy="44" rx="27" ry="31"/>',
    eyes: '<circle cx="89" cy="45" r="7"/><circle cx="111" cy="45" r="7"/>',
    ears: '<circle cx="72" cy="50" r="8"/><circle cx="128" cy="50" r="8"/>',
    throat: '<rect x="88" y="72" width="24" height="22" rx="7"/>',
    shoulder: '<ellipse cx="72" cy="99" rx="15" ry="12"/><ellipse cx="128" cy="99" rx="15" ry="12"/>',
    chest: '<rect x="80" y="106" width="40" height="40" rx="14"/>',
    belly: '<rect x="80" y="150" width="40" height="46" rx="16"/>',
    arm: '<rect x="44" y="112" width="19" height="92" rx="9.5"/><rect x="137" y="112" width="19" height="92" rx="9.5"/>',
    hand: '<circle cx="47" cy="218" r="13"/><circle cx="153" cy="218" r="13"/>',
    leg: '<rect x="73" y="236" width="25" height="72" rx="10"/><rect x="102" y="236" width="25" height="72" rx="10"/>',
    knee: '<circle cx="85" cy="312" r="13"/><circle cx="115" cy="312" r="13"/>',
    foot: '<ellipse cx="84" cy="359" rx="16" ry="11"/><ellipse cx="116" cy="359" rx="16" ry="11"/>',
    back: '<rect x="80" y="104" width="40" height="56" rx="14"/>',
    waist: '<rect x="78" y="164" width="44" height="36" rx="14"/>',
    hip: '<rect x="73" y="202" width="54" height="32" rx="14"/>'
  };
  var FRONT_ORDER = ['head', 'ears', 'eyes', 'throat', 'shoulder', 'chest', 'belly', 'arm', 'hand', 'leg', 'knee', 'foot'];
  var BACK_ORDER = ['head', 'shoulder', 'arm', 'hand', 'back', 'hip', 'waist', 'leg', 'knee', 'foot'];

  function regionById(id) {
    for (var i = 0; i < BOARD.painRegions.length; i++) if (BOARD.painRegions[i].id === id) return BOARD.painRegions[i];
    return null;
  }
  function regionLabel(r) { return profile.lang === 'ko' ? r.ko : r.en; }

  function buildBody(view) {
    var order = view === 'front' ? FRONT_ORDER : BACK_ORDER;
    var html = '<svg viewBox="0 0 200 380" role="group" aria-label="' + esc(view === 'front' ? t('pain_front') : t('pain_back')) + '">' + BODY_BASE;
    order.forEach(function (id) {
      var r = regionById(id);
      if (!r) return;
      html += '<g class="region" data-region="' + id + '" role="button" tabindex="0" aria-pressed="false" aria-label="' +
        esc(t('pain_region_aria').replace('{r}', regionLabel(r))) + '">' + REGION_SHAPES[id] + '</g>';
    });
    return html + '</svg>';
  }

  function buildBodies() {
    $('pain-front').innerHTML = buildBody('front');
    $('pain-back').innerHTML = buildBody('back');
    syncRegionMarks();
  }

  function syncRegionMarks() {
    document.querySelectorAll('.region').forEach(function (g) {
      var sel = state.pain.regions.indexOf(g.getAttribute('data-region')) >= 0;
      g.classList.toggle('sel', sel);
      g.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
  }

  function toggleRegion(id) {
    var idx = state.pain.regions.indexOf(id);
    if (idx >= 0) state.pain.regions.splice(idx, 1);
    else state.pain.regions.push(id);
    syncRegionMarks();
    renderPain(true);
  }

  function toggleSensation(id) {
    var idx = state.pain.sensations.indexOf(id);
    if (idx >= 0) state.pain.sensations.splice(idx, 1);
    else state.pain.sensations.push(id);
    renderPain(true);
  }
  function setTiming(id) {
    state.pain.timing = state.pain.timing === id ? null : id;
    renderPain(true);
  }

  function painSentenceKo() {
    var p = state.pain;
    if (!p.regions.length) return '';
    var parts = p.regions.map(regionById).filter(Boolean);
    var subject = parts[0].ko;
    for (var i = 1; i < parts.length; i++) {
      var prev = parts[i - 1];
      subject += (prev.particle === '이' ? '과 ' : '와 ') + parts[i].ko;
    }
    var last = parts[parts.length - 1];
    var level = Number(p.level) || 0;
    var out = subject + last.particle + ' ' + (level > 0 ? level + '만큼 ' : '') + '아파요.';
    p.sensations.map(function (id) {
      for (var j = 0; j < BOARD.painSensations.length; j++) if (BOARD.painSensations[j].id === id) return BOARD.painSensations[j].ko;
      return '';
    }).forEach(function (s) { if (s) out += ' ' + s + '.'; });
    if (p.timing) {
      for (var k = 0; k < BOARD.painTiming.length; k++) {
        if (BOARD.painTiming[k].id === p.timing) out += ' ' + BOARD.painTiming[k].ko + ' 아파요.';
      }
    }
    return out;
  }

  function painSentenceEn() {
    var p = state.pain;
    if (!p.regions.length) return '';
    var names = p.regions.map(regionById).filter(Boolean).map(function (r) { return r.en; });
    var joined = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
    var level = Number(p.level) || 0;
    var out = 'My ' + joined + ' ' + (names.length > 1 ? 'hurt.' : 'hurts.');
    if (level > 0) out += ' Pain level ' + level + ' out of 10.';
    p.sensations.forEach(function (id) {
      for (var j = 0; j < BOARD.painSensations.length; j++) if (BOARD.painSensations[j].id === id) out += ' ' + BOARD.painSensations[j].en + '.';
    });
    if (p.timing) {
      for (var k = 0; k < BOARD.painTiming.length; k++) {
        if (BOARD.painTiming[k].id === p.timing) out += ' It hurts ' + BOARD.painTiming[k].en + '.';
      }
    }
    return out;
  }

  function painSentence() { return profile.lang === 'ko' ? painSentenceKo() : painSentenceEn(); }

  function renderPainSentenceOnly() {
    var text = painSentence();
    var p = $('pain-sentence');
    p.textContent = text || t('pain_sentence_empty');
    p.classList.toggle('is-empty', !text);
    $('pain-say').disabled = !text;
    $('pain-show-card').disabled = !text;
    $('pain-card-text').textContent = text;
  }

  function renderPain(updateSentence) {
    // region chips
    var chips = $('pain-region-chips');
    chips.innerHTML = '';
    state.pain.regions.forEach(function (id) {
      var r = regionById(id);
      if (!r) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip is-sel'; b.setAttribute('data-dwell', '');
      b.innerHTML = esc(regionLabel(r)) + ' <span class="chip-x" aria-hidden="true">×</span>';
      b.setAttribute('aria-label', regionLabel(r) + ' — ' + t('deselect'));
      b.addEventListener('click', function () { toggleRegion(id); });
      chips.appendChild(b);
    });
    $('pain-region-empty').hidden = state.pain.regions.length > 0;

    // level
    var lv = $('pain-level');
    lv.value = String(state.pain.level);
    lv.setAttribute('aria-valuetext', state.pain.level + ' — ' + t('pain_levels')[state.pain.level]);
    $('pain-level-num').textContent = String(state.pain.level);
    $('pain-level-word').textContent = t('pain_levels')[state.pain.level];

    // sensations
    var sens = $('pain-sensations');
    sens.innerHTML = '';
    BOARD.painSensations.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip' + (state.pain.sensations.indexOf(s.id) >= 0 ? ' is-sel' : '');
      b.setAttribute('data-dwell', '');
      b.setAttribute('aria-pressed', state.pain.sensations.indexOf(s.id) >= 0 ? 'true' : 'false');
      b.textContent = profile.lang === 'ko' ? s.ko : s.en;
      b.addEventListener('click', function () { toggleSensation(s.id); });
      sens.appendChild(b);
    });

    // timing
    var tim = $('pain-timing');
    tim.innerHTML = '';
    BOARD.painTiming.forEach(function (tm) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip' + (state.pain.timing === tm.id ? ' is-sel' : '');
      b.setAttribute('data-dwell', '');
      b.setAttribute('aria-pressed', state.pain.timing === tm.id ? 'true' : 'false');
      b.textContent = profile.lang === 'ko' ? tm.ko : tm.en;
      b.addEventListener('click', function () { setTiming(tm.id); });
      tim.appendChild(b);
    });

    if (updateSentence !== false) renderPainSentenceOnly();
  }

  function clearPain() {
    state.pain = { regions: [], level: 0, sensations: [], timing: null };
    syncRegionMarks();
    renderPain();
  }

  function openPainCard() {
    var text = painSentence();
    if (!text) return;
    $('pain-card-text').textContent = text;
    $('pain-card-modal').hidden = false;
    $('pain-card-close').focus();
  }
  function closePainCard() {
    $('pain-card-modal').hidden = true;
    $('pain-show-card').focus();
  }

  // ── Card screen ───────────────────────────────────────────────────────
  function renderCard() {
    var ko = $('card-statement-ko'), en = $('card-statement-en');
    ko.textContent = BOARD.cardStatement.ko;
    en.textContent = BOARD.cardStatement.en;
    ko.className = 'card-statement' + (profile.lang === 'ko' ? '' : ' secondary');
    en.className = 'card-statement' + (profile.lang === 'en' ? '' : ' secondary');

    var det = $('card-details');
    det.innerHTML = '';
    var c = profile.card || {};
    var rows = [['card_name', c.name], ['card_contact', c.contact], ['card_note', c.note]];
    var any = false;
    rows.forEach(function (row) {
      if (!row[1]) return;
      any = true;
      var d = document.createElement('div');
      d.className = 'card-detail';
      d.innerHTML = '<b>' + esc(t(row[0])) + '</b><span>' + esc(row[1]) + '</span>';
      det.appendChild(d);
    });
    det.hidden = !any;

    var wrap = $('card-buttons');
    wrap.innerHTML = '';
    BOARD.cardButtons.forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'btn'; btn.setAttribute('data-dwell', '');
      btn.innerHTML = icon(b.icon) + '<span>' + esc(profile.lang === 'ko' ? b.ko : b.en) + '</span>';
      btn.addEventListener('click', function () { sayMessage(profile.lang === 'ko' ? b.ko : b.en, 'card'); });
      wrap.appendChild(btn);
    });
  }

  function speakCardStatement() {
    sayMessage(profile.lang === 'ko' ? BOARD.cardStatement.ko : BOARD.cardStatement.en, 'card');
  }

  // ── History screen ────────────────────────────────────────────────────
  function fmtTime(ts) {
    try {
      return new Intl.DateTimeFormat(profile.lang === 'ko' ? 'ko-KR' : 'en-US', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(ts));
    } catch (e) { return new Date(ts).toLocaleString(); }
  }
  var SRC_LABEL = { talk: { ko: '문장', en: 'sentence' }, quick: { ko: '빠른 말', en: 'quick' }, typed: { ko: '직접 입력', en: 'typed' }, pain: { ko: '아픔', en: 'pain' }, card: { ko: '카드', en: 'card' } };

  function renderHistory() {
    var list = $('history-list');
    list.innerHTML = '';
    var h = profile.history || [];
    $('history-empty').hidden = h.length > 0;
    $('history-clear').disabled = h.length === 0;
    h.forEach(function (item, i) {
      var li = document.createElement('li');
      li.className = 'history-item';
      var src = SRC_LABEL[item.src] || SRC_LABEL.talk;
      li.innerHTML = '<span class="h-time">' + esc(fmtTime(item.ts)) + '</span>' +
        '<span class="h-text"></span>' +
        '<span class="h-src">' + esc(src[profile.lang]) + '</span>';
      li.querySelector('.h-text').textContent = item.text;
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'btn'; btn.setAttribute('data-dwell', '');
      btn.textContent = t('history_replay');
      btn.addEventListener('click', function () {
        showOverlay(item.text);
        doSpeak(item.text, { overlay: true });
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  // ── Settings screen ───────────────────────────────────────────────────
  function populateVoiceSelect() {
    var sel = $('set-voice');
    var list = SPEECH.voices(speechLang());
    sel.innerHTML = '<option value="">' + esc(t('voice_auto')) + '</option>';
    list.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v.voiceURI || v.name;
      o.textContent = v.name + (v.localService ? '' : ' (online)');
      sel.appendChild(o);
    });
    sel.value = profile.settings.voiceURI || '';
  }

  function populateTileFormSelects() {
    var iconSel = $('new-tile-icon');
    if (iconSel.options.length === 0) {
      Object.keys(ICONS).sort().forEach(function (id) {
        var o = document.createElement('option');
        o.value = id; o.textContent = id;
        iconSel.appendChild(o);
      });
    }
    var catSel = $('new-tile-cat');
    if (catSel.options.length === 0) {
      BOARD.categories.forEach(function (c) {
        var o = document.createElement('option');
        o.value = c.id; o.textContent = c.ko + ' · ' + c.en;
        catSel.appendChild(o);
      });
      catSel.value = 'core';
    }
  }

  function renderSettingsTiles() {
    // custom tiles
    var cl = $('custom-tile-list');
    cl.innerHTML = '';
    var custom = profile.customTiles || [];
    if (custom.length) {
      custom.forEach(function (tl, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'chip is-sel';
        b.innerHTML = esc(tileLabel(tl)) + ' <span class="chip-x" aria-hidden="true">×</span>';
        b.setAttribute('aria-label', tl.ko + ' — ' + t('deselect'));
        b.addEventListener('click', function () {
          profile.customTiles.splice(i, 1);
          save(); renderSettingsTiles(); renderTabs(); renderTiles();
          toast(t('toast_saved'));
        });
        cl.appendChild(b);
      });
    }

    // hide list
    var hl = $('tile-hide-list');
    hl.innerHTML = '';
    var hidden = profile.hiddenTiles || [];
    allTiles().forEach(function (tl) {
      if (hidden.indexOf(tl.id) >= 0) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tile-chip';
      b.setAttribute('data-hide-id', tl.id);
      b.innerHTML = icon(tl.icon) + '<span>' + esc(tileLabel(tl)) + '</span><span aria-hidden="true">×</span>';
      b.addEventListener('click', function () {
        profile.hiddenTiles.push(tl.id);
        save(); renderSettingsTiles(); renderTabs(); renderTiles();
        toast(t('toast_hidden'));
      });
      hl.appendChild(b);
    });

    // hidden list
    var rl = $('tile-hidden-list');
    rl.innerHTML = '';
    hidden.forEach(function (id) {
      var tl = findTile(id);
      var label = tl ? tileLabel(tl) : id;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tile-chip restore';
      b.setAttribute('data-restore-id', id);
      b.innerHTML = '<span>' + esc(label) + '</span><span aria-hidden="true">↺</span>';
      b.addEventListener('click', function () {
        profile.hiddenTiles = profile.hiddenTiles.filter(function (x) { return x !== id; });
        save(); renderSettingsTiles(); renderTabs(); renderTiles();
        toast(t('toast_restored'));
      });
      rl.appendChild(b);
    });
  }

  function syncSettingsUI() {
    var s = profile.settings;
    ['inputMode', 'tileSize', 'symbols', 'theme', 'contrast'].forEach(function (name) {
      document.querySelectorAll('input[name="' + name + '"]').forEach(function (inp) {
        var val = name === 'inputMode' ? s.inputMode : s[name];
        inp.checked = (inp.value === val);
      });
    });
    $('set-dwell').value = String(s.dwellMs);
    $('set-dwell-val').textContent = (s.dwellMs / 1000).toFixed(1) + '초';
    if (profile.lang === 'en') $('set-dwell-val').textContent = (s.dwellMs / 1000).toFixed(1) + 's';
    $('set-scan-mode').value = s.scanMode;
    $('set-scan-speed').value = String(s.scanSpeedMs);
    $('set-scan-speed-val').textContent = (s.scanSpeedMs / 1000).toFixed(1) + (profile.lang === 'ko' ? '초' : 's');
    $('set-colorsafe').checked = !!s.colorSafe;
    $('set-motion').checked = !!s.reduceMotion;
    $('set-spacing').checked = !!s.wideSpacing;
    $('set-rate').value = String(s.speechRate);
    $('set-rate-val').textContent = Number(s.speechRate).toFixed(2) + '×';
    $('set-speak-tap').checked = !!s.speakOnTap;
    $('set-overlay').checked = !!s.bigOverlay;
    populateVoiceSelect();
    populateTileFormSelects();
    renderSettingsTiles();
    $('card-name').value = (profile.card && profile.card.name) || '';
    $('card-contact').value = (profile.card && profile.card.contact) || '';
    $('card-note').value = (profile.card && profile.card.note) || '';
  }

  function onSettingChange(key, value) {
    profile.settings[key] = value;
    save();
    applySettings();
    onInputModeMaybeChanged();
  }

  function onInputModeMaybeChanged() {
    var s = profile.settings;
    if (s.inputMode !== 'scan') {
      if (scanner.isActive()) scanner.stop();
    } else {
      startScanner();
    }
    ACCESS.Dwell.clear();
  }

  // ── Scanner wiring ────────────────────────────────────────────────────
  function gridCols() {
    try {
      var cols = getComputedStyle($('tile-grid')).gridTemplateColumns;
      if (!cols || cols === 'none') return 4;
      var n = cols.trim().split(/\s+/).length;
      return n > 0 ? n : 4;
    } catch (e) { return 4; }
  }

  function screenButtons(screenEl) {
    return Array.prototype.slice.call(screenEl.querySelectorAll('button:not([disabled]), .region')).filter(function (el) {
      return el.offsetParent !== null || el.tagName.toLowerCase() === 'g';
    });
  }

  function getScanGroups() {
    var groups = [];
    var navs = Array.prototype.slice.call(document.querySelectorAll('.main-nav .nav-btn'));
    if (navs.length) groups.push(navs);
    var scr = $('screen-' + state.screen);
    if (!scr || scr.hidden) return groups;
    if (state.screen === 'talk') {
      groups.push(['btn-speak', 'btn-back', 'btn-clear'].map($).filter(Boolean));
      var quicks = Array.prototype.slice.call(document.querySelectorAll('#quick .quick-btn'));
      if (quicks.length) groups.push(quicks);
      var tabs = Array.prototype.slice.call(document.querySelectorAll('#cat-tabs .cat-tab'));
      if (tabs.length) groups.push(tabs);
      var tiles = Array.prototype.slice.call(document.querySelectorAll('#tile-grid .tile'));
      chunk(tiles, gridCols()).forEach(function (row) { groups.push(row); });
    } else {
      chunk(screenButtons(scr), 4).forEach(function (row) { groups.push(row); });
    }
    return groups;
  }

  function startScanner() {
    scanner.start({
      getGroups: getScanGroups,
      mode: function () { return profile.settings.scanMode; },
      speedMs: function () { return profile.settings.scanSpeedMs; },
      onActivate: function (el) {
        if (el.classList && el.classList.contains('region')) {
          toggleRegion(el.getAttribute('data-region'));
        } else if (typeof el.click === 'function') {
          el.click();
        }
      }
    });
  }

  function refreshScanner() {
    if (profile.settings.inputMode === 'scan' && scanner.isActive()) scanner.refresh();
  }

  // ── Screens ───────────────────────────────────────────────────────────
  function switchScreen(name) {
    state.screen = name;
    ['talk', 'pain', 'card', 'history', 'settings'].forEach(function (n) {
      $('screen-' + n).hidden = n !== name;
    });
    document.querySelectorAll('.main-nav .nav-btn').forEach(function (b) {
      var on = b.getAttribute('data-screen') === name;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (name === 'talk') { renderTabs(); renderTiles(); renderSentence(); renderQuick(); }
    if (name === 'pain') { buildBodies(); renderPain(); }
    if (name === 'card') renderCard();
    if (name === 'history') renderHistory();
    if (name === 'settings') syncSettingsUI();
    try { window.scrollTo(0, 0); } catch (e) {}
    if (profile.settings.inputMode === 'scan') {
      if (scanner.isActive()) scanner.refresh();
      else startScanner();
    }
  }

  // ── Export / import ───────────────────────────────────────────────────
  function exportProfile() {
    try {
      var blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = 'ium-aac-profile.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      toast(t('toast_exported'));
    } catch (e) { toast(t('toast_import_error')); }
  }

  function importProfileObject(obj) {
    if (!obj || typeof obj !== 'object' || !('settings' in obj || 'customTiles' in obj || 'history' in obj || 'lang' in obj || 'card' in obj)) {
      toast(t('toast_import_error'));
      return false;
    }
    var keepLang = profile.lang;
    profile = STORAGE.merge(STORAGE.defaults(), obj);
    profile.onboarded = true;
    if (!obj.lang) profile.lang = keepLang;
    save();
    applyLanguage();
    applySettings();
    syncSettingsUI();
    renderTabs(); renderTiles(); renderQuick(); renderSentence(); renderCard(); renderHistory(); buildBodies(); renderPain();
    if (state.screen === 'settings') syncSettingsUI();
    if (profile.settings.inputMode === 'scan') startScanner(); else scanner.stop();
    toast(t('toast_imported'));
    return true;
  }

  // ── Welcome ───────────────────────────────────────────────────────────
  function openWelcome() {
    state.welcomeMode = profile.settings.inputMode || 'touch';
    document.querySelectorAll('.welcome-opt').forEach(function (b) {
      b.classList.toggle('is-selected', b.getAttribute('data-mode') === state.welcomeMode);
      b.setAttribute('aria-pressed', b.getAttribute('data-mode') === state.welcomeMode ? 'true' : 'false');
    });
    $('welcome').hidden = false;
    $('welcome-start').focus();
  }
  function closeWelcome() {
    profile.onboarded = true;
    save();
    $('welcome').hidden = true;
    switchScreen('talk');
  }

  // ── Event wiring ──────────────────────────────────────────────────────
  // Keep keyboard focus inside the open dialog.
  function trapFocus(e, container) {
    if (e.key !== 'Tab') return;
    var list = Array.prototype.filter.call(
      container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.disabled && el.offsetParent !== null; }
    );
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!container.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }

  function wireEvents() {
    // nav
    document.querySelectorAll('.main-nav .nav-btn').forEach(function (b) {
      b.addEventListener('click', function () { switchScreen(b.getAttribute('data-screen')); });
    });
    $('lang-toggle').addEventListener('click', function () {
      profile.lang = profile.lang === 'ko' ? 'en' : 'ko';
      save();
      applyLanguage();
      applySettings();
      syncSettingsUI();
      renderTabs(); renderTiles(); renderQuick(); renderSentence();
      renderPain(); buildBodies(); renderPainSentenceOnly();
      renderCard(); renderHistory();
      if (profile.settings.inputMode === 'scan' && scanner.isActive()) scanner.refresh();
    });

    // talk actions
    $('btn-speak').addEventListener('click', speakSentence);
    $('btn-back').addEventListener('click', backspace);
    $('btn-clear').addEventListener('click', clearSentence);
    $('type-speak').addEventListener('click', speakTyped);
    $('type-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); speakTyped(); }
    });

    // speak overlay close
    $('speak-overlay-close').addEventListener('click', hideOverlay);
    $('speak-overlay').addEventListener('click', function (e) { if (e.target === $('speak-overlay')) hideOverlay(); });

    // tile grid arrow navigation
    $('tile-grid').addEventListener('keydown', function (e) {
      var keys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (keys.indexOf(e.key) < 0) return;
      var tiles = Array.prototype.slice.call($('tile-grid').querySelectorAll('.tile'));
      var idx = tiles.indexOf(document.activeElement);
      if (idx < 0) return;
      var cols = gridCols();
      var next = idx;
      if (e.key === 'ArrowRight') next = Math.min(tiles.length - 1, idx + 1);
      if (e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
      if (e.key === 'ArrowDown') next = Math.min(tiles.length - 1, idx + cols);
      if (e.key === 'ArrowUp') next = Math.max(0, idx - cols);
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tiles.length - 1;
      e.preventDefault();
      if (tiles[next]) tiles[next].focus();
    });

    // pain screen
    ['pain-front', 'pain-back'].forEach(function (id) {
      var box = $(id);
      box.addEventListener('click', function (e) {
        var g = e.target.closest ? e.target.closest('[data-region]') : null;
        if (g) toggleRegion(g.getAttribute('data-region'));
      });
      box.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var g = e.target.closest ? e.target.closest('[data-region]') : null;
        if (!g) return;
        e.preventDefault();
        toggleRegion(g.getAttribute('data-region'));
      });
    });
    $('pain-level').addEventListener('input', function () {
      state.pain.level = Number($('pain-level').value) || 0;
      renderPainSentenceOnly();
      $('pain-level-num').textContent = String(state.pain.level);
      $('pain-level-word').textContent = t('pain_levels')[state.pain.level];
      $('pain-level').setAttribute('aria-valuetext', state.pain.level + ' — ' + t('pain_levels')[state.pain.level]);
    });
    $('pain-say').addEventListener('click', function () {
      var text = painSentence();
      if (text) sayMessage(text, 'pain');
    });
    $('pain-show-card').addEventListener('click', openPainCard);
    $('pain-clear').addEventListener('click', clearPain);
    $('pain-card-say').addEventListener('click', function () {
      var text = painSentence();
      if (text) sayMessage(text, 'pain');
    });
    $('pain-card-close').addEventListener('click', closePainCard);
    $('pain-card-modal').addEventListener('click', function (e) { if (e.target === $('pain-card-modal')) closePainCard(); });

    // card screen
    $('card-say').addEventListener('click', speakCardStatement);

    // history
    $('history-clear').addEventListener('click', function () {
      profile.history = [];
      save();
      renderHistory();
      toast(t('toast_history_cleared'));
    });

    // settings — radios
    document.querySelectorAll('input[name="inputMode"]').forEach(function (inp) {
      inp.addEventListener('change', function () { if (inp.checked) { onSettingChange('inputMode', inp.value); ACCESS.Dwell.clear(); } });
    });
    ['tileSize', 'symbols', 'theme', 'contrast'].forEach(function (name) {
      document.querySelectorAll('input[name="' + name + '"]').forEach(function (inp) {
        inp.addEventListener('change', function () { if (inp.checked) onSettingChange(name, inp.value); });
      });
    });

    // settings — ranges
    $('set-dwell').addEventListener('input', function () {
      profile.settings.dwellMs = Number($('set-dwell').value) || 1200;
      $('set-dwell-val').textContent = (profile.settings.dwellMs / 1000).toFixed(1) + (profile.lang === 'ko' ? '초' : 's');
      updateStatus();
    });
    $('set-dwell').addEventListener('change', function () { save(); });
    $('set-scan-speed').addEventListener('input', function () {
      profile.settings.scanSpeedMs = Number($('set-scan-speed').value) || 1500;
      $('set-scan-speed-val').textContent = (profile.settings.scanSpeedMs / 1000).toFixed(1) + (profile.lang === 'ko' ? '초' : 's');
    });
    $('set-scan-speed').addEventListener('change', function () { save(); if (scanner.isActive()) scanner.refresh(); });
    $('set-scan-mode').addEventListener('change', function () {
      onSettingChange('scanMode', $('set-scan-mode').value);
      if (profile.settings.inputMode === 'scan') startScanner();
    });
    $('set-rate').addEventListener('input', function () {
      profile.settings.speechRate = Number($('set-rate').value) || 1;
      $('set-rate-val').textContent = Number(profile.settings.speechRate).toFixed(2) + '×';
    });
    $('set-rate').addEventListener('change', function () { save(); });

    // settings — checkboxes
    [['set-colorsafe', 'colorSafe'], ['set-motion', 'reduceMotion'], ['set-spacing', 'wideSpacing'], ['set-speak-tap', 'speakOnTap'], ['set-overlay', 'bigOverlay']].forEach(function (pair) {
      $(pair[0]).addEventListener('change', function () { onSettingChange(pair[1], $(pair[0]).checked); });
    });

    // settings — voice
    $('set-voice').addEventListener('change', function () {
      profile.settings.voiceURI = $('set-voice').value || '';
      save();
    });
    if (window.speechSynthesis && typeof window.speechSynthesis.addEventListener === 'function') {
      try { window.speechSynthesis.addEventListener('voiceschanged', function () { if (!$('screen-settings').hidden) populateVoiceSelect(); }); } catch (e) {}
    }

    // settings — tiles
    $('new-tile-add').addEventListener('click', function () {
      var ko = $('new-tile-ko').value.trim();
      var en = $('new-tile-en').value.trim();
      var ic = $('new-tile-icon').value;
      var cat = $('new-tile-cat').value;
      if (!ko) { toast(t('toast_tile_empty')); return; }
      var exists = allTiles().some(function (tl) {
        return tl.ko === ko || tl.en.toLowerCase() === (en || ko).toLowerCase();
      });
      if (exists) { toast(t('toast_tile_exists')); return; }
      profile.customTiles.push({ id: 'c-' + Date.now().toString(36) + Math.floor(Math.random() * 100), ko: ko.slice(0, 24), en: (en || ko).slice(0, 30), icon: ic || 'me', cat: cat || 'core' });
      save();
      $('new-tile-ko').value = '';
      $('new-tile-en').value = '';
      renderSettingsTiles(); renderTabs(); renderTiles();
      toast(t('toast_tile_added'));
    });
    $('btn-reset-tiles').addEventListener('click', function () {
      profile.customTiles = [];
      profile.hiddenTiles = [];
      save();
      renderSettingsTiles(); renderTabs(); renderTiles();
      toast(t('toast_reset'));
    });

    // settings — backup
    $('btn-export').addEventListener('click', exportProfile);
    $('file-import').addEventListener('change', function () {
      var f = $('file-import').files && $('file-import').files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try { importProfileObject(JSON.parse(String(reader.result))); }
        catch (e) { toast(t('toast_import_error')); }
      };
      reader.onerror = function () { toast(t('toast_import_error')); };
      reader.readAsText(f);
      $('file-import').value = '';
    });
    $('btn-import-paste').addEventListener('click', function () {
      try { importProfileObject(JSON.parse($('import-paste').value)); }
      catch (e) { toast(t('toast_import_error')); }
    });
    $('btn-reset-all').addEventListener('click', function () {
      var lang = profile.lang;
      profile = STORAGE.defaults();
      profile.lang = lang;
      profile.onboarded = true;
      save();
      applyLanguage(); applySettings(); syncSettingsUI();
      renderTabs(); renderTiles(); renderQuick(); renderSentence(); renderCard(); renderHistory(); buildBodies(); renderPain();
      scanner.stop();
      toast(t('toast_reset'));
    });

    // settings — card info
    $('card-save').addEventListener('click', function () {
      profile.card = {
        name: $('card-name').value.trim().slice(0, 60),
        contact: $('card-contact').value.trim().slice(0, 80),
        note: $('card-note').value.trim().slice(0, 200)
      };
      save();
      renderCard();
      toast(t('toast_saved'));
    });

    // welcome
    document.querySelectorAll('.welcome-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        state.welcomeMode = b.getAttribute('data-mode');
        document.querySelectorAll('.welcome-opt').forEach(function (x) {
          var on = x === b;
          x.classList.toggle('is-selected', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });
    $('welcome-start').addEventListener('click', function () {
      profile.settings.inputMode = state.welcomeMode;
      closeWelcome();
      applySettings();
      syncSettingsUI();
      onInputModeMaybeChanged();
    });
    $('welcome-skip').addEventListener('click', function () {
      closeWelcome();
      applySettings();
      syncSettingsUI();
    });

    // global keyboard
    document.addEventListener('keydown', function (e) {
      var active = document.activeElement;
      var tag = active ? active.tagName : '';
      var inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      var typing = tag === 'TEXTAREA' || (tag === 'INPUT' && /^(text|search|email|number|url)$/.test((active.type || '').toLowerCase()));

      if (!$('welcome').hidden) { trapFocus(e, $('welcome')); return; }
      if (!$('speak-overlay').hidden) {
        if (e.key === 'Escape') hideOverlay();
        return;
      }
      if (!$('pain-card-modal').hidden) {
        if (e.key === 'Escape') { closePainCard(); return; }
        trapFocus(e, $('pain-card-modal'));
        return;
      }

      if (e.key === 'Escape') {
        if (profile.settings.inputMode === 'scan' && scanner.isActive()) { scanner.back(); return; }
        return;
      }
      if (profile.settings.inputMode === 'scan' && scanner.isActive() && !typing) {
        var manual = profile.settings.scanMode === 'manual';
        if (manual) {
          if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); scanner.next(); return; }
          if (e.key === 'Enter') { e.preventDefault(); scanner.select(); return; }
        } else {
          if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); scanner.select(); return; }
        }
      }
      if (inField) return;
      if (e.key === 'Backspace' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (state.screen === 'talk') { e.preventDefault(); backspace(); }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (state.screen === 'talk') speakSentence();
        return;
      }
      if (e.key === '/' && state.screen === 'talk') {
        e.preventDefault();
        $('type-input').focus();
      }
    });
  }

  // ── Boot ──────────────────────────────────────────────────────────────
  function init() {
    ACCESS.Dwell.init({
      isActive: function () { return profile.settings.inputMode === 'dwell' && !isModalOpen(); },
      getMs: function () { return profile.settings.dwellMs; }
    });

    applyLanguage();
    applySettings();
    populateTileFormSelects();
    renderTabs(); renderTiles(); renderQuick(); renderSentence();
    renderPain(); buildBodies();
    renderCard(); renderHistory();
    syncSettingsUI();
    wireEvents();
    switchScreen('talk');

    if (!profile.onboarded) openWelcome();

    // A small debug/verification handle used by the automated checks.
    window.IUM_APP = {
      state: function () { return state; },
      profile: function () { return profile; },
      go: switchScreen,
      cat: selectCategory,
      scanner: scanner
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
