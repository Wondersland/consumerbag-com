document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#site-nav');

const updatePrimaryNavState=()=>{
  if(!nav) return;
  const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const hash=location.hash.toLowerCase();

  nav.querySelectorAll('a').forEach(link=>link.removeAttribute('aria-current'));

  let href='';
  let currentType='page';
  if(page==='about.html'&&hash==='#how-we-test'){
    href='about.html#how-we-test';
    currentType='location';
  }else if(page==='about.html'){
    href='about.html';
  }else if(page==='contact.html'){
    href='contact.html';
  }else if(page==='index.html'||page===''){
    href='index.html';
  }

  if(href){
    const current=nav.querySelector(`a[href="${href}"]`);
    if(current) current.setAttribute('aria-current',currentType);
  }
};

if(toggle&&nav){
  const closeMenu=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');};
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
}

const highlightHashTarget=()=>{
  if(!location.hash) return;
  const target=document.querySelector(location.hash);
  if(!target) return;
  target.classList.remove('anchor-highlight');
  void target.offsetWidth;
  target.classList.add('anchor-highlight');
  window.setTimeout(()=>target.classList.remove('anchor-highlight'),2200);
};

updatePrimaryNavState();
window.addEventListener('hashchange',()=>{
  updatePrimaryNavState();
  highlightHashTarget();
});
window.addEventListener('load',()=>{
  updatePrimaryNavState();
  highlightHashTarget();
});
document.querySelectorAll('a[href*="#"]').forEach(link=>link.addEventListener('click',()=>window.setTimeout(()=>{
  updatePrimaryNavState();
  highlightHashTarget();
},40)));
