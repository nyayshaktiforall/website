(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))},h=d.documentElement.lang==='hi',T=function(a,b){return h?b:a};
var MO=[["January", "जनवरी"], ["February", "फ़रवरी"], ["March", "मार्च"], ["April", "अप्रैल"], ["May", "मई"], ["June", "जून"], ["July", "जुलाई"], ["August", "अगस्त"], ["September", "सितंबर"], ["October", "अक्टूबर"], ["November", "नवंबर"], ["December", "दिसंबर"]],WD=[["Sunday", "रविवार"], ["Monday", "सोमवार"], ["Tuesday", "मंगलवार"], ["Wednesday", "बुधवार"], ["Thursday", "गुरुवार"], ["Friday", "शुक्रवार"], ["Saturday", "शनिवार"]],Q=new URLSearchParams(location.search);
/* calendar */
var w=$('.calw');if(w&&window.NYAY_CAL){
 var C=NYAY_CAL,cur={district:'d',high:'h',supreme:'s'}[Q.get('court')]||'d',inp=$('[data-caldate]'),out=$('[data-calans]'),NM={d:'district',h:'high',s:'supreme'};
 var ans=function(){var v=inp.value,m=/^2027-(\d\d)-(\d\d)$/.exec(v);if(!m){out.textContent=v?T('This calendar covers 2027 only.','यह कैलेंडर केवल 2027 का है।'):'';out.className='ans';return}
  var x=new Date(2027,m[1]-1,+m[2]),wd=x.getDay(),k=m[1]+m[2],n=C.days[cur][k],sec=wd===6&&+m[2]>=8&&+m[2]<=14,nm=n&&C.names[n][h?1:0],s='',o=0,vac=(n==='sv'||n==='wv')&&wd!==0&&!(sec&&cur!=='s'),part=cur==='s'&&k>='0531'&&k<='0711';
  if(vac&&cur==='d')s=n==='sv'?(k<='0623'?T('Closed for the summer vacation. The magistrates’ courts are closed too.','गर्मी की छुट्टियों के कारण बंद। मजिस्ट्रेट अदालतें भी बंद हैं।'):T('Closed for the summer vacation, except the courts of Judicial Magistrates First Class.','गर्मी की छुट्टियों के कारण बंद, प्रथम श्रेणी न्यायिक मजिस्ट्रेट की अदालतों को छोड़कर।')):T('Closed for the winter vacation. The vacation order does not cover the courts of Judicial Magistrates First Class.','शीतकालीन अवकाश के कारण बंद। यह आदेश प्रथम श्रेणी न्यायिक मजिस्ट्रेट की अदालतों पर लागू नहीं है।');
  else if(vac)s=nm+T('. Only vacation benches sit, for urgent matters.','। केवल अवकाश पीठें तत्काल मामलों के लिए बैठती हैं।');
  else if(n)s=T('Closed: ','बंद: ')+nm+(h?'।':'.');
  else if(wd===0)s=T('Closed. It is a Sunday.','बंद। यह रविवार है।');
  else if(sec&&cur!=='s')s=T('Closed. It is a second Saturday.','बंद। यह दूसरा शनिवार है।');
  else if(cur==='h'&&(k==='0403'||k==='0522')){s=T('Open. The Court sits on this Saturday.','खुली है। इस शनिवार को अदालत बैठेगी।');o=1}
  else if(wd===6&&cur!=='d')s=T('The judges do not usually sit on Saturdays. Check the cause list.','शनिवार को न्यायाधीश आम तौर पर नहीं बैठते। वाद सूची देखें।');
  else if(part){s=T('Partial working day. Only some benches sit.','आंशिक कार्य दिवस। कुछ ही पीठें बैठती हैं।');o=1}
  else{s=T('Open. It is a working day.','खुली है। यह कार्य दिवस है।');o=1}
  out.textContent=WD[wd][h?1:0]+', '+(+m[2])+' '+MO[m[1]-1][h?1:0]+' 2027: '+s;out.className='ans '+(o?'yes':'no')};
 var show=function(first){w.dataset.c=cur;$$('[data-calc]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.calc===cur)});$$('.mth').forEach(function(m){m.classList.toggle('empty',!$('.k'+cur,m))});ans();
  var q=[];if(cur!=='d')q.push('court='+NM[cur]);if(inp.value)q.push('date='+inp.value);var u=location.pathname+(q.length?'?'+q.join('&'):'');if(!first||q.length)try{history.replaceState(null,'',u+location.hash)}catch(e){}var c=$('link[rel=canonical]');c.href=new URL(u,c.href).href;$$('.lang').forEach(function(a){a.href=(h?'/calendar/':'/hi/calendar/')+(q.length?'?'+q.join('&'):'')})};
 if(/^2027-\d\d-\d\d$/.test(Q.get('date')||''))inp.value=Q.get('date');
 $$('[data-calc]').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.calc;show()})});inp.addEventListener('change',function(){show()});show(1);
}
/* court fee */
var f=$('[data-fee]');if(f){
 var up=function(a,b){return Math.ceil(Math.round(a*100)/100/b)},fee=function(v){return v<=500?Math.ceil(v/10):v<=1000?1.5*Math.ceil(v/10):v<=5000?150+12.2*up(v-1000,100):v<=1e4?638+24.4*up(v-5000,250):v<=2e4?1126+36.5*up(v-1e4,500):v<=3e4?1856+48.8*up(v-2e4,1000):v<=5e4?2344+48.8*up(v-3e4,2000):2832+48.8*up(v-5e4,5000)},
 rs=function(n){return '₹'+(Math.round(n*100)/100).toLocaleString('en-IN',{minimumFractionDigits:Math.round(n*100)%100?2:0,maximumFractionDigits:2})},o=$('[data-feeans]');
 var go=function(first){var t=f.value.replace(/[०-९]/g,function(n){return n.charCodeAt(0)-2406}).toLowerCase(),m=/^\s*(?:₹|rs\.?|रु\.?)?\s*([\d,]*\.?\d+)\s*(lakhs?|lacs?|लाख|crores?|cr|करोड़)?\s*\/?-?\s*$/.exec(t);
  if(!t.trim()){o.textContent='';o.className='ans big'}else if(!m){o.textContent=T('Write the value in figures, for example 5,00,000 or 5 lakh.','मूल्य अंकों में लिखें, जैसे 5,00,000 या 5 लाख।');o.className='ans big no'}else{var v=+m[1].replace(/,/g,'')*(/^(l|लाख)/.test(m[2]||'')?1e5:m[2]?1e7:1);if(!(v>0)||v>1e13){o.textContent=T('Write an amount above zero.','शून्य से अधिक राशि लिखें।');o.className='ans big no'}else{var n=v>5e4?up(v-5e4,5000):0;o.innerHTML='<b>'+rs(fee(v))+'</b> <span>'+T('court fee on a claim of ','कोर्ट फ़ीस, दावा: ')+rs(v)+(n?'<br>'+T('₹2,832 on the first ₹50,000, and ₹48.80 for each of the next '+n.toLocaleString('en-IN')+' steps of ₹5,000','पहले ₹50,000 पर ₹2,832, और उसके बाद ₹5,000 के '+n.toLocaleString('en-IN')+' चरणों में से हर एक पर ₹48.80'):'')+'</span>';o.className='ans big yes'}}
  var u=location.pathname+(f.value.trim()&&m?'?value='+encodeURIComponent(m[0].trim()):'');if(!first)try{history.replaceState(null,'',u)}catch(e){}var c=$('link[rel=canonical]');c.href=new URL(u,c.href).href};
 if(Q.get('value'))f.value=Q.get('value').slice(0,30);f.addEventListener('input',function(){go()});go(1);
}
/* police stations */
var P=$('[data-ps]');if(P){
 var D=$$('.pd'),out=$('[data-psn]'),nk=function(x){return x.toLowerCase().normalize('NFD').replace(/\u093c/g,'').replace(/thana|police station|\bps\b|थाना/g,' ').replace(/[^a-z0-9\u0900-\u097f]+/g,' ').trim()},L=$$('.ps li').map(function(e){return {e:e,k:nk(e.dataset.n),q:nk(e.dataset.n).replace(/ /g,'')}}),first=1;
 var go=function(){var q=nk(P.value),w=q.split(' '),j=q.replace(/ /g,''),n=0;
  L.forEach(function(x){var on=!q||x.q.indexOf(j)>=0||w.every(function(v){return x.k.indexOf(v)>=0});x.on=on;x.e.hidden=!on;if(on)n++});
  $$('.sd').forEach(function(s){s.hidden=!$('li:not([hidden])',s)});
  D.forEach(function(d){var m=$$('li:not([hidden])',d).length;d.hidden=!m;if(q)d.open=m>0;else if(!first)d.open=false;d.classList.toggle('hit',!!q)});
  out.textContent=!q?'':n?(n===1?T('1 police station','1 थाना'):T(n+' police stations',n+' थाने')):T('No police station by that name. Try the area, or fewer letters.','इस नाम का कोई थाना नहीं मिला। इलाक़े का नाम या कम अक्षर लिखें।');
  var u=location.pathname+(q?'?q='+encodeURIComponent(P.value.trim()):'');if(!first)try{history.replaceState(null,'',u)}catch(e){}var c=$('link[rel=canonical]');c.href=new URL(u,c.href).href;$$('.lang').forEach(function(a){a.href=(h?'/police/':'/hi/police/')+(q?'?q='+encodeURIComponent(P.value.trim()):'')});first=0};
 if(Q.get('q')){P.value=Q.get('q').slice(0,60);go();setTimeout(function(){var s=$('#stations');if(s&&!location.hash)s.scrollIntoView()},80)}else first=0;
 P.addEventListener('input',go);
 D.forEach(function(d){d.addEventListener('toggle',function(){if(P.value.trim())return;var c=$('link[rel=canonical]'),o=d.open?d.id:'';if(!d.open&&location.hash!=='#'+d.id)return;try{history.replaceState(null,'',location.pathname+(o?'#'+o:''))}catch(e){}c.href=new URL(location.pathname+(o?'#'+o:''),c.href).href})});
}
})();
