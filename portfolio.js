'use strict';
const header = document.querySelector('header');
const menuButton = header.querySelector('.toggle');
const nav = header.querySelector('nav');
const links = [...nav.querySelectorAll('a'),header.querySelector('.contact-link')];
const sections = links.map(link=>document.querySelector(link.hash));

function setMenu(open) {
  header.classList.toggle('expanded',open);
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
menuButton.addEventListener('click',()=>setMenu(!header.classList.contains('expanded')));
header.addEventListener('click', e=>{ if(e.target.closest('a')) setMenu(false); });
document.addEventListener('pointerdown', e=>{ if (!header.contains(e.target)) setMenu(false); });
document.addEventListener('focusin', e=>{if(!header.contains(e.target)) setMenu(false);});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    menuButton.focus();
  }
});

function highlight() {
  header.classList.toggle('scrolled',window.scrollY>16);
  const atEnd = window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-5;
  const active = atEnd ? links.length-1 : sections.reduce((i,section,j) =>
    section.getBoundingClientRect().top < window.innerHeight*.36 ? j : i,0);
  links.forEach((link,i)=>{
    if(i===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
let ticking=false;
function update() {
  if(!ticking) requestAnimationFrame(()=>{highlight(); ticking=false;});
  ticking=true;
}
window.addEventListener('scroll',update,{passive:true});
window.addEventListener('resize',()=>{if(!menuButton.offsetWidth) setMenu(false);update();});
document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',update));
highlight();

document.querySelectorAll('.project-open').forEach(button=>{
  const dialog = document.getElementById(button.dataset.detail);
  button.addEventListener('click',()=>{
    dialog.showModal();
    dialog.scrollTop=0;
  });
  dialog.addEventListener('click',e=>{
    if(e.target===dialog) dialog.close();
  });
  dialog.addEventListener('close',()=>button.focus({preventScroll:true}));
});

const copyButton=document.querySelector('.copy');
const email=document.querySelector('.email');
const message=document.querySelector('.feedback');
let resetCopy;
copyButton.addEventListener('click',async()=>{
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    copyButton.querySelector('use').setAttribute('href','#check');
    message.textContent='Email copied';
  } catch {
    const range=document.createRange();
    range.selectNodeContents(email);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent='Email selected. Use Copy to save it.';
  }
  resetCopy=setTimeout(()=>{
    message.textContent='';
    copyButton.querySelector('use').setAttribute('href','#copy');
  },2800);
});

const sky=document.querySelector('.twinkles');
[[3,24],[17,16],[29,21],[37,13],[44,22],[48,7],[52,17],[58,27],[65,13],[70,21],[78,15],[93,8],[87,23],[4,59],[8,87],[25,92],[38,80],[66,6],[96,32]].forEach(([x,y],i)=>{
  const star=document.createElement('i');
  star.className='star'+([1,6,10,14].includes(i)?' big':'');
  star.style.left=x+'%';
  star.style.top=y+'%';
  star.style.animationDelay=-(i*1.784%5)+'s';
  sky.appendChild(star);
});
