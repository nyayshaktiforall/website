(function(){
var d=document,W=window,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var still=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,held=false;
function route(first){
  var h=location.hash.slice(1);try{h=decodeURIComponent(h)}catch(e){h=''}if(!/^[a-z0-9_-]*$/i.test(h))h='';var hi=h==='hi'||h.indexOf('hi-')===0,l=hi?'hi':'en',p=(hi?h.slice(3):h)||'home';var q=p;if(p.indexOf('article-')===0)p='article';
  if(!d.getElementById('p-'+l+'-'+p))p='home';
  $$('.lg-en').forEach(function(x){x.hidden=hi});$$('.lg-hi').forEach(function(x){x.hidden=!hi});
  $$('.pgx').forEach(function(x){x.hidden=x.id!=='p-'+l+'-'+p});d.documentElement.lang=l;
  var a=$('#p-'+l+'-'+p);d.title=a.dataset.t;
  $$('.lang').forEach(function(x){var o=x.dataset.l;x.setAttribute('href','#'+(o==='en'?(p==='article'?q:p):p==='home'?'hi':'hi-'+(p==='article'?q:p)))});
  $$('.nav a,.nav button').forEach(function(x){x.removeAttribute('aria-current')});$$('.nav a[href="#'+h+'"]').forEach(function(x){x.setAttribute('aria-current','page')});
  if(W.NYAY_paint)W.NYAY_paint();
  close();$$('video').forEach(function(v){if(!v.classList.contains('hv'))v.pause()});hero();
  if(!first){W.scrollTo(0,0);var t=$('h1',a);if(t)t.focus({preventScroll:true})}
}
function close(){$$('.nav').forEach(function(n){n.classList.remove('open')});$$('.dd').forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});$$('.mb').forEach(function(b){b.setAttribute('aria-expanded','false')});d.body.style.overflow=''}
function hero(){
  var tall=innerWidth<=620,n=tall?'heroP':'heroL';
  $$('.hv').forEach(function(v){
    var on=!v.closest('.pgx').hidden;if(on&&v.dataset.n!==n){v.dataset.n=n;v.poster='i/'+n+'.webp';if(!still)v.src='v/'+n+'.mp4'}if(on&&!still&&v.getAttribute('src')!=='v/'+n+'.mp4')v.src='v/'+n+'.mp4';
    if(on&&!still&&!held){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})}else v.pause()});
  $$('.pz').forEach(function(b){var s=still||held;b.setAttribute('aria-pressed',s)});
}
d.addEventListener('click',function(e){
  var t=e.target,b;if(t.closest('.intro'))return;
  if(b=t.closest('[data-skip]')){e.preventDefault();var hh=$('.pgx:not([hidden]) h1');hh.focus();hh.scrollIntoView();return}
  if(b=t.closest('.mb')){var n=b.closest('.hd').querySelector('.nav'),o=!n.classList.contains('open');close();if(o){n.classList.add('open');b.setAttribute('aria-expanded','true');d.body.style.overflow='hidden'}return}
  if(b=t.closest('.dd button')){var x=b.parentNode,o2=!x.classList.contains('open');$$('.dd').forEach(function(y){y.classList.remove('open');$('button',y).setAttribute('aria-expanded','false')});if(o2){x.classList.add('open');b.setAttribute('aria-expanded','true')}return}
  if(b=t.closest('.pz')){if(still){still=false;held=false}else held=!held;hero();return}
  if(b=t.closest('[data-film],[data-pay]')){e.preventDefault();var pg=b.closest('.pgx'),s=$(b.hasAttribute('data-film')?'.film':'.pay',pg);s.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});var v=$('video',s);if(v){v.play().catch(function(){})}return}
  if(!t.closest('.dd'))$$('.dd.open').forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});
  if(t.closest('.nav a'))close();
});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
$$('.find input:not([data-court])').forEach(function(i){i.addEventListener('input',function(){var q=i.value.trim().toLowerCase(),s=i.closest('.w'),n=0;$$('.states li',s).forEach(function(x){var m=x.dataset.k.indexOf(q)>=0;x.hidden=!m;if(m)n++});$('.none',s).hidden=n>0})});
W.addEventListener('hashchange',function(){route(false)});var z;W.addEventListener('resize',function(){clearTimeout(z);z=setTimeout(hero,200)});
var it=$('.intro');if(it&&location.hash&&location.hash!=='#home'&&location.hash!=='#hi')it.remove();else if(it)it.addEventListener('animationend',function(e){if(e.target===it)it.remove()});
route(true);
})();
