// Diagnóstico Ação & Reação: grava o contato no Brevo e envia o resultado por e-mail.
// Os textos do e-mail acompanham os da página /diagnostico/fast/ (ar.js). Mudou lá, muda aqui.

const SITE = 'https://www.julianosantana.com.br';
const MENTORIA = `${SITE}/?assunto=mentoria#contato`;
const VIVER = 'https://viverinegociavel.com';

const PILARES = [
  { campo: 'atitude', nome: 'Atitude', lado: 'acao' },
  { campo: 'verdade', nome: 'Verdade', lado: 'acao' },
  { campo: 'resiliencia', nome: 'Resiliência', lado: 'acao' },
  { campo: 'empatia', nome: 'Empatia', lado: 'reacao' },
  { campo: 'confianca', nome: 'Confiança', lado: 'reacao' },
  { campo: 'fidelidade', nome: 'Fidelidade', lado: 'reacao' },
];

const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? Math.min(10, Math.max(0, n)) : 0;
};
const um = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',');
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function faixa(s) {
  if (s >= 8) return { k: 'forca', label: 'Força de rota' };
  if (s >= 6) return { k: 'firme', label: 'Caminho firme' };
  if (s >= 4) return { k: 'constru', label: 'Em construção' };
  return { k: 'cego', label: 'Pede cuidado' };
}

// Monta o e-mail. Exportado à parte para dar para testar sem enviar nada.
export function montarEmail(d) {
  const nome = String(d.nome || '').trim();
  const primeiro = nome.split(/\s+/)[0] || '';
  const pre = primeiro ? `${primeiro}, ` : '';
  const acao = num(d.acao);
  const reacao = num(d.reacao);
  const ia = d.indice_ia === undefined || d.indice_ia === null || d.indice_ia === '' ? null : num(d.indice_ia);
  const notas = PILARES.map((p) => ({ ...p, nota: num(d[p.campo]) }));

  // pilar que mais pede cuidado: o que veio da página, ou o menor
  let fraco = notas.reduce((a, b) => (b.nota < a.nota ? b : a), notas[0]);
  const informado = notas.find((p) => p.nome === d.pilar_fraco);
  if (informado) fraco = informado;

  const gap = acao - reacao;
  let rotulo, titulo, texto;
  if (gap > 1.5) {
    rotulo = 'A sua ação está na frente';
    titulo = `${pre}você planta muito, e merece colher mais.`;
    texto = 'Você tem atitude, olha a realidade de frente e não desiste fácil. Isso é força de verdade. Só que o mundo ainda não te responde na mesma altura. Quando acontece essa distância, o cuidado costuma estar do lado da reação: em como as pessoas entendem, confiam e voltam. A base já existe. Agora é ajudar as pessoas a sentirem o valor do que você entrega.';
  } else if (gap < -1.5) {
    rotulo = 'A sua reação está na frente';
    titulo = `${pre}as pessoas te respondem bem, e você pode provocar ainda mais.`;
    texto = 'Você tem empatia, confiança e gente por perto. Esse é um terreno bonito. Hoje é a reação que sustenta o seu caminho, enquanto a ação ficou um pouco para trás. Um pouco mais de atitude para provocar movimento, de verdade para enxergar o cenário sem filtro e de resiliência para manter o ritmo, e você coloca para fora todo o potencial que já tem.';
  } else {
    rotulo = 'Ação e reação em equilíbrio';
    titulo = `${pre}você está em equilíbrio, e isso é raro.`;
    texto = 'A sua ação e a sua reação caminham juntas, e pouca gente consegue isso. Quando os dois lados estão nivelados, o próximo passo não é forçar mais um lado só. É cuidar do pilar que hoje está mais frágil, porque é ele que segura o resto.';
  }

  let iaTitulo = '', iaTexto = '';
  if (ia !== null) {
    const k = faixa(ia).k;
    if (k === 'forca') {
      iaTitulo = `${pre}você já caminha lado a lado com a IA.`;
      iaTexto = 'A IA virou ferramenta no seu dia a dia, e não motivo de medo. É uma postura rara, e é ela que separa quem conduz a mudança de quem só corre atrás.';
    } else if (k === 'firme') {
      iaTitulo = `${pre}você já usa a IA a seu favor, e dá para ir mais longe.`;
      iaTexto = 'Você não está de fora dessa mudança: já testa, já usa, já entende o valor. O próximo passo é transformar isso em rotina, e não em exceção.';
    } else if (k === 'constru') {
      iaTitulo = `${pre}a IA ainda é mais dúvida do que ferramenta para você.`;
      iaTexto = 'E tudo bem, isso também é ponto de partida. Ninguém nasce pronto para essa mudança, e ainda dá tempo de entrar no jogo com calma e do seu jeito.';
    } else {
      iaTitulo = `${pre}a IA ainda não faz parte do seu caminho.`;
      iaTexto = 'Ela já está mudando o terreno em que você pisa, mas não precisa assustar. Você não precisa entender tudo de uma vez. Só precisa dar o primeiro passo.';
    }
  }

  // Paleta do site
  const C = {
    noite: '#0D1A12', floresta: '#15301E', areia: '#F4ECDD', areiaClara: '#FBF7EF',
    dourado: '#D9AE5B', douradoTinta: '#80601C', laranja: '#F26522', laranjaTinta: '#A8390B',
    tinta: '#17211A', tinta2: '#4A544D', claro: '#FBF5EA', claro2: '#D6D1C6', linha: '#E6DCCB',
  };
  const SERIF = "Georgia,'Times New Roman',serif";
  const SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif";

  const barras = notas
    .map((p) => {
      const w = Math.round(p.nota * 10);
      const cor = p.lado === 'acao' ? C.laranja : C.dourado;
      return `
          <tr><td style="padding:0 0 14px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="font:600 15px/1.3 ${SANS};color:${C.tinta}">${p.nome} <span style="font:600 11px ${SANS};letter-spacing:.12em;text-transform:uppercase;color:${C.tinta2}">&nbsp;${p.lado === 'acao' ? 'Ação' : 'Reação'}</span></td>
                <td align="right" style="font:600 13px/1.3 ${SANS};color:${C.tinta2}">${faixa(p.nota).label} &nbsp;<b style="font:700 15px ${SANS};color:${C.tinta}">${um(p.nota)}</b></td>
              </tr>
              <tr><td colspan="2" style="padding-top:7px">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.linha};border-radius:99px">
                  <tr><td width="${Math.max(w, 2)}%" style="background:${cor};height:8px;border-radius:99px;font-size:0;line-height:0">&nbsp;</td><td style="font-size:0;line-height:0">&nbsp;</td></tr>
                </table>
              </td></tr>
            </table>
          </td></tr>`;
    })
    .join('');

  const botao = (href, txt, bg, cor) =>
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:${bg};border-radius:999px"><a href="${href}" style="display:inline-block;padding:15px 28px;font:700 15px ${SANS};color:${cor};text-decoration:none;border-radius:999px">${txt}</a></td></tr></table>`;

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>O seu resultado Ação &amp; Reação</title>
</head>
<body style="margin:0;padding:0;background:${C.areia}">
  <div style="display:none;max-height:0;overflow:hidden">Ação ${um(acao)} e Reação ${um(reacao)}. O pilar que mais pede cuidado agora é ${esc(fraco.nome)}.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.areia}">
    <tr><td align="center" style="padding:28px 12px">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">

        <!-- topo escuro com o placar -->
        <tr><td style="background:${C.noite};border-radius:20px 20px 0 0;padding:36px 36px 32px">
          <p style="margin:0;font:600 18px ${SERIF};color:${C.claro}">Juliano Sant'Ana</p>
          <p style="margin:28px 0 0;font:700 12px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.dourado}">O seu retrato de hoje</p>
          <h1 style="margin:12px 0 0;font:600 32px/1.12 ${SERIF};color:${C.claro}">${primeiro ? esc(primeiro) + ', aqui' : 'Aqui'} está a verdade do seu <span style="color:${C.laranja}">caminho.</span></h1>
          <p style="margin:14px 0 0;font:400 16px/1.6 ${SANS};color:${C.claro2}">Obrigado por olhar para dentro com tanta sinceridade. Este é o retrato do equilíbrio entre o que você provoca e o que o mundo te devolve, nos 6 pilares.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;border:1px solid #2E3B32;border-radius:16px">
            <tr>
              <td width="50%" align="center" style="padding:22px 10px;border-right:1px solid #2E3B32">
                <p style="margin:0;font:700 11px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.claro2}">Ação</p>
                <p style="margin:6px 0 0;font:600 46px/1 ${SERIF};color:${C.laranja}">${um(acao)}<span style="font:400 15px ${SANS};color:${C.claro2}">/10</span></p>
                <p style="margin:8px 0 0;font:600 13px ${SANS};color:${C.claro}">${faixa(acao).label}</p>
              </td>
              <td width="50%" align="center" style="padding:22px 10px">
                <p style="margin:0;font:700 11px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.claro2}">Reação</p>
                <p style="margin:6px 0 0;font:600 46px/1 ${SERIF};color:${C.dourado}">${um(reacao)}<span style="font:400 15px ${SANS};color:${C.claro2}">/10</span></p>
                <p style="margin:8px 0 0;font:600 13px ${SANS};color:${C.claro}">${faixa(reacao).label}</p>
              </td>
            </tr>
          </table>
        </td></tr>

        <!-- leitura -->
        <tr><td style="background:${C.areiaClara};padding:34px 36px 8px">
          <p style="margin:0;font:700 12px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.douradoTinta}">${rotulo}</p>
          <h2 style="margin:10px 0 0;font:600 24px/1.2 ${SERIF};color:${C.tinta}">${esc(titulo)}</h2>
          <p style="margin:12px 0 0;font:400 16px/1.65 ${SANS};color:${C.tinta2}">${texto}</p>
          <p style="margin:18px 0 0;padding:16px 18px;background:${C.areia};border-radius:12px;font:400 15px/1.55 ${SANS};color:${C.tinta}">O pilar que mais pede cuidado agora é <b style="color:${C.laranjaTinta}">${esc(fraco.nome)}</b> (${um(fraco.nota)} de 10, ${faixa(fraco.nota).label.toLowerCase()}). É um ótimo lugar para começar.</p>
        </td></tr>

        <!-- pilares -->
        <tr><td style="background:${C.areiaClara};padding:26px 36px 10px">
          <p style="margin:0 0 16px;font:700 12px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.douradoTinta}">Pilar por pilar</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${barras}
          </table>
        </td></tr>
${ia === null ? '' : `
        <!-- IA -->
        <tr><td style="background:${C.areiaClara};padding:12px 36px 30px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${C.linha};border-radius:16px">
            <tr><td style="padding:22px 22px">
              <p style="margin:0;font:700 12px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.douradoTinta}">Você e a IA · ${um(ia)}/10 · ${faixa(ia).label}</p>
              <p style="margin:8px 0 0;font:600 19px/1.3 ${SERIF};color:${C.tinta}">${esc(iaTitulo)}</p>
              <p style="margin:8px 0 0;font:400 15px/1.6 ${SANS};color:${C.tinta2}">${iaTexto}</p>
            </td></tr>
          </table>
        </td></tr>`}

        <!-- mentoria: o convite principal -->
        <tr><td style="background:${C.floresta};padding:36px 36px 34px">
          <p style="margin:0;font:700 12px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.dourado}">Mentoria Ação &amp; Reação</p>
          <h2 style="margin:10px 0 0;font:600 28px/1.15 ${SERIF};color:${C.claro}">Ninguém precisa caminhar <span style="color:${C.laranja}">sozinho.</span></h2>
          <p style="margin:12px 0 0;font:400 16px/1.65 ${SANS};color:${C.claro2}">${esc(pre)}esse retrato já mostra onde o seu caminho pede atenção. Na mentoria eu caminho junto com você, como um guia nas trilhas e montanhas: com presença, apoio e uma rota pensada para o seu momento, começando por ${esc(fraco.nome)}.</p>
          <p style="margin:12px 0 22px;font:400 15px/1.6 ${SANS};color:${C.claro2}">Tudo começa com uma conversa, sem compromisso.</p>
          ${botao(MENTORIA, 'Quero conhecer a mentoria &rarr;', C.laranja, C.tinta)}
        </td></tr>

        <!-- VIVER: sugestão leve -->
        <tr><td style="background:${C.areiaClara};padding:30px 36px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${C.linha};border-radius:16px">
            <tr><td style="padding:22px">
              <p style="margin:0;font:700 12px ${SANS};letter-spacing:.16em;text-transform:uppercase;color:${C.douradoTinta}">Prefere começar no seu ritmo?</p>
              <p style="margin:8px 0 0;font:600 20px/1.3 ${SERIF};color:${C.tinta}">VIVER é inegociável. A caminhada é <i style="color:${C.douradoTinta}">sua.</i></p>
              <p style="margin:8px 0 16px;font:400 15px/1.6 ${SANS};color:${C.tinta2}">Uma conversa com o GU.IA, o guia que pergunta, escuta e ajuda você a trabalhar ${esc(fraco.nome)}, um passo de cada vez.</p>
              ${botao(VIVER, 'Conhecer o VIVER &rarr;', C.floresta, C.claro)}
            </td></tr>
          </table>
        </td></tr>

        <!-- assinatura -->
        <tr><td align="center" style="background:${C.areiaClara};border-radius:0 0 20px 20px;padding:6px 36px 34px">
          <p style="margin:0;font:italic 600 24px ${SERIF};color:${C.laranjaTinta}">Buen Camino.</p>
          <p style="margin:10px 0 0;font:700 14px ${SANS};color:${C.tinta}">Juliano Sant'Ana</p>
          <p style="margin:2px 0 0;font:400 13px ${SANS};color:${C.tinta2}">Criador da filosofia Ação &amp; Reação</p>
        </td></tr>

        <tr><td align="center" style="padding:20px 24px 0;font:400 12px/1.6 ${SANS};color:${C.tinta2}">
          Você recebeu este e-mail porque fez o Diagnóstico Ação &amp; Reação.<br>
          <a href="${SITE}" style="color:${C.tinta2}">julianosantana.com.br</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const assunto = primeiro ? `${primeiro}, aqui está o seu resultado Ação & Reação` : 'O seu resultado Ação & Reação';
  return { html, assunto, primeiro };
}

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
  } = req.body || {};

  if (!email || !nome) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const BREVO_API_KEY = process.env.BREVO_API_KEY;
  if (!BREVO_API_KEY) {
    console.error('BREVO_API_KEY not set');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    // Cria ou atualiza o contato no Brevo (mesmos atributos de antes)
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
      listIds: [parseInt(process.env.BREVO_LIST_ID_AUTODIAG) || 0],
    };

    const contactResponse = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(contactPayload),
    });

    if (!contactResponse.ok && contactResponse.status !== 400) {
      console.error('Brevo contact error:', contactResponse.status, await contactResponse.text());
      return res.status(500).json({ error: 'Failed to create contact' });
    }

    // Envia o e-mail com o resultado
    const { html, assunto } = montarEmail(req.body);

    const emailResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: [{ email: email, name: nome }],
        sender: { email: 'contato@julianosantana.com.br', name: "Juliano Sant'Ana" },
        subject: assunto,
        htmlContent: html,
      }),
    });

    if (!emailResponse.ok) {
      console.error('Brevo email error:', emailResponse.status, await emailResponse.text());
      // não falha: o contato já foi gravado
    }

    return res.status(200).json({ success: true, message: 'Laudo enviado com sucesso' });
  } catch (error) {
    console.error('Error in diagnostico API:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
