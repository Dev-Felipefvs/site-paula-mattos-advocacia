// Config única do WhatsApp
const WA = '5522992049353';
const MSG = {
  geral: 'Olá, Paula! Vim pelo seu site e gostaria de conversar sobre um caso.',
  hero: 'Olá, Paula! Vim pelo seu site e queria contar o que está acontecendo com o meu filho.',
  final: 'Olá, Paula! Vim pelo seu site e queria contar o meu caso.',
  familia: 'Olá, Paula! Vim pelo seu site e tenho uma dúvida sobre direito de família.',
  previdenciario: 'Olá, Paula! Vim pelo seu site e tenho uma dúvida sobre aposentadoria, pensão ou auxílio do INSS.',
  consumidor: 'Olá, Paula! Vim pelo seu site e tenho um problema com uma empresa (direito do consumidor).',
  civel: 'Olá, Paula! Vim pelo seu site e tenho uma dúvida na área cível.'
};
const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;


// Links fixos
document.querySelectorAll('[data-wa]').forEach((a) => {
  const k = a.dataset.wa;
  if (k !== 'lista') a.href = waLink(MSG[k] || MSG.geral);
  a.target = '_blank';
  a.rel = 'noopener';
});

// Lista de situações -> mensagem montada
const boxes = [...document.querySelectorAll('#lista input[type=checkbox]')];
const listLinks = document.querySelectorAll('[data-wa="lista"]');
const nEl = document.getElementById('tally-n');
const tEl = document.getElementById('tally-t');
const bar = document.getElementById('bar');
const barT = document.getElementById('bar-t');
const sit = document.getElementById('situacoes');
let sitVisible = false;

function updateList() {
  const picked = boxes.filter((b) => b.checked).map((b) => b.value);
  const n = picked.length;
  const label = n === 0 ? 'nenhuma situação marcada' : n === 1 ? 'situação marcada' : 'situações marcadas';
  nEl.textContent = n;
  tEl.textContent = label;
  barT.textContent = `${n} ${label}`;
  nEl.classList.remove('bump'); void nEl.offsetWidth; if (n) nEl.classList.add('bump');
  setTimeout(() => nEl.classList.remove('bump'), 300);

  const text = n
    ? `Olá, Paula! Vim pelo seu site. O que está acontecendo:\n${picked.map((p) => '• ' + p).join('\n')}\n\nPodemos conversar?`
    : MSG.hero;
  listLinks.forEach((a) => { a.href = waLink(text); });
  syncBar();
}
function syncBar() {
  const n = boxes.some((b) => b.checked);
  const on = n && sitVisible;
  bar.classList.toggle('is-on', on);
  bar.setAttribute('aria-hidden', String(!on));
  bar.querySelector('a').tabIndex = on ? 0 : -1;
  document.body.classList.toggle('has-bar', on && getComputedStyle(bar).display !== 'none');
}
boxes.forEach((b) => b.addEventListener('change', updateList));
updateList();

// Topo, botão flutuante e barra
const topBar = document.querySelector('.top');
const float = document.querySelector('.float');
const hero = document.querySelector('.hero');
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => {
    float.classList.toggle('is-on', !e.isIntersecting);
  }, { threshold: 0.05 }).observe(hero);
  new IntersectionObserver(([e]) => { sitVisible = e.isIntersecting; syncBar(); }, { threshold: 0 }).observe(sit);

  // Revelação discreta das seções
  const rv = document.querySelectorAll('.h2, .lead, .list fieldset, .story__fig, .quote, .story__cols, .steps li, .docs, .areas__list > div, .facts, .place__map, .faq__list, .end__t');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach((el) => { el.classList.add('rv'); io.observe(el); });
} else {
  float.classList.add('is-on');
}
addEventListener('scroll', () => topBar.classList.toggle('is-scrolled', scrollY > 8), { passive: true });

// Entrada do hero
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));
