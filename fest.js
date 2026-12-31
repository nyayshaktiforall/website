/* A festival in the opening. first.js puts data-fest on the page for its days only, and after them nothing here runs.
   No sound. Nothing is sent or kept. With "reduce motion" switched on, the lamps are simply lit and the sky is still. */
(function(){var d=document,R=d.documentElement,f=R.dataset.fest,G=d.querySelector('.gate');if(!f||!G||!R.classList.contains('ask'))return;
var hi=R.lang==='hi',still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var W={ny:{hi:['','नव वर्ष 2027 की शुभकामनाएँ'],en:['नव वर्ष 2027 की शुभकामनाएँ','Happy New Year 2027']}}[f];if(!W)return;W=W[hi?'hi':'en'];
/* the words and the row of lamps, under the logo */
var logo=G.querySelector('.gi>svg'),b=d.createElement('div');b.className='fsx';
var lamp=function(k){return '<svg viewBox="0 0 60 66" style="--k:'+k+'"><circle class="fsg" cx="30" cy="27" r="26"/><path class="fsf" d="M30 5C38 17 40 23 40 29A10 10 0 0 1 20 29C20 23 22 17 30 5Z"/><path class="fsi" d="M30 18C34 25 35 28 35 31A5 5 0 0 1 25 31C25 28 26 25 30 18Z"/><path class="fsb" d="M3 38C14 42 46 42 57 38C55 54 45 63 30 63C15 63 5 54 3 38Z"/><path class="fsr" d="M3 38C14 33 46 33 57 38C46 43 14 43 3 38Z"/></svg>'};
var n=innerWidth<560?7:11,row='';for(var k=0;k<n;k++)row+=lamp(k);
b.innerHTML='<p>'+(W[0]?'<small lang="hi">'+W[0]+'</small>':'')+'<b>'+W[1]+'</b></p><div class="fsl" aria-hidden="true">'+row+'</div>';logo.after(b);
/* the sky */
var c=d.createElement('canvas'),x=c.getContext('2d'),q=Math.min(2,window.devicePixelRatio||1),w,h,P=[],N=[],S=[];c.className='fsc';c.setAttribute('aria-hidden','true');G.prepend(c);
function size(){w=G.clientWidth;h=G.clientHeight;c.width=w*q;c.height=h*q;x.setTransform(q,0,0,q,0,0);S=[];for(var i=0;i<w*h/6500;i++)S.push([Math.random()*w,Math.random()*h*.8,Math.random()*1.1+.3,Math.random()*.5+.15])}
size();addEventListener('resize',function(){size();if(still)stars()});
function stars(){x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);S.forEach(function(s){x.fillStyle='rgba(255,244,214,'+s[3]+')';x.beginPath();x.arc(s[0],s[1],s[2],0,7);x.fill()})}
stars();if(still)return;
var C=[[255,214,130],[255,168,70],[255,240,205],[122,196,146],[240,120,72]],born=performance.now(),next=1700,shot=0,last=0;
function rise(e){var late=e>4600,a=late?(shot%2?.86+Math.random()*.1:.04+Math.random()*.1):(shot%2?.62+Math.random()*.28:.1+Math.random()*.28);shot++;P.push({r:1,x:w*(.3+Math.random()*.4),y:h*.6,X:w*a,Y:h*(late?.1+Math.random()*.16:.09+Math.random()*.15),t:0,m:late?.62:1,c:C[shot%C.length]})}
function burst(p){var n=w<560?90:130,v=Math.min(w,900)*(w<560?.0098:.0066)*p.m*(.85+Math.random()*.35);for(var i=0;i<n;i++){var a=Math.random()*6.283,s=v*Math.sqrt(.06+Math.random()*.94);N.push({x:p.X,y:p.Y,u:Math.cos(a)*s,v:Math.sin(a)*s,l:1,g:.0105+Math.random()*.011,c:i%4?p.c:C[2]})}}
function tick(t){if(!G.isConnected||!R.classList.contains('ask')||G.classList.contains('bye')){c.remove();return}
  requestAnimationFrame(tick);if(d.hidden||t-last<15)return;var z=Math.min(6,(t-(last||t))/16.7)||1;last=t;var e=t-born;
  if(e>next&&e<42000){rise(e);next=e+(e<6500?620+Math.random()*420:2300+Math.random()*1900)}
  if(!P.length&&e>42000)return;stars();x.globalCompositeOperation='lighter';x.lineCap='round';
  N=[];P=P.filter(function(p){var k=p.c.join();
    if(p.r){p.t+=.021*z;var m=1-Math.pow(1-Math.min(1,p.t),2.2),X=p.x+(p.X-p.x)*m,Y=p.y+(p.Y-p.y)*m,o=1-Math.pow(1-Math.max(0,Math.min(1,p.t-.09)),2.2);x.strokeStyle='rgba('+k+',.55)';x.lineWidth=1.8;x.beginPath();x.moveTo(p.x+(p.X-p.x)*o,p.y+(p.Y-p.y)*o);x.lineTo(X,Y);x.stroke();if(p.t>=1){burst(p);return false}return true}
    var ox=p.x,oy=p.y;p.u*=Math.pow(.972,z);p.v=p.v*Math.pow(.972,z)+.018*z;p.x+=p.u*z;p.y+=p.v*z;p.l-=p.g*z;if(p.l<=0)return false;
    x.strokeStyle='rgba('+k+','+(p.l*.95).toFixed(3)+')';x.lineWidth=.7+p.l*1.1;x.beginPath();x.moveTo(ox-p.u*4.5,oy-p.v*4.5);x.lineTo(p.x,p.y);x.stroke();return true}).concat(N)}
requestAnimationFrame(tick)})();
