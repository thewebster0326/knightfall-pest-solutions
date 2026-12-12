// Shared site behaviour: nav, mobile menu, reveal-on-scroll, 3D tilt, parallax, quote form
(function () {
  const $ = s => document.querySelector(s);

  const nav = $('#nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger'), links = $('#navLinks');
  if (burger && links) {
    burger.addEventListener('click', () => { burger.classList.toggle('open'); links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); links.classList.remove('open'); }));
  }

  // Reveal with stagger
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const siblings = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      e.target.style.transitionDelay = Math.min(Math.max(0, siblings.indexOf(e.target)), 6) * 0.08 + 's';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fine) {
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transitionDelay = '0s';
        card.style.transform = `rotateY(${(x - .5) * 14}deg) rotateX(${(.5 - y) * 14}deg) translateZ(10px)`;
        card.style.setProperty('--mx', x * 100 + '%');
        card.style.setProperty('--my', y * 100 + '%');
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    // Emblems follow the cursor
    [['#shield3d', '.why'], ['.page-emblem', '.page-hero']].forEach(([el, area]) => {
      const e1 = $(el), a = $(area);
      if (!e1 || !a) return;
      a.addEventListener('mousemove', e => {
        const r = a.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        e1.style.transform = `rotateY(${x * 30}deg) rotateX(${-y * 30}deg)`;
      });
      a.addEventListener('mouseleave', () => { e1.style.transform = ''; });
    });
  }

  // Hero background parallax
  const bg = $('.hero-bg') || $('.page-hero-bg');
  if (bg) window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) bg.style.transform = `scale(1.08) translateY(${y * 0.25}px)`;
  }, { passive: true });

  // Quote form -> WhatsApp or email
  const form = $('#quoteForm');
  if (form) {
    let via = 'wa';
    form.querySelectorAll('button[data-via]').forEach(b => b.addEventListener('click', () => { via = b.dataset.via; }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const pests = d.getAll('pest').join(', ') || 'Not specified';
      const text = `Hi KnightFall, I'd like a free quote.\n\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nProperty: ${d.get('type')}\nService: ${d.get('service')}\nPests: ${pests}\n\n${d.get('msg') || ''}`;
      if (via === 'mail') {
        location.href = `mailto:Knightfallpestsolutions@gmail.com?subject=${encodeURIComponent('Free Quote Request: ' + d.get('name'))}&body=${encodeURIComponent(text)}`;
      } else {
        window.open(`https://wa.me/27773606031?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
    });
  }

  document.querySelectorAll('.yr').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
