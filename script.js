const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle: remembers the visitor's preference.
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('surat-portfolio-theme');
if (savedTheme) document.body.dataset.theme = savedTheme;
else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) document.body.dataset.theme = 'dark';
function updateThemeButton(){
  const dark = document.body.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeButton();
themeToggle.addEventListener('click', () => {
  const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = next;
  localStorage.setItem('surat-portfolio-theme', next);
  updateThemeButton();
});


// Gentle reveal-on-scroll animation with a reduced-motion fallback.
const revealTargets = document.querySelectorAll(
  '.intro-grid, .section-heading, .filter-row, .project-card, .publication-card, .timeline-item, .education-list article, .tool-group, .cert-card, .teaching-grid, .beyond-grid, .link-card, .contact-inner'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element, index) => {
    element.classList.add('js-reveal');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`);
  });
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
}
