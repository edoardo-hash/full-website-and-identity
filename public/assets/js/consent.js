/* Invenio Homes — cookie consent and analytics (no dependencies).
 *
 * Nothing is loaded and no analytics cookie is set until the visitor accepts. The choice is kept for six months in the
 * cookie `ih_consent` on .inveniohomes.com, so the rentals site and the sales site ask only once between them.
 *
 * On "Accept": Google Tag Manager (the container the old WordPress site used, GTM-TBBQWFP) is loaded. Its Google
 * Analytics 4 tag (G-6ZJQ78P7LF) is set up in Tag Manager to fire on the old cookie banner's event
 * `iubenda_consent_given`, so that event is pushed here. If the container's triggers are changed one day, change the
 * event name below with them.
 *
 * Tag Manager is loaded on the live domains only (inveniohomes.com and its subdomains), so previews on vercel.app
 * never send visits to Analytics. The banner itself shows everywhere, to be able to check it.
 * To ask again: any element with [data-cookie-settings] reopens the banner.
 */
(() => {
  "use strict";
  const GTM_ID = "GTM-TBBQWFP";
  const COOKIE = "ih_consent";
  const LIVE = /(^|\.)inveniohomes\.com$/i.test(location.hostname);
  const TEXT = {
    en: { msg: "We use Google Analytics to see how this site is used. It is set only if you accept.", yes: "Accept", no: "Decline", more: "Privacy & cookies" },
    es: { msg: "Usamos Google Analytics para saber cómo se utiliza este sitio. Solo se activa si lo acepta.", yes: "Aceptar", no: "Rechazar", more: "Privacidad y cookies" },
    it: { msg: "Usiamo Google Analytics per capire come viene usato questo sito. Si attiva solo se accetta.", yes: "Accetta", no: "Rifiuta", more: "Privacy e cookie" },
    nl: { msg: "We gebruiken Google Analytics om te zien hoe deze site wordt gebruikt. Alleen als u akkoord gaat.", yes: "Accepteren", no: "Weigeren", more: "Privacy en cookies" },
  };
  const script = document.currentScript;
  const privacyUrl = (script && script.dataset.privacy) || "/privacy/";
  const t = TEXT[(document.documentElement.lang || "en").slice(0, 2).toLowerCase()] || TEXT.en;

  const read = () => (document.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=(granted|denied)")) || [])[1] || null;
  const write = (value) => {
    const domain = LIVE ? "; domain=.inveniohomes.com" : "";
    document.cookie = `${COOKIE}=${value}; path=/; max-age=${60 * 60 * 24 * 182}; SameSite=Lax; Secure${domain}`;
  };

  let loaded = false;
  const loadTags = () => {
    if (loaded || !LIVE) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    s.onload = () => window.dataLayer.push({ event: "iubenda_consent_given" });
    document.head.appendChild(s);
  };

  let bar = null;
  const close = () => { if (bar) { bar.remove(); bar = null; } };
  const choose = (value) => {
    const before = read();
    write(value);
    close();
    if (value === "granted") loadTags();
    // Tags already running cannot be unloaded: a reload starts the page without them.
    else if (before === "granted" && loaded) location.reload();
  };

  const open = () => {
    if (bar) return;
    const style = document.createElement("style");
    style.textContent =
      ".ih-consent{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:560px;margin-left:auto;" +
      "background:var(--white,#fffdf8);color:var(--ink,#16140f);border:1px solid var(--line-strong,rgba(22,20,15,.32));" +
      "padding:20px 22px;font:400 15px/1.5 var(--sans,Jost,Arial,sans-serif);box-shadow:0 18px 50px rgba(22,20,15,.18)}" +
      ".ih-consent p{margin:0 0 14px}.ih-consent a{color:inherit;text-decoration:underline;text-underline-offset:3px}" +
      ".ih-consent__row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
      ".ih-consent button{font:500 13px/1 var(--sans,Jost,Arial,sans-serif);letter-spacing:.08em;text-transform:uppercase;" +
      "min-height:44px;padding:0 22px;border:1px solid var(--ink,#16140f);background:transparent;color:var(--ink,#16140f);cursor:pointer}" +
      ".ih-consent button[data-yes]{background:var(--ink,#16140f);color:var(--bone,#f6f1e7)}" +
      ".ih-consent button:focus-visible{outline:2px solid var(--clay,#8a512f);outline-offset:2px}";
    bar = document.createElement("div");
    bar.className = "ih-consent";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", t.more);
    const p = document.createElement("p");
    p.append(t.msg + " ");
    const a = document.createElement("a");
    a.href = privacyUrl;
    a.textContent = t.more;
    p.append(a);
    const row = document.createElement("div");
    row.className = "ih-consent__row";
    const no = document.createElement("button");
    no.type = "button";
    no.textContent = t.no;
    no.addEventListener("click", () => choose("denied"));
    const yes = document.createElement("button");
    yes.type = "button";
    yes.dataset.yes = "";
    yes.textContent = t.yes;
    yes.addEventListener("click", () => choose("granted"));
    row.append(no, yes);
    bar.append(style, p, row);
    document.body.appendChild(bar);
  };

  const start = () => {
    const choice = read();
    if (choice === "granted") loadTags();
    else if (!choice) open();
    document.addEventListener("click", (e) => {
      const el = e.target instanceof Element ? e.target.closest("[data-cookie-settings]") : null;
      if (!el) return;
      e.preventDefault();
      open();
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
