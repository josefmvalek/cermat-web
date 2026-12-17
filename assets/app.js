(function(){
const KEY='cermat-done';
let done={};try{done=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
const root=document.documentElement;
document.getElementById('theme').onclick=()=>{const t=root.dataset.theme;const dark=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;const n=dark?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('cermat-theme',n)}catch(e){}};
const menu=document.getElementById('menu');
function nav(o){if(o){const h=document.querySelector('.top').getBoundingClientRect().bottom;root.style.setProperty('--hh',Math.max(h,0)+'px');window.scrollTo(0,window.scrollY)}document.body.classList.toggle('navopen',o);menu.setAttribute('aria-expanded',o);if(o)centerCur()}
menu.onclick=()=>nav(!document.body.classList.contains('navopen'));
document.getElementById('shade').onclick=()=>nav(false);
function centerCur(){const n=document.querySelector('nav'),c=n.querySelector('a.cur');if(c)n.scrollTop=c.offsetTop-n.clientHeight/2+c.offsetHeight/2}
centerCur();
function counts(){
 document.querySelectorAll('[data-test]').forEach(a=>{const id=a.dataset.test,n=+a.dataset.n;let c=0;for(const k in done)if(k.startsWith(id+':'))c++;
  const i=a.querySelector('.cnt');i.textContent=c?c+'/'+n:'';i.classList.toggle('full',c>=n)});
 const tot=document.getElementById('total');if(tot){const c=Object.keys(done).length;tot.textContent=c?'Zvládnuto úloh: '+c:''}
 document.querySelectorAll('.jump a').forEach(a=>{const sec=document.getElementById('u'+a.dataset.task);const subs=[...sec.querySelectorAll('.sub')];a.classList.toggle('done',subs.every(s=>done[s.dataset.key]))});
}
function mark(sub){const d=!!done[sub.dataset.key];sub.classList.toggle('done',d);const b=sub.querySelector('.b-done');if(b){b.textContent=(d?'☑':'☐')+' Zvládnuto';b.setAttribute('aria-pressed',d)}}
document.querySelectorAll('.sub').forEach(mark);counts();
function show(sub,all){const sol=sub.querySelector('.sol'),lis=[...sol.querySelectorAll('li')],res=sol.querySelector('.res'),nb=sub.querySelector('.b-next');
 sol.hidden=false;const hid=lis.filter(l=>l.hidden);
 if(all){hid.forEach(l=>l.hidden=false)}else if(hid.length){hid[0].hidden=false;hid[0].classList.add('new')}
 const left=lis.filter(l=>l.hidden).length;nb.textContent='Krok za krokem ('+(lis.length-left)+'/'+lis.length+')';
 if(!left){res.hidden=false;nb.disabled=true}}
function hide(sub){const sol=sub.querySelector('.sol');sol.hidden=true;sol.querySelectorAll('li').forEach(l=>{l.hidden=true;l.classList.remove('new')});sol.querySelector('.res').hidden=true;
 const nb=sub.querySelector('.b-next');nb.disabled=false;nb.textContent='Krok za krokem (0/'+sol.querySelectorAll('li').length+')';const h=sub.querySelector('.hint');if(h)h.hidden=true}
document.addEventListener('click',e=>{const b=e.target.closest('.ctrl button');if(!b)return;const sub=b.closest('.sub');
 if(b.classList.contains('b-hint')){const h=sub.querySelector('.hint');h.hidden=!h.hidden}
 else if(b.classList.contains('b-next'))show(sub,false);
 else if(b.classList.contains('b-all')){if(sub.querySelector('.res').hidden)show(sub,true);else hide(sub)}
 else if(b.classList.contains('b-done')){const k=sub.dataset.key;if(done[k])delete done[k];else done[k]=1;save();mark(sub);counts()}});
const all=document.getElementById('all');
if(all){let open=false;all.onclick=()=>{open=!open;document.querySelectorAll('.sub').forEach(x=>open?show(x,true):hide(x));all.textContent=open?'Skrýt všechna řešení':'Ukázat všechna řešení'}}
const reset=document.getElementById('reset');
if(reset)reset.onclick=()=>{const id=location.pathname.split('/').pop().replace('.html','');if(!confirm('Smazat značky Zvládnuto u tohoto testu?'))return;
 for(const k of Object.keys(done))if(k.startsWith(id+':'))delete done[k];save();document.querySelectorAll('.sub').forEach(mark);counts()};
window.addEventListener('beforeprint',()=>document.querySelectorAll('.sub').forEach(x=>show(x,true)));
// hledání na úvodní stránce
const q=document.getElementById('q');
if(q&&window.INDEX){const on=new Set(),res=document.getElementById('results');
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function run(){const s=norm(q.value.trim());if(!s&&!on.size){res.innerHTML='';return}
  const ws=s.split(/\s+/).filter(Boolean).map(w=>w.length>5?w.slice(0,-2):w);const hit=INDEX.filter(t=>(!on.size||[...on].every(x=>t.g.includes(x)))&&(!ws.length||ws.every(w=>norm(t.x+' '+t.g.join(' ')).includes(w))));
  res.innerHTML=(hit.length?'<p>Nalezeno úloh: '+hit.length+(hit.length>80?' (zobrazeno 80)':'')+'</p>':'<p>Nic nenalezeno.</p>')+hit.slice(0,80).map(t=>'<a href="t/'+t.t+'.html#u'+t.t+'-'+t.n+'"><b>'+t.h+', úloha '+t.n+'</b><small>'+t.x.replace(/</g,'&lt;').slice(0,150)+'</small></a>').join('')}
 q.addEventListener('input',run);
 document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{const t=c.dataset.tag;on.has(t)?on.delete(t):on.add(t);c.classList.toggle('on');run()})}
})();
