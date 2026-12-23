(function () {
  'use strict';

  /*
   * Liquid Glass — Apple-style distortion glass (Snipzy "Liquid Glass Card" pattern)
   *
   *   .glass-filter    -> backdrop-filter: blur(4px) + filter: url(#glass-distortion) saturate(120%) brightness(1.15)
   *   .glass-overlay   -> clear neutral frosted tint (no colour cast)
   *   .glass-specular  -> inset top-left glossy highlight (moves with the pointer)
   *   .glass-distortion-overlay -> floating soft light patches
   *
   * Every `[data-glass]` element gets these layers behind its content, plus a
   * shared SVG displacement filter (#glass-distortion) with a subtle RGB split
   * for the chromatic ("chromium") fringe on the edges / corners.
   */

  var AUTO_SELECTORS = [
    '.sheet',
    '.card', '.round', '.back',
    '.title-block h1', '.progress__tip', '.ctx-menu', '.ep-panel',
    '.yt-btn', '.notes-btn', '.fib-settings', '.fib-modal__card',
    '.shortcut-settings', '.shortcut-modal__card',
    '.fibpdf-settings',
    '.fib-modal__download', '.player-card',
    '.title-tip', '.time',
    '.about-modal__head button', '.fib-modal__close', '.fib-modal__hint',
    '.shortcut-modal__download', '.shortcut-modal__close', '.shortcut-modal__hint'
  ];

  var LAYERS = ['glass-filter', 'glass-overlay', 'glass-specular', 'glass-distortion-overlay'];

  var BASE_SCALE = 77;   /* feDisplacementMap scale from the snippet */
  var CHROMA = 7;        /* RGB split in px for the chromatic edge fringe */

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var STYLE = '' +
    '[data-glass]{isolation:isolate!important;' +
      'background:transparent!important;' +
      'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;' +
      'overflow:hidden!important;}' +
    '[data-glass] > .glass-filter,[data-glass] > .glass-overlay,' +
    '[data-glass] > .glass-specular,[data-glass] > .glass-distortion-overlay{' +
      'position:absolute;inset:0;display:block;border-radius:inherit;pointer-events:none;}' +
    '[data-glass] > .glass-filter{z-index:-4;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);' +
      '-webkit-filter:url(#glass-distortion) saturate(120%) brightness(1.15);' +
      'filter:url(#glass-distortion) saturate(120%) brightness(1.15);}' +
    '[data-glass] > .glass-overlay{z-index:-3;' +
      'background:' +
        'linear-gradient(155deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,.05) 40%, rgba(0,0,0,.08) 100%),' +
        'rgba(20,20,22,.07);}' +
    '[data-glass] > .glass-specular{z-index:-2;' +
      'box-shadow:inset 1px 1px 1px rgba(255,255,255,.75), inset -1px -1px 1px rgba(255,255,255,.18), inset 0 0 0 1px rgba(255,255,255,.08);}' +
    '[data-glass] > .glass-distortion-overlay{z-index:-1;' +
      'background:radial-gradient(circle at 20% 30%, rgba(255,255,255,.05) 0%, transparent 80%),' +
        'radial-gradient(circle at 80% 70%, rgba(255,255,255,.05) 0%, transparent 80%);' +
      'background-size:300% 300%;animation:glass-float-distort 10s infinite ease-in-out;' +
      'mix-blend-mode:overlay;}' +
    '@keyframes glass-float-distort{0%{background-position:0% 0%;}50%{background-position:100% 100%;}100%{background-position:0% 0%;}}' +
    '@media (prefers-reduced-motion: reduce){[data-glass] > .glass-distortion-overlay{animation:none;}}' +
    '[data-glass-fallback]{background:linear-gradient(155deg, rgba(255,255,255,.16), rgba(20,20,22,.16))!important;' +
      'backdrop-filter:blur(18px) saturate(1.2)!important;-webkit-backdrop-filter:blur(18px) saturate(1.2)!important;' +
      'border:1px solid rgba(255,255,255,.18)!important;' +
      'box-shadow:inset 1px 1px 1px rgba(255,255,255,.5), 0 6px 24px rgba(0,0,0,.2)!important;}';

  var state = { style: null, svg: null, dispBase: null, dispR: null, dispB: null, observer: null, items: [] };

  function ensureStyle() {
    if (state.style) return;
    var style = document.createElement('style');
    style.id = 'liquid-glass-style';
    style.textContent = STYLE;
    document.head.appendChild(style);
    state.style = style;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function ensureFilter() {
    if (state.svg && document.getElementById('glass-distortion')) return;

    var old = document.getElementById('glass-distortion-svg');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var svg = svgEl('svg', { id: 'glass-distortion-svg', 'aria-hidden': 'true', width: '0', height: '0' });
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';

    var defs = svgEl('defs');
    var filter = svgEl('filter', {
      id: 'glass-distortion', x: '-10%', y: '-10%', width: '120%', height: '120%',
      'color-interpolation-filters': 'sRGB'
    });

    /* 1. snippet: turbulence noise + displacement */
    filter.appendChild(svgEl('feTurbulence', {
      type: 'turbulence', baseFrequency: '0.008', numOctaves: '2', seed: '7', result: 'noise'
    }));

    /* 2. green = base refraction (snippet scale 77) */
    var dispBase = svgEl('feDisplacementMap', {
      in: 'SourceGraphic', in2: 'noise', scale: String(BASE_SCALE),
      xChannelSelector: 'R', yChannelSelector: 'G', result: 'dispBase'
    });
    filter.appendChild(dispBase);

    /* 3. chromatic split: red & blue channels displaced slightly more / less */
    var dispR = svgEl('feDisplacementMap', {
      in: 'SourceGraphic', in2: 'noise', scale: String(BASE_SCALE + CHROMA),
      xChannelSelector: 'R', yChannelSelector: 'G', result: 'dispR'
    });
    var dispB = svgEl('feDisplacementMap', {
      in: 'SourceGraphic', in2: 'noise', scale: String(BASE_SCALE - CHROMA),
      xChannelSelector: 'R', yChannelSelector: 'G', result: 'dispB'
    });
    filter.appendChild(dispR);
    filter.appendChild(dispB);

    filter.appendChild(svgEl('feColorMatrix', {
      in: 'dispR', type: 'matrix',
      values: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', result: 'chR'
    }));
    filter.appendChild(svgEl('feColorMatrix', {
      in: 'dispBase', type: 'matrix',
      values: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', result: 'chG'
    }));
    filter.appendChild(svgEl('feColorMatrix', {
      in: 'dispB', type: 'matrix',
      values: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', result: 'chB'
    }));
    filter.appendChild(svgEl('feBlend', { in: 'chR', in2: 'chG', mode: 'screen', result: 'rg' }));
    filter.appendChild(svgEl('feBlend', { in: 'rg', in2: 'chB', mode: 'screen', result: 'rgb' }));
    filter.appendChild(svgEl('feComposite', { in: 'rgb', in2: 'dispBase', operator: 'over' }));

    defs.appendChild(filter);
    svg.appendChild(defs);
    document.body.appendChild(svg);

    state.svg = svg;
    state.dispBase = dispBase;
    state.dispR = dispR;
    state.dispB = dispB;
  }

  function hasLayers(el) {
    for (var i = 0; i < LAYERS.length; i++) {
      if (!el.querySelector(':scope > .' + LAYERS[i])) return false;
    }
    return true;
  }

  function removeLayers(el) {
    for (var i = el.children.length - 1; i >= 0; i--) {
      var c = el.children[i];
      if (c.classList && LAYERS.some(function (n) { return c.classList.contains(n); })) el.removeChild(c);
    }
  }

  function setScale(base) {
    if (state.dispBase) state.dispBase.setAttribute('scale', base.toFixed(1));
    if (state.dispR) state.dispR.setAttribute('scale', (base + CHROMA).toFixed(1));
    if (state.dispB) state.dispB.setAttribute('scale', Math.max(0, base - CHROMA).toFixed(1));
  }

  function decorate(el) {
    if (el.getAttribute('data-glass-ready') === '1' && hasLayers(el)) return;
    removeLayers(el);

    /* keep the element's original positioning (absolute / fixed / static) — only promote static ones */
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    if (getComputedStyle(el).position === 'sticky') el.style.position = 'sticky';

    var filter = document.createElement('div');
    filter.className = 'glass-filter';
    var overlay = document.createElement('div');
    overlay.className = 'glass-overlay';
    var specular = document.createElement('div');
    specular.className = 'glass-specular';
    var distort = document.createElement('div');
    distort.className = 'glass-distortion-overlay';

    var ref = el.firstChild;
    el.insertBefore(filter, ref);
    el.insertBefore(overlay, ref);
    el.insertBefore(specular, ref);
    el.insertBefore(distort, ref);

    el.setAttribute('data-glass-ready', '1');

    /* ---- snippet: pointer interactivity (displacement scale + specular light) ---- */
    bindPointer(el);
  }

  function bindPointer(el) {
    if (el.__lgPointer) return;
    el.__lgPointer = true;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onMove(e) {
      if (reduced) return;
      var rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var s = Math.min((x / rect.width) * 100, (y / rect.height) * 100);
      setScale(Math.max(22, Math.min(BASE_SCALE, s)));
      var specular = el.querySelector(':scope > .glass-specular');
      if (specular) {
        specular.style.background = 'radial-gradient(circle at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px,' +
          'rgba(255,255,255,.16) 0%, rgba(255,255,255,.05) 30%, rgba(255,255,255,0) 60%)';
      }
    }

    function onLeave() {
      setScale(BASE_SCALE);
      var specular = el.querySelector(':scope > .glass-specular');
      if (specular) specular.style.background = '';
    }

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    el.addEventListener('pointercancel', onLeave, { passive: true });
  }

  function watch(el) {
    if (typeof MutationObserver === 'undefined') return null;
    var scheduled = false;
    var mo = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      (window.requestAnimationFrame || window.setTimeout)(function () {
        scheduled = false;
        if (!document.documentElement.contains(el)) return;
        if (!hasLayers(el)) decorate(el);
      }, 0);
    });
    mo.observe(el, { childList: true });
    return mo;
  }

  function init(options) {
    options = options || {};
    var root = options.root || document.body;

    if (!options.glassElements) {
      AUTO_SELECTORS.forEach(function (sel) {
        var nodes = root.querySelectorAll(sel);
        for (var i = 0; i < nodes.length; i++) {
          if (!nodes[i].hasAttribute('data-glass')) nodes[i].setAttribute('data-glass', '');
        }
      });
    }

    var elements = options.glassElements || root.querySelectorAll('[data-glass]');
    if (elements.length && !elements.forEach) elements = [elements];

    ensureStyle();
    ensureFilter();

    var list = [];
    for (var i = 0; i < elements.length; i++) list.push(elements[i]);

    list.forEach(function (el) {
      decorate(el);
      watch(el);
    });

    return {
      fps: 0,
      markChanged: function (el) {
        if (!el) list.forEach(function (n) { if (!hasLayers(n)) decorate(n); });
        else list.forEach(function (n) { if (n === el || (el.contains && el.contains(n))) { if (!hasLayers(n)) decorate(n); } });
      },
      refresh: function () { setScale(BASE_SCALE); },
      destroy: function () {
        list.forEach(function (el) {
          removeLayers(el);
          el.removeAttribute('data-glass-ready');
        });
        if (state.svg && state.svg.parentNode) state.svg.parentNode.removeChild(state.svg);
        if (state.style && state.style.parentNode) state.style.parentNode.removeChild(state.style);
        state.svg = null; state.style = null; state.dispBase = state.dispR = state.dispB = null;
      }
    };
  }

  window.LiquidGlass = { init: init };

  function boot() {
    if (window.__liquidGlass) return;
    window.__liquidGlass = init({ root: document.body });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
