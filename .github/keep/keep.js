/* Guards what has been finalised on nyayshakti.org.
   A change may add or correct. It may not take away a page, a line, a picture, a film or a decision that was approved earlier.
   Run it before every change goes live:   node .github/keep/keep.js
   It compares the pages with the last approved version (approved.txt) and with the decisions in finalised.json.
   A line may go only when Adv. Anuj Kumar Dhaka has said yes to it. Then it is written in allowed.json with the date.
   After he approves a new version:   node .github/keep/keep.js --approve   */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const K=__dirname,ROOT=path.resolve(K,'../..'),git=(...a)=>execFileSync('git',a,{cwd:ROOT,maxBuffer:2e8}).toString('utf8');
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8'),json=f=>JSON.parse(fs.readFileSync(path.join(K,f),'utf8'));
const old=fs.readFileSync(K+'/approved.txt','utf8').trim(),allowed=json('allowed.json'),rules=json('finalised.json'),bad=[],look=[];
const ENT={amp:'&',lt:'<',gt:'>',quot:'"','#39':"'",'#x27':"'",nbsp:' '},plain=s=>s.replace(/<[^>]*>/g,'').replace(/&(#?\w+);/g,(m,e)=>ENT[e]||m).replace(/\s+/g,' ').trim();
/* the words a visitor reads on a page, line by line */
function lines(h){const m=/<main[\s\S]*?<\/main>/.exec(h);h=(m?m[0]:h).replace(/<(script|svg|style)[\s\S]*?<\/\1>/g,'');
  return h.split(/<\/(?:p|li|h[1-4]|dd|dt|a|td|th|b|strong|summary|small|button|label|figcaption|span|div)>/).map(plain).filter(s=>s.length>7)}
const now=git('ls-files','-co','--exclude-standard').split('\n').filter(f=>f&&fs.existsSync(path.join(ROOT,f))),was=git('ls-tree','-r','--name-only',old).split('\n').filter(Boolean);
const keepFile=f=>/\.(html|webp|jpg|jpeg|png|mp4|pdf|ics|js|css|woff2|json)$/.test(f)&&!/^\.(github|claude)\//.test(f);
const okFile=f=>allowed.files.some(a=>a.file===f),okLine=(f,s)=>allowed.lines.some(a=>s.includes(a.text)&&(!a.page||a.page===f));
/* 1. no page, picture, film or paper may disappear */
for(const f of was)if(keepFile(f)&&!now.includes(f)&&!okFile(f))bad.push('Gone: '+f);
/* 2. no approved line may disappear from the website */
const pages=now.filter(f=>/index\.html$/.test(f)),all=pages.map(f=>lines(read(f)).join('\n')).join('\n'),flat=all.replace(/\s+/g,' ');
for(const f of was)if(/index\.html$/.test(f)&&now.includes(f)){
  const a=git('show',old+':'+f),b=read(f);if(a===b)continue;const here=lines(b).join(' ');
  for(const s of new Set(lines(a)))if(!here.includes(s)&&!okLine(f,s))(flat.includes(s)?look:bad).push((flat.includes(s)?'Moved from ':'Line gone from ')+f+': "'+s.slice(0,160)+'"')}
/* 3. new or changed pictures: someone must look for children's faces, bands and court rooms */
for(const f of now)if(/\.(webp|jpe?g|png|mp4)$/.test(f)&&!/^\./.test(f)){let h='';try{h=git('rev-parse',old+':'+f).trim()}catch(e){}
  if(h!==git('hash-object',f).trim()&&!okFile(f))look.push((h?'Picture changed: ':'New picture: ')+f+' (check that no child can be recognised)')}
/* 4. every decision in finalised.json */
const pick=p=>p==='every page'?pages.filter(f=>!/noindex/.test(read(f))):[p].flat();
for(const r of rules){for(const f of pick(r.where)){let t;try{t=read(f)}catch(e){bad.push('Decision broken: '+r.say+' ('+f+' is missing)');continue}
    for(const m of [r.must||[]].flat())if(!new RegExp(m,'u').test(t))bad.push('Decision broken: '+r.say+' ('+f+')');
    for(const m of [r.never||[]].flat())if(new RegExp(m,'iu').test(t))bad.push('Decision broken: '+r.say+' ('+f+')')}}
/* 5. every page in both languages */
for(const f of pages)if(!f.startsWith('hi/')&&!pages.includes('hi/'+f))bad.push('No Hindi page for '+f);
/* 6. no version without his yes: lock.js, approvals.json. His approval is mandatory for every change. This is not negotiable */
if(!require('./lock.js').yes())bad.push('No approval. Show this change to Adv. Anuj Kumar Dhaka, wait for his yes, then write it down with lock.js');
/* 7. a notice that was taken off comes back only with his yes (BCI notices: with his tap, see lock.js) */
{const L=require('./lock.js'),a=L.added(old),b=L.added();for(const id of (a&&a.hold)||[])if(!/^bci-/.test(id)&&!((b&&b.hold)||[]).includes(id)&&!okFile('hold:'+id))bad.push('A notice that was taken off would come back: '+id);
  if(!L.yes())bad.push(...L.daily(b))}
if(process.argv.includes('--approve')){if(bad.length)console.log('Not approved yet. Settle these first:');else{fs.writeFileSync(K+'/approved.txt',git('rev-parse','HEAD').trim()+'\n');console.log('This version is now the one to protect.')}}
console.log(bad.length?'STOP. '+bad.length+' thing(s) to settle:\n- '+[...new Set(bad)].join('\n- '):'Everything finalised is still here. '+pages.length+' pages and '+rules.length+' decisions checked.');
if(look.length)console.log('\nPlease look at these:\n- '+[...new Set(look)].join('\n- '));process.exit(bad.length?1:0);
