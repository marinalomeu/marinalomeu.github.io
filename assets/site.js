// Fio da abertura: um emaranhado (ideias) que vira uma linha organizada (soluções).
{const F=document.getElementById('fio');if(F){let lw=0;function fio(){const w=F.clientWidth,h=F.clientHeight;if(!w||w===lw)return;lw=w;const n=w<700,e=n?.32:.46,m=h/2,R=h*.44,N=700;let d='';
const K=n?7:12;for(let i=0;i<=N;i++){const u=i/N,v=1-u,a=v*v*(3-2*v)*Math.min(1,u*7+.1),q=u*Math.PI*2*K,r=R*a*(.72+.28*Math.sin(u*31)),x=(n?.0:w*.05)+(w*e-(n?0:w*.05))*Math.pow(u,.9)+r*1.25*Math.cos(q+Math.PI),y=m+r*Math.sin(q+.9*Math.sin(u*17))+R*.24*a*Math.sin(u*23);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}
d+=`L${w+4} ${m}`;const P=n?[.4,.64,.87]:[.56,.71,.86];F.setAttribute('viewBox',`0 0 ${w} ${h}`);
F.innerHTML=`<path pathLength="1" d="${d}"/>`+F.dataset.labels.split('|').map((t,i)=>`<circle cx="${w*P[i]}" cy="${m}" r="${n?6:8}"/><text x="${w*P[i]}" y="${m+(n?28:36)}">${t}</text>`).join('')}
new ResizeObserver(fio).observe(F);fio();
}}
// Guarda o idioma escolhido.
document.querySelectorAll('[data-site-lang]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('marina_portfolio_language',a.dataset.siteLang)}catch(e){}}));
// Menu do celular fecha ao escolher uma seção.
{const m=document.querySelector('.menu');m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>m.open=false))}
document.getElementById('year').textContent=new Date().getFullYear();
// Formulário de contato (Formspree). Os textos ficam nos atributos data-* de cada idioma.
{const form=document.getElementById('contact-form'),status=document.getElementById('form-status'),button=form.querySelector('button'),label=button.textContent;
form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;
button.disabled=true;button.textContent=form.dataset.sending;status.textContent='';
try{const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw new Error('not sent');form.reset();status.textContent=form.dataset.ok}
catch(err){status.textContent=form.dataset.error}
finally{button.disabled=false;button.textContent=label}})}
