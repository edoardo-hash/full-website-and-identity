/* Concept A — contents overlay, plate reveals, index preview. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;

  /* Contents overlay ------------------------------------------------------ */
  var toggle = doc.querySelector('.contents-toggle');
  var overlay = doc.getElementById('contents');
  var closeBtn = overlay ? overlay.querySelector('.contents__close') : null;
  var lastFocus = null;

  function openContents() {
    if (!overlay) return;
    lastFocus = doc.activeElement;
    overlay.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('is-locked');
    if (closeBtn) closeBtn.focus();
    doc.addEventListener('keydown', onKeydown);
  }

  function closeContents(restore) {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('is-locked');
    doc.removeEventListener('keydown', onKeydown);
    if (restore !== false && lastFocus) lastFocus.focus();
  }

  function onKeydown(e) {
    if (e.key === 'Escape') { closeContents(); return; }
    if (e.key !== 'Tab' || !overlay) return;
    var focusable = overlay.querySelectorAll('a[href], button:not([disabled])');
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  if (toggle && overlay) {
    toggle.addEventListener('click', function () {
      if (overlay.hidden) openContents(); else closeContents();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeContents(); });
    overlay.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeContents(false);
        var target = doc.querySelector(link.getAttribute('href'));
        if (target) {
          window.setTimeout(function () {
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
          }, 40);
        }
      });
    });
  }

  /* Reveals --------------------------------------------------------------- */
  var reveals = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Index preview --------------------------------------------------------- */
  var rows = doc.querySelectorAll('.house-row');
  var previews = doc.querySelectorAll('[data-preview-img]');
  var caption = doc.querySelector('[data-caption]');
  var captions = {
    'can-nemo': 'Fig. 02 — Can Nemo, Cap Martinet.',
    'marielle': 'Fig. 02 — Villa Marielle, San José.',
    'shiva': 'Fig. 02 — Villa Shiva, Can Rimbau.'
  };

  function showPreview(key) {
    rows.forEach(function (r) { r.classList.toggle('is-active', r.getAttribute('data-preview') === key); });
    previews.forEach(function (img) { img.classList.toggle('is-active', img.getAttribute('data-preview-img') === key); });
    if (caption && captions[key]) caption.textContent = captions[key];
  }

  rows.forEach(function (row) {
    var key = row.getAttribute('data-preview');
    ['mouseenter', 'focus', 'touchstart'].forEach(function (evt) {
      row.addEventListener(evt, function () { showPreview(key); }, { passive: true });
    });
  });

  /* Close overlay if the viewport grows past the mobile breakpoint ------- */
  var mq = window.matchMedia('(min-width: 901px)');
  if (mq.addEventListener) {
    mq.addEventListener('change', function () { if (overlay && !overlay.hidden) closeContents(false); });
  }
})();
