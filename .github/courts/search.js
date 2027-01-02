/* Makes data/search.json, the list that the Search button on every page looks through.
   It reads the pages of this website only, English and Hindi together, so a page that changes is found by its new words.
   Runs with the court job, three times a day. To run it by hand: node .github/courts/search.js */
const fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'../..');
/* the words people really use, English, Hindi and Hindi in English letters. The Search counts only words from these lists. */
const K={
'/citizens/#notice':'summons summon saman notice court paper kagaz kagaj letter tarikh samman|समन सम्मन नोटिस काग़ज़ कागज तारीख़ पेशी',
'/citizens/#arrest':'arrest arrested bail zamanat jamanat custody jail lockup hawalat giraftar giraftari pakad police remand|गिरफ़्तार गिरफ़्तारी ज़मानत हिरासत जेल हवालात रिमांड पुलिस',
'/citizens/#violence':'violence domestic dowry dahej beating beats maarpeet marpeet husband pati sasural hinsa abuse unsafe|हिंसा घरेलू दहेज मारपीट पति ससुराल पिटाई',
'/citizens/#online':'fraud cyber scam upi otp online thagi dhokha hack hacked bank blackmail loan app|ठगी धोखा धोखाधड़ी साइबर ऑनलाइन बैंक ब्लैकमेल',
'/citizens/#fir':'fir complaint shikayat report police refuse thana zero|शिकायत रिपोर्ट एफ़आईआर थाना पुलिस',
'/citizens/#family':'divorce talaq talak maintenance alimony custody marriage shaadi shadi children kharcha guzara bhatta family wife husband|तलाक़ गुज़ारा भत्ता शादी विवाह बच्चे ख़र्चा परिवार पत्नी',
'/citizens/#pension':'pension ration card aadhaar scheme yojana widow|पेंशन राशन कार्ड आधार योजना विधवा',
'/citizens/#land':'land property house rent tenant landlord kiraya kirayedar makan zameen jameen eviction possession|ज़मीन मकान घर किराया किरायेदार मकान मालिक संपत्ति जायदाद क़ब्ज़ा',
'/citizens/#wages':'wages wage salary labour labor job tankhwah tankha mazdoori majduri worker|मज़दूरी तनख़्वाह वेतन मज़दूर नौकरी',
'/citizens/#falsecase':'false jhootha jhutha 498a|झूठा झूठे मुक़दमा',
'/citizens/#shop':'consumer refund shop company product upbhokta cheated defective|उपभोक्ता दुकान कंपनी रिफ़ंड सामान',
'/urgent/':'urgent emergency danger helpline 112 181 1930 1098 15100 14416 madad suicide child ambulance|आपातकाल ख़तरा हेल्पलाइन मदद तुरंत बच्चा आत्महत्या',
'/help/':'help lawyer free advocate vakil wakeel legal aid muft madad contact advice|वकील मुफ़्त निःशुल्क मदद क़ानूनी सलाह सहायता',
'/services/':'dlsa nalsa dslsa legal aid free lawyer vakil muft lok adalat office district state|विधिक सेवा प्राधिकरण लोक अदालत मुफ़्त वकील कार्यालय',
'/rights/':'rights right adhikar fundamental constitution equality freedom samvidhan maulik|अधिकार मौलिक संविधान समानता आज़ादी',
'/women/':'women woman mahila harassment workplace posh maternity dowry violence|महिला महिलाओं औरत उत्पीड़न दहेज हिंसा',
'/cyber/':'cyber fraud scam 1930 upi otp thagi digital arrest online|साइबर ठगी धोखाधड़ी ऑनलाइन',
'/equal-justice/':'men man purush false equal|पुरुष झूठा बराबर',
'/police/':'police station thana number phone dcp sho|पुलिस थाना नंबर',
'/mediation/':'mediation settlement settle samjhauta compromise|मध्यस्थता समझौता सुलह',
'/lok-adalat/':'lok adalat challan chalan chalaan traffic token slip parchi gaadi vehicle 9 january dslsa settle|लोक अदालत चालान ट्रैफ़िक पर्ची गाड़ी टोकन निपटाना',
'/quiz/':'quiz constitution samvidhan prashnottari sawal question certificate pramanpatra school class|क्विज़ प्रश्नोत्तरी संविधान सवाल प्रमाणपत्र स्कूल कक्षा',
'/courts/':'video vc webex link hearing join cause list court judge peshi|वीडियो लिंक पेशी वाद सूची अदालत कोर्ट',
'/rosters/':'roster leave duty magistrate bail judge chutti absent|रोस्टर अवकाश छुट्टी ड्यूटी मजिस्ट्रेट न्यायाधीश',
'/calendar/':'calendar holiday chutti vacation closed open date|कैलेंडर छुट्टी अवकाश बंद',
'/today/':'today aaj open closed sitting board|आज खुली बंद',
'/notices/':'notice notices circular judgment judgement notification new holiday|सूचना परिपत्र फ़ैसला अधिसूचना नई',
'/court-fees/':'fee fees stamp court fee suit amount shulk|फ़ीस शुल्क स्टांप कोर्ट फ़ीस',
'/drafts/':'form forms draft format download affidavit vakalatnama application|फ़ॉर्म प्रारूप वकालतनामा शपथपत्र आवेदन',
'/vc/':'video conference vc webex rules appear online hearing|वीडियो पेशी नियम',
'/reading/':'judgment judgement week reading learn case|फ़ैसला पढ़ना सप्ताह',
'/ask-senior/':'senior question ask doubt junior guidance|वरिष्ठ सवाल पूछें',
'/prarambh/':'prarambh fellowship internship intern young advocate training|प्रारम्भ प्रारंभ फ़ेलोशिप इंटर्नशिप प्रशिक्षण',
'/students/':'student students school college debate moot learn law|विद्यार्थी छात्र स्कूल कॉलेज वाद विवाद',
'/constitution/':'constitution class classes school samvidhan workshop pupils|संविधान कक्षा स्कूल',
'/join/':'join volunteer internship intern mentor work|जुड़ें स्वयंसेवक इंटर्नशिप',
'/camps/':'camp camps shivir legal awareness village|शिविर कैंप जागरूकता',
'/ask-camp/':'camp request shivir|शिविर अनुरोध',
'/articles/':'article articles blog write lekh|लेख लिखें',
'/donate/':'donate donation daan support bank upi 80g money|दान सहयोग बैंक',
'/ask-receipt/':'receipt donation raseed 80g|रसीद दान',
'/environment/':'environment pollution climate air water noise pradushan smoke|पर्यावरण प्रदूषण हवा पानी शोर धुआँ',
'/about/':'trust about nyayshakti members registration|ट्रस्ट न्यायशक्ति सदस्य',
'/founder/':'founder|संस्थापक',
'/resources/':'transparency documents registration pan deed|पारदर्शिता दस्तावेज़',
'/contact/':'contact phone number address email whatsapp sampark|संपर्क फ़ोन नंबर पता ईमेल',
'/gallery/':'photo photos pictures gallery|फ़ोटो तस्वीरें',
'/privacy/':'privacy data|गोपनीयता'};
const SKIP=new Set(['team-form','article','free-legal-services','legal-help','transparency']),ONE=/^(ask-|drafts$|gallery$|updates$|courts\/|police$|articles$|notices$|privacy$)/;
const VOID=new Set('area base br col embed hr img input link meta source track wbr path circle rect use'.split(' '));
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0?39;|&rsquo;/g,'’').replace(/&#(\d+);/g,(m,n)=>String.fromCodePoint(+n)).replace(/&amp;/g,'&');
const tidy=s=>ent(s).replace(/\s+/g,' ').replace(/ ([,.।?!])/g,'$1').trim();
/* one page as a list of parts: each heading, the place on the page it can be opened at, and its words */
function parts(file){
  const h=fs.readFileSync(file,'utf8'),m=/<main[\s\S]*<\/main>/.exec(h);if(!m)return null;
  const d=tidy((/<meta name="description" content="([^"]*)"/.exec(h)||[])[1]||'');
  const H=m[0].replace(/<(script|style|svg|video|noscript|select|form)\b[\s\S]*?<\/\1>/g,' ').replace(/<!--[\s\S]*?-->/g,'');
  const out=[],st=[];let cur=null,head=false,off=0;
  for(const x of H.matchAll(/<(\/?)([a-z][a-z0-9]*)([^>]*?)(\/?)>|([^<]+)/gi)){
    if(x[5]!==undefined){if(off||!cur)continue;if(head)cur.t+=x[5];else cur.x+=x[5]+' ';continue}
    const t=x[2].toLowerCase(),a=x[3];
    if(!x[1]){
      const id=(/\bid="([^"]+)"/.exec(a)||[])[1]||'',c=(/\bclass="([^"]*)"/.exec(a)||[])[1]||'';
      const hide=/(^| )(talk|vh|shs|hp|btns|probs)( |$)/.test(c)||t==='button';
      if(/^(h[1-4]|summary)$/.test(t)&&!off&&!(t==='h4'||head)){cur={a:t==='h1'?'':id||(st.filter(s=>s.id&&s.t!=='main').pop()||{}).id||'',t:'',x:''};out.push(cur);head=t}
      if(VOID.has(t)||x[4])continue;st.push({t,id,hide});if(hide)off++;
      if(head&&t!==head&&!off)cur.t+=' '
    }else{while(st.length){const s=st.pop();if(s.hide)off--;if(s.t===t)break}if(t===head)head=false}}
  out.forEach(p=>{p.t=tidy(p.t);p.x=tidy(p.x)});if(!out.length)return null;if(d)out[0].x=(d+' '+out[0].x).trim();return out.filter(p=>p.t)}
const dirs=['',...fs.readdirSync(ROOT,{withFileTypes:true}).filter(d=>d.isDirectory()&&!/^(\.|hi$|d$|f$|i$|s$|v$|data$)/.test(d.name)).map(d=>d.name).sort()],list=[];
for(const c of fs.readdirSync(ROOT+'/courts',{withFileTypes:true}))if(c.isDirectory())dirs.push('courts/'+c.name);
let n=0;
for(const p of dirs){if(SKIP.has(p))continue;const f=ROOT+'/'+(p?p+'/':'')+'index.html',g=ROOT+'/hi/'+(p?p+'/':'')+'index.html';if(!fs.existsSync(f)||!fs.existsSync(g))continue;
  let a=parts(f),b=parts(g);if(!a||!b)continue;n++;if(ONE.test(p)||!p||a.length!==b.length){a=a.slice(0,1);b=b.slice(0,1)}
  const u='/'+(p?p+'/':'');
  a.forEach((e,i)=>{const h=b[i],at=u+(e.a?'#'+e.a:'');if(i&&!e.x&&!e.t)return;list.push({u:at,p:i?a[0].t:'',q:i?b[0].t:'',t:e.t,x:e.x,h:h.t,y:h.x,k:(!i&&K[u]||e.a&&K[at]&&!list.some(z=>z.u===at)&&K[at]||'').replace('|',' ')})})}
const miss=Object.keys(K).filter(u=>!list.some(e=>e.u===u&&e.k));if(miss.length)console.log('No page now for: '+miss.join(', '));
if(n<30)throw new Error('only '+n+' pages read, so the old search list stays');
fs.writeFileSync(ROOT+'/data/search.json','[\n'+list.map(e=>JSON.stringify(e)).join(',\n')+'\n]\n');console.log('Search list: '+n+' pages, '+list.length+' parts');
