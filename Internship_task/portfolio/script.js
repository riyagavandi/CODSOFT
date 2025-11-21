// script.js — theme toggle, mobile menu, and reveal animations
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const menuBtn = document.getElementById('menu-btn');
  const body = document.body;

  // Theme toggle with persistence
  function setTheme(dark) {
    if (dark) body.classList.add('dark'); else body.classList.remove('dark');
    themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeToggle.textContent = dark ? '☀️' : '🌙';
  }

  const saved = localStorage.getItem('theme-dark');
  setTheme(saved === '1');

  themeToggle.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('theme-dark', isDark ? '1' : '0');
    setTheme(isDark);
  });

  // Mobile menu toggle
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Close menu on nav link click
  document.querySelectorAll('.nav-list a').forEach(a => a.addEventListener('click', () => {
    if (body.classList.contains('menu-open')) {
      body.classList.remove('menu-open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
  }));

  // Reveal using IntersectionObserver
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.15});

  document.querySelectorAll('.fade-in, .slide-up').forEach(el => io.observe(el));
});
