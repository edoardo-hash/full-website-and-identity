/* Concept previews (branch `concepts`): shared behaviour for /concept-a, /concept-b and /concept-c.
   Nothing here is loaded by the live pages. */
(function () {
  var fmt = function (n) { return Number(n).toLocaleString("en-GB"); };

  /* Live figures, same source and same safety rules as the live home page (/api/stats). */
  var stats = document.querySelectorAll("[data-stat]");
  if (stats.length && window.fetch) {
    var ctl = window.AbortController ? new AbortController() : null;
    setTimeout(function () { if (ctl) ctl.abort(); }, 2000);
    fetch("/api/stats/", { headers: { accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.ok) return;
        var min = { villas: 500, users: 1 };
        stats.forEach(function (el) {
          var k = el.getAttribute("data-stat"), n = d[k];
          if (typeof n === "number" && n >= (min[k] || 1)) el.textContent = fmt(n);
        });
      })
      .catch(function () {});
  }

  /* Menu button: opens and closes the element named in aria-controls. */
  document.querySelectorAll("[data-menu]").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    function set(open) {
      btn.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      document.documentElement.classList.toggle("menu-open", open);
      var label = btn.querySelector("[data-menu-label]");
      if (label) label.textContent = open ? "Close" : "Menu";
    }
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  });

  /* Tabs: [data-tabs] holds role=tab buttons; each shows the panel named in aria-controls. Arrow keys move. */
  document.querySelectorAll("[data-tabs]").forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function pick(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t, false); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        pick(tabs[(i + d + tabs.length) % tabs.length], true);
      });
    });
  });

  /* Register rows (concept A): the plate beside the list shows the house under the pointer or focus. */
  document.querySelectorAll("[data-register]").forEach(function (reg) {
    var plate = document.querySelector(reg.getAttribute("data-register"));
    if (!plate) return;
    var img = plate.querySelector("img"), cap = plate.querySelector("figcaption");
    reg.querySelectorAll("[data-plate]").forEach(function (row) {
      function show() {
        if (img.getAttribute("src") === row.dataset.plate) return;
        img.src = row.dataset.plate; img.alt = row.dataset.alt || "";
        if (cap) cap.textContent = row.dataset.caption || "";
        reg.querySelectorAll("[data-plate]").forEach(function (r) { r.classList.toggle("is-shown", r === row); });
      }
      row.addEventListener("mouseenter", show);
      row.addEventListener("focusin", show);
    });
  });

  /* Reel (concept B): previous / next buttons scroll the strip by one frame. */
  document.querySelectorAll("[data-reel]").forEach(function (wrap) {
    var strip = wrap.querySelector("[data-reel-strip]");
    if (!strip) return;
    wrap.querySelectorAll("[data-reel-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var frame = strip.querySelector("li");
        var step = (frame ? frame.getBoundingClientRect().width : 400) + 24;
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        strip.scrollBy({ left: step * Number(b.getAttribute("data-reel-step")), behavior: reduce ? "auto" : "smooth" });
      });
    });
  });
})();
