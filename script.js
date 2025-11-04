const root = document.documentElement;
const darkToggle = document.getElementById('darkToggle');
const printBtn = document.getElementById('printBtn');

// Dark mode toggle
function applyMode(mode){
  if(mode === 'dark'){ root.classList.add('dark'); darkToggle.innerText='🌙'; darkToggle.setAttribute('aria-pressed','true'); }
  else { root.classList.remove('dark'); darkToggle.innerText='🌞'; darkToggle.setAttribute('aria-pressed','false'); }
  localStorage.setItem('menu-mode', mode);
}
const saved = localStorage.getItem('menu-mode') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyMode(saved);
darkToggle.addEventListener('click', ()=> applyMode(root.classList.contains('dark') ? 'light' : 'dark'));

// Print
printBtn.addEventListener('click', ()=> window.print());
