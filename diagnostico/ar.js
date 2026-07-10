(function(){
  "use strict";

  var PILARES = [
    {side:"acao", name:"Atitude", icon:"ic-atitude", explain:"Atitude é movimento e coragem. É se permitir andar mesmo sem todas as respostas, com margem pra errar e sabedoria pra corrigir a rota no caminho. Ninguém começa pronto, a gente fica pronto caminhando.",
      qs:["Quando vejo uma oportunidade, eu ajo antes de ter todas as garantias.","Não fico esperando o momento perfeito pra dar o primeiro passo.","Prefiro uma decisão imperfeita hoje a uma decisão perfeita que nunca chega."]},
    {side:"acao", name:"Verdade", icon:"ic-verdade", explain:"Verdade é enxergar seu negócio como ele realmente é, com carinho e sem se enganar. No começo pode incomodar, mas é nesse chão honesto que tudo que é firme se constrói.",
      qs:["Eu encaro os números e a real do meu negócio, mesmo quando doem.","Prometo pro meu cliente só aquilo que consigo entregar de verdade.","Sei exatamente onde meu negócio está travando neste momento."]},
    {side:"acao", name:"Resiliência", icon:"ic-resiliencia", explain:"Resiliência é seguir quando a trilha aperta. Todo caminho que vale a pena tem subida, e cansar faz parte. O que conta é ter fôlego pra continuar no seu ritmo, um passo de cada vez.",
      qs:["Quando o caminho aperta, eu adapto a rota em vez de parar.","Já levei quedas no negócio e continuei mesmo assim.","Mantenho o ritmo mesmo quando os resultados demoram a aparecer."]},
    {side:"reacao", name:"Empatia", icon:"ic-empatia", explain:"Empatia é sentir quem está do outro lado. Quando você entende de verdade a dor e o desejo de quem compra, o mercado responde, porque as pessoas percebem na hora quando são vistas.",
      qs:["Eu sei, de verdade, por que meu cliente compra de mim.","Consigo enxergar minha oferta pelos olhos de quem paga por ela.","Escuto meu cliente mais do que falo da minha solução."]},
    {side:"reacao", name:"Confiança", icon:"ic-confianca", explain:"Confiança se constrói devagar, uma entrega de cada vez. Ela não vem de promessa bonita, vem da constância de quem cumpre o combinado. E cada vez que você cumpre, ela cresce.",
      qs:["Meus clientes confiam em mim pela constância, não pela propaganda.","Tenho reputação construída ao longo do tempo, não de uma campanha.","As pessoas sabem exatamente o que esperar quando fecham comigo."]},
    {side:"reacao", name:"Fidelidade", icon:"ic-fidelidade", explain:"Fidelidade é quando o cliente volta porque teve resultado, e ainda leva seu nome adiante. É a prova mais bonita de que o seu trabalho tocou alguém de verdade.",
      qs:["Boa parte da minha receita vem de quem já é cliente e volta.","As pessoas me indicam porque tiveram resultado, não só porque gostaram.","Meus clientes voltam sem eu precisar puxar com desconto."]}
  ];

  var SCALE = [
    {v:0,   t:"Discordo<br>total"},
    {v:2.5, t:"Discordo"},
    {v:5,   t:"Mais ou<br>menos"},
    {v:7.5, t:"Concordo"},
    {v:10,  t:"Concordo<br>total"}
  ];

  var WHATSAPP = "5547984079480";
  var GRUPO_LINK = "https://chat.whatsapp.com/ECQvwH1c3uTA94Js3yWiKX?s=cl&p=i&ilr=0";

  var lead = {nome:"", email:"", wpp:""};
  var answers = PILARES.map(function(){return [null,null,null];});
  var current = 0;
  var isSubmitting = false;

  var el = function(id){return document.getElementById(id);};

  function show(id){
    var allSteps = document.querySelectorAll(".step");
    allSteps.forEach(function(s){s.hidden=true;});
    var s = el(id); s.hidden=false;
    s.classList.remove("step");void s.offsetWidth;s.classList.add("step");
    window.scrollTo({top:0,behavior:"smooth"});
  }

  function band(s){
    if(s>=8) return {k:"forca", label:"Força de rota"};
    if(s>=6) return {k:"firme", label:"Caminho firme"};
    if(s>=4) return {k:"constru", label:"Em construção"};
    return {k:"cego", label:"Ponto cego"};
  }
  function round1(n){return (Math.round(n*10)/10).toString().replace(".",",");}
  function firstName(){return (lead.nome||"").trim().split(/\s+/)[0];}

  function validId(){
    var nome = el("in-nome").value.trim();
    var email = el("in-email").value.trim();
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return nome.length>=2 && okEmail;
  }
  function updateId(){el("id-next").disabled = !validId();}
  ["in-nome","in-email","in-wpp"].forEach(function(id){el(id).addEventListener("input",updateId);});

  function renderPilar(i){
    var p = PILARES[i];
    el("pilar-idx").textContent = i+1;
    el("progress-fill").style.width = (i/6*100)+"%";
    var sideClass = p.side==="acao"?"side-acao":"side-reacao";
    var sideLabel = p.side==="acao"?"Ação · o que você provoca":"Reação · o que o mundo devolve";
    var qClass = p.side==="acao"?"acao-q":"reacao-q";

    var html = ''+
      '<span class="side-tag '+sideClass+'"><span class="dot"></span>'+sideLabel+'</span>'+
      '<div class="pilar-intro '+p.side+'">'+
        '<div class="pilar-icon"><svg viewBox="0 0 24 24"><use href="#'+p.icon+'"></use></svg></div>'+
        '<div class="txt">'+
          '<div class="pilar-head"><span class="pilar-num">0'+(i+1)+'</span><span class="pilar-name">'+p.name+'</span></div>'+
          '<p class="pilar-explain">'+p.explain+'</p>'+
        '</div>'+
      '</div>';

    p.qs.forEach(function(q,qi){
      html += '<div class="q '+qClass+'" data-q="'+qi+'"><p class="q-text">'+q+'</p><div class="scale" role="group" aria-label="'+q+'">';
      SCALE.forEach(function(sc){
        var pressed = answers[i][qi]===sc.v?'true':'false';
        html += '<button type="button" data-v="'+sc.v+'" aria-pressed="'+pressed+'">'+sc.t+'</button>';
      });
      html += '</div></div>';
    });
    el("quiz-body").innerHTML = html;

    el("quiz-body").querySelectorAll(".q").forEach(function(g){
      var qi = parseInt(g.getAttribute("data-q"),10);
      g.querySelectorAll(".scale button").forEach(function(b){
        b.addEventListener("click",function(){
          answers[i][qi]=parseFloat(b.getAttribute("data-v"));
          g.querySelectorAll(".scale button").forEach(function(x){x.setAttribute("aria-pressed","false");});
          b.setAttribute("aria-pressed","true");
          updateNext();
        });
      });
    });
    el("back-btn").textContent = i===0 ? "Voltar" : "Voltar";
    el("next-btn").textContent = i===5 ? "Ver meu laudo" : "Continuar";
    updateNext();
  }
  function complete(i){return answers[i].every(function(v){return v!==null;});}
  function updateNext(){el("next-btn").disabled = !complete(current);}
  function pilarScore(i){return (answers[i][0]+answers[i][1]+answers[i][2])/3;}

  function computeLaudo(){
    var acao = (pilarScore(0)+pilarScore(1)+pilarScore(2))/3;
    var reacao = (pilarScore(3)+pilarScore(4)+pilarScore(5))/3;
    el("score-acao").innerHTML = round1(acao)+'<small>/10</small>';
    el("score-reacao").innerHTML = round1(reacao)+'<small>/10</small>';
    el("band-acao").textContent = band(acao).label;
    el("band-reacao").textContent = band(reacao).label;

    var nome = firstName();
    var pre = nome ? nome+", " : "";
    var gap = acao - reacao;
    var eyebrow, title, body;
    if(gap > 1.5){
      eyebrow="Ação na frente da reação";
      title=pre+"você provoca muito, mas colhe menos do que merece.";
      body="Você tem atitude, encara a verdade e não desiste fácil, isso é força de verdade. Só que o mercado ainda não te responde na mesma altura. Esse tipo de distância costuma estar do lado da reação: em como o seu cliente entende, confia e volta. A base já existe. O que falta é fazer as pessoas sentirem o valor do que você entrega.";
    } else if(gap < -1.5){
      eyebrow="Reação na frente da ação";
      title=pre+"o mercado te responde bem, mas você provoca de menos.";
      body="Você tem empatia, confiança e gente por perto, esse é um bom terreno. Mas hoje é a reação que sustenta o negócio, enquanto a ação ficou pra trás. Falta um pouco de atitude pra provocar mais movimento, verdade pra enxergar o cenário sem filtro e resiliência pra manter o ritmo. Você tem mais potencial do que está colocando pra fora.";
    } else {
      eyebrow="Ação e reação em equilíbrio";
      title=pre+"você está equilibrado, e isso é raro. Agora o foco é o seu pilar mais fraco.";
      body="A sua ação e a sua reação caminham juntas, e poucas pessoas conseguem isso. Quando os dois lados estão nivelados, o crescimento não vem de forçar mais de um lado só. Vem de cuidar do pilar que hoje está mais frágil, porque é ele que segura o resto.";
    }
    el("reading-eyebrow").textContent = eyebrow;
    el("reading-title").textContent = title;
    el("reading-body").textContent = body;

    var weakIdx=0, weakVal=99;
    PILARES.forEach(function(p,i){var s=pilarScore(i);if(s<weakVal){weakVal=s;weakIdx=i;}});
    el("reading-weak").innerHTML = 'Pilar mais frágil hoje: <b>'+PILARES[weakIdx].name+'</b> ('+round1(weakVal)+'/10, '+band(weakVal).label.toLowerCase()+'). É por aqui que a caminhada começa.';

    var barsHtml="";
    PILARES.forEach(function(p,i){
      var s=pilarScore(i), b=band(s);
      barsHtml += '<div class="bar-item">'+
        '<div class="bar-top"><div class="bar-name">'+p.name+'<span>'+(p.side==="acao"?"Ação":"Reação")+'</span></div>'+
        '<div class="bar-right"><span class="bar-band">'+b.label+'</span><span class="bar-val">'+round1(s)+'</span></div></div>'+
        '<div class="bar-track"><div class="bar-fill '+p.side+'" data-w="'+(s*10)+'"></div></div></div>';
    });
    el("bars").innerHTML = barsHtml;

    el("rota-body").textContent = (nome?nome+", ":"")+"esse pré-diagnóstico já aponta onde a sua rota pede atenção. No Diagnóstico Ação & Reação 1:1 eu sento com você, escuto a sua dor e escolho uma ferramenta sob medida pro seu momento pra a gente traçar, juntos, o primeiro trecho da sua caminhada.";

    var msg = "Oi Juliano! Fiz o Autodiagnóstico Ação e Reação e quero conversar com você.\n\n"+
      "Meu pré-diagnóstico:\n"+
      "Ação " + round1(acao) + " (" + band(acao).label + ") · Reação " + round1(reacao) + " (" + band(reacao).label + ")\n"+
      "Pilar mais frágil: " + PILARES[weakIdx].name + " (" + round1(weakVal) + ")\n\n"+
      "Por pilar:\n"+
      "Atitude " + round1(pilarScore(0)) + " · Verdade " + round1(pilarScore(1)) + " · Resiliência " + round1(pilarScore(2)) + "\n"+
      "Empatia " + round1(pilarScore(3)) + " · Confiança " + round1(pilarScore(4)) + " · Fidelidade " + round1(pilarScore(5)) +
      (lead.nome ? ("\n\nSou " + lead.nome + ".") : "");
    el("rota-cta").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);

    var canal = lead.wpp ? ("no WhatsApp <b>"+lead.wpp+"</b>") : ("no e-mail <b>"+lead.email+"</b>");
    el("rota-sent").innerHTML = "Ao tocar, seu WhatsApp abre com o pré-diagnóstico já preenchido pra você me chamar. O laudo completo também chega "+canal+", com o convite do grupo junto.";

    show("step-laudo");
    el("progress-fill").style.width="100%";
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      el("bars").querySelectorAll(".bar-fill").forEach(function(b){b.style.width=b.getAttribute("data-w")+"%";});
    });});

    submitToBrevo(acao, reacao, weakIdx, weakVal);
  }

  function submitToBrevo(acao, reacao, weakIdx, weakVal){
    if(isSubmitting) return;
    isSubmitting = true;

    var payload = {
      nome: lead.nome,
      email: lead.email,
      whatsapp: lead.wpp,
      acao: Math.round(acao*10)/10,
      reacao: Math.round(reacao*10)/10,
      atitude: Math.round(pilarScore(0)*10)/10,
      verdade: Math.round(pilarScore(1)*10)/10,
      resiliencia: Math.round(pilarScore(2)*10)/10,
      empatia: Math.round(pilarScore(3)*10)/10,
      confianca: Math.round(pilarScore(4)*10)/10,
      fidelidade: Math.round(pilarScore(5)*10)/10,
      pilar_fraco: PILARES[weakIdx].name,
      nota_fraco: Math.round(weakVal*10)/10
    };

    fetch("/api/diagnostico", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    }).catch(function(err){
      console.error("Erro ao enviar:", err);
    });
  }

  document.addEventListener("DOMContentLoaded", function(){
    el("start-btn").addEventListener("click",function(){show("step-id");setTimeout(function(){el("in-nome").focus();},60);});
    el("id-back").addEventListener("click",function(){show("step-intro");});
    el("id-next").addEventListener("click",function(){
      if(!validId())return;
      lead.nome=el("in-nome").value.trim();
      lead.email=el("in-email").value.trim();
      lead.wpp=el("in-wpp").value.trim();
      current=0;renderPilar(0);show("step-quiz");
    });
    el("next-btn").addEventListener("click",function(){
      if(current===5){computeLaudo();return;}
      current++;renderPilar(current);window.scrollTo({top:0,behavior:"smooth"});
    });
    el("back-btn").addEventListener("click",function(){
      if(current===0){show("step-id");return;}
      current--;renderPilar(current);window.scrollTo({top:0,behavior:"smooth"});
    });
    el("group-btn").addEventListener("click",function(){
      window.open(GRUPO_LINK, "_blank");
      el("group-btn").textContent="Boa, "+(firstName()||"peregrino")+"! O convite do grupo vai junto com o seu laudo.";
      el("group-btn").disabled=true;
    });
    el("restart-btn").addEventListener("click",function(){
      answers=PILARES.map(function(){return [null,null,null];});
      current=0;
      el("rota-cta").href="#";
      el("group-btn").disabled=false;el("group-btn").innerHTML="Entra no grupo Ação &amp; Reação e caminha comigo &rarr;";
      isSubmitting=false;
      show("step-intro");
    });
  });
})();
