'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
function closeMenus(main=true){
  all('.panel').forEach(p=>p.hidden=true);
  all('[data-panel]').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(main){$('#main').classList.remove('open');$('#burger').setAttribute('aria-expanded','false')}
}
closeMenus();
$('#burger').onclick=()=>{const open=!$('#main').classList.contains('open');closeMenus();$('#main').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)};
all('[data-panel]').forEach(b=>b.onclick=()=>{
  const panel=$('#'+b.dataset.panel),open=panel.hidden;closeMenus(b.dataset.panel==='langue');panel.hidden=!open;b.setAttribute('aria-expanded',open)
});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))closeMenus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
function carousel(selector,track,stories=false){
 const area=$(selector),list=area.querySelector(track),slides=[...list.children],n=slides.length;
 let index=0,paused=false;
 const dots=stories?[]:slides.map((s,i)=>{
   const d=document.createElement('button');d.ariaLabel=s.querySelector('h5').innerText;d.onclick=()=>show(i);$('#dots').append(d);return d
 });
 function show(i){
   index=(i+n)%n;
   slides.forEach((s,k)=>{
     const order=(k-index+n+(stories?0:1))%n;
     s.hidden=order>=3;s.style.order=order;
     s.classList.toggle('active',k===index);
     if(!stories)dots[k].classList.toggle('selected',k===index);
   });
   if(stories){
     list.prepend(...slides.slice(index),...slides.slice(0,index));
     $('.photo').style.backgroundImage=slides[index].style.getPropertyValue('--photo');
   }
 }
 area.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>show(index+Number(b.dataset.dir)));
 area.onmouseenter=()=>paused=true;area.onmouseleave=()=>paused=false;
 let start;
 area.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});
 area.addEventListener('touchend',e=>{const dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>60)show(index+Math.sign(dx))});
 if(!stories) all('[data-project]').forEach(a=>a.addEventListener('click',()=>show(+a.dataset.project)));
 show(0);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!paused&&!area.contains(document.activeElement)&&!document.hidden)show(index+1)},7000)
}
carousel('#data-management','.track');carousel('.lg-stories','.cases',true);
const video=$('video'),movie=$('#movie');
$('#watch').onclick=()=>{
 movie.showModal();
 video.src='assets/presentation.mp4';
 $('#alternate').textContent='Version courte · 57 s';
 video.play().catch(()=>{movie.querySelector('a').textContent='Lire mon CV au format PDF'})
};
all('[data-view]').forEach(btn=>btn.onclick=()=>document.getElementById(btn.dataset.view).showModal());
$('#alternate').onclick=()=>{
 const long=video.src.endsWith('/animation.mp4');
 video.src=long?'assets/presentation.mp4':'assets/animation.mp4';
 $('#alternate').textContent=long?'Version courte · 57 s':'Version détaillée · 2 min 16 s';
 video.play().catch(()=>{});
};
movie.onclose=()=>{video.pause();video.removeAttribute('src');video.load()};
$('#settings').onclick=()=>$('#cookies').showModal();
all('dialog').forEach(d=>d.querySelector('button').onclick=()=>d.close());
setTimeout(()=>$('.lg-help').hidden=false,12000);
$('#no').onclick=()=>$('.lg-help').hidden=true;
