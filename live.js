(function(){
var d=document,W=window,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
var STAR='<svg class="ic" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.06,108.79l-48.7,42,14.88,62.79a8.4,8.4,0,0,1-12.52,9.17L128,189.09,73.28,222.74a8.4,8.4,0,0,1-12.52-9.17l14.88-62.79-48.7-42A8.46,8.46,0,0,1,31.73,94L95.64,88.8l24.62-59.6a8.36,8.36,0,0,1,15.48,0l24.62,59.6L224.27,94A8.46,8.46,0,0,1,229.06,108.79Z" opacity=".22"/><path d="M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z"/></svg>';
var API=((W.NYAY||{}).api||'').trim(),SEED=W.NYAY_SEED||{updates:[],articles:[]},DATA={updates:SEED.updates.slice(),articles:SEED.articles.slice(),courts:[],checked:{},lists:{},leave:{},rosters:{}},ready=!API;
var MAIL='Nyayshaktiforall@gmail.com',WAN='919319275035';
var hi=function(){return d.documentElement.lang==='hi'},T=function(a,b){return hi()?b:a},H=function(p){return (hi()?'/hi/':'/')+(p==='home'?'':p+'/')},QS=new URLSearchParams(location.search);
var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var url=function(u){u=String(u||'').trim();return /^https?:\/\/[^\s"'<>]+$/i.test(u)?u:/^#[a-z\-]+$/.test(u)?H(u.slice(1)):''};
var link=function(s){return E(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g,function(u){return '<a href="'+u+'" target="_blank" rel="noopener">'+u.replace(/^https?:\/\/(www\.)?/,'').slice(0,60)+'</a>'})};
var MO=[['January','जनवरी'],['February','फ़रवरी'],['March','मार्च'],['April','अप्रैल'],['May','मई'],['June','जून'],['July','जुलाई'],['August','अगस्त'],['September','सितंबर'],['October','अक्टूबर'],['November','नवंबर'],['December','दिसंबर']];
function day(s){var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s||'');return m?(+m[3])+' '+MO[m[2]-1][hi()?1:0]+' '+m[1]:''}
function today(){var n=new Date(),p=function(x){return (x<10?'0':'')+x};return n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())}
function yt(u){var m=/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})/.exec(u||'');return m?m[1]:''}
function pick(o,k){return hi()&&o[k+'_hi']?o[k+'_hi']:o[k]||''}
var KIND={event:['Event','कार्यक्रम'],report:['Report','रिपोर्ट'],film:['Film','फ़िल्म'],notice:['Notice','सूचना'],learn:['YouTube','यूट्यूब']};
function pic(p){p=String(p||'');return /^i\/[\w\-]+\.(webp|png|jpg)$/.test(p)?'/'+p:/^[\w-]{20,}$/.test(p)?'https://lh3.googleusercontent.com/d/'+p+'=w1200':url(p)}
function card(u,small){
  var v=yt(u.link),ph=(u.photos||[]).map(pic).filter(Boolean),im='',L=url(u.link),k=KIND[u.type]||KIND.notice,b='',txt=pick(u,'text'),long=txt.length>420&&!small;
  if(v)im='<a class="yt" href="'+E(L)+'" data-yt="'+v+'" target="_blank" rel="noopener" aria-label="'+E(T('Play: ','चलाएँ: ')+pick(u,'title'))+'"><img src="https://i.ytimg.com/vi/'+v+'/hqdefault.jpg" alt="" loading="lazy"><i></i></a>';
  else if(ph.length)im='<img src="'+E(ph[0])+'" alt="'+E(u.alt||pick(u,'title'))+'" loading="lazy">';
  if(u.go==='film')b='<a href="'+H('home')+'#film">'+T('Watch the film','फ़िल्म देखें')+'</a>';
  else if(L){var ig=/instagram\.com/.test(L);b='<a href="'+E(L)+'"'+(L[0]==='/'?'':' target="_blank" rel="noopener"')+'>'+(ig?T('Watch on Instagram','इंस्टाग्राम पर देखें'):v||/youtube/.test(L)?T('Open on YouTube','यूट्यूब पर खोलें'):L[0]==='/'?T('Read more','और पढ़ें'):T('Open the link','लिंक खोलें'))+'</a>'}
  var body='<p>'+link(txt).replace(/\n{2,}/g,'</p><p>').replace(/\n/g,'<br>')+'</p>';if(long)body='<p>'+link(txt.slice(0,300))+'…</p><details class="mo"><summary>'+T('Read it all','पूरा पढ़ें')+'</summary>'+body+'</details>';
  var pid=String(u.id||'').replace(/[^\w-]/g,'');return '<article class="up'+(im?'':' np')+'"'+(small||!pid?'':' id="u-'+pid+'"')+'><div class="ud">'+(u.nodate?'':'<time datetime="'+E(u.date)+'">'+day(u.date)+'</time>')+'<span>'+T(k[0],k[1])+(pick(u,'place')?', '+E(pick(u,'place')):'')+'</span></div><div class="ut"><h3>'+E(pick(u,'title'))+'</h3>'+body+(b?'<p>'+b+'</p>':'')+(u.auto===(hi()?'hi':'en')?'<p class="small">'+T('Translated automatically','अपने आप किया गया अनुवाद')+'</p>':'')+(small||!pid?'':'<button type="button" class="lk" data-post="'+pid+'">'+T('Share this','इसे साझा करें')+'</button>')+(!small&&ph.length>1?'<div class="more">'+ph.slice(1,5).map(function(x){return '<img src="'+E(x)+'" alt="" loading="lazy">'}).join('')+'</div>':'')+'</div>'+(im?'<div class="ui">'+im+'</div>':'')+'</article>';
}
var UF='all';
function split(){var n=today(),up=[],pa=[];DATA.updates.forEach(function(u){(u.type==='event'&&u.date>=n?up:pa).push(u)});var cm=function(a,b){return a.date<b.date?-1:a.date>b.date?1:0};up.sort(cm);pa.sort(function(a,b){return -cm(a,b)});return [up,pa]}
function updates(){
  var s=split(),f=function(u){return UF==='all'||u.type===UF},up=s[0].filter(f),pa=s[1].filter(f),o='';if(UF==='all')up=ownFirst(up).slice(0,ownFirst(up).filter(own).length+1);
  if(up.length)o+='<h2>'+T('Coming up','आने वाले कार्यक्रम')+'</h2>'+up.map(function(u){return card(u)}).join('');
  if(pa.length)o+='<h2>'+(UF==='event'?T('Earlier events','पिछले कार्यक्रम'):T('Recent','हाल में'))+'</h2>'+pa.map(function(u){return card(u)}).join('');
  return o||'<p class="empty">'+T('Nothing here yet. The next one we post will appear here.','अभी यहाँ कुछ नहीं है। अगली पोस्ट यहीं दिखेगी।')+'</p>';
}
/* the Trust's own events come before the national dates the site starts with */
function own(u){return !SEED.updates.some(function(x){return x.id===u.id})}
function ownFirst(a){return a.filter(own).concat(a.filter(function(u){return !own(u)}))}
function post(el){var p=QS.get('post');if(!p||post.done)return;var x=d.getElementById('u-'+p.replace(/[^\w-]/g,''));if(x){post.done=ready;x.classList.add('mark');setTimeout(function(){x.scrollIntoView({block:'center'})},80)}}
function homeUp(){var s=split(),o=[],e=ownFirst(s[0])[0];var r=s[1].filter(function(u){return u.type!=='learn'}).slice(0,e?2:3);if(e)o.push(e);return o.concat(r).map(function(u){return card(u,1)}).join('')}
/* formats the Trust adds itself, from the Formats tab of its sheet */
function moreForms(){var F=DATA.forms||[],g={},o='';F.forEach(function(x){var k=x.group||T('Added by Nyayshakti','न्यायशक्ति ने जोड़े');(g[k]=g[k]||[]).push(x)});Object.keys(g).forEach(function(k){o+='<details class="cg" open><summary>'+E(k)+'<small>'+T(g[k].length+(g[k].length===1?' format':' formats'),g[k].length+' प्रारूप')+'</small></summary><div><ul class="cr">'+g[k].map(function(x){return '<li><div><b>'+E(x.title)+'</b></div><p></p><a class="b line" href="'+E(url(x.link))+'" target="_blank" rel="noopener">'+T('Download','डाउनलोड')+'<i class="vh"> '+E(x.title)+'</i></a></li>'}).join('')+'</ul></div></details>'});return o}
function photos(){var o='',n=0;split()[1].forEach(function(u){(u.photos||[]).filter(function(p){return !/^i\//.test(p)}).map(pic).filter(Boolean).forEach(function(x){if(n++<40)o+='<figure class="ph"><img src="'+E(x)+'" alt="'+E(pick(u,'title'))+'" loading="lazy"><figcaption><b>'+E(pick(u,'title'))+'</b> '+(pick(u,'place')?E(pick(u,'place'))+', ':'')+day(u.date)+'</figcaption></figure>'})});return o}
d.addEventListener('error',function(e){var t=e.target,m;if(!t||t.tagName!=='IMG')return;m=/googleusercontent\.com\/d\/([\w-]+)/.exec(t.src);if(m)t.src='https://drive.google.com/thumbnail?id='+m[1]+'&sz=w1200';else if(/drive\.google\.com\/thumbnail/.test(t.src))t.hidden=true},true);
function slug(a){return String(a.id||a.title).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)}
function mins(a){return Math.max(1,Math.round(String(a.body||'').split(/\s+/).length/200))}
function arts(){
  if(!DATA.articles.length)return '<div class="empty"><h2>'+(ready?T('The first articles are being invited','पहले लेख आमंत्रित किए जा रहे हैं'):T('Loading','खुल रहा है'))+'</h2><p>'+(ready?T('If you teach, practise or study law and can explain one point clearly, we would like to read you.','अगर आप कानून पढ़ाते हैं, वकालत करते हैं या पढ़ते हैं और एक बात साफ़ समझा सकते हैं, तो हम आपको पढ़ना चाहेंगे।'):'')+'</p></div>';
  return DATA.articles.map(function(a){return '<a class="ar" href="'+H('article')+'?a='+slug(a)+'"'+(a.lang==='Hindi'?' lang="hi"':' lang="en"')+'><h2>'+E(a.title)+'</h2><p>'+E(a.summary)+'</p><span>'+E(a.writer)+(a.date?', '+day(a.date):'')+', '+T(mins(a)+' minute read',mins(a)+' मिनट')+'</span></a>'}).join('');
}
function para(b){return String(b||'').replace(/\r/g,'').split(/\n{2,}/).map(function(p){p=p.trim();if(!p)return '';if(/^#+\s*/.test(p)&&p.indexOf('\n')<0)return '<h2>'+E(p.replace(/^#+\s*/,''))+'</h2>';if(/^([-•*]\s)/.test(p))return '<ul>'+p.split('\n').map(function(x){return '<li>'+link(x.replace(/^[-•*]\s*/,''))+'</li>'}).join('')+'</ul>';if(/^>\s/.test(p))return '<blockquote>'+link(p.replace(/^>\s*/gm,''))+'</blockquote>';return '<p>'+link(p).replace(/\n/g,'<br>')+'</p>'}).join('')}
function article(el,id){
  var a=DATA.articles.filter(function(x){return slug(x)===id})[0];
  if(!a){el.innerHTML='<h1 tabindex="-1">'+(ready?T('We could not find this article','यह लेख नहीं मिला'):T('Opening the article','लेख खुल रहा है'))+'</h1>'+(ready?'<p>'+T('It may have been moved. See all articles below.','हो सकता है इसे हटाया गया हो। नीचे सभी लेख देखें।')+'</p>':'');return}
  el.lang=a.lang==='Hindi'?'hi':'en';d.title=a.title+' | '+T('Nyayshakti','न्यायशक्ति');address(H('article')+'?a='+slug(a));var im=pic(a.photo);
  el.innerHTML='<h1 tabindex="-1">'+E(a.title)+'</h1><p class="lead">'+E(a.summary)+'</p><p class="by"><b>'+E(a.writer)+'</b>'+(a.about?'<br>'+E(a.about):'')+'<br>'+(a.date?day(a.date)+', ':'')+T(mins(a)+' minute read',mins(a)+' मिनट')+'</p>'+(im?'<img src="'+E(im)+'" alt="">':'')+'<div class="tx">'+para(a.body)+'</div><p class="note">'+T('This article is general information and carries the writer’s own views. It is not legal advice.','यह लेख सामान्य जानकारी है और इसमें विचार लेखक के अपने हैं। यह कानूनी सलाह नहीं है।')+'</p>';
}
/* courts */
var CP=$('.pgx[id$=-courts]'),CQ=CP&&QS.get('q')||'',CD=CP&&CP.dataset.d||'',CK=CP&&QS.get('type')||'',OG={};
/* the address bar and the share button always describe what is on the screen */
function address(u){var c=$('link[rel=canonical]');if(c)c.href=new URL(u,c.href).href}
function where(){var q=[];if(CK)q.push('type='+CK);if(CQ.trim())q.push('q='+encodeURIComponent(CQ.trim()));var u=H('courts')+(CD?CD+'/':'')+(q.length?'?'+q.join('&'):'');if(u!==location.pathname+location.search)try{history.replaceState(null,'',u)}catch(e){}address(u);var o=hi()?'/':'/hi/';$$('.lang').forEach(function(a){a.href=u.replace(H('home'),o)})}
/* judges on leave and new rosters, read from the courts' own pages each morning */
function key(n){return String(n||'').toLowerCase().replace(/^(sh|smt|ms|mr|mrs|dr|shri)\b\.?\s*/,'').replace(/\([^)]*\)/g,'').replace(/[^a-z]/g,'')}
function away(id,n){var t=today(),k=key(n);if(k.length<5)return '';var m=(DATA.leave[id]||[]).filter(function(r){return key(r[0])===k&&r[1]<=t&&r[2]>=t})[0];return m?m[2]:''}
function leave(el){var r=DATA.leave[el.dataset.d],t=today();if(!r){el.innerHTML='';return}var now=r.filter(function(x){return x[1]<=t&&x[2]>=t}),soon=r.filter(function(x){return x[1]>t}).slice(0,12),li=function(x){return '<li><b lang="en">'+E(x[0])+'</b> '+(x[1]===x[2]?day(x[1]):T(day(x[1])+' to '+day(x[2]),day(x[1])+' से '+day(x[2])))+'</li>'};
 el.innerHTML='<h4>'+T('On leave today','आज अवकाश पर')+'</h4>'+(now.length?'<ul class="plain">'+now.map(li).join('')+'</ul>':'<p>'+T('The court lists nobody on leave today.','अदालत की सूची में आज कोई अवकाश पर नहीं है।')+'</p>')+(soon.length?'<h4>'+T('Coming leave','आने वाला अवकाश')+'</h4><ul class="plain">'+soon.map(li).join('')+'</ul>':'')}
function rost(el){var r=DATA.rosters[el.dataset.d],t=today();if(r&&r.length)el.innerHTML='<h4>'+T('Latest rosters','ताज़ा रोस्टर')+'</h4><ul class="plain" lang="en">'+r.slice(0,8).map(function(x){return '<li><a href="'+E(url(x[2]))+'" target="_blank" rel="noopener">'+E(x[0])+'</a> <small>'+day(x[1])+'</small></li>'}).join('')+'</ul>';else{$$('[data-until]',el).forEach(function(x){if(x.dataset.until<t)x.remove()});if(!$('li',el))el.innerHTML=''}}
function tiles(x){var s=x.site,B={north:s+'document-category/bail-roster-link-roster/',northwest:s+'document-category/bail-roster-link-roster/',southwest:s+'document-category/link-roster/'},A=[[s+'judges-on-leave/','Judges on leave','अवकाश पर न्यायाधीश'],[B[x.id]||s+'document-category/circular-notices/','Bail roster','ज़मानत रोस्टर'],[s+'duty-magistrate/','Duty magistrate','ड्यूटी मजिस्ट्रेट'],[s+'police-station-wise-magistrate/','Magistrate for each police station','थाने के अनुसार मजिस्ट्रेट']];return '<div class="tiles">'+A.map(function(a){return '<a href="'+a[0]+'" target="_blank" rel="noopener">'+T(a[1],a[2])+'</a>'}).join('')+'</div>'}
function fresh(s){var t=Date.parse(s||'');return t&&Date.now()-t<30*864e5&&t-Date.now()<864e5}
/* the courts under each head of office, senior to junior, as the eCourts app groups them */
var HEADS={
  ds:['District and Sessions Judge','ज़िला एवं सत्र न्यायाधीश',[['Principal District and Sessions Judge','प्रधान ज़िला एवं सत्र न्यायाधीश'],['Commercial courts','वाणिज्यिक अदालतें'],['District Judges','ज़िला न्यायाधीश'],['Motor accident claims','मोटर दुर्घटना दावे'],['Additional Sessions Judges','अतिरिक्त सत्र न्यायाधीश'],['POCSO, sexual offence and fast track courts','पॉक्सो, यौन अपराध और फ़ास्ट ट्रैक अदालतें'],['Narcotics and electricity cases','नशीले पदार्थ और बिजली के मामले'],['CBI, anti-corruption and coal block cases','CBI, भ्रष्टाचार निरोधक और कोयला ब्लॉक मामले'],['Special exclusive courts','विशेष अनन्य अदालतें']]],
  cm:['Chief Judicial Magistrate','मुख्य न्यायिक मजिस्ट्रेट',[['Chief Judicial Magistrate','मुख्य न्यायिक मजिस्ट्रेट'],['Additional Chief Judicial Magistrates','अतिरिक्त मुख्य न्यायिक मजिस्ट्रेट'],['Judicial Magistrates First Class','प्रथम श्रेणी न्यायिक मजिस्ट्रेट'],['Mahila courts','महिला अदालतें'],['Cheque bounce courts, NI Act','चेक बाउंस अदालतें, NI Act'],['Traffic and municipal courts','ट्रैफ़िक और नगरपालिका अदालतें']]],
  cj:['Senior Civil Judge and Rent Controller','वरिष्ठ सिविल न्यायाधीश एवं किराया नियंत्रक',[['Senior Civil Judge','वरिष्ठ सिविल न्यायाधीश'],['Small causes and guardianship','लघु वाद और अभिभावकता'],['Administrative and commercial civil judges','प्रशासनिक और वाणिज्यिक सिविल न्यायाधीश'],['Additional Rent Controllers','अतिरिक्त किराया नियंत्रक'],['Civil Judges','सिविल न्यायाधीश']]],
  fc:['Principal Judge, Family Court','प्रधान न्यायाधीश, कुटुंब न्यायालय',[['Family courts','कुटुंब न्यायालय']]],
  jb:['Juvenile Justice Board','किशोर न्याय बोर्ड',[['Boards','बोर्ड']]],
  lb:['Labour Courts and Industrial Tribunals','श्रम न्यायालय और औद्योगिक अधिकरण',[['Industrial Tribunals','औद्योगिक अधिकरण'],['Labour Courts','श्रम न्यायालय']]],
  md:['Mediation Centre','मध्यस्थता केंद्र',[['Mediation Centre','मध्यस्थता केंद्र']]]
},HORDER=['ds','cm','cj','fc','jb','lb','md'];
function headOf(n){n=n.toLowerCase();var h=function(r){return r.test(n)};
  if(h(/juvenile|jjb/))return['jb',0];if(h(/mediation/))return['md',0];if(h(/industrial tribunal/))return['lb',0];if(h(/labour/))return['lb',1];
  if(h(/family/))return['fc',0];if(h(/^principal district/))return['ds',0];
  if(h(/traffic court|municipal magistrate/))return['cm',5];if(h(/mahila/))return['cm',3];if(h(/ni act/))return['cm',4];if(h(/additional chief|acjm/))return['cm',1];if(h(/chief judicial|cjm/))return['cm',0];if(h(/judicial magistrate|jmfc/))return['cm',2];
  if(h(/small causes|jscc/))return['cj',1];if(h(/senior civil|scj/))return['cj',0];if(h(/administrative civil|commercial civil|\bacj\b|\bccj\b/))return['cj',2];if(h(/rent controller|\barc\b/))return['cj',3];if(h(/civil judge/))return['cj',4];
  if(h(/special exclusive/))return['ds',8];if(h(/\(cbi\)|\(acb\)|coal/))return['ds',7];if(h(/ndps|electricity/))return['ds',6];if(h(/^motor accident|^po\b.*mact/))return['ds',3];
  if(h(/commercial/))return['ds',1];if(h(/sessions|asj/))return['ds',h(/\((ftsc|ftc|sftc|sc-)/)?5:4];return['ds',2]}
function courtRow(r,x,pdf){var h=hi();return '<li lang="en"><div><b>'+E(r[0])+'</b><span'+(r[1]?'':' lang="'+(h?'hi':'en')+'"')+'>'+(r[1]?E(r[1]):T('Vacant or changing. See the cause list.','रिक्त या बदल रही है। वाद सूची देखें।'))+'</span>'+(fresh(r[5])?'<small class="chg"'+(h?' lang="hi"':'')+'>'+T('Changed on ','बदलाव: ')+day(r[5])+'</small>':'')+(away(x.id,r[1])?'<small class="chg"'+(h?' lang="hi"':'')+'>'+T('On leave until ','अवकाश पर, इस तारीख़ तक: ')+day(away(x.id,r[1]))+'</small>':'')+'</div><p'+(h?' lang="hi"':'')+'>'+(r[2]?(/^\d/.test(r[2])&&!/floor/.test(r[2])?T('Room ','कमरा '):'')+E(r[2]):'')+'</p>'+(r[3]?'<a class="b line" href="'+E(r[3])+'" target="_blank" rel="noopener">'+T('Join by video','वीडियो से जुड़ें')+'<i class="vh"> '+E(r[0])+', '+E(x.en)+'</i></a>':'<a class="b line" href="'+E(pdf)+'" target="_blank" rel="noopener">'+T('See the court’s list','अदालत की सूची देखें')+'</a>')+'<div class="cx"'+(h?' lang="hi"':'')+'><button type="button" class="sv" data-save="'+E(x.id+'|'+r[0])+'" aria-pressed="false">'+STAR+'<span>'+T('Save','सहेजें')+'</span></button><a href="'+H('ask-court')+'?place='+encodeURIComponent(x.en+', '+r[0])+'&amp;what=link">'+T('Link not working?','लिंक नहीं खुल रहा?')+'</a></div></li>'}
function causeBtn(x,c){return '<a class="b '+(c||'help')+'" href="'+x.cause+'" target="_blank" rel="noopener">'+T('Cause list','वाद सूची')+'<i class="vh"> '+E(hi()?x.hi:x.en)+'</i></a>'}
function underHead(rows,k,x,pdf){var h=hi(),S=HEADS[k][2],o='';S.forEach(function(s,i){var r=rows.filter(function(r){var q=headOf(r[0]);return q[0]===k&&q[1]===i});if(r.length)o+=(S.length>1?'<h4>'+E(s[h?1:0])+'</h4>':'')+'<ul class="cr">'+r.map(function(r){return courtRow(r,x,pdf)}).join('')+'</ul>'});
  return (x.est[k]?'<p class="cl">'+T('Name in the cause list menu: ','वाद सूची के मेन्यू में नाम: ')+'<a href="'+x.cause+'" target="_blank" rel="noopener" lang="en">'+E(x.est[k])+'</a>'+(k==='jb'&&x.id==='east'?T('. Board VI is on the Shahdara cause list page.','। बोर्ड VI शाहदरा की वाद सूची में है।'):'')+'</p>':'')+o}
function nCourts(n){return T(n+(n===1?' court':' courts'),n+(n===1?' अदालत':' अदालतें'))}
function courts(){
  var el=$$('[data-live=courts]')[0];if(!el)return;
  if(!W.NYAY_COURTS){if(!W.__cl){W.__cl=1;var s=d.createElement('script');s.src='/courts.js';s.onload=courts;s.onerror=function(){W.__cl=0;el.innerHTML='<p>'+T('The list did not load. Check your connection and open the page again.','सूची नहीं खुली। कनेक्शन देखकर पेज दोबारा खोलें।')+'</p>'};d.head.appendChild(s)}return}
  var DS=W.NYAY_COURTS.districts,pg=el.closest('.pgx'),h=hi(),M=60;
  var search=$('[data-court]',pg);if(search.value!==CQ)search.value=CQ;
  var add={};(DATA.courts||[]).forEach(function(c){(add[(c.district||'').toLowerCase()]=add[(c.district||'').toLowerCase()]||[]).push(c)});
  var q=CQ.replace(/[०-९]/g,function(n){return n.charCodeAt(0)-2406}).replace(/परिवार|पारिवारिक|कुटुंब/g,'family').replace(/महिला/g,'mahila').replace(/दुर्घटना/g,'accident').toLowerCase().replace(/[.,]/g,' ').split(/\s+/).filter(function(w){return w&&['court','courts','room','no','the','judge','अदालत','कमरा','कोर्ट'].indexOf(w)<0});
  /* today's rows for every district */
  var L=DS.map(function(x){
    var rows=x.rows.slice(),ex=(add[x.en.toLowerCase()]||[]).concat(add[x.id]||[]);
    ex.forEach(function(c){var i=-1;rows.forEach(function(r,j){if(r[0].toLowerCase()===String(c.court).toLowerCase())i=j});if(c.gone){if(i>=0)rows.splice(i,1);return}var r=[c.court,c.judge||'',c.room||'',url(c.link),(i>=0?rows[i][4]:''),c.on||''];if(i>=0)rows[i]=r;else rows.push(r)});
    return {x:x,all:rows,pdf:url(DATA.lists[x.id])||x.pdf};
  }),cur=L.filter(function(l){return l.x.id===CD})[0];
  /* the two menus */
  var sd=$('[data-dist]',pg),sk=$('[data-kind]',pg),has=function(k,l){return l.all.filter(function(r){return headOf(r[0])[0]===k}).length};
  if(CK&&cur&&!has(CK,cur))CK='';
  sd.innerHTML='<option value="">'+T('All districts','सभी ज़िले')+'</option>'+DS.map(function(x){return '<option value="'+x.id+'">'+E(h?x.hi:x.en)+', '+E(h?x.cxh:x.cx)+'</option>'}).join('');sd.value=CD;
  sk.innerHTML='<option value="">'+T('All courts','सभी अदालतें')+'</option>'+HORDER.filter(function(k){return cur?has(k,cur):1}).map(function(k){return '<option value="'+k+'">'+E(HEADS[k][h?1:0])+(cur?' ('+has(k,cur)+')':'')+'</option>'}).join('');sk.value=CK;
  var o='',n=0,hit=[];
  L.forEach(function(l){var x=l.x;if(CD&&l!==cur)return;
    var dh=(x.en+' '+x.hi+' '+x.cx+' '+x.cxh+' '+x.id).toLowerCase();
    l.r=l.all.filter(function(r){if(CK&&headOf(r[0])[0]!==CK)return false;var t=(r.slice(0,5).join(' ')+' '+dh).toLowerCase();return q.every(function(w){return /^\d{1,3}$/.test(w)&&w!=='138'?new RegExp('(^|\\D)0*'+(+w)+'(\\D|$)').test(r[2]+' '+r[0]):t.indexOf(w)>=0})});
    n+=l.r.length;if(l.r.length)hit.push(l)});
  var title=function(x){return h?(x.id==='rouse'?x.cxh:x.hi+' ज़िला, '+x.cxh):(x.id==='rouse'?x.cx:x.en+' District, '+x.cx)};
  var msg;
  if(!CD&&!CK&&!q.length){
    msg=T(n+' listings in '+L.length+' court directories',L.length+' अदालत निर्देशिकाओं में '+n+' प्रविष्टियाँ');
    o='<ul class="dl">'+L.map(function(l){var x=l.x;return '<li><div><h3>'+E(x.id==='rouse'?(h?x.cxh:x.cx):(h?x.hi:x.en))+'</h3><p>'+(x.id==='rouse'?'':E(h?x.cxh:x.cx)+', ')+nCourts(l.all.length)+'</p></div><div class="btns"><button type="button" class="b help" data-cd="'+x.id+'">'+T('Video links','वीडियो लिंक')+'<i class="vh"> '+E(h?x.hi:x.en)+'</i></button>'+causeBtn(x,'line')+'</div></li>'}).join('')+'</ul>';
  }else if(!n)msg=T('No court matches. Try the judge’s surname, a room number, or words such as family, 138 or accident.','कोई अदालत नहीं मिली। न्यायाधीश का उपनाम, कमरा नंबर, या family, 138, accident जैसे शब्द लिखें।');
  else if(CD){
    var x=cur.x,pdf=cur.pdf,seen=DATA.checked[x.id];msg=nCourts(n);
    var gs=HORDER.filter(function(k){return cur.r.some(function(r){return headOf(r[0])[0]===k})}),open=q.length||CK;
    o='<section class="cd"><h3>'+E(title(x))+'</h3><div class="btns cb">'+causeBtn(x)+'<a class="b line" href="'+E(pdf)+'" target="_blank" rel="noopener">'+T('Official video list','आधिकारिक वीडियो सूची')+'</a></div>'+tiles(x)+'<div data-live="leave" data-d="'+x.id+'"></div>'+
     '<p class="small">'+T('The cause list opens on the court’s own website. Choose Court Establishment, then the name shown under each heading below, then the judge and the date.','वाद सूची अदालत की अपनी वेबसाइट पर खुलती है। वहाँ Court Establishment चुनें, फिर नीचे हर शीर्षक में दिया नाम, फिर न्यायाधीश और तारीख़।')+'</p>'+
     gs.map(function(k){var r=cur.r.filter(function(r){return headOf(r[0])[0]===k}),key=x.id+k,S=HEADS[k][2].filter(function(s,i){return r.some(function(r){return headOf(r[0])[1]===i})});
       return '<details class="cg" data-g="'+key+'"'+(open||OG[key]||gs.length===1?' open':'')+'><summary>'+E(HEADS[k][h?1:0])+'<small>'+nCourts(r.length)+(S.length>1?': '+S.map(function(s,i){var w=s[h?1:0];return E(!h&&i&&!/^(CBI|POCSO|Mahila|Chief|Additional|Judicial|District|Civil|Labour|Industrial|Senior)/.test(w)?w.charAt(0).toLowerCase()+w.slice(1):w)}).join('; '):'')+'</small></summary><div>'+underHead(r,k,x,pdf)+'</div></details>'}).join('')+
     (x.id==='shahdara'&&!CK&&!q.length?'<p class="small">'+T('Juvenile Justice Board-VI publishes its video link in the East district’s list, so look for it under East.','किशोर न्याय बोर्ड-VI का वीडियो लिंक पूर्वी ज़िले की सूची में आता है, इसलिए उसे पूर्व में देखें।')+'</p>':'')+
     '<h4>'+T('Address and contacts','पता और संपर्क')+'</h4><dl class="facts cf2"><dt>'+T('Address','पता')+'</dt><dd>'+E(x.addr)+' <a href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.cx+' Delhi')+'" target="_blank" rel="noopener">'+T('Map','नक्शा')+'</a></dd>'+(x.tel?'<dt>'+T('Phone','फ़ोन')+'</dt><dd><a href="tel:'+x.tel.replace(/\D/g,'')+'">'+x.tel+'</a></dd>':'')+(x.esk?'<dt>'+T('e-Sewa Kendra','ई-सेवा केंद्र')+'</dt><dd><a href="tel:'+x.esk.replace(/\D/g,'')+'">'+x.esk+'</a></dd>':'')+'<dt>'+T('On the court’s site','अदालत की साइट पर')+'</dt><dd><a href="'+x.judges+'" target="_blank" rel="noopener">'+T('List of judges','न्यायाधीशों की सूची')+'</a>, <a href="'+x.site+'" target="_blank" rel="noopener">'+T('notices and duty rosters','सूचनाएँ और ड्यूटी रोस्टर')+'</a></dd><dt>'+T('Video list','वीडियो सूची')+'</dt><dd>'+(pdf!==x.pdf?T('Latest one published by the court','अदालत की सबसे ताज़ा सूची'):(h?x.dh:x.d))+'</dd>'+(seen?'<dt>'+T('Judges last checked','न्यायाधीश जाँचे गए')+'</dt><dd>'+day(seen)+'</dd>':'')+'</dl></section>';
  }else{
    msg=nCourts(n)+(n>M?T('. Open a district to see them.','। देखने के लिए ज़िला खोलें।'):'');
    o=hit.map(function(l){var x=l.x,body='<div class="btns cb">'+causeBtn(x,'line')+'</div>'+HORDER.map(function(k){return l.r.some(function(r){return headOf(r[0])[0]===k})?(CK?'':'<p class="gk">'+E(HEADS[k][h?1:0])+'</p>')+underHead(l.r,k,x,l.pdf):''}).join(''),key='all'+x.id;
      return n>M?'<details class="cg" data-g="'+key+'"'+(OG[key]?' open':'')+'><summary>'+E(title(x))+'<small>'+nCourts(l.r.length)+'</small></summary><div>'+body+'</div></details>':'<section class="cd"><h3>'+E(title(x))+'</h3>'+body+'</section>'}).join('');
  }
  $('[data-cn]',pg).textContent=msg;var H1=$('h1',pg);if(H1){var ht=CD&&cur?title(cur.x):T('Video links and cause lists','वीडियो लिंक और वाद सूची');if(H1.textContent!==ht)H1.textContent=ht;var on=CD&&cur,CN={central:['Tis Hazari Court (Central)', 'तीस हज़ारी कोर्ट (मध्य)'],west:['Tis Hazari Court (West)', 'तीस हज़ारी कोर्ट (पश्चिम)'],north:['Rohini Court (North)', 'रोहिणी कोर्ट (उत्तर)'],northwest:['Rohini Court (North West)', 'रोहिणी कोर्ट (उत्तर पश्चिम)'],south:['Saket Court (South)', 'साकेत कोर्ट (दक्षिण)'],southeast:['Saket Court (South East)', 'साकेत कोर्ट (दक्षिण पूर्व)'],east:['Karkardooma Court (East)', 'कड़कड़डूमा कोर्ट (पूर्व)'],northeast:['Karkardooma Court (North East)', 'कड़कड़डूमा कोर्ट (उत्तर पूर्व)'],shahdara:['Karkardooma Court (Shahdara)', 'कड़कड़डूमा कोर्ट (शाहदरा)'],newdelhi:['Patiala House Court', 'पटियाला हाउस कोर्ट'],southwest:['Dwarka Court', 'द्वारका कोर्ट'],rouse:['Rouse Avenue Court', 'राउज़ एवेन्यू कोर्ट']},cn=on&&CN[cur.x.id];d.title=cn?cn[h?1:0]+T(' VC link, cause list, judges on leave',': VC लिंक, वाद सूची, अवकाश पर न्यायाधीश'):T('Delhi court VC links and cause lists, all districts','दिल्ली की अदालतों के VC लिंक और वाद सूची');var LD=$('.lead',pg),lt=on?T('VC links, the cause list, judges on leave, the bail roster and the duty magistrate for '+ht+'. Check the day’s cause list before you join, because judges and links change.',ht+' के VC लिंक, वाद सूची, अवकाश पर न्यायाधीश, ज़मानत रोस्टर और ड्यूटी मजिस्ट्रेट। जुड़ने से पहले उस दिन की वाद सूची देख लें, क्योंकि न्यायाधीश और लिंक बदलते रहते हैं।'):T('Choose your district and court, join the hearing by video, or open the cause list. Check the day’s cause list before you join, because judges and links change.','अपना ज़िला और अदालत चुनें, वीडियो से सुनवाई में जुड़ें या वाद सूची खोलें। जुड़ने से पहले उस दिन की वाद सूची देख लें, क्योंकि न्यायाधीश और लिंक बदलते रहते हैं।');if(LD&&LD.textContent!==lt)LD.textContent=lt}where();
  var ids=DS.map(function(x){return DATA.checked[x.id]}).filter(Boolean).sort(),src=$('[data-src]',pg);
  if(src&&ids.length){var al=ids.length===DS.length,dt=day(al?ids[0]:ids[ids.length-1]);src.textContent=T('Source: the video links published by each district court, and each court’s own list of judges, which this page reads every morning. '+(al?'All':'Most')+' were read on '+dt+'.','स्रोत: हर ज़िला अदालत के प्रकाशित वीडियो लिंक और न्यायाधीशों की उसकी अपनी सूची, जिसे यह पेज रोज़ सुबह पढ़ता है। '+(al?'सभी':'अधिकतर')+' सूचियाँ '+dt+' को पढ़ी गईं।')+(Date.now()-Date.parse(ids[ids.length-1])>5*864e5?T(' The morning check has not run since then, so confirm with the court’s own list.',' उसके बाद सुबह की जाँच नहीं हुई है, इसलिए अदालत की अपनी सूची से मिला लें।'):'')}
  el.innerHTML=o;$$('[data-live=leave]',el).forEach(leave);if(W.NYAY_marks)W.NYAY_marks(el);
  if(CQ||CD||CK){
    var reset=d.createElement('button');reset.type='button';reset.className='lk reset-search';
    reset.textContent=T('Clear court filters','अदालत के फ़िल्टर हटाएँ');
    reset.addEventListener('click',function(){CQ=CD=CK='';courts();search.focus()});
    el.prepend(reset)
  }
}
function paint(){
  $$('[data-live]').forEach(function(el){if(!d.contains(el))return;var k=el.dataset.live;
    if(k==='updates'){el.innerHTML=updates();post(el)}else if(k==='home')el.innerHTML=homeUp();else if(k==='articles')el.innerHTML=arts();else if(k==='courts')courts();else if(k==='gallery')el.innerHTML=photos();else if(k==='forms')el.innerHTML=moreForms();
    else if(k==='article'){article(el,QS.get('a')||'')}
    else if(k==='read')el.textContent=!DAY.at?el.textContent:T('Checked on ','जाँचा गया: ')+day(new Date(Date.parse(DAY.at)+198e5).toISOString())+T('.','।');else if(k==='leave')leave(el);else if(k==='rosters')rost(el)});if(W.NYAY_desk)W.NYAY_desk();
}
W.NYAY_paint=paint;W.NYAY_X={data:function(){return DATA},T:T,E:E,H:H,url:url,day:day,courtRow:courtRow,causeBtn:causeBtn,tiles:tiles,leave:leave,rost:rost};
var NET={},DAY={};
function join(){DATA.courts=(DAY.courts||[]).concat(NET.courts||[]);['checked','lists','leave','rosters'].forEach(function(k){DATA[k]=DAY[k]||NET[k]||{}})}
function daily(){if(!$('[data-live=courts],[data-live=leave],[data-live=rosters],[data-saved],[data-hits],[data-live=read]'))return;fetch('/data/courts.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.checked){DAY=j;join();paint()}}).catch(function(){})}
var ckd=$('[data-chk]');if(ckd)fetch('/data/links.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(j){var p=j&&j.pages&&j.pages[ckd.dataset.chk];if(p&&p.date>ckd.dataset.since)ckd.textContent=T('Checked on ','जाँचा गया: ')+day(p.date)+T('.','।')}).catch(function(){});
function load(){daily();if(!API)return;fetch(API+'?what=site').then(function(r){return r.json()}).then(function(j){ready=true;if(j&&j.updates){var s={};j.updates.forEach(function(u){s[u.id]=1});DATA.updates=j.updates.concat(SEED.updates.filter(function(u){return !s[u.id]}));DATA.articles=j.articles||[];DATA.forms=j.forms||[];NET=j;join()}paint()}).catch(function(){ready=true;paint()})}
/* With config.js filled in, a form goes straight to the Trust. Without it, or if sending fails, it becomes a ready message. */
function values(f){
  var out=[f.dataset.t,''];
  $$('[data-q]',f).forEach(function(x){
    if(x.disabled)return;
    var answer,question=x.dataset.q;
    if(x.tagName==='FIELDSET'){
      answer=$$('input:checked',x).map(function(c){return c.closest('label').textContent.trim()}).join(', ');
    }else if(x.tagName==='SELECT'){
      answer=x.value && x.options[x.selectedIndex].text.trim();
    }else if(x.type==='checkbox'){
      if(x.checked)out.push(x.closest('label').textContent.trim());
      return;
    }else answer=x.value.trim();
    if(answer)out.push(question+' — '+answer);
  });
  return out.join('\n');
}
function err(x,m){
 var w=x.closest('.f'),p=$('.er',w);if(!p)return;
 p.textContent=m||'';p.hidden=!m;w.classList.toggle('bad',!!m);
 if(m){x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby',p.id)}
 else{x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')}
}
function indiaDate(){
 var t=new Date(Date.now()+330*60000);return t.toISOString().slice(0,10);
}
function replyFields(f){
 if(f.dataset.k!=='help')return;
 var method=f.elements.contact.value,email=method==='Email',call=method==='Phone call',h=f.closest('main').lang==='hi';
 $$('[data-reply]',f).forEach(function(w){
   var k=w.dataset.reply,x=f.elements[k],hide=k==='phone'?email:k==='email'?false:!call;
   x.disabled=w.hidden=hide;
   x.required=k==='email'?email:!hide&&k!=='time';
   if(hide||!x.required)err(x,'');
   if(k==='email')$('label',w).textContent=email?(h?'ईमेल':'Email'):(h?'ईमेल (वैकल्पिक)':'Email (optional)');
 });
}
function check(f){
 replyFields(f);
 var first=null;
 $$('input[required],select[required],textarea[required],fieldset[data-req],input[type=email]',f).forEach(function(x){
   if(x.disabled)return;
   var m='',v=String(x.value||'').trim();
   if(x.tagName==='FIELDSET'){if(!$('input:checked',x))m=T('Choose at least one.','कम से कम एक चुनें।')}
   else if(x.type==='checkbox'){if(!x.checked)m=T('Please tick this box to continue.','आगे बढ़ने के लिए इस पर निशान लगाएँ।')}
   else if(x.required&&!v)m=x.tagName==='SELECT'?T('Choose one.','एक चुनें।'):T('Please fill this in.','कृपया इसे भरें।');
   else if(x.type==='email'&&v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m=T('Enter a complete email address.','पूरा ईमेल पता लिखें।');
   else if(x.type==='tel'&&v&&(!/^\+?[0-9 ().-]+$/.test(v)||!/^\d{10,15}$/.test(v.replace(/\D/g,''))||/^(\d)\1+$/.test(v.replace(/\D/g,''))))m=T('Enter a contact number with 10 to 15 digits.','10 से 15 अंकों का संपर्क नंबर लिखें।');
   else if(f.dataset.k==='receipt'&&x.name==='amount'){
      var amt=v.replace(/^₹\s*/,'').replace(/[०-९]/g,function(n){return n.charCodeAt(0)-2406});
      if(!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d{1,2})?$/.test(amt)||!(Number(amt.replace(/,/g,''))>0))m=T('Enter an amount above zero, in rupees and paise.','शून्य से अधिक राशि रुपये और पैसे में लिखें।');
   }else if(f.dataset.k==='receipt'&&x.name==='date'&&(v>indiaDate()||v.length!==10))m=T('Enter the date you paid, today or earlier.','भुगतान की तारीख़ आज या इससे पहले की होनी चाहिए।');
   else if(f.dataset.msg!=null&&x.name==='dob'&&!(v.slice(0,4)>'1900'&&(+indiaDate().slice(0,4)-18)+indiaDate().slice(4)>=v))m=T('You must be 18 or above.','उम्र 18 वर्ष या अधिक होनी चाहिए।');
   else if(f.dataset.msg!=null&&x.name==='postal'&&!/^[1-9]\d{5}$/.test(v.replace(/\s/g,'')))m=T('Write the 6-digit PIN code.','6 अंकों का पिन कोड लिखें।');
   else if(x.name==='ephone'&&v.replace(/\D/g,'').slice(-10)===f.elements.phone.value.replace(/\D/g,'').slice(-10))m=T('Give a different number from your own.','अपने नंबर से अलग नंबर दें।');
   err(x,m); if(m&&!first)first=x;
 });
 if(first)(first.tagName==='FIELDSET'?$('input',first):first).focus();
 return !first;
}
function clearRequest(f){
 f.reset();$$('.er',f).forEach(function(n){n.textContent='';n.hidden=true});
 $$('.bad',f).forEach(function(n){n.classList.remove('bad')});
 $$('[aria-invalid]',f).forEach(function(n){n.removeAttribute('aria-invalid');n.removeAttribute('aria-describedby')});
 var box=f.nextElementSibling;box.replaceChildren();box.hidden=true;f.hidden=false;replyFields(f);
}
function review(f,failed){
 var box=f.nextElementSibling,msg=values(f),long=msg.length>1700,K=f.dataset.k;
 box.innerHTML='<h3>'+(failed?T('We could not send this from the page','यह पेज से नहीं भेजा जा सका'):T('Your message is ready','आपका संदेश तैयार है'))+'</h3><p><strong>'+T('Nothing has been sent yet.','अभी कुछ भेजा नहीं गया है।')+'</strong> '+(long?T('Your text is long. Press copy, open your email, paste it there and press send.','आपका लेख लंबा है। कॉपी दबाएँ, ईमेल खोलें, वहाँ चिपकाएँ और भेजें।'):T('Choose WhatsApp or email. It opens with your answers filled in, and reaches us when you press send there.','व्हाट्सऐप या ईमेल चुनें। संदेश आपके जवाबों के साथ खुलेगा और वहाँ भेजें दबाने पर हम तक पहुँचेगा।'))+'</p>'+
 (f.dataset.note?'<p><strong>'+E(f.dataset.note)+'</strong></p>':'')+'<div class="btns">'+(long?'<button type="button" class="b help" data-copytext>'+T('Copy the message','संदेश कॉपी करें')+'</button>':'<a class="b help" href="https://wa.me/'+WAN+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener noreferrer">'+T('Send by WhatsApp','व्हाट्सऐप से भेजें')+'</a>')+
 '<a class="b line" href="mailto:'+MAIL+'?subject='+encodeURIComponent(f.dataset.t)+(long?'':'&body='+encodeURIComponent(msg))+'">'+T('Send by email','ईमेल से भेजें')+'</a></div>'+
 '<label class="review-text">'+T('Your message','आपका संदेश')+'<textarea rows="8" readonly></textarea></label>'+
 '<div class="btns">'+(long?'':'<button type="button" class="b line" data-copytext>'+T('Copy the message','संदेश कॉपी करें')+'</button>')+'<button class="lk" type="button" data-again>'+T('Edit answers','जवाब बदलें')+'</button></div><p class="small" role="status"></p>'+
 '<p class="small">+91 93192 75035, '+MAIL+'</p><p class="small">'+T('On a shared device, remember that your clipboard and sent messages can remain visible.','साझा उपकरण पर क्लिपबोर्ड और भेजे गए संदेश दूसरों को दिख सकते हैं।')+'</p><button class="lk" type="button" data-clear>'+T('Clear this message and the form','संदेश और फ़ॉर्म साफ़ करें')+'</button>';
 $('textarea',box).value=msg;
 box.hidden=false;f.hidden=true;box.scrollIntoView({block:'start'});box.focus({preventScroll:true});
}
/* straight to the Trust's sheet and inbox */
function fields(f){var o=[];$$('[data-q]',f).forEach(function(x){if(x.disabled)return;var v='';if(x.tagName==='FIELDSET')v=$$('input:checked',x).map(function(c){return c.value}).join(', ');else if(x.type==='checkbox')v=x.checked?x.value||'Yes':'';else v=String(x.value||'').trim();if(v)o.push([x.name||x.dataset.n,x.dataset.q,v])});return o}
function send(f){
 var b=$('button[type=submit]',f),lab=b.textContent,ac=W.AbortController?new AbortController():null,to=setTimeout(function(){if(ac)ac.abort()},25000),K=f.dataset.k;
 var back=function(){clearTimeout(to);b.disabled=false;b.textContent=lab};b.disabled=true;b.textContent=T('Sending','भेजा जा रहा है');
 var p={kind:K,title:f.dataset.t,site:hi()?'hi':'en',website:$('[name=website]',f).value,fields:fields(f)};
 fetch(API,{method:'POST',body:JSON.stringify(p),headers:{'Content-Type':'text/plain;charset=utf-8'},signal:ac?ac.signal:undefined}).then(function(r){return r.json()}).then(function(j){
  back();if(!j||!j.ok)throw 0;clearRequest(f);var box=f.nextElementSibling;
  box.innerHTML='<h3>'+T('We have received it','हमें मिल गया है')+'</h3><p>'+T('Your reference is','आपकी संदर्भ संख्या है')+' <b>'+E(j.ref)+'</b>. '+T('Please note it down.','इसे लिख लें।')+'</p><p>'+(K==='help'?T('We aim to reply within two working days, in the way you asked. If a court date is near or someone is in custody, call 15100 now.','हम दो कार्य दिवस के भीतर, आपके बताए तरीक़े से उत्तर देने का प्रयास करते हैं। तारीख़ पास हो या कोई हिरासत में हो तो अभी 15100 पर कॉल करें।'):K==='article'?T('The Trust will read it and write to you before anything appears.','ट्रस्ट इसे पढ़ेगा और छपने से पहले आपको लिखेगा।'):T('We will write or call you back.','हम आपको लिखेंगे या कॉल करेंगे।'))+'</p><button class="lk" type="button" data-again>'+T('Go back to the form','फ़ॉर्म पर वापस जाएँ')+'</button>';
  box.hidden=false;f.hidden=true;box.scrollIntoView({block:'center'});box.focus({preventScroll:true})
 }).catch(function(){back();review(f,1)});
}
if(API){
 $$('[data-send]').forEach(function(b){b.textContent=b.dataset.send});
 $$('.draftnote').forEach(function(p){p.textContent=p.closest('main').lang==='hi'?'आपके जवाब सीधे ट्रस्ट को जाते हैं। इन्हें केवल अनुरोध संभालने वाले लोग पढ़ सकते हैं।':'Your answers go straight to the Trust. Only the people who handle requests can read them.'});
 $$('[data-on]').forEach(function(p){p.hidden=p.dataset.on!=='api'});
}
function copyMessage(box){
 var area=$('textarea',box),status=$('[role=status]',box);
 function copied(){status.textContent=T('Copied. Paste into your chosen app, then send.','कॉपी हो गया। अपने ऐप में पेस्ट करके भेजें।')}
 function selectText(){
   area.focus();area.select();area.setSelectionRange(0,area.value.length);
   try{if(d.execCommand('copy')){copied();return}}catch(e){}
   status.textContent=T('Use Copy on the selected text, then paste it into your app.','चुना हुआ संदेश कॉपी करके अपने ऐप में पेस्ट करें।');
 }
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(area.value).then(copied,selectText);else selectText();
}
d.addEventListener('submit',function(e){
 var f=e.target.closest('.fm');if(!f)return;e.preventDefault();
 if(check(f)){if(API&&f.dataset.msg==null)send(f);else review(f)}
});
d.addEventListener('change',function(e){
 var x=e.target;if(x.name==='contact'&&x.form)replyFields(x.form);
});
d.addEventListener('click',function(e){
 if(e.target.closest('[data-clear]')){
  var k=e.target.closest('.ok'),f=k?k.previousElementSibling:e.target.closest('form');clearRequest(f);f.scrollIntoView({block:'start'});
 }
 var ps=e.target.closest('[data-post]');if(ps){W.NYAY_share($('h3',ps.closest('.up')).textContent,new URL(H('updates')+'?post='+ps.dataset.post,$('link[rel=canonical]').href).href);return}
 if(e.target.closest('[data-exit]'))$$('.fm').forEach(clearRequest);
});
$$('.fm').forEach(function(f){
 replyFields(f);
 if(f.dataset.k==='receipt')f.elements.date.max=indiaDate();
 $('button[type=submit]',f).disabled=false;
});
function clip(s,b){var ok=function(){var o=b.textContent;b.textContent=T('Copied','कॉपी हो गया');setTimeout(function(){b.textContent=o},1600)};
  var old=function(){var a=d.createElement('textarea');a.value=s;a.style.position='fixed';a.style.opacity=0;d.body.appendChild(a);a.select();try{if(d.execCommand('copy'))ok();else b.textContent=T('Select and copy manually','चुनकर कॉपी करें')}catch(x){b.textContent=T('Select and copy manually','चुनकर कॉपी करें')}a.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(ok,old);else old()}
d.addEventListener('click',function(e){var t=e.target,b;
  if(b=t.closest('[data-f]')){UF=b.dataset.f;$$('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===UF)});paint();return}
  if(b=t.closest('[data-cd]')){CD=b.dataset.cd;CK='';var pg=b.closest('.pgx');courts();$('.pick',pg).scrollIntoView();$('[data-dist]',pg).focus({preventScroll:true});return}
  if(b=t.closest('.cp')){clip(b.dataset.c,b);return}
  if(b=t.closest('[data-copy]')){clip($('pre',b.closest('details')).textContent,b);return}
  if(b=t.closest('[data-copytext]')){copyMessage(b.closest('.ok'));return}
  if(b=t.closest('[data-again]')){var o=b.closest('.ok');o.hidden=true;o.replaceChildren();o.previousElementSibling.hidden=false;o.previousElementSibling.scrollIntoView({block:'start'});return}
  if(b=t.closest('[data-doc]')){var x=b.closest('details'),h='<html><head><meta charset="utf-8"></head><body><pre style="font:12pt/1.5 \'Times New Roman\',serif;white-space:pre-wrap">'+E($('pre',x).textContent)+'</pre></body></html>',a=d.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+h],{type:'application/msword'}));a.download='nyayshakti-'+b.dataset.doc+'.doc';d.body.appendChild(a);a.click();a.remove();return}
  if(b=t.closest('[data-exit]')){location.replace('https://www.google.com/');return}
  if(b=t.closest('[data-go]')){e.preventDefault();var g=$(b.dataset.go,b.closest('.pgx'));if(g.hidden)g=g.nextElementSibling;g.scrollIntoView({behavior:'smooth'});return}
  if(b=t.closest('.yt')){e.preventDefault();b.outerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';return}
});
var z;d.addEventListener('input',function(e){var t=e.target;if(t.hasAttribute('data-court')){CQ=t.value;clearTimeout(z);z=setTimeout(courts,120)}else if(t.closest('.fm')&&t.closest('.bad')){var w=t.closest('.f'),x=w.tagName==='FIELDSET'?w:t;err(x,'')}});
d.addEventListener('change',function(e){var t=e.target;if(t.hasAttribute('data-dist')){CD=t.value;courts()}else if(t.hasAttribute('data-kind')){CK=t.value;courts()}});
d.addEventListener('toggle',function(e){var t=e.target;if(t.dataset&&t.dataset.g)OG[t.dataset.g]=t.open},true);
if(QS.has('junior')){var jf=$('.pgx[id$=-ask-class] form');if(jf){jf.elements.series.value='Junior workshop';$('[name=classes]',jf).checked=true}}
load();paint();
})();
