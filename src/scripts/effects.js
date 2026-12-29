/**
 * Efek interaktif ringan:
 * 1. Sticky header shadow saat halaman di-scroll (.is-scrolled pada .site-header).
 * 2. Spotlight Card + 3D Tilt Card pada elemen [data-tilt-card], hanya aktif di
 *    perangkat hover + pointer halus dan mati saat prefers-reduced-motion.
 * 3. Kedalaman hero: parallax pointer + scroll ringan pada bingkai foto,
 *    blok aqua, dan objek isometrik dekoratif.
 * 4. Objek WebGL Three.js (Tahap 2) di hero beranda: modul terpisah yang
 *    diimpor dinamis setelah paint pertama, hanya di desktop pointer halus
 *    tanpa preferensi kurangi gerak. SVG isometrik tetap menjadi fallback.
 */

export function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  let ticking = false;

  function sync() {
    ticking = false;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(sync);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  sync();
}

export function initCardEffects() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reduceMotion.matches) return;

  const cards = [...document.querySelectorAll("[data-tilt-card]")];
  if (!cards.length) return;

  const MAX_TILT = 4;

  for (const card of cards) {
    let raf = 0;
    let lastEvent = null;

    function update() {
      raf = 0;
      if (!lastEvent || reduceMotion.matches || !finePointer.matches) return;

      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = lastEvent.clientX - rect.left;
      const y = lastEvent.clientY - rect.top;
      const px = Math.max(0, Math.min(1, x / rect.width));
      const py = Math.max(0, Math.min(1, y / rect.height));

      const rx = (0.5 - py) * 2 * MAX_TILT;
      const ry = (px - 0.5) * 2 * MAX_TILT;

      card.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      card.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
      card.style.setProperty("--tilt-rx", `${rx.toFixed(2)}deg`);
      card.style.setProperty("--tilt-ry", `${ry.toFixed(2)}deg`);
      card.style.setProperty("--tilt-pan-x", `${((px - 0.5) * 8).toFixed(1)}px`);
      card.style.setProperty("--tilt-pan-y", `${((py - 0.5) * 6).toFixed(1)}px`);
      card.style.setProperty("--tilt-shadow-x", `${((px - 0.5) * 6).toFixed(1)}px`);
      card.style.setProperty("--tilt-shadow-y", `${((py - 0.5) * 6).toFixed(1)}px`);
      card.classList.add("is-tilting");
    }

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      lastEvent = event;
      if (!raf) raf = window.requestAnimationFrame(update);
    });

    card.addEventListener("pointerleave", () => {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      lastEvent = null;
      card.classList.remove("is-tilting");
      for (const prop of [
        "--tilt-rx",
        "--tilt-ry",
        "--tilt-pan-x",
        "--tilt-pan-y",
        "--tilt-shadow-x",
        "--tilt-shadow-y",
      ]) {
        card.style.removeProperty(prop);
      }
    });
  }
}

export function initHeroDepth() {
  const hero = document.querySelector(".hero");
  const media = hero?.querySelector(".hero__media");
  if (!hero || !media) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reduceMotion.matches) return;

  const pointerVars = ["--hero-rx", "--hero-ry", "--hero-mx", "--hero-my"];
  let pointerRaf = 0;
  let scrollRaf = 0;
  let lastEvent = null;

  function applyPointer() {
    pointerRaf = 0;
    if (!lastEvent || !finePointer.matches || reduceMotion.matches) return;

    const rect = hero.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (lastEvent.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (lastEvent.clientY - rect.top) / rect.height));
    const nx = px * 2 - 1;
    const ny = py * 2 - 1;

    media.style.setProperty("--hero-rx", `${(-ny * 2.6).toFixed(2)}deg`);
    media.style.setProperty("--hero-ry", `${(nx * 3.4).toFixed(2)}deg`);
    media.style.setProperty("--hero-mx", `${(nx * 8).toFixed(2)}px`);
    media.style.setProperty("--hero-my", `${(ny * 6).toFixed(2)}px`);
    media.classList.add("is-depth-active");
  }

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    lastEvent = event;
    if (!pointerRaf) pointerRaf = window.requestAnimationFrame(applyPointer);
  }

  function resetPointer() {
    if (pointerRaf) {
      window.cancelAnimationFrame(pointerRaf);
      pointerRaf = 0;
    }
    lastEvent = null;
    media.classList.remove("is-depth-active");
    for (const prop of pointerVars) media.style.removeProperty(prop);
  }

  function applyScroll() {
    scrollRaf = 0;
    if (!finePointer.matches || reduceMotion.matches) return;

    const rect = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
    media.style.setProperty("--hero-scroll", `${(progress * 14).toFixed(2)}px`);
  }

  function onScroll() {
    if (!scrollRaf) scrollRaf = window.requestAnimationFrame(applyScroll);
  }

  function onPreferenceChange() {
    if (!finePointer.matches || reduceMotion.matches) {
      resetPointer();
      if (scrollRaf) {
        window.cancelAnimationFrame(scrollRaf);
        scrollRaf = 0;
      }
      media.style.removeProperty("--hero-scroll");
      return;
    }
    applyScroll();
  }

  hero.addEventListener("pointermove", onPointerMove);
  hero.addEventListener("pointerleave", resetPointer);
  window.addEventListener("scroll", onScroll, { passive: true });
  finePointer.addEventListener("change", onPreferenceChange);
  reduceMotion.addEventListener("change", onPreferenceChange);
  applyScroll();
}

let webgl2Support = null;

function supportsWebGL2() {
  if (webgl2Support !== null) return webgl2Support;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2");
    webgl2Support = Boolean(gl);
    if (gl) {
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
    }
  } catch {
    webgl2Support = false;
  }
  return webgl2Support;
}

export function initHero3D() {
  const hero = document.querySelector(".hero");
  const media = hero?.querySelector(".hero__media");
  const mount = media?.querySelector("[data-hero-3d]");
  if (!hero || !media || !mount) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(min-width: 1024px)");
  let instance = null;
  let loading = false;
  let failed = false;
  let scheduled = false;
  let idleId = 0;
  let timerId = 0;

  function eligible() {
    return (
      finePointer.matches &&
      desktop.matches &&
      !reduceMotion.matches &&
      navigator.connection?.saveData !== true
    );
  }

  function cancelSchedule() {
    if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    if (timerId) window.clearTimeout(timerId);
    idleId = 0;
    timerId = 0;
    scheduled = false;
  }

  function disposeActive() {
    if (!instance) return;
    const active = instance;
    instance = null;
    active.dispose();
  }

  async function load() {
    idleId = 0;
    timerId = 0;
    scheduled = false;
    if (loading || instance || failed || !eligible()) return;
    if (!supportsWebGL2()) {
      failed = true;
      return;
    }
    loading = true;
    try {
      const { mountHero3D } = await import("./hero-3d.js");
      if (!eligible()) return;
      const mounted = mountHero3D({
        hero,
        media,
        mount,
        onFallback() {
          instance = null;
          failed = true;
        },
      });
      if (mounted) {
        instance = mounted;
      } else {
        failed = true;
      }
    } catch {
      failed = true;
    } finally {
      loading = false;
    }
  }

  function schedule() {
    if (scheduled || loading || instance || failed || !eligible()) return;
    scheduled = true;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(
        () => {
          idleId = 0;
          load();
        },
        { timeout: 1800 },
      );
    } else {
      timerId = window.setTimeout(() => {
        timerId = 0;
        load();
      }, 500);
    }
  }

  function sync() {
    if (!eligible()) {
      cancelSchedule();
      disposeActive();
      return;
    }
    schedule();
  }

  finePointer.addEventListener("change", sync);
  reduceMotion.addEventListener("change", sync);
  desktop.addEventListener("change", sync);
  schedule();
}

export function initEffects() {
  initStickyHeader();
  initCardEffects();
  initHeroDepth();
  initHero3D();
}
