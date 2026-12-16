// "Kod" hero: thousands of eight-point stars (Central Asian girih motif) fly in,
// assemble into the name, and scatter away from the cursor. Raw WebGL, no libraries.
window.Hero = (function () {
  const COLORS = [[0.24, 0.42, 1.0], [0.18, 0.77, 0.71], [0.91, 0.69, 0.29], [0.95, 0.93, 0.89]];
  const VS = `
attribute vec2 aPos; attribute float aSize; attribute vec3 aCol; attribute float aRot; attribute float aAlpha;
uniform vec2 uRes; varying vec3 vCol; varying float vRot; varying float vAlpha;
void main(){ vec2 c = aPos / uRes * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
 gl_PointSize = aSize; vCol = aCol; vRot = aRot; vAlpha = aAlpha; }`;
  const FS = `
precision mediump float; varying vec3 vCol; varying float vRot; varying float vAlpha;
void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float c = cos(vRot), s = sin(vRot);
 p = mat2(c, -s, s, c) * p; vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p;
 float d = min(max(abs(p.x), abs(p.y)), max(abs(q.x), abs(q.y)));
 float a = 1.0 - smoothstep(0.62, 0.72, d);
 float hole = smoothstep(0.18, 0.26, length(p));
 a *= mix(0.55, 1.0, hole); if (a < 0.01) discard; gl_FragColor = vec4(vCol * a, a * vAlpha); }`;

  let gl, canvas, prog, buf, N = 0, data, P = [], W = 0, H = 0, dpr = 1, raf = 0;
  let mouse = { x: -9999, y: -9999, on: false, touch: false }, reduced = false, started = 0, word = 'JAVA';
  // ghost: an invisible finger that keeps playing with the name while nobody touches it
  let lastInput = -1e9, ghost = 0, gx = 0, gy = 0, nameH = 100;

  function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }

  function targets() {
    const c = document.createElement('canvas'), x = c.getContext('2d');
    const w = Math.floor(W), h = Math.floor(H); c.width = w; c.height = h;
    let fs = Math.min(w * (w < 700 ? 0.26 : 0.2), h * 0.42);
    x.font = `800 ${fs}px Unbounded, sans-serif`;
    const tw = x.measureText(word).width; if (tw > w * 0.92) { fs *= (w * 0.92) / tw; x.font = `800 ${fs}px Unbounded, sans-serif`; }
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(word, w / 2, h * 0.5); nameH = fs * 0.75;
    const img = x.getImageData(0, 0, w, h).data, pts = [];
    const step = Math.max(3, Math.round(fs / 26));
    for (let y = 0; y < h; y += step) for (let xx = 0; xx < w; xx += step) if (img[(y * w + xx) * 4 + 3] > 128) pts.push([xx, y]);
    return { pts, step };
  }

  function build() {
    const { pts, step } = targets();
    const ambient = Math.round(Math.min(380, W * H / 5200));
    N = pts.length + ambient; data = new Float32Array(N * 9); P = [];
    for (let i = 0; i < N; i++) {
      const isName = i < pts.length, t = isName ? pts[i] : null;
      const r = Math.random();
      const col = isName ? COLORS[r < 0.5 ? 0 : r < 0.8 ? 1 : r < 0.95 ? 2 : 3] : COLORS[Math.floor(Math.random() * 3)];
      const ang = Math.random() * Math.PI * 2, far = Math.max(W, H) * (0.6 + Math.random());
      const p = {
        x: W / 2 + Math.cos(ang) * far, y: H / 2 + Math.sin(ang) * far, vx: 0, vy: 0,
        tx: isName ? t[0] : Math.random() * W, ty: isName ? t[1] : Math.random() * H,
        size: isName ? step * (1.25 + Math.random() * 0.5) : 4 + Math.random() * 14,
        rot: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.02, col, name: isName,
        alpha: isName ? 1 : 0.18 + Math.random() * 0.25, delay: Math.random() * 0.9, ph: Math.random() * 6.28
      };
      if (reduced) { p.x = p.tx; p.y = p.ty; }
      P.push(p);
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; if (W < 2 || H < 2) return false; canvas.width = W * dpr; canvas.height = H * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height); build(); return true;
  }

  function frame(now) {
    const t = (now - started) / 1000;
    const TR = Math.max(70, Math.min(140, W * 0.22)), GR = Math.max(55, Math.min(120, W * 0.14));
    // ghost fades in after 2.5 s without input (and once the name has assembled), fades out on any touch or mouse move
    const idle = !mouse.on && now - lastInput > 2500 && t > 2.2;
    ghost += ((idle ? 1 : 0) - ghost) * 0.03;
    if (ghost > 0.01) { const k = now / 1000; gx = W / 2 + Math.sin(k * 0.55) * W * 0.46; gy = H / 2 + Math.sin(k * 1.37) * nameH * 0.7; }
    for (let i = 0; i < N; i++) {
      const p = P[i];
      if (t > p.delay || reduced) {
        let tx = p.tx, ty = p.ty;
        if (!p.name) { tx += Math.sin(t * 0.3 + p.ph) * 24; ty += Math.cos(t * 0.25 + p.ph) * 24; }
        p.vx += (tx - p.x) * (p.name ? 0.035 : 0.004); p.vy += (ty - p.y) * (p.name ? 0.035 : 0.004);
        if (mouse.on) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy, R = mouse.touch ? TR : 140;
          if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * (mouse.touch ? 8 : 7); p.vx += dx / d * f; p.vy += dy / d * f; }
        }
        if (ghost > 0.01) {
          const dx = p.x - gx, dy = p.y - gy, d2 = dx * dx + dy * dy, R = GR;
          if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 3.2 * ghost; p.vx += dx / d * f; p.vy += dy / d * f; }
        }
        p.vx *= 0.84; p.vy *= 0.84; p.x += p.vx; p.y += p.vy;
      }
      p.rot += p.spin + (Math.abs(p.vx) + Math.abs(p.vy)) * 0.004;
      const o = i * 9;
      data[o] = p.x * dpr; data[o + 1] = p.y * dpr; data[o + 2] = p.size * dpr;
      data[o + 3] = p.col[0]; data[o + 4] = p.col[1]; data[o + 5] = p.col[2]; data[o + 6] = p.rot;
      data[o + 7] = p.alpha * Math.min(1, Math.max(0, (t - p.delay) * 2 + (reduced ? 1 : 0)));
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.POINTS, 0, N);
    if (!reduced) raf = requestAnimationFrame(frame);
  }

  function burst(x, y) {
    for (const p of P) { const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1; const f = Math.max(0, 1 - d / 420) * 38; p.vx += dx / d * f; p.vy += dy / d * f; }
  }

  function start(el) {
    canvas = el; reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true });
    if (!gl) return false;
    prog = gl.createProgram(); gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog); buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const F = 4, S = 9 * F, at = (n, size, off) => { const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, S, off * F); };
    at('aPos', 2, 0); at('aSize', 1, 2); at('aCol', 3, 3); at('aRot', 1, 6); at('aAlpha', 1, 7);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const fit = () => { if (resize() === false) return; gl.uniform2f(uRes, canvas.width, canvas.height); if (reduced) frame(performance.now()); };
    fit();
    let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(fit, 150); }).observe(canvas);
    const host = canvas.parentElement;
    const aim = (x, y, touch) => { const r = canvas.getBoundingClientRect(); mouse.x = x - r.left; mouse.y = y - r.top; mouse.on = true; mouse.touch = touch; lastInput = performance.now(); };
    // mouse and pen: follow the pointer
    host.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') aim(e.clientX, e.clientY, false); });
    host.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') mouse.on = false; });
    // touch: passive touch events keep arriving while the page scrolls, so the stars follow the finger without blocking the scroll
    const tmove = (e) => { const p = e.touches[0]; if (p && !e.target.closest('a,button')) aim(p.clientX, p.clientY, true); };
    host.addEventListener('touchstart', tmove, { passive: true });
    host.addEventListener('touchmove', tmove, { passive: true });
    const tend = (e) => { if (!e.touches.length) { mouse.on = false; lastInput = performance.now(); } };
    host.addEventListener('touchend', tend, { passive: true });
    host.addEventListener('touchcancel', tend, { passive: true });
    host.addEventListener('click', (e) => { if (e.target.closest('a,button')) return; const r = canvas.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top); lastInput = performance.now(); if (navigator.vibrate && matchMedia('(hover: none)').matches) try { navigator.vibrate(12); } catch (err) {} });
    started = performance.now(); if (!reduced) raf = requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', () => { if (reduced) return; cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); });
    return true;
  }

  function setWord(w) { if (w === word) return; word = w; if (gl && W > 1) { started = performance.now(); build(); } }
  return { start, setWord, word: () => word, pause() { cancelAnimationFrame(raf); }, resume() { if (!reduced && gl) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } } };
})();
