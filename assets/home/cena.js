// Copiado de viver-landing (24/12/2026) e ajustado para a montanha: sombra de pedra, luz mais fria, neblina mais leve.
// A natureza é o palco. A paisagem troca com a rolagem, com vento, neblina, raios de sol e chuva, e a câmera entra devagar nela.
// A luz tem quatro momentos: amanhecer, dia, entardecer e noite. Sem WebGL, a foto aparece parada, com a mesma luz.
window.Cena = (() => {
  const tela = document.getElementById('mata'), plano = document.getElementById('plano');
  const mq = matchMedia('(prefers-reduced-motion: reduce)'); // o cuidado (data-calma) também para tudo
  const calmo = { get matches() { return mq.matches || document.documentElement.hasAttribute('data-calma'); }, addEventListener: (...a) => mq.addEventListener(...a) };
  // cor da luz, exposição, neblina, cor da neblina, raios
  const LUZ = {
    amanhecer: { cor: [1.1, .98, .88], ex: .8, neb: .26, nc: [.88, .72, .56], raio: .3, css: 'brightness(.66) sepia(.18)' },
    dia: { cor: [1.02, 1, .97], ex: .68, neb: .18, nc: [.72, .8, .85], raio: .16, css: 'brightness(.56)' },
    entardecer: { cor: [1.16, .93, .7], ex: .62, neb: .26, nc: [.78, .5, .28], raio: .3, css: 'brightness(.54) sepia(.3)' },
    noite: { cor: [.74, .87, 1.02], ex: .55, neb: .2, nc: [.13, .2, .27], raio: 0, css: 'brightness(.42) saturate(.75)' },
  };
  const DIA = ['amanhecer', 'dia', 'entardecer', 'noite', 'amanhecer'];
  const V = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const F = `precision highp float;varying vec2 v;uniform sampler2D A,B,N;uniform vec2 res,mao,sol;uniform float ra,rb,pa,pb,m,t,ex,neb,raio,chuva,lado,azul;uniform vec3 cor,nc;
  vec2 cobre(vec2 u,float r,float p){float q=res.x/res.y;vec2 s=q>r?vec2(1.,r/q):vec2(q/r,1.);return (u-.5)*s*mix(.935,.83,p)+.5+mao*.011+vec2(0.,(p-.5)*.046);}
  float gotas(vec2 p,float s,float z){p.x+=p.y*.06;p*=vec2(s,1.);float c=floor(p.x),r=fract(sin(c*91.7+z)*437.5),y=fract(p.y*(.55+r*.3)-t*(.95+r*.7)+r*9.);return smoothstep(.9,.995,1.-y)*smoothstep(.09,.0,abs(fract(p.x)-.5))*step(.55,r);}
  void main(){
    float q=res.x/res.y;vec2 u=v,k=vec2(v.x*q,v.y);
    vec3 n1=texture2D(N,k*.55+vec2(t*.006,t*.002)).rgb,n2=texture2D(N,k*1.5-vec2(t*.011,.0)).rgb;
    vec2 vento=(texture2D(N,k*1.1+vec2(t*.02,t*.007)).rg-.5)*.0075*(1.15-v.y*.7);
    vec3 a=texture2D(A,cobre(u+vento,ra,pa)).rgb,b=texture2D(B,cobre(u+vento,rb,pb)).rgb;
    float o=n1.r*.55+(1.-v.y)*.45,g=smoothstep(o-.07,o+.07,m*1.2-.1);
    vec3 c=mix(a,b,g);
    float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.2);c*=ex*mix(vec3(.84,.94,1.),cor,smoothstep(.02,.55,l));
    vec2 d=(v-sol)*vec2(q,1.);float an=atan(d.y,d.x),ds=length(d);
    float rr=texture2D(N,vec2(an*.34,t*.006+ds*.05)).r*.6+texture2D(N,vec2(an*.8,.4-t*.008)).g*.4;
    c*=mix(vec3(1.),vec3(1.12,.9,.6),smoothstep(.6,1.,l)*min(1.,raio*2.8));c+=raio*nc*(smoothstep(.42,.8,rr)*(.35+n2.r*.8)*smoothstep(.05,.42,ds)*exp(-ds*.95)*1.25+exp(-ds*2.4)*.5);
    float f=smoothstep(.3,.82,n1.g*.62+n2.b*.42)*(.45+.55*smoothstep(1.,.25,v.y));
    c=mix(c,nc*(.42+ex*.5),clamp(f*neb,0.,.82));
    if(chuva>.01){float w=gotas(k+vec2(0.,.0),46.,1.)*.5+gotas(k*1.35,38.,7.)*.32+gotas(k*.72,30.,3.)*.42;c=mix(c,c*.78,chuva*.5)+w*chuva*vec3(.6,.72,.66)*.42;}
    c+=vec3(.95,.72,.25)*g*(1.-g)*4.*.16*step(.001,m)*step(m,.999);
    float s=lado>1.5?0.:lado<0.?smoothstep(.95,.05,v.x):lado>0.?1.-smoothstep(.95,.1,v.x):1.-smoothstep(.1,.75,length((v-vec2(.5,.45))*vec2(1.,1.15)));
    c*=1.-s*.56;c*=1.-smoothstep(.62,1.02,v.y)*.72;c*=1.-smoothstep(.16,.0,v.y)*.34;
    if(azul>.004){ // azul fundo em movimento atrás do texto: à esquerda na tela deitada, embaixo no celular
      float lz=q<.85?smoothstep(.40,.60,v.y):smoothstep(.56,.28,v.x+(n1.b-.5)*.14);vec2 z=k*vec2(.22,.62)+vec2(-t*.005,t*.003)+(n1.rg-.5)*.34;
      float o1=texture2D(N,z).g,o2=texture2D(N,z*1.7+vec2(t*.007,.3)).b;vec3 w=mix(vec3(.02,.052,.1),vec3(.035,.135,.255),smoothstep(.3,.75,o1));
      w+=vec3(.03,.13,.21)*smoothstep(.2,.0,abs(o2-.52))*smoothstep(.3,.8,o1)*.7;c=mix(c,w,lz*azul*.94);}
    c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)*.012;
    gl_FragColor=vec4(c,1.);
  }`;
  let gl = null, U = {}, W = 0, H = 0, ant = 0, rodando = false, tempo = 40, visto = true;
  const S = { m: 1, ex: .6, neb: .4, raio: 0, chuva: 0, azul: 1, lado: -1, cor: [1, 1, 1], nc: [.6, .7, .6], sol: [.5, .2], mao: [0, 0] };
  const Z = { ...S, ex: .6 }; let mao = [0, 0], tex = [null, null], prop = [1.6, 1.6], passo = [0, 0], passoZ = 0, atual = '', fila = 0;

  const compila = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
  // ruído macio que se repete sem emenda: base da neblina, do vento e da transição
  const ruido = () => {
    const n = 256, o = new Uint8Array(n * n * 4), oit = [4, 8, 16, 32, 64];
    for (let ch = 0; ch < 4; ch++) {
      const G = oit.map(k => Float32Array.from({ length: k * k }, Math.random)), v = new Float32Array(n * n); let mi = 9, ma = -9;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        let s = 0, a = .5;
        for (let i = 0; i < 5; i++) { const k = oit[i], fx = x / n * k, fy = y / n * k, x0 = fx | 0, y0 = fy | 0, x1 = (x0 + 1) % k, y1 = (y0 + 1) % k; let u = fx - x0, w = fy - y0; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const g = G[i]; s += a * ((g[y0 * k + x0] * (1 - u) + g[y0 * k + x1] * u) * (1 - w) + (g[y1 * k + x0] * (1 - u) + g[y1 * k + x1] * u) * w); a *= .5; }
        v[y * n + x] = s; if (s < mi) mi = s; if (s > ma) ma = s;
      }
      for (let i = 0; i < n * n; i++) o[i * 4 + ch] = (v[i] - mi) / (ma - mi) * 255;
    }
    return o;
  };
  const textura = (unid, dado, rep) => {
    const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unid); gl.bindTexture(gl.TEXTURE_2D, x);
    if (dado instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, dado); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, dado);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return x;
  };
  const prepara = () => {
    gl = tela.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return false;
    const p = gl.createProgram(); gl.attachShader(p, compila(gl.VERTEX_SHADER, V)); gl.attachShader(p, compila(gl.FRAGMENT_SHADER, F)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); const l = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['A', 'B', 'N', 'res', 'mao', 'sol', 'ra', 'rb', 'pa', 'pb', 'm', 't', 'ex', 'neb', 'raio', 'chuva', 'lado', 'azul', 'cor', 'nc']) U[n] = gl.getUniformLocation(p, n);
    textura(2, ruido(), true); const v = new Uint8Array(256 * 256 * 4); for (let i = 0; i < v.length; i += 4) { v[i] = 11; v[i + 1] = 20; v[i + 2] = 22; v[i + 3] = 255; }
    tex = [textura(0, v), textura(1, v)]; gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform1i(U.N, 2); return true;
  };
  try { if (location.protocol === 'file:' || !prepara()) gl = null; } catch (e) { console.warn('Palco sem WebGL:', e.message); gl = null; }
  tela.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; tela.hidden = true; if (atual) emCss(atual, ultLuz); });
  if (!gl) tela.hidden = true;

  let ultLuz = 'amanhecer', jeito = { chuva: 0, neb: 1, ex: 1, azul: false };
  const emCss = (src, luz) => { plano.style.backgroundImage = `url(${src})`; plano.style.filter = LUZ[luz].css; plano.style.transform = 'none'; plano.classList.add('viva'); };
  const pega = (o, z, k, a) => { if (Array.isArray(z[k])) z[k].forEach((x, i) => { o[k][i] += (x - o[k][i]) * a; }); else o[k] += (z[k] - o[k]) * a; };
  function quadro(agora) {
    if (!gl) return;
    const q = calmo.matches, dt = Math.min(.05, Math.max(0, (agora - ant) / 1000)); ant = agora; if (!q) tempo += dt;
    const a = q ? 1 : Math.min(1, dt * 2.2); for (const k of ['ex', 'neb', 'raio', 'chuva', 'azul', 'cor', 'nc', 'sol']) pega(S, Z, k, a);
    S.lado = Z.lado; Z.mao = q ? [0, 0] : mao; pega(S, Z, 'mao', q ? 1 : Math.min(1, dt * 2)); S.m = q ? 1 : Math.min(1, S.m + dt / 2.1);
    const m = S.m * S.m * (3 - 2 * S.m);
    gl.uniform2f(U.res, W, H); gl.uniform2f(U.mao, ...S.mao); gl.uniform2f(U.sol, ...S.sol); gl.uniform1f(U.ra, prop[0]); gl.uniform1f(U.rb, prop[1]); passo[1] += (passoZ - passo[1]) * (q ? 1 : Math.min(1, dt * 3)); gl.uniform1f(U.pa, passo[0]); gl.uniform1f(U.pb, passo[1]); gl.uniform1f(U.m, m); gl.uniform1f(U.t, tempo);
    for (const k of ['ex', 'neb', 'raio', 'chuva', 'azul', 'lado']) gl.uniform1f(U[k], S[k]); gl.uniform3f(U.cor, ...S.cor); gl.uniform3f(U.nc, ...S.nc); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let pula = 0, antes = 0, lentos = 0, nitidez = 1; // aparelho lento: a paisagem perde nitidez, nunca o texto
  const anda = t => { if (document.hidden || calmo.matches || !gl) { rodando = false; return; } const d = t - antes; antes = t; lentos = d > 42 && d < 400 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 45 && nitidez > .55) { nitidez -= .22; lentos = 0; mede(); } if ((pula ^= 1) || S.m < 1) quadro(t); requestAnimationFrame(anda); };
  const liga = () => { if (!gl) return; if (calmo.matches) { S.m = 1; quadro(performance.now()); } else if (!rodando && !document.hidden) { rodando = true; ant = performance.now(); requestAnimationFrame(anda); } };
  const mede = () => { const e = nitidez * Math.min(innerWidth < 700 ? 1.3 : 1.15, devicePixelRatio || 1); W = tela.width = Math.round(innerWidth * e); H = tela.height = Math.round(innerHeight * e); if (gl) { gl.viewport(0, 0, W, H); quadro(performance.now()); } };
  addEventListener('resize', mede); document.addEventListener('visibilitychange', liga); calmo.addEventListener('change', liga);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mao = [(e.clientX / innerWidth - .5) * -1, (e.clientY / innerHeight - .5) * -1]; }, { passive: true });
  mede();

  const imgs = {};
  const simples = src => new Promise((ok, ruim) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ruim; i.src = src; });
  const carrega = src => imgs[src] ??= (gl && window.createImageBitmap ? fetch(src).then(r => r.ok ? r.blob() : Promise.reject()).then(createImageBitmap).catch(() => simples(src)) : simples(src));
  const arq = foto => `/assets/home/fotos/${foto}${innerWidth / innerHeight < .85 ? '-m' : ''}.jpg`;
  return {
    liga, adianta: foto => carrega(arq(foto)).catch(() => {}),
    // o dia inteiro em um número: 0 amanhece, 1 é dia, 2 entardece, 3 é noite, 4 amanhece de novo
    luz(v) {
      const a = Math.max(0, Math.min(3, Math.floor(v))), f = v - a, A = LUZ[DIA[a]], B = LUZ[DIA[a + 1]], mix = (x, y) => Array.isArray(x) ? x.map((q, n) => q + (y[n] - q) * f) : x + (y - x) * f;
      ultLuz = DIA[Math.round(v)]; const peq = innerWidth < 860 ? .84 : 1;
      Object.assign(Z, { azul: +jeito.azul, cor: jeito.azul ? [1, 1, 1.02] : mix(A.cor, B.cor), nc: jeito.azul ? [.2, .4, .62] : mix(A.nc, B.nc), ex: mix(A.ex, B.ex) * peq * jeito.ex, neb: Math.min(1, mix(A.neb, B.neb) * jeito.neb), raio: mix(A.raio, B.raio) * (jeito.chuva ? .3 : 1), chuva: jeito.chuva });
      document.documentElement.dataset.luz = ultLuz; if (!gl && atual) plano.style.filter = LUZ[ultLuz].css;
    },
    // onde um ponto da foto (0 a 1) aparece na tela agora, com o mesmo enquadramento do shader
    onde(foto) {
      const pe = innerWidth / innerHeight < .85; if (!atual.endsWith(`/${foto}${pe ? '-m' : ''}.jpg`) || (gl && S.m < 1)) return null;
      const w = plano.clientWidth, h = plano.clientHeight, r = gl ? prop[1] : pe ? .6 : 1.6, q = gl ? W / H : w / h, p = passo[1], z = gl ? .935 + (.83 - .935) * p : 1, sx = (q > r ? 1 : q / r) * z, sy = (q > r ? r / q : 1) * z, dx = gl ? S.mao[0] * .011 : 0, dy = gl ? S.mao[1] * .011 + (p - .5) * .046 : 0;
      return { pe, ponto: (x, y) => [((x - .5 - dx) / sx + .5) * w, ((y - .5 - dy) / sy + .5) * h] };
    },
    entra(p) { passoZ = p; if (calmo.matches) liga(); },
    async foto(foto, { chuva = 0, neb = 1, ex = 1, lado = -1, sol = [.62, .12], aberta = false, azul = false } = {}) {
      jeito = { chuva, neb, ex, azul }; Z.lado = innerWidth < 860 ? (aberta ? 2 : 0) : lado; Z.sol = sol; const src = arq(foto), eu = ++fila;
      if (src === atual) return liga();
      let i; try { i = await carrega(src); } catch { return; } if (eu !== fila) return; atual = src;
      if (!gl) return emCss(src, ultLuz);
      gl.activeTexture(gl.TEXTURE0); gl.deleteTexture(tex[0]); tex[0] = tex[1]; gl.bindTexture(gl.TEXTURE_2D, tex[0]); prop[0] = prop[1]; passo[0] = passo[1];
      try { tex[1] = textura(1, i); } catch { gl = null; tela.hidden = true; return emCss(src, ultLuz); } prop[1] = i.width / i.height; passo[1] = passoZ; S.m = tela.classList.contains('viva') ? 0 : 1; tela.classList.add('viva'); liga();
    },
  };
})();
