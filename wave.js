(() => {
  const canvas = document.querySelector('#wave');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dots = [];
  // Cache the fixed grid; only the height and radius move with the wave.
  for (let row = 0; row < 26; row++) {
    for (let col = 0; col < 62; col++) {
      const u = col / 61;
      const v = row / 25;
      const amplitude = Math.sin(Math.PI * u);
      dots.push({
        x: 35 + u * 776 + v * 61,
        y: 143 + v * 160 + 13 * Math.sin(v * 7 + u * 5),
        amplitude,
        phase: u * 8 + v * 3,
        alpha: .27 + .7 * amplitude ** .45,
        accent: u + .22 * v > .56 && u + .22 * v < .86,
      });
    }
  }

  let ink, accent, frame;
  let visible = true;
  let lastDraw = 0;
  function draw(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const dot of dots) {
      const z = Math.cos(dot.phase + time * .0001232);
      const y = dot.y + z * dot.amplitude * 105;
      const radius = 1.2 + dot.amplitude * (2 + z);
      ctx.fillStyle = dot.accent ? accent : ink;
      ctx.globalAlpha = dot.alpha;
      ctx.beginPath();
      ctx.arc(dot.x, y, radius, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  function animate(time) {
    if (time - lastDraw >= 1000 / 30) {
      draw(time);
      lastDraw = time;
    }
    frame = requestAnimationFrame(animate);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const style = getComputedStyle(canvas);
    ink = style.getPropertyValue('--ink').trim();
    accent = style.getPropertyValue('--wave').trim();
    draw(reduced.matches ? 0 : performance.now());
    if (!reduced.matches) frame = requestAnimationFrame(animate);
  }

  reduced.addEventListener('change', refresh);
  document.addEventListener('themechange', refresh);
  document.addEventListener('visibilitychange', refresh);
  refresh();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
})();
