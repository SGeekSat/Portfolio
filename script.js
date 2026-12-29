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

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.textContent = '☰';
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Theme preference.
const themeToggle = document.getElementById('themeToggle');
const themeKey = 'surat-portfolio-theme';
try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme) document.body.dataset.theme = savedTheme;
  else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    document.body.dataset.theme = 'dark';
  }
} catch (_) {}

function updateThemeButton() {
  if (!themeToggle) return;
  const dark = document.body.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeButton();

themeToggle?.addEventListener('click', () => {
  const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = next;
  try { localStorage.setItem(themeKey, next); } catch (_) {}
  updateThemeButton();
});

// Pointer-responsive hero artwork: the illustration and its orbit respond to
// the visitor's movement rather than waiting for scroll-triggered reveals.
const heroArt = document.getElementById('heroArt');
const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

if (heroArt && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  heroArt.addEventListener('pointermove', (event) => {
    const rect = heroArt.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / rect.width - 0.5;
    pointerY = (event.clientY - rect.top) / rect.height - 0.5;

    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      heroArt.style.setProperty('--pointer-x', `${pointerX * 13}px`);
      heroArt.style.setProperty('--pointer-y', `${pointerY * 13}px`);
      heroArt.querySelector('.avatar-illustration')?.style.setProperty(
        'translate',
        `${pointerX * 9}px ${pointerY * 9}px`
      );
      frame = 0;
    });
  });

  heroArt.addEventListener('pointerleave', () => {
    heroArt.style.setProperty('--pointer-x', '0px');
    heroArt.style.setProperty('--pointer-y', '0px');
    const avatar = heroArt.querySelector('.avatar-illustration');
    if (avatar) avatar.style.removeProperty('translate');
  });
}

// Subtle 3D tilt on project cards. Motion is clamped and disabled on touch.
if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (card.classList.contains('hidden')) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 4;
      const rotateX = (0.5 - y) * 4;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

// Keep keyboard focus visible and close the mobile menu with Escape.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    if (menuToggle) menuToggle.textContent = '☰';
    menuToggle?.focus();
  }
});
