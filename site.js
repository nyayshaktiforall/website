(function(){
var d=document,W=window,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var still=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,held=false,hi=d.documentElement.lang==='hi',T=function(a,b){return hi?b:a};
/* links from before each page had its own address: nyayshakti.org/#courts */
var R=["about","article","articles","ask-article","ask-camp","ask-class","ask-court","ask-docs","ask-join","ask-prarambh","ask-receipt","ask-senior","ask-session","calendar","camps","constitution","contact","court-fees","courts","cyber","donate","drafts","environment","founder","gallery","help","home","join","lawyers","mediation","partner","police","prarambh","privacy","resources","rosters","services","updates","vc","women","work"];
function old(){var h=location.hash.slice(1);if(!h||!/^\/(hi\/)?$/.test(location.pathname))return;var x=h==='hi'||h.indexOf('hi-')===0,p=(x?h.slice(3):h)||'home',b=x?'/hi/':'/';if(p.indexOf('article-')===0)location.replace(b+'article/?a='+p.slice(8));else if(p==='home'&&x)location.replace('/hi/');else if(p!=='home'&&R.indexOf(p)>=0)location.replace(b+p+'/')}
old();
function close(){$$('.nav').forEach(function(n){n.classList.remove('open')});$$('.dd').forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});$$('.mb').forEach(function(b){b.setAttribute('aria-expanded','false')});d.body.style.overflow=''}
function hero(){
  var tall=innerWidth<=620,n=tall?'heroP':'heroL';
  $$('.hv').forEach(function(v){
    if(v.dataset.n!==n){v.dataset.n=n;v.poster='/i/'+n+'.webp';if(!still)v.src='/v/'+n+'.mp4'}if(!still&&v.getAttribute('src')!=='/v/'+n+'.mp4')v.src='/v/'+n+'.mp4';
    if(!still&&!held){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})}else v.pause()});
  $$('.pz').forEach(function(b){b.setAttribute('aria-pressed',still||held)});
}
function film(){var s=$('.film');if(s)s.scrollIntoView({block:'center'})}
/* sharing: always the address of this very page */
function here(){var c=$('link[rel=canonical]');return c?c.href:location.href}
function name(){return d.title.split(' | ')[0]}
function toast(t){var x=$('.toast')||d.body.appendChild(d.createElement('p'));x.className='toast';x.setAttribute('role','status');x.textContent=t;x.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){x.hidden=true},2600)}
function copy(u,ok){var good=function(){ok?ok():toast(T('Link copied','लिंक कॉपी हो गया'))},bad=function(){var a=d.createElement('textarea');a.value=u;a.style.cssText='position:fixed;opacity:0';d.body.appendChild(a);a.select();try{d.execCommand('copy');good()}catch(e){toast(u)}a.remove()};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(good,bad);else bad()}
function share(t,u){if(navigator.share)navigator.share({title:t,url:u}).catch(function(e){if(e&&e.name!=='AbortError')copy(u)});else copy(u)}
W.NYAY_share=share;
d.addEventListener('click',function(e){
  var t=e.target,b;if(t.closest('.intro'))return;
  if(b=t.closest('[data-share]')){share(name(),here());return}
  if(b=t.closest('[data-wa]')){W.open('https://wa.me/?text='+encodeURIComponent(name()+'\n'+here()),'_blank','noopener');return}
  if(b=t.closest('[data-copylink]')){var o=b.dataset.o||(b.dataset.o=b.textContent);copy(here(),function(){b.textContent=T('Copied','कॉपी हो गया');setTimeout(function(){b.textContent=o},1800)});return}
  if(b=t.closest('[data-skip]')){e.preventDefault();var hh=$('.pgx h1');hh.focus();hh.scrollIntoView();return}
  if(b=t.closest('.mb')){var n=b.closest('.hd').querySelector('.nav'),op=!n.classList.contains('open');close();if(op){n.classList.add('open');b.setAttribute('aria-expanded','true');d.body.style.overflow='hidden'}return}
  if(b=t.closest('.dd button')){var x=b.parentNode,o2=!x.classList.contains('open');$$('.dd').forEach(function(y){y.classList.remove('open');$('button',y).setAttribute('aria-expanded','false')});if(o2){x.classList.add('open');b.setAttribute('aria-expanded','true')}return}
  if(b=t.closest('.pz')){if(still){still=false;held=false}else held=!held;hero();return}
  if(b=t.closest('[data-film],[data-pay]')){e.preventDefault();var pg=b.closest('.pgx'),s=$(b.hasAttribute('data-film')?'.film':'.pay',pg);s.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});var v=$('video',s);if(v){v.play().catch(function(){})}return}
  if(!t.closest('.dd'))$$('.dd.open').forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});
  if(t.closest('.nav a'))close();
});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
$$('.find input:not([data-court]):not([data-fee]):not([data-caldate])').forEach(function(i){i.addEventListener('input',function(){var q=i.value.trim().toLowerCase(),s=i.closest('.w'),n=0;$$('.states li',s).forEach(function(x){var m=x.dataset.k.indexOf(q)>=0;x.hidden=!m;if(m)n++});$('.none',s).hidden=n>0})});
W.addEventListener('hashchange',function(){old();if(location.hash==='#film')film()});W.addEventListener('pageshow',function(e){if(e.persisted){close();hero()}});
var z;W.addEventListener('resize',function(){clearTimeout(z);z=setTimeout(hero,200)});
var it=$('.intro');if(it&&d.documentElement.classList.contains('seen'))it.remove();else if(it)it.addEventListener('animationend',function(e){if(e.target===it)it.remove()});
/* a link to one part of a page opens that part */
function part(){var h=location.hash.slice(1),x=h&&/^[\w-]+$/.test(h)&&d.getElementById(h);if(!x)return;var D=x.closest('details');if(D){D.open=true;setTimeout(function(){x.scrollIntoView()},60)}}
part();W.addEventListener('hashchange',part);if(location.hash==='#film')setTimeout(film,300);
hero();
})();
