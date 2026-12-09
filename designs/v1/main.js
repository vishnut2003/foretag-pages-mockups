/* Foretag InfoTech mockup v1: shared page behaviour for every page (no dependencies) */
{
  const hdr = document.getElementById('hdr');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header: on the home page it sits over the hero and turns solid on scroll.
     Inner pages load with a solid, sticky header, so nothing to do there. */
  if (hdr && hdr.classList.contains('over')) {
    const onScroll = () => hdr.classList.toggle('solid', window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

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

  /* Mobile menu */
  const mnav = document.getElementById('mnav');
  const burger = document.getElementById('burger');
  const openMenu = () => { mnav.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { if (!mnav) return; mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  if (mnav && burger) {
    burger.addEventListener('click', openMenu);
    document.getElementById('mclose').addEventListener('click', closeMenu);
    mnav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeMenu(); } });

  /* FAQ: keep one answer open at a time within each list */
  document.querySelectorAll('.qa').forEach((d) => d.addEventListener('toggle', () => {
    if (!d.open) return;
    d.parentElement.querySelectorAll(':scope > .qa').forEach((o) => { if (o !== d) o.open = false; });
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

  /* Required-field check shared by every mockup form */
  const valid = (form) => {
    const req = [...form.querySelectorAll('[required]')];
    const missing = req.filter((f) => !f.value.trim());
    req.forEach((f) => { f.style.borderColor = missing.includes(f) ? '#DC2626' : ''; });
    if (missing.length) { missing[0].focus(); return false; }
    return true;
  };

  /* Quote / enquiry / consultation forms: mockup only, nothing is sent.
     A valid form goes to the thank-you page, as the live site will. */
  document.querySelectorAll('form.qf').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (valid(form)) window.location.href = (document.body.dataset.root || './') + 'thank-you/index.html';
    });
  });

  /* Product gallery: thumbnails swap the main photo */
  document.querySelectorAll('.gallery').forEach((g) => {
    const main = g.querySelector('.g-main img');
    const thumbs = g.querySelectorAll('.g-thumbs button');
    thumbs.forEach((b) => b.addEventListener('click', () => {
      const img = b.querySelector('img');
      main.src = img.src;
      main.alt = img.alt;
      thumbs.forEach((t) => t.setAttribute('aria-current', String(t === b)));
    }));
  });

  /* Datasheet / catalogue download: asks for contact details first (lead capture) */
  const dlg = document.getElementById('dl');
  if (dlg && typeof dlg.showModal === 'function') {
    const title = dlg.querySelector('[data-dl-title]');
    const doc = dlg.querySelector('[data-dl-doc]');
    const form = dlg.querySelector('form');
    document.querySelectorAll('[data-dl]').forEach((b) => b.addEventListener('click', (e) => {
      e.preventDefault();
      const name = b.dataset.dl || 'Foretag product catalogue';
      title.textContent = 'Download ' + name;
      doc.textContent = name;
      dlg.classList.remove('sent');
      form.reset();
      closeMenu();
      dlg.showModal();
    }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (valid(form)) dlg.classList.add('sent');
    });
    dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dlg.close()));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* Enquiry popup: every "#quote" link (header, mobile bar, hero, end-of-page band) opens it.
     data-enq="consult" switches to the consultation fields. The page's product or area
     comes from <body data-enq / data-enq-area>. Submit uses the form.qf handler above. */
  const enq = document.getElementById('enq');
  if (enq && typeof enq.showModal === 'function') {
    const form = enq.querySelector('form');
    const title = enq.querySelector('[data-enq-title]');
    const sub = enq.querySelector('[data-enq-sub]');
    const send = enq.querySelector('[data-enq-send]');
    const subDefault = sub.textContent;
    const pick = (name, text) => {
      const sel = form.elements[name];
      const opt = text && [...sel.options].find((o) => o.text === text);
      if (opt) sel.value = opt.value;
    };
    document.querySelectorAll('a[href$="#quote"]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      const consult = a.dataset.enq === 'consult';
      form.reset();
      form.querySelectorAll('[required]').forEach((f) => { f.style.borderColor = ''; });
      enq.classList.toggle('is-consult', consult);
      title.textContent = a.dataset.enqTitle || a.textContent.trim();
      const lead = document.querySelector('#quote .lead');
      sub.textContent = lead ? lead.textContent.trim() : subDefault;
      send.textContent = consult ? 'Book My Consultation' : 'Send Enquiry';
      pick('product', document.body.dataset.enq);
      pick('area', document.body.dataset.enqArea);
      closeMenu();
      /* showModal() focuses the close button while the sheet is still sliding in from
         below, which would scroll the page; keep the page where it was */
      const y = window.scrollY;
      enq.showModal();
      window.scrollTo({ top: y, behavior: 'instant' });
      enq.querySelectorAll('.enq-in, .enq-main').forEach((el) => { el.scrollTop = 0; });
      if (matchMedia('(hover: hover)').matches) form.elements.namedItem('name').focus({ preventScroll: true });
    }));
    enq.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => enq.close()));
    enq.addEventListener('click', (e) => { if (e.target === enq) enq.close(); });
  }
}
