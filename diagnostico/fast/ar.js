(function(){
  "use strict";

  // Os 6 pilares da filosofia Ação & Reação: 3 perguntas de comportamento + 1 sobre IA em cada.
  var PILARES = [
    {side:"acao", name:"Atitude", icon:"ic-atitude", explain:"Atitude é movimento e coragem. É se permitir andar mesmo sem ter todas as respostas, com espaço para errar e sabedoria para corrigir a rota no caminho. Ninguém começa pronto: a gente fica pronto caminhando.",
      qs:["Quando vejo uma oportunidade, consigo agir mesmo sem ter todas as garantias.","Não fico esperando o momento perfeito para dar o primeiro passo.","Prefiro uma decisão imperfeita hoje a uma decisão perfeita que nunca chega."],
      iaQ:"Vejo a IA mais como uma oportunidade de crescer do que como uma ameaça."},
    {side:"acao", name:"Verdade", icon:"ic-verdade", explain:"Verdade é olhar para o seu momento como ele realmente é, com carinho e sem se enganar. Às vezes incomoda um pouco, mas é nesse chão honesto que tudo o que é firme se constrói.",
      qs:["Consigo olhar os números e a realidade do meu trabalho, mesmo quando incomodam.","Prometo só aquilo que consigo entregar de verdade.","Sei onde o meu trabalho está travando neste momento."],
      iaQ:"Tenho clareza de como a IA já está mudando a minha área."},
    {side:"acao", name:"Resiliência", icon:"ic-resiliencia", explain:"Resiliência é seguir quando a trilha aperta. Todo caminho que vale a pena tem subida, e cansar faz parte. O que conta é ter fôlego para continuar no seu ritmo, um passo de cada vez.",
      qs:["Quando o caminho aperta, ajusto a rota em vez de parar.","Já caí algumas vezes e encontrei forças para continuar.","Mantenho o ritmo mesmo quando os resultados demoram a aparecer."],
      iaQ:"Mesmo sem entender tudo de IA, sigo testando e aprendendo no meu ritmo."},
    {side:"reacao", name:"Empatia", icon:"ic-empatia", explain:"Empatia é sentir quem está do outro lado. Quando você entende de verdade a dor e o desejo de quem está com você, o mundo responde, porque as pessoas percebem na hora quando são vistas.",
      qs:["Sei, de verdade, por que as pessoas escolhem trabalhar comigo.","Consigo enxergar o que eu ofereço pelos olhos de quem recebe.","Escuto mais do que falo sobre o que eu faço."],
      iaQ:"Percebo o que as pessoas passaram a esperar de mim agora que a IA faz parte do dia a dia delas."},
    {side:"reacao", name:"Confiança", icon:"ic-confianca", explain:"Confiança se constrói devagar, uma entrega de cada vez. Ela não vem de promessa bonita, vem da constância de quem cumpre o combinado. E cada vez que você cumpre, ela cresce.",
      qs:["As pessoas confiam em mim pela constância, não pela propaganda.","Minha reputação foi construída com o tempo, entrega por entrega.","Quem trabalha comigo sabe exatamente o que esperar."],
      iaQ:"Uso a IA sem perder a minha voz e a confiança de quem me acompanha."},
    {side:"reacao", name:"Fidelidade", icon:"ic-fidelidade", explain:"Fidelidade é quando a pessoa volta porque teve resultado, e ainda leva o seu nome adiante. É a prova mais bonita de que o seu trabalho tocou alguém de verdade.",
      qs:["Boa parte de quem trabalha comigo volta a trabalhar comigo.","As pessoas me indicam porque tiveram resultado, não só porque gostaram.","Quem volta, volta pelo valor, e não por causa de desconto."],
      iaQ:"Mesmo com tanta oferta por aí, as pessoas continuam escolhendo voltar para mim."}
  ];

  var SCALE = [
    {v:0,   t:"Nada a ver<br>comigo"},
    {v:2.5, t:"Pouco"},
    {v:5,   t:"Às vezes"},
    {v:7.5, t:"Bastante"},
    {v:10,  t:"Tudo a ver<br>comigo"}
  ];

  var GRUPO_LINK = "https://chat.whatsapp.com/ECQvwH1c3uTA94Js3yWiKX?s=cl&p=i&ilr=0";
  var MENTORIA_LINK = "/?assunto=mentoria#contato";

  var lead = {nome:"", email:"", wpp:""};
  var answers = PILARES.map(function(){return [null,null,null];});
  var iaAnswers = PILARES.map(function(){return null;});
  var current = 0;
  var isSubmitting = false;

  var el = function(id){return document.getElementById(id);};

  // a paisagem acompanha a caminhada: um lugar para cada etapa, do amanhecer às estrelas
  var CEU = {"step-intro":"sol", "step-id":"sol", "step-laudo":"alpes"};
  var CEU_PILAR = ["alpes","vale","paine","camadas","cimas","estrelas"];
  function ceu(nome){
    var c = el("ceu"), i = c.querySelector('[data-ceu="'+nome+'"]');
    if(!i){
      i = document.createElement("i"); i.setAttribute("data-ceu", nome);
      i.style.setProperty("--d", "url(/assets/home/fotos/"+nome+".jpg)");
      i.style.setProperty("--m", "url(/assets/home/fotos/"+nome+"-m.jpg)");
      c.appendChild(i); void i.offsetWidth;
    }
    c.querySelectorAll("i").forEach(function(x){x.classList.toggle("on", x===i);});
  }
  function topo(){
    window.scrollTo({top:0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }

  // as seis notas desenham a montanha da pessoa, igual à amostra da home
  function serra(){
    var notas = PILARES.map(function(_,i){return pilarScore(i);}), g = document.querySelector("#serra g"), N = 13, h = "";
    function alt(x){
      var m = 0;
      notas.forEach(function(v,i){ m = Math.max(m, (14+v*16.5)*Math.max(0, 1-Math.abs(x-60-i*96)/(62+(i*37%26)))); });
      return m + 5*Math.sin(x*.11) + 4*Math.sin(x*.23+1) + 2.4*Math.sin(x*.61);
    }
    for(var k=0;k<N;k++){
      var d = "";
      for(var x=0;x<=600;x+=6) d += (d?"L":"M")+x+" "+(200-alt(x+k*2.2)*(1-k*.055)+k*2.3).toFixed(1);
      h += '<path d="'+d+'" style="opacity:'+(k ? .5*(1-k/N) : 1)+'"/>';
    }
    g.innerHTML = h;
  }

  function show(id){
    document.querySelectorAll(".step").forEach(function(s){s.hidden=true;});
    var s = el(id); s.hidden=false;
    s.classList.remove("step");void s.offsetWidth;s.classList.add("step");
    if(id!=="step-quiz") ceu(CEU[id]);
    topo();
  }

  function band(s){
    if(s>=8) return {k:"forca", label:"Força de rota"};
    if(s>=6) return {k:"firme", label:"Caminho firme"};
    if(s>=4) return {k:"constru", label:"Em construção"};
    return {k:"cego", label:"Pede cuidado"};
  }
  function round1(n){return (Math.round(n*10)/10).toString().replace(".",",");}
  function firstName(){return (lead.nome||"").trim().split(/\s+/)[0];}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

  function validId(){
    var nome = el("in-nome").value.trim();
    var email = el("in-email").value.trim();
    return nome.length>=2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function updateId(){el("id-next").disabled = !validId();}
  ["in-nome","in-email","in-wpp"].forEach(function(id){el(id).addEventListener("input",updateId);});

  function escala(pressedV, label){
    var h = '<div class="escala" role="group" aria-label="'+esc(label)+'">';
    SCALE.forEach(function(sc){
      h += '<button type="button" data-v="'+sc.v+'" aria-pressed="'+(pressedV===sc.v?'true':'false')+'">'+sc.t+'</button>';
    });
    return h + '</div>';
  }

  function renderPilar(i){
    var p = PILARES[i];
    ceu(CEU_PILAR[i]);
    el("pilar-idx").textContent = i+1;
    el("progress-fill").style.width = (i/6*100)+"%";
    var ladoTxt = p.side==="acao" ? "Ação · o que você provoca" : "Reação · o que o mundo devolve";

    var html = '<span class="lado '+p.side+'"><i></i>'+ladoTxt+'</span>'+
      '<div class="pilar '+p.side+'">'+
        '<div class="ic"><svg viewBox="0 0 24 24"><use href="#'+p.icon+'"></use></svg></div>'+
        '<div><span class="num">0'+(i+1)+'</span><h3>'+p.name+'</h3><p>'+p.explain+'</p></div>'+
      '</div>'+
      '<div class="vidro"><p class="grupo">Sobre o seu jeito de caminhar</p>';

    p.qs.forEach(function(q,qi){
      html += '<div class="q '+p.side+'" data-q="'+qi+'"><p>'+q+'</p>'+escala(answers[i][qi], q)+'</div>';
    });
    html += '<p class="grupo ia">Sobre a IA no seu caminho</p>'+
      '<div class="q '+p.side+'" data-q="ia"><p>'+p.iaQ+'</p>'+escala(iaAnswers[i], p.iaQ)+'</div></div>';

    el("quiz-body").innerHTML = html;

    el("quiz-body").querySelectorAll(".q").forEach(function(g){
      var qAttr = g.getAttribute("data-q");
      g.querySelectorAll(".escala button").forEach(function(b){
        b.addEventListener("click",function(){
          var v = parseFloat(b.getAttribute("data-v"));
          if(qAttr==="ia"){ iaAnswers[i]=v; } else { answers[i][parseInt(qAttr,10)]=v; }
          g.querySelectorAll(".escala button").forEach(function(x){x.setAttribute("aria-pressed","false");});
          b.setAttribute("aria-pressed","true");
          updateNext();
        });
      });
    });
    el("next-btn").textContent = i===5 ? "Ver o meu resultado" : "Continuar";
    updateNext();
  }
  function complete(i){return answers[i].every(function(v){return v!==null;}) && iaAnswers[i]!==null;}
  function updateNext(){el("next-btn").disabled = !complete(current);}
  function pilarScore(i){return (answers[i][0]+answers[i][1]+answers[i][2])/3;}
  function iaIndex(){
    var sum=0;
    for(var i=0;i<iaAnswers.length;i++) sum+=iaAnswers[i];
    return sum/iaAnswers.length;
  }

  function computeLaudo(){
    var acao = (pilarScore(0)+pilarScore(1)+pilarScore(2))/3;
    var reacao = (pilarScore(3)+pilarScore(4)+pilarScore(5))/3;
    el("score-acao").innerHTML = round1(acao)+'<small>/10</small>';
    el("score-reacao").innerHTML = round1(reacao)+'<small>/10</small>';
    el("band-acao").textContent = band(acao).label;
    el("band-reacao").textContent = band(reacao).label;

    var nome = firstName();
    var pre = nome ? nome+", " : "";
    if(nome) el("laudo-titulo").innerHTML = esc(nome)+', aqui está a verdade do seu <span class="laranja">caminho.</span>';

    var gap = acao - reacao;
    var eyebrow, title, body;
    if(gap > 1.5){
      eyebrow="A sua ação está na frente";
      title=pre+"você planta muito, e merece colher mais.";
      body="Você tem atitude, olha a realidade de frente e não desiste fácil. Isso é força de verdade. Só que o mundo ainda não te responde na mesma altura. Quando acontece essa distância, o cuidado costuma estar do lado da reação: em como as pessoas entendem, confiam e voltam. A base já existe. Agora é ajudar as pessoas a sentirem o valor do que você entrega.";
    } else if(gap < -1.5){
      eyebrow="A sua reação está na frente";
      title=pre+"as pessoas te respondem bem, e você pode provocar ainda mais.";
      body="Você tem empatia, confiança e gente por perto. Esse é um terreno bonito. Hoje é a reação que sustenta o seu caminho, enquanto a ação ficou um pouco para trás. Um pouco mais de atitude para provocar movimento, de verdade para enxergar o cenário sem filtro e de resiliência para manter o ritmo, e você coloca para fora todo o potencial que já tem.";
    } else {
      eyebrow="Ação e reação em equilíbrio";
      title=pre+"você está em equilíbrio, e isso é raro.";
      body="A sua ação e a sua reação caminham juntas, e pouca gente consegue isso. Quando os dois lados estão nivelados, o próximo passo não é forçar mais um lado só. É cuidar do pilar que hoje está mais frágil, porque é ele que segura o resto.";
    }
    el("reading-eyebrow").textContent = eyebrow;
    el("reading-title").textContent = title;
    el("reading-body").textContent = body;

    var weakIdx=0, weakVal=99;
    PILARES.forEach(function(p,i){var s=pilarScore(i);if(s<weakVal){weakVal=s;weakIdx=i;}});
    var weakName = PILARES[weakIdx].name;
    el("reading-weak").innerHTML = 'O pilar que mais pede cuidado agora é <b>'+weakName+'</b> ('+round1(weakVal)+' de 10, '+band(weakVal).label.toLowerCase()+'). É um ótimo lugar para começar.';

    var barsHtml="";
    PILARES.forEach(function(p,i){
      var s=pilarScore(i), b=band(s);
      barsHtml += '<div>'+
        '<div class="barra-topo"><div class="barra-nome">'+p.name+'<span>'+(p.side==="acao"?"Ação":"Reação")+'</span></div>'+
        '<div class="barra-dir"><span class="barra-faixa">'+b.label+'</span><span class="barra-val">'+round1(s)+'</span></div></div>'+
        '<div class="barra-trilha"><i class="'+p.side+'" data-w="'+(s*10)+'"></i></div></div>';
    });
    el("bars").innerHTML = barsHtml;

    var ia = iaIndex();
    var iaBand = band(ia);
    el("ia-score").innerHTML = round1(ia)+'<small>/10</small>';
    el("ia-band").textContent = iaBand.label;
    var iaTitle, iaBody;
    if(iaBand.k==="forca"){
      iaTitle=pre+"você já caminha lado a lado com a IA.";
      iaBody="A IA virou ferramenta no seu dia a dia, e não motivo de medo. É uma postura rara, e é ela que separa quem conduz a mudança de quem só corre atrás.";
    } else if(iaBand.k==="firme"){
      iaTitle=pre+"você já usa a IA a seu favor, e dá para ir mais longe.";
      iaBody="Você não está de fora dessa mudança: já testa, já usa, já entende o valor. O próximo passo é transformar isso em rotina, e não em exceção.";
    } else if(iaBand.k==="constru"){
      iaTitle=pre+"a IA ainda é mais dúvida do que ferramenta para você.";
      iaBody="E tudo bem, isso também é ponto de partida. Ninguém nasce pronto para essa mudança, e ainda dá tempo de entrar no jogo com calma e do seu jeito.";
    } else {
      iaTitle=pre+"a IA ainda não faz parte do seu caminho.";
      iaBody="Ela já está mudando o terreno em que você pisa, mas não precisa assustar. Você não precisa entender tudo de uma vez. Só precisa dar o primeiro passo.";
    }
    el("ia-title").textContent = iaTitle;
    el("ia-body").textContent = iaBody;

    // funil: a mentoria
    el("rota-body").textContent = pre+"esse retrato já mostra onde o seu caminho pede atenção. Na Mentoria Ação & Reação eu caminho junto com você, como um guia nas trilhas e montanhas: com presença, apoio e uma rota pensada para o seu momento.";
    el("passo-2").textContent = "Uma rota feita para o seu momento, começando por "+weakName+", o pilar que mais pede cuidado hoje.";

    // funil leve: o VIVER, para quem prefere começar no próprio ritmo
    el("viver-ponte").textContent = pre+"se você prefere começar no seu ritmo, o VIVER te acompanha. Uma conversa com o GU.IA, o guia que pergunta, escuta e ajuda você a trabalhar o pilar "+weakName+", um passo de cada vez.";

    var resumo = "Fiz o Diagnóstico Ação & Reação e quero conhecer a mentoria.\n\n"+
      "Ação " + round1(acao) + " (" + band(acao).label + ") · Reação " + round1(reacao) + " (" + band(reacao).label + ")\n"+
      "Pilar que mais pede cuidado: " + weakName + " (" + round1(weakVal) + ")\n"+
      "Você e a IA: " + round1(ia) + " (" + iaBand.label + ")";
    try{ localStorage.setItem("ar-diagnostico", JSON.stringify({nome:lead.nome, email:lead.email, resumo:resumo})); }catch(e){}
    el("rota-cta-mentoria").href = MENTORIA_LINK;

    el("rota-sent").textContent = "Uma cópia do seu resultado está indo para "+lead.email+".";

    serra();
    show("step-laudo");
    el("progress-fill").style.width="100%";
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      el("bars").querySelectorAll(".barra-trilha i").forEach(function(b){b.style.width=b.getAttribute("data-w")+"%";});
    });});

    submitToBrevo(acao, reacao, weakIdx, weakVal, ia);
  }

  // Mesmo envio de antes: grava o contato no Brevo e dispara o e-mail com o resultado.
  function submitToBrevo(acao, reacao, weakIdx, weakVal, ia){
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
      nota_fraco: Math.round(weakVal*10)/10,
      indice_ia: Math.round(ia*10)/10
    };
    fetch("/api/diagnostico", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    }).catch(function(err){ console.error("Erro ao enviar:", err); });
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
      current++;renderPilar(current);topo();
    });
    el("back-btn").addEventListener("click",function(){
      if(current===0){show("step-id");return;}
      current--;renderPilar(current);topo();
    });
    el("group-btn").addEventListener("click",function(e){
      e.preventDefault();
      window.open(GRUPO_LINK, "_blank", "noopener");
    });
    el("restart-btn").addEventListener("click",function(){
      answers=PILARES.map(function(){return [null,null,null];});
      iaAnswers=PILARES.map(function(){return null;});
      current=0;
      isSubmitting=false;
      show("step-intro");
    });
  });
})();
