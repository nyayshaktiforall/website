/* Keeps the dates in sitemap.xml true, so that Google knows which pages have new words.
   The court pages, rosters, "today" and notices get today's date only when the day's reading really changed them.
   Runs at the end of run.js. By hand: node .github/courts/sitemap.js /page/ /hi/page/ gives those pages today's date. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),ROOT=path.resolve(__dirname,'../..'),MAP=ROOT+'/sitemap.xml';
const day=new Date(Date.now()+19800000).toISOString().slice(0,10);
const strip=t=>{const o=JSON.parse(t);['at','checked','read'].forEach(k=>delete o[k]);return JSON.stringify(o)};
const differs=f=>{try{return strip(fs.readFileSync(ROOT+'/'+f,'utf8'))!==strip(execFileSync('git',['show','HEAD:'+f],{cwd:ROOT,maxBuffer:4e7}).toString('utf8'))}catch(e){return false}};
const hit=process.argv[1]===__filename?process.argv.slice(2):[];
if(differs('data/courts.json'))hit.push(/^(\/hi)?\/(courts|rosters|today)\//);
if(differs('data/notices.json'))hit.push(/^(\/hi)?\/(notices|today)\//);
const on=u=>hit.some(h=>h instanceof RegExp?h.test(u):h===u);
let n=0;const s=fs.readFileSync(MAP,'utf8'),t=s.replace(/<url><loc>https:\/\/nyayshakti\.org([^<]*)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g,(m,u)=>on(u)?(n++,'<url><loc>https://nyayshakti.org'+u+'</loc><lastmod>'+day+'</lastmod></url>'):m);
if(t!==s)fs.writeFileSync(MAP,t);console.log('Sitemap: '+n+' pages dated '+day);
