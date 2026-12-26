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

## 05/12/2026: home emocional (branch `feat/site-emocional-2026-12`, sem commit, sem push)

Decisão do Juliano: manter o formato atual (HTML estático, mesma hospedagem). A home foi refeita na linguagem do bloco
Ação & Reação do site da CRYIA (Fraunces + Plus Jakarta Sans, "&" em itálico laranja), com a paleta floresta, areia,
dourado e laranja vivo. Saiu o tema claro/escuro. O Juliano vira o criador da filosofia e do ecossistema.

Ordem: topo (Mont Blanc), marcas do caminho, quem sou, história em 5 capítulos, Ação & Reação, faixa laranja
"Comece por você" (leva ao VIVER), o que nasceu da filosofia (VIVER, Família, Morada, Norte das Marcas, TRAKO),
prêmios e marcas, blog, contato (Formspree `mrejdrqv`). Fotos novas em `assets/site/`, todas do acervo do Juliano.

Pendências desta rodada:
- [ ] Texto de "Quem sou" e o porquê da filosofia na voz do Juliano (o atual é provisório, marcado no HTML).
- [ ] Autodiagnóstico A&R pessoal não existe: o que está no ar é o Fast Diagnóstico (negócios), que vai sair.
- [ ] Confirmar o nome: Norte das Marcas ou NORTE DO MARKETING.
- [ ] Blog (`/blog/`) e páginas de post no visual novo.
- [ ] Prévia local: launch.json `site-juliano`, porta 3457.

### 05/12/2026: blog no visual novo
- `/blog/` e `/blog/post.html` refeitos com a linguagem da home (Fraunces, floresta, areia, laranja). CSS e JS compartilhados em `blog/blog.css` e `blog/blog.js`.
- Os textos continuam em `content/blog/*.md`, editáveis pelo painel `/admin` (Decap). A lista vem da API do GitHub e, se ela falhar, usa uma lista fixa em `blog/blog.js` (atualizar ao publicar texto novo pelo painel não é obrigatório, a API cobre).
- Travessões dos 4 textos trocados por outra pontuação.
- CTA do fim do texto: "Conversar comigo" e VIVER (antes era "Quero um diagnóstico").
- Pendente: as capas em `assets/blog` são fotos de 4000px, pesadas; vale reduzir. Dois textos ainda citam o Mapa da Verdade.

### 05/12/2026: diagnóstico, CRYIA e ajustes finos
- Diagnóstico Ação & Reação (/diagnostico/fast/) refeito no visual novo, textos mais suaves, funil para a mentoria no fim do laudo (leva para /?assunto=mentoria#contato com o formulário já preenchido).
- Bloco do diagnóstico na home, dentro da filosofia, com os botões "Fazer o diagnóstico" e "Mentoria Ação & Reação".
- CRYIA e "O que nasceu da filosofia" viraram uma seção só: primeiro a CRYIA como tecnologia, depois as soluções (#solucoes).
- Formulário de contato acompanha a altura da coluna da esquerda (regra fixa no CSS).
- Hero: rótulo, título, texto e botões numa coluna só, alinhados à esquerda.
- Pendente: o e-mail do laudo (api/diagnostico.js) ainda tem os textos antigos e não convida para a mentoria.
- Fim do laudo: além da mentoria, banner leve do VIVER ("A caminhada é sua.", botão "Começar minha caminhada" para viverinegociavel.com), com o pilar mais frágil citado no texto.
- Home: diagnóstico virou faixa inteira (sem caixa) e a analogia da caminhada ganhou faixa verde própria. Foto do diagnóstico reenquadrada (rosto inteiro).

## 24/12/2026: home "montanha" (aprovada e publicada com o sim do Juliano)

A home foi refeita no nível da landing do VIVER: montanha em tela cheia, luz do amanhecer à noite, símbolo A&R vivo e o eco da filosofia.

- `index.html` tem só a estrutura. O resto fica em `assets/home/` (`estilo.css`, `cena.js`, `marca.js`, `pagina.js`, `fotos/`).
- Ação principal: "Fazer o meu diagnóstico" (`/diagnostico/fast/`), que leva à mentoria em `/?assunto=mentoria#contato`, com o formulário preenchido.
- Formulário: Formspree `mrejdrqv`, com os mesmos campos de antes (nome, email, servico, contexto).
- Os endereços antigos (`#sobre`, `#ecossistema`, `#cryia`, `#comece`) levam às seções novas.
- Protótipo de origem: `~/dev/juliano-landing`.
- Blog e diagnóstico rápido no mesmo visual: base em `assets/home/dentro.css`, mais `blog/blog.css` e `diagnostico/fast/estilo.css`. Perguntas, contas e envio do diagnóstico não mudaram.
- Fotos do blog: a versão leve fica em `assets/blog/leve/` (mesmo nome, `.jpg`, 1400 px). Sem ela, a página usa a original do painel.
- Pendente: "Quem sou" na voz do Juliano. `/diagnostico/`, `/diagnostico/agendar/` e `/diagnostico/pontozero/` seguem no visual antigo.
- 25/12/2026: o Juliano achou estranho o símbolo em traços no meio da abertura. Escolheu o S9 inteiro ao lado do nome, no topo. A parte viva virou a luz que corre pela crista da foto (`marca.js`): branca na ida, laranja na volta. Se a foto da abertura mudar, é preciso traçar a crista de novo.
- 25/12/2026: a filosofia virou uma montanha só (`#conjunto`): três ações juntas geram as três reações. A Empatia acende com a Verdade; Confiança e Fidelidade, só com as três. Os textos ficam em `VOLTA`, em `assets/home/pagina.js`: a primeira resposta de cada lista é a escolha do Juliano, as outras se revezam. Ele avisou que pode mudar as escolhas.
- 25/12/2026: o cartão do VIVER no fim do diagnóstico ganhou a identidade da landing nova (foto `aurora`, logo, Montserrat, "Viver não fica para depois."). Se a landing do VIVER mudar, conferir `assets/site/viver-*` e a seção `.viver` em `diagnostico/fast/`.
- 26/12/2026: home revista bloco a bloco com o Juliano (abertura, Quem sou, mercado, montanha, turismo, 2023, colheita, projetos com a marca de cada um, contato com a CRYIA). As marcas ficam em `assets/home/projetos/`; o T do Trako é provisório.
- 26/12/2026: diagnóstico com cores (brasa, gelo, verde na escolha), WhatsApp conferido por país (`fone.js`, sem biblioteca; vai com o + e o código), resultado guardado na aba (`sessionStorage`, reabrir não reenvia o e-mail) e retrato em PDF gerado no aparelho da pessoa (`retrato.js`), com compartilhar no WhatsApp.
- 26/12/2026: página nova `/mentoria/`, para onde levam o fim do diagnóstico e o e-mail do resultado. Pendente: formato e valor, que só o Juliano define. O endereço antigo `/?assunto=mentoria#contato` continua valendo.
- 26/12/2026: oferta antiga de R$ 397 fora do ar a pedido do Juliano. `/diagnostico/` e `/diagnostico/agendar/` levam para `/mentoria/` (redirecionamento em `vercel.json`; os arquivos seguem no repositório). `/diagnostico/pontozero/` continua abrindo, para quem já tinha comprado.
- Pendente: "Quem sou" ainda pode receber a história completa na voz dele.
- 26/12/2026 (tarde): fotos novas na home. Abertura com as Torres del Paine (`torres`), Santiago nos números, hotel no "Oi", glaciar e card do grupo no turismo, aurora no "Passos pelo mundo". A luz da abertura segue o contorno das Torres: os pontos ficam em `XY` e os cortes em `CORTE` e `CORTE_M`, em `assets/home/marca.js`. Se a foto ou o corte mudar, é preciso refazer os dois. O convite final trocou o "Amanheceu".
- 26/12/2026 (noite): abertura com o Fitz Roy (`fitz-eu`), no lugar das Torres. O azul em movimento atrás do texto é o `data-azul` da seção, feito no shader de `cena.js`. A linha de luz usa `XY`, `CORTE` e `CORTE_M` de `marca.js`, agora no contorno do Fitz Roy. A imagem de espera da abertura (`#plano`, em `estilo.css`, e os dois `preload` do `index.html`) precisa ser sempre a mesma foto da abertura, senão aparecem duas fotos sobrepostas. Também entraram: `mercado-escuta`, `praia` (Marcas do caminho), `refugio` e `grupo-alpes` (turismo), `aurora` mais inteira, `grey` (Pensamentos) e `gelo` (entrada do diagnóstico). A mentoria em dois caminhos continua só na prévia, sem commit.
