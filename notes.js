(function () {
  'use strict';

  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.preventDefault();
  });

  var deck = window.NOTES_DECK || { slides: [] };
  var slides = deck.slides || [];
  var total = slides.length;
  var current = 0;

  var listEl = document.getElementById('thumbList');
  var imgEl = document.getElementById('slideImg');
  var pendEl = document.getElementById('slidePending');
  var pendNum = document.getElementById('pendingNum');
  var curNum = document.getElementById('curNum');
  var totalNum = document.getElementById('totalNum');
  var sideCount = document.getElementById('sideCount');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var fsBtn = document.getElementById('fsBtn');
  var stageEl = document.querySelector('.notes-stage');

  if (totalNum) totalNum.textContent = total;
  if (sideCount) sideCount.textContent = total;

  var thumbs = [];
  slides.forEach(function (src, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'thumb';
    b.setAttribute('aria-label', 'Go to slide ' + (i + 1));

    var num = document.createElement('span');
    num.className = 'thumb__num';
    num.textContent = i + 1;

    var frame = document.createElement('span');
    frame.className = 'thumb__frame';

    if (src) {
      var im = document.createElement('img');
      im.src = src;
      im.alt = '';
      im.loading = 'lazy';
      im.draggable = false;
      frame.appendChild(im);
    } else {
      var ph = document.createElement('span');
      ph.className = 'thumb__ph';
      ph.textContent = 'Slide ' + (i + 1);
      frame.appendChild(ph);
    }

    b.appendChild(num);
    b.appendChild(frame);
    b.addEventListener('click', function () { go(i); });

    if (listEl) listEl.appendChild(b);
    thumbs.push(b);
  });

  /* ---------- delayed smooth scrolling on the thumbnail strip (same Lenis setup as Ola-Simulation: lerp 0.0625) ---------- */
  var lenis = null, lenisMode = '', lenisResizeTimer = null;

  function initLenis() {
    if (typeof Lenis === 'undefined' || !listEl) return;
    var horizontal = window.matchMedia('(max-width: 860px)').matches;
    var mode = horizontal ? 'h' : 'v';
    if (lenis && lenisMode === mode) return;
    if (lenis) { try { lenis.destroy(); } catch (err) {} lenis = null; }
    lenisMode = mode;
    try {
      lenis = new Lenis({
        wrapper: listEl,
        content: listEl,
        lerp: 0.0625,
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.0625,
        touchInertiaMultiplier: 16,
        wheelMultiplier: 1,
        touchMultiplier: 1.15,
        orientation: horizontal ? 'horizontal' : 'vertical',
        gestureOrientation: 'vertical',
        autoRaf: true
      });
    } catch (err) { lenis = null; }
  }

  function keepThumbVisible(el) {
    if (!el || !listEl) return;
    var horizontal = window.matchMedia('(max-width: 860px)').matches;
    var lr = listEl.getBoundingClientRect();
    var er = el.getBoundingClientRect();
    var pad = 8;
    var target = null;

    if (horizontal) {
      var curX = listEl.scrollLeft;
      if (er.left < lr.left + 2) target = curX + (er.left - lr.left) - pad;
      else if (er.right > lr.right - 2) target = curX + (er.right - lr.right) + pad;
      if (target === null) return;
      target = Math.max(0, Math.min(listEl.scrollWidth - listEl.clientWidth, target));
      if (lenis) lenis.scrollTo(target);
      else { try { listEl.scrollTo({ left: target, behavior: 'smooth' }); } catch (err) { listEl.scrollLeft = target; } }
    } else {
      var curY = listEl.scrollTop;
      if (er.top < lr.top + 2) target = curY + (er.top - lr.top) - pad;
      else if (er.bottom > lr.bottom - 2) target = curY + (er.bottom - lr.bottom) + pad;
      if (target === null) return;
      target = Math.max(0, Math.min(listEl.scrollHeight - listEl.clientHeight, target));
      if (lenis) lenis.scrollTo(target);
      else { try { listEl.scrollTo({ top: target, behavior: 'smooth' }); } catch (err) { listEl.scrollTop = target; } }
    }
  }

  window.addEventListener('resize', function () {
    clearTimeout(lenisResizeTimer);
    lenisResizeTimer = setTimeout(initLenis, 200);
  });

  function go(i) {
    if (!total) return;
    i = Math.max(0, Math.min(total - 1, i));
    current = i;

    var src = slides[i];
    if (src) {
      imgEl.hidden = false;
      pendEl.hidden = true;
      imgEl.src = src;
      imgEl.alt = (deck.title || 'Notes') + ' — Slide ' + (i + 1);
    } else {
      imgEl.hidden = true;
      pendEl.hidden = false;
      imgEl.removeAttribute('src');
      if (pendNum) pendNum.textContent = 'Slide ' + (i + 1);
    }

    curNum.textContent = i + 1;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === total - 1;

    thumbs.forEach(function (t, k) {
      var on = k === i;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });

    var active = thumbs[i];
    if (active) keepThumbVisible(active);

    /* preload the neighbouring slides so next/prev feels instant */
    [i + 1, i - 1].forEach(function (k) {
      if (k >= 0 && k < total && slides[k]) { var p = new Image(); p.src = slides[k]; }
    });
  }

  prevBtn.addEventListener('click', function () { go(current - 1); });
  nextBtn.addEventListener('click', function () { go(current + 1); });

  document.addEventListener('keydown', function (e) {
    var onControl = e.target && e.target.closest && e.target.closest('button, a');
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) {
      e.preventDefault();
      go(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      go(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(total - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFs();
    }
  });

  /* ---------- full screen ---------- */
  function fsElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement || null;
  }
  function isFs() {
    return !!fsElement() || (fsBtn && fsBtn.classList.contains('is-on'));
  }
  var fsIdleTimer = null;
  function fsShowUI() {
    if (!document.body.classList.contains('is-fs')) return;
    document.body.classList.remove('ui-idle');
    clearTimeout(fsIdleTimer);
    fsIdleTimer = setTimeout(function () {
      if (document.body.classList.contains('is-fs')) document.body.classList.add('ui-idle');
    }, 2200);
  }
  function syncFs() {
    var on = isFs();
    document.body.classList.toggle('is-fs', on);
    clearTimeout(fsIdleTimer);
    if (on) {
      /* full screen opens clean: only the slide, controls appear on mouse move */
      document.body.classList.add('ui-idle');
    } else {
      document.body.classList.remove('ui-idle');
    }
    if (fsBtn) {
      fsBtn.classList.toggle('is-on', on);
      fsBtn.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
      fsBtn.setAttribute('title', on ? 'Exit full screen (F)' : 'Full screen (F)');
    }
  }
  function toggleFs() {
    if (fsBtn && fsBtn.classList.contains('is-on')) {
      fsBtn.classList.remove('is-on');
      if (fsElement()) {
        var ex = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
        if (ex) { try { ex.call(document); } catch (err) {} }
      }
      syncFs();
      return;
    }
    fsBtn.classList.add('is-on');
    var root = document.documentElement;
    var req = root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen;
    if (req) {
      try {
        var p = req.call(root);
        if (p && p.catch) p.catch(function () { syncFs(); });
      } catch (err) { /* pseudo full screen via body.is-fs */ }
    }
    syncFs();
  }
  if (fsBtn) {
    fsBtn.addEventListener('click', toggleFs);
    ['fullscreenchange', 'webkitfullscreenchange', 'MSFullscreenChange'].forEach(function (ev) {
      document.addEventListener(ev, function () {
        if (!fsElement() && fsBtn.classList.contains('is-on')) fsBtn.classList.remove('is-on');
        syncFs();
      });
    });
  }
  ['mousemove', 'pointerdown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (document.body.classList.contains('is-fs')) fsShowUI();
    }, { passive: true });
  });
  if (stageEl) {
    stageEl.addEventListener('dblclick', function (e) {
      if (e.target.closest('.slide-img') || e.target.closest('.slide-pending')) toggleFs();
    });
  }

  /* ---------- PowerPoint-style wheel: scroll over the slide area switches slides ---------- */
  var wheelLocked = false, wheelIdleTimer = null;
  function onStageWheel(e) {
    if (e.ctrlKey) return;
    e.preventDefault();
    clearTimeout(wheelIdleTimer);
    if (wheelLocked) {
      wheelIdleTimer = setTimeout(function () { wheelLocked = false; }, 170);
      return;
    }
    if (Math.abs(e.deltaY) < 4) return;
    wheelLocked = true;
    go(e.deltaY > 0 ? current + 1 : current - 1);
    wheelIdleTimer = setTimeout(function () { wheelLocked = false; }, 170);
  }
  if (stageEl) stageEl.addEventListener('wheel', onStageWheel, { passive: false });

  initLenis();
  go(0);
})();
