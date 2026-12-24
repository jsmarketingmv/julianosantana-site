// Blog: lê os textos de /content/blog (os mesmos que o painel /admin grava).
// A lista vem da API do GitHub; se ela falhar, usa a lista conhecida abaixo.
(function () {
  var REPO = 'jsmarketingmv/julianosantana-site';
  var DIR = 'content/blog';
  var CONHECIDOS = [
    '2025-06-01-roteirizar-e-um-ato-de-coragem',
    '2025-05-01-os-5-olhares-estrategicos',
    '2025-04-01-o-turismo-mudou',
    '2025-03-01-como-voce-lida-com-metas'
  ];
  var MESES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  var MESES_LONGOS = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // frontmatter simples, com suporte a valores que quebram linha (como o "summary")
  function parse(raw, slug) {
    raw = raw.replace(/\r\n/g, '\n');
    var m = raw.match(/^---\n([\s\S]*?)\n---/);
    var meta = { slug: slug, body: raw };
    if (!m) return meta;
    var chave = null;
    m[1].split('\n').forEach(function (linha) {
      var i = linha.indexOf(':');
      if (/^\s/.test(linha) && chave) { meta[chave] += ' ' + linha.trim(); return; }
      if (i === -1) return;
      chave = linha.slice(0, i).trim();
      meta[chave] = linha.slice(i + 1).trim();
    });
    Object.keys(meta).forEach(function (k) {
      if (k !== 'body' && typeof meta[k] === 'string') meta[k] = meta[k].replace(/^["']|["']$/g, '');
    });
    meta.body = raw.slice(m[0].length).trim();
    meta.minutos = Math.max(1, Math.round(meta.body.split(/\s+/).length / 200));
    return meta;
  }

  function data(d, longa) {
    var p = String(d || '').slice(0, 10).split('-');
    if (p.length < 3) return '';
    var mes = +p[1] - 1;
    return longa ? (+p[2]) + ' de ' + MESES_LONGOS[mes] + ' de ' + p[0] : MESES[mes] + ' ' + p[0];
  }

  function carregar(slug) {
    return fetch('/' + DIR + '/' + encodeURIComponent(slug) + '.md')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { return parse(t, slug); });
  }

  function slugs() {
    return fetch('https://api.github.com/repos/' + REPO + '/contents/' + DIR)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (arq) {
        var s = arq.filter(function (f) { return /\.md$/.test(f.name); })
                   .map(function (f) { return f.name.replace(/\.md$/, ''); });
        return s.length ? s : CONHECIDOS;
      })
      .catch(function () { return CONHECIDOS; });
  }

  function todos() {
    return slugs().then(function (s) {
      return Promise.all(s.map(function (x) { return carregar(x).catch(function () { return null; }); }));
    }).then(function (ps) {
      return ps.filter(Boolean).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    });
  }

  // as fotos do painel chegam grandes: usa a versão leve quando existe, senão a original
  function foto(p) {
    if (!p.image) return '';
    var leve = String(p.image).replace(/^\/assets\/blog\/([^\/]+)\.\w+$/, '/assets/blog/leve/$1.jpg');
    return '<span class="foto"><img src="' + esc(leve) + '" data-original="' + esc(p.image) + '" alt="" onerror="this.onerror=null;this.src=this.dataset.original" /></span>';
  }

  function link(p) { return '/blog/post.html?slug=' + encodeURIComponent(p.slug); }
  function meta(p) {
    return '<span class="meta">' + esc(p.category || 'Blog') + '<i>·</i>' + esc(data(p.date)) + '<i>·</i>' + p.minutos + ' min</span>';
  }
  function item(p) {
    return '<li><a href="' + link(p) + '">' + (foto(p) || '<span></span>') +
      '<span>' + meta(p) + '<h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p></span></a></li>';
  }

  window.Blog = { esc: esc, data: data, carregar: carregar, todos: todos, foto: foto, item: item, meta: meta, link: link };
})();
