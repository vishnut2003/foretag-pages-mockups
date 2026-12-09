/* Foretag InfoTech mockup v1: shared page behaviour (no dependencies) */
{
  const hdr = document.getElementById('hdr');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header: transparent over the hero, solid white once the page scrolls */
  const onScroll = () => hdr.classList.toggle('solid', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Desktop dropdowns: click/tap toggles (hover and focus handled in CSS) */
  const items = document.querySelectorAll('.nav > li');
  const closeAll = (except) => items.forEach((li) => {
    if (li === except) return;
    li.classList.remove('open');
    const b = li.querySelector('button');
    if (b) b.setAttribute('aria-expanded', 'false');
  });
  items.forEach((li) => {
    const b = li.querySelector('button');
    if (!b) return;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !li.classList.contains('open');
      closeAll(li);
      li.classList.toggle('open', open);
      b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeMenu(); } });

  /* Mobile menu */
  const mnav = document.getElementById('mnav');
  const burger = document.getElementById('burger');
  const openMenu = () => { mnav.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
  function closeMenu() { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', openMenu);
  document.getElementById('mclose').addEventListener('click', closeMenu);
  mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  /* FAQ: keep one answer open at a time */
  const qas = document.querySelectorAll('.qa');
  qas.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) qas.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* Count-up on known figures (text already shows the final value) */
  const counters = document.querySelectorAll('[data-count]');
  if (!reduce && 'IntersectionObserver' in window) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const end = +el.dataset.count;
        const suffix = el.textContent.replace(/[0-9]/g, '');
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / 1100);
          el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => countObs.observe(c));
  }

  /* Hero video: skip on reduced motion */
  const vid = document.querySelector('.hero video');
  if (vid && reduce) { vid.pause(); vid.removeAttribute('autoplay'); }

  /* Quote form: mockup only, no data is sent */
  const box = document.getElementById('qform');
  const form = document.getElementById('quoteForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const req = [...form.querySelectorAll('[required]')];
    const missing = req.filter((f) => !f.value.trim());
    req.forEach((f) => { f.style.borderColor = missing.includes(f) ? '#DC2626' : ''; });
    if (missing.length) { missing[0].focus(); return; }
    box.classList.add('sent');
  });
  document.getElementById('qreset').addEventListener('click', () => { form.reset(); box.classList.remove('sent'); });
}
