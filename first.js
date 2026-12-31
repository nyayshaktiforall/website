/* before the home page shows: use the language chosen earlier (or the phone's, if that is Hindi), then play the opening once in each visit */
try{(function(){var r=document.documentElement,h=r.dataset.home,L=null,ok=0,y=new Date(Date.now()+19800000).toISOString().slice(0,10),f=y>='2026-12-31'&&y<='2027-01-03'?'ny':''/* a festival in the opening, on its own days (fest.js) */;
/* on those days a link opened from Instagram or an advertisement counts as a plain visit too */
if(!h||location.hash||(f?location.search.replace(/[?&](utm_\w+|fbclid|igsh\w*|gclid|gbraid|wbraid|gad_\w+)=[^&]*/g,''):location.search))return;
try{L=localStorage.getItem('nylang');localStorage.setItem('nyt','1');localStorage.removeItem('nyt');ok=1}catch(e){}
if(h==='en'&&ok){if(!L&&/^hi\b/i.test(navigator.language||''))L='hi';if(L==='hi'){location.replace(r.dataset.hi);return}}
var s=null;try{s=sessionStorage.getItem('nyin')}catch(e){}
/* the festival greeting comes once a day, even if the ordinary opening was already seen in this visit */
if(f){r.dataset.fest=f;r.dataset.seen=f+y}
if(!s||f&&s!==f+y)r.classList.add('ask')})()}catch(e){}
