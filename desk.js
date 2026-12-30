/* the advocates' desk: one search, saved courts, today in court, the judgment of the week */
(function(){
var d=document,W=window,X=W.NYAY_X;if(!X)return;
var $=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))},h=d.documentElement.lang==='hi',T=X.T,E=X.E,H=X.H,I={"star": "<svg class=\"ic\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M229.06,108.79l-48.7,42,14.88,62.79a8.4,8.4,0,0,1-12.52,9.17L128,189.09,73.28,222.74a8.4,8.4,0,0,1-12.52-9.17l14.88-62.79-48.7-42A8.46,8.46,0,0,1,31.73,94L95.64,88.8l24.62-59.6a8.36,8.36,0,0,1,15.48,0l24.62,59.6L224.27,94A8.46,8.46,0,0,1,229.06,108.79Z\" opacity=\".22\"/><path d=\"M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z\"/></svg>", "phone": "<svg class=\"ic\" viewBox=\"0 0 256 256\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M215.94,182.08A48.33,48.33,0,0,1,168,224,136,136,0,0,1,32,88,48.33,48.33,0,0,1,73.92,40.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L81.32,125a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,215.94,182.08Z\" opacity=\".22\"/><path d=\"M144.27,45.93a8,8,0,0,1,9.8-5.66,86.22,86.22,0,0,1,61.66,61.66,8,8,0,0,1-5.66,9.8A8.23,8.23,0,0,1,208,112a8,8,0,0,1-7.73-5.94,70.35,70.35,0,0,0-50.33-50.33A8,8,0,0,1,144.27,45.93Zm-2.33,41.8c13.79,3.68,22.65,12.54,26.33,26.33A8,8,0,0,0,176,120a8.23,8.23,0,0,0,2.07-.27,8,8,0,0,0,5.66-9.8c-5.12-19.16-18.5-32.54-37.66-37.66a8,8,0,1,0-4.13,15.46Zm81.94,95.35A56.26,56.26,0,0,1,168,232C88.6,232,24,167.4,24,88A56.26,56.26,0,0,1,72.92,32.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,109.39,104c-.18.27-.37.52-.57.77L88,129.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,223.88,183.08Zm-15.88-2s-.07,0-.11,0h0l-47-21.05-24.35,20.71a8.44,8.44,0,0,1-.74.56,16,16,0,0,1-15.75,1.14c-18.73-9.05-37.4-27.58-46.46-46.11a16,16,0,0,1,1-15.7,6.13,6.13,0,0,1,.57-.77L96,95.15l-21-47a.61.61,0,0,1,0-.12A40.2,40.2,0,0,0,40,88,128.14,128.14,0,0,0,168,216,40.21,40.21,0,0,0,208,181.07Z\"/></svg>"},Q=new URLSearchParams(location.search);
function load(k,dflt){try{return JSON.parse(localStorage.getItem(k))||dflt}catch(e){return dflt}}
function keep(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function say(t){if(W.NYAY_toast)W.NYAY_toast(t)}
var wait={};function need(src,name,f){if(W[name])return f();if(wait[name])return wait[name].push(f);wait[name]=[f];var s=d.createElement('script');s.src=src;s.onload=function(){var a=wait[name];wait[name]=null;a.forEach(function(g){g()})};s.onerror=function(){wait[name]=null};d.head.appendChild(s)}
var courts=function(f){need('/courts.js','NYAY_COURTS',f)};
/* every court with this morning's changes */
function all(){var add={};(X.data().courts||[]).forEach(function(c){var k=(c.district||'').toLowerCase();(add[k]=add[k]||[]).push(c)});
  return W.NYAY_COURTS.districts.map(function(x){var rows=x.rows.slice();(add[x.en.toLowerCase()]||[]).concat(add[x.id]||[]).forEach(function(c){var i=-1;rows.forEach(function(r,j){if(r[0].toLowerCase()===String(c.court).toLowerCase())i=j});if(c.gone){if(i>=0)rows.splice(i,1);return}var r=[c.court,c.judge||'',c.room||'',X.url(c.link),i>=0?rows[i][4]:'',c.on||''];if(i>=0)rows[i]=r;else rows.push(r)});return {x:x,rows:rows,pdf:X.url((X.data().lists||{})[x.id])||x.pdf}})}
function place(x){return h?(x.id==='rouse'?x.cxh:x.hi+' ज़िला, '+x.cxh):(x.id==='rouse'?x.cx:x.en+' District, '+x.cx)}

/* saved courts: they stay on this phone only */
var K='nycourts';
function mine(){var a=load(K,[]);return Array.isArray(a)?a.filter(function(s){return typeof s==='string'}):[]}
function marks(r){var a=mine();$$('[data-save]',r).forEach(function(b){var on=a.indexOf(b.dataset.save)>=0;b.setAttribute('aria-pressed',on);$('span',b).textContent=on?T('Saved','सहेजी हुई'):T('Save','सहेजें')})}
W.NYAY_marks=marks;
var empty={};
function saved(){$$('[data-saved]').forEach(function(el,n){if(!(n in empty))empty[n]=el.innerHTML;var a=mine();if(!a.length){el.innerHTML=empty[n];return}
  courts(function(){var o='';all().forEach(function(l){var x=l.x,got=a.filter(function(s){return s.split('|')[0]===x.id});if(!got.length)return;
    o+='<section class="sd2"><h3>'+E(place(x))+'</h3><div class="btns cb">'+X.causeBtn(x,'line')+'</div><ul class="cr">'+got.map(function(s){var nm=s.slice(x.id.length+1),r=l.rows.filter(function(r){return r[0]===nm})[0];return r?X.courtRow(r,x,l.pdf):'<li><div><b lang="en">'+E(nm)+'</b><span>'+T('No longer in the court’s list.','अब अदालत की सूची में नहीं है।')+'</span></div><p></p><button type="button" class="b line" data-save="'+E(s)+'">'+I.star+'<span></span></button></li>'}).join('')+'</ul></section>'});
    el.innerHTML=o||empty[n];marks(el)})})}
d.addEventListener('click',function(e){var b=e.target.closest('[data-save]');if(!b)return;var a=mine(),k=b.dataset.save,i=a.indexOf(k);if(i>=0)a.splice(i,1);else a.push(k);if(!keep(K,a)){say(T('This browser does not allow saving.','यह ब्राउज़र सहेजने नहीं देता।'));return}
  say(i>=0?T('Removed from your saved courts','आपकी सहेजी अदालतों से हटाई'):T('Saved. Find it under Today in court.','सहेज ली। “आज अदालत में” पेज पर मिलेगी।'));marks(d);if(!b.closest('[data-saved]')||i>=0)saved()});

/* today in court */
var WD=[['Sunday','रविवार'],['Monday','सोमवार'],['Tuesday','मंगलवार'],['Wednesday','बुधवार'],['Thursday','गुरुवार'],['Friday','शुक्रवार'],['Saturday','शनिवार']];
function india(){return new Date(Date.now()+330*6e4).toISOString().slice(0,10)}
function shift(s,n){return new Date(Date.parse(s+'T00:00:00Z')+n*864e5).toISOString().slice(0,10)}
function status(c,s){var C=W.NYAY_CAL,m=s.slice(5,7),dd=+s.slice(8),k=m+s.slice(8),wd=new Date(s+'T00:00:00Z').getUTCDay(),n=C.days[c][k],nm=n&&C.names[n][h?1:0],sec=wd===6&&dd>=8&&dd<=14;
  if((n==='sv'||n==='wv')&&(wd===0||sec&&c!=='s'))return [0,nm,''];
  if(n==='sv'||n==='wv')return c==='d'?[k<='0623'&&n==='sv'?0:2,nm,k<='0623'&&n==='sv'?T('Magistrates’ courts are closed too.','मजिस्ट्रेट अदालतें भी बंद हैं।'):T('Courts of Judicial Magistrates First Class still sit.','प्रथम श्रेणी न्यायिक मजिस्ट्रेट की अदालतें बैठती हैं।')]:[2,nm,T('Vacation benches sit for urgent matters.','तत्काल मामलों के लिए अवकाश पीठें बैठती हैं।')];
  if(n)return [0,nm,''];if(wd===0)return [0,T('Sunday','रविवार'),''];if(sec&&c!=='s')return [0,T('Second Saturday','दूसरा शनिवार'),''];
  if(c==='h'&&(k==='0403'||k==='0522'))return [1,T('Sitting on this Saturday','इस शनिवार को बैठेगी'),''];
  if(wd===6&&c!=='d')return [2,T('Saturday','शनिवार'),T('The judges do not usually sit. Check the cause list.','न्यायाधीश आम तौर पर नहीं बैठते। वाद सूची देखें।')];
  if(c==='s'&&k>='0531'&&k<='0711')return [2,T('Partial working day','आंशिक कार्य दिवस'),T('Only some benches sit.','कुछ ही पीठें बैठती हैं।')];
  return [1,T('Working day','कार्य दिवस'),'']}
var sec=$('[data-today]');
if(sec&&W.NYAY_CAL){var A='2027-01-01',Z='2027-12-31',now=india(),cur=now<A?A:now>Z?Z:now;
  if(/^2027-\d\d-\d\d$/.test(Q.get('date')||''))cur=Q.get('date');
  var show=function(){var wd=new Date(cur+'T00:00:00Z').getUTCDay();$('[data-day]',sec).innerHTML=(cur===now?'<small>'+T('Today','आज')+'</small>':cur===shift(now,1)?'<small>'+T('Tomorrow','कल')+'</small>':'')+WD[wd][h?1:0]+', '+X.day(cur);
    var nt=$('[data-daynote]',sec);nt.hidden=!(now<A);nt.textContent=now<A?T('Our calendar begins on 1 January 2027. For the last days of 2026, look at the court’s own notice.','हमारा कैलेंडर 1 जनवरी 2027 से शुरू होता है। 2026 के आख़िरी दिनों के लिए अदालत की अपनी सूचना देखें।'):'';
    $$('[data-op]',sec).forEach(function(b){var r=status(b.dataset.op,cur);b.className=['shut','open','part'][r[0]];$('strong',b).textContent=[T('Closed','बंद'),T('Open','खुली'),T('Partly open','आंशिक रूप से खुली')][r[0]];$('span',b).textContent=r[1]+(r[2]?'. '+r[2]:'')});
    $$('[data-dn]',sec).forEach(function(b){b.disabled=+b.dataset.dn<0?cur<=A:cur>=Z})};
  sec.addEventListener('click',function(e){var b=e.target.closest('[data-dn]');if(b&&!b.disabled){cur=shift(cur,+b.dataset.dn);show()}});show()}
var ms=$('[data-mydist]'),mb=$('[data-mine]');
function district(){if(!ms)return;courts(function(){var L=all(),id=ms.value||load('nydist','')||(mine()[0]||'').split('|')[0];
  if(ms.options.length<2)ms.innerHTML+=L.map(function(l){return '<option value="'+l.x.id+'">'+E(h?l.x.hi:l.x.en)+', '+E(h?l.x.cxh:l.x.cx)+'</option>'}).join('');
  var l=L.filter(function(l){return l.x.id===id})[0];ms.value=l?id:'';if(!l){mb.innerHTML='';return}
  var x=l.x,seen=(X.data().checked||{})[x.id];
  mb.innerHTML='<div class="btns cb">'+X.causeBtn(x)+'<a class="b line" href="'+H('courts')+x.id+'/">'+T('Video links of this district','इस ज़िले के वीडियो लिंक')+'</a></div>'+X.tiles(x)+'<div class="two2"><div data-live="leave" data-d="'+x.id+'"></div><div data-live="rosters" data-d="'+x.id+'"></div></div>'+(seen?'<p class="small">'+T('Read from the court’s own pages on ','अदालत के अपने पेजों से पढ़ा गया: ')+X.day(seen)+T('.','।')+'</p>':'');
  $$('[data-live=leave]',mb).forEach(X.leave);$$('[data-live=rosters]',mb).forEach(X.rost)})}
if(ms)ms.addEventListener('change',function(){keep('nydist',ms.value);district()});

/* one search for courts, forms, police stations and tools */
var F=$('[data-find=here]'),out=$('[data-hits]');
function plain(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u093c]/g,'').replace(/[०-९]/g,function(n){return n.charCodeAt(0)-2406}).replace(/[^a-z0-9\u0900-\u097f]+/g,' ').trim()}
var SW=['court','courts','the','of','no','room','judge','for','in','police','station','thana','form','forms','अदालत','कोर्ट','कमरा','थाना','फॉर्म','न्यायाधीश'],SY=[[/परिवार|पारिवारिक|कुटुब/g,'family'],[/महिला/g,'mahila'],[/जमानत/g,'bail'],[/वकालतनामा/g,'vakalatnama'],[/शपथपत्र|हलफनामा/g,'affidavit'],[/रोहिणी/g,'rohini'],[/साकेत/g,'saket'],[/द्वारका/g,'dwarka'],[/तीस हजारी/g,'tis hazari'],[/कडकडडूमा/g,'karkardooma'],[/पटियाला हाउस/g,'patiala house'],[/राउज एवेन्यू/g,'rouse avenue'],[/cheque bounce|चेक बाउस/g,'138']];
function hits(q){var p=plain(q);SY.forEach(function(s){p=p.replace(s[0],s[1])});var w=p.split(' ').filter(Boolean),k=w.filter(function(x){return SW.indexOf(x)<0});return k.length?k:w}
function has(t,w){return w.every(function(x){return /^\d{1,3}$/.test(x)&&x!=='138'?new RegExp('(^|\\D)0*'+(+x)+'(\\D|$)').test(t):(' '+t).indexOf(' '+x)>=0||x.length>3&&t.indexOf(x)>=0})}
function group(t,n,b){return n?'<section class="hg"><h2>'+t+' <small>'+n+'</small></h2>'+b+'</section>':''}
function go(){var q=$('input',F).value.trim();if(q.length<2){out.innerHTML='';return}
  courts(function(){need('/find.js','NYAY_FIND',function(){if($('input',F).value.trim()!==q)return;var w=hits(q),D=W.NYAY_FIND,o='',L=[];
    all().forEach(function(l){var x=l.x,dt=plain(x.en+' '+x.hi+' '+x.cx+' '+x.cxh+' '+x.id);l.rows.forEach(function(r){if(has(plain(r[0]+' '+r[1]+' '+(r[2]||'')+' '+(r[4]||''))+' '+dt,w))L.push([r,x,l.pdf])})});
    var t=D.t.filter(function(a){return has(plain(a.slice(1).join(' ')),w)}),f=D.f.filter(function(a){return has(plain(a.slice(0,4).join(' ')+' form'),w)}),p=D.p.filter(function(a){return has(plain(a[4]+' '+a[1]),w)}),head=plain(w.join(' '));
    p.sort(function(a,b){return (plain(b[0]).indexOf(head)===0)-(plain(a[0]).indexOf(head)===0)});
    o+=group(T('Tools','सुविधाएँ'),t.length,'<ul class="cr hfl">'+t.map(function(a){return '<li><div><b>'+E(h?a[2]:a[1])+'</b></div><p></p><a class="b line" href="'+H(a[0])+'">'+T('Open','खोलें')+'<i class="vh"> '+E(h?a[2]:a[1])+'</i></a></li>'}).join('')+'</ul>');
    o+=group(T('Forms','फ़ॉर्म'),f.length,'<ul class="cr hfl">'+f.slice(0,6).map(function(a){return '<li><div><b>'+E(h?a[1]:a[0])+'</b><span>'+E(h?a[3]:a[2])+'</span></div><p></p><a class="b line" href="'+E(a[4])+'" target="_blank" rel="noopener">'+T('Open the form','फ़ॉर्म खोलें')+'<i class="vh"> '+E(a[0])+'</i></a></li>'}).join('')+'</ul>'+(f.length>6?'<p><a href="'+H('drafts')+'">'+T('See all forms','सभी फ़ॉर्म देखें')+'</a></p>':''));
    var C=group(T('Courts','अदालतें'),L.length,'<ul class="cr">'+L.slice(0,8).map(function(a){var r=a[0].slice();r[2]=(r[2]?r[2]+', ':'')+(h?a[1].cxh:a[1].cx)+(a[1].id==='rouse'?'':' ('+(h?a[1].hi:a[1].en)+')');return X.courtRow(r,a[1],a[2])}).join('')+'</ul>'+(L.length>8?'<p><a class="b line" href="'+H('courts')+'?q='+encodeURIComponent(w.join(' '))+'">'+T('See all '+L.length+' courts','सभी '+L.length+' अदालतें देखें')+'</a></p>':'')),
    S=group(T('Police stations','थाने'),p.length,'<ul class="cr hfl">'+p.slice(0,6).map(function(a){return '<li><div><b>'+E(h?a[5]||a[0]:a[0])+'</b><span>'+E(h?a[6]:a[1])+'</span></div><p></p><a class="b call" href="tel:'+E(a[3])+'">'+I.phone+E(a[2])+'</a></li>'}).join('')+'</ul>'+(p.length>6?'<p><a href="'+H('police')+'?q='+encodeURIComponent(q)+'">'+T('See all police stations','सभी थाने देखें')+'</a></p>':''));
    o+=p.length&&plain(p[0][0]).indexOf(head)===0&&p.length<4?S+C:C+S;
    out.innerHTML=o||'<p class="empty2">'+T('Nothing found. Try one word: a judge’s surname, a room number, or “bail”.','कुछ नहीं मिला। एक शब्द लिखें: न्यायाधीश का उपनाम, कमरा नंबर, या “bail”।')+'</p>';marks(out)})})}
if(F){var inp=$('input',F),z;inp.addEventListener('input',function(){clearTimeout(z);z=setTimeout(go,180)});inp.addEventListener('focus',function(){courts(function(){})},{once:true});F.addEventListener('submit',function(e){e.preventDefault();clearTimeout(z);go();inp.blur()});if(Q.get('q')){inp.value=Q.get('q').slice(0,60);go()}if(location.hash==='#find')setTimeout(function(){inp.focus({preventScroll:true})},200)}
$$('.bar a[href$="#find"]').forEach(function(a){a.addEventListener('click',function(e){if(!F)return;e.preventDefault();$('#find').scrollIntoView();$('input',F).focus({preventScroll:true})})});

/* new notices: read from the official websites every morning and evening (data/notices.json), and what is added by hand (data/added.json) */
var NB=$$('[data-notices]');
if(NB.length&&W.fetch){
  var WHO={sc:['Supreme Court','सर्वोच्च न्यायालय'],dhc:['Delhi High Court','दिल्ली हाई कोर्ट'],dslsa:['Delhi legal services (DSLSA)','दिल्ली विधिक सेवा (DSLSA)'],nalsa:['NALSA','NALSA'],bcd:['Bar Council of Delhi','बार काउंसिल ऑफ़ दिल्ली'],bci:['Bar Council of India','बार काउंसिल ऑफ़ इंडिया']},DN={central:['Central','मध्य'],west:['West','पश्चिम'],newdelhi:['New Delhi','नई दिल्ली'],north:['North','उत्तर'],northwest:['North West','उत्तर-पश्चिम'],southwest:['South West','दक्षिण-पश्चिम'],south:['South','दक्षिण'],southeast:['South East','दक्षिण-पूर्व'],east:['East','पूर्व'],northeast:['North East','उत्तर-पूर्व'],shahdara:['Shahdara','शाहदरा']};
  var who=function(x){if(x.src!=='dc')return (WHO[x.src]||['',''])[h?1:0];var a=(x.d||[]).map(function(i){return (DN[i]||['',''])[h?1:0]});return T('District courts','ज़िला अदालतें')+(a.length&&a.length<9?': '+a.join(', '):'')};
  var J=function(u){return fetch(u,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})};
  Promise.all([J('/data/notices.json'),J('/data/added.json')]).then(function(z){var A=z[0]||{},B=z[1]||{},now=new Date().toISOString(),day=india(),hold=B.hold||[],hi=B.hi||{};if(!z[0]&&!z[1])return;
    var L=(A.items||[]).concat(B.items||[]).filter(function(x){return x&&x.title&&/^https:\/\//.test(x.url)&&hold.indexOf(x.id)<0&&(!x.from||x.from<=now)&&(!x.until||x.until>=day)}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
    var fresh=function(x){return Date.parse(now)-Date.parse(x.from||x.seen||x.date)<36*36e5&&Date.parse(day)-Date.parse(x.date)<6*864e5};
    var row=function(x){var t=h&&(x.hi||hi[x.id]);return '<li><p><span>'+E(who(x))+'</span><time datetime="'+E(x.date)+'">'+X.day(x.date)+'</time>'+(fresh(x)?'<em>'+T('New','नया')+'</em>':'')+'</p><a href="'+E(x.url)+'" target="_blank" rel="noopener"'+(t?'':' lang="en"')+'>'+E(t||x.title)+'</a></li>'};
    var when=A.at?new Date(Date.parse(A.at)+330*6e4).toISOString():'',tm=when?(+when.slice(11,13)%12||12)+':'+when.slice(14,16)+(+when.slice(11,13)<12?' am':' pm'):'';
    NB.forEach(function(el){var n=+el.dataset.notices;if(n){var s=el.closest('[data-newsec]');if(!L.length)return;el.innerHTML='<ul class="nw">'+L.slice(0,n).map(row).join('')+'</ul>';if(s)s.hidden=false;return}
      var k='all',m=14,f=$('[data-nf]'),draw=function(){var a=k==='all'?L:L.filter(function(x){return x.kind===k});el.innerHTML=(when?'<p class="small">'+T('Read from the official websites on ','आधिकारिक वेबसाइटों से पढ़ा गया: ')+X.day(when.slice(0,10))+', '+tm+T('.','।')+(h?' जिन सूचनाओं का शीर्षक अंग्रेज़ी में है, वह वैसा ही दिया गया है।':'')+'</p>':'')+(a.length?'<ul class="nw">'+a.slice(0,m).map(row).join('')+'</ul>'+(a.length>m?'<p class="btns"><button type="button" class="b line" data-nmore>'+T('Show older notices','पुरानी सूचनाएँ दिखाएँ')+'</button></p>':''):'<p class="none1">'+T('Nothing new here at the moment.','अभी यहाँ कुछ नया नहीं है।')+'</p>')};
      f.hidden=false;f.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(!b)return;k=b.dataset.k;m=14;$$('button',f).forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()});el.addEventListener('click',function(e){if(e.target.closest('[data-nmore]')){m+=20;draw()}});draw();
      var g=(A.judgments||[]).filter(function(x){return /^https:\/\/(www\.)?sci\.gov\.in\//.test(x.url)});if(g.length){$('[data-scl]').innerHTML='<ul class="nw">'+g.map(function(x){return '<li><p><span lang="en">'+E(x.no)+'</span><time datetime="'+E(x.date)+'">'+X.day(x.date)+'</time></p><a href="'+E(x.url)+'" target="_blank" rel="noopener" lang="en">'+E(x.title)+'</a></li>'}).join('')+'</ul>';$('[data-scj]').hidden=false}})})}

/* a link that is not working: the form already knows which one */
var af=$('.pgx[id$=-ask-court] form');if(af&&Q.get('place')){af.elements.place.value=Q.get('place').slice(0,200);if(Q.get('what')==='link')af.elements.question.value=T('This link does not open.','यह लिंक नहीं खुलता।')}

/* the judgment of the week */
var wk=$('[data-week]');
if(wk){var J=$$('.jw',wk),n=Math.floor((Date.parse(india())-Date.parse('2026-12-28'))/6048e5),ix=((n%J.length)+J.length)%J.length,rd=load('nyread',[]);wk.classList.add('one1');
  var pick=function(first){var id=location.hash.slice(1),k=J.filter(function(a){return a.id===id})[0]||J[ix];J.forEach(function(a){a.classList.toggle('on1',a===k)});$$('[data-j]').forEach(function(a){var s=$('span',a);if(!s.dataset.t)s.dataset.t=s.textContent;var x=[];if(a.dataset.j===J[ix].id)x.push(T('This week','इस सप्ताह'));if(rd.indexOf(a.dataset.j)>=0)x.push(T('Read','पढ़ लिया'));s.textContent=s.dataset.t+(x.length?' ('+x.join(', ')+')':'')});if(id&&!first)wk.scrollIntoView()},
  tick=function(){$$('[data-done]',wk).forEach(function(b){var on=rd.indexOf(b.dataset.done)>=0;b.hidden=false;b.setAttribute('aria-pressed',on);$('span',b).textContent=on?T('Read','पढ़ लिया'):T('I have read it','मैंने पढ़ लिया')})};
  wk.addEventListener('click',function(e){var b=e.target.closest('[data-done]');if(!b)return;var i=rd.indexOf(b.dataset.done);if(i>=0)rd.splice(i,1);else rd.push(b.dataset.done);keep('nyread',rd);tick();pick(1)});W.addEventListener('hashchange',function(){pick()});tick();pick(1)}

W.NYAY_desk=function(){saved();if(ms)district();if(F&&inp.value)go()};
saved();district();marks(d);
})();
