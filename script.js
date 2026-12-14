const config={natal:true,fim:'2026-12-26T00:00:00-03:00',preco:69.90,bonus:'O Segredo da Calcinha no Chão',checkout:'',regular:'',pixel:'',ga:''};
const q=s=>document.querySelector(s);
function render(){
 const active=config.natal&&Date.now()<Date.parse(config.fim);
 document.body.classList.toggle('active',active);
 q('#tag').textContent=active?'Especial de Natal':'Edição digital';
 q('#title').textContent=active?'Compre 1 e leve 2':'O Segredo da Prosperidade no Amor';
 q('.gift h3').textContent=config.bonus;
 q('#prazo').textContent='Bônus até '+new Date(Date.parse(config.fim)-1000).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'})+' (Brasília).';
 const link=active?config.checkout:config.regular,ready=/^https:\/\/(pay|go|hotmart)\.hotmart\.com\/.+/.test(link);
 q('#price').textContent=active?(ready?'':'Valor previsto · ')+config.preco.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'';
 q('#status').textContent=ready?'Confira as condições de pagamento na Hotmart.':'Prévia da edição digital. As vendas ainda não estão abertas.';
 const buy=q('#buy');buy.hidden=!ready;q('#more').hidden=ready;buy.removeAttribute('href');
 if(ready){let u=new URL(link);for(let [k,v] of new URLSearchParams(location.search))if(/^utm_/i.test(k))u.searchParams.set(k,v);buy.href=u.href}
}
render();setInterval(()=>{if(document.body.classList.contains("active")&&Date.now()>=Date.parse(config.fim))render()},1000);
onscroll=()=>{let r=q('#oferta').getBoundingClientRect();q('.fixed').classList.toggle('show',scrollY>500&&(r.top>innerHeight||r.bottom<0))};
function consent(ok){localStorage.setItem('medicao',String(ok));location.reload()}
function load(src){let s=document.createElement('script');s.src=src;document.head.append(s)}
if((config.pixel||config.ga)&&localStorage.getItem('medicao')==='true'){
 if(config.pixel){let f=window.fbq=function(...a){f.callMethod?f.callMethod(...a):f.queue.push(a)};f.queue=[];load('https://connect.facebook.net/en_US/fbevents.js');f('init',config.pixel);f('track','PageView')}
 if(config.ga){window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};load('https://www.googletagmanager.com/gtag/js?id='+config.ga);gtag('js',new Date());gtag('config',config.ga)}
 q('#buy').onclick=()=>{window.fbq?.('track','InitiateCheckout');window.gtag?.('event','begin_checkout')}
}else if((config.pixel||config.ga)&&!localStorage.getItem('medicao'))q('dialog').showModal()
