// A marca A&R viva: o A e o R do símbolo S9, desenhados em traços que ondulam, orbitam e se completam.
// A geometria sai da própria Fraunces, com as medidas do brandbook (marca.css). Completa, ela é o símbolo exato.
// Em volta, curvas de nível: uma onda clara sai (ação) e volta em laranja (reação).
window.Marca = (() => {
  const tela = document.getElementById('palco'), g = tela.getContext('2d'), mq = matchMedia('(prefers-reduced-motion: reduce)');
  const calmo = () => mq.matches || document.documentElement.hasAttribute('data-calma');
  const CLARO = '251,245,234', LARANJA = '242,101,34', NOITE = '9,17,19', Q = 14, T = [], N = 480;
  const liso = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  let inteiro = null;
  const folha = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; };
  // lê as letras na posição do brandbook e separa cada uma em faixas horizontais
  const preparaLetras = () => {
    const px = .62 * N, pinta = (c, l, cx, tx, ty, cor, dx = 0, dy = 0) => { c.font = `600 ${px}px Fraunces, Georgia, serif`; c.fillStyle = cor; c.textBaseline = 'alphabetic'; const m = c.measureText(l), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent; c.fillText(l, cx * N + tx * m.width + dx, .5 * N + ty * px + (px - a - d) / 2 + a + dy); };
    const R = c => pinta(c, 'R', .54, -.3, -.46, '#F26522'), A = (c, dx, dy) => pinta(c, 'A', .46, -.7, -.54, '#FBF5EA', dx, dy);
    const cR = folha(), r = cR.getContext('2d', { willReadFrequently: true }); R(r); r.globalCompositeOperation = 'destination-out'; A(r, .03 * px, .02 * px); A(r, 0, 0);
    const cA = folha(), a = cA.getContext('2d', { willReadFrequently: true }); A(a, 0, 0);
    inteiro = folha(); const i = inteiro.getContext('2d'); i.globalAlpha = .9; i.drawImage(cR, 0, 0); i.globalAlpha = 1; i.drawImage(cA, 0, 0);
    T.length = 0;
    [[a, 0], [r, 1]].forEach(([c, cor]) => {
      const D = c.getImageData(0, 0, N, N).data, tem = (x, y) => D[(y * N + x) * 4 + 3] > 120; let y0 = N, y1 = 0;
      for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 3) if (tem(x, y)) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const n = 24, e = (y1 - y0) / n, faixa = (x, y) => { for (let d = -.36; d <= .37; d += .12) if (tem(x, Math.max(0, Math.round(y + d * e)))) return true; return false; }; // a faixa inteira conta: nenhuma perna fina se perde
      for (let k = 0; k < n; k++) { const y = Math.round(y0 + e * (k + .5)); let ini = -1; for (let x = 0; x <= N; x++) { const s = x < N && faixa(x, y); if (s && ini < 0) ini = x; if (!s && ini >= 0) { if (x - ini > 2) { const z = T.length, h = v => { const q = Math.sin(z * v) * 43758.5; return q - Math.floor(q); }; T.push({ x: ini / N * 120, y: y / N * 120, w: (x - ini) / N * 120, c: cor, k, z, r: cor ? 22 + h(1.7) * 14 : 33 + h(2.3) * 11, a: h(3.1) * 6.28, v: (cor ? -1.3 : 1) * (.45 + h(4.7) * .5), sp: .7 + h(5.9) * 1.1, ti: .2 + h(6.3) * 1.2, gi: h(7.7) * 6.28, d: h(8.3) }); } ini = -1; } } }
    });
  };
  // curvas de nível: o mesmo morro visto de cima, mais largo a cada volta
  const PT = 96, CURVAS = Array.from({ length: 14 }, (_, i) => { const f = []; for (let k = 0; k <= PT; k++) { const a = k / PT * 6.28319; f.push([Math.cos(a), Math.sin(a), .05 * Math.sin(a * 2 + .6 + i * .05) + .035 * Math.sin(a * 3 - 1 + i * .09) + .014 * Math.sin(a * 7 + i * .3)]); } return { r: 1.12 + i * .115 + .03 * Math.sin(i * 2.1), f }; });
  const neve = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, f: Math.random() * 6.3 }));

  let W = 0, H = 0, x = 0, y = 0, L = 0, ant = 0, rodando = false, sy = 0, tempo = 0, giro = 0, vel = .5, pula = 0, ninhos = [], quem = null, nasceu = 0;
  const v = { orb: 0, cheio: 0, curvas: 0, som: .5 };
  const acha = () => { let m = null, d0 = 1e9; for (const n of ninhos) { const r = n.getBoundingClientRect(); if (!r.width) continue; const c = r.top + r.height / 2; if (c < -r.height * .3 || c > H + r.height * .3) continue; const d = Math.abs(c - H / 2); if (d < d0) { d0 = d; m = [n, r]; } } return m; };
  const arco = (r, a, tam, cor, w, inc, gir) => { for (let i = 0; i < 20; i++) { const k = i / 20; g.beginPath(); g.ellipse(0, 0, r, r * inc, gir, a - tam * (1 - k), a - tam * (1 - k) + tam / 20 + .01); g.strokeStyle = `rgba(${cor},${k * k * .95})`; g.lineWidth = w; g.stroke(); } };
  function quadro(t) {
    const q = calmo(), dt = Math.min(.05, Math.max(0, (t - ant) / 1000)); ant = t; if (!q) tempo += dt; const s = q ? 0 : tempo;
    y -= scrollY - sy; sy = scrollY; const ac = acha(), n = ac?.[0], r = ac?.[1]; if (r && !nasceu) { nasceu = 1; L = r.width * .8; x = r.left + r.width / 2; y = r.top + r.height / 2; }
    const k = q || L < 4 ? 1 : Math.min(1, dt * 3.8); if (r) { x += (r.left + r.width / 2 - x) * k; y += (r.top + r.height / 2 - y) * k; } L += ((r ? r.width : 0) - L) * (q ? 1 : Math.min(1, dt * 4)); quem = n;
    const alvo = n ? { orb: !q && n.dataset.estado === 'orbita' ? 1 : 0, cheio: q || n.dataset.estado === 'cheio' ? 1 : 0, curvas: +n.dataset.curvas || 0, som: +(n.dataset.som ?? .5) } : { orb: 0, cheio: 0, curvas: 0, som: 0 };
    for (const e in v) v[e] += (alvo[e] - v[e]) * (q ? 1 : Math.min(1, dt * (e === 'cheio' ? 2.4 : 1.7)));
    g.clearRect(0, 0, W, H);
    if (!q) for (const o of neve) { o.x = (o.x + dt * .008 * o.z + 1) % 1; o.y = (o.y + dt * .014 * o.z) % 1; g.fillStyle = `rgba(250,246,238,${(.26 + .16 * Math.sin(s + o.f)) * o.z})`; g.beginPath(); g.arc((o.x + Math.sin(s * .3 + o.f) * .012) * W, o.y * H, 1.3 * o.z + .3, 0, 7); g.fill(); }
    if (L < 14 || !inteiro) return; vel += ((v.orb > .4 ? 1.8 : .5) - vel) * Math.min(1, dt * 2); giro += dt * vel;
    const R = L * .47, M = L * 1.02; g.save(); g.translate(x, y); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = Math.min(1, L / 70);
    const som = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.3); som.addColorStop(0, `rgba(${NOITE},${v.som})`); som.addColorStop(.7, `rgba(${NOITE},${v.som * .72})`); som.addColorStop(1, `rgba(${NOITE},0)`); g.fillStyle = som; g.fillRect(-R * 1.35, -R * 1.35, R * 2.7, R * 2.7);
    // a onda vai do centro para fora e volta
    const nc = Math.max(1, v.curvas), fase = q ? .5 : (s * .2) % 2, ida = fase < 1, frente = (ida ? fase : 2 - fase) * (nc + 1.5) - 1;
    CURVAS.forEach((o, i) => { const e = liso(v.curvas - i); if (e < .02) return; const rr = R * o.r * (.96 + .04 * e), gi = s * .01, on = Math.max(0, 1 - Math.abs(i - frente) / 1.7) * (q ? 0 : 1); g.beginPath(); for (const [cx, cy, d] of o.f) g.lineTo((cx * Math.cos(gi) - cy * Math.sin(gi)) * rr * (1 + d), (cx * Math.sin(gi) + cy * Math.cos(gi)) * rr * (1 + d)); const base = (.3 - i * .014) * e; g.strokeStyle = `rgba(${CLARO},${base})`; g.lineWidth = 1; g.stroke(); if (on > .02) { g.strokeStyle = `rgba(${ida ? CLARO : LARANJA},${on * e * .8})`; g.lineWidth = 1.5; g.stroke(); } });
    g.beginPath(); g.arc(0, 0, R, 0, 7); g.strokeStyle = `rgba(${CLARO},.22)`; g.lineWidth = 1; g.stroke(); const la = Math.max(1.2, L * .006);
    arco(R, giro * .7, 1.9, LARANJA, la, 1, 0); arco(R, giro * .7 + Math.PI, 1.9, CLARO, la, 1, 0);
    if (v.cheio > .02) { g.save(); g.globalAlpha *= liso(v.cheio * 1.4 - .4); g.drawImage(inteiro, -M / 2, -M / 2, M, M); g.restore(); }
    const some = 1 - liso(v.cheio * 1.5 - .5); if (some > .01) {
      const e = M / 120, m = v.orb; g.scale(e, e); g.translate(-60, -60); g.globalAlpha *= some; const fino = Math.max(1.1 / e, .62) + v.cheio * 1.1;
      for (const o of T) {
        const w = liso(m * 1.5 - o.d * .5), solto = (1 - w) * (1 - v.cheio); g.beginPath();
        for (let i = 0; i <= Q; i++) { const u = i / Q, px = o.x + o.w * u, bx = px + solto * .8 * Math.sin(s * 1.1 + o.k * .5), by = o.y + solto * 1.25 * Math.sin(px * .1 - s * 1.9 + o.k * .34 + o.c * 2); if (w < .001) { g.lineTo(bx, by); continue; }
          const th = o.a + giro * o.v + u * o.sp, X = Math.cos(th) * o.r, Y = Math.sin(th) * o.r * Math.cos(o.ti), cg = Math.cos(o.gi), sg = Math.sin(o.gi); g.lineTo(bx + (60 + X * cg - Y * sg - bx) * w, by + (60 + X * sg + Y * cg - by) * w); }
        g.strokeStyle = o.c ? '#F26522' : '#FBF5EA'; g.lineWidth = fino; g.stroke();
      }
    }
    g.restore();
  }
  const anda = t => { if (document.hidden || calmo()) { rodando = false; return; } if (L > 14 || quem || (pula ^= 1)) quadro(t); requestAnimationFrame(anda); };
  const liga = () => { if (calmo()) requestAnimationFrame(quadro); else if (!rodando && !document.hidden) { rodando = true; ant = performance.now(); requestAnimationFrame(anda); } };
  const mede = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; tela.width = W * d; tela.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); liga(); };
  addEventListener('resize', mede); addEventListener('scroll', () => { if (calmo()) liga(); }, { passive: true }); document.addEventListener('visibilitychange', liga); mq.addEventListener('change', liga);
  return { liga, async comeca() { ninhos = [...document.querySelectorAll('.ninho')]; mede(); try { await document.fonts.load('600 200px Fraunces', 'AR'); } catch {} preparaLetras(); liga(); } };
})();
