/* ФінВич: тінь шапки і зміна емоцій Шішовича (без трекерів) */
(function(){var top=document.getElementById('top');
function sc(){top.classList.toggle('sc',window.scrollY>8)}window.addEventListener('scroll',sc,{passive:true});sc();
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)return;
document.querySelectorAll('.fx[data-cycle]').forEach(function(box){var f=box.querySelectorAll('svg.face');if(f.length<2)return;var i=0;
 setInterval(function(){if(document.hidden)return;f[i].classList.remove('on');i=(i+1)%f.length;f[i].classList.add('on')},+box.dataset.cycle||2500)})})();
