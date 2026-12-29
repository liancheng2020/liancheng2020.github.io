const root = document.documentElement;
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let preference;
try { preference = localStorage.getItem('theme'); } catch {}
root.dataset.theme = preference || (systemTheme.matches ? 'dark' : 'light');

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#theme');
  function label() {
    toggle.title = root.dataset.theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    toggle.setAttribute('aria-label', toggle.title);
  }
  function applyTheme(theme) {
    root.dataset.theme = theme;
    label();
    document.dispatchEvent(new Event('themechange'));
  }
  label();
  toggle.onclick = () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(preference);
    try { localStorage.setItem('theme', preference); } catch {}
  };
  systemTheme.addEventListener('change', () => {
    if (!preference) applyTheme(systemTheme.matches ? 'dark' : 'light');
  });

  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  if (!links.length) return;
  function updateNav() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    // Short sections can share the same final scroll position.
    const target = links.find(a => a.hash === location.hash &&
      document.querySelector(a.hash).getBoundingClientRect().top >= document.querySelector('header').offsetHeight);
    const active = atEnd ? target || links.at(-1) : links.filter(a =>
      document.querySelector(a.hash).getBoundingClientRect().top <= 130
    ).at(-1);
    for (const a of links) {
      if (a === active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  updateNav();
  window.addEventListener('hashchange', updateNav);
  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);
});
