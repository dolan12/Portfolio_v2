
$('#exp-list').innerHTML = DATA.experience.map(e => `
  <div class="box item reveal"><small>${e.date}</small><h3>${e.role} · ${e.company}</h3>
  <ul>${e.points.map(p => `<li>${p}</li>`).join('')}</ul>
  <a class="cred" href="${e.credentials}" target="_blank" rel="noopener">See credentials ↗</a></div>`).join('');
$('#edu-list').innerHTML = DATA.education.map(e => `
  <div class="box reveal"><small style="font-family:monospace;color:var(--ac)">${e.date}</small>
  <h3 style="margin-top:8px">${e.degree}</h3><p>${e.school}</p>
  <div class="cg">${e.cgpa}<span style="font-size:1rem;color:var(--mut)"> /10 CGPA</span></div></div>`).join('');
$('#proj-list').innerHTML = DATA.projects.map(p => `
  <div class="box proj ${p.span} reveal"><h3>${p.name}</h3><p>${p.desc}</p>
  <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
  <div class="links"><a class="btn pri" href="${p.live}" target="_blank" rel="noopener">▶ Live Demo</a>
  <a class="btn" href="${p.github}" target="_blank" rel="noopener">&lt;/&gt; GitHub</a></div></div>`).join('');

const words=DATA.typed;
let w=0,c=0,del=false;
(function type(){const t=words[w];$('#tw').textContent=t.slice(0,c);
 if(!del&&c==t.length){del=true;return setTimeout(type,1400)}
 if(del&&c==0){del=false;w=(w+1)%words.length}
 c+=del?-1:1;setTimeout(type,del?35:70)})();
const stack=DATA.stack;
$('#chips').innerHTML=stack.map(s=>`<span>${s}</span>`).join('');
const m=stack.map(s=>`<span>${s}</span>`).join('');$('#mq').innerHTML=m+m;
addEventListener('mousemove',e=>{document.body.style.setProperty('--x',e.clientX+'px');document.body.style.setProperty('--y',e.clientY+'px');
 const cu=$('#cursor');cu.style.left=e.clientX+'px';cu.style.top=e.clientY+'px';
 cu.classList.toggle('big',!!e.target.closest('a,button'))});
document.querySelectorAll('.box').forEach(b=>b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')}));
document.querySelectorAll('.magnet').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.4}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
addEventListener('scroll',()=>{$('#progress').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('show');
 e.target.querySelectorAll('.num').forEach(n=>{if(n.done)return;n.done=1;const to=+n.dataset.n,s=n.dataset.s||'';let i=0;const id=setInterval(()=>{i++;n.textContent=Math.round(to*i/40)+s;if(i>=40)clearInterval(id)},30)})}),{threshold:.2});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
$('#theme').onclick=()=>{const l=document.documentElement.dataset.theme!=='light';document.documentElement.dataset.theme=l?'light':'dark';$('#theme').textContent=l?'☀':'☾'};
const k=[38,38,40,40,37,39,37,39,66,65];let p=0;
addEventListener('keydown',e=>{p=e.keyCode==k[p]?p+1:0;if(p==k.length){p=0;for(let i=0;i<60;i++){const d=document.createElement('div');d.textContent=['🚀','✨','💻','🔥'][i%4];d.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-30px;font-size:24px;z-index:300;transition:transform 2.5s ease-in;pointer-events:none`;document.body.appendChild(d);requestAnimationFrame(()=>d.style.transform=`translateY(${innerHeight+60}px) rotate(${Math.random()*720}deg)`);setTimeout(()=>d.remove(),2600)}}});