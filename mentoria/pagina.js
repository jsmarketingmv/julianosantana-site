(() => {
  const $ = s => document.getElementById(s); let d = null, volta = false;
  try { d = JSON.parse(localStorage.getItem('ar-diagnostico') || 'null'); volta = !!sessionStorage.getItem('ar-laudo'); } catch {}
  // quem fez o diagnóstico chega com nome, e-mail e retrato
  if (d) {
    if (d.nome) $('nome').value = d.nome; if (d.email) $('email').value = d.email;
    if (d.resumo) { $('junto').hidden = false; $('sem-retrato').hidden = true; $('diag').value = d.resumo; $('diag').disabled = false; }
    if (d.acao && d.reacao && d.fraco) {
      $('retrato').hidden = false; $('r-acao').textContent = d.acao; $('r-reacao').textContent = d.reacao; $('rever').hidden = !volta;
      const n = (d.nome || '').trim().split(/\s+/)[0]; $('retrato-titulo').textContent = `${n ? n + ', a' : 'A'} sua rota pode começar por ${d.fraco}.`;
      $('rota').textContent = `Uma rota feita para o seu momento, começando por ${d.fraco}, o pilar que mais pede cuidado hoje.`;
    }
  }
  $('leva').onchange = e => { $('diag').disabled = !e.target.checked; };
  $('form').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, n = $('nome'), m = $('email'), b = f.querySelector('.bt');
    const falta = !n.value.trim() ? [n, 'Como posso te chamar?'] : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim()) ? [m, 'Confira o seu e-mail, por favor.'] : null;
    $('erro').textContent = falta?.[1] ?? ''; for (const c of [n, m]) c.setAttribute('aria-invalid', falta?.[0] === c); if (falta) return falta[0].focus();
    b.disabled = true; b.textContent = 'Enviando...';
    fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) }).then(r => {
      if (!r.ok) throw 0; f.hidden = true; const o = $('feito'), h = document.createElement('h3'), p = document.createElement('p');
      h.textContent = `${n.value.trim().split(/\s+/)[0]}, obrigado pela confiança.`; p.textContent = 'A sua mensagem chegou. Já já eu te respondo.'; o.replaceChildren(h, p); o.hidden = false; o.focus({ preventScroll: true });
    }).catch(() => { $('erro').textContent = 'Não consegui enviar agora. Me escreve direto em marketing@julianosantana.com.br.'; }).finally(() => { b.disabled = false; b.textContent = 'Quero conversar'; });
  });
})();
