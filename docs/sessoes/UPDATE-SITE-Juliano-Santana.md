# UPDATE SITE Juliano Santana

Briefing das sessões que mexem em julianosantana.com.br. Criado em 06/11/2026.

## O que o site é agora

Desde 06/11/2026 o site é **apenas institucional**. Fala de quatro coisas:

1. **Juliano Sant'Ana**: quem é, o tom dele, a história.
2. **A carreira**: 25+ anos de comunicação e marketing, 37 países, turismo de natureza (TARGET, hoje AONIK), montanha.
3. **A filosofia Ação & Reação**: AÇÃO (Atitude, Verdade, Resiliência) e REAÇÃO (Empatia, Confiança, Fidelidade).
4. **NORTE DO MARKETING**: o novo nome do NORTE DOS NEGÓCIOS (plataforma que nasceu como Mapa da Verdade).

Ficam também: **Prêmios e marcas**, **Blog** e **Contato** (formulário Formspree `mrejdrqv` + WhatsApp, e-mail, Instagram, LinkedIn).

**Saíram da home** (decisão do Juliano, 06/11/2026): Fast Diagnóstico, CRYIA, Mapa da Verdade como produto,
serviços com preço, Sessão Express, Palestras, chat "Agente JS". As páginas antigas (`/diagnostico`, `/cryia`,
`/eter`, `/central`, `/turismo` etc.) continuam no servidor, só não têm mais link na home.

## Identidade visual: briefing da A&R

O briefing é o da Ação & Reação: `~/dev/acao-reacao/BRIEFING-MARCA.md`. Na prática:

- Minimalista, limpa, sofisticada. Linha fina (1px), muito respiro, **um acento de cor por bloco**.
- Cores: Ação esmeralda `#119C85` (escuro `#26C5A0`), Reação coral `#F25F3A` (escuro `#F27350`),
  âmbar só para rótulos (`#B76504` claro, mais escuro que o do briefing para dar contraste; `#F9B043` escuro).
  Neutros: fundo `#F4F5FB` / `#0D0E1C`, card `#FFF` / `#16182B`, tinta `#141729` / `#EFF1F8`.
- Fontes: Bricolage Grotesque (títulos) e Plus Jakarta Sans (texto).
- Tema claro E escuro, com botão de troca (salvo em `localStorage` `js-tema`).
- Proibido: travessão (—) em qualquer texto, gradiente pesado, roxo como cor de IA, robô/cérebro/chip,
  fotos com hologramas e efeitos de IA.

**Exceção decidida pelo Juliano:** as metáforas de montanha FICAM no site pessoal ("Guias de montanha não
mentem sobre o terreno. Nem eu sobre o seu negócio."). O briefing A&R as proíbe só no produto A&R.

## Onde está cada coisa

- `index.html`: a home inteira, autocontida (CSS e JS no próprio arquivo, sem `css/style.css` nem `js/main.js`).
- Fotos: `assets/juliano-retrato.jpg` (hero), `assets/juliano-montblanc.jpg` (carreira), `assets/og-juliano.jpg` (prévia de link).
- Blog: `/blog/` e `/blog/post.html?slug=...`, posts em `content/blog/*.md`. **Ainda no visual antigo** (verde e dourado, Montserrat).

## Pendências conhecidas

- [ ] Domínio do NORTE DO MARKETING: os links apontam para `nortedosnegocios.com.br` até o novo nome ganhar endereço.
- [ ] Símbolo do NORTE: o site usa o símbolo geométrico (duas barras) do pacote de marca; o lockup com nome
      ainda diz NORTE DOS NEGÓCIOS e precisa ser refeito.
- [ ] Blog no visual novo.
- [ ] Decidir se as páginas antigas saem do ar ou ganham redirecionamento.

## Publicar

Hospedagem na Vercel, repo `jsmarketingmv/julianosantana-site`. O push no `main` publica.
Em outros repos do Juliano o deploy por push fica `Blocked` na Vercel (time Hobby `cryiateam`):
se acontecer aqui, publicar da máquina com `vercel --prod --yes` e conferir no site.
Nunca publicar sem o OK do Juliano.
