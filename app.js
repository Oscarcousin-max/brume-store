/* Brume – panier + interface. Clarity chargé seulement après accord. */
var BRUME={price:29.99,old:39.99,name:"Brume – Brosse à cheveux brumisante",img:"/img/brume-brosse-fond-blanc-sm.webp",
/* Liens de paiement sécurisés (un montant fixe par offre). À renseigner pour activer le paiement :
   LINK_1 = 1 brosse à 29,99 € ; LINK_2 = pack de 2 brosses à 49,99 €. */
pack2:49.99,LINK_1:"",LINK_2:""};
(function(){
var K="brume_cart_v1";
function get(){try{return Math.max(0,parseInt(localStorage.getItem(K))||0)}catch(e){return 0}}
function set(n){try{localStorage.setItem(K,String(Math.max(0,Math.min(2,n))))}catch(e){}paint()}
function eur(n){return n.toFixed(2).replace(".",",")+" €"}
function paint(){var n=get();document.querySelectorAll("[data-count]").forEach(function(e){e.textContent=n});
var cp=document.getElementById("cart-root");if(cp)renderCart(cp,n)}
function renderCart(root,n){
if(!n){root.innerHTML='<p>Votre panier est vide.</p><p><a class="btn" href="/brosse-brumisante/">Découvrir Brume</a></p>';return}
var t=n===2?BRUME.pack2:n*BRUME.price,L=n===2?BRUME.LINK_2:BRUME.LINK_1;
root.innerHTML='<div class="line"><img src="'+BRUME.img+'" width="96" height="120" alt="Brosse Brume"><div><strong>'+BRUME.name+'</strong><div class="small">Livraison offerte'+(n===2?' · Pack de 2 : vous économisez '+eur(2*BRUME.price-BRUME.pack2):' · Le pack de 2 est à '+eur(BRUME.pack2))+'</div><div class="qty" style="margin-top:8px"><button type="button" data-q="-1" aria-label="Moins">−</button><span aria-live="polite">'+n+'</span><button type="button" data-q="1" aria-label="Plus">+</button></div></div><div><strong>'+eur(t)+'</strong></div></div>'+
'<div class="sum"><div><span>Sous-total</span><span>'+eur(t)+'</span></div><div><span>Livraison</span><span>Offerte</span></div><div class="tot"><span>Total TTC</span><span>'+eur(t)+'</span></div>'+
(L?'<a class="btn block" id="pay" href="'+L+'">Payer en toute sécurité</a>':'<button class="btn block" type="button" disabled>Paiement bientôt disponible</button>')+
'<p class="small" style="margin-top:12px">Paiement sécurisé. Retour possible sous 14 jours.</p></div>';
root.querySelectorAll("[data-q]").forEach(function(b){b.onclick=function(){set(get()+parseInt(b.dataset.q))}})}
document.addEventListener("click",function(e){var a=e.target.closest("[data-add]");if(a){var q=document.getElementById("qty-val");set(get()+(q?parseInt(q.textContent)||1:1));location.href="/panier/"}
var m=e.target.closest("[data-qty]");if(m){var s=document.getElementById("qty-val");s.textContent=Math.max(1,Math.min(2,(parseInt(s.textContent)||1)+parseInt(m.dataset.qty)))}
var t=e.target.closest("[data-thumb]");if(t){var im=document.getElementById("main-img");im.src=t.dataset.thumb;im.alt=t.dataset.alt;document.querySelectorAll("[data-thumb]").forEach(function(x){x.setAttribute("aria-current","false")});t.setAttribute("aria-current","true")}});
var b=document.getElementById("burger"),m=document.getElementById("menu");
if(b)b.onclick=function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)};
var c=document.getElementById("cookie");
function clarity(){if(window.clarity)return;(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","zw49cwmf1m")}
var cs=null;try{cs=localStorage.getItem("brume_consent")}catch(e){}
if(cs==="yes")clarity();else if(!cs&&c){c.style.display="block"}
function pick(v){try{localStorage.setItem("brume_consent",v)}catch(e){}c.style.display="none";if(v==="yes")clarity()}
var ok=document.getElementById("cookie-ok");if(ok)ok.onclick=function(){pick("yes")};
var no=document.getElementById("cookie-no");if(no)no.onclick=function(){pick("no")};
paint();
})();
