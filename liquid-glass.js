(function () {
  'use strict';

  var MAX_GLASSES = 12;

  var VERTEX = '#version 300 es\n' +
    'in vec2 aPos;\n' +
    'out vec2 vUv;\n' +
    'void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }';

  var FRAGMENT = '#version 300 es\n' +
    'precision highp float;\n' +
    'out vec4 fragColor;\n' +
    'in vec2 vUv;\n' +
    'uniform vec2 uRes;\n' +
    'uniform float uTime;\n' +
    'uniform vec2 uLight;\n' +
    'uniform int uCount;\n' +
    'uniform vec4 uRects[12];\n' +
    'uniform float uRadii[12];\n' +
    'uniform float uRim, uBend, uDisp, uZoom, uHi;\n' +
    'uniform sampler2D uBgTex;\n' +
    'uniform int uUseImage;\n' +

    'float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r; }\n' +

    'vec3 background(vec2 uv){\n' +
    '  if (uUseImage == 1) return texture(uBgTex, vec2(uv.x, 1.0 - uv.y)).rgb;\n' +
    '  float ar = max(uRes.x / max(uRes.y, 1.0), 0.001);\n' +
    '  vec2 p = uv;\n' +
    '  vec3 col = vec3(0.028, 0.034, 0.048);\n' +
    '  float t = uTime * 0.13;\n' +
    '  vec2 c1 = vec2(0.24 + 0.13 * sin(t), 0.38 + 0.10 * cos(t * 1.1));\n' +
    '  vec2 c2 = vec2(0.74 + 0.11 * cos(t * 0.8), 0.64 + 0.12 * sin(t * 1.4));\n' +
    '  vec2 c3 = vec2(0.52 + 0.20 * sin(t * 0.5), 0.16 + 0.08 * cos(t));\n' +
    '  col += vec3(0.10, 0.30, 0.31) * exp(-pow(length((p - c1) * vec2(ar, 1.0)) * 2.4, 2.0));\n' +
    '  col += vec3(0.36, 0.07, 0.09) * exp(-pow(length((p - c2) * vec2(ar, 1.0)) * 2.6, 2.0));\n' +
    '  col += vec3(0.19, 0.16, 0.33) * exp(-pow(length((p - c3) * vec2(ar, 1.0)) * 3.1, 2.0));\n' +
    '  return col;\n' +
    '}\n' +

    'void main(){\n' +
    '  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;\n' +
    '  float best = 1e9, br = 0.0;\n' +
    '  vec2 bc = vec2(0.0), bh = vec2(0.0);\n' +
    '  bool found = false;\n' +
    '  for (int i = 0; i < 12; i++){\n' +
    '    if (i >= uCount) break;\n' +
    '    vec4 r = uRects[i];\n' +
    '    vec2 c = r.xy + r.zw * 0.5;\n' +
    '    vec2 h = r.zw * 0.5;\n' +
    '    float d = sdRound(px - c, h, uRadii[i]);\n' +
    '    if (d < best){ best = d; bc = c; bh = h; br = uRadii[i]; found = true; }\n' +
    '  }\n' +
    '  vec3 base = background(px / uRes);\n' +
    '  if (!found || best > 0.0){\n' +
    '    float sh = 0.0;\n' +
    '    for (int i = 0; i < 12; i++){\n' +
    '      if (i >= uCount) break;\n' +
    '      vec4 r = uRects[i];\n' +
    '      vec2 c = r.xy + r.zw * 0.5 + vec2(0.0, 16.0);\n' +
    '      float d = sdRound(px - c, r.zw * 0.5, uRadii[i]);\n' +
    '      sh += exp(-max(d, 0.0) * 0.05) * 0.10;\n' +
    '    }\n' +
    '    fragColor = vec4(max(base - sh, 0.0), 0.0);\n' +
    '    return;\n' +
    '  }\n' +
    '  float t = clamp(-best / uRim, 0.0, 1.0);\n' +
    '  float m = 1.0 - sqrt(1.0 - (1.0 - t) * (1.0 - t));\n' +
    '  vec2 nr = bh + vec2(3.0);\n' +
    '  float rr = br + 3.0;\n' +
    '  float e = 2.0;\n' +
    '  vec2 n = normalize(vec2(\n' +
    '    sdRound(px + vec2(e, 0.0) - bc, nr, rr) - sdRound(px - vec2(e, 0.0) - bc, nr, rr),\n' +
    '    sdRound(px + vec2(0.0, e) - bc, nr, rr) - sdRound(px - vec2(0.0, e) - bc, nr, rr)\n' +
    '  ) + vec2(1e-5));\n' +
    '  vec2 local = px - bc;\n' +
    '  float bendAmount = m * uRim * uBend;\n' +
    '  vec2 suv = (bc + local / uZoom - n * bendAmount) / uRes;\n' +
    '  vec2 duv = (n * bendAmount * uDisp) / uRes;\n' +
    '  vec3 col;\n' +
    '  col.r = background(suv + duv).r;\n' +
    '  col.g = background(suv).g;\n' +
    '  col.b = background(suv - duv).b;\n' +
    '  vec2 ld = normalize(uLight - px + vec2(1e-5));\n' +
    '  float hi = pow(max(dot(n, ld), 0.0), 5.0) * uHi;\n' +
    '  float hi2 = pow(max(dot(-n, ld), 0.0), 5.0) * uHi * 0.35;\n' +
    '  col += vec3(hi * 0.75 + hi2 * 0.25);\n' +
    '  col -= max(col - vec3(0.58), 0.0) * 0.7;\n' +
    '  float aa = smoothstep(0.0, 1.5, -best);\n' +
    '  fragColor = vec4(mix(base, col, aa), aa);\n' +
    '}';

  var DEFAULTS = {
    rim: 38,
    bend: 1.4,
    dispersion: 0.22,
    zoom: 1.06,
    highlight: 0.9,
    image: null
  };

  var AUTO_SELECTORS = [
    '.card', '.season__menu', '.round', '.prime', '.back',
    '.title-block h1', '.progress__tip', '.ctx-menu', '.ep-panel',
    '.ep-card__badge', '.about-modal__inner', '.detail-modal__inner',
    '.yt-btn', '.resume', '.fib-settings', '.fib-modal__card',
    '.player-card', '.fib-modal__download', '.season__item.sel'
  ];

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      var error = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error('LiquidGlass shader: ' + error);
    }
    return shader;
  }

  function makeFallback() {
    var style = document.createElement('style');
    style.textContent =
      '[data-glass]{background:rgba(255,255,255,.08)!important;' +
      'backdrop-filter:blur(18px) saturate(1.6)!important;' +
      '-webkit-backdrop-filter:blur(18px) saturate(1.6)!important;' +
      'border:1px solid rgba(255,255,255,.18)!important;' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.14)!important;}';
    document.head.appendChild(style);
    return {
      set: function () {},
      refresh: function () {},
      destroy: function () { style.remove(); }
    };
  }

  function init(options) {
    var opts = {};
    Object.keys(DEFAULTS).forEach(function (k) { opts[k] = DEFAULTS[k]; });
    if (options) Object.keys(options).forEach(function (k) { opts[k] = options[k]; });

    var area = opts.area || document.body;
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;' +
      'z-index:6;pointer-events:none;';
    document.body.appendChild(canvas);

    var gl = null;
    try { gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: false }); }
    catch (err) { gl = null; }
    if (!gl) {
      canvas.remove();
      return makeFallback();
    }

    var program;
    try {
      var vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
      var fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
      }
    } catch (err) {
      canvas.remove();
      return makeFallback();
    }
    gl.useProgram(program);

    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var U = {};
    ['uRes', 'uTime', 'uLight', 'uCount', 'uRects', 'uRadii', 'uRim', 'uBend',
      'uDisp', 'uZoom', 'uHi', 'uBgTex', 'uUseImage'].forEach(function (name) {
        U[name] = gl.getUniformLocation(program, name);
      });

    var rectData = new Float32Array(MAX_GLASSES * 4);
    var radiusData = new Float32Array(MAX_GLASSES);
    var texture = gl.createTexture();
    var useImage = 0;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array([8, 10, 14, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(U.uBgTex, 0);

    if (opts.image) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        try {
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          useImage = 1;
        } catch (err) { useImage = 0; }
      };
      img.src = opts.image;
    }

    var css = document.createElement('style');
    css.textContent =
      '[data-glass]{background:transparent!important;' +
      'backdrop-filter:none!important;-webkit-backdrop-filter:none!important;' +
      'box-shadow:none!important;border-color:rgba(255,255,255,.18)!important;}';
    document.head.appendChild(css);

    var light = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.25 };
    var visible = true;
    var disposed = false;
    var start = performance.now();
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    var CONTAINERS = ['.hero', '.lower', '.season', '.player', '.stage',
      '.about-modal', '.detail-modal', '.fib-modal'];

    function tagElements() {
      CONTAINERS.forEach(function (selector) {
        var nodes = area.querySelectorAll(selector);
        for (var i = 0; i < nodes.length; i++) nodes[i].style.zIndex = 'auto';
      });
      AUTO_SELECTORS.forEach(function (selector) {
        var nodes = area.querySelectorAll(selector);
        for (var i = 0; i < nodes.length; i++) {
          if (!nodes[i].hasAttribute('data-glass')) nodes[i].setAttribute('data-glass', '');
        }
      });
      var all = area.querySelectorAll('[data-glass]');
      for (var j = 0; j < all.length; j++) {
        var el = all[j];
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        el.style.zIndex = '9999';
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var w = Math.max(1, Math.round(window.innerWidth * dpr));
      var h = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function parseRadius(style, w, h) {
      var raw = style.borderTopLeftRadius || '0px';
      if (raw.indexOf('%') !== -1) return Math.min(w, h) * parseFloat(raw) / 100;
      return parseFloat(raw) || 0;
    }

    function collect() {
      var nodes = area.querySelectorAll('[data-glass]');
      var items = [];
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        var r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        var st = getComputedStyle(el);
        if (st.visibility === 'hidden' || st.display === 'none' || parseFloat(st.opacity) < 0.05) continue;
        items.push({ rect: r, radius: parseRadius(st, r.width, r.height), area: r.width * r.height });
      }
      items.sort(function (a, b) { return b.area - a.area; });
      items = items.slice(0, MAX_GLASSES);
      for (var k = 0; k < MAX_GLASSES; k++) {
        if (k < items.length) {
          var it = items[k];
          rectData[k * 4] = it.rect.left;
          rectData[k * 4 + 1] = it.rect.top;
          rectData[k * 4 + 2] = it.rect.width;
          rectData[k * 4 + 3] = it.rect.height;
          radiusData[k] = Math.min(it.radius, Math.min(it.rect.width, it.rect.height) / 2);
        } else {
          rectData[k * 4] = rectData[k * 4 + 1] = rectData[k * 4 + 2] = rectData[k * 4 + 3] = 0;
          radiusData[k] = 0;
        }
      }
      return items.length;
    }

    function draw() {
      if (disposed || !visible || document.hidden) return;
      resize();
      var count = collect();
      gl.uniform2f(U.uRes, canvas.width / dpr, canvas.height / dpr);
      gl.uniform1f(U.uTime, reduced ? 0 : (performance.now() - start) / 1000);
      gl.uniform2f(U.uLight, light.x, light.y);
      gl.uniform1i(U.uCount, count);
      gl.uniform4fv(U.uRects, rectData);
      gl.uniform1fv(U.uRadii, radiusData);
      gl.uniform1f(U.uRim, opts.rim);
      gl.uniform1f(U.uBend, opts.bend);
      gl.uniform1f(U.uDisp, opts.dispersion);
      gl.uniform1f(U.uZoom, opts.zoom);
      gl.uniform1f(U.uHi, opts.highlight);
      gl.uniform1i(U.uUseImage, useImage);
      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    var raf = 0;
    function loop() {
      draw();
      raf = requestAnimationFrame(loop);
    }

    function onPointer(e) { light.x = e.clientX; light.y = e.clientY; }
    function onVisibility() { visible = !document.hidden; }
    function onResize() { resize(); draw(); }

    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    var io = null;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting && !document.hidden;
      }, { threshold: 0 });
      io.observe(area);
    }

    tagElements();
    resize();
    loop();

    return {
      set: function (next) {
        if (!next) return;
        Object.keys(next).forEach(function (k) { if (k in DEFAULTS) opts[k] = next[k]; });
        draw();
      },
      refresh: function () { tagElements(); collect(); draw(); },
      destroy: function () {
        disposed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onPointer);
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('resize', onResize);
        if (io) io.disconnect();
        css.remove();
        canvas.remove();
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
      }
    };
  }

  window.LiquidGlass = { init: init };

  function boot() {
    if (!window.__liquidGlass) window.__liquidGlass = init({ area: document.body });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
