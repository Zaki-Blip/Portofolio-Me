import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { animate, hover, inView } from "motion";

gsap.registerPlugin(ScrollTrigger);

const CARD_SELECTOR = [
  ".project-card",
  ".screen-card",
  ".about-facts__card",
  ".about-facts__list",
  ".skills-groups",
  ".contact__panel",
  ".home-contact",
  ".home-work",
].join(", ");

const HEADING_SELECTOR = [
  "main h1:not(.hero__name):not(.error__code)",
  "main h2:not(.project-card__name):not(.contact-row__name):not(.detail-meta__label)",
].join(", ");

let lenisInstance = null;
const wordTriggers = [];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Inisialisasi Lenis smooth scrolling dan sinkronisasi dengan GSAP ScrollTrigger.
 */
export function initLenis() {
  if (prefersReducedMotion()) return null;

  lenisInstance = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    touchMultiplier: 1.2,
  });

  lenisInstance.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

export function scrollToTarget(target) {
  if (lenisInstance && !prefersReducedMotion()) {
    lenisInstance.scrollTo(target, { offset: -84 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }
}

/**
 * Memecah teks elemen menjadi kata terbungkus span untuk animasi muncul per kata.
 * Menggunakan DOM API (tanpa sink HTML mentah) agar tetap aman terhadap XSS/CSP.
 */
function splitWordsInElement(el) {
  if (el.dataset.wordsSplit === "1") return [...el.querySelectorAll(".word-inner")];

  const text = el.textContent || "";
  const trimmed = text.trim();
  if (!trimmed) return [];

  const words = trimmed.split(/\s+/);
  const fragment = document.createDocumentFragment();
  const inners = [];

  words.forEach((word, index) => {
    const wrap = document.createElement("span");
    wrap.className = "word-wrap";

    const inner = document.createElement("span");
    inner.className = "word-inner";
    inner.textContent = word;

    wrap.append(inner);
    fragment.append(wrap);
    inners.push(inner);

    if (index < words.length - 1) {
      fragment.append(document.createTextNode(" "));
    }
  });

  el.replaceChildren(fragment);
  el.dataset.wordsSplit = "1";
  return inners;
}

function getHeadingWordTargets(heading) {
  // Jika heading punya child ber-atribut data-i18n (contoh: projects__title
  // dengan aksen italic), split tiap child agar gaya font aksen tetap utuh.
  const children = [...heading.querySelectorAll(":scope > [data-i18n]")];
  if (children.length > 0) {
    return children.flatMap((child) => splitWordsInElement(child));
  }
  return splitWordsInElement(heading);
}

function clearWordSplit(heading) {
  delete heading.dataset.wordsSplit;
  for (const child of heading.querySelectorAll(":scope > [data-i18n]")) {
    delete child.dataset.wordsSplit;
  }
}

export function initWordReveal() {
  if (prefersReducedMotion()) return;

  // Bersihkan trigger lama saat bahasa diganti
  while (wordTriggers.length) {
    const st = wordTriggers.pop();
    st.kill();
  }

  const headings = [...document.querySelectorAll(HEADING_SELECTOR)];
  headings.forEach((heading) => {
    const words = getHeadingWordTargets(heading);
    if (!words.length) return;

    gsap.set(words, { yPercent: 105, opacity: 0 });

    const rect = heading.getBoundingClientRect();
    const isAboveFold = rect.top < window.innerHeight * 0.9;

    const anim = gsap.to(words, {
      yPercent: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.055,
      clearProps: "transform",
      paused: !isAboveFold,
    });

    if (isAboveFold) {
      anim.play();
    } else {
      const st = ScrollTrigger.create({
        trigger: heading,
        start: "top 88%",
        once: true,
        onEnter: () => anim.play(),
      });
      wordTriggers.push(st);
    }
  });

  ScrollTrigger.refresh();
}

export function refreshWordReveal() {
  if (prefersReducedMotion()) return;
  for (const heading of document.querySelectorAll(HEADING_SELECTOR)) {
    clearWordSplit(heading);
  }
  initWordReveal();
}

/**
 * Animasi masuk dan hover card menggunakan library `motion`.
 */
export function initMotionCards() {
  if (prefersReducedMotion()) return;

  const cards = [...document.querySelectorAll(CARD_SELECTOR)];
  if (!cards.length) return;

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const isAboveFold = rect.top < window.innerHeight * 0.92;

    if (!isAboveFold) {
      card.style.opacity = "0";
      card.style.translate = "0 20px";

      inView(
        card,
        () => {
          animate(
            card,
            { opacity: [0, 1], translate: ["0 20px", "0 0"] },
            {
              duration: 0.45,
              delay: Math.min((index % 3) * 0.06, 0.18),
              ease: [0.22, 1, 0.36, 1],
              onComplete: () => {
                card.style.removeProperty("opacity");
                card.style.removeProperty("translate");
              },
            },
          );
        },
        { amount: 0.12 },
      );
    }

    if (canHover) {
      // Angkat kartu lewat variabel CSS agar tidak menimpa transform tilt 3D
      // yang dihitung dari --tilt-rx/--tilt-ry di effects.js + base.css.
      hover(card, () => {
        animate(
          card,
          { "--tilt-lift": "-4px" },
          { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
        );

        return () => {
          animate(
            card,
            { "--tilt-lift": "0px" },
            { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
          );
        };
      });
    }
  });
}

export function initMotionEffects() {
  initLenis();
  initMotionCards();

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      initWordReveal();
    });
  });

  window.addEventListener("i18n:updated", () => {
    refreshWordReveal();
  });
}
