/* ФінВич: шапка, сцени камери (цінник, кошик, Шішович говорить), зміна облич, поява блоків. Без трекерів. */
(function(){
var top=document.getElementById('top');function sc(){top.classList.toggle('sc',scrollY>8)}addEventListener('scroll',sc,{passive:true});sc();
var rm=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function swap(box,i){var f=box.querySelectorAll(':scope>svg.face');f.forEach(function(s,j){s.classList.toggle('on',j===i)})}
// цикл облич у фінальному блоці
document.querySelectorAll('.fx[data-cycle]').forEach(function(box){if(rm)return;var n=box.querySelectorAll(':scope>svg.face').length,i=0;
 setInterval(function(){if(document.hidden)return;i=(i+1)%n;swap(box,i)},+box.dataset.cycle||2500)});
// Шішович говорить: віземи як у застосунку (a / o / um / c)
var VIS=['a','um','o','c','a','o','um','c','o','a'];
function talk(svgs,ms){var k=0,t=setInterval(function(){svgs.forEach(function(s){s.classList.add('talk');s.setAttribute('data-vis',VIS[k%VIS.length])});k++},110);
 setTimeout(function(){clearInterval(t);svgs.forEach(function(s){s.classList.remove('talk');s.removeAttribute('data-vis')})},ms)}
// дзвінок у розділі «Дзвінок»: говорить постійно, з паузами
var cf=document.querySelector('.callui svg.face');
if(cf&&!rm){cf.classList.remove('talk');(function loop(){talk([cf],2600);setTimeout(loop,3600)})()}
// сцени камери
var data=document.getElementById('scenes');if(!data)return;var S=JSON.parse(data.textContent);
var tag=document.getElementById('ptag'),say=document.getElementById('say'),cart=document.getElementById('cartv'),scan=document.querySelector('.scan');
var syncs=[].slice.call(document.querySelectorAll('.fx[data-sync]'));var i=0;
function type(txt){var n=0;say.textContent='';var t=setInterval(function(){n+=2;say.textContent=txt.slice(0,n);if(n>=txt.length)clearInterval(t)},28);
 talk(syncs.map(function(b){return b.querySelector('svg.face.on')}).filter(Boolean),Math.min(3200,txt.length*28+400))}
function show(k){var s=S[k];tag.classList.add('out');
 setTimeout(function(){tag.querySelector('.pn').textContent=s.n;var a=tag.querySelector('.pact');a.textContent=s.promo;a.hidden=!s.promo;
  tag.querySelector('.pold').textContent=s.old;tag.querySelector('.pnew b').textContent=s.p;tag.classList.remove('out');
  scan.classList.remove('go');void scan.offsetWidth;scan.classList.add('go')},320);
 setTimeout(function(){syncs.forEach(function(b){swap(b,k)});type(s.say);
  if(cart.textContent!==s.cart){cart.textContent=s.cart;cart.parentNode.parentNode.classList.remove('bump');void cart.offsetWidth;cart.parentNode.parentNode.classList.add('bump')}},1400)}
if(rm)return;
setTimeout(function(){type(S[0].say)},900);
setInterval(function(){if(document.hidden)return;i=(i+1)%S.length;show(i)},6200);
// поява блоків
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('section:not(.hero) .wrap>*').forEach(function(el){el.classList.add('rv');io.observe(el)})}
})();
