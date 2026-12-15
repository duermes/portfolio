/* Lorena Kim · Portfolio logic (constellations, sky, tabs). Content lives in js/data.js */
{
const C=(n,r,cx,cy,a0=-90)=>{const p=[];for(let i=0;i<=n;i++){const a=(a0+i*360/n)*Math.PI/180;p.push([+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)])}return p};
const S={
chick:{vb:[200,200],l:[[[100,28],[128,34],[148,52],[156,78],[158,100],[184,104],[176,122],[158,124],[154,150],[138,166],[118,169],[100,172],[82,169],[62,166],[46,150],[42,124],[24,122],[16,104],[42,100],[44,78],[52,52],[72,34],[100,28]],[[100,28],[92,12]],[[100,28],[110,10]],[[90,98],[110,98],[100,111],[90,98]],[[82,169],[74,188]],[[82,169],[90,190]],[[118,169],[110,190]],[[118,169],[126,188]]],b:[[80,82],[120,82]],p:[[64,100],[136,100]]},
girl:{vb:[200,260],l:[[[100,32],[118,38],[126,56],[120,76],[100,84],[80,76],[74,56],[82,38],[100,32]],[[94,33],[90,22],[100,13],[110,22],[106,33]],[[82,38],[70,62],[66,92],[60,118]],[[118,38],[130,62],[134,92],[140,118]],[[100,84],[100,96]],[[100,96],[80,100],[86,140],[58,206],[142,206],[114,140],[120,100],[100,96]],[[80,100],[62,136],[56,164]],[[120,100],[144,80],[158,52]],[[88,206],[86,240],[78,245]],[[112,206],[114,240],[122,245]]],b:[[91,58],[109,58],[167,34]],p:[[85,69],[115,69]]},
utp:{vb:[112,100],l:[[[6,25],[6,62],[14,72],[24,72],[32,62],[32,25]],[[42,25],[70,25]],[[56,25],[56,75]],[[82,75],[82,25],[98,25],[106,32],[106,42],[98,50],[82,50]]]},
shield:{vb:[100,100],l:[[[50,8],[82,20],[80,54],[50,90],[20,54],[18,20],[50,8]],[[35,50],[46,62],[67,37]]]},
coin:{vb:[100,100],l:[C(10,40,50,50),C(6,20,50,50,-60)],b:[[50,50]]},
medal:{vb:[100,100],l:[[[30,6],[46,42]],[[70,6],[54,42]],C(8,22,50,64)],b:[[50,64]]},
code:{vb:[100,100],l:[[[34,25],[12,50],[34,75]],[[66,25],[88,50],[66,75]],[[58,18],[42,82]]]},
sat:{vb:[100,100],l:[[[40,40],[60,40],[60,60],[40,60],[40,40]],[[30,50],[40,50]],[[10,32],[30,32],[30,68],[10,68],[10,32]],[[60,50],[70,50]],[[70,32],[90,32],[90,68],[70,68],[70,32]],[[50,40],[50,24],[60,14]]],b:[[60,14]]},
heart:{vb:[100,100],l:[[[50,86],[18,54],[12,34],[22,18],[38,16],[50,28],[62,16],[78,18],[88,34],[82,54],[50,86]],[[24,48],[38,48],[44,36],[52,62],[58,44],[76,48]]]},
robot:{vb:[100,100],l:[[[24,32],[76,32],[76,76],[24,76],[24,32]],[[38,62],[62,62]],[[50,32],[50,16]],[[24,52],[14,52]],[[76,52],[86,52]]],b:[[40,48],[60,48],[50,14]]},
mount:{vb:[100,100],l:[[[4,86],[34,36],[48,56],[68,22],[96,86],[4,86]],[[26,50],[34,36],[42,46]]],b:[[68,8]]},
trophy:{vb:[100,100],l:[[[28,16],[72,16],[68,44],[50,58],[32,44],[28,16]],[[28,22],[14,24],[18,38],[31,40]],[[72,22],[86,24],[82,38],[69,40]],[[50,58],[50,74]],[[36,74],[64,74],[66,88],[34,88],[36,74]]],b:[[50,32]]},
cap:{vb:[100,100],l:[[[50,18],[92,36],[50,54],[8,36],[50,18]],[[26,46],[26,66],[50,76],[74,66],[74,46]],[[92,36],[92,62]]],b:[[92,64]]},
rocket:{vb:[100,100],l:[[[50,6],[64,26],[64,66],[36,66],[36,26],[50,6]],[[36,50],[24,72],[36,66]],[[64,50],[76,72],[64,66]],[[44,66],[50,88],[56,66]]],b:[[50,38]]},
wave:{vb:[100,100],l:[[[4,50],[16,50],[24,32],[34,70],[44,18],[54,82],[64,30],[74,64],[84,50],[96,50]]]},
sun:{vb:[100,100],l:[C(8,16,50,50),[[50,18],[50,6]],[[50,82],[50,94]],[[18,50],[6,50]],[[82,50],[94,50]],[[27,27],[19,19]],[[73,73],[81,81]],[[73,27],[81,19]],[[27,73],[19,81]]],b:[[50,50]]},
inf:{vb:[100,100],l:[[[94.0, 50.0], [80.5, 65.2], [62.6, 60.9], [50.0, 50.0], [37.4, 39.1], [19.5, 34.8], [6.0, 50.0], [19.5, 65.2], [37.4, 60.9], [50.0, 50.0], [62.6, 39.1], [80.5, 34.8], [94.0, 50.0]]],b:[[50,50]]},
chat:{vb:[100,100],l:[[[14,18],[86,18],[90,24],[90,58],[86,64],[44,64],[28,82],[32,64],[14,64],[10,58],[10,24],[14,18]]],b:[[34,41],[50,41],[66,41]]},
mars:{vb:[100,100],l:[[[50,12],[69,17],[83,31],[88,50],[83,69],[69,83],[50,88],[31,83],[17,69],[12,50],[17,31],[31,17],[50,12]],[[28,66],[40,58],[48,62],[58,46],[72,40]]],b:[[72,40]]},
belt:{vb:[100,100],l:[[[8,40],[92,40],[92,54],[8,54],[8,40]],[[44,54],[34,86]],[[56,54],[66,86]]],b:[[50,47]]}
};
const R=Math.random;
function build(el){
 const d=S[el.dataset.s];if(!d)return;
 const fly=el.dataset.fly,seen=new Map(),segs=[];
 d.l.forEach(pl=>pl.forEach((p,i)=>{const k=p+'';if(!seen.has(k))seen.set(k,{p,t:''});if(i)segs.push([pl[i-1],p])}));
 (d.b||[]).forEach(p=>seen.set(p+'',{p,t:'b'}));(d.p||[]).forEach(p=>seen.set(p+'',{p,t:'p'}));
 const sts=[...seen.values()],big=el.dataset.s==='chick'||el.dataset.s==='girl';
 const r0=big?2.6:2.2,sd=fly?0:.3,ld=fly?1.5:.25+sts.length*.03,step=Math.min(.09,1.6/segs.length);
 const lines=segs.map((s,i)=>`<path class="l" pathLength="1" d="M${s[0]}L${s[1]}" style="transition-delay:${(ld+i*step).toFixed(2)}s"/>`).join('');
 const stars=sts.map((s,i)=>{const r=s.t==='b'?r0*1.6:s.t==='p'?r0*1.1:r0;const dx=fly?`--dx:${((R()-.5)*600).toFixed(0)}px;--dy:${((R()-.5)*500).toFixed(0)}px;`:'';
  return `<g class="st ${s.t}" style="${dx}--tw:${(R()*3).toFixed(2)}s;transition-delay:${(sd+i*(fly?.04:.03)).toFixed(2)}s">${s.t==='p'?'':`<circle cx="${s.p[0]}" cy="${s.p[1]}" r="${r*3.4}" fill="url(#hl)"/>`}<circle class="c" cx="${s.p[0]}" cy="${s.p[1]}" r="${r}"/></g>`}).join('');
 el.innerHTML=`<svg viewBox="0 0 ${d.vb[0]} ${d.vb[1]}" aria-hidden="true">${lines}${stars}</svg>`;
}

const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';
const pill=a=>a.map(([n,c])=>`<span>${c?`<i class="devicon-${c}" aria-hidden="true"></i>`:star}${n}</span>`).join('');
document.getElementById('r1').innerHTML=pill(stack)+pill(stack);
document.getElementById('r2').innerHTML=pill(stack2)+pill(stack2);

const card=p=>`<a class="card rv" href="#p-${p.id}"><div class="cn" data-s="${p.cn}"></div><small>${p.y} · ${p.ev}</small><h3>${p.name}</h3><p>${p.sum}</p><div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div><span class="go">Read the mission →</span></a>`;
document.getElementById('feat').innerHTML=P.slice(0,3).map(card).join('');
document.getElementById('all').innerHTML=P.map(card).join('');
const mi=P.map(p=>`<a href="#p-${p.id}"><span>${p.y}</span>${p.name}</a>`).join('');
document.getElementById('m-proj').innerHTML=`<a href="#projects"><span>★</span>All projects</a><hr>`+mi;
document.getElementById('mpanel').innerHTML=`<a href="#home">Home</a><small>About</small><a href="#story">My story</a><a href="#experience">Experience</a><a href="#awards">Awards</a><small>Projects</small><a href="#projects">All projects</a>${P.map(p=>`<a href="#p-${p.id}">${p.y} · ${p.name}</a>`).join('')}<small>Say hi</small><a href="#contact">Contact</a>`;

const row=([d,t,o,p,c,id])=>`<article class="it rv"><div><time>${d}</time><h3>${t}</h3><span class="org">${o}</span><p>${p}</p>${id?(id.startsWith('http')?`<a href="${id}" target="_blank" rel="noopener">${id.includes('/omegaup')?'View my fork on GitHub →':'View on GitHub →'}</a>`:`<a href="#${id==='projects'?'projects':'p-'+id}">${id==='projects'?'See the projects →':'Open the mission →'}</a>`):''}</div><div class="cn" data-s="${c}"></div></article>`;
const tlEl=document.getElementById('tl');
tlEl.insertAdjacentHTML('beforeend',tl.map(row).join(''));
document.getElementById('edu').innerHTML=edu.map(row).join('');
document.getElementById('aw').innerHTML=aw.map(([d,t,o,p,c,id,g])=>`<article class="rv${g?' gold':''}"><div class="cn" data-s="${c}"></div><div><time>${d}</time><h3>${t}</h3><span class="org">${o}</span><p>${p}</p>${id?`<a href="#p-${id}">Open the mission →</a>`:''}</div></article>`).join('');

const pv=document.getElementById('pv');
function renderProject(p){
 const i=P.indexOf(p),prev=P[(i-1+P.length)%P.length],next=P[(i+1)%P.length];
 const photos=(p.photos||[]).length?p.photos.map(([src,alt])=>`<figure><img src="${src}" alt="${alt}" loading="lazy"></figure>`).join(''):[1,2,3].map(()=>`<figure><div><div class="cn on" data-s="${p.cn}"></div>Photo coming soon</div></figure>`).join('');
 const btns=(p.links||[]).map(([t,u],k)=>`<a class="btn${k?'':' pri'}" href="${u}" target="_blank" rel="noopener">${t} →</a>`).join('')+(p.repo?`<a class="btn${(p.links||[]).length?'':' pri'}" href="${p.repo}" target="_blank" rel="noopener"><i class="devicon-github-original" aria-hidden="true"></i>GitHub</a>`:'');
 const figs=p.figs?`<div class="figs rv">${p.figs.map(([n,l])=>`<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>`:'';
 const ben=p.benefits?`<h2 style="margin-top:36px">Impact</h2><ul>${p.benefits.map(h=>`<li>${h}</li>`).join('')}</ul>`:'';
 const vids=p.videos?`<div class="sec"><h2 class="rv">Demo${p.videos.length>1?'s':''}</h2><div class="vids rv">${p.videos.map(([id,t])=>`<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${t}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`).join('')}</div></div>`:'';
 const quote=p.quote?`<blockquote class="q rv">${p.quote}</blockquote>`:'';
 const road=p.road?`<div class="sec"><h2 class="rv">Roadmap</h2><ol class="road rv">${p.road.map(([w,t])=>`<li><b>${w}</b><span>${t}</span></li>`).join('')}</ol></div>`:'';
 const team=p.team?`<div class="sec"><h2 class="rv">${p.teamName?'Team '+p.teamName:'Team'}</h2><div class="team rv">${p.team.map(([n,r])=>`<div><b>${n}</b>${r?`<span>${r}</span>`:''}</div>`).join('')}</div></div>`:'';
 pv.innerHTML=`<a class="back" href="#projects">← All projects</a>
 <div class="pv-top"><div><p class="kick rv">${p.y} · ${p.ev}</p><h1 class="rv">${p.name}</h1><p class="lead rv">${p.sum}</p>
 <div class="meta rv"><div><b>Role</b>${p.role}</div><div><b>Result</b>${p.res}</div><div><b>Built with</b>${p.tags.join(', ')}</div></div>
 ${btns?`<div class="cta rv">${btns}</div>`:''}</div>
 <div class="cn" data-s="${p.cn}" id="pcn"></div></div>
 ${figs}
 <div class="blocks"><div class="rv"><h2>The mission</h2>${[].concat(p.what).map(t=>`<p>${t}</p>`).join('')}${p.why?`<h2 style="margin-top:36px">Why I built it</h2><p>${p.why}</p>${p.whyFinal?'':'<p class="draft">Draft motivation, to be rewritten in my own words.</p>'}`:''}</div>
 <div class="rv"><h2>How it works</h2><ul>${p.how.map(h=>`<li>${h}</li>`).join('')}</ul>${ben}</div></div>
 ${quote}${vids}${road}${team}
 ${p.noGallery?'':`<div class="sec"><h2 class="rv">Gallery</h2><div class="gal rv">${photos}</div></div>`}
 <div class="pn"><a class="btn" href="#p-${prev.id}">← ${prev.name}</a><a class="btn" href="#p-${next.id}">${next.name} →</a></div>`;
 pv.querySelectorAll('.cn').forEach(build);
 pv.querySelectorAll('.rv').forEach(el=>io.observe(el));
 requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById('pcn')?.classList.add('on')));
}

document.querySelectorAll('.cn').forEach(build);
document.documentElement.classList.add('js');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');t.querySelectorAll('.cn:not(.scrub)').forEach(c=>c.classList.add('on'));if(t.classList.contains('cn'))t.classList.add('on');io.unobserve(t)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const chick=document.querySelector('#chick .cn');
requestAnimationFrame(()=>requestAnimationFrame(()=>chick.classList.add('on')));
document.getElementById('chick').addEventListener('click',()=>{build(chick);chick.classList.remove('on');requestAnimationFrame(()=>requestAnimationFrame(()=>chick.classList.add('on')))});

const dds=[...document.querySelectorAll('.dd')],mbtn=document.getElementById('mbtn'),mpanel=document.getElementById('mpanel');
function closeMenus(){dds.forEach(d=>{d.classList.remove('open');if(d.matches(':hover'))d.classList.add('shut');d.querySelector('.ddb').setAttribute('aria-expanded','false')});mpanel.hidden=true;mbtn.setAttribute('aria-expanded','false');mbtn.textContent='Menu'}
dds.forEach(d=>d.addEventListener('mouseleave',()=>d.classList.remove('shut')));
dds.forEach(d=>d.querySelector('.ddb').addEventListener('click',e=>{e.stopPropagation();const o=!d.classList.contains('open');closeMenus();d.classList.remove('shut');d.classList.toggle('open',o);e.currentTarget.setAttribute('aria-expanded',String(o))}));
mbtn.addEventListener('click',()=>{const o=mpanel.hidden;closeMenus();mpanel.hidden=!o;mbtn.setAttribute('aria-expanded',String(o));mbtn.textContent=o?'Close':'Menu'});
document.addEventListener('click',e=>{if(!e.target.closest('nav'))closeMenus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});

const views=[...document.querySelectorAll('[data-view]')],alias={about:'about',stack:'stack',contact:'contact'};
function route(){
 let h=location.hash.slice(1)||'home',v=h,target=null;
 if(alias[h]){target=alias[h];v='home'}
 else if(h.startsWith('p-')){const p=P.find(x=>'p-'+x.id===h);if(p){renderProject(p);v='project'}else v='home'}
 else if(!['home','story','experience','awards','projects'].includes(h))v='home';
 views.forEach(el=>el.hidden=el.dataset.view!==v);
 document.querySelectorAll('.links>a,.ddb').forEach(a=>a.classList.remove('cur'));
 const cur=v==='home'&&!target?document.querySelector('[data-r=home]'):['story','experience','awards'].includes(v)?document.querySelector('[aria-controls=m-about]'):(v==='projects'||v==='project')?document.querySelector('[aria-controls=m-proj]'):null;
 cur?.classList.add('cur');
 closeMenus();
 if(target)requestAnimationFrame(()=>document.getElementById(target).scrollIntoView());
 else window.scrollTo({top:0,behavior:'instant'});
 requestAnimationFrame(()=>{place();scrub()});
}

const girl=document.getElementById('girl'),gl=[...girl.querySelectorAll('path.l')],gs=[...girl.querySelectorAll('.st')],about=document.getElementById('about'),bar=document.getElementById('bar');
const cl=x=>Math.max(0,Math.min(1,x));
function scrub(){
 const vh=innerHeight,a=about.getBoundingClientRect();
 if(a.height){const p=still?1:cl((vh*.85-a.top)/(a.height*.7));
  gs.forEach((s,i)=>{const f=cl(p*1.6-i/gs.length);s.style.opacity=f;s.style.transform=f>0?`scale(${.3+.7*f})`:'scale(.2)'});
  const n=gl.length;gl.forEach((l,i)=>{l.style.strokeDashoffset=1-cl((p*1.25-.2)*n-i)});
  girl.classList.toggle('on',p>=1)}
 const t=tlEl.getBoundingClientRect();if(t.height)bar.style.transform=`scaleY(${still?1:cl((vh*.6-t.top)/t.height)})`;
}
addEventListener('scroll',scrub,{passive:true});addEventListener('resize',scrub);

const cv=document.getElementById('sky'),x=cv.getContext('2d');let W,H,st=[],sh=null,next=2500;
function size(){const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);
 st=Array.from({length:Math.round(W*H/2400)},()=>({x:R()*W,y:R()*H*1.6,r:R()*1.4+.35,z:R()*.35+.05,p:R()*6.28,s:R()*1.4+.4,c:R()<.12?'#ffe9a8':R()<.2?'#c9f5e6':'#e9e7ff'}))}
const shapes=[[[0,20],[50,0],[95,35],[80,80]],[[0,30],[40,0],[80,40],[50,80],[0,30]],[[0,0],[45,25],[90,10]],[[0,50],[40,0],[90,40],[0,50]],[[0,6],[28,0],[52,10],[74,26],[80,56],[118,62],[126,32],[74,26]],[[0,40],[30,10],[70,0],[100,25]]];
let cons=[];
function place(){if(!W)return;const dh=document.documentElement.scrollHeight;cons=[];let i=0;
 for(let y=110;y<dh;y+=360+R()*220,i++){const s0=shapes[i%shapes.length],sc=(W<700?.6:.85)+R()*.45,left=i%2===0,w=130*sc;
  const ox=left?12+R()*Math.max(8,W*.07):W-w-12-R()*Math.max(8,W*.07);
  cons.push(s0.map(([a,b])=>[ox+a*sc,y+b*sc]))}}
function drawCons(sy){const off=-sy*.92;x.globalAlpha=1;
 for(const c of cons){const top=c[0][1]+off;if(top<-200||top>H+200)continue;
  x.strokeStyle='rgba(139,124,246,.38)';x.lineWidth=.9;x.beginPath();c.forEach(([a,b],i)=>i?x.lineTo(a,b+off):x.moveTo(a,b+off));x.stroke();
  for(const [a,b] of c){x.fillStyle='rgba(139,124,246,.18)';x.beginPath();x.arc(a,b+off,6,0,6.2832);x.fill();x.fillStyle='#bdb4ff';x.beginPath();x.arc(a,b+off,2,0,6.2832);x.fill()}}}
function draw(t){
 x.clearRect(0,0,W,H);const sy=scrollY,L=H*1.6;drawCons(sy);
 for(const s of st){let y=(s.y-sy*s.z)%L;if(y<0)y+=L;if(y>H)continue;x.globalAlpha=still?.8:.45+.55*Math.abs(Math.sin(t/1000*s.s+s.p));x.fillStyle=s.c;x.beginPath();x.arc(s.x,y,s.r,0,6.2832);x.fill()}
 if(!still){
  if(!sh&&t>next){sh={x:W*(.3+R()*.7),y:H*R()*.4,vx:-(7+R()*5),vy:3+R()*2.5,k:0};next=t+5000+R()*7000}
  if(sh){sh.k++;sh.x+=sh.vx;sh.y+=sh.vy;const a=1-sh.k/70,g=x.createLinearGradient(sh.x,sh.y,sh.x-sh.vx*14,sh.y-sh.vy*14);g.addColorStop(0,'rgba(255,244,199,'+a+')');g.addColorStop(1,'rgba(255,244,199,0)');x.globalAlpha=1;x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x-sh.vx*14,sh.y-sh.vy*14);x.stroke();if(sh.k>70)sh=null}
  requestAnimationFrame(draw)}
}
size();
addEventListener('hashchange',route);route();
addEventListener('resize',()=>{size();place();if(still)draw(0)});addEventListener('load',place);document.fonts?.ready.then(place);
still?draw(0):requestAnimationFrame(draw);
if(still)addEventListener('scroll',()=>draw(0),{passive:true});
const dcb=document.getElementById('dc');
if(dcb)dcb.addEventListener('click',async()=>{const t=dcb.querySelector('span');try{await navigator.clipboard.writeText('duermes');t.textContent='Copied: duermes'}catch(e){t.textContent='Discord: duermes'}setTimeout(()=>t.textContent='Discord: duermes',2000)});

}
