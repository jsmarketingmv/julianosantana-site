// A página como uma caminhada de um dia: a rolagem muda a montanha e a luz.
{
  const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)], html = document.documentElement;
  const mq = matchMedia('(prefers-reduced-motion: reduce)'), calmo = () => mq.matches || html.hasAttribute('data-calma');
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  // ---------- a filosofia: a ação corre pela crista e volta como reação ----------
  const PARES = [
    ['Verdade', 'Olhar a realidade como ela é, mesmo quando dói.', 'Empatia', 'Quem se sente entendido se aproxima.', 'M0 78 L38 66 60 70 98 38 118 47 152 12 176 34 196 26 232 58 262 48 300 70 340 62 400 80'],
    ['Atitude', 'Ação imperfeita vale mais que inércia elegante.', 'Confiança', 'Não se promete. Se constrói, entrega por entrega.', 'M0 80 L52 60 84 66 126 44 150 52 206 8 230 30 254 24 292 60 322 52 360 74 400 78'],
    ['Resiliência', 'Caminho longo se faz com passos constantes.', 'Fidelidade', 'Quem é bem cuidado volta, e traz alguém junto.', 'M0 76 L30 70 72 48 96 56 134 30 158 40 190 28 222 44 262 14 290 38 318 32 352 64 400 80'],
  ];
  $('#pares').innerHTML = PARES.map(([a, b, c, d, p]) => `<button class="par"><span class="acao"><b>${a}</b><span>${b}</span></span><span class="crista"><em>gera</em><svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><path d="${p}"/><path class="vai" pathLength="100" d="${p}"/><path class="volta" pathLength="100" d="${p}"/></svg></span><span class="reacao"><b>${c}</b><span>${d}</span></span></button>`).join('');
  const eco = b => {
    if (calmo()) return; b.getAnimations({ subtree: true }).forEach(a => a instanceof CSSTransition || a.cancel());
    const o = { duration: 1100, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'backwards' };
    $('.vai', b).animate([{ strokeDashoffset: 22, opacity: 1 }, { strokeDashoffset: -100, opacity: 1 }], o);
    $('.reacao', b).animate([{ opacity: 1 }, { opacity: .3, offset: .12 }, { opacity: .3, offset: .8 }, { opacity: 1 }], { duration: 1500 });
    $('.volta', b).animate([{ strokeDashoffset: -100, opacity: 1 }, { strokeDashoffset: 22, opacity: 1 }], { ...o, duration: 1500, delay: 1200 });
  };
  $('#pares').addEventListener('click', e => { const b = e.target.closest('.par'); if (b) eco(b); });
  const viuPares = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { viuPares.unobserve(e.target); setTimeout(eco, 350, e.target); } }), { threshold: .8 }); $$('.par').forEach(b => viuPares.observe(b));

  // ---------- a amostra do diagnóstico: seis pilares desenham uma serra ----------
  const PIL = [['Verdade', 'Olho para as coisas como elas são'], ['Atitude', 'Começo, mesmo sem tudo pronto'], ['Resiliência', 'Sigo quando a trilha aperta'], ['Empatia', 'As pessoas se abrem comigo'], ['Confiança', 'Quem está perto conta comigo'], ['Fidelidade', 'Quem caminha comigo volta']];
  let P = [6, 7, 5, 6, 5, 6], mexeu = false, escreveu = false;
  $('#pilares').innerHTML = PIL.map(([n, f], i) => `<label class="pilar${i > 2 ? ' re' : ''}" for="p${i}"><b>${n}</b><span>${f}</span><input type="range" id="p${i}" data-p="${i}" min="0" max="10" value="${P[i]}"></label>`).join('');
  const g = $('#serra g'), CAM = 13; g.innerHTML = Array.from({ length: CAM }, (_, k) => `<path style="opacity:${k ? .5 * (1 - k / CAM) : 1}"/>`).join(''); const linhas = $$('path', g);
  const alt = x => { let h = 0; P.forEach((v, i) => { const c = 60 + i * 96, d = Math.abs(x - c) / (62 + (i * 37 % 26)); h = Math.max(h, (14 + v * 16.5) * Math.max(0, 1 - d)); }); return h + 5 * Math.sin(x * .11) + 4 * Math.sin(x * .23 + 1) + 2.4 * Math.sin(x * .61); };
  const junta = l => l.length < 2 ? l[0] : l.slice(0, -1).join(', ') + ' e ' + l.at(-1);
  const recado = $('#recado');
  const serra = () => {
    linhas.forEach((l, k) => { let d = ''; for (let x = 0; x <= 600; x += 6) d += `${d ? 'L' : 'M'}${x} ${(200 - alt(x + k * 2.2) * (1 - k * .055) + k * 2.3).toFixed(1)}`; l.setAttribute('d', d); });
    P.forEach((v, i) => $('#p' + i).style.setProperty('--v', v * 10 + '%'));
    const m = Math.min(...P), M = Math.max(...P), b = PIL.filter((_, i) => P[i] === m).map(p => p[0]), a = PIL.filter((_, i) => P[i] === M).map(p => p[0]);
    const t = m === M ? 'Uma serra toda na mesma altura. Se tivesse que escolher uma para cuidar primeiro, qual seria?' : b.length > 2 ? `Você já pisa firme em ${junta(a)}. Dá para começar por aí.` : `${junta(b)} ${b.length > 1 ? 'parecem pedir' : 'parece pedir'} um pouco mais de cuidado hoje.`;
    if ($('#leitura').textContent !== t) $('#leitura').textContent = mexeu ? t : 'Que montanha é a sua?';
    if (mexeu && !escreveu && m !== M && b.length < 3) recado.value = `Brinquei com os seis pilares e ${junta(b)} ${b.length > 1 ? 'parecem pedir' : 'parece pedir'} mais cuidado hoje.`;
  };
  $('#pilares').addEventListener('input', e => { mexeu = true; P[+e.target.dataset.p] = +e.target.value; serra(); });
  recado.addEventListener('input', () => { escreveu = true; });

  // ---------- o que nasceu, e os textos ----------
  const SOL = [['VIVER é inegociável', 'Para sair do automático e dar o próximo passo.', 'Piloto por convite', 'https://viverinegociavel.com'], ['Combinado', 'Para pais e filhos: regras claras, autonomia e conversa.', 'Em teste com famílias'], ['Morada', 'Para quem recomeça na Europa e quer a vida financeira clara.', 'Em desenvolvimento'], ['Norte das Marcas', 'Para pequenos negócios que precisam de direção.', 'Em revisão', 'https://nortedasmarcas.com'], ['TRAKO', 'Para percorrer os caminhos de Portugal e Espanha.', 'Em desenvolvimento']];
  $('#solucoes').innerHTML = SOL.map(([n, p, s, u]) => { const c = `<b>${n}</b><span>${p}</span><small>${s}</small>`; return `<li>${u ? `<a href="${u}">${c}</a>` : `<div>${c}</div>`}</li>`; }).join('');
  const TXT = [['Roteirizar é um ato de coragem', 'Junho de 2025', '2025-06-01-roteirizar-e-um-ato-de-coragem'], ['Os 5 olhares estratégicos para criar experiências que vendem', 'Maio de 2025', '2025-05-01-os-5-olhares-estrategicos'], ['O turismo mudou. Minha bússola também!', 'Abril de 2025', '2025-04-01-o-turismo-mudou'], ['Como você lida com metas?', 'Março de 2025', '2025-03-01-como-voce-lida-com-metas']];
  $('#textos').innerHTML = TXT.map(([t, d, s]) => `<li><a href="/blog/post.html?slug=${s}"><small>${d}</small><b>${t}</b></a></li>`).join('');

  // ---------- a conversa ----------
  const campos = ['nome', 'email', 'assunto', 'recado']; let feito = false;
  $('#form').addEventListener('submit', e => {
    e.preventDefault(); const n = $('#nome'), m = $('#email'), falta = !n.value.trim() ? [n, 'Como posso te chamar?'] : !/^\S+@\S+\.\S+$/.test(m.value.trim()) ? [m, 'Confira o seu e-mail, por favor.'] : null;
    $('#erro').textContent = falta?.[1] ?? ''; for (const c of [n, m]) c.toggleAttribute('aria-invalid', falta?.[0] === c); if (falta) return falta[0].focus();
    const f = $('#form'), b = $('.bt', f); b.disabled = true; b.textContent = 'Enviando...';
    fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) }).then(r => { if (!r.ok) throw 0; feito = true; pronto(true); })
      .catch(() => { $('#erro').textContent = 'Não consegui enviar agora. Me escreve direto em marketing@julianosantana.com.br.'; })
      .finally(() => { b.disabled = false; b.textContent = 'Enviar mensagem'; });
  });
  const pronto = foco => {
    $('#form').hidden = feito; const f = $('#feito'); f.hidden = !feito; if (!feito) return;
    f.innerHTML = `<h3>${esc($('#nome').value.trim().split(' ')[0])}, obrigado pela confiança.</h3><p>A sua mensagem chegou. Já já eu te respondo.</p>`;
    if (foco) f.focus({ preventScroll: true });
  };

  // ---------- a rolagem é a caminhada ----------
  const cenas = $$('[data-foto]'), num = (d, p) => d === undefined ? p : +d; let ultima = '', marcado = 0;
  const cenaDe = el => ({ foto: el.dataset.foto, aberta: el.classList.contains('aberta'), lado: num(el.dataset.lado, -1), neb: num(el.dataset.neb, 1), ex: num(el.dataset.ex, 1), sol: (el.dataset.sol ?? '.6,.1').split(',').map(Number) });
  const olha = () => {
    marcado = 0; const H = innerHeight, m = H / 2, R = cenas.map(c => c.getBoundingClientRect()), centro = R.map(r => r.top + r.height / 2);
    let i = 0; R.forEach((r, k) => { if (r.top <= m) i = k; }); const r = R[i], c = cenaDe(cenas[i]); let v = +cenas[0].dataset.luz;
    cenas.forEach((s, k) => { const a = +s.dataset.luz; if (centro[k] <= m) { const b = cenas[k + 1]; v = b ? a + (+b.dataset.luz - a) * Math.min(1, (m - centro[k]) / (centro[k + 1] - centro[k])) : a; } });
    if (c.foto !== ultima) { ultima = c.foto; Cena.foto(c.foto, c); const s = cenas[i + 1]; if (s) Cena.adianta(s.dataset.foto); }
    Cena.luz(v); Cena.entra(Math.max(0, Math.min(1, (m - r.top) / r.height)));
    const bot = $$('main .bt').some(b => { const q = b.getBoundingClientRect(); return q.width && q.bottom > 0 && q.top < H; }), fim = $('#convite').getBoundingClientRect().top < H * .75;
    $('#siga').classList.toggle('on', scrollY > H * .7 && !fim && !bot && !cenas[i].hasAttribute('data-quieto'));
  };
  const pede = () => { if (!marcado) marcado = requestAnimationFrame(olha); };
  addEventListener('scroll', pede, { passive: true }); addEventListener('resize', () => { ultima = ''; pede(); });
  $('#calma').onclick = e => { const on = html.toggleAttribute('data-calma'); e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.textContent = on ? 'Ligar os movimentos' : 'Parar os movimentos'; Cena.liga(); Marca.liga(); };

  // ---------- quem vem do diagnóstico chega com o formulário preenchido ----------
  try {
    if (new URLSearchParams(location.search).get('assunto') === 'mentoria') {
      $('#assunto').value = 'Mentoria individual'; const d = JSON.parse(localStorage.getItem('ar-diagnostico') || 'null');
      if (d) { if (d.nome) $('#nome').value = d.nome; if (d.email) $('#email').value = d.email; if (d.resumo) { recado.value = d.resumo; escreveu = true; } }
    }
  } catch {}

  // ---------- começo, com os endereços antigos da página ainda valendo ----------
  serra(); pronto(); Marca.comeca(); olha();
  const ANTIGOS = { sobre: 'quem', ecossistema: 'nasceu', cryia: 'nasceu', comece: 'convite' };
  const chega = () => { const id = location.hash.slice(1), el = id && document.getElementById(ANTIGOS[id] ?? id); if (el) el.scrollIntoView({ behavior: 'instant' }); };
  if (location.hash) { let andou = false; addEventListener('wheel', () => { andou = true; }, { once: true, passive: true }); addEventListener('touchstart', () => { andou = true; }, { once: true, passive: true }); chega(); addEventListener('load', () => document.fonts.ready.then(() => { if (!andou) chega(); })); }
}
