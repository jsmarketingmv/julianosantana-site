// A página como uma caminhada de um dia: a rolagem muda a montanha e a luz.
{
  const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)], html = document.documentElement;
  const mq = matchMedia('(prefers-reduced-motion: reduce)'), calmo = () => mq.matches || html.hasAttribute('data-calma');
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  // ---------- a filosofia: três ações erguem uma montanha só, e só o conjunto gera as três reações ----------
  const ACOES = [['Verdade', 'Olhar a realidade como ela é, mesmo quando dói.'], ['Atitude', 'Ação imperfeita vale mais que inércia elegante.'], ['Resiliência', 'Caminho longo se faz com passos constantes.']];
  const REACOES = [['Empatia', 'Quem se sente entendido se aproxima.'], ['Confiança', 'Não se promete. Se constrói, entrega por entrega.'], ['Fidelidade', 'Quem é bem cuidado volta, e traz alguém junto.']];
  // O que volta em cada combinação, na ordem Verdade, Atitude, Resiliência.
  // A primeira resposta de cada lista é a escolha do Juliano e aparece primeiro; as outras se revezam, em ordem sorteada.
  const VOLTA = {
    111: [['As três reações juntas', 'É o conjunto da ação que gera o conjunto da reação.']],
    100: [['Uma intenção', 'Ver a realidade é só o começo.'], ['Uma aproximação', 'A pessoa se sente compreendida, mas nada acontece depois.'], ['Uma boa conversa', 'Teve verdade, faltou o passo seguinte.']],
    110: [['Encanto', 'Conquista hoje, mas não sustenta amanhã.'], ['Precipitação', 'A empatia nasce, mas a ansiedade e o impulso atropelam a confiança.'], ['Um bom começo', 'Aproxima rápido e, sem constância, esfria rápido.']],
    101: [['Espera', 'Existe empatia, mas quem só espera não entrega. E sem entrega não há confiança.'], ['Companhia', 'Compreende e fica por perto, mas nada muda.'], ['Promessa', 'A intenção é boa, e o passo não vem.']],
    '010': [['Uma percepção', 'Chama a atenção, mas ainda não cria vínculo.'], ['Barulho', 'Todo mundo vê, ninguém se aproxima.'], ['Impulso', 'Muito movimento, pouca direção.']],
    '001': [['Resistência', 'Fica de pé, mas não sai do lugar.'], ['Cansaço', 'Aguentar por aguentar só desgasta.'], ['Rotina', 'Repete todo dia, sem saber por quê.']],
    '011': [['Pressão', 'Muita entrega, pouca escuta.'], ['Insistência', 'Força e constância, sem ouvir o outro lado.'], ['Teimosia', 'Segue firme, talvez na direção errada.']],
    '000': [['Distância', 'Quem não planta não encontra nada na volta.'], ['Silêncio', 'Sem ação, não há o que voltar.'], ['Acaso', 'Sem escolher o que plantar, resta esperar a sorte.']],
  };
  const vistas = {}; Object.values(VOLTA).forEach(l => { if (l.length > 2 && Math.random() < .5) [l[1], l[2]] = [l[2], l[1]]; });
  // a Empatia nasce com a Verdade; Confiança e Fidelidade, só com as três ações juntas
  const acende = ([v, a, r]) => [v, v && a && r, v && a && r];
  const conj = $('#conjunto'), CUME = [[118, 150], [300, 196], [486, 166]], NL = 11; let ligadas = [1, 1, 1], alt3 = [0, 0, 0], quadroSerra = 0, vez = 0, prazos = [];
  conj.innerHTML = `<ul class="acoes3">${ACOES.map(([n, f], i) => `<li><button aria-pressed="true" data-i="${i}"><b>${n}</b><span>${f}</span></button></li>`).join('')}</ul>
    <div class="monte"><svg viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true"><g>${Array.from({ length: NL }, (_, k) => `<path style="opacity:${k ? .42 * (1 - k / NL) : .9}"/>`).join('')}</g><path class="vai" pathLength="100"/><path class="volta" pathLength="100"/></svg><em>gera</em></div>
    <ul class="reacoes3">${REACOES.map(([n, f]) => `<li><b>${n}</b><span>${f}</span></li>`).join('')}</ul>
    <p class="retorno" aria-live="polite"><b></b><span></span></p>`;
  const linhas3 = $$('.monte g path', conj), vai = $('.vai', conj), volta = $('.volta', conj), retorno = $('.retorno', conj);
  const relevo = x => { let h = 0; CUME.forEach(([c, a], i) => { h = Math.max(h, (16 + (a - 16) * alt3[i]) * Math.max(0, 1 - Math.abs(x - c) / (118 + i * 9))); }); return h + (5 * Math.sin(x * .11) + 4 * Math.sin(x * .23 + 1) + 2.6 * Math.sin(x * .61)) * Math.min(1, x / 40, (600 - x) / 40); };
  const desenha = () => linhas3.forEach((l, k) => { let d = ''; for (let x = 0; x <= 600; x += 5) d += `${d ? 'L' : 'M'}${x} ${(212 - relevo(x) * (1 - k * .07) + k * 2.4).toFixed(1)}`; l.setAttribute('d', d); if (!k) { vai.setAttribute('d', d); volta.setAttribute('d', d); } });
  const ergue = alvo => { cancelAnimationFrame(quadroSerra); const de = [...alt3], t0 = performance.now(); if (calmo()) { alt3 = [...alvo]; return desenha(); } const passo = t => { const u = Math.min(1, Math.max(0, (t - t0) / 700)), s = 1 - (1 - u) ** 3; alt3 = de.map((v, i) => v + (alvo[i] - v) * s); desenha(); if (u < 1) quadroSerra = requestAnimationFrame(passo); }; quadroSerra = requestAnimationFrame(passo); };
  const mostra = quais => $$('.reacoes3 li', conj).forEach((l, i) => l.classList.toggle('acesa', !!quais[i]));
  const responde = () => { const k = ligadas.join(''), n = vistas[k] = (vistas[k] ?? -1) + 1, [b, s] = VOLTA[k][n % VOLTA[k].length]; $('b', retorno).textContent = b; $('span', retorno).textContent = s; conj.toggleAttribute('data-inteiro', k === '111'); mostra(acende(ligadas)); retorno.classList.remove('espera'); };
  const ecoa = () => {
    prazos.forEach(clearTimeout); prazos = []; const eu = ++vez; [vai, volta].forEach(p => p.getAnimations().forEach(a => a.cancel())); if (calmo()) return responde();
    conj.removeAttribute('data-inteiro'); mostra([]); retorno.classList.add('espera'); const inteiro = ligadas.every(Boolean), o = { duration: 1000, easing: 'cubic-bezier(.45,.05,.4,1)' }, depois = (f, ms) => prazos.push(setTimeout(() => { if (eu === vez) f(); }, ms));
    if (!ligadas.some(Boolean)) return depois(responde, 500);
    depois(() => vai.animate([{ strokeDashoffset: 22, opacity: 1 }, { strokeDashoffset: -100, opacity: 1 }], o), 450);
    volta.style.stroke = ligadas[0] ? '' : 'rgba(251,245,234,.5)'; depois(() => volta.animate(inteiro ? [{ strokeDashoffset: -100, opacity: 1 }, { strokeDashoffset: 22, opacity: 1 }] : [{ strokeDashoffset: -100, opacity: .9 }, { strokeDashoffset: -50, opacity: 0 }], { ...o, duration: 1300 }), 1450); depois(responde, 1750);
  };
  conj.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; ligadas[i] ^= 1; b.setAttribute('aria-pressed', !!ligadas[i]); ergue(ligadas); ecoa(); });
  // na chegada, um pico de cada vez, e então a resposta
  desenha(); responde(); if (calmo()) ergue([1, 1, 1]);
  const viuMonte = new IntersectionObserver(es => { if (!es.some(e => e.isIntersecting)) return; viuMonte.disconnect(); if (calmo() || vez) return ergue(ligadas); const eu = vez; conj.removeAttribute('data-inteiro'); mostra([]); retorno.classList.add('espera'); [[1, 0, 0], [1, 1, 0], [1, 1, 1]].forEach((a, i) => setTimeout(() => { if (vez === eu) ergue(a); }, 250 + i * 520)); setTimeout(() => { if (vez === eu) ecoa(); }, 1900); }, { threshold: .55 }); viuMonte.observe($('.monte', conj));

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
    if ($('#leitura').textContent !== t) $('#leitura').textContent = mexeu ? t : 'Que montanha é a sua hoje? Arraste as barrinhas e descubra.';
    if (mexeu && !escreveu && m !== M && b.length < 3) recado.value = `Brinquei com os seis pilares e ${junta(b)} ${b.length > 1 ? 'parecem pedir' : 'parece pedir'} mais cuidado hoje.`;
  };
  $('#pilares').addEventListener('input', e => { if (!mexeu) { $('#convida').textContent = 'Este foi só o primeiro olhar. O diagnóstico completo mostra a nota de cada pilar e por onde começar.'; $('#completo').textContent = 'Descobrir o meu diagnóstico completo'; } mexeu = true; P[+e.target.dataset.p] = +e.target.value; serra(); });
  recado.addEventListener('input', () => { escreveu = true; });

  // ---------- o que nasceu, e os textos ----------
  const SOL = [['Viver é inegociável', 'Para sair do automático e dar o próximo passo.', 'Piloto por convite', 'https://viverinegociavel.com', 'Conhecer o Viver'], ['Combinado', 'Para pais e filhos: regras claras, autonomia e conversa.', 'Em teste com famílias', 'https://www.tacombinado.app', 'Conhecer o Combinado'], ['Morada', 'Para quem recomeça na Europa e quer a vida financeira clara.', 'Em desenvolvimento'], ['Norte das Marcas', 'Para pequenos negócios que precisam de direção.', 'Em revisão', 'https://nortedasmarcas.com', 'Conhecer o Norte'], ['Trako', 'Para percorrer os caminhos de Portugal e Espanha.', 'Em desenvolvimento']];
  $('#solucoes').innerHTML = SOL.map(([n, p, s, u, r]) => `<li><b>${n}<img src="/assets/home/projetos/${n.split(' ')[0].toLowerCase()}.svg" alt="" width="28" height="28"></b><span>${p}</span><small>${s}</small>${u ? `<a class="bt2" href="${u}">${r}</a>` : `<a class="bt2" href="#contato" data-quer="${n}" aria-label="Quero saber mais sobre o projeto ${n}">Quero saber mais</a>`}</li>`).join('');
  // sem página ainda: o botão leva para a conversa, com o assunto já escolhido
  let pedido = '';
  $('#solucoes').addEventListener('click', e => { const b = e.target.closest('[data-quer]'); if (!b) return; $('#assunto').value = 'Uma das soluções do ecossistema'; if (!escreveu || recado.value === pedido) { recado.value = pedido = `Quero saber mais sobre o projeto ${b.dataset.quer}.`; escreveu = true; } });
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
  const cenaDe = el => ({ foto: el.dataset.foto, aberta: el.classList.contains('aberta'), azul: 'azul' in el.dataset, lado: num(el.dataset.lado, -1), neb: num(el.dataset.neb, 1), ex: num(el.dataset.ex, 1), sol: (el.dataset.sol ?? '.6,.1').split(',').map(Number) });
  const olha = () => {
    marcado = 0; const H = innerHeight, m = H / 2, R = cenas.map(c => c.getBoundingClientRect()), centro = R.map(r => r.top + r.height / 2);
    let i = 0; R.forEach((r, k) => { if (r.top <= m) i = k; }); const r = R[i], c = cenaDe(cenas[i]); let v = +cenas[0].dataset.luz;
    cenas.forEach((s, k) => { const a = +s.dataset.luz; if (centro[k] <= m) { const b = cenas[k + 1]; v = b ? a + (+b.dataset.luz - a) * Math.min(1, (m - centro[k]) / (centro[k + 1] - centro[k])) : a; } });
    if (c.foto !== ultima) { ultima = c.foto; Cena.foto(c.foto, c); const s = cenas[i + 1]; if (s) Cena.adianta(s.dataset.foto); }
    Cena.luz(v); Cena.entra('inteira' in cenas[i].dataset ? 0 : Math.max(0, Math.min(1, (m - r.top) / r.height)));
    const bot = $$('main .bt').some(b => { const q = b.getBoundingClientRect(); return q.width && q.bottom > 0 && q.top < H; }), fim = $('#convite').getBoundingClientRect().top < H * .75;
    $('#siga').classList.toggle('on', $('#quem').getBoundingClientRect().bottom < H * .35 && !fim && !bot && !cenas[i].hasAttribute('data-quieto'));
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
