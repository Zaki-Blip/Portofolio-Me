/**
 * Efek interaktif ringan:
 * 1. Sticky header shadow saat halaman di-scroll (.is-scrolled pada .site-header).
 * 2. Spotlight Card + 3D Tilt Card pada elemen [data-tilt-card], hanya aktif di
 *    perangkat hover + pointer halus dan mati saat prefers-reduced-motion.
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
      card.style.removeProperty("--tilt-rx");
      card.style.removeProperty("--tilt-ry");
    });
  }
}

export function initEffects() {
  initStickyHeader();
  initCardEffects();
}
