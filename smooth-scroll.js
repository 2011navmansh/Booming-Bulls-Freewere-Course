/* Smooth delayed scrolling — same Lenis setup as Ola Simulations (lerp 0.0625) */
(function () {
  'use strict';
  if (window.__BB_SMOOTH) return;
  window.__BB_SMOOTH = true;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  } catch (e) {}

  var style = document.createElement('style');
  style.textContent = 'html.lenis,html.lenis body{height:auto}html.lenis,.lenis.lenis-smooth{scroll-behavior:auto!important}';
  document.head.appendChild(style);

  var LERP = 0.0625;

  function canScroll(node) {
    if (!node || node === document.body || node === document.documentElement || !node.hasAttribute) return false;
    if (node.hasAttribute('data-lenis-prevent') || node.hasAttribute('data-lenis-prevent-wheel') || node.hasAttribute('data-lenis-prevent-touch')) return true;
    var st;
    try { st = getComputedStyle(node); } catch (e) { return false; }
    var oy = st.overflowY, ox = st.overflowX;
    var vertical = (oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 2;
    var horizontal = (ox === 'auto' || ox === 'scroll' || ox === 'overlay') && node.scrollWidth > node.clientWidth + 2;
    /* Horizontal-only rails (episodes/cast) must NOT swallow vertical wheel input. */
    if (vertical && !horizontal) return true;
    return false;
  }

  function boot() {
    if (typeof Lenis === 'undefined' || window.BB_LENIS) return;
    var lenis = new Lenis({
      autoRaf: true,
      lerp: LERP,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: LERP,
      touchInertiaMultiplier: 16,
      wheelMultiplier: 1,
      touchMultiplier: 1.15,
      anchors: true,
      prevent: canScroll
    });
    window.BB_LENIS = lenis;

    var native = window.scrollTo.bind(window);
    window.scrollTo = function (a, b) {
      if (!window.BB_LENIS) return native(a, b);
      if (a && typeof a === 'object') {
        if (a.behavior === 'instant' || a.behavior === 'auto') return native(a);
        if (typeof a.top === 'number') { window.BB_LENIS.scrollTo(a.top); return; }
      }
      if (typeof a === 'number' && typeof b === 'number') { window.BB_LENIS.scrollTo(b); return; }
      return native(a, b);
    };
  }

  if (typeof Lenis !== 'undefined') { boot(); return; }
  var s = document.createElement('script');
  s.src = 'lenis.min.js';
  s.onload = boot;
  document.head.appendChild(s);
})();
