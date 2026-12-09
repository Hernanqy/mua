(()=>{
 const sections=[...document.querySelectorAll('main section')],header=document.querySelector('.site-header'),toggle=document.querySelector('#menuToggle'),nav=document.querySelector('#siteNav');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function setMenu(open){toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');nav.classList.toggle('open',open)}
 toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 document.querySelectorAll('.video-trigger').forEach(b=>{b.textContent=b.textContent.replace(/^▶\s*/, '')});
 // Separate background, graphic and object layers: distinct speeds, not just an image translation.
 sections.forEach((section,i)=>{const layer=document.createElement('div');layer.className='scene-background';layer.setAttribute('aria-hidden','true');layer.innerHTML='<div class="contours"></div><div class="atmosphere"></div><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div>';section.prepend(layer);section.style.setProperty('--variant',i%3);});
 const links=[...nav.querySelectorAll('a')],progress=document.querySelector('.reading-progress i');let pending=false;
 function update(){pending=false;const scroll=window.scrollY||0;const vh=innerHeight;header.classList.toggle('scrolled',scroll>30);progress.style.width=`${100*scroll/Math.max(1,document.documentElement.scrollHeight-vh)}%`;
 let active='#inicio';if(document.querySelector('#games').getBoundingClientRect().top<vh*.38)active='#games';if(document.querySelector('#experiencias').getBoundingClientRect().top<vh*.38)active='#experiencias';if(document.querySelector('#demos').getBoundingClientRect().top<vh*.38)active='#demos';if(document.querySelector('#equipo')?.getBoundingClientRect().top<vh*.38)active='#equipo';if(document.querySelector('#contacto').getBoundingClientRect().top<vh*.38)active='#contacto';links.forEach(a=>{const on=a.getAttribute('href')===active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 for(const s of sections){const r=s.getBoundingClientRect();if(r.bottom< -160||r.top>vh+160)continue;const delta=reduce.matches?0:Math.max(-600,Math.min(600,vh*.5-(r.top+r.height*.5)));s.style.setProperty('--back-y',`${delta*.24}px`);s.style.setProperty('--mid-y',`${delta*.13}px`);s.style.setProperty('--object-y',`${delta*.055}px`);}}
 function request(){if(!pending){pending=true;requestAnimationFrame(update)}}window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);reduce.addEventListener('change',request);update();
})();
