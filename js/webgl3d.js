/*
 * Tiny dependency-free WebGL stage used for the 3D hero and showcase.
 * Usage: const stage = PFStage.create(canvas, { shape: "torusKnot", palette: "aurora" });
 *        stage.set("sphere", "sunset");   // switch shape / palette
 * Returns null when WebGL is unavailable (the page shows a CSS fallback).
 */
(function () {
  "use strict";

  /* ---------- vector + matrix helpers (column-major) ---------- */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const len = (a) => Math.hypot(a[0], a[1], a[2]);
  const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

  const m4 = {
    ident() { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
    mul(a, b) {
      const o = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
        let s = 0;
        for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
        o[c * 4 + r] = s;
      }
      return o;
    },
    persp(fovy, asp, n, f) {
      const t = 1 / Math.tan(fovy / 2), o = new Float32Array(16);
      o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = (2 * f * n) / (n - f);
      return o;
    },
    trans(x, y, z) { const o = m4.ident(); o[12] = x; o[13] = y; o[14] = z; return o; },
    rotX(a) { const c = Math.cos(a), s = Math.sin(a), o = m4.ident(); o[5] = c; o[6] = s; o[9] = -s; o[10] = c; return o; },
    rotY(a) { const c = Math.cos(a), s = Math.sin(a), o = m4.ident(); o[0] = c; o[2] = -s; o[8] = s; o[10] = c; return o; },
    scale(s) { const o = m4.ident(); o[0] = o[5] = o[10] = s; return o; }
  };

  /* ---------- geometry ---------- */
  /* Normalises every shape to fit inside a unit sphere. */
  function pack(pos, nor, idx) {
    let max = 0;
    for (let i = 0; i < pos.length; i += 3) max = Math.max(max, Math.hypot(pos[i], pos[i + 1], pos[i + 2]));
    const k = max ? 1 / max : 1;
    const p = new Float32Array(pos.length);
    for (let i = 0; i < pos.length; i++) p[i] = pos[i] * k;
    return { pos: p, nor: new Float32Array(nor), idx: new Uint16Array(idx) };
  }

  function torusKnot(p, q, ts, rs, tube) {
    const pos = [], nor = [], idx = [];
    const calc = (u) => {
      const v = (q / p) * u, cs = Math.cos(v);
      return [(2 + cs) * 0.5 * Math.cos(u), (2 + cs) * 0.5 * Math.sin(u), Math.sin(v) * 0.5];
    };
    for (let i = 0; i <= ts; i++) {
      const u = (i / ts) * p * Math.PI * 2;
      const P1 = calc(u), P2 = calc(u + 0.01);
      const T = sub(P2, P1);
      let N = add(P2, P1), B = cross(T, N);
      N = norm(cross(B, T)); B = norm(B);
      for (let j = 0; j <= rs; j++) {
        const v = (j / rs) * Math.PI * 2, cx = -tube * Math.cos(v), cy = tube * Math.sin(v);
        const x = P1[0] + cx * N[0] + cy * B[0], y = P1[1] + cx * N[1] + cy * B[1], z = P1[2] + cx * N[2] + cy * B[2];
        pos.push(x, y, z);
        const nn = norm([x - P1[0], y - P1[1], z - P1[2]]);
        nor.push(nn[0], nn[1], nn[2]);
      }
    }
    for (let j = 1; j <= ts; j++) for (let k = 1; k <= rs; k++) {
      const a = (rs + 1) * (j - 1) + (k - 1), b = (rs + 1) * j + (k - 1), c = (rs + 1) * j + k, d = (rs + 1) * (j - 1) + k;
      idx.push(a, b, d, b, c, d);
    }
    return pack(pos, nor, idx);
  }

  function roundedBox(n, rad) {
    const pos = [], nor = [], idx = [], lim = 1 - rad;
    for (let ax = 0; ax < 3; ax++) for (const sg of [-1, 1]) {
      const base = pos.length / 3;
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
        const c = [0, 0, 0];
        c[ax] = sg; c[(ax + 1) % 3] = (i / n) * 2 - 1; c[(ax + 2) % 3] = (j / n) * 2 - 1;
        const inner = c.map((v) => Math.max(-lim, Math.min(lim, v)));
        const nn = norm(sub(c, inner));
        pos.push(inner[0] + nn[0] * rad, inner[1] + nn[1] * rad, inner[2] + nn[2] * rad);
        nor.push(nn[0], nn[1], nn[2]);
      }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const a = base + i * (n + 1) + j, b = a + 1, c = a + (n + 1), d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
    }
    return pack(pos, nor, idx);
  }

  function sphere(ws, hs) {
    const pos = [], nor = [], idx = [];
    for (let y = 0; y <= hs; y++) for (let x = 0; x <= ws; x++) {
      const u = (x / ws) * Math.PI * 2, v = (y / hs) * Math.PI;
      const nx = Math.cos(u) * Math.sin(v), ny = Math.cos(v), nz = Math.sin(u) * Math.sin(v);
      pos.push(nx, ny, nz); nor.push(nx, ny, nz);
    }
    for (let y = 0; y < hs; y++) for (let x = 0; x < ws; x++) {
      const a = y * (ws + 1) + x, b = a + 1, c = a + ws + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    return pack(pos, nor, idx);
  }

  function torus(R, r, ts, rs) {
    const pos = [], nor = [], idx = [];
    for (let i = 0; i <= ts; i++) for (let j = 0; j <= rs; j++) {
      const u = (i / ts) * Math.PI * 2, v = (j / rs) * Math.PI * 2;
      pos.push((R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v));
      nor.push(Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v));
    }
    for (let i = 0; i < ts; i++) for (let j = 0; j < rs; j++) {
      const a = i * (rs + 1) + j, b = a + 1, c = a + rs + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    return pack(pos, nor, idx);
  }

  /* Flat-shaded mesh from a list of triangles (convex shapes centred near origin). */
  function flat(tris) {
    const pos = [], nor = [], idx = [];
    tris.forEach((t, i) => {
      let n = norm(cross(sub(t[1], t[0]), sub(t[2], t[0])));
      const cen = [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3, (t[0][2] + t[1][2] + t[2][2]) / 3];
      if (dot(n, cen) < 0) n = [-n[0], -n[1], -n[2]];
      t.forEach((v) => { pos.push(v[0], v[1], v[2]); nor.push(n[0], n[1], n[2]); });
      idx.push(i * 3, i * 3 + 1, i * 3 + 2);
    });
    return pack(pos, nor, idx);
  }

  function lowPoly() {
    const t = (1 + Math.sqrt(5)) / 2;
    const v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm);
    const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    const mid = (a, b) => norm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
    const tris = [];
    f.forEach((fc) => {
      const a = v[fc[0]], b = v[fc[1]], c = v[fc[2]], ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      tris.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    });
    /* give the faceted sphere a little crystal-like relief */
    tris.forEach((tr, i) => tr.forEach((p, k) => {
      const s = 1 + 0.07 * Math.sin(i * 12.9898 + k * 0.5) ;
      tr[k] = [p[0] * s, p[1] * s, p[2] * s];
    }));
    return flat(tris);
  }

  function pyramid() {
    const h = 1, y0 = -0.8, s = 0.95;
    const A = [0, h, 0], c = [[-s, y0, -s], [s, y0, -s], [s, y0, s], [-s, y0, s]];
    const tris = [[A, c[0], c[1]], [A, c[1], c[2]], [A, c[2], c[3]], [A, c[3], c[0]], [c[0], c[1], c[2]], [c[0], c[2], c[3]]];
    return flat(tris);
  }

  const SHAPES = {
    torusKnot: () => torusKnot(2, 3, 180, 24, 0.32),
    roundedBox: () => roundedBox(14, 0.32),
    torus: () => torus(1, 0.4, 64, 32),
    lowPoly: () => lowPoly(),
    sphere: () => sphere(64, 40),
    pyramid: () => pyramid()
  };

  const PALETTES = {
    aurora: { A: [0.80, 0.96, 0.23], B: [0.04, 0.30, 0.24], C: [1.00, 0.42, 0.24] },
    mint: { A: [0.60, 0.98, 0.80], B: [0.05, 0.38, 0.34], C: [0.98, 0.95, 0.55] },
    ocean: { A: [0.45, 0.85, 1.00], B: [0.06, 0.20, 0.45], C: [0.70, 0.55, 1.00] },
    violet: { A: [0.75, 0.65, 1.00], B: [0.16, 0.08, 0.40], C: [1.00, 0.55, 0.80] },
    sunset: { A: [1.00, 0.78, 0.35], B: [0.55, 0.10, 0.18], C: [1.00, 0.35, 0.45] },
    lime: { A: [0.85, 1.00, 0.35], B: [0.05, 0.28, 0.18], C: [0.35, 0.90, 0.85] }
  };

  /* ---------- shaders ---------- */
  const VS = [
    "attribute vec3 aPos; attribute vec3 aNor;",
    "uniform mat4 uMvp; uniform mat3 uRot;",
    "varying vec3 vN; varying vec3 vP;",
    "void main(){ vN = normalize(uRot * aNor); vP = aPos; gl_Position = uMvp * vec4(aPos, 1.0); }"
  ].join("\n");

  const FS = [
    "precision mediump float;",
    "varying vec3 vN; varying vec3 vP;",
    "uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform float uTime;",
    "void main(){",
    "  vec3 n = normalize(vN);",
    "  vec3 v = vec3(0.0, 0.0, 1.0);",
    "  vec3 l1 = normalize(vec3(-0.5, 0.8, 0.7));",
    "  vec3 l2 = normalize(vec3(0.8, -0.2, 0.4));",
    "  float d1 = max(dot(n, l1), 0.0);",
    "  float d2 = max(dot(n, l2), 0.0);",
    "  float h = n.y * 0.5 + 0.5;",
    "  vec3 base = mix(uB, uA, h);",
    "  float bands = 0.5 + 0.5 * sin(vP.x * 3.0 + vP.y * 2.0 + vP.z * 3.0 + uTime * 0.6);",
    "  base = mix(base, uC, bands * 0.35 * (1.0 - h * 0.4));",
    "  vec3 col = base * (0.35 + 0.75 * d1) + uC * 0.25 * d2;",
    "  vec3 hv = normalize(l1 + v);",
    "  float spec = pow(max(dot(n, hv), 0.0), 48.0);",
    "  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.5);",
    "  col += vec3(1.0) * spec * 0.42 + uC * fres * 0.4;",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  function compile(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn("PFStage shader:", gl.getShaderInfoLog(s)); return null; }
    return s;
  }

  function link(gl) {
    const vs = compile(gl, gl.VERTEX_SHADER, VS), fs = compile(gl, gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn("PFStage link:", gl.getProgramInfoLog(p)); return null; }
    return p;
  }

  /* ---------- stage ---------- */
  function create(canvas, opts) {
    opts = opts || {};
    let gl = null;
    try {
      gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true }) ||
           canvas.getContext("experimental-webgl");
    } catch (e) { gl = null; }
    if (!gl) return null;
    const prog = link(gl);
    if (!prog) return null;

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aPos = gl.getAttribLocation(prog, "aPos"), aNor = gl.getAttribLocation(prog, "aNor");
    const U = {};
    ["uMvp", "uRot", "uA", "uB", "uC", "uTime"].forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });

    const meshes = {};
    function mesh(name) {
      if (meshes[name]) return meshes[name];
      const g = (SHAPES[name] || SHAPES.torusKnot)();
      const mk = (target, data) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b; };
      meshes[name] = { pos: mk(gl.ARRAY_BUFFER, g.pos), nor: mk(gl.ARRAY_BUFFER, g.nor), idx: mk(gl.ELEMENT_ARRAY_BUFFER, g.idx), count: g.idx.length };
      return meshes[name];
    }

    const BASE_TILT = -0.3;
    let shape = opts.shape || "torusKnot";
    let pal = (PALETTES[opts.palette] || PALETTES.aurora);
    const cur = { A: pal.A.slice(), B: pal.B.slice(), C: pal.C.slice() };
    let rotX = BASE_TILT, rotY = 0.6, wx = 0, wy = 0.45, scaleT = 0;
    let dragging = false, lx = 0, ly = 0, lt = 0;
    let visible = true, raf = 0, last = performance.now();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    }

    function draw(now) {
      resize();
      const w = canvas.width, h = canvas.height;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const t = now / 1000, bob = reduce ? 0 : Math.sin(t * 1.2) * 0.06;
      const e = 1 - Math.pow(1 - Math.min(scaleT, 1), 3);
      const sc = 0.55 + 0.5 * e;
      const R = m4.mul(m4.rotX(rotX), m4.rotY(rotY));
      const M = m4.mul(m4.trans(0, bob, -3.6), m4.mul(R, m4.scale(sc)));
      const mvp = m4.mul(m4.persp((40 * Math.PI) / 180, w / h, 0.1, 20), M);
      const rot3 = new Float32Array([R[0], R[1], R[2], R[4], R[5], R[6], R[8], R[9], R[10]]);

      gl.useProgram(prog);
      gl.uniformMatrix4fv(U.uMvp, false, mvp);
      gl.uniformMatrix3fv(U.uRot, false, rot3);
      gl.uniform3fv(U.uA, cur.A); gl.uniform3fv(U.uB, cur.B); gl.uniform3fv(U.uC, cur.C);
      gl.uniform1f(U.uTime, t % 10.472);
      const m = mesh(shape);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.pos);
      gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.nor);
      gl.enableVertexAttribArray(aNor); gl.vertexAttribPointer(aNor, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.idx);
      gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
    }

    function update(dt) {
      scaleT = Math.min(1, scaleT + dt / 0.55);
      const k = Math.min(1, dt * 4);
      ["A", "B", "C"].forEach((c) => { for (let i = 0; i < 3; i++) cur[c][i] += (pal[c][i] - cur[c][i]) * k; });
      if (!dragging) {
        wy += (0.45 - wy) * Math.min(1, dt * 1.5);
        wx += (0 - wx) * Math.min(1, dt * 3);
        rotY += wy * dt; rotX += wx * dt;
        rotX += (BASE_TILT - rotX) * Math.min(1, dt * 0.8);
      }
    }

    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      update(dt); draw(now);
      raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (reduce) { scaleT = 1; cur.A = pal.A.slice(); cur.B = pal.B.slice(); cur.C = pal.C.slice(); draw(performance.now()); return; }
      if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }

    /* pointer drag to rotate */
    canvas.style.touchAction = "pan-y";
    canvas.addEventListener("pointerdown", (e) => {
      dragging = true; lx = e.clientX; ly = e.clientY; lt = performance.now();
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const now = performance.now(), dtm = Math.max(1, now - lt);
      const dx = e.clientX - lx, dy = e.clientY - ly;
      rotY += dx * 0.01; rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.01));
      wy = Math.max(-8, Math.min(8, ((dx * 0.01) / dtm) * 1000));
      lx = e.clientX; ly = e.clientY; lt = now;
      if (reduce) draw(now);
    });
    const end = () => { dragging = false; };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("lostpointercapture", end);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) kick(); }, { threshold: 0.01 }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
    if ("ResizeObserver" in window) new ResizeObserver(() => { if (reduce) draw(performance.now()); }).observe(canvas);

    kick();

    return {
      set(newShape, newPalette) {
        if (newShape && SHAPES[newShape] && newShape !== shape) { shape = newShape; scaleT = 0; }
        if (newPalette && PALETTES[newPalette]) pal = PALETTES[newPalette];
        kick();
      }
    };
  }

  window.PFStage = { create: create, shapes: Object.keys(SHAPES), palettes: Object.keys(PALETTES) };
})();
