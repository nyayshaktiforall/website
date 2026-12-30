/* Reads the public notice pages of the courts, legal services authorities and the Bar Council of Delhi, morning and
   evening, and writes data/notices.json: the title as the office wrote it, the date and the official link. Nothing else.
   Left out on purpose: jobs, tenders, results, and every notice about one named person.
   data/added.json is kept by hand (Supreme Court or Bar Council of India items, Hindi titles, items to hold back). */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..'),F=ROOT+'/data/notices.json',PG=process.env.PAGES;
const ist=(d=new Date())=>new Date(d.getTime()+330*6e4).toISOString(),TODAY=process.env.DAY||ist().slice(0,10),NOW=process.env.NOW||new Date().toISOString();
const back=n=>new Date(Date.parse(TODAY)-n*864e5).toISOString().slice(0,10);
const DC=[['central','centraldelhi'],['west','westdelhi'],['newdelhi','newdelhi'],['north','northdelhi'],['northwest','rohini'],['southwest','southwestdelhi'],['south','southdelhi'],['southeast','southeastdelhi'],['east','eastdelhi'],['northeast','northeast'],['shahdara','shahdara']];
/* one named person, or a matter only the office's own staff need */
const PERSON=/\b(mr|ms|mrs|sh|shri|smt|dr|adv)\.?\s+[A-Z]|\bD\/\d+|remove[ds]? from the|suspension|suspended|disciplin|debar|proclaim|missing person|licen[cs]e of|enrol?ment no/i;
const STAFF=/tender|quotation|auction|recruit|vacanc|vacant|deputation|typing|stenograph|shorthand|personal assistant|judicial assistant|law (research|clerk)|clerk|contract(ual)? (basis|position)|retired (offic|person)|posts? of|for the post|candidates?\b|appoint|promotion\b|seniority|result|short-?listed|document verification|verification of documents|probationer|attachment of|cr[eè]che|canteen|parking|discount|path labs|diagnostic|pendency|institution, disposal|disposal of national|statistic|waiting list|(extension|continu\w+) of (the )?(term|tenure|contractual)|extension of empanel|empanelment term|term of empanel|corrigendum|termination|counsellor|translator|accounts officer|office bearers|voter|election|nominat|contesting|service\) rules|conditions of service|job post|medi-?claim|insurance|calendar- 20|vacation officers|empanelled operators|bank account|id card|email id|fake \/|hoardings|condemnation|destruction of records|pool car|detention order|punctual|stepping-?up|option form|\bdak\b|expeditious disposal|compliance of direction|weed(ed|ing)|reconstitut|constitution of|leave forwarding|maintenance committee|court auctioneer|names? of \d+ members|against their names|cloud machines/i;
const ROSTER=/roster|duty (of|magistrate|list)|judges? on leave|bail (roster|court)|link (bail|judge)|police station wise/i;
/* what an advocate or a litigant would act on */
const USE=/holiday|closed|closure|closing|vacation|not? sitting|non-?sitting|sitting list|suspend|timing|practice direction|circular|notification|amendment|rules?\b|adjourn|mention|listing|e-?fil|filing|video|hybrid|\bvc\b|webex|jurisdiction|shift(ed|ing)|transfer of (cases|matters|courts?)|lok adalat|samadhan|mediation|legal aid|camp\b|helpline|court fee|stamp|attestation|oath commissioner|certified cop|downtime|down time|advisory|fake website|hague|summons|digital|cause ?list|judgment dated|order dated|empanelment|internship|compensation|directions?|guidelines|arbitration|public notice regarding|social media|aibe|enrol?ment|appearance/i;
const DULL=/^(notice|circular|order|office order|notification|important notice|public notice|note|awftc|letter)?[\s\-–:.]*(dated|dt)?[\s\-–:.]*[\d./\-]*\.?$|^letter dated|^public notice to the general|^(practice direction|notice)$/i;
const H=s=>String(s).replace(/<(script|style)\b[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&#0?39;|&#8217;|&rsquo;|&#x27;/g,'’').replace(/&#8211;|&ndash;/g,'–').replace(/&#8220;|&ldquo;/g,'“').replace(/&#8221;|&rdquo;/g,'”').replace(/&quot;|&#34;/g,'"').replace(/&nbsp;|&#160;/g,' ').replace(/&#0?38;|&amp;/g,'&').replace(/&#\d+;|&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
const dmy=s=>{const m=/\b(\d{1,2})[./-](\d{1,2})[./-](20\d\d)\b/.exec(s||'');if(!m||+m[2]>12||+m[1]>31)return '';return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')};
const fromUrl=u=>{let m=/uploads\/20\d\d\/\d\d\/(20\d\d)(\d\d)(\d\d)/.exec(u);if(m&&+m[2]<=12&&+m[3]<=31&&+m[3])return `${m[1]}-${m[2]}-${m[3]}`;m=/_(\d\d)_(\d\d)_(20\d\d)\./.exec(u);return m&&+m[2]<=12?`${m[3]}-${m[2]}-${m[1]}`:''};
const clean=t=>H(t).replace(/\s*(Accessible Version\s*:.*|Download PDF.*|(View|Download)\s*\(.*)$/i,'').replace(/\s*[\[(]?\s*PDF\s*[\d,.]*\s*[KM]B\s*[\])]?/gi,'').replace(/\s*\([\d,.]+\s*[KM]B\)/gi,'').replace(/^(notices? (&|and) circulars?|listing notices|latest updates)\s+/i,'').replace(/^\d\d[.\-]\d\d[.\-]20\d\d\s*[-–:]*\s*/,'').replace(/\{\s*/g,'(').replace(/\s*\}/g,')').replace(/\s*\(?PDF\s*[\d.,]*\)?\s*([KM]B)?\s*$/i,'').replace(/(\d)of\s*(?=\d)/g,'$1 of ').replace(/([a-z])(\d)/g,'$1 $2').replace(/(\d)([a-z]{3,}|of(?=\d))/g,'$1 $2').replace(/\s+([.,)])/g,'$1').replace(/,(?=[A-Za-z]{3}|(?:19|20)\d\d\b)/g,', ').replace(/^[\s\-–:]+|[\s\-–:]+$/g,'').trim();
/* the same words, put the simple way round: what it is about first, the number after it; capitals made small; no reason for a judge's absence */
const plain=t=>{let m=/^(No\.?\s*[^\s]+)\s+dated\s+([\d.]+)\s*\(([^)]+)\)\s*\(\s*Re:\s*["“]?([\s\S]*?)["”]?\)?\.?$/i.exec(t);if(m)t=m[4].replace(/\.$/,'')+' ('+m[3]+' '+m[1].replace(/^No\.?\s*/i,'No. ')+')';
  const L=t.replace(/[^A-Za-z]/g,'');if(L.length>14&&L.replace(/[^A-Z]/g,'').length>L.length*.8){t=t.toLowerCase().replace(/\b(bci|bcd|aibe|cop|dhc|vc|llb|cm)\b/g,x=>x.toUpperCase());t=t[0].toUpperCase()+t.slice(1)}
  if(/sitting list/i.test(t))t=t.replace(/\s*due to\b[\s\S]*$/i,'');return t.replace(/[.\s]+$/,'')};
const trows=h=>[...h.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].map(x=>x[0]).map(r=>{const td=[...r.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(x=>x[1]),a=/href=["']([^"']+)["']/i.exec(r);if(!td.length||!a)return null;const c=td.filter(x=>!/^\s*\d+\s*$/.test(H(x)));return {t:c[0]||'',u:a[1],d:c.slice(1).map(x=>dmy(H(x))).find(Boolean)||''}}).filter(Boolean);
const links=(h,re)=>[...h.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].filter(m=>re.test(m[1])).map(m=>({t:m[2],u:m[1],d:''}));
const SRC=[
 {id:'sc',days:60,pages:[['https://www.sci.gov.in/notices-and-circulars/',trows],['https://www.sci.gov.in/',h=>links(h,/s3waas\.gov\.in\/.*\.pdf/).filter(x=>/listing notices|notices (&|and|&amp;) circulars/i.test(H(x.t)))]],all:true},
 {id:'dhc',days:90,pages:[['https://delhihighcourt.nic.in/web/notifications-practice-directions',trows],['https://delhihighcourt.nic.in/web/public-notice',trows],['https://delhihighcourt.nic.in/web/updates',trows]]},
 ...DC.map(([d,s])=>({id:'dc',d,days:45,pages:[['https://'+s+'.dcourts.gov.in/document-category/circular-notices/',trows]]})),
 {id:'dslsa',days:75,pages:[['https://delhi.nalsa.gov.in/notifications/',trows],['https://delhi.nalsa.gov.in/circulars/',trows],['https://dslsa.org/',h=>links(h,/s3waas\.gov\.in\/.*\.pdf|dslsa\.org\/[^#]*(notice|adalat|camp)/i)]]},
 {id:'nalsa',days:75,pages:[['https://nalsa.gov.in/national-lok-adalat/',trows],['https://nalsa.gov.in/',h=>links(h,/s3waas\.gov\.in\/.*\.pdf|nalsa\.gov\.in\/[^#]*(notice|samaroh|adalat|internship)/i)]]},
 {id:'bcd',days:75,pages:[['https://www.delhibarcouncil.com/news.php',h=>links(h,/assets\/(news_pdf|Notification)\//i)]],needDate:true}];
const OKHOST=/(^|\.)(gov\.in|nic\.in|dslsa\.org|delhibarcouncil\.com)$/;
const JUD=/^(reportable )?(judge?ment|order)\s*(dated|dt)/i,LONG=['january','february','march','april','may','june','july','august','september','october','november','december'];
/* the last day a holiday, a camp or a stoppage is about; after that day the item goes away by itself */
function until(t,k){if(!(k==='holiday'||k==='camp'||/down ?time/i.test(t)))return '';const x=t.replace(/dated\s*:?\s*[\d./-]+/gi,' '),d=[...x.matchAll(/\b\d{1,2}[./-]\d{1,2}[./-]20\d\d\b/g)].map(m=>dmy(m[0]));
  for(const m of x.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+),?\s+(20\d\d)/gi)){const i=LONG.indexOf(m[2].toLowerCase());if(i>=0)d.push(`${m[3]}-${String(i+1).padStart(2,'0')}-${m[1].padStart(2,'0')}`)}
  let m=/winter vacations?\D{0,12}(20\d\d)/i.exec(x);if(m&&!d.length)d.push(m[1]+'-12-31');m=/summer vacations?\D{0,12}(20\d\d)/i.exec(x);if(m&&!d.length)d.push(m[1]+'-06-30');
  if(/w\.?e\.?f/i.test(x)&&d.length<2)return '';return d.filter(Boolean).sort().pop()||''}
const cases=t=>[...t.matchAll(/(\d{2,6})\s*(?:\/|of)\s*(20\d\d)/g)].map(m=>m[1]+'/'+m[2]);
const kind=(t,id)=>/lok adalat|samadhan|legal aid (camp|clinic)|legal awareness|awareness camp/i.test(t)?'camp':/holiday|closed|closure|closing|vacation|sitting list|non-?sitting/i.test(t)?'holiday':JUD.test(t)?'judgment':'circular';
async function get(u){if(PG){const f=PG+'/'+u.replace(/^https?:\/\//,'').replace(/[^a-z0-9]+/gi,'_').replace(/_$/,'')+'.html';return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
  for(let i=0;i<2;i++){const c=new AbortController(),t=setTimeout(()=>c.abort(),40000);try{const r=await fetch(u,{signal:c.signal,redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (Nyayshakti notices; nyayshakti.org)'}});const b=r.ok?await r.text():null;clearTimeout(t);if(b&&b.length>3000)return b}catch(e){clearTimeout(t)}}return null}
const hash=s=>{let a=5381;for(const c of s)a=(a*33^c.codePointAt(0))>>>0;return a.toString(36)};
const same=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').replace(/\b(central|west|new delhi|north|south|east|rohini|dwarka|saket|tis hazari|shahdara|karkardooma|district|courts?|delhi|the|of|and|regarding|reg|in)\b/g,' ').replace(/\s+/g,' ').trim();
/* the Supreme Court's own list of new judgments: names and number as the Court prints them */
const cap=s=>s.toLowerCase().replace(/(^|[\s(./&-])([a-z])/g,(m,a,b)=>a+b.toUpperCase()).replace(/\b(Of|And|The|Through|Vs|By|In|For|On)\b/g,(m,x,i)=>i?m.toLowerCase():m).replace(/\b(M\/s|Ltd|Pvt|Lrs|Llp|Cbi|Mig|Nabard|Mrs?|Dr|Ors|Anr|U\.p|M\.p|Nct|Gnctd|Mcd|Dda|Lic|Cgst|Gst|Upsc|Ssc|Bsf|Crpf|Ongc|Sbi|Rbi|Sebi|Nhai|Iocl|Hpcl|Bpcl)\b/g,m=>/^(M\/s|Ltd|Pvt|Mrs?|Dr|Ors|Anr)$/.test(m)?m:m==='Lrs'?'LRs':m.toUpperCase());
function judgments(h){const out=[];for(const x of links(h,/view-pdf\/\?diary_no=/)){const t=H(x.t),m=/^(.+?)\s+VS\.?\s+(.+?)\s+-\s+(.*?)\s*-\s*Diary Number.*?-\s*(\d\d)-([A-Z][a-z]{2})-(20\d\d)/.exec(t);if(!m||!m[3])continue;
  if(/^(T\.?P|MA |CONMT|R\.P|SLP)|transfer petition/i.test(m[3]))continue;const sn=x=>x.toLowerCase().replace(/[^a-z ]/g,'').trim().split(/\s+/).pop();if(sn(m[1])===sn(m[2]))continue;                       /* family transfer petitions and small follow-ups are left out */
  const mo='JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[5])/3+1;out.push({title:cap(m[1])+' v. '+cap(m[2]),no:m[3],date:`${m[6]}-${String(mo).padStart(2,'0')}-${m[4]}`,url:x.u.replace(/&amp;/g,'&')})}
  return out.sort((a,b)=>a.date<b.date?1:-1).slice(0,12)}
(async()=>{
  const old=(()=>{try{return JSON.parse(fs.readFileSync(F,'utf8'))}catch(e){return {items:[],read:{}}}})(),was=new Map(old.items.map(x=>[x.id,x])),items=new Map(),read={...(old.read||{})},log=[],skipped=[],fresh=[];
  let scHome=null;
  for(const s of SRC){let ok=0,n=0;const key=s.d?'dc-'+s.d:s.id,seenHere=[];
    for(const [u,f] of s.pages){const h=await get(u);if(!h){log.push('could not read '+u);continue}ok++;if(u==='https://www.sci.gov.in/')scHome=h;
      for(const r of f(h)){let url;try{url=new URL(r.u.replace(/&amp;/g,'&').trim(),u);url.protocol='https:'}catch(e){continue}if(!OKHOST.test(url.hostname))continue;
        const raw=H(r.t),title=plain(clean(r.t)).slice(0,320),date=r.d||(s.id==='bcd'?fromUrl(url.pathname)||dmy(raw):dmy(/^\s*\d\d[.\-]\d\d[.\-]20\d\d/.test(raw)?raw:'')||fromUrl(url.pathname)||(/\/files\/(20\d\d)-(\d\d)\//.exec(url.pathname)?dmy(raw):''))||'';
        if(!date||date>TODAY||date<back(s.days)||title.length<12)continue;
        const k=kind(title,s.id),end=until(title,k),why=end&&end<TODAY?'over':PERSON.test(title)&&!JUD.test(title)?'person':STAFF.test(title)&&!/^notice for empanelment|^(?!disposal).*adalat|^(?!.*(cr[eè]che|detention)).*holiday/i.test(title)?'staff':ROSTER.test(title)?'roster':DULL.test(title)?'dull':!s.all&&!USE.test(title)?'other':'';
        if(why){skipped.push(why+' | '+key+' | '+title.slice(0,110));continue}
        const id=s.id+'-'+hash(url.pathname+url.search),it={id,src:s.id,...(s.d?{d:[s.d]}:{}),kind:k,title,date,...(end?{until:end}:{}),url:url.href,seen:(was.get(id)||{}).seen||NOW};
        seenHere.push(it);n++}}
    if(ok)read[key]=TODAY;
    if(!ok)for(const x of old.items)if(x.src===s.id&&(!s.d||(x.d||[]).includes(s.d))&&x.date>=back(s.days))seenHere.push(x);   /* the page did not open: keep what we had */
    for(const it of seenHere){const twin=[...items.values()].find(x=>x.url===it.url||x.kind==='judgment'&&it.kind==='judgment'&&cases(x.title).some(c=>cases(it.title).includes(c))||x.src===it.src&&same(x.title)===same(it.title)&&Math.abs(Date.parse(x.date)-Date.parse(it.date))<20*864e5);
      if(twin){if(it.d)twin.d=[...new Set([...(twin.d||[]),...it.d])];if(it.date<twin.date&&twin.src==='dc')twin.date=it.date;continue}items.set(it.id,it)}
    log.push(key+': '+n+(ok<s.pages.length?' ('+ok+' of '+s.pages.length+' pages read)':''))}
  const j=scHome?judgments(scHome):[];const list=[...items.values()].sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:a.id<b.id?-1:1).slice(0,120);
  for(const x of list)if(!was.has(x.id))fresh.push(x);
  const out={at:NOW,read,items:list,judgments:j.length?j:old.judgments||[]};
  fs.mkdirSync(path.dirname(F),{recursive:true});fs.writeFileSync(F,JSON.stringify(out,null,1));
  const md='# Notices read on '+TODAY+'\n\n'+log.map(x=>'- '+x).join('\n')+'\n\n## New this time ('+fresh.length+')\n'+fresh.map(x=>'- '+x.date+' '+x.src+' '+x.kind+': ['+x.title+']('+x.url+') `'+x.id+'`').join('\n')+'\n\n## Left out ('+skipped.length+')\n'+[...new Set(skipped)].map(x=>'- '+x).join('\n')+'\n';
  fs.writeFileSync(process.env.REPORT||__dirname+'/notices.md',md);console.log(process.env.FULL?md:log.join('\n')+'\nnew: '+fresh.length);
})();
