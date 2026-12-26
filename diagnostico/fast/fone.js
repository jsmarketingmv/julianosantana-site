/* Telefone com código do país: confere o formato pelas regras de cada lugar.
   Garante que o número pode existir. Saber se é da pessoa, só com um código enviado para ela. */
(function(raiz){
  // país:código. A ordem dentro do mesmo código define quem ganha quando a pessoa digita "+1".
  var LISTA = "BR55 PT351 ES34 US1 CA1 AR54 UY598 PY595 CL56 BO591 PE51 CO57 EC593 VE58 MX52 GB44 IE353 FR33 DE49 IT39 CH41 BE32 NL31 LU352 AT43 AD376 "+
    "AO244 MZ258 CV238 GW245 ST239 TL670 GQ240 MO853 "+
    "AF93 AL355 DZ213 AS1 AI1 AG1 AM374 AW297 AU61 AZ994 BS1 BH973 BD880 BB1 BY375 BZ501 BJ229 BM1 BT975 BA387 BW267 BN673 BG359 BF226 BI257 KH855 CM237 KY1 CF236 TD235 CN86 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1 DO1 EG20 SV503 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 GF594 PF689 GA241 GM220 GE995 GH233 GI350 GR30 GL299 GD1 GP590 GU1 GT502 GN224 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IL972 JM1 JP81 JO962 KZ7 KE254 KI686 KP850 KR82 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 FM691 MD373 MC377 MN976 ME382 MS1 MA212 MM95 NA264 NR674 NP977 NC687 NZ64 NI505 NE227 NG234 MK389 MP1 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PH63 PL48 PR1 QA974 RE262 RO40 RU7 RW250 WS685 SM378 SA966 SN221 RS381 SC248 SL232 SG65 SX1 SK421 SI386 SB677 SO252 ZA27 SS211 LK94 KN1 LC1 VC1 SD249 SR597 SE46 SY963 TW886 TJ992 TZ255 TH66 TG228 TO676 TT1 TN216 TR90 TM993 TC1 TV688 UG256 UA380 AE971 UZ998 VU678 VA39 VN84 VG1 VI1 YE967 ZM260 ZW263";
  var PAISES = LISTA.split(" ").map(function(x){return {iso:x.slice(0,2), cod:x.slice(2)};});
  var FRENTE = 26; // os primeiros da lista aparecem no grupo "Mais comuns"

  var NANP = /^[2-9]\d{2}[2-9]\d{6}$/;
  var REGRAS = {
    // DDDs que existem de verdade; celular com 9 na frente, ou fixo de 8 dígitos
    BR:/^(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])(9\d{8}|[2-5]\d{7})$/,
    PT:/^(9[1236]\d{7}|[23]\d{8})$/, ES:/^[6-9]\d{8}$/, FR:/^[1-79]\d{8}$/, IT:/^(3\d{8,9}|0\d{5,10})$/,
    GB:/^(7\d{9}|[12]\d{8,9})$/, DE:/^(1[5-7]\d{8,9}|[2-9]\d{5,10})$/, IE:/^(8\d{8}|[1-9]\d{6,8})$/, CH:/^[2-9]\d{8}$/,
    NL:/^[1-9]\d{8}$/, BE:/^(4\d{8}|[1-9]\d{7})$/, AR:/^(9?[1-9]\d{9})$/, UY:/^(9\d{7}|[24]\d{7})$/, PY:/^(9\d{8}|[2-8]\d{6,8})$/,
    CL:/^[2-9]\d{8}$/, CO:/^(3\d{9}|60\d{8})$/, PE:/^(9\d{8}|[1-8]\d{7})$/, BO:/^[2-467]\d{7}$/, MX:/^1?[2-9]\d{9}$/,
    AO:/^[29]\d{8}$/, MZ:/^(8\d{8}|2\d{7})$/, CV:/^[2-9]\d{6}$/
  };
  var ZERO_VALE = {IT:1,SM:1,VA:1,CI:1,GA:1,CG:1}; // países em que o zero inicial faz parte do número

  function regra(p){return REGRAS[p.iso] || (p.cod==="1" ? NANP : null);}
  function inventado(n){
    var f = n.slice(-8);
    return /^(\d)\1+$/.test(f) || /^(\d)\1+$/.test(n.slice(-7)) || "01234567890".indexOf(f)>=0 || "09876543210".indexOf(f)>=0;
  }
  function serve(p, n){
    if(!n || inventado(n)) return false;
    var r = regra(p);
    return r ? r.test(n) : (n.length>=6 && n.length+p.cod.length>=9 && n.length+p.cod.length<=15);
  }
  function acha(iso){return PAISES.filter(function(p){return p.iso===iso;})[0];}

  // devolve o país (a pessoa pode ter digitado o + na frente), o número limpo e se ele pode existir
  function ler(texto, iso){
    var t = String(texto||"").trim(), d = t.replace(/\D/g,""), p = acha(iso), n = d;
    if(!t) return {vazio:true, ok:true, pais:p, numero:"", e164:""};
    var inter = t.charAt(0)==="+" || /^00/.test(d);
    if(inter){
      if(t.charAt(0)!=="+") d = d.slice(2);
      n = d;
      var c = d.indexOf(p.cod)===0 ? p : null;
      PAISES.forEach(function(x){ if(d.indexOf(x.cod)===0 && (!c || x.cod.length>c.cod.length)) c = x; });
      if(c){ p = c; n = d.slice(c.cod.length); }
    }
    var letras = /[^\d\s()+.\-\/]/.test(t);
    if(!ZERO_VALE[p.iso]) n = n.replace(/^0/,"");
    var ok = !letras && serve(p,n);
    // escreveu o código do país sem o +
    if(!ok && !letras && !inter && n.indexOf(p.cod)===0 && regra(p) && serve(p,n.slice(p.cod.length))){ n = n.slice(p.cod.length); ok = true; }
    return {vazio:false, ok:ok, pais:p, numero:n, e164: ok ? "+"+p.cod+n : ""};
  }
  function bonito(r){
    var n = r.numero;
    if(r.pais.iso==="BR") return "("+n.slice(0,2)+") "+n.slice(2,-4)+"-"+n.slice(-4);
    if(n.length===9) return n.replace(/(\d{3})(\d{3})(\d{3})/,"$1 $2 $3");
    return n;
  }
  raiz.Fone = {paises:PAISES, frente:FRENTE, ler:ler, bonito:bonito, acha:acha};
})(typeof window!=="undefined" ? window : globalThis);
