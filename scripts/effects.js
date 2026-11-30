(() => {
  const header = document.querySelector('header');
  const bar = document.createElement('div'); bar.id = 'progress'; document.body.prepend(bar);
  const top = document.createElement('button'); top.id = 'back-to-top';
  top.type = 'button'; top.textContent = '↑';
  top.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : 'Volver arriba');
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(top);

  // Scroll: progreso, cabecera compacta y botón de subir
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header && header.classList.toggle('compact', scrollY > 60);
    top.classList.toggle('show', scrollY > 400);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Aparición de secciones y tarjetas
  const items = document.querySelectorAll('section, .estudio, .experiencia, .proyecto');
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  items.forEach(el => io.observe(el));

  // Enlace activo del menú según la sección visible
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-35% 0px -60% 0px' });
  links.forEach(a => { const s = document.querySelector(a.hash); s && spy.observe(s); });

  // Foco de luz que sigue al ratón en las tarjetas
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.estudio, .experiencia, .proyecto');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
})();
