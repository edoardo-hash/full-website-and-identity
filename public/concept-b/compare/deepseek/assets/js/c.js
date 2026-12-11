/* Concept C — index filters, expandable records, portal tabs, island plot. */
(function () {
  'use strict';
  var doc = document;

  /* Scroll progress ------------------------------------------------------- */
  var progress = doc.querySelector('[data-scroll-progress]');
  function setProgress() {
    if (!progress) return;
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = pct.toFixed(2) + '%';
  }
  setProgress();
  window.addEventListener('scroll', setProgress, { passive: true });
  window.addEventListener('resize', setProgress);

  /* Mobile menu ----------------------------------------------------------- */
  var menuBtn = doc.querySelector('.bar__menu');
  var menu = doc.getElementById('navmenu');
  var menuClose = menu ? menu.querySelector('.navmenu__close') : null;
  var lastFocus = null;
  function openMenu() {
    if (!menu) return;
    lastFocus = doc.activeElement;
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('is-locked');
    if (menuClose) menuClose.focus();
    doc.addEventListener('keydown', menuKey);
  }
  function closeMenu(restore) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('is-locked');
    doc.removeEventListener('keydown', menuKey);
    if (restore !== false && lastFocus) lastFocus.focus();
  }
  function menuKey(e) {
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key !== 'Tab' || !menu) return;
    var f = menu.querySelectorAll('a[href], button:not([disabled])');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () { if (menu.hidden) openMenu(); else closeMenu(); });
    if (menuClose) menuClose.addEventListener('click', function () { closeMenu(); });
    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });
  }

  /* Reveals --------------------------------------------------------------- */
  var revealEls = doc.querySelectorAll('.section-head, .register-tools, .register, .portal, .coverage__grid, .owners__head, .owners__band, .owners__body, .closing__inner, .footer__top');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Register: filtering and records --------------------------------------- */
  var items = Array.prototype.slice.call(doc.querySelectorAll('.register__item'));
  var chips = Array.prototype.slice.call(doc.querySelectorAll('[data-filter-island]'));
  var countEl = doc.querySelector('[data-result-count]');
  var emptyEl = doc.querySelector('[data-empty]');
  var register = doc.getElementById('register');
  var islandFilter = 'all';
  var bedsFilter = 0;

  function itemMatches(item) {
    var island = item.getAttribute('data-island');
    var beds = parseInt(item.getAttribute('data-beds'), 10);
    return (islandFilter === 'all' || island === islandFilter) && (!bedsFilter || beds >= bedsFilter);
  }

  function applyFilter(source) {
    var visible = 0;
    items.forEach(function (item) {
      var show = itemMatches(item);
      item.hidden = !show;
      if (show) visible += 1;
      if (!show) {
        var btn = item.querySelector('.register__row');
        var panel = item.querySelector('.register__panel');
        if (btn && panel && btn.getAttribute('aria-expanded') === 'true') {
          btn.setAttribute('aria-expanded', 'false');
          panel.hidden = true;
        }
      }
    });
    chips.forEach(function (chip) {
      var on = chip.getAttribute('data-filter-island') === islandFilter;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (countEl) countEl.textContent = String(visible).padStart(2, '0') + (visible === 1 ? ' record' : ' records');
    if (emptyEl) emptyEl.hidden = visible !== 0;
    if (source === 'finder' && register) {
      register.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var heading = doc.getElementById('register-title');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        window.setTimeout(function () { heading.focus({ preventScroll: true }); heading.removeAttribute('tabindex'); }, 500);
      }
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      islandFilter = chip.getAttribute('data-filter-island');
      bedsFilter = 0;
      var form = doc.querySelector('[data-finder]');
      if (form) {
        form.island.value = islandFilter;
        form.beds.value = 'all';
      }
      applyFilter('chip');
    });
  });

  var finder = doc.querySelector('[data-finder]');
  if (finder) {
    finder.addEventListener('submit', function (e) {
      e.preventDefault();
      islandFilter = finder.island.value;
      bedsFilter = parseInt(finder.beds.value, 10) || 0;
      applyFilter('finder');
    });
  }

  doc.querySelectorAll('.register__row').forEach(function (btn) {
    var panel = doc.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.hidden = open;
    });
  });

  /* Portal tabs ----------------------------------------------------------- */
  var tabs = Array.prototype.slice.call(doc.querySelectorAll('.portal__tabs [role="tab"]'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = doc.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next); next.focus(); }
    });
  });

  /* Coverage -------------------------------------------------------------- */
  var islands = {
    ibiza: {
      index: 'Island 01 / 04', name: 'Ibiza',
      coords: '38.98° N / 1.43° E · Balearic Islands',
      copy: 'The island we know best, and the office we answer from. The largest part of the register, and the place every standard was set.',
      link: 'https://full-website-and-identity.vercel.app/destinations/#ibiza', label: 'Ibiza in the portfolio'
    },
    formentera: {
      index: 'Island 02 / 04', name: 'Formentera',
      coords: '38.70° N / 1.47° E · Balearic Islands',
      copy: 'Twenty minutes south of Ibiza and a different tempo entirely. White sand, shallow water and houses that ask you to stay longer.',
      link: 'https://full-website-and-identity.vercel.app/destinations/#formentera', label: 'Formentera in the portfolio'
    },
    mykonos: {
      index: 'Island 03 / 04', name: 'Mykonos',
      coords: '37.45° N / 25.33° E · Cyclades, Greece',
      copy: 'Cycladic light, private pools and the same standard of house we look for in Ibiza, carried across the Aegean.',
      link: 'https://full-website-and-identity.vercel.app/destinations/#mykonos', label: 'Mykonos in the portfolio'
    },
    bali: {
      index: 'Island 04 / 04', name: 'Bali',
      coords: '8.65° S / 115.22° E · Indonesia',
      copy: 'Open pavilions, tropical gardens and a different kind of island luxury, held to the same way of working.',
      link: 'https://full-website-and-identity.vercel.app/destinations/#bali', label: 'Bali in the portfolio'
    }
  };
  var nodes = Array.prototype.slice.call(doc.querySelectorAll('.node'));
  var d = {
    index: doc.querySelector('[data-island-index]'),
    name: doc.querySelector('[data-island-name]'),
    coords: doc.querySelector('[data-island-coords]'),
    copy: doc.querySelector('[data-island-copy]'),
    link: doc.querySelector('[data-island-link]')
  };
  nodes.forEach(function (node) {
    node.addEventListener('click', function () {
      var key = node.getAttribute('data-island');
      var data = islands[key];
      if (!data) return;
      nodes.forEach(function (n) {
        var on = n === node;
        n.classList.toggle('is-active', on);
        n.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (d.index) d.index.textContent = data.index;
      if (d.name) d.name.textContent = data.name;
      if (d.coords) d.coords.textContent = data.coords;
      if (d.copy) d.copy.textContent = data.copy;
      if (d.link) {
        d.link.href = data.link;
        d.link.innerHTML = data.label + ' <span aria-hidden="true">↗</span>';
      }
    });
  });
})();
