"use client";

import { useEffect } from "react";

/**
 * The two behaviours the company site's script gives its header: the header turns solid once the page is scrolled
 * (is-stuck) and the menu button opens the full-screen menu (body.menu-open). No reveal animations: the content is
 * there from the first paint.
 * Forms marked data-contact-either (the buyer brief) need an email or a phone number: the browser says so at the field,
 * before the form is sent (11 Dec 2026). The server checks the same rule.
 */
export function SiteBehaviour() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-header]");
    const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
    const menu = document.getElementById("site-menu");
    const onScroll = () => header?.classList.toggle("is-stuck", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const setMenu = (open: boolean) => {
      document.body.classList.toggle("menu-open", open);
      toggle?.setAttribute("aria-expanded", String(open));
      menu?.setAttribute("aria-hidden", String(!open));
      if (open) menu?.querySelector<HTMLElement>("a")?.focus();
    };
    const onToggle = () => setMenu(!document.body.classList.contains("menu-open"));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false);
    };
    const onMenuClick = (e: Event) => {
      if ((e.target as HTMLElement).closest("a")) setMenu(false);
    };
    const eitherForms = [...document.querySelectorAll<HTMLFormElement>("form[data-contact-either]")];
    const checkEither = (form: HTMLFormElement) => {
      const email = form.querySelector<HTMLInputElement>('input[name="email"]');
      const phone = form.querySelector<HTMLInputElement>('input[name="phone"]');
      if (!email || !phone) return;
      email.setCustomValidity(email.value.trim() || phone.value.trim() ? "" : form.dataset.contactEither || "");
    };
    const onEither = (e: Event) => checkEither(e.currentTarget as HTMLFormElement);
    for (const f of eitherForms) { checkEither(f); f.addEventListener("input", onEither); }
    // Hero photos (home): a slow crossfade with previous, next and pause. It starts by itself only when the visitor
    // has not asked for reduced motion; the buttons always work.
    const slidesRoot = document.querySelector<HTMLElement>("[data-hero-slides]");
    const heroNav = document.querySelector<HTMLElement>("[data-hero-nav]");
    let stopSlides = () => {};
    if (slidesRoot && heroNav) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const slides = [...slidesRoot.querySelectorAll<HTMLElement>(".hero-slide")];
      const count = heroNav.querySelector<HTMLElement>("[data-hero-count]");
      const pauseBtn = heroNav.querySelector<HTMLButtonElement>("[data-hero-pause]");
      const prevBtn = heroNav.querySelector<HTMLButtonElement>("[data-hero-prev]");
      const nextBtn = heroNav.querySelector<HTMLButtonElement>("[data-hero-next]");
      let at = 0;
      let timer: ReturnType<typeof setTimeout> | null = null;
      let paused = reduce;
      const load = (el?: HTMLElement) => {
        const img = el?.querySelector<HTMLImageElement>("img[data-src]");
        if (img) { img.src = img.dataset.src || ""; img.removeAttribute("data-src"); }
      };
      const show = (n: number) => {
        at = (n + slides.length) % slides.length;
        const el = slides[at];
        load(el); load(slides[(at + 1) % slides.length]);
        const img = el.querySelector<HTMLImageElement>("img");
        const reveal = () => {
          slides.forEach((s, i) => {
            if (i !== at && s.classList.contains("is-active")) { s.classList.add("is-leaving"); setTimeout(() => s.classList.remove("is-leaving"), 1600); }
            if (i === at) s.classList.remove("is-leaving");
            s.classList.toggle("is-active", i === at);
          });
          if (count) count.textContent = `${at + 1} / ${slides.length}`;
        };
        if (!img || (img.complete && img.naturalWidth)) reveal();
        else { img.addEventListener("load", reveal, { once: true }); img.addEventListener("error", () => show(at + 1), { once: true }); }
      };
      const stop = () => { if (timer) clearTimeout(timer); timer = null; };
      const start = () => { stop(); if (!paused) timer = setTimeout(() => { show(at + 1); start(); }, 7000); };
      const setPaused = (p: boolean) => {
        paused = p;
        pauseBtn?.setAttribute("aria-pressed", String(p));
        pauseBtn?.setAttribute("aria-label", p ? "Play the photos" : "Pause the photos");
        if (p) stop(); else start();
      };
      const onPrev = () => { show(at - 1); start(); };
      const onNext = () => { show(at + 1); start(); };
      const onPause = () => setPaused(!paused);
      const onVisible = () => (document.hidden ? stop() : start());
      prevBtn?.addEventListener("click", onPrev);
      nextBtn?.addEventListener("click", onNext);
      pauseBtn?.addEventListener("click", onPause);
      document.addEventListener("visibilitychange", onVisible);
      heroNav.hidden = false;
      setPaused(paused);
      const warm = setTimeout(() => load(slides[1]), 1500);
      stopSlides = () => {
        stop(); clearTimeout(warm);
        prevBtn?.removeEventListener("click", onPrev);
        nextBtn?.removeEventListener("click", onNext);
        pauseBtn?.removeEventListener("click", onPause);
        document.removeEventListener("visibilitychange", onVisible);
      };
    }
    toggle?.addEventListener("click", onToggle);
    menu?.addEventListener("click", onMenuClick);
    document.addEventListener("keydown", onKey);
    return () => {
      stopSlides();
      window.removeEventListener("scroll", onScroll);
      for (const f of eitherForms) f.removeEventListener("input", onEither);
      toggle?.removeEventListener("click", onToggle);
      menu?.removeEventListener("click", onMenuClick);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, []);
  return null;
}
