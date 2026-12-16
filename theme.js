const root = document.documentElement;
try {
  if (localStorage.getItem('theme') === 'dark') root.dataset.theme = 'dark';
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#theme');
  function label() {
    toggle.title = root.dataset.theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    toggle.setAttribute('aria-label', toggle.title);
  }
  label();
  toggle.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    label();
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  };

  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  if (!links.length) return;
  function updateNav() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    // Short sections can share the same final scroll position.
    const target = links.find(a => a.hash === location.hash &&
      document.querySelector(a.hash).getBoundingClientRect().top >= 70);
    const active = atEnd ? target || links.at(-1) : links.filter(a =>
      document.querySelector(a.hash).getBoundingClientRect().top <= 130
    ).at(-1) || links[0];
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
