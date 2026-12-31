/* Reads the public pages of the Delhi district courts and writes data/courts.json, which nyayshakti.org shows:
   changes of judge and room, new lists of video links, judges on leave (name and dates only) and the newest rosters.
   Runs on GitHub every morning. It uses no password and sends nothing anywhere. */
const vm=require('vm'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const HERE=__dirname,ROOT=path.resolve(HERE,'../..'),STATE=HERE+'/state.json',OUT=ROOT+'/data/courts.json';
const st=fs.existsSync(STATE)?JSON.parse(fs.readFileSync(STATE,'utf8')):{rows:null,props:{}},notes=[];let pages=0,bad=0;
const HOST=/^https:\/\/([a-z0-9-]+\.dcourts\.gov\.in|cdnbbsr\.s3waas\.gov\.in)\//;
function curl(u,bin){
  if(!HOST.test(u))throw new Error('not a court address');
  if(process.env.PAGES){const f=process.env.PAGES+'/'+u.replace(/^https:\/\//,'').replace(/[^a-z0-9]+/gi,'_')+'.html';return fs.existsSync(f)?fs.readFileSync(f,'utf8'):null}
  for(let i=0;i<2;i++){try{const b=execFileSync('curl',['-sfL','--max-time','45','--max-filesize','30000000','-A','Mozilla/5.0 (compatible; NyayshaktiWebsite/1.0; +https://nyayshakti.org)','--',u],{maxBuffer:4e7});pages++;execFileSync('sleep',['0.4']);return bin?b:b.toString('utf8')}catch(e){execFileSync('sleep',['3'])}}
  bad++;return null}
const pad=n=>('0'+n).slice(-2),ist=d=>new Date(d.getTime()+19800000);
const g={console,
 Utilities:{formatDate:(d,z,f)=>{const x=ist(d);return x.getUTCFullYear()+'-'+pad(x.getUTCMonth()+1)+'-'+pad(x.getUTCDate())}},
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>k in st.props?st.props[k]:null,setProperty(k,v){st.props[k]=String(v)},setProperties(o){for(const k in o)st.props[k]=String(o[k])}})},
 LockService:{getScriptLock:()=>({tryLock:()=>true,waitLock(){},releaseLock(){}})},
 UrlFetchApp:{fetch:u=>{const t=curl(u);return{getResponseCode:()=>t==null?0:200,getContentText:()=>t||''}}}};
vm.createContext(g);vm.runInContext(fs.readFileSync(HERE+'/logic.js','utf8'),g);
g.SAVED={head:['Show','District','Court','Judge','Room','Link','Written on the court site as','Judge or room changed','Link changed','Mornings not seen','Type']};
g.tab_=()=>({getDataRange:()=>({getValues:()=>[g.SAVED.head].concat(st.rows)}),getRange:()=>({setNumberFormat(){return this},setValues(v){st.rows=v.map(r=>r.slice());return this}})});
g.rows_=()=>[];g.clear_=()=>{};g.monday_=()=>{};g.sheet_=()=>({getUrl:()=>''});
g.mail_=(s,b)=>notes.push('## '+s+'\n\n'+b.replace(/To correct anything[\s\S]*$/,'').replace(/\n/g,'\n\n'));
g.readPdf_=u=>{const b=curl(u,true);if(!b||process.env.PAGES)return null;const f='/tmp/list.pdf';fs.writeFileSync(f,b);
  try{return JSON.parse(execFileSync('python3',['-I',HERE+'/pdf.py',f],{maxBuffer:4e7,timeout:120000}).toString('utf8'))}catch(e){return null}};
if(!st.rows)st.rows=g.baseRows_().map(r=>r.map(String));
g.everyMorning();
const J=(k,d)=>JSON.parse(st.props[k]||d),out={at:new Date().toISOString(),checked:J('checked','{}'),lists:J('lists','{}'),courts:g.courtChanges_(),leave:g.many_('leave'),rosters:g.many_('rosters')};
fs.mkdirSync(ROOT+'/data',{recursive:true});fs.writeFileSync(OUT,JSON.stringify(out));fs.writeFileSync(STATE,'{"props":'+JSON.stringify(st.props)+',\n"rows":[\n'+st.rows.map(r=>JSON.stringify(r)).join(',\n')+'\n]}\n');JSON.parse(fs.readFileSync(STATE,'utf8'));
const sum=o=>Object.keys(o).map(k=>k+' '+o[k].length).join(', ');
notes.unshift('# Courts read on '+g.today_()+'\n\n'+pages+' pages read, '+bad+' not read.\n\nCorrections shown: '+out.courts.length+'\n\nOn leave: '+(sum(out.leave)||'none')+'\n\nRosters: '+(sum(out.rosters)||'none'));
fs.writeFileSync(HERE+'/report.md',notes.join('\n\n')+'\n');console.log(notes.join('\n\n'));if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,notes.join('\n\n')+'\n');
/* the list for the Search button on every page. If it fails, yesterday's list stays */
try{require('./search.js')}catch(e){console.log('Search list not made: '+e.message)}
/* the dates in sitemap.xml, for Google */
try{require('./sitemap.js')}catch(e){console.log('Sitemap dates not changed: '+e.message)}
