const header = document.querySelector('header'), menu = document.getElementById('menu');
const setMenu = open => { header.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menu.focus(); } });

const viewer = document.getElementById('viewer');
document.querySelectorAll('.zoom').forEach(b => b.addEventListener('click', () => {
  const from = b.querySelector('img'), img = viewer.querySelector('img');
  img.src = from.src; img.alt = from.alt;
  viewer.querySelector('b').textContent = b.dataset.title;
  viewer.querySelector('span').textContent = b.dataset.credit;
  viewer.showModal();
}));
document.getElementById('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });

const strip = document.getElementById('strip');
if (strip) {
  const step = d => strip.scrollBy({ left: d * (strip.firstElementChild.offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  document.getElementById('prev').addEventListener('click', () => step(-1));
  document.getElementById('next').addEventListener('click', () => step(1));
}
