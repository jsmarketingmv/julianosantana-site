// O eco na crista: a ação corre em luz clara pela linha real da montanha e volta em laranja, como reação.
// O símbolo S9 fica inteiro, em HTML (.s9 no estilo.css), com as medidas do brandbook. Ele nunca se desmonta.
window.Marca = (() => {
  const tela = document.getElementById('palco'), g = tela.getContext('2d'), mq = matchMedia('(prefers-reduced-motion: reduce)');
  const calmo = () => mq.matches || document.documentElement.hasAttribute('data-calma');
  // o contorno real das Torres del Paine, em pontos da foto original (x, y), e o corte de cada versão: [x, y, largura, altura]
  const XY = [1,684,11,681,20,676,30,676,40,677,50,676,60,673,70,671,80,666,90,664,99,669,107,676,116,680,142,692,172,706,196,724,235,738,257,743,267,739,277,740,287,740,297,739,307,739,317,738,327,737,337,737,347,739,357,742,367,741,377,739,387,738,397,738,406,734,416,731,426,733,436,731,447,734,457,731,467,728,475,723,483,715,488,706,492,697,495,687,499,678,501,669,503,659,506,649,507,639,507,629,507,619,508,609,509,599,510,589,511,579,513,569,514,559,518,550,526,543,531,535,537,526,543,518,552,520,561,528,568,536,572,545,572,556,575,566,578,575,580,585,584,594,586,604,590,614,593,623,597,632,602,640,611,643,621,644,630,649,637,655,643,663,649,669,650,658,650,648,650,638,651,628,651,618,652,608,652,598,652,588,652,578,652,568,653,558,653,548,653,538,654,528,654,518,655,508,656,498,658,489,660,478,665,469,669,460,675,452,677,442,682,433,689,425,694,416,699,407,705,400,710,391,717,382,724,373,734,378,741,388,744,398,746,408,748,418,750,428,753,438,760,446,764,455,768,464,772,473,772,483,774,493,776,503,777,513,776,523,776,534,783,543,792,549,796,538,799,530,802,520,809,512,812,503,817,494,821,485,825,475,828,466,831,457,833,448,835,438,840,428,850,425,858,428,867,433,875,442,883,434,893,430,900,425,908,417,918,422,926,430,932,437,936,446,942,452,949,461,952,470,954,480,950,491,953,501,957,510,960,520,963,530,967,539,971,548,976,557,981,565,985,574,989,584,994,593,1004,584,1006,574,1007,565,1008,555,1009,545,1011,535,1014,526,1016,516,1019,507,1022,497,1025,488,1029,479,1033,469,1032,459,1034,448,1038,439,1042,430,1047,421,1051,412,1053,402,1059,394,1066,387,1072,379,1078,370,1083,360,1093,357,1102,352,1110,346,1119,340,1131,343,1140,338,1147,333,1146,323,1146,313,1147,303,1148,293,1147,283,1145,273,1148,263,1151,253,1157,244,1162,236,1169,227,1175,219,1173,208,1174,197,1173,187,1173,176,1177,168,1184,164,1191,155,1201,152,1210,149,1220,146,1229,142,1239,140,1248,136,1258,133,1268,132,1279,133,1289,132,1299,130,1306,124,1312,115,1318,108,1327,102,1336,97,1345,92,1352,86,1356,73,1366,70,1377,70,1387,68,1396,66,1407,67,1417,67,1427,65,1436,64,1446,60,1456,57,1466,55,1475,53,1485,52,1496,54];
  const CORTE = [-996, 120, 2496, 1560], CORTE_M = [0, 150, 1500, 2500];
  const neve = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, f: Math.random() * 6.3 }));
  const IDA = 3.4, PAUSA = .5, VOLTA = 3.8, CICLO = 11, RASTRO = .3;
  let W = 0, H = 0, ant = 0, s = 0, eco = 0, rodando = false;
  const suave = u => u * u * (3 - 2 * u);
  function traco(pts, de, ate, cor, forca) { // luz que acende na ponta e se apaga no rastro
    const n = pts.length - 1;
    for (let i = Math.max(0, Math.floor(Math.min(de, ate) * n)); i < Math.min(n, Math.ceil(Math.max(de, ate) * n)); i++) {
      const k = Math.max(0, Math.min(1, (i / n - de) / (ate - de))) * pts[i][2]; if (k < .02) continue;
      for (const [w, a] of [[7, .1], [1.8, .95]]) { g.strokeStyle = `rgba(${cor},${k * k * a * forca})`; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[i]); g.lineTo(...pts[i + 1]); g.stroke(); }
    }
  }
  function quadro(t) {
    const q = calmo(), dt = Math.min(.05, Math.max(0, (t - ant) / 1000)); ant = t; if (!q) s += dt; g.clearRect(0, 0, W, H);
    if (!q) for (const o of neve) { o.x = (o.x + dt * .008 * o.z + 1) % 1; o.y = (o.y + dt * .014 * o.z) % 1; g.fillStyle = `rgba(250,246,238,${(.26 + .16 * Math.sin(s + o.f)) * o.z})`; g.beginPath(); g.arc((o.x + Math.sin(s * .3 + o.f) * .012) * W, o.y * H, 1.3 * o.z + .3, 0, 7); g.fill(); }
    const forca = Math.max(0, 1 - scrollY / (H * .45)), onde = forca > 0 && Cena.onde('torres'); if (!onde) { eco = 0; return; }
    const [cx, cy, cw, ch] = onde.pe ? CORTE_M : CORTE, pts = []; for (let i = 0; i < XY.length; i += 2) { const [x, y] = onde.ponto((XY[i] - cx) / cw, (XY[i + 1] - cy) / ch), u = pts.at(-1); if (!u || Math.hypot(x - u[0], y - u[1]) > 6) pts.push([x, y, Math.max(0, Math.min(1, (XY[i] - 60) / (onde.pe ? 60 : 320)))]); } g.lineCap = 'butt';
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
