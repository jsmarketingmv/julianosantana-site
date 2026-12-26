/* O retrato em PDF: uma página A4 desenhada aqui mesmo, no aparelho da pessoa. Nada é enviado para fora. */
(function(){
  var W=1240, H=1754, M=92, CLARO="#FBF5EA", SUAVE="#d9d2c3", BRASA="#FF9A62", LARANJA="#F26522", FUNDO="#0b1416";
  var SERIFA="Fraunces, Georgia, serif", SANS='"Plus Jakarta Sans", system-ui, sans-serif';
  var COR={forca:"#A9D46F", firme:"#9AD4E6", constru:"#F2C25E", cego:"#FF9A62"};

  function foto(src){return new Promise(function(ok){var i=new Image();i.onload=function(){ok(i);};i.onerror=function(){ok(null);};i.src=src;});}
  function fontes(){
    if(!document.fonts) return Promise.resolve();
    return Promise.all(["200 80px Fraunces","300 40px Fraunces","400 30px Fraunces","600 60px Fraunces","italic 300 40px Fraunces",'400 24px "Plus Jakarta Sans"','600 24px "Plus Jakarta Sans"'].map(function(f){return document.fonts.load(f,"Ação");})).catch(function(){});
  }

  function desenha(d, img){
    var c=document.createElement("canvas"); c.width=W; c.height=H;
    var g=c.getContext("2d"), y;
    function t(txt,x,y,fonte,cor,al,esp){g.font=fonte;g.fillStyle=cor;g.textAlign=al||"left";if("letterSpacing" in g)g.letterSpacing=(esp||0)+"px";g.fillText(txt,x,y);}
    function linhas(txt,larg,fonte){
      g.font=fonte; if("letterSpacing" in g)g.letterSpacing="0px";
      var out=[],l=""; txt.split(/\s+/).forEach(function(p){var n=l?l+" "+p:p; if(l&&g.measureText(n).width>larg){out.push(l);l=p;}else l=n;}); if(l)out.push(l); return out;
    }
    function bloco(txt,x,y,larg,fonte,cor,alt){linhas(txt,larg,fonte).forEach(function(l){t(l,x,y,fonte,cor);y+=alt;});return y;}
    function caixa(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}

    g.fillStyle=FUNDO; g.fillRect(0,0,W,H);
    if(img){var fh=820, e=Math.max(W/img.width,fh/img.height); g.globalAlpha=.6; g.drawImage(img,(W-img.width*e)/2,(fh-img.height*e)/2,img.width*e,img.height*e); g.globalAlpha=1; g.fillStyle=FUNDO; g.fillRect(0,fh,W,H);}
    var v=g.createLinearGradient(0,0,0,820); v.addColorStop(0,"rgba(11,20,22,.62)"); v.addColorStop(.45,"rgba(11,20,22,.45)"); v.addColorStop(1,FUNDO); g.fillStyle=v; g.fillRect(0,0,W,822);

    // assinatura: o símbolo, a filosofia e o autor
    t("R",M+38,132,"600 66px "+SERIFA,LARANJA); t("A",M,126,"600 66px "+SERIFA,CLARO);
    t("Ação & Reação",M+112,104,"400 34px "+SERIFA,CLARO); t("por Juliano Sant'Ana",M+112,138,"400 23px "+SANS,SUAVE);
    t(d.data,W-M,104,"400 23px "+SANS,SUAVE,"right");

    t("O retrato da caminhada de",M,262,"400 27px "+SANS,"#ffd2b8");
    var tam=104; do{g.font="200 "+tam+"px "+SERIFA; if("letterSpacing" in g)g.letterSpacing="-3px"; tam-=4;}while(g.measureText(d.nome).width>W-2*M&&tam>44);
    t(d.nome,M,362,"200 "+tam+"px "+SERIFA,CLARO,"left",-3);

    // a montanha da pessoa, com as linhas que já estão na tela
    var tom=g.createLinearGradient(0,0,600,0); tom.addColorStop(.35,CLARO); tom.addColorStop(.65,LARANJA);
    g.save(); g.translate(0,408); g.scale(W/600,1.42); g.strokeStyle=tom; g.lineJoin="round";
    d.montanha.forEach(function(p){g.globalAlpha=p.o; g.lineWidth=1.25; g.stroke(new Path2D(p.d));}); g.restore(); g.globalAlpha=1;

    // as duas notas
    [["Ação",d.acao,M,"left",CLARO],["Reação",d.reacao,W-M,"right",BRASA]].forEach(function(n){
      t(n[0],n[2],790,"400 27px "+SANS,n[4],n[3]); t(n[1].nota,n[2],912,"200 132px "+SERIFA,n[4],n[3],-5); t(n[1].faixa,n[2],970,"600 24px "+SANS,COR[n[1].k],n[3]);
    });

    // a leitura
    g.fillStyle="rgba(251,245,234,.22)"; g.fillRect(M,1002,W-2*M,1.5);
    var tt=42; do{tt-=1; g.font="300 "+tt+"px "+SERIFA;}while(g.measureText(d.titulo).width>W-2*M&&tt>28);
    y=bloco(d.titulo,M,1060,W-2*M,"300 "+tt+"px "+SERIFA,CLARO,48);
    y=bloco(d.texto,M,y+2,W-2*M,"400 23px "+SANS,SUAVE,34);

    // os seis pilares: ação à esquerda, reação à direita
    var cw=(W-2*M-64)/2, py=Math.max(y+42,1260);
    d.pilares.forEach(function(p,i){
      var x=M+(i>2?cw+64:0), l=py+(i%3)*76;
      t(p.nome,x,l,"400 31px "+SERIFA,CLARO); var nw=g.measureText(p.nome).width;
      t(p.faixa,x+nw+16,l,"400 19px "+SANS,COR[p.k]); t(p.nota,x+cw,l,"400 31px "+SERIFA,CLARO,"right");
      g.fillStyle="rgba(251,245,234,.2)"; g.fillRect(x,l+16,cw,5); g.fillStyle=COR[p.k]; g.fillRect(x,l+16,cw*p.v/10,5);
    });

    // o orgulho e o próximo passo
    var by=py+3*76-24, bh=122;
    [["O que já te sustenta",d.forte,COR.forca],["Onde dar o próximo passo",d.fraco,BRASA]].forEach(function(b,i){
      var x=M+(i?cw+64:0); caixa(x,by,cw,bh,24); g.fillStyle="rgba(38,56,66,.62)"; g.fill(); g.strokeStyle="rgba(251,245,234,.2)"; g.lineWidth=1.5; g.stroke();
      t(b[0],x+30,by+44,"400 21px "+SANS,SUAVE); t(b[1],x+30,by+91,"400 36px "+SERIFA,b[2]);
    });

    // rodapé
    t("Toda ação gera uma reação.",M,H-62,"italic 300 34px "+SERIFA,BRASA);
    t("Faça o seu em julianosantana.com.br/diagnostico/fast",W-M,H-64,"400 21px "+SANS,CLARO,"right");
    return {canvas:c, fim:by+bh};
  }

  // PDF de uma página com a imagem dentro e o endereço clicável
  function pdf(jpg){
    var enc=new TextEncoder(), partes=[], pos=[], n=0, PW=595.28, PH=841.89, e=PW/W;
    function poe(x){var b=typeof x==="string"?enc.encode(x):x; partes.push(b); n+=b.length;}
    function obj(i,txt){pos[i]=n; poe(i+" 0 obj\n"+txt+"\nendobj\n");}
    poe("%PDF-1.4\n"); poe(new Uint8Array([37,226,227,207,211,10]));
    obj(1,"<</Type/Catalog/Pages 2 0 R/Lang(pt-BR)>>"); obj(2,"<</Type/Pages/Kids[3 0 R]/Count 1>>");
    obj(3,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+PW+" "+PH+"]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R/Annots[6 0 R]>>");
    pos[4]=n; poe("4 0 obj\n<</Type/XObject/Subtype/Image/Width "+W+"/Height "+H+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+jpg.length+">>\nstream\n"); poe(jpg); poe("\nendstream\nendobj\n");
    var s="q "+PW+" 0 0 "+PH+" 0 0 cm /I Do Q"; obj(5,"<</Length "+s.length+">>\nstream\n"+s+"\nendstream");
    obj(6,"<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect["+[(W-M-560)*e,40*e,(W-M)*e,100*e].map(function(x){return x.toFixed(1);}).join(" ")+"]/A<</S/URI/URI(https://www.julianosantana.com.br/diagnostico/fast/)>>>>");
    obj(7,"<</Title(Diagnostico Acao e Reacao)/Author(Juliano Sant'Ana)>>");
    var x=n; poe("xref\n0 8\n0000000000 65535 f \n"); for(var i=1;i<8;i++) poe(String(pos[i]).padStart(10,"0")+" 00000 n \n");
    poe("trailer\n<</Size 8/Root 1 0 R/Info 7 0 R>>\nstartxref\n"+x+"\n%%EOF");
    return new Blob(partes,{type:"application/pdf"});
  }

  window.Retrato={gera:function(d){
    return Promise.all([foto("/assets/home/fotos/alpes.jpg"),fontes()]).then(function(r){
      var f=desenha(d,r[0]), url=f.canvas.toDataURL("image/jpeg",.9), b=atob(url.split(",")[1]), a=new Uint8Array(b.length);
      for(var i=0;i<b.length;i++) a[i]=b.charCodeAt(i);
      var nome="Retrato Acao e Reacao "+d.nome.normalize("NFD").replace(/[^\w ]/g,"").trim().slice(0,40)+".pdf";
      return {imagem:url, fim:f.fim, arquivo:new File([pdf(a)],nome,{type:"application/pdf"})};
    });
  }};
})();
