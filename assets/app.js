/* ============================================================
   SBL™ COMPANY — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- nav: blur on scroll ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 8) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal + stats (scroll-position based, no IO) ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const statEls = Array.from(document.querySelectorAll('.num[data-count]'));

  function vh() { return window.innerHeight || document.documentElement.clientHeight; }
  function inView(el, frac) {
    const r = el.getBoundingClientRect();
    return r.top < vh() * (1 - frac) && r.bottom > 0;
  }

  function check() {
    revealEls.forEach((el) => {
      if (!el.classList.contains('in') && inView(el, 0.08)) el.classList.add('in');
    });
    statEls.forEach((el) => {
      if (!el.dataset.done && inView(el, 0.18)) { el.dataset.done = '1'; countUp(el); }
    });
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  // Arm the hidden start-state only when rAF is actually running (active tab).
  // If rAF is throttled/frozen, .reveal stays visible by default — never stuck hidden.
  requestAnimationFrame(function () {
    document.documentElement.classList.add('anim-ready');
    check();
    requestAnimationFrame(check);
  });
  // safety passes
  check();
  setTimeout(check, 300);
  setTimeout(check, 900);

  /* ---------- count-up stats ---------- */
  const fmt = (n, raw) => (raw ? String(Math.round(n)) : Math.round(n).toLocaleString('it-IT'));
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const raw = el.dataset.raw === '1';
    const dur = 1500;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased, raw) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target, raw) + suffix;
    }
    requestAnimationFrame(tick);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        a.style.maxHeight = null;
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
  // recompute open heights on resize
  window.addEventListener('resize', () => {
    document.querySelectorAll('.faq-item.open .faq-a').forEach((a) => {
      a.style.maxHeight = a.scrollHeight + 'px';
    });
  });

  /* ---------- tweaks panel ---------- */
  const toggle = document.getElementById('tweakToggle');
  const panel = document.getElementById('tweakPanel');
  const root = document.documentElement;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== toggle) panel.classList.remove('open');
  });

  // restore saved prefs
  try {
    const savedTheme = localStorage.getItem('sbl-theme');
    const savedAccent = localStorage.getItem('sbl-accent');
    if (savedTheme) root.setAttribute('data-theme', savedTheme);
    if (savedAccent && savedAccent !== 'mono') root.setAttribute('data-accent', savedAccent);
    syncActive('theme', savedTheme || 'light');
    syncActive('accent', savedAccent || 'mono');
  } catch (e) {}

  function syncActive(group, val) {
    const c = panel.querySelector('[data-tweak="' + group + '"]');
    if (!c) return;
    c.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('active', b.dataset.val === val);
    });
  }

  panel.querySelector('[data-tweak="theme"]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    root.setAttribute('data-theme', b.dataset.val);
    syncActive('theme', b.dataset.val);
    try { localStorage.setItem('sbl-theme', b.dataset.val); } catch (e) {}
  });

  panel.querySelector('[data-tweak="accent"]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const v = b.dataset.val;
    if (v === 'mono') root.removeAttribute('data-accent');
    else root.setAttribute('data-accent', v);
    syncActive('accent', v);
    try { localStorage.setItem('sbl-accent', v); } catch (e) {}
  });

})();
