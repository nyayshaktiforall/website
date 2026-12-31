/* before the home page shows: use the language chosen earlier (or the phone's, if that is Hindi), then play the opening once in each visit */
try{(function(){var r=document.documentElement,h=r.dataset.home,L=null,ok=0;if(!h||location.hash||location.search)return;
try{L=localStorage.getItem('nylang');localStorage.setItem('nyt','1');localStorage.removeItem('nyt');ok=1}catch(e){}
if(h==='en'&&ok){if(!L&&/^hi\b/i.test(navigator.language||''))L='hi';if(L==='hi'){location.replace(r.dataset.hi);return}}
var s=null;try{s=sessionStorage.getItem('nyin')}catch(e){}
if(!s){r.classList.add('ask');var y=new Date(Date.now()+19800000).toISOString().slice(0,10);/* a festival in the opening, on its own days (fest.js) */if(y>='2026-12-31'&&y<='2027-01-03')r.dataset.fest='ny'}})()}catch(e){}
