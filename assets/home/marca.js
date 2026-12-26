// O eco na crista: a ação corre em luz clara pela linha real da montanha e volta em laranja, como reação.
// O símbolo S9 fica inteiro, em HTML (.s9 no estilo.css), com as medidas do brandbook. Ele nunca se desmonta.
window.Marca = (() => {
  const tela = document.getElementById('palco'), g = tela.getContext('2d'), mq = matchMedia('(prefers-reduced-motion: reduce)');
  const calmo = () => mq.matches || document.documentElement.hasAttribute('data-calma');
  // o contorno real do Fitz Roy, em pontos da foto original (x, y), e o corte de cada versão: [x, y, largura, altura]
  const XY = [340,314,345,308,350,304,355,305,360,304,365,301,370,293,375,284,380,281,385,277,390,273,395,268,400,267,405,269,410,270,415,271,420,272,425,266,430,264,435,269,440,275,445,283,450,291,455,297,460,302,465,303,470,305,475,308,480,309,485,311,490,317,495,341,500,369,505,372,510,374,515,376,520,376,525,303,530,286,535,262,540,238,545,229,550,221,555,211,560,212,565,219,570,225,575,240,580,258,585,268,590,275,595,275,600,275,605,275,610,282,615,288,620,292,625,297,630,299,635,298,640,301,645,306,650,310,655,311,660,311,670,301,675,296,680,288,685,278,690,267,695,268,700,276,705,303,710,314,715,333,720,330,725,324,730,327,735,325,740,321,745,306,750,298,755,249,760,214,765,196,770,190,775,176,780,159,785,146,790,143,795,137,800,134,805,140,810,157,815,187,820,205,825,201,830,191,835,194,840,204,845,208,850,204,855,208,860,210,865,212,870,218,875,228,880,233,885,238,890,247,895,251,900,253,905,253,910,246,915,241,920,240,925,240,930,236,935,235,940,234,945,234,950,233,955,221,960,196,965,176,970,167,975,159,980,154,985,150,990,147,995,142,1000,138,1005,132,1010,128,1015,122,1020,111,1025,104,1030,103,1035,106,1040,109,1045,115,1050,125,1055,139,1060,168,1065,171,1070,165,1075,163,1080,164,1085,194,1090,221,1095,240,1100,257,1105,277,1110,286,1115,285,1120,288,1125,291,1130,291,1140,283,1145,277,1155,291,1160,291,1180,283,1185,283,1195,275,1200,263,1205,260,1210,259,1215,259,1220,260,1225,259,1230,254,1235,251,1240,246,1245,249,1250,263,1255,288,1260,297,1265,303,1270,300,1275,290,1280,284,1285,282,1290,280,1295,279,1300,280,1305,278,1310,282,1320,281,1325,278,1330,273,1335,303,1340,291,1345,284,1350,287,1355,292,1360,296,1365,303,1370,308,1375,314,1380,316,1385,318,1390,322];
  const CORTE = [-409, -155, 2144, 1340], CORTE_M = [470, -104, 1110, 1850];
  const neve = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, f: Math.random() * 6.3 }));
  const IDA = 3.4, PAUSA = .5, VOLTA = 3.8, CICLO = 11, RASTRO = .3;
  let W = 0, H = 0, ant = 0, s = 0, eco = 0, rodando = false;
  const suave = u => u * u * (3 - 2 * u);
  function traco(pts, de, ate, cor, forca) { // luz que acende na ponta e se apaga no rastro
    const n = pts.length - 1;
    for (let i = Math.max(0, Math.floor(Math.min(de, ate) * n)); i < Math.min(n, Math.ceil(Math.max(de, ate) * n)); i++) {
      const k = Math.max(0, Math.min(1, (i / n - de) / (ate - de))) * pts[i][2]; if (k < .02) continue;
      for (const [w, a] of [[12, .14], [2.8, 1]]) { g.strokeStyle = `rgba(${cor},${k * k * a * forca})`; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[i]); g.lineTo(...pts[i + 1]); g.stroke(); }
    }
  }
  function quadro(t) {
    const q = calmo(), dt = Math.min(.05, Math.max(0, (t - ant) / 1000)); ant = t; if (!q) s += dt; g.clearRect(0, 0, W, H);
    if (!q) for (const o of neve) { o.x = (o.x + dt * .008 * o.z + 1) % 1; o.y = (o.y + dt * .014 * o.z) % 1; g.fillStyle = `rgba(250,246,238,${(.26 + .16 * Math.sin(s + o.f)) * o.z})`; g.beginPath(); g.arc((o.x + Math.sin(s * .3 + o.f) * .012) * W, o.y * H, 1.3 * o.z + .3, 0, 7); g.fill(); }
    const forca = Math.max(0, 1 - scrollY / (H * .45)), onde = forca > 0 && Cena.onde('fitz-eu'); if (!onde) { eco = 0; return; }
    const [cx, cy, cw, ch] = onde.pe ? CORTE_M : CORTE, pts = []; for (let i = 0; i < XY.length; i += 2) { const [x, y] = onde.ponto((XY[i] - cx) / cw, (XY[i + 1] - cy) / ch), u = pts.at(-1); if (!u || Math.hypot(x - u[0], y - u[1]) > 6) pts.push([x, y, Math.max(0, Math.min(1, (XY[i] - (onde.pe ? 640 : 500)) / (onde.pe ? 50 : 170)))]); } g.lineCap = 'butt';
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
