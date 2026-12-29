import { initI18n } from "./i18n.js";
import { initProjects } from "./projects.js";
import { initProjectDetail } from "./project-detail.js";
import { initGallery } from "./gallery.js";
import { initContact } from "./contact.js";
import { initEffects } from "./effects.js";

/**
 * GSAP + ScrollTrigger + Lenis + Motion berat (±85 KB gzip). Modul animasi
 * dimuat sebagai chunk terpisah setelah konten utama dirender supaya LCP,
 * FCP, dan anggaran JS halaman awal tidak menunggu library animasi.
 */
let motionModule = null;

function nativeScrollTo(target) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }
}

function scrollToTarget(target) {
  if (motionModule) {
    motionModule.then((mod) => (mod ? mod.scrollToTarget(target) : nativeScrollTo(target)));
    return;
  }
  nativeScrollTo(target);
}

function initMotion() {
  motionModule = import("./motion-effects.js")
    .then((mod) => {
      mod.initMotionEffects();
      return mod;
    })
    .catch(() => {
      motionModule = null;
      return null;
    });
}

/**
 * Sidebar HP memakai <dialog> native: fokus terkunci, Escape, latar inert,
 * dan pemulihan fokus ditangani browser. JS hanya menambah animasi keluar.
 */
function initSidebar() {
  const dialog = document.querySelector("#sidebar");
  if (!dialog) return;

  const openButton = document.querySelector("[data-menu-open]");
  const closeButton = dialog.querySelector("[data-menu-close]");
  const panel = dialog.querySelector(".sidebar__panel");
  const desktopQuery = window.matchMedia("(min-width: 1024px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let closing = false;
  let fallbackTimer = 0;

  function onPanelTransitionEnd(event) {
    if (event.target === panel && event.propertyName === "translate") finishClose();
  }

  function finishClose() {
    if (!closing) return;
    closing = false;
    window.clearTimeout(fallbackTimer);
    panel?.removeEventListener("transitionend", onPanelTransitionEnd);
    dialog.classList.remove("is-closing");
    dialog.close();
  }

  function closeSidebar() {
    if (!dialog.open || closing) return;

    if (reduceMotion.matches || !panel) {
      dialog.close();
      return;
    }

    closing = true;
    dialog.classList.add("is-closing");
    panel.addEventListener("transitionend", onPanelTransitionEnd);
    fallbackTimer = window.setTimeout(finishClose, 400);
  }

  openButton?.addEventListener("click", () => {
    if (dialog.open) return;
    dialog.showModal();
    openButton.setAttribute("aria-expanded", "true");
  });

  closeButton?.addEventListener("click", closeSidebar);

  dialog.addEventListener("click", (event) => {
    if (!panel?.contains(event.target)) closeSidebar();
  });

  dialog.addEventListener("cancel", (event) => {
    if (!event.cancelable) return;
    event.preventDefault();
    closeSidebar();
  });

  dialog.addEventListener("close", () => {
    closing = false;
    window.clearTimeout(fallbackTimer);
    dialog.classList.remove("is-closing");
    openButton?.setAttribute("aria-expanded", "false");

    // Pemulihan fokus bawaan browser bisa jatuh ke <body> bila dialog ditutup
    // lewat Escape atau ketukan backdrop. Kembalikan ke tombol menu selama
    // tombol itu masih terlihat (mode HP).
    if (document.activeElement === document.body && openButton && openButton.offsetParent !== null) {
      openButton.focus({ preventScroll: true });
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches && dialog.open) dialog.close();
  });
}

/**
 * Prefetch halaman internal saat pengunjung menunjukkan niat (sentuh atau hover).
 * Hanya URL same-origin berakhiran .html atau "/" yang diproses.
 */
function initPrefetch() {
  const prefetched = new Set();

  function normalizePath(pathname) {
    return pathname === "/index.html" ? "/" : pathname;
  }

  function internalPage(anchor) {
    if (anchor.target && anchor.target !== "_self") return null;
    if (anchor.hasAttribute("download")) return null;
    if (anchor.getAttribute("rel")?.split(/\s+/).includes("external")) return null;

    let url;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch {
      return null;
    }

    if (url.origin !== window.location.origin) return null;
    if (!url.pathname.endsWith(".html") && url.pathname !== "/") return null;
    if (anchor.getAttribute("href")?.startsWith("#")) return null;

    const here = normalizePath(window.location.pathname);
    if (normalizePath(url.pathname) === here && url.search === window.location.search) return null;

    return url;
  }

  function prefetch(url) {
    const path = normalizePath(url.pathname);
    const href = `${path}${url.search}`;
    if (prefetched.has(href)) return;

    prefetched.add(href);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "document";
    link.href = href;
    document.head.append(link);
  }

  function handleIntent(event) {
    if (navigator.connection?.saveData) return;

    const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!anchor) return;

    const url = internalPage(anchor);
    if (url) prefetch(url);
  }

  document.addEventListener("pointerdown", handleIntent, { passive: true });
  document.addEventListener("mouseenter", handleIntent, { capture: true, passive: true });
}

/**
 * Text morph hero: kata aktif berganti tiap 2 detik dengan transisi CSS 600ms
 * (style guide.md §7). Tidak berjalan saat prefers-reduced-motion aktif atau
 * tab tidak terlihat; kata aktif di markup tetap tampil bila JS mati.
 */
function initHero() {
  const words = [...document.querySelectorAll(".hero__morph-word")];
  if (words.length < 2) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MORPH_MS = 600;
  const HOLD_MS = 2000;
  const STEP_MS = HOLD_MS + MORPH_MS;
  let index = Math.max(0, words.findIndex((word) => word.classList.contains("is-active")));
  let timer = 0;

  function tick() {
    words[index].classList.remove("is-active");
    index = (index + 1) % words.length;
    words[index].classList.add("is-active");
    timer = window.setTimeout(tick, STEP_MS);
  }

  function sync() {
    window.clearTimeout(timer);
    if (!reduceMotion.matches && !document.hidden) timer = window.setTimeout(tick, STEP_MS);
  }

  reduceMotion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
}

/**
 * Navigasi beranda: item navbar yang punya pasangan section menggulir ke
 * section itu (bukan pindah halaman), dan item aktif mengikuti posisi scroll.
 * Tanpa JS, href tetap menunjuk halaman penuh, jadi navigasi biasa tetap jalan.
 */
function initHomeNav() {
  if (document.body.dataset.page !== "home") return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sectionLinks = [...document.querySelectorAll("[data-section-link]")];
  const topLinks = [...document.querySelectorAll("[data-scroll-top]")];
  const sections = [];

  for (const link of sectionLinks) {
    const target = document.getElementById(link.dataset.sectionLink);
    if (!target) continue;
    link.setAttribute("href", `#${target.id}`);
    if (!sections.includes(target)) sections.push(target);
  }

  function plainClick(event) {
    return (
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    );
  }

  function closeSidebar(link) {
    const dialog = link.closest("#sidebar");
    if (dialog?.open) dialog.close();
  }

  function setActive(id) {
    for (const link of sectionLinks) {
      if (link.dataset.sectionLink === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    for (const link of topLinks) {
      if (id === "top") link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }

  for (const link of sectionLinks) {
    const target = document.getElementById(link.dataset.sectionLink);
    if (!target) continue;
    link.addEventListener("click", (event) => {
      if (!plainClick(event)) return;
      event.preventDefault();
      closeSidebar(link);
      scrollToTarget(target);
      history.replaceState(null, "", `#${target.id}`);

      const heading = target.querySelector("h1, h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });
  }

  for (const link of topLinks) {
    link.setAttribute("href", "#main");
    link.addEventListener("click", (event) => {
      if (!plainClick(event)) return;
      event.preventDefault();
      closeSidebar(link);
      scrollToTarget(0);
      history.replaceState(null, "", window.location.pathname);
    });
  }

  // Penanda section aktif: garis imajiner di 35% tinggi layar. Section
  // terakhir yang sudah melewati garis itu yang disorot (berlaku juga untuk
  // section pendek, yang tidak selalu menyentuh titik tengah layar).
  let lastActive = "";
  let ticking = false;

  function syncActive() {
    ticking = false;
    const line = window.scrollY + window.innerHeight * 0.35;
    const atBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current = "top";
    for (const section of sections) {
      if (section.getBoundingClientRect().top + window.scrollY <= line) current = section.id;
    }
    // Section terakhir bisa saja belum melewati garis karena halaman sudah
    // mencapai dasar; saat di dasar, section terakhir yang disorot.
    if (atBottom && sections.length) current = sections[sections.length - 1].id;
    if (current === lastActive) return;
    lastActive = current;
    setActive(current);
  }

  function requestSync() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(syncActive);
  }

  window.addEventListener("scroll", requestSync, { passive: true });
  window.addEventListener("resize", requestSync);
  // Panggilan pertama ditunda sampai setelah lukisan pertama supaya
  // pembacaan posisi section tidak memaksa reflow setelah href ditulis ulang.
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(syncActive);
  });
}

/**
 * Reveal blok saat masuk viewport, sekali saja (IntersectionObserver).
 * Kelas .is-reveal baru dipasang di sini supaya konten tetap terbaca bila
 * JS mati atau pengunjung memilih mengurangi gerak.
 */
function initReveal() {
  const items = [...document.querySelectorAll("[data-reveal]")].filter(
    (item) =>
      !item.matches(
        ".project-card, .screen-card, .about-facts__card, .about-facts__list, .skills-groups, .contact__panel, .home-contact, .home-work",
      ),
  );
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );

  // Ukur posisi setelah halaman pertama kali dilukis (dua frame) agar
  // pembacaan layout tidak memaksa reflow di tengah muatan awal. Semua
  // pembacaan dilakukan dulu, baru kelas ditulis, supaya tidak bolak-balik
  // baca-tulis DOM. Blok yang sudah terlihat saat halaman dibuka langsung
  // tampil, tanpa sempat disembunyikan lalu dimunculkan lagi.
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      const limit = window.innerHeight * 0.9;
      const belowFold = items.filter((item) => item.getBoundingClientRect().top >= limit);
      for (const item of belowFold) {
        item.classList.add("is-reveal");
        observer.observe(item);
      }
    });
  });
}

function initYear() {
  const year = String(new Date().getFullYear());
  for (const element of document.querySelectorAll("[data-year]")) {
    if (element.textContent !== year) element.textContent = year;
  }
}

// Projects, Galeri, dan Kontak disiapkan lebih dulu supaya teksnya ikut
// diterjemahkan initI18n() dan kartu/slide ikut terdaftar sebagai target reveal.
initProjects();
initProjectDetail();
initGallery();
initContact();
initI18n();
initSidebar();
initPrefetch();
initHero();
initHomeNav();
initReveal();
initEffects();
initMotion();
initYear();
