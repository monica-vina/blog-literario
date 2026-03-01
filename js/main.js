/* ============================================================
   MÓNICA VIÑA — BLOG DE CUENTOS
   main.js — Interactividad global
   ============================================================ */

/* --- Navbar scroll --- */
(function () {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();
})();

/* --- Navbar mobile toggle --- */
(function () {
  const toggle = document.querySelector('.navbar__toggle');
  const nav = document.querySelector('.navbar__nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    toggle.classList.toggle('open');
    nav.classList.toggle('open');
  });

  // Close on link click
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.classList.remove('open');
      nav.classList.remove('open');
    });
  });
})();

/* --- Category filters --- */
(function () {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.story-card[data-category]');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      cards.forEach(function (card) {
        if (cat === 'todos' || card.dataset.category === cat) {
          card.style.display = '';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

/* --- Table of contents: active item --- */
(function () {
  const tocItems = document.querySelectorAll('.toc__item');
  const chapters = document.querySelectorAll('.chapter');
  if (!tocItems.length || !chapters.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        tocItems.forEach(function (item) {
          item.classList.toggle('active', item.querySelector('a').getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  chapters.forEach(function (ch) { observer.observe(ch); });
})();

/* --- Fade-up animations --- */
(function () {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 40px 0px' });

  els.forEach(function (el) { observer.observe(el); });

  // Also trigger elements already in the viewport on load
  setTimeout(function () {
    els.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      }
    });
  }, 100);
})();

/* --- Set active nav link --- */
(function () {
  const links = document.querySelectorAll('.navbar__link');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });
})();
