// O eco na crista: a ação corre em luz clara pela linha real da montanha e volta em laranja, como reação.
// O símbolo S9 fica inteiro, em HTML (.s9 no estilo.css), com as medidas do brandbook. Ele nunca se desmonta.
window.Marca = (() => {
  const tela = document.getElementById('palco'), g = tela.getContext('2d'), mq = matchMedia('(prefers-reduced-motion: reduce)');
  const calmo = () => mq.matches || document.documentElement.hasAttribute('data-calma');
  // altura da crista na foto da abertura, em milésimos, da esquerda para a direita (deitada e em pé)
  const CRISTA = [319,319,326,329,329,322,318,309,308,306,302,297,291,288,284,281,276,274,273,273,273,275,278,278,274,274,278,283,284,285,288,291,292,292,295,298,300,307,315,318,318,333,342,348,350,353,351,351,351,351,356,364,368,368,378,379,387,392,393,395,399,399,376,360,348,342,337,331,322,318,315,311,302,301,301,302,310,320,333,337,338,338,337,336,336,335,335,335,334,334,334,330,322,309,308,308,312,314,319,319,318,311,302,291,291,293,302,306,310,312,314,316,318,319,321,321,319,315,310,308,306,306,305,302,298,296,294,291,288,287,283,282,275,271,262,257,252,250,248,242,232,217,204,199,187,187,183,183,183,191,200,204,210,227,242,257,278,290,301,311,316,317,321,327,334,343,350,352,353,356,357,357,351,344,341,338,338,341,342,348,352,369,379,382,382,378,376,376,383,389,397,399,406], CRISTA_M = [194,194,194,197,205,213,215,215,215,215,215,215,214,213,213,213,209,202,198,198,201,203,204,204,200,193,187,187,193,197,199,201,203,203,205,205,205,203,200,198,197,197,197,194,191,191,187,187,183,182,178,174,169,166,164,162,158,148,138,133,126,125,122,122,127,133,137,144,156,166,181,189,196,203,204,206,211,217,222,225,225,227,227,225,220,218,217,217,217,222,225,236,243,243,241,240,240,245,250,253,257];
  const neve = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, f: Math.random() * 6.3 }));
  const IDA = 3.4, PAUSA = .5, VOLTA = 3.8, CICLO = 11, RASTRO = .3;
  let W = 0, H = 0, ant = 0, s = 0, eco = 0, rodando = false;
  const suave = u => u * u * (3 - 2 * u);
  function traco(pts, de, ate, cor, forca) { // luz que acende na ponta e se apaga no rastro
    const n = pts.length - 1;
    for (let i = Math.max(0, Math.floor(Math.min(de, ate) * n)); i < Math.min(n, Math.ceil(Math.max(de, ate) * n)); i++) {
      const k = Math.max(0, Math.min(1, (i / n - de) / (ate - de))); if (k < .02) continue;
      for (const [w, a] of [[7, .1], [1.8, .95]]) { g.strokeStyle = `rgba(${cor},${k * k * a * forca})`; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[i]); g.lineTo(...pts[i + 1]); g.stroke(); }
    }
  }
  function quadro(t) {
    const q = calmo(), dt = Math.min(.05, Math.max(0, (t - ant) / 1000)); ant = t; if (!q) s += dt; g.clearRect(0, 0, W, H);
    if (!q) for (const o of neve) { o.x = (o.x + dt * .008 * o.z + 1) % 1; o.y = (o.y + dt * .014 * o.z) % 1; g.fillStyle = `rgba(250,246,238,${(.26 + .16 * Math.sin(s + o.f)) * o.z})`; g.beginPath(); g.arc((o.x + Math.sin(s * .3 + o.f) * .012) * W, o.y * H, 1.3 * o.z + .3, 0, 7); g.fill(); }
    const forca = Math.max(0, 1 - scrollY / (H * .45)), onde = forca > 0 && Cena.onde('crista'); if (!onde) { eco = 0; return; }
    const L = onde.pe ? CRISTA_M : CRISTA, pts = L.map((y, i) => onde.ponto(i / (L.length - 1), y / 1000)); g.lineCap = 'round';
    if (q) { traco(pts, -.6, 1, '251,245,234', forca * .5); return; }
    eco += dt; const c = eco % CICLO - .8;
    if (c > 0 && c < IDA) { const p = suave(c / IDA) * (1 + RASTRO); traco(pts, p - RASTRO, p, '251,245,234', forca); }
    const v = c - IDA - PAUSA; if (v > 0 && v < VOLTA) { const p = 1 - suave(v / VOLTA) * (1 + RASTRO); traco(pts, p + RASTRO, p, '255,122,56', forca); }
  }
  const anda = t => { if (document.hidden || calmo()) { rodando = false; return; } quadro(t); requestAnimationFrame(anda); };
  const liga = () => { if (calmo()) requestAnimationFrame(quadro); else if (!rodando && !document.hidden) { rodando = true; ant = performance.now(); requestAnimationFrame(anda); } };
  const mede = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = tela.clientWidth; H = tela.clientHeight; tela.width = W * d; tela.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); liga(); };
  addEventListener('resize', mede); addEventListener('scroll', () => { if (calmo()) liga(); }, { passive: true }); document.addEventListener('visibilitychange', liga); mq.addEventListener('change', liga);
  return { liga, comeca: mede };
})();
