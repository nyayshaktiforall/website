(function(){
var d=document,W=window,R=d.documentElement,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var still=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,held=false,hi=R.lang==='hi',T=function(a,b){return hi?b:a};
function keep(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* links from before each page had its own address: nyayshakti.org/#courts */
var OLD=["about","article","articles","ask-article","ask-camp","ask-class","ask-court","ask-docs","ask-join","ask-prarambh","ask-receipt","ask-senior","ask-session","calendar","camps","constitution","contact","court-fees","courts","cyber","donate","drafts","environment","founder","gallery","help","home","join","lawyers","mediation","partner","police","prarambh","privacy","resources","rosters","services","updates","vc","women","work"];
function old(){var h=location.hash.slice(1);if(!h||!/^\/(hi\/)?$/.test(location.pathname))return;var x=h==='hi'||h.indexOf('hi-')===0,p=(x?h.slice(3):h)||'home',b=x?'/hi/':'/';if(p.indexOf('article-')===0)location.replace(b+'article/?a='+p.slice(8));else if(p==='home'&&x)location.replace('/hi/');else if(p!=='home'&&OLD.indexOf(p)>=0)location.replace(b+p+'/')}
old();

/* menu */
var menu=$('#menu'),mb=$('.mb');
function shut(){if(!menu||menu.hidden)return;menu.hidden=true;mb.setAttribute('aria-expanded','false');d.body.style.overflow='';mb.focus({preventScroll:true})}
function open(){menu.hidden=false;menu.scrollTop=0;mb.setAttribute('aria-expanded','true');d.body.style.overflow='hidden';$('.mx',menu).focus({preventScroll:true})}

/* the opening: logo, tagline, then three doors. Once in each visit; Skip and urgent help are there from the start */
var gate=$('.gate'),ask=!!gate&&R.classList.contains('ask');
function inside(){var f=R.dataset.seen;try{if(f||!sessionStorage.getItem('nyin'))sessionStorage.setItem('nyin',f||'1')}catch(e){}}
function enter(){if(!ask)return;ask=false;gate.classList.add('bye');held=false;hero();R.classList.add('open');setTimeout(function(){R.classList.remove('ask','open');gate.classList.remove('bye');var g=$('h1');if(g)g.focus({preventScroll:true})},still?0:750)}
if(ask){if(W===W.top)gate.focus({preventScroll:true})}else inside();

/* the moving picture */
var phone=W.matchMedia?matchMedia('(max-width:820px)'):{matches:innerWidth<=820};
function run1(v,n,go){ /* the right picture first, at once, then the film */
  if(v.dataset.n!==n){v.dataset.n=n;v.classList.remove('up1');if(v.classList.contains('hv'))v.poster='/i/'+n+'.webp';if(v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}}
  if(go&&!still&&!v.getAttribute('src'))v.src='/v/'+n+'.mp4';
  if(go&&!still&&!held&&!ask){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})}else v.pause()}
function hero(){
  var L=phone.matches?'P':'L';
  $$('.hv').forEach(function(v){run1(v,'hero'+L,true)});
  $$('.dw').forEach(function(v){run1(v,'dawn'+L,v.dataset.see==='1')});
  $$('.pz').forEach(function(b){b.setAttribute('aria-pressed',still||held)});
}
$$('.dw').forEach(function(v){v.addEventListener('playing',function(){v.classList.add('up1')});if(!W.IntersectionObserver){v.dataset.see='1';return}new IntersectionObserver(function(e){v.dataset.see=e[e.length-1].isIntersecting?'1':'0';hero()},{rootMargin:'120px'}).observe(v.parentNode)});
if(phone.addEventListener)phone.addEventListener('change',hero);
function film(play){var s=$('.film');if(!s)return;s.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});var v=$('video',s);if(play&&v){held=true;hero();v.play().catch(function(){})}}

/* sharing: always the address of this very page */
function here(){var c=$('link[rel=canonical]');return c?c.href:location.href}
function name(){return d.title.split(' | ')[0]}
function toast(t){var x=$('.toast')||d.body.appendChild(d.createElement('p'));x.className='toast';x.setAttribute('role','status');x.textContent=t;x.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){x.hidden=true},3200)}
function copy(u,ok){var good=function(){ok?ok():toast(T('Link copied','लिंक कॉपी हो गया'))},bad=function(){var a=d.createElement('textarea');a.value=u;a.style.cssText='position:fixed;opacity:0';d.body.appendChild(a);a.select();try{d.execCommand('copy');good()}catch(e){toast(u)}a.remove()};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(good,bad);else bad()}
function share(t,u){if(navigator.share)navigator.share({title:t,url:u}).catch(function(e){if(e&&e.name!=='AbortError')copy(u)});else copy(u)}
W.NYAY_share=share;W.NYAY_toast=toast;

/* Listen: the phone reads the page aloud, one line at a time, and marks the line it is reading */
var SP=W.speechSynthesis,can=!!(SP&&W.SpeechSynthesisUtterance),Q=[],cur=null,on=false,run=0;
function seen(e){return e.offsetParent!==null&&!e.closest('form,table,.cr,.ps,.nums,.mths,.vh,[hidden],.hp,.kick,video')}
function lines(){
  var m=$('.pgx'),pick=$('.now1',m),o=[];
  $$('h1,h2,h3,h4,p,li,summary,blockquote,figcaption,.prob b,.way span,.pact a>b,.pact a>small,.pm p,.ps1 span,.ur6 span,.m3 b,.op3 div,.rows>a,.rows>div,.tools a',pick||m).forEach(function(e){
    if(!seen(e)||$('p,li,h3',e)&&e.tagName==='LI')return;
    var t=(e.innerText||'').replace(/\s+/g,' ').trim();if(!t)return;
    t=t.replace(/\b(112|181|1930|1098|1516|15100|14567|14416)\b/g,function(n){return n.split('').join(' ')}).replace(/(\d{5}) (\d{5})/,function(x){return x.replace(/\s/g,'').split('').join(' ')});
    var parts=[],b='';t.split(/([।.?!:;]\s+)/).forEach(function(s,i,a){b+=s;if(i%2||i===a.length-1){if(b.trim())parts.push(b.trim());b=''}});
    parts.forEach(function(s){while(s.length>190){var k=s.lastIndexOf(' ',180);if(k<60)k=180;o.push([e,s.slice(0,k)]);s=s.slice(k)}o.push([e,s])})});
  return o}
function mark(e){if(cur&&cur!==e)cur.classList.remove('now');if(e&&cur!==e){e.classList.add('now');var r=e.getBoundingClientRect();if(r.top<100||r.bottom>innerHeight-110)e.scrollIntoView({block:'center',behavior:still?'auto':'smooth'})}cur=e}
function button(){$$('[data-listen]').forEach(function(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);var s=$('span',b);if(!b.dataset.t)b.dataset.t=s.textContent;s.textContent=on?T('Stop','रोकें'):b.dataset.t})}
function hush(){on=false;run++;Q=[];try{SP.cancel()}catch(e){}mark(null);button()}
function next(id){
  if(id!==run)return;if(!Q.length){hush();return}
  var x=Q.shift(),u=new SpeechSynthesisUtterance(x[1]),want=hi?'hi':'en',vs=[];try{vs=SP.getVoices()}catch(e){}
  var v=vs.filter(function(v){return v.lang.replace('_','-')===want+'-IN'})[0]||vs.filter(function(v){return v.lang.slice(0,2)===want})[0];
  u.lang=want+'-IN';if(v)u.voice=v;u.rate=.92;u.onend=function(){next(id)};u.onerror=function(e){if(id===run){if(e.error==='interrupted'||e.error==='canceled')return;hush();toast(T('This phone could not read the page aloud.','यह फ़ोन पेज पढ़कर नहीं सुना सका।'))}};
  mark(x[0]);SP.speak(u)}
function listen(){if(on)return hush();Q=lines();if(!Q.length)return;on=true;run++;button();try{SP.cancel()}catch(e){}var id=run;setTimeout(function(){next(id)},60)}
if(can){$$('[data-listen]').forEach(function(b){b.hidden=false});try{SP.getVoices()}catch(e){}W.addEventListener('pagehide',hush)}else $$('.bar [data-listen]').forEach(function(b){b.remove();$('.bar').style.gridTemplateColumns='repeat(3,1fr)'});

/* What has happened? One answer at a time */
var pics=$('#pictures');
function answer(go){if(!pics)return;var h=location.hash.slice(1),x=h&&/^[a-z]+$/.test(h)&&d.getElementById(h);x=x&&x.classList.contains('ans1')?x:null;if(on)hush();
  pics.classList.add('pick1');$$('.ans1',pics).forEach(function(a){a.classList.toggle('now1',a===x)});$$('.prob',pics).forEach(function(p){if(x&&p.hash==='#'+h)p.setAttribute('aria-current','true');else p.removeAttribute('aria-current')});
  if(x&&go!==0)setTimeout(function(){x.scrollIntoView({behavior:still||go===1?'auto':'smooth'})},30)}
if(pics)answer(1);

/* photographs: a strip to swipe on a phone, and one photograph large when it is touched */
$$('.shots.sw').forEach(function(s){var n=s.nextElementSibling,I=$$('.ph',s),bt=$$('button',n),z;n.hidden=false;
  function at(){var x=s.scrollLeft+s.clientWidth/2,k=0,m=1e9;I.forEach(function(f,i){var c=Math.abs(f.offsetLeft-s.offsetLeft+f.offsetWidth/2-x);if(c<m){m=c;k=i}});if(s.scrollLeft+s.clientWidth>=s.scrollWidth-4)k=I.length-1;return k}
  function show(){var k=at();$('span',n).textContent=(k+1)+' / '+I.length;bt[0].disabled=k===0;bt[1].disabled=k===I.length-1}
  s.addEventListener('scroll',function(){clearTimeout(z);z=setTimeout(show,60)},{passive:true});n.addEventListener('click',function(e){var b=e.target.closest('[data-pn]');if(!b)return;var f=I[at()+ +b.dataset.pn];if(f)s.scrollTo({left:f.offsetLeft-s.offsetLeft-20,behavior:still?'auto':'smooth'})});W.addEventListener('resize',show);show()});
var lb,L=[],li=0,lf;
function big(i){li=(i+L.length)%L.length;var f=L[li],m=$('img',f),c=$('figcaption',f),x=$('.lm img',lb);x.src=m.getAttribute('src');x.alt=m.alt;var p=$('p',lb);p.innerHTML=c?c.innerHTML:'';if(!c)p.textContent=m.alt;$('.lt span',lb).textContent=L.length>1?(li+1)+' / '+L.length:'';lb.classList.toggle('one',L.length<2)}
function look(f){var s=f.closest('.shots');L=s?$$('.ph',s):[f];lf=d.activeElement;
  if(!lb){lb=d.createElement('div');lb.className='lb';lb.tabIndex=-1;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',T('Photograph','तस्वीर'));var ar=function(a){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+a+'"/></svg>'};
    lb.innerHTML='<div class="lt"><span></span><button type="button" class="lx" aria-label="'+T('Close','बंद करें')+'">×</button></div><div class="lm"><img alt=""></div><div class="lc2"><button type="button" data-g="-1" aria-label="'+T('Previous','पिछली')+'">'+ar('M15 5l-7 7 7 7')+'</button><p></p><button type="button" data-g="1" aria-label="'+T('Next','अगली')+'">'+ar('M9 5l7 7-7 7')+'</button></div>';d.body.appendChild(lb);
    lb.addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(b)big(li+ +b.dataset.g);else if(e.target.closest('.lx')||e.target.classList.contains('lm'))unlook()});
    var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});lb.addEventListener('touchend',function(e){if(x0===null||L.length<2)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45)big(li+(dx<0?1:-1))},{passive:true})}
  lb.hidden=false;big(L.indexOf(f));d.body.style.overflow='hidden';$('.lx',lb).focus({preventScroll:true})}
function unlook(){if(!lb||lb.hidden)return;lb.hidden=true;d.body.style.overflow='';if(lf&&lf.focus)lf.focus({preventScroll:true})}
$$('.shots .ph img,.body>.ph img').forEach(function(m){m.tabIndex=0;m.setAttribute('role','button')});

d.addEventListener('click',function(e){
  var t=e.target,b;
  if(b=t.closest('.gate')){var w=t.closest('a');if(w){inside();if(w.hasAttribute('data-enter')){e.preventDefault();enter()}}else if(b.getAnimations)$$('*',b).forEach(function(x){x.getAnimations().forEach(function(a){try{a.finish()}catch(z){}})});return}
  if(b=t.closest('.shots .ph img,.body>.ph img')){look(b.closest('.ph'));return}
  if(b=t.closest('.lang')){inside();keep('nylang',b.dataset.l)}
  if(b=t.closest('[data-listen]')){if(can)listen();return}
  if(b=t.closest('[data-share]')){share(name(),here());return}
  if(b=t.closest('[data-wa]')){W.open('https://wa.me/?text='+encodeURIComponent(name()+'\n'+here()),'_blank','noopener');return}
  if(b=t.closest('[data-copylink]')){var o=b.dataset.o||(b.dataset.o=b.textContent);copy(here(),function(){b.textContent=T('Copied','कॉपी हो गया');setTimeout(function(){b.textContent=o},1800)});return}
  if(b=t.closest('[data-skip]')){e.preventDefault();var hh=$('.pgx h1');hh.focus();hh.scrollIntoView();return}
  if(t.closest('.mb')){open();return}
  if(t.closest('.mx')||t.closest('.menu a')){shut();if(t.closest('.mx'))return}
  if(b=t.closest('.pz')){if(still){still=false;held=false}else held=!held;hero();return}
  if(b=t.closest('[data-film]')){e.preventDefault();film(1);return}
  if(b=t.closest('[data-pay]')){e.preventDefault();$('.pay').scrollIntoView({behavior:still?'auto':'smooth',block:'center'});return}
});
d.addEventListener('keydown',function(e){if(lb&&!lb.hidden){if(e.key==='Escape')unlook();if(e.key==='ArrowRight')big(li+1);if(e.key==='ArrowLeft')big(li-1);if(e.key==='Tab'){var q9=$$('button',lb).filter(function(x){return getComputedStyle(x).visibility!=='hidden'}),i9=q9.indexOf(d.activeElement);e.preventDefault();q9[(i9+(e.shiftKey?-1:1)+q9.length)%q9.length].focus()}return}if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.ph img[role=button]')){e.preventDefault();look(e.target.closest('.ph'));return}if(e.key==='Escape'){if(on)hush();if(ask){inside();enter();return}shut()}if(e.key==='Tab'&&ask){var ds=$$('a',gate),q=ds.indexOf(d.activeElement);e.preventDefault();ds[(q+(e.shiftKey?-1:1)+ds.length)%ds.length].focus();return}if(e.key==='Tab'&&menu&&!menu.hidden){var f=$$('a,button',menu).filter(function(x){return x.offsetParent}),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
$$('.find input:not([data-court]):not([data-fee]):not([data-caldate])').forEach(function(i){i.addEventListener('input',function(){var q=i.value.trim().toLowerCase(),s=i.closest('.w'),n=0;$$('.states li',s).forEach(function(x){var m=x.dataset.k.indexOf(q)>=0;x.hidden=!m;if(m)n++});var z=$('.none',s);if(z)z.hidden=n>0})});
W.addEventListener('hashchange',function(){old();if(location.hash==='#film')film();answer()});W.addEventListener('pageshow',function(e){if(e.persisted){shut();if(ask&&function(){try{return sessionStorage.getItem('nyin')}catch(x){}}()){ask=false;R.classList.remove('ask')}hero()}});
var z;W.addEventListener('resize',function(){clearTimeout(z);z=setTimeout(hero,200)});
/* a link to one part of a page opens that part */
function part(){var h=location.hash.slice(1),x=h&&/^[\w-]+$/.test(h)&&d.getElementById(h);if(!x)return;var D=x.closest('details');if(D){D.open=true;setTimeout(function(){x.scrollIntoView()},60)}}
part();W.addEventListener('hashchange',part);if(location.hash==='#film')setTimeout(film,300);
hero();
/* how many times each page is opened, with GoatCounter. No cookie, nothing kept on the phone, and never what
   someone typed in a form: only the page, the website they came from and the screen width are sent.
   search.js counts topic words from our own fixed list in the same way. */
function count(){var n=navigator,h=location.hostname.replace(/^www\./,'');if(h!=='nyayshakti.org'||W.top!==W||n.globalPrivacyControl||n.doNotTrack==='1')return;
  var p=$('#p-en-404')?'/404':location.pathname.replace(/index\.html$/,''),a=/[?&]a=([\w-]{1,60})/.exec(location.search),r='';if(/\/article\/$/.test(p)&&a)p+='?a='+a[1];
  try{var u=new URL(d.referrer);if(u.hostname.replace(/^www\./,'')!==h)r=u.origin}catch(e){}
  var q={p:p,t:d.title,r:r,s:screen.width,b:n.webdriver?153:0,rnd:Math.random().toString(36).slice(2,7)},i=new Image();i.referrerPolicy='no-referrer';
  i.src='https://nyayshakti.goatcounter.com/count?'+Object.keys(q).filter(function(k){return q[k]}).map(function(k){return k+'='+encodeURIComponent(q[k])}).join('&')}
function counted(){if(d.visibilityState==='hidden')d.addEventListener('visibilitychange',function f(){if(d.visibilityState==='hidden')return;d.removeEventListener('visibilitychange',f);count()});else count()}
setTimeout(counted,900);   /* after old links have moved on to their own page */
})();
