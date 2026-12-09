(function () {
  'use strict';

  var DEFAULTS = {
    refraction: 0.9,
    chromAberration: 0.08,
    cornerRadius: null,
    zRadius: 28,
    brightness: 0,
    saturation: 0,
    blurAmount: 0.05,
    edgeHighlight: 0.35,
    shadowOpacity: 0.25,
    bevelMode: 0,
    button: false,
    floating: false
  };

  var AUTO_SELECTORS = [
    '.sheet',
    '.card', '.round', '.back',
    '.title-block h1', '.progress__tip', '.ctx-menu', '.ep-panel',
    '.yt-btn', '.fib-settings', '.fib-modal__card',
    '.shortcut-settings', '.shortcut-modal__card',
    '.fibpdf-settings',
    '.fib-modal__download', '.player-card',
    '.title-tip', '.time',
    '.about-modal__head button', '.fib-modal__close', '.fib-modal__hint',
    '.shortcut-modal__download', '.shortcut-modal__close', '.shortcut-modal__hint'
  ];

  var VERTEX = '#version 300 es\n' +
    'in vec2 aPos; out vec2 vUv;\n' +
    'void main(){ vUv=aPos*0.5+0.5; gl_Position=vec4(aPos,0.0,1.0); }';

  var FRAGMENT = '#version 300 es\n' +
    'precision highp float;\n' +
    'out vec4 outColor; in vec2 vUv;\n' +
    'uniform vec2 uSize; uniform float uTime; uniform vec2 uLight;\n' +
    'uniform float uRadius, uRim, uRefraction, uChroma, uBright, uSat, uBlur, uHi, uShadow, uBevel;\n' +

    'float sdRound(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return min(max(q.x,q.y),0.0)+length(max(q,0.0))-r; }\n' +

    'vec3 backdrop(vec2 uv){\n' +
    '  float ar = uSize.x / max(uSize.y,1.0);\n' +
    '  vec2 p = uv; vec3 c = vec3(0.055,0.065,0.085);\n' +
    '  float t = uTime*0.12;\n' +
    '  c += vec3(0.18,0.36,0.38)*exp(-pow(length((p-vec2(0.28+0.12*sin(t),0.36))*vec2(ar,1.0))*2.6,2.0));\n' +
    '  c += vec3(0.42,0.10,0.13)*exp(-pow(length((p-vec2(0.72,0.62+0.10*cos(t)))*vec2(ar,1.0))*2.8,2.0));\n' +
    '  c += vec3(0.12,0.22,0.30)*exp(-pow(length((p-vec2(0.52,0.18))*vec2(ar,1.0))*3.2,2.0));\n' +
    '  return c;\n' +
    '}\n' +

    'void main(){\n' +
    '  vec2 px = vec2(vUv.x,1.0-vUv.y)*uSize;\n' +
    '  vec2 half = uSize*0.5;\n' +
    '  float r = min(uRadius, min(half.x,half.y));\n' +
    '  float d = sdRound(px-half, half-vec2(1.0), r);\n' +
    '  if (d > 1.0){ outColor = vec4(0.0); return; }\n' +
    '  float inside = clamp(-d, 0.0, 1.0);\n' +
    '  float t = clamp(inside/uRim, 0.0, 1.0);\n' +
    '  float m = 1.0 - sqrt(max(0.0, 1.0-(1.0-t)*(1.0-t)));\n' +
    '  vec2 nr = half + vec2(3.0); float rr = r+3.0; float e = 1.5;\n' +
    '  vec2 n = normalize(vec2(\n' +
    '    sdRound(px+vec2(e,0.0)-half,nr,rr)-sdRound(px-vec2(e,0.0)-half,nr,rr),\n' +
    '    sdRound(px+vec2(0.0,e)-half,nr,rr)-sdRound(px-vec2(0.0,e)-half,nr,rr)\n' +
    '  )+vec2(1e-5));\n' +
    '  vec2 uv = vUv;\n' +
    '  vec2 bend = n*m*uRim*uRefraction/uSize;\n' +
    '  vec2 centre = (vUv-0.5)*(1.0-0.04)+0.5;\n' +
    '  float disp = uChroma*length(bend)*26.0;\n' +
    '  vec3 col;\n' +
    '  col.r = backdrop(centre - bend*(1.0+disp)).r;\n' +
    '  col.g = backdrop(centre - bend).g;\n' +
    '  col.b = backdrop(centre - bend*(1.0-disp)).b;\n' +
    '  col += (col-0.5)*uSat;\n' +
    '  col += uBright;\n' +
    '  vec2 ld = normalize(uLight - px + vec2(1e-5));\n' +
    '  float hi = pow(max(dot(n,ld),0.0),5.0)*uHi;\n' +
    '  col += vec3(hi*0.65 + pow(max(dot(-n,ld),0.0),5.0)*uHi*0.18);\n' +
    '  col -= max(col-vec3(0.62),0.0)*0.55;\n' +
    '  float aa = smoothstep(1.0,0.0,d);\n' +
    '  outColor = vec4(col, aa);\n' +
    '}';

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  function readConfig(el, defaults) {
    var cfg = {};
    Object.keys(defaults).forEach(function (k) { cfg[k] = defaults[k]; });
    var raw = el.getAttribute('data-config');
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        Object.keys(parsed).forEach(function (k) { if (k in cfg) cfg[k] = parsed[k]; });
      } catch (err) {}
    }
    if (cfg.cornerRadius == null) {
      var css = getComputedStyle(el).borderTopLeftRadius || '0px';
      cfg.cornerRadius = css.indexOf('%') !== -1
        ? Math.min(el.clientWidth, el.clientHeight) * parseFloat(css) / 100
        : (parseFloat(css) || 0);
    }
    return cfg;
  }

  function fallback(el) {
    el.setAttribute('data-glass-fallback', '');
  }

  function createGlass(el, defaults, shared) {
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'liquid-glass-canvas';
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;' +
      'border-radius:inherit;pointer-events:none;z-index:0;';
    el.insertBefore(canvas, el.firstChild);

    var computed = getComputedStyle(el);
    if (computed.position === 'static') el.style.position = 'relative';
    for (var i = 0; i < el.children.length; i++) {
      var child = el.children[i];
      if (child === canvas) continue;
      if (getComputedStyle(child).position === 'static') child.style.position = 'relative';
      child.style.zIndex = '1';
    }

    var gl = null;
    try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: false }); }
    catch (err) { gl = null; }
    if (!gl) { fallback(el); return { destroy: function () { canvas.remove(); }, markChanged: function () {} }; }

    var program;
    try {
      var vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
      var fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      program = gl.createProgram();
      gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
      gl.deleteShader(vs); gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    } catch (err) {
      canvas.remove(); fallback(el);
      return { destroy: function () {}, markChanged: function () {} };
    }
    gl.useProgram(program);

    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var U = {};
    ['uSize', 'uTime', 'uLight', 'uRadius', 'uRim', 'uRefraction', 'uChroma',
      'uBright', 'uSat', 'uBlur', 'uHi', 'uShadow', 'uBevel'].forEach(function (k) {
        U[k] = gl.getUniformLocation(program, k);
      });

    var cfg = readConfig(el, defaults);
    var rim = Math.max(8, Math.min(cfg.zRadius || 28, Math.min(el.clientWidth, el.clientHeight) / 2));
    var visible = true, dirty = true, disposed = false;

    function draw() {
      if (disposed || !visible || document.hidden) return;
      var r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var w = Math.max(1, Math.round(r.width * dpr));
      var h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); dirty = true; }
      if (!dirty && !shared.animated) return;

      gl.uniform2f(U.uSize, w / dpr, h / dpr);
      gl.uniform1f(U.uTime, shared.reduced ? 0 : (performance.now() - shared.start) / 1000);
      gl.uniform2f(U.uLight, shared.light.x - r.left, shared.light.y - r.top);
      gl.uniform1f(U.uRadius, cfg.cornerRadius);
      gl.uniform1f(U.uRim, rim);
      gl.uniform1f(U.uRefraction, cfg.refraction);
      gl.uniform1f(U.uChroma, cfg.chromAberration);
      gl.uniform1f(U.uBright, cfg.brightness);
      gl.uniform1f(U.uSat, cfg.saturation);
      gl.uniform1f(U.uBlur, cfg.blurAmount);
      gl.uniform1f(U.uHi, cfg.edgeHighlight);
      gl.uniform1f(U.uShadow, cfg.shadowOpacity);
      gl.uniform1f(U.uBevel, cfg.bevelMode);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      dirty = false;
    }

    var io = null;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; draw(); }, { threshold: 0 });
      io.observe(el);
    }

    shared.items.push({
      canvas: canvas,
      draw: draw,
      markChanged: function () { cfg = readConfig(el, defaults); dirty = true; draw(); },
      destroy: function () {
        disposed = true;
        if (io) io.disconnect();
        canvas.remove();
        gl.deleteBuffer(buf); gl.deleteVertexArray(vao); gl.deleteProgram(program);
      }
    });
    draw();
  }

  function init(options) {
    options = options || {};
    var root = options.root || document.body;
    var elements = options.glassElements;
    if (!elements) {
      AUTO_SELECTORS.forEach(function (sel) {
        var nodes = root.querySelectorAll(sel);
        for (var i = 0; i < nodes.length; i++) {
          if (!nodes[i].hasAttribute('data-glass')) nodes[i].setAttribute('data-glass', '');
        }
      });
      elements = root.querySelectorAll('[data-glass]');
    }
    if (elements.length && !elements.forEach) elements = [elements];

    var style = document.createElement('style');
    style.textContent =
      '[data-glass]{background:transparent!important;backdrop-filter:none!important;' +
      '-webkit-backdrop-filter:none!important;overflow:visible!important;}' +
      '[data-glass-fallback]{background:rgba(255,255,255,.08)!important;' +
      'backdrop-filter:blur(18px) saturate(1.6)!important;' +
      '-webkit-backdrop-filter:blur(18px) saturate(1.6)!important;' +
      'border:1px solid rgba(255,255,255,.18)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14)!important;}';
    document.head.appendChild(style);

    var shared = {
      items: [],
      start: performance.now(),
      light: { x: window.innerWidth / 2, y: window.innerHeight / 3 },
      reduced: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
      animated: false
    };
    shared.animated = !shared.reduced;

    var defaults = {};
    Object.keys(DEFAULTS).forEach(function (k) { defaults[k] = DEFAULTS[k]; });
    if (options.defaults) Object.keys(options.defaults).forEach(function (k) { defaults[k] = options.defaults[k]; });

    var list = [];
    for (var i = 0; i < elements.length; i++) list.push(elements[i]);
    list.forEach(function (el) { createGlass(el, defaults, shared); });

    function onPointer(e) { shared.light.x = e.clientX; shared.light.y = e.clientY; }
    function onResize() { shared.items.forEach(function (it) { it.markChanged(); }); }
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return {
      fps: 0,
      markChanged: function (el) {
        if (!el) shared.items.forEach(function (it) { it.markChanged(); });
        else shared.items.forEach(function (it) { if (el.contains && el.contains(it.canvas)) it.markChanged(); });
      },
      refresh: onResize,
      destroy: function () {
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('resize', onResize);
        shared.items.forEach(function (it) { it.destroy(); });
        style.remove();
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
