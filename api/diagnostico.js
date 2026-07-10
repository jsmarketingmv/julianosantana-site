export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    nome,
    email,
    whatsapp,
    acao,
    reacao,
    atitude,
    verdade,
    resiliencia,
    empatia,
    confianca,
    fidelidade,
    pilar_fraco,
    nota_fraco,
  } = req.body;

  if (!email || !nome) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const BREVO_API_KEY = process.env.BREVO_API_KEY;
  if (!BREVO_API_KEY) {
    console.error('BREVO_API_KEY not set');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    // Create/upsert contact in Brevo
    const contactPayload = {
      email: email,
      attributes: {
        NOME: nome,
        WHATSAPP: whatsapp || '',
        ACAO: parseFloat(acao) || 0,
        REACAO: parseFloat(reacao) || 0,
        ATITUDE: parseFloat(atitude) || 0,
        VERDADE: parseFloat(verdade) || 0,
        RESILIENCIA: parseFloat(resiliencia) || 0,
        EMPATIA: parseFloat(empatia) || 0,
        CONFIANCA: parseFloat(confianca) || 0,
        FIDELIDADE: parseFloat(fidelidade) || 0,
        PILAR_FRACO: pilar_fraco || '',
        NOTA_FRACO: parseFloat(nota_fraco) || 0,
      },
      listIds: [
        parseInt(process.env.BREVO_LIST_ID_AUTODIAG) || 0,
      ],
    };

    const contactResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactPayload),
    });

    if (!contactResponse.ok && contactResponse.status !== 400) {
      console.error('Brevo contact error:', contactResponse.status, await contactResponse.text());
      return res.status(500).json({ error: 'Failed to create contact' });
    }

    // Send transactional email with laudo
    const firstName = nome.trim().split(/\s+/)[0] || 'Peregrino';
    const gap = parseFloat(acao) - parseFloat(reacao);
    let eyebrow, title, body;

    if (gap > 1.5) {
      eyebrow = 'Ação na frente da reação';
      title = `${firstName}, você provoca muito, mas colhe menos do que merece.`;
      body =
        'Você tem atitude, encara a verdade e não desiste fácil, isso é força de verdade. Só que o mercado ainda não te responde na mesma altura. Esse tipo de distância costuma estar do lado da reação: em como o seu cliente entende, confia e volta. A base já existe. O que falta é fazer as pessoas sentirem o valor do que você entrega.';
    } else if (gap < -1.5) {
      eyebrow = 'Reação na frente da ação';
      title = `${firstName}, o mercado te responde bem, mas você provoca de menos.`;
      body =
        'Você tem empatia, confiança e gente por perto, esse é um bom terreno. Mas hoje é a reação que sustenta o negócio, enquanto a ação ficou pra trás. Falta um pouco de atitude pra provocar mais movimento, verdade pra enxergar o cenário sem filtro e resiliência pra manter o ritmo. Você tem mais potencial do que está colocando pra fora.';
    } else {
      eyebrow = 'Ação e reação em equilíbrio';
      title = `${firstName}, você está equilibrado, e isso é raro. Agora o foco é o seu pilar mais fraco.`;
      body =
        'A sua ação e a sua reação caminham juntas, e poucas pessoas conseguem isso. Quando os dois lados estão nivelados, o crescimento vem de cuidar do pilar que hoje está mais frágil, porque é ele que segura o resto.';
    }

    const barsHtml = [
      { name: 'Atitude', side: 'Ação', val: atitude },
      { name: 'Verdade', side: 'Ação', val: verdade },
      { name: 'Resiliência', side: 'Ação', val: resiliencia },
      { name: 'Empatia', side: 'Reação', val: empatia },
      { name: 'Confiança', side: 'Reação', val: confianca },
      { name: 'Fidelidade', side: 'Reação', val: fidelidade },
    ]
      .map((p) => {
        const w = (parseFloat(p.val) * 10) || 0;
        const fillClass = p.side === 'Ação' ? 'a' : 'r';
        return `<div class="prow"><div class="pn">${p.name}</div><div class="track"><div class="fill ${fillClass}" style="width:${w}%"></div></div><div class="pv">${(Math.round(p.val * 10) / 10).toString().replace('.', ',')}</div></div>`;
      })
      .join('');

    const emailHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Seu laudo Ação & Reação</title>
  <style>
    body{font-family:'Montserrat',sans-serif;background:#d9d5cb;padding:30px 16px;color:#333}
    .inbox{max-width:600px;margin:0 auto}
    .meta{background:#fff;border-radius:10px 10px 0 0;padding:16px 20px;border:1px solid #cfc9bd;border-bottom:none;color:#2a2a2a}
    .meta .from{display:flex;align-items:center;gap:12px}
    .meta .avatar{width:40px;height:40px;border-radius:50%;background:#15301E;color:#CFA24C;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.95rem;flex:none}
    .meta .who{font-size:.86rem;line-height:1.35}
    .meta .who b{display:block;font-size:.95rem;color:#111}
    .meta .who span{color:#6b6b6b}
    .meta .subj{margin-top:12px;font-weight:700;font-size:1.02rem;color:#111}
    .email{background:#15301E;border:1px solid #2C5638;border-top:none;border-radius:0 0 10px 10px;overflow:hidden;color:#F4EFE3}
    .pad{padding:34px 40px}
    .brandbar{padding:22px 40px;border-bottom:1px solid #2C5638;text-align:center}
    .wordmark{font-weight:800;text-transform:uppercase;letter-spacing:.04em;font-size:1.15rem;color:#F4EFE3}
    .wordmark .amp{color:#CFA24C}
    .wordmark small{display:block;font-weight:700;font-size:.6rem;letter-spacing:.34em;color:#8CA091;margin-top:6px}
    .kick{font-weight:700;font-size:.72rem;letter-spacing:.26em;text-transform:uppercase;color:#CFA24C}
    h1{font-weight:800;font-size:1.8rem;line-height:1.1;margin:14px 0 0}
    h1 .g{color:#CFA24C}
    .intro{color:#F4EFE3;opacity:.85;font-size:.98rem;margin-top:14px;max-width:52ch}
    .split{display:flex;border:1px solid #2C5638;border-radius:8px;overflow:hidden;margin:26px 0 22px;background:#1F4429}
    .col{flex:1;padding:24px 16px;text-align:center}
    .col .l{font-weight:700;letter-spacing:.18em;text-transform:uppercase;font-size:.68rem;margin-bottom:8px}
    .col.a .l{color:#CFA24C}
    .col.r .l{color:#C77A6F}
    .col .n{font-weight:800;font-size:2.7rem;line-height:1}
    .col.a .n{color:#CFA24C}
    .col.r .n{color:#C77A6F}
    .col .n small{font-size:.9rem;opacity:.5}
    .col .b{margin-top:8px;font-weight:700;font-size:.64rem;letter-spacing:.14em;text-transform:uppercase;color:#F4EFE3}
    .reading{background:#F2EEE4;color:#15301E;border-radius:8px;padding:22px 24px;margin-bottom:24px}
    .reading .e{font-weight:700;letter-spacing:.16em;text-transform:uppercase;font-size:.66rem;color:#A65248;margin-bottom:10px}
    .reading h2{font-weight:800;font-size:1.15rem;line-height:1.2;margin-bottom:10px}
    .reading p{font-size:.92rem;color:#3d4a40;line-height:1.6}
    .reading .weak{margin-top:14px;padding-top:14px;border-top:1px solid rgba(21,48,30,.14);font-size:.88rem;color:#3d4a40}
    .reading .weak b{color:#A65248}
    .pilares{margin-bottom:26px}
    .pilares .h{font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.66rem;color:#8CA091;margin-bottom:14px}
    .prow{display:flex;align-items:center;gap:12px;margin-bottom:12px}
    .prow .pn{width:96px;font-size:.84rem;font-weight:600;color:#F4EFE3;flex:none}
    .prow .track{flex:1;height:8px;background:#1F4429;border:1px solid #2C5638;border-radius:99px;overflow:hidden}
    .prow .fill{height:100%;border-radius:99px}
    .prow .fill.a{background:linear-gradient(90deg,#CFA24C,#E4C583)}
    .prow .fill.r{background:linear-gradient(90deg,#A65248,#C77A6F)}
    .prow .pv{width:34px;text-align:right;font-weight:700;font-size:.9rem;flex:none}
    .sign{padding:26px 40px 30px;border-top:1px solid #2C5638;text-align:center}
    .sign .buen{font-style:italic;color:#CFA24C;font-size:1.3rem}
    .sign .name{font-weight:700;font-size:.92rem;margin-top:14px;color:#F4EFE3}
    .sign .role{font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:#8CA091;margin-top:4px}
    .foot{padding:16px 40px 26px;text-align:center;color:#5E6E60;font-size:.68rem;line-height:1.6}
  </style>
</head>
<body>
  <div class="inbox">
    <div class="meta">
      <div class="from">
        <div class="avatar">JS</div>
        <div class="who"><b>Juliano Sant'Ana</b><span>contato@julianosantana.com.br</span></div>
      </div>
      <div class="subj">Seu laudo Ação &amp; Reação, ${nome}</div>
    </div>
    <div class="email">
      <div class="brandbar">
        <div class="wordmark">Ação <span class="amp">&amp;</span> Reação<small>por Juliano Sant'Ana</small></div>
      </div>
      <div class="pad">
        <div class="kick">&gt;&gt; Seu retrato de hoje</div>
        <h1>${firstName}, aqui está a <span class="g">verdade do seu terreno</span>.</h1>
        <p class="intro">Você olhou pra dentro. Esse é o retrato do equilíbrio entre a ação que você provoca e a reação que o mercado te devolve, medido nos 6 pilares.</p>
        <div class="split">
          <div class="col a"><div class="l">Ação</div><div class="n">${(Math.round(acao * 10) / 10).toString().replace('.', ',')}<small>/10</small></div><div class="b">${acao >= 8 ? 'Força de rota' : acao >= 6 ? 'Caminho firme' : acao >= 4 ? 'Em construção' : 'Ponto cego'}</div></div>
          <div style="width:1px;background:#2C5638;position:relative"><span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#1F4429;color:#CFA24C;padding:4px 0;font-size:1.1rem">&amp;</span></div>
          <div class="col r"><div class="l">Reação</div><div class="n">${(Math.round(reacao * 10) / 10).toString().replace('.', ',')}<small>/10</small></div><div class="b">${reacao >= 8 ? 'Força de rota' : reacao >= 6 ? 'Caminho firme' : reacao >= 4 ? 'Em construção' : 'Ponto cego'}</div></div>
        </div>
        <div class="reading">
          <div class="e">${eyebrow}</div>
          <h2>${title}</h2>
          <p>${body}</p>
          <div class="weak">Pilar mais frágil hoje: <b>${pilar_fraco}</b> (${(Math.round(nota_fraco * 10) / 10).toString().replace('.', ',')}/${nota_fraco >= 8 ? 'Força de rota' : nota_fraco >= 6 ? 'Caminho firme' : nota_fraco >= 4 ? 'Em construção' : 'Ponto cego'}). É por aqui que a caminhada começa.</div>
        </div>
        <div class="pilares">
          <div class="h">Nota por pilar</div>
          ${barsHtml}
        </div>
      </div>
      <div class="sign">
        <div class="buen">Buen Camino.</div>
        <div class="name">Juliano Sant'Ana</div>
        <div class="role">Ação &amp; Reação</div>
      </div>
      <div class="foot">
        Você recebeu este e-mail porque fez o Autodiagnóstico Ação &amp; Reação.<br>
        Ação &amp; Reação por Juliano Sant'Ana · julianosantana.com.br
      </div>
    </div>
  </div>
</body>
</html>`;

    const emailPayload = {
      to: [{ email: email, name: nome }],
      sender: {
        email: 'contato@julianosantana.com.br',
        name: 'Juliano Sant\'Ana',
      },
      subject: `Seu laudo Ação & Reação, ${firstName}`,
      htmlContent: emailHtml,
    };

    const emailResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload),
    });

    if (!emailResponse.ok) {
      console.error('Brevo email error:', emailResponse.status, await emailResponse.text());
      // Don't fail if email fails, contact was already created
    }

    return res.status(200).json({
      success: true,
      message: 'Laudo enviado com sucesso',
    });
  } catch (error) {
    console.error('Error in diagnostico API:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
