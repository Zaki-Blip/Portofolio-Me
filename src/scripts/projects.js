/**
 * Sumber tunggal data proyek (Bagian 4).
 *
 * Tiga entri di bawah adalah CONTOH yang jelas ditandai di tampilan:
 * - screenshot: null  -> kartu menggambar placeholder gradasi + nama proyek.
 * - demoUrl/codeUrl: null -> tombol Demo/Kode tidak dirender sama sekali.
 *
 * Untuk mengganti dengan proyek asli:
 * 1. Isi teks di src/i18n/id.json dan en.json pada
 *    pages.projects.items.<key> (name, purpose, description, previewAlt).
 * 2. Simpan screenshot WebP rasio 16:10 (1600x1000 px, sRGB, ±100-180 KB)
 *    di public/images/projects/, lalu isi:
 *    screenshot: {
 *      src: "/images/projects/nama-proyek-1600.webp",
 *      srcset: "/images/projects/nama-proyek-800.webp 800w, /images/projects/nama-proyek-1600.webp 1600w",
 *      sizes: "(min-width: 1024px) 540px, calc(100vw - 72px)",
 *      width: 1600,
 *      height: 1000,
 *      altKey: "pages.projects.items.aplikasiKasir.previewAlt",
 *    }
 * 3. Isi demoUrl dan/atau codeUrl dengan URL http(s) asli. Hanya tautan yang
 *    valid yang dirender sebagai tombol.
 */

const SVG_NS = "http://www.w3.org/2000/svg";

export const PROJECTS = [
  {
    id: "aplikasi-peminjaman",
    key: "aplikasiPeminjaman",
    tone: "sea",
    featured: true,
    screenshot: null,
    demoUrl: null,
    codeUrl: null,
    tech: ["laravel", "filament", "mysql"],
  },
  {
    id: "karya-kelas",
    key: "karyaKelas",
    tone: "aqua",
    featured: false,
    screenshot: null,
    demoUrl: null,
    codeUrl: null,
    tech: ["nextjs", "typescript", "prisma"],
  },
  {
    id: "web-smk",
    key: "webSmk",
    tone: "warm",
    featured: false,
    screenshot: null,
    demoUrl: null,
    codeUrl: null,
    tech: ["laravel", "bootstrap", "mysql"],
  },
  {
    id: "web-tk",
    key: "webTk",
    tone: "sea",
    featured: false,
    screenshot: null,
    demoUrl: null,
    codeUrl: null,
    tech: ["laravel", "bootstrap", "mysql"],
  },
];

const TECH_LABEL_KEYS = {
  php: "pages.projects.tech.php",
  laravel: "pages.projects.tech.laravel",
  filament: "pages.projects.tech.filament",
  mysql: "pages.projects.tech.mysql",
  nextjs: "pages.projects.tech.nextjs",
  typescript: "pages.projects.tech.typescript",
  prisma: "pages.projects.tech.prisma",
  javascript: "pages.projects.tech.javascript",
  html: "pages.projects.tech.html",
  css: "pages.projects.tech.css",
  bootstrap: "pages.projects.tech.bootstrap",
  dart: "pages.projects.tech.dart",
  flutter: "pages.projects.tech.flutter",
  java: "pages.projects.tech.java",
};

const TONE_CLASSES = {
  sea: "project-card__shot--sea",
  aqua: "project-card__shot--aqua",
  warm: "project-card__shot--warm",
};

function make(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function i18nText(tag, className, key) {
  const node = make(tag, className);
  node.setAttribute("data-i18n", key);
  return node;
}

function safeExternalUrl(value) {
  if (typeof value !== "string" || value.trim() === "") return null;

  let url;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  return url.href;
}

function createTechChip(tech) {
  const key = TECH_LABEL_KEYS[tech];
  if (!key) return null;

  const item = make("li", "skill-chip");
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "skill-chip__icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", `#icon-${tech}`);
  svg.append(use);

  item.append(svg, i18nText("span", "skill-chip__name", key));
  return item;
}

function createMedia(project, baseKey, index) {
  const media = make("div", "project-card__media");
  const shot = project.screenshot;

  if (shot && typeof shot.src === "string" && shot.src.trim() !== "") {
    const img = document.createElement("img");
    img.className = "project-card__image";
    img.src = shot.src;
    if (shot.srcset) img.srcset = shot.srcset;
    img.sizes = shot.sizes || "(min-width: 1024px) 540px, calc(100vw - 72px)";
    img.width = Number.isFinite(shot.width) ? shot.width : 1600;
    img.height = Number.isFinite(shot.height) ? shot.height : 1000;
    img.loading = "lazy";
    img.decoding = "async";
    img.setAttribute("data-i18n-alt", shot.altKey || `${baseKey}.previewAlt`);
    media.append(img);
  } else {
    const toneClass = TONE_CLASSES[project.tone] || TONE_CLASSES.sea;
    const placeholder = make("div", `project-card__shot ${toneClass}`);
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("data-i18n-label", `${baseKey}.previewAlt`);

    const order = make("span", "project-card__shot-index");
    order.setAttribute("aria-hidden", "true");
    order.textContent = String(index + 1).padStart(2, "0");

    placeholder.append(
      order,
      i18nText("span", "project-card__shot-note", "pages.projects.placeholderNote"),
      i18nText("span", "project-card__shot-name", `${baseKey}.name`),
    );
    media.append(placeholder);
  }

  media.append(i18nText("span", "project-card__badge", "pages.projects.exampleBadge"));
  return media;
}

function createAction(url, labelKey, variant, projectNameKey) {
  const safeUrl = safeExternalUrl(url);
  if (!safeUrl) return null;

  const link = make("a", `btn btn--${variant} btn--sm`);
  link.href = safeUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.append(
    i18nText("span", null, labelKey),
    document.createTextNode(" "),
    i18nText("span", "sr-only", projectNameKey),
  );
  return link;
}

function createProjectCard(project, index) {
  const baseKey = `pages.projects.items.${project.key}`;
  const article = make("article", `project-card${project.featured ? " project-card--featured" : ""}`);
  article.setAttribute("data-reveal", "");
  article.setAttribute("data-tilt-card", "");

  const titleId = `project-${project.id}-title`;
  article.setAttribute("aria-labelledby", titleId);
  article.append(createMedia(project, baseKey, index));

  const body = make("div", "project-card__body");

  if (project.featured) {
    body.append(i18nText("p", "project-card__flag", "pages.projects.featuredBadge"));
  }

  const title = i18nText("h2", "project-card__name", `${baseKey}.name`);
  title.id = titleId;
  body.append(
    title,
    i18nText("p", "project-card__purpose", `${baseKey}.purpose`),
    i18nText("p", "project-card__desc", `${baseKey}.description`),
  );

  const techs = make("ul", "project-card__techs");
  techs.setAttribute("role", "list");
  techs.setAttribute("data-i18n-label", "pages.projects.techLabel");
  for (const tech of project.tech || []) {
    const chip = createTechChip(tech);
    if (chip) techs.append(chip);
  }
  if (techs.children.length) body.append(techs);

  const demo = createAction(project.demoUrl, "pages.projects.demo", "primary", `${baseKey}.name`);
  const code = createAction(project.codeUrl, "pages.projects.code", "secondary", `${baseKey}.name`);
  if (demo || code) {
    const actions = make("div", "project-card__actions");
    if (demo) actions.append(demo);
    if (code) actions.append(code);
    body.append(actions);
  }

  article.append(body);
  return article;
}

/**
 * Render kartu dari PROJECTS lalu biarkan initI18n() mengisi teksnya.
 * Dipanggil sebelum initI18n() dan initReveal() di main.js.
 */
export function initProjects() {
  if (document.body.dataset.page !== "projects") return;

  const grid = document.getElementById("projects-grid");
  if (!grid || !Array.isArray(PROJECTS) || PROJECTS.length === 0) return;

  const fragment = document.createDocumentFragment();
  PROJECTS.forEach((project, index) => fragment.append(createProjectCard(project, index)));
  grid.replaceChildren(fragment);

  const fallback = document.querySelector("[data-projects-fallback]");
  if (fallback) fallback.hidden = true;
}
