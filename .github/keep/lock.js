/* THE LOCK. Nothing changes on nyayshakti.org without the approval of Adv. Anuj Kumar Dhaka. This is not negotiable.
   Every version of the website has a seal, worked out from all its files. approvals.json holds his yes for each seal, in his own words.
   One letter changed, and the seal no longer fits: keep.js says STOP, the push is refused, and if a change still reaches GitHub
   the last version he approved is put back by itself (.github/workflows/keep.yml).

     node .github/keep/lock.js                                   does this version have his yes?
     node .github/keep/lock.js --yes "his exact words" --for "what changes"      only after he has seen it and said yes
     node .github/keep/lock.js --last                            the newest version he approved
     node .github/keep/lock.js --putback                         bring that version back (GitHub runs this)

   Never write a yes that he has not given. A yes for one change is not a yes for the next one.
   Only the daily court lists may refresh by themselves, under the rules he set. They are the files in AUTO, and nothing else.
   In data/added.json the daily update may do three things by itself, and nothing else (his yes, 1 January 2027):
   add Hindi titles ("hi"), take off a notice whose last date has passed (its id goes into "hold"), and put up a Bar Council
   of India notice after he tapped Approve (the item then carries "tap": the time of his tap). The rest of that file is sealed. */
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execFileSync}=require('child_process');
const K=__dirname,ROOT=path.resolve(K,'../..'),BOOK='.github/keep/approvals.json';
const AUTO=/^(data\/(courts|links|notices|search)\.json|sitemap\.xml|\.github\/courts\/(state\.json|report\.md|links\.md|notices\.md))$/;
const OWN=[BOOK,'.github/keep/approved.txt'],free=f=>AUTO.test(f)||OWN.includes(f);
const git=(a,input)=>execFileSync('git',['-c','core.quotepath=off',...a],{cwd:ROOT,maxBuffer:2e8,input,stdio:['pipe','pipe','ignore']}).toString('utf8');
const ADDED='data/added.json',BCI=/^https:\/\/(www\.)?barcouncilofindia\.org\//,KEYS=['id','src','kind','title','hi','date','url','from','until','tap'];
const parse=s=>{try{return JSON.parse(s)}catch(e){return null}},hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const added=ref=>{try{return parse(ref?git(['show',ref+':'+ADDED]):fs.readFileSync(path.join(ROOT,ADDED),'utf8'))}catch(e){return null}};
/* what is wrong with the part of added.json that the daily update may write; an empty list means all is well */
function daily(j){const out=[];if(!j||!Array.isArray(j.items)||!Array.isArray(j.hold)||!j.hi||typeof j.hi!=='object')return ['data/added.json cannot be read'];
  for(const [id,t] of Object.entries(j.hi))if(typeof t!=='string'||t.length>400||!/[\u0900-\u097F]/.test(t)||/[<>]|https?:/.test(t))out.push('Not a plain Hindi title: '+id);
  for(const id of j.hold)if(typeof id!=='string'||!/^[a-z]+-[\w-]+$/.test(id))out.push('Not a notice id in hold: '+id);
  for(const i of j.items.filter(i=>i.src==='bci')){if(!/^bci-[\w-]+$/.test(i.id)||!BCI.test(i.url)||Object.keys(i).some(k=>!KEYS.includes(k)))out.push('Not an official BCI notice: '+i.id);
    if(!j.hold.includes(i.id)&&!/^20\d\d-\d\d-\d\dT\d\d:\d\d/.test(i.tap||''))out.push('BCI notice without his tap: '+i.id)}
  return out}
/* the sealed part of added.json: all of it, except Hindi titles, the hold list and BCI notices */
const core=j=>hash(JSON.stringify(Object.entries({...j,hi:0,hold:0,items:j.items.filter(i=>i.src!=='bci')}).sort((a,b)=>a[0]<b[0]?-1:1)));
const seal=m=>crypto.createHash('sha256').update([...m].sort((a,b)=>a[0]<b[0]?-1:1).map(x=>x.join(' ')).join('\n')).digest('hex');
/* file -> fingerprint of what is in it; of a commit, or of the files on disk */
function files(ref){const m=new Map();
  if(ref){for(const l of git(['ls-tree','-r',ref]).split('\n')){const x=/^\S+ blob (\S+)\t(.+)$/.exec(l);if(x&&!free(x[2]))m.set(x[2],x[1])}return m}
  const n=git(['ls-files','-co','--exclude-standard']).split('\n').filter(f=>f&&!free(f)&&fs.existsSync(path.join(ROOT,f))),h=git(['hash-object','--stdin-paths'],n.join('\n')+'\n').trim().split('\n');
  n.forEach((f,i)=>m.set(f,h[i]));return m}
const book=ref=>{try{return JSON.parse(ref?git(['show',ref+':'+BOOK]):fs.readFileSync(path.join(ROOT,BOOK),'utf8'))}catch(e){return[]}};
/* the seal of a version: with the sealed part of added.json when the daily rules are kept, otherwise with every letter of it */
const sealOf=ref=>{const m=files(ref),j=added(ref);if(m.has(ADDED)&&!daily(j).length)m.set(ADDED,core(j));return seal(m)};
const yes=ref=>{const s=[sealOf(ref),seal(files(ref))];return book(ref).find(a=>s.includes(a.seal))};
const last=()=>git(['log','--first-parent','--format=%H','-400']).split('\n').find(c=>c&&yes(c));
module.exports={yes,last,files,seal,daily,added};
if(require.main===module){const arg=k=>{const i=process.argv.indexOf(k);return i<0?null:(process.argv[i+1]||'').trim()};
  if(process.argv.includes('--yes')){const words=arg('--yes'),what=arg('--for');
    if(!words||words.startsWith('--')||!what)return console.log('STOP. Write his exact words and what changes.'),process.exit(1);
    const b=book(),now=files(),s=sealOf(),g=last(),old=g?files(g):new Map(),changed=[...new Set([...now.keys(),...old.keys()])].filter(f=>now.get(f)!==old.get(f));
    if(b.some(a=>a.seal===s))return console.log('This version already has his yes.');
    b.push({no:b.length+1,on:new Date(Date.now()+198e5).toISOString().slice(0,16).replace('T',' ')+' IST',words,what,files:changed.length>40?changed.length+' files':changed,seal:s});
    fs.writeFileSync(path.join(ROOT,BOOK),'[\n'+b.map(a=>JSON.stringify(a)).join(',\n')+'\n]\n');console.log('His yes is written down: '+what)}
  else if(process.argv.includes('--last'))console.log(last()||'none');
  else if(process.argv.includes('--putback')){const g=last();if(!g){console.log('No approved version found');process.exit(1)}
    const good=files(g),now=files();for(const f of now.keys())if(!good.has(f))fs.rmSync(path.join(ROOT,f));
    const back=[...good].filter(([f,h])=>now.get(f)!==h).map(x=>x[0]);for(let i=0;i<back.length;i+=100)git(['checkout',g,'--',...back.slice(i,i+100)]);
    console.log('Back to the last approved version, '+g.slice(0,7)+'. Files put back: '+back.length)}
  else{const a=yes();console.log(a?'Approved by Anuj on '+a.on+': “'+a.words+'”':['STOP. This version does not have Anuj’s yes.',...daily(added())].join('\n- '));process.exit(a?0:1)}}
