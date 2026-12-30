// every morning: open each official link on the pages that change, and note the day it last answered.
// The website shows that day beside the link. Links that stop answering are listed in links.md for the Trust.
const fs=require('fs'),path=require('path');
const ROOT=process.env.SITE||process.cwd(),F=path.join(ROOT,'data/links.json'),DAY=process.env.DAY||new Date(Date.now()+330*6e4).toISOString().slice(0,10);
const PAGES=['courts','rosters','calendar','court-fees','police','vc','drafts','services','today','reading','notices'],OFFICIAL=new RegExp(process.env.HOSTS||'(\\.|^)(gov|nic)\\.in$');
const old=(()=>{try{return JSON.parse(fs.readFileSync(F,'utf8'))}catch(e){return {}}})(),was=old.links||{},links={},pages={};
const find=p=>{const h=fs.readFileSync(path.join(ROOT,p,'index.html'),'utf8'),m=h.slice(h.indexOf('<main'),h.indexOf('</main>'));return [...new Set([...m.matchAll(/href="(https?:\/\/[^"#]+)/g)].map(x=>x[1].replace(/&amp;/g,'&')).filter(u=>{try{return OFFICIAL.test(new URL(u).hostname)}catch(e){return false}}))]};
const END=Date.now()+(+process.env.MINUTES||5)*6e4; // the court pages matter more: stop in good time
async function answers(u){for(let i=0;i<2;i++){if(Date.now()>END)return null;const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);try{const r=await fetch(u,{signal:c.signal,redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (Nyayshakti link check; nyayshakti.org)'}});try{await r.body?.cancel()}catch(e){}clearTimeout(t);if(r.status<400)return true;if(r.status===404||r.status===410)return false}catch(e){clearTimeout(t)}}return null} // null: could not tell, for example a site that does not answer from abroad
(async()=>{
  const use={};for(const p of PAGES)if(fs.existsSync(path.join(ROOT,p,'index.html')))use[p]=find(p);
  const all=[...new Set(Object.values(use).flat())];let k=0;
  await Promise.all([...Array(6)].map(async()=>{while(k<all.length){const u=all[k++],w=was[u]||{},a=await answers(u);links[u]=a?{ok:DAY}:{...(w.ok?{ok:w.ok}:{}),...(a===false?{gone:w.gone||DAY}:w.gone?{gone:w.gone}:{})}}}));
  for(const p in use){const d=use[p].map(u=>links[u].ok).filter(Boolean).sort(),gone=use[p].filter(u=>links[u].gone);if(d.length)pages[p]={date:d[0],read:d.length,of:use[p].length};if(gone.length)(pages[p]=pages[p]||{}).gone=gone}
  fs.mkdirSync(path.dirname(F),{recursive:true});fs.writeFileSync(F,JSON.stringify({at:DAY,pages,links},null,1));
  const g=all.filter(u=>links[u].gone),q=all.filter(u=>!links[u].ok&&!links[u].gone);
  fs.writeFileSync(process.env.REPORT||path.join(ROOT,'.github/courts/links.md'),`# Official links, ${DAY}\n\n${all.length} links. ${all.filter(u=>links[u].ok===DAY).length} opened today.\n\n## Page not found (${g.length})\n${g.map(u=>`- ${u} (since ${links[u].gone})`).join('\n')}\n\n## Could not be checked from here, open these by hand (${q.length})\n${q.map(u=>'- '+u).join('\n')}\n`);
  console.log(all.length,'links,',g.length,'not found,',q.length,'could not be checked')
})();
