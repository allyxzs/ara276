// Página do ARA 276: preto/lima financeiro, faixas de preço em barras.
export const PAGINA = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 276 · Freelancers Unidos</title>
<style>
:root{--fundo:#050705;--vidro:rgba(20,26,14,.72);--borda:rgba(163,230,53,.24);
--texto:#f2f7e8;--suave:#93a487;--lima:#a3e635;--lima-escuro:#3f6212}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:var(--texto);
background:radial-gradient(880px 460px at 92% -12%,#22360c 0,transparent 60%),
radial-gradient(620px 380px at -8% 112%,#101a08 0,transparent 55%),var(--fundo);min-height:100vh}
header{display:flex;justify-content:space-between;align-items:center;padding:22px 34px;flex-wrap:wrap;gap:14px}
h1{margin:0;font-size:30px;letter-spacing:-.5px}h1 span{color:var(--lima)}
.sub{color:var(--suave);margin-top:4px}
nav{display:flex;gap:8px}nav button{background:var(--vidro);color:var(--suave);border:1px solid var(--borda);
padding:9px 18px;border-radius:999px;cursor:pointer;font-size:14px}
nav button.ativo{background:var(--lima);color:#16240a;font-weight:700;border-color:var(--lima)}
main{display:grid;grid-template-columns:1.5fr 1fr;gap:20px;padding:6px 34px 34px}
@media(max-width:900px){main{grid-template-columns:1fr}}
.cartao{background:var(--vidro);border:1px solid var(--borda);border-radius:24px;padding:22px;
backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.55)}
.numeros{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:18px}
.numero b{font-size:42px;display:block;line-height:1;font-variant-numeric:tabular-nums}
.numero small{color:var(--suave)}.numero:nth-child(2) b{color:var(--lima)}
.faixa{margin:14px 0}.faixa .topo{display:flex;justify-content:space-between}
.trilho{height:14px;border-radius:7px;background:#1a2013;position:relative;margin-top:8px}
.intervalo{position:absolute;top:0;height:14px;border-radius:7px;background:var(--lima-escuro)}
.mediana{position:absolute;top:-4px;width:6px;height:22px;border-radius:3px;background:var(--lima)}
.linha{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px dashed var(--borda)}
.pontos{color:var(--lima);font-weight:800;font-size:20px;white-space:nowrap;font-variant-numeric:tabular-nums}
.pilula{display:inline-block;background:rgba(163,230,53,.1);color:var(--lima);
border:1px solid rgba(163,230,53,.35);border-radius:999px;padding:2px 10px;font-size:12px;margin:2px 2px 0 0}
.ressalva{background:rgba(163,230,53,.07);border:1px solid var(--borda);border-radius:16px;
padding:12px 16px;color:var(--suave);font-size:13px}
textarea{width:100%;min-height:120px;background:rgba(4,7,3,.85);color:var(--texto);
border:1px solid var(--borda);border-radius:16px;padding:12px;font-family:ui-monospace,monospace;font-size:12px}
button.acao{background:linear-gradient(90deg,var(--lima),#65a30d);color:#16240a;border:0;font-weight:800;
padding:12px 22px;border-radius:999px;cursor:pointer;margin-top:12px}
pre{white-space:pre-wrap;color:var(--suave);font-size:12px;max-height:280px;overflow:auto}
.rodape{color:var(--suave);padding:0 34px 26px;font-size:13px}
</style></head><body>
<header><div><h1>ARA 276 · Freelancers <span>Unidos</span></h1>
<div class="sub">Indicações, faixas de preço e apoio entre autônomos — rede local.</div></div>
<nav><button class="ativo">Preços</button><button>Indicações</button><button>Apoio</button></nav></header>
<main>
<section class="cartao">
<div class="numeros">
<div class="numero"><b id="n-total">10</b><small>freelancers fictícios</small></div>
<div class="numero"><b id="n-disp">9</b><small>disponíveis agora</small></div>
<div class="numero"><b id="n-pedidos">4</b><small>pedidos de indicação</small></div></div>
<h2>Faixas de preço da rede (R$/hora)</h2>
<div id="faixas"></div>
<p class="ressalva">Ressalva: preços fictícios na demo; na sua lista, a faixa é
calculada só das amostras da rede (mínimo, quartis e mediana) — referência
interna entre colegas, não pesquisa de mercado nem recomendação de preço.</p>
</section>
<section class="cartao"><h2>Indicações</h2><div id="indicacoes"></div>
<h2>Sua rede</h2>
<p class="sub">Cole um JSON <code>{"freelancers":[...],"pedidos":[...]}</code>.
Segredos em campos livres são mascarados; nada sai da máquina.</p>
<textarea id="entrada">{"freelancers":[{"nome":"Ana","servico":"Design","habilidades":["identidade visual"],"preco_hora":90,"oferece_apoio":["contrato"]}],"pedidos":[{"cliente":"Padaria fictícia","servico":"Design","habilidades":["identidade visual"],"orcamento_hora_max":100}]}</textarea>
<button class="acao" id="analisar">Analisar a rede</button><pre id="saida"></pre></section>
</main>
<p class="rodape">127.0.0.1:2760 · simulação local rotulada · nenhum contato externo é feito pela ferramenta.</p>
<script>
fetch("/api/demo").then(r=>r.json()).then(d=>{
 document.getElementById("n-total").textContent=d.total_freelancers;
 document.getElementById("n-disp").textContent=d.disponiveis;
 document.getElementById("n-pedidos").textContent=d.indicacoes.length;
 const escala=v=>(v/200*100)+"%";
 document.getElementById("faixas").innerHTML=d.faixas_de_preco.map(f=>
  '<div class="faixa"><div class="topo"><b>'+f.servico+'</b><span class="sub">'+
  f.amostras+' amostras · mediana <b style="color:var(--lima)">R$ '+f.mediana+'/h</b></span></div>'+
  '<div class="trilho"><div class="intervalo" style="left:'+escala(f.minimo)+
  ';width:calc('+escala(f.maximo)+' - '+escala(f.minimo)+')"></div>'+
  '<div class="mediana" style="left:calc('+escala(f.mediana)+' - 3px)"></div></div>'+
  '<div class="topo"><span class="sub">R$ '+f.minimo+'</span><span class="sub">R$ '+f.maximo+'</span></div></div>').join("");
 document.getElementById("indicacoes").innerHTML=d.indicacoes.map(p=>{
  const topo=p.indicacoes[0];
  return '<div class="linha"><div><b>'+p.cliente+'</b><br><span class="sub">'+p.servico+
   ' · até R$ '+p.orcamento_hora_max+'/h</span><br>'+
   (topo?'<span class="pilula">indicar: '+topo.nome+' · R$ '+topo.preco_hora+'/h</span>'
        :'<span class="pilula">sem indicação na rede</span>')+
   '</div><div class="pontos">'+(topo?topo.pontos:"—")+'</div></div>';}).join("");
});
document.getElementById("analisar").onclick=async()=>{
 const saida=document.getElementById("saida");
 try{const r=await fetch("/api/rede",{method:"POST",headers:{"Content-Type":"application/json"},
  body:document.getElementById("entrada").value});
  saida.textContent=JSON.stringify(await r.json(),null,2);}
 catch(e){saida.textContent="erro: "+e;}};
</script></body></html>
`;
