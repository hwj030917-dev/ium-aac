/* Ium AAC — motor-access input layers.
   1) Dwell: rest the pointer on any [data-dwell] element for N ms to select it
      (eye-gaze, head-mouse, tremor). A ring fills while waiting; moving away cancels.
   2) Switch scanner: row → item scanning over groups supplied by the app.
      Auto mode (one switch: Space/Enter selects) or manual (Space = next, Enter = select). */
(function () {
  // ── Dwell ──────────────────────────────────────────────────────────────
  var Dwell = (function () {
    var opts = { isActive: function () { return false; }, getMs: function () { return 1200; } };
    var current = null, timer = null, inited = false;

    function ring() {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'dwell-ring');
      svg.setAttribute('viewBox', '0 0 40 40');
      svg.setAttribute('aria-hidden', 'true');
      var bg = document.createElementNS(ns, 'circle');
      bg.setAttribute('cx', '20'); bg.setAttribute('cy', '20'); bg.setAttribute('r', '17');
      bg.setAttribute('class', 'dwell-bg');
      var fg = document.createElementNS(ns, 'circle');
      fg.setAttribute('cx', '20'); fg.setAttribute('cy', '20'); fg.setAttribute('r', '17');
      fg.setAttribute('class', 'dwell-fg');
      fg.setAttribute('pathLength', '100');
      svg.appendChild(bg); svg.appendChild(fg);
      return svg;
    }

    function clear() {
      if (timer) { clearTimeout(timer); timer = null; }
      if (current) {
        current.classList.remove('dwelling');
        var r = current.querySelector(':scope > .dwell-ring');
        if (r) r.remove();
      }
      current = null;
    }

    function start(el) {
      if (current === el) return;
      clear();
      var ms = Math.max(300, Number(opts.getMs()) || 1200);
      current = el;
      el.style.setProperty('--dwell-ms', ms + 'ms');
      el.appendChild(ring());
      // force layout so the animation restarts reliably
      void el.offsetWidth;
      el.classList.add('dwelling');
      timer = setTimeout(function () {
        var target = current;
        clear();
        if (target && document.contains(target)) target.click();
      }, ms);
    }

    function onOver(e) {
      if (!opts.isActive()) return;
      if (e.pointerType === 'touch') return; // taps act immediately
      var el = e.target && e.target.closest ? e.target.closest('[data-dwell]') : null;
      if (!el) return;
      if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return;
      start(el);
    }
    function onOut(e) {
      if (!current) return;
      var el = e.target && e.target.closest ? e.target.closest('[data-dwell]') : null;
      if (el !== current) return;
      var to = e.relatedTarget;
      if (to && current.contains(to)) return;
      clear();
    }
    function onDown() { clear(); }

    function init(o) {
      opts = o || opts;
      if (inited) return;
      inited = true;
      document.addEventListener('pointerover', onOver, true);
      document.addEventListener('pointerout', onOut, true);
      document.addEventListener('pointerdown', onDown, true);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') clear(); }, true);
      window.addEventListener('scroll', function () { clear(); }, true);
      window.addEventListener('blur', function () { clear(); });
    }

    return { init: init, clear: clear, isDwelling: function () { return !!current; } };
  })();

  // ── Switch scanner ────────────────────────────────────────────────────
  // auto   : row → item scanning. Space/Enter selects; Esc goes back to the row.
  // manual : step scanning over every control in order. Space = next, Enter = select.
  function Scanner() {
    var state = {
      active: false, phase: 'group', gi: 0, ii: 0,
      groups: [], items: [], timer: null, opts: null
    };

    function isManual() {
      return !!(state.opts && state.opts.mode && state.opts.mode() === 'manual');
    }

    function clearMarks() {
      document.querySelectorAll('.scan-row, .scan-on').forEach(function (el) {
        el.classList.remove('scan-row', 'scan-on');
      });
    }

    function mark() {
      clearMarks();
      if (isManual()) {
        var item = state.items[state.ii];
        if (item) {
          item.classList.add('scan-on');
          try { item.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
        }
        return;
      }
      var g = state.groups[state.gi];
      if (!g || !g.length) return;
      if (state.phase === 'group') {
        g.forEach(function (el) { el.classList.add('scan-row'); });
      } else {
        var el = g[Math.min(state.ii, g.length - 1)];
        if (el) {
          el.classList.add('scan-on');
          try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) {}
        }
      }
    }

    function schedule() {
      if (state.timer) clearTimeout(state.timer);
      if (!state.active || !state.opts) return;
      if (isManual()) return; // step scanning waits for the switch
      var speed = Math.max(300, Number(state.opts.speedMs()) || 1500);
      state.timer = setTimeout(function () {
        if (!state.active) return;
        advance();
        schedule();
      }, speed);
    }

    function rebuild() {
      if (!state.opts) return;
      var groups = state.opts.getGroups() || [];
      state.groups = groups.filter(function (g) { return g && g.length; });
      state.items = [].concat.apply([], state.groups);
      if (!state.items.length) { clearMarks(); return; }
      if (isManual()) {
        state.ii = Math.max(0, Math.min(state.ii, state.items.length - 1));
        mark();
        return;
      }
      if (!state.groups.length) { clearMarks(); return; }
      state.gi = Math.max(0, Math.min(state.gi, state.groups.length - 1));
      var g = state.groups[state.gi];
      state.ii = Math.max(0, Math.min(state.ii, g.length - 1));
      mark();
    }

    function advance() {
      if (!state.active) return;
      if (isManual()) {
        if (!state.items.length) return;
        state.ii = (state.ii + 1) % state.items.length;
        mark();
        return;
      }
      if (!state.groups.length) return;
      var g = state.groups[state.gi];
      if (state.phase === 'group') {
        state.gi = (state.gi + 1) % state.groups.length;
        state.ii = 0;
      } else {
        state.ii = (state.ii + 1) % g.length;
      }
      mark();
    }

    function start(opts) {
      state.opts = opts;
      state.active = true;
      state.phase = 'group';
      state.gi = 0; state.ii = 0;
      rebuild();
      schedule();
      notify();
    }

    function stop() {
      state.active = false;
      if (state.timer) { clearTimeout(state.timer); state.timer = null; }
      clearMarks();
      notify();
    }

    function activate(el) {
      if (!el) return;
      if (state.opts && typeof state.opts.onActivate === 'function') state.opts.onActivate(el);
      else if (typeof el.click === 'function') el.click();
    }

    function select() {
      if (!state.active) return;
      if (isManual()) {
        var item = state.items[state.ii];
        if (!item) return;
        activate(item);
        rebuild();
        notify();
        return;
      }
      var g = state.groups[state.gi];
      if (!g || !g.length) return;
      if (state.phase === 'group') {
        state.phase = 'item';
        state.ii = 0;
        mark();
        schedule();
        notify();
        return;
      }
      var el = g[Math.min(state.ii, g.length - 1)];
      state.phase = 'group';
      state.ii = 0;
      state.gi = (state.gi + 1) % state.groups.length;
      clearMarks();
      activate(el);
      // The click handler may have rebuilt the DOM; rebuild picks up the new groups.
      rebuild();
      schedule();
      notify();
    }

    function back() {
      if (!state.active || isManual()) return;
      if (state.phase === 'item') {
        state.phase = 'group';
        state.ii = 0;
        mark();
        schedule();
        notify();
      }
    }

    function manualNext() {
      if (!state.active) return;
      advance();
      schedule();
      notify();
    }

    function notify() {
      if (state.opts && state.opts.onState) state.opts.onState({ active: state.active, phase: state.phase });
    }

    return {
      start: start, stop: stop, refresh: rebuild, select: select, back: back, next: manualNext,
      isActive: function () { return state.active; },
      phase: function () { return state.phase; },
      stopTimers: function () { if (state.timer) { clearTimeout(state.timer); state.timer = null; } }
    };
  }

  window.IUM = window.IUM || {};
  window.IUM.ACCESS = { Dwell: Dwell, Scanner: Scanner };
})();
