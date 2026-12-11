/* Concept B — header state, cinematic menu, reveals, rail and slow parallax. */
(function () {
  'use strict';
  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header ---------------------------------------------------------------- */
  var topbar = doc.querySelector('.topbar');
  var onScrollHeader = function () {
    if (!topbar) return;
    topbar.classList.toggle('is-scrolled', window.scrollY > 90);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* Menu ------------------------------------------------------------------ */
  var btn = doc.querySelector('.menu-btn');
  var menu = doc.getElementById('menu');
  var closeBtn = menu ? menu.querySelector('.menu__close') : null;
  var lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = doc.activeElement;
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('is-locked');
    if (closeBtn) closeBtn.focus();
    doc.addEventListener('keydown', onMenuKey);
  }
  function closeMenu(restore) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('is-locked');
    doc.removeEventListener('keydown', onMenuKey);
    if (restore !== false && lastFocus) lastFocus.focus();
  }
  function onMenuKey(e) {
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key !== 'Tab' || !menu) return;
    var f = menu.querySelectorAll('a[href], button:not([disabled])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { if (menu.hidden) openMenu(); else closeMenu(); });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeMenu(); });
    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        closeMenu(false);
        var target = doc.querySelector(a.getAttribute('href'));
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      });
    });

    var menuImgs = menu.querySelectorAll('[data-menu-preload]');
    menu.querySelectorAll('[data-menu-img]').forEach(function (link) {
      var key = link.getAttribute('data-menu-img');
      ['mouseenter', 'focus'].forEach(function (evt) {
        link.addEventListener(evt, function () {
          menuImgs.forEach(function (img) {
            img.classList.toggle('is-active', img.getAttribute('data-menu-preload') === key);
          });
        });
      });
    });
  }

  /* Reveals --------------------------------------------------------------- */
  var groups = [
    ['.overture__title, .overture__copy, .chapter h2, .chapter__note, .spread__type, .spread__foot, .strip__row, .owners__copy, .islands__head h2, .platform h2, .platform__lede, .platform__stats, .footer__brand', ''],
    ['.overture__figure img, .spread__figure img, .owners__figure img, .island-card figure', 'js-reveal--image']
  ];
  var els = [];
  groups.forEach(function (g) {
    doc.querySelectorAll(g[0]).forEach(function (el) {
      el.classList.add('js-reveal');
      if (g[1]) el.classList.add(g[1]);
      els.push(el);
    });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Rail ------------------------------------------------------------------ */
  var rail = doc.querySelector('[data-rail]');
  var prev = doc.querySelector('[data-rail-prev]');
  var next = doc.querySelector('[data-rail-next]');
  var progress = doc.querySelector('[data-rail-progress]');

  function railStep() {
    if (!rail) return 300;
    var card = rail.querySelector('.island-card');
    return card ? card.getBoundingClientRect().width + 24 : 320;
  }
  function updateRail() {
    if (!rail) return;
    if (prev) prev.disabled = rail.scrollLeft <= 4;
    if (next) next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    if (progress) {
      var max = rail.scrollWidth - rail.clientWidth;
      var ratio = max > 0 ? rail.scrollLeft / max : 0;
      var track = progress.parentElement.clientWidth;
      progress.style.width = Math.min(100, Math.max(8, ratio * 100)) + '%';
    }
  }
  if (rail) {
    rail.addEventListener('scroll', updateRail, { passive: true });
    window.addEventListener('resize', updateRail);
    updateRail();
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -railStep(), behavior: reduce ? 'auto' : 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: railStep(), behavior: reduce ? 'auto' : 'smooth' }); });
    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); rail.scrollBy({ left: railStep(), behavior: 'smooth' }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: -railStep(), behavior: 'smooth' }); }
    });
  }

  /* Parallax -------------------------------------------------------------- */
  if (!reduce) {
    var parallaxItems = [
      { el: doc.querySelector('.hero__media'), strength: 0.18, range: null },
      { el: doc.querySelector('.interlude__bg'), strength: 0.1, range: 'self' },
      { el: doc.querySelector('.closing__bg'), strength: 0.1, range: 'self' }
    ].filter(function (i) { return i.el; });

    var ticking = false;
    function parallax() {
      parallaxItems.forEach(function (item) {
        var offset = 0;
        if (item.range === 'self') {
          var r = item.el.parentElement.getBoundingClientRect();
          var mid = r.top + r.height / 2 - window.innerHeight / 2;
          offset = -mid * item.strength;
        } else {
          offset = window.scrollY * item.strength;
        }
        item.el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    function requestParallax() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(parallax); }
    }
    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
    parallax();
  }
})();
