/* Search, on every page. The list it looks through (data/search.json) is made by .github/courts/search.js from the pages themselves.
   The search runs on the visitor's own phone: what they type is not sent anywhere. Only words from our own fixed list of topics are counted. */
(function(){
var d=document,W=window,h=d.documentElement.lang==='hi',T=function(a,b){return h?b:a},H=function(u){return (h?'/hi':'')+u};
var $=function(s,r){return (r||d).querySelector(s)},E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var still=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var GLASS='<svg class="ic" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>';
/* shown before anyone types */
var QUICK=[['Help with a problem','समस्या में मदद',[['/citizens/#arrest','Someone was arrested','किसी को गिरफ़्तार किया है'],['/citizens/#notice','A paper came from court','अदालत से काग़ज़ आया है'],['/citizens/#violence','I am not safe at home','मैं घर में सुरक्षित नहीं हूँ'],['/citizens/#online','I lost money online','ऑनलाइन पैसे चले गए'],['/citizens/#fir','Police will not write my complaint','पुलिस शिकायत नहीं लिख रही'],['/citizens/#family','Marriage, children, support money','शादी, बच्चे, गुज़ारा भत्ता'],['/citizens/#land','Land, house or rent','ज़मीन, मकान या किराया'],['/services/','Free lawyer near you','पास में मुफ़्त वकील'],['/rights/','Your rights','आपके अधिकार'],['/urgent/','Urgent numbers','तुरंत मदद के नंबर']]],
['Courts and judges','अदालतें और न्यायाधीश',[['/today/','Today in court','आज अदालत में'],['/courts/','Video links and cause lists','वीडियो लिंक और वाद सूची'],['/rosters/','Rosters and judges on leave','रोस्टर और अवकाश पर न्यायाधीश'],['/calendar/','Court calendar','अदालतों का कैलेंडर'],['/notices/','New notices and judgments','नई सूचनाएँ और फ़ैसले'],['/reading/','Judgment of the week','सप्ताह का फ़ैसला']]],
['Forms, fees and police','फ़ॉर्म, फ़ीस और पुलिस',[['/drafts/','Court forms','अदालती फ़ॉर्म'],['/court-fees/','Court fees','कोर्ट फ़ीस'],['/police/','Police station numbers','थानों के नंबर'],['/vc/','Appearing by video','वीडियो से पेशी']]],
['The Trust and students','ट्रस्ट और विद्यार्थी',[['/camps/','Legal aid camps','कानूनी सहायता शिविर'],['/constitution/','Constitution classes','संविधान की कक्षाएँ'],['/prarambh/','Prarambh Fellowship','प्रारम्भ फ़ेलोशिप'],['/join/','Join us','हमसे जुड़ें'],['/articles/','Articles','लेख'],['/ask-senior/','Ask a senior','वरिष्ठ से पूछें'],['/donate/','Support our work','हमारे काम में सहयोग करें']]]];
/* a number to call, before anything else */
var CALL=[[/^(suicid|depress|atmahatya|आत्महत्या|मरना|marna|tension|tanav|तनाव)/,'14416','My mind is very troubled','मेरा मन बहुत परेशान है','Tele-MANAS. Someone will listen, day and night.','टेली-मानस। कोई आपकी बात सुनेगा, दिन-रात।'],[/^(112|danger|emergency|urgent|ambulance|khatr|खतर|आपातकाल|तुरत)/,'112','I am in danger','मैं ख़तरे में हूँ','Police, fire and ambulance','पुलिस, दमकल और एम्बुलेंस'],[/^(181|violence|domestic|beat|dowry|dahej|marp|maarp|sasural|hinsa|हिसा|मारपीट|दहेज|ससुराल|घरेलू)/,'181','Someone is hurting me at home','घर में कोई मुझे मारता या सताता है','Women’s helpline, day and night','महिला हेल्पलाइन, दिन-रात'],[/^(1930|cyber|fraud|scam|upi|otp|thagi|dhokha|ठगी|धोखा|साइबर)/,'1930','I lost money online','ऑनलाइन मेरे पैसे चले गए','Call now. The first hours matter most.','अभी कॉल करें। शुरुआती घंटे सबसे ज़रूरी हैं।'],[/^(1098|childline|चाइल्डलाइन)/,'1098','A child needs help','एक बच्चे को मदद चाहिए','Childline','चाइल्डलाइन'],[/^(15100|arrest|giraft|zamanat|jamanat|bail|vakil|wakeel|lawyer|muft|गिरफ्तार|जमानत|वकील|मुफ्त)/,'15100','We need a free lawyer','मुफ़्त वकील चाहिए','Free legal aid, all India','निःशुल्क कानूनी सहायता, पूरा भारत']];

function plain(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u093c]/g,'').replace(/\u0901/g,'\u0902').replace(/[\u0966-\u096f]/g,function(n){return n.charCodeAt(0)-2406}).replace(/[’']/g,'').replace(/[^a-z0-9\u0900-\u097f]+/g,' ').trim()}
var STOP={};('the a an of in on at to for from by with and or is are was my me i we our you your it this that how what where who when do does can not no want need please about mera meri mere mujhe hum ka ki ke ko se me mein par hai hain ho gaya gayi kya kaise kahan aur nahi '+plain('मेरा मेरी मेरे मुझे हम का की के को से में पर है हैं हो गया गई क्या कैसे कहाँ और नहीं ने एक चाहिए')).split(' ').forEach(function(w){STOP[w]=1});
var LIGHT={};('court courts police station stations thana form forms judge room '+plain('अदालत कोर्ट थाना थाने फ़ॉर्म न्यायाधीश कमरा')).split(' ').forEach(function(w){LIGHT[w]=1});
/* the same word, written in the other way */
var SAME={ghar:'house',jamin:'land',jameen:'land',lawyer:'vakil',wakil:'vakil',vakeel:'vakil',beil:'bail',jamanat:'zamanat',police:'police',polis:'police',kort:'court',cheque:'138',check:'138',tishazari:'tis',karkarduma:'karkardooma',karkadooma:'karkardooma',dvarka:'dwarka'};
[['रोहिणी','rohini'],['साकेत','saket'],['द्वारका','dwarka'],['तीस','tis'],['हज़ारी','hazari'],['कड़कड़डूमा','karkardooma'],['पटियाला','patiala'],['हाउस','house'],['राउज़','rouse'],['एवेन्यू','avenue'],['चेक','138'],['bounce','138'],['बाउंस','138']].forEach(function(a){SAME[plain(a[0])]=a[1]});

var P=null,N=[],C=[],S=[],F=[],words={},safe={},box,inp,res,quick,open=false,last=null,pushed=false,asked=false,failed=false,said='';
function script(src,name,f){if(W[name])return f();var s=d.createElement('script');s.src=src;s.onload=function(){f()};d.head.appendChild(s)}
function get(u){return fetch(u,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
function learn(s){plain(s).split(' ').forEach(function(w){if(w.length>3)words[w]=1})}
function india(){return new Date(Date.now()+330*6e4).toISOString().slice(0,10)}
var MON=[['January','जनवरी'],['February','फ़रवरी'],['March','मार्च'],['April','अप्रैल'],['May','मई'],['June','जून'],['July','जुलाई'],['August','अगस्त'],['September','सितंबर'],['October','अक्टूबर'],['November','नवंबर'],['December','दिसंबर']];
function day(s){var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s||'');return m?+m[3]+' '+MON[m[2]-1][h?1:0]+' '+m[1]:''}
var WHO={sc:['Supreme Court','सर्वोच्च न्यायालय'],dhc:['Delhi High Court','दिल्ली हाई कोर्ट'],dc:['Delhi district courts','दिल्ली की ज़िला अदालतें'],dslsa:['Delhi legal services (DSLSA)','दिल्ली विधिक सेवा (DSLSA)'],nalsa:['NALSA','NALSA'],bcd:['Bar Council of Delhi','बार काउंसिल ऑफ़ दिल्ली'],bci:['Bar Council of India','बार काउंसिल ऑफ़ इंडिया']};
function load1(){if(asked)return;asked=true;failed=false;
  get('/data/search.json').then(function(j){if(!j){asked=false;failed=true;go();return}
    P=j.map(function(e,i){e.i=i;e.T=' '+plain(e.t+' '+e.h)+' ';e.K=' '+plain(e.k)+' ';e.X=' '+plain(e.x+' '+e.y+' '+e.p+' '+e.q)+' ';learn(e.t+' '+e.h+' '+e.k);if(e.k)plain(e.k).split(' ').forEach(function(w){if(w.length>2)safe[w]=safe[w]===0||e.u==='/urgent/'||e.u==='/citizens/#violence'?0:1});return e});go()});
  Promise.all([get('/data/notices.json'),get('/data/added.json')]).then(function(z){var A=z[0]||{},B=z[1]||{},hold=B.hold||[],hi=B.hi||{},now=new Date().toISOString(),t=india(),ok=function(x){return x&&x.title&&/^https:\/\//.test(x.url)};
    N=(A.items||[]).concat(B.items||[]).filter(function(x){return ok(x)&&hold.indexOf(x.id)<0&&(!x.from||x.from<=now)&&(!x.until||x.until>=t)}).map(function(x){var y=x.hi||hi[x.id]||'';return {t:h&&y||x.title,en:!(h&&y),s:(WHO[x.src]||['',''])[h?1:0],date:x.date,u:x.url,X:' '+plain(x.title+' '+y+' '+(WHO[x.src]||[]).join(' ')+' '+(x.d||[]).join(' '))+' '}})
     .concat((A.judgments||[]).filter(ok).map(function(x){return {t:x.title,en:1,s:T('Supreme Court, ','सर्वोच्च न्यायालय, ')+x.no,date:x.date,u:x.url,X:' '+plain(x.title+' '+x.no+' supreme court judgment')+' '}}));N.sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});go()});
  script('/find.js','NYAY_FIND',function(){var D=W.NYAY_FIND||{};F=(D.f||[]).map(function(a){return {t:h?a[1]:a[0],s:h?a[3]:a[2],u:a[4],T:' '+plain(a[0]+' '+a[1])+' ',X:' '+plain(a.slice(0,4).join(' ')+' form फ़ॉर्म')+' '}});S=(D.p||[]).map(function(a){return {t:h?a[5]||a[0]:a[0],s:h?a[6]:a[1],n:a[2],u:a[3],T:' '+plain(a[0]+' '+a[5])+' ',X:' '+plain(a[4]+' '+a[1]+' '+a[6]+' police station thana थाना')+' '}});F.concat(S).forEach(function(x){learn(x.T)});go()});
  var day1=get('/data/courts.json');script('/courts.js','NYAY_COURTS',function(){day1.then(function(j){var add={};((j||{}).courts||[]).forEach(function(c){var k=String(c.district||'').toLowerCase();(add[k]=add[k]||[]).push(c)});
    C=[];(W.NYAY_COURTS||{districts:[]}).districts.forEach(function(x){var rows=x.rows.slice();(add[x.en.toLowerCase()]||[]).concat(add[x.id]||[]).forEach(function(c){var i=-1;rows.forEach(function(r,j){if(r[0].toLowerCase()===String(c.court).toLowerCase())i=j});if(c.gone){if(i>=0)rows.splice(i,1);return}var r=[c.court,c.judge||'',c.room||'',/^https?:\/\/[^\s"'<>]+$/i.test(c.link||'')?c.link:'',i>=0?rows[i][4]:''];if(i>=0)rows[i]=r;else rows.push(r)});
      var place=h?(x.id==='rouse'?x.cxh:x.hi+' ज़िला, '+x.cxh):(x.id==='rouse'?x.cx:x.en+' District, '+x.cx),dt=plain(x.en+' '+x.hi+' '+x.cx+' '+x.cxh+' '+x.id+' court');
      rows.forEach(function(r){C.push({t:r[0],s:[r[1],r[2]?T('room ','कमरा ')+r[2]:'',place].filter(Boolean).join(', '),v:r[3],u:H('/courts/'+x.id+'/'),T:' '+plain(r[0]+' '+r[1])+' ',X:' '+plain(r[0]+' '+r[1]+' '+(r[2]||'')+' '+(r[4]||''))+' '+dt+' '});learn(r[1])})});go()})})}

/* how well one word fits: the whole word, its beginning, or a longer form of it */
function fit(t,w){if(t.indexOf(' '+w+' ')>=0)return 3;if(w.length>1&&t.indexOf(' '+w)>=0)return 2;if(/^[a-z]{6,}$/.test(w)){var b=w.replace(/(ing|ed|es|s)$/,'');if(b!==w&&b.length>3&&t.indexOf(' '+b)>=0)return 1.5}return 0}
function near(a,b){var m=a.length,n=b.length,k=m>7?2:1;if(Math.abs(m-n)>k)return 9;var p=[],q,i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){q=[i];for(j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]<=k?p[n]:9}
function known(w){if(words[w])return true;for(var k in words)if(k.indexOf(w)===0)return true;return P.some(function(e){return fit(e.X,w)})||[C,N,F,S].some(function(L){return L.some(function(x){return fit(x.X,w)})})}
function fix(w){var best='',m=9;for(var k in words){if(k[0]!==w[0])continue;var n=near(w,k);if(n<m||n===m&&k.length===w.length){m=n;best=k}}return m<9?best:''}
function all(L,k,f){return L.filter(function(x){return k.every(function(w){return /^\d{1,3}$/.test(w)&&w!=='138'?new RegExp('(^|\\D)0*'+(+w)+'(\\D|$)').test(x.X):fit(x.X,w)})}).map(function(x){return [k.reduce(function(n,w){return n+fit(x.T||'',w)},0),x]}).sort(function(a,b){return b[0]-a[0]}).map(function(a){f&&f(a[0]);return a[1]})}
function look(q){
  var w=plain(q).split(' ').filter(Boolean),k=w.filter(function(x){return !STOP[x]}),changed=false;if(!k.length)k=w;
  k=k.map(function(x,i){if(SAME[x])return SAME[x];if(x.length>3&&!(i===k.length-1&&x.length<5)&&!/^\d+$/.test(x)&&!known(x)){var y=fix(x);if(y){changed=true;return y}}return x}).filter(function(x,i,a){return a.indexOf(x)===i});
  var hard=k.filter(function(x){return !LIGHT[x]}),R={k:k,m:k.concat(w.filter(function(x){return !STOP[x]&&k.indexOf(x)<0})),fixed:changed?k.join(' '):''};
  var page=function(e,ws){var n=0,hit=0;ws.forEach(function(x){var s=Math.max(4*fit(e.T,x),3.6*fit(e.K,x),fit(e.X,x));if(s){hit++;n+=s}});return [hit,n+(hit&&!e.p?1.5:0)+(hit&&e.k&&e.u.indexOf('/citizens/#')===0?2:0)]};
  var L=P.map(function(e){var a=page(e,k);return [a[0]===k.length?a[1]:0,e]}).filter(function(a){return a[0]});
  if(!L.length&&hard.length>1)L=P.map(function(e){var a=page(e,hard);return [a[1]>=5?a[0]*20+a[1]:0,e]}).filter(function(a){return a[0]});
  L.sort(function(a,b){return b[0]-a[0]||a[1].i-b[1].i});var per={},seen={};R.top=L.length?L[0][0]/k.length:0;R.P=L.map(function(a){return a[1]}).filter(function(e){var u=e.u.split('#')[0];if(seen[e.t])return false;seen[e.t]=1;per[u]=(per[u]||0)+1;return per[u]<4});
  var best={};['C','S','F','N'].forEach(function(n){best[n]=0;R[n]=hard.length?all({C:C,S:S,F:F,N:N}[n],n==='S'||n==='F'?hard:k,function(s){best[n]=Math.max(best[n],s/k.length)}):[]});R.best=best;return R}

function mark(s,k){var o='',re=/[A-Za-z0-9\u0900-\u097f\u00c0-\u024f]+/g,m,i=0;while(m=re.exec(s)){var p=plain(m[0]),on=p&&k.some(function(w){return p.indexOf(w)===0||w.length>5&&p.length>3&&w.indexOf(p)===0});o+=E(s.slice(i,m.index))+(on?'<mark>'+E(m[0])+'</mark>':E(m[0]));i=m.index+m[0].length}return o+E(s.slice(i))}
function bit(s,k){if(!s)return '';var re=/[A-Za-z0-9\u0900-\u097f]+/g,m,at=0;while(m=re.exec(s)){var p=plain(m[0]);if(k.some(function(w){return p.indexOf(w)===0})){at=m.index;break}}
  var a=at>70?s.lastIndexOf(' ',at-40)+1:0,b=s.length>a+150?s.lastIndexOf(' ',a+150):s.length;return (a?'… ':'')+mark(s.slice(a,b),k)+(b<s.length?' …':'')}
var jump='fragmentDirective' in d;
function address(e){var t=h?e.h:e.t,u=H(e.u);return !e.p||!jump||/#(arrest|notice|violence|online|fir|family|pension|land|wages|falsecase|shop|other)$/.test(u)?u:u+(u.indexOf('#')<0?'#':'')+':~:text='+encodeURIComponent(t).replace(/-/g,'%2D')}
function group(key,title,n,rows,more){return !n?'':'<section class="zg"><h2>'+title+'</h2><ul>'+(big[key]?rows:rows.slice(0,5)).join('')+'</ul>'+(rows.length>5&&!big[key]?'<button type="button" class="b line" data-zmore="'+key+'">'+T('Show more','और दिखाएँ')+'</button>':'')+(more||'')+'</section>'}
var big={};
function go(){if(!box||!open)return;var q=inp.value.trim();
  try{var st=history.state;if(st&&st.nysearch)history.replaceState({nysearch:1,q:q},'')}catch(e){}
  if(q.length<2){res.innerHTML='';quick.hidden=false;return}quick.hidden=true;
  if(failed){res.innerHTML='<p class="zn">'+T('The search could not open. Please check your internet and try again.','खोज नहीं खुल सकी। इंटरनेट देखकर फिर कोशिश करें।')+'</p>'+talk();return}
  if(!P){res.innerHTML='<p class="zn">'+T('Looking…','खोज रहे हैं…')+'</p>';return}
  var R=look(q),k=R.k,o='',num=null;k.some(function(w){return CALL.some(function(c){if(c[0].test(w)){num=c;return true}})});
  if(num)o+='<a class="zc" href="tel:'+num[1]+'"><span><b>'+E(T(num[2],num[3]))+'</b><small>'+E(T(num[4],num[5]))+'</small></span><strong>'+num[1]+'</strong></a>';
  var G=[[R.top>6?R.top+3:R.top,group('p',T('On this website','इस वेबसाइट पर'),R.P.length,cut('p',R.P).map(function(e){return '<li><a href="'+E(address(e))+'"><b>'+mark(h?e.h:e.t,R.m)+'</b>'+(e.p?'<small>'+E(h?e.q:e.p)+'</small>':'')+'<span>'+bit(h?e.y:e.x,R.m)+'</span></a></li>'}))],
   [R.best.C*4,group('c',T('Courts and judges','अदालतें और न्यायाधीश'),R.C.length,cut('c',R.C).map(function(x){return '<li class="za"><a href="'+E(x.u)+'" lang="en"><b>'+mark(x.t,R.m)+'</b><span>'+mark(x.s,R.m)+'</span></a>'+(x.v?'<a class="b line" href="'+E(x.v)+'" target="_blank" rel="noopener">'+T('Video link','वीडियो लिंक')+'<i class="vh"> '+E(x.t)+'</i></a>':'')+'</li>'}))],
   [R.best.S*4.2,group('s',T('Police stations','थाने'),R.S.length,cut('s',R.S).map(function(x){return '<li class="za"><a href="'+H('/police/')+'"><b>'+mark(x.t,R.m)+'</b><span>'+E(x.s)+'</span></a><a class="b call" href="tel:'+E(x.u)+'">'+T('Call ','कॉल करें ')+E(x.n)+'</a></li>'}))],
   [R.best.F*4.1,group('f',T('Forms','फ़ॉर्म'),R.F.length,cut('f',R.F).map(function(x){return '<li><a href="'+E(x.u)+'" target="_blank" rel="noopener"><b>'+mark(x.t,R.m)+'</b><small>'+E(x.s)+'</small></a></li>'}))],
   [R.N.length?1:0,group('n',T('Notices and judgments','सूचनाएँ और फ़ैसले'),R.N.length,cut('n',R.N).map(function(x){return '<li><a href="'+E(x.u)+'" target="_blank" rel="noopener"><b'+(x.en?' lang="en"':'')+'>'+mark(x.t,R.m)+'</b><small>'+E(x.s)+', '+day(x.date)+'</small></a></li>'}))]];
  G=G.filter(function(g){return g[1]}).sort(function(a,b){return b[0]-a[0]});
  if(R.fixed&&G.length)o='<p class="zn">'+T('Showing results for ','इसके नतीजे: ')+'<b>'+E(R.fixed)+'</b></p>'+o;
  o+=G.map(function(g){return g[1]}).join('');
  if(!G.length)o+='<p class="zn"><b>'+T('Nothing found for ','कुछ नहीं मिला: ')+'“'+E(q)+'”.</b> '+T('Try one simple word, like bail, rent or Saket. Or ask us.','एक आसान शब्द लिखें, जैसे ज़मानत, किराया या साकेत। या हमसे पूछें।')+'</p>';
  res.innerHTML=o+talk(G.length);clearTimeout(tally.t);tally.t=setTimeout(function(){tally(k,G.length)},2500)}
function cut(key,L){return big[key]?L.slice(0,40):L.slice(0,6)}
function talk(n){return '<div class="zt"><h2>'+(n?T('Did not find it? Talk to us','नहीं मिला? हमसे बात करें'):T('Talk to us','हमसे बात करें'))+'</h2><div class="btns"><a class="b call" href="tel:+919319275035">'+T('Call ','कॉल करें ')+'93192 75035</a><a class="b line" href="https://wa.me/919319275035" target="_blank" rel="noopener">WhatsApp</a><a class="b line" href="tel:15100">'+T('Free legal aid 15100','निःशुल्क सहायता 15100')+'</a></div></div>'}

/* what people look for. A word is counted only if it is on our own list of topics (data/search.json, "k").
   Names, numbers and every other word are never sent. Words about danger and violence are not counted. */
var sent={};
function tally(k,n){var g=navigator,host=location.hostname.replace(/^www\./,'');if(host!=='nyayshakti.org'||W.top!==W||g.globalPrivacyControl||g.doNotTrack==='1')return;
  var L=k.filter(function(w){return safe[w]===1&&!/\d/.test(w)});if(!n&&!L.length)L=['nothing-found'];
  L.forEach(function(w){if(sent[w]||Object.keys(sent).length>7)return;sent[w]=1;var i=new Image();i.referrerPolicy='no-referrer';i.src='https://nyayshakti.goatcounter.com/count?e=true&p='+encodeURIComponent('search/'+w)+'&t='+encodeURIComponent('Search: '+w)+'&rnd='+Math.random().toString(36).slice(2,7)})}

function make(){box=d.createElement('div');box.className='zs';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',T('Search this website','इस वेबसाइट पर खोजें'));
  box.innerHTML='<div class="zh"><form class="w" role="search"><label class="vh" for="zq">'+T('Type one or two words, in Hindi or English','एक या दो शब्द लिखें, हिन्दी या अंग्रेज़ी में')+'</label><div class="zi">'+GLASS+'<input id="zq" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="80" placeholder="'+T('bail, rent, Saket court','ज़मानत, किराया, साकेत कोर्ट')+'"></div><button class="mx" type="button" data-zx><span>'+T('Close','बंद करें')+'</span><i></i></button></form></div><div class="w zb"><div data-zr aria-live="polite"></div><div data-zq></div></div>';
  quick=$('[data-zq]',box);res=$('[data-zr]',box);inp=$('input',box);
  quick.innerHTML='<p class="zn">'+T('Type one or two words, in Hindi or English. Or touch a topic.','एक या दो शब्द लिखें, हिन्दी या अंग्रेज़ी में। या कोई विषय छुएँ।')+'</p>'+QUICK.map(function(g){return '<section class="zg"><h2>'+E(T(g[0],g[1]))+'</h2><div class="zp">'+g[2].map(function(a){return '<a href="'+H(a[0])+'">'+E(T(a[1],a[2]))+'</a>'}).join('')+'</div></section>'}).join('');
  d.body.appendChild(box);
  var z;inp.addEventListener('input',function(){big={};clearTimeout(z);z=setTimeout(go,130)});
  $('form',box).addEventListener('submit',function(e){e.preventDefault();clearTimeout(z);go();inp.blur()});
  box.addEventListener('click',function(e){var b=e.target.closest('[data-zx]');if(b){close();return}if(b=e.target.closest('[data-zmore]')){var key=b.dataset.zmore,ix=[].indexOf.call(b.parentNode.parentNode.children,b.parentNode);big[key]=1;go();var s=res.children[ix],a=s&&s.querySelectorAll('li a')[5];if(a)a.focus({preventScroll:true});return}
    var a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return;var u;try{u=new URL(a.href)}catch(x){return}
    if(u.origin===location.origin&&u.pathname===location.pathname){e.preventDefault();hide();try{history.replaceState(null,'')}catch(x){}pushed=false;if(location.hash===u.hash.split(':~:')[0]&&u.hash){var y=d.getElementById(u.hash.slice(1).split(':~:')[0]);if(y)y.scrollIntoView();else location.href=u.href}else if(u.hash)location.href=u.href;else scrollTo({top:0,behavior:still?'auto':'smooth'})}});
}
function show(q,back){if(!box)make();if(open){inp.focus();return}var m=$('#menu');if(m&&!m.hidden&&$('.mx',m))$('.mx',m).click();
  open=true;last=d.activeElement;box.hidden=false;box.scrollTop=0;d.body.style.overflow='hidden';if(q!==undefined)inp.value=q;
  if(!back)try{history.pushState({nysearch:1,q:inp.value},'');pushed=true}catch(e){pushed=false}else pushed=true;
  load1();go();inp.focus({preventScroll:true});if(inp.value)inp.select()}
function hide(){if(!open)return;open=false;box.hidden=true;d.body.style.overflow='';clearTimeout(tally.t);if(last&&last.focus&&last!==d.body)last.focus({preventScroll:true})}
function close(){var p=pushed;pushed=false;hide();if(p)try{if(history.state&&history.state.nysearch)history.back()}catch(e){}}
W.addEventListener('popstate',function(e){var s=e.state;if(s&&s.nysearch)show(s.q||'',true);else{pushed=false;hide()}});
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-search],.bar a[href$="#find"]');if(!b||e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopPropagation();show()},true);
d.addEventListener('keydown',function(e){if(open){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}if(e.key==='Tab'){var f=[].filter.call(box.querySelectorAll('a[href],button,input'),function(x){return x.offsetParent}),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}return}
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test((d.activeElement||{}).tagName||'')){e.preventDefault();show()}},true);
/* back from a result: the same search is still there */
try{var s0=history.state;if(s0&&s0.nysearch)show(s0.q||'',true)}catch(e){}
W.NYAY_search=show;
})();
