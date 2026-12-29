/**
 * Sumber tunggal data proyek dan renderer halaman Projects.
 * Setiap proyek punya daftar `screens` lengkap untuk halaman detail (/project.html?id=...).
 */

const SVG_NS = "http://www.w3.org/2000/svg";

export const PROJECTS = [
  {
    id: "karya-kelas",
    key: "karyaKelas",
    tone: "aqua",
    featured: true,
    screenshot: {
      src: "/images/projects/karya-kelas/01-beranda.webp",
      width: 1440,
      height: 900,
      altKey: "pages.projects.items.karyaKelas.previewAlt",
    },
    featureKeys: [
      "pages.projects.items.karyaKelas.features.0",
      "pages.projects.items.karyaKelas.features.1",
      "pages.projects.items.karyaKelas.features.2",
      "pages.projects.items.karyaKelas.features.3",
      "pages.projects.items.karyaKelas.features.4",
    ],
    screens: [
      {
        src: "/images/projects/karya-kelas/01-beranda.webp",
        titleKey: "pages.projects.items.karyaKelas.screens.0.title",
        descKey: "pages.projects.items.karyaKelas.screens.0.desc",
      },
      {
        src: "/images/projects/karya-kelas/02-memory.webp",
        titleKey: "pages.projects.items.karyaKelas.screens.1.title",
        descKey: "pages.projects.items.karyaKelas.screens.1.desc",
      },
      {
        src: "/images/projects/karya-kelas/03-profil.webp",
        titleKey: "pages.projects.items.karyaKelas.screens.2.title",
        descKey: "pages.projects.items.karyaKelas.screens.2.desc",
      },
      {
        src: "/images/projects/karya-kelas/04-tentang.webp",
        titleKey: "pages.projects.items.karyaKelas.screens.3.title",
        descKey: "pages.projects.items.karyaKelas.screens.3.desc",
      },
      {
        src: "/images/projects/karya-kelas/05-alur-peran.webp",
        titleKey: "pages.projects.items.karyaKelas.screens.4.title",
        descKey: "pages.projects.items.karyaKelas.screens.4.desc",
      },
    ],
    demoUrl: null,
    codeUrl: "https://github.com/Zaki-Blip/KaryaKelas",
    tech: ["nextjs", "react", "typescript", "prisma", "mysql", "vercel"],
  },
  {
    id: "lembaga-sertifikasi",
    key: "lembagaSertifikasi",
    tone: "sea",
    featured: false,
    screenshot: {
      src: "/images/projects/lembaga-sertifikasi/beranda.webp",
      width: 1440,
      height: 900,
      altKey: "pages.projects.items.lembagaSertifikasi.previewAlt",
    },
    featureKeys: [
      "pages.projects.items.lembagaSertifikasi.features.0",
      "pages.projects.items.lembagaSertifikasi.features.1",
      "pages.projects.items.lembagaSertifikasi.features.2",
      "pages.projects.items.lembagaSertifikasi.features.3",
      "pages.projects.items.lembagaSertifikasi.features.4",
    ],
    screens: [
      {
        src: "/images/projects/lembaga-sertifikasi/beranda.webp",
        titleKey: "pages.projects.items.lembagaSertifikasi.screens.0.title",
        descKey: "pages.projects.items.lembagaSertifikasi.screens.0.desc",
      },
      {
        src: "/images/projects/lembaga-sertifikasi/masuk.webp",
        titleKey: "pages.projects.items.lembagaSertifikasi.screens.1.title",
        descKey: "pages.projects.items.lembagaSertifikasi.screens.1.desc",
      },
      {
        src: "/images/projects/lembaga-sertifikasi/dashboard-admin.webp",
        titleKey: "pages.projects.items.lembagaSertifikasi.screens.2.title",
        descKey: "pages.projects.items.lembagaSertifikasi.screens.2.desc",
      },
      {
        src: "/images/projects/lembaga-sertifikasi/dashboard-peserta.webp",
        titleKey: "pages.projects.items.lembagaSertifikasi.screens.3.title",
        descKey: "pages.projects.items.lembagaSertifikasi.screens.3.desc",
      },
      {
        src: "/images/projects/lembaga-sertifikasi/kelola-peserta.webp",
        titleKey: "pages.projects.items.lembagaSertifikasi.screens.4.title",
        descKey: "pages.projects.items.lembagaSertifikasi.screens.4.desc",
      },
      {
        src: "/images/projects/lembaga-sertifikasi/kelola-skema.webp",
        titleKey: "pages.projects.items.lembagaSertifikasi.screens.5.title",
        descKey: "pages.projects.items.lembagaSertifikasi.screens.5.desc",
      },
    ],
    demoUrl: null,
    codeUrl: "https://github.com/Zaki-Blip/Lembaga_Sertifikasi",
    tech: ["laravel", "react", "reactrouter", "tailwind", "vite"],
  },
  {
    id: "aplikasi-peminjaman",
    key: "aplikasiPeminjaman",
    tone: "warm",
    featured: false,
    screenshot: {
      src: "/images/projects/peminjaman-alat/01-dashboard-admin.webp",
      width: 1440,
      height: 900,
      altKey: "pages.projects.items.aplikasiPeminjaman.previewAlt",
    },
    featureKeys: [
      "pages.projects.items.aplikasiPeminjaman.features.0",
      "pages.projects.items.aplikasiPeminjaman.features.1",
      "pages.projects.items.aplikasiPeminjaman.features.2",
      "pages.projects.items.aplikasiPeminjaman.features.3",
      "pages.projects.items.aplikasiPeminjaman.features.4",
    ],
    screens: [
      {
        src: "/images/projects/peminjaman-alat/01-dashboard-admin.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.0.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.0.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/02-daftar-aset.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.1.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.1.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/03-detail-peminjaman.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.2.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.2.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/04-grafik-analitik.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.3.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.3.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/05-dashboard-peminjam.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.4.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.4.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/06-masuk.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.5.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.5.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/07-peran-akses.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.6.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.6.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/08-pengembalian-denda.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.7.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.7.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/09-form-peminjaman.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.8.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.8.desc",
      },
      {
        src: "/images/projects/peminjaman-alat/10-kelola-pengguna.webp",
        titleKey: "pages.projects.items.aplikasiPeminjaman.screens.9.title",
        descKey: "pages.projects.items.aplikasiPeminjaman.screens.9.desc",
      },
    ],
    demoUrl: null,
    codeUrl: "https://github.com/Zaki-Blip/Aplikasi_Peminjaman_Alat",
    tech: ["laravel", "filament", "mysql"],
  },
  {
    id: "web-smk",
    key: "webSmk",
    tone: "sea",
    featured: false,
    screenshot: {
      src: "/images/projects/web-smk/01-beranda.webp",
      width: 1440,
      height: 900,
      altKey: "pages.projects.items.webSmk.previewAlt",
    },
    featureKeys: [
      "pages.projects.items.webSmk.features.0",
      "pages.projects.items.webSmk.features.1",
      "pages.projects.items.webSmk.features.2",
      "pages.projects.items.webSmk.features.3",
      "pages.projects.items.webSmk.features.4",
    ],
    screens: [
      {
        src: "/images/projects/web-smk/01-beranda.webp",
        titleKey: "pages.projects.items.webSmk.screens.0.title",
        descKey: "pages.projects.items.webSmk.screens.0.desc",
      },
      {
        src: "/images/projects/web-smk/02-spmb.webp",
        titleKey: "pages.projects.items.webSmk.screens.1.title",
        descKey: "pages.projects.items.webSmk.screens.1.desc",
      },
      {
        src: "/images/projects/web-smk/03-berita.webp",
        titleKey: "pages.projects.items.webSmk.screens.2.title",
        descKey: "pages.projects.items.webSmk.screens.2.desc",
      },
      {
        src: "/images/projects/web-smk/04-kompetensi.webp",
        titleKey: "pages.projects.items.webSmk.screens.3.title",
        descKey: "pages.projects.items.webSmk.screens.3.desc",
      },
      {
        src: "/images/projects/web-smk/05-profil.webp",
        titleKey: "pages.projects.items.webSmk.screens.4.title",
        descKey: "pages.projects.items.webSmk.screens.4.desc",
      },
      {
        src: "/images/projects/web-smk/06-dasbor-admin.webp",
        titleKey: "pages.projects.items.webSmk.screens.5.title",
        descKey: "pages.projects.items.webSmk.screens.5.desc",
      },
      {
        src: "/images/projects/web-smk/07-masuk-admin.webp",
        titleKey: "pages.projects.items.webSmk.screens.6.title",
        descKey: "pages.projects.items.webSmk.screens.6.desc",
      },
      {
        src: "/images/projects/web-smk/08-kelola-berita.webp",
        titleKey: "pages.projects.items.webSmk.screens.7.title",
        descKey: "pages.projects.items.webSmk.screens.7.desc",
      },
    ],
    demoUrl: null,
    codeUrl: "https://github.com/Zaki-Blip/Web_SMK",
    tech: ["laravel", "bootstrap", "mysql"],
  },
  {
    id: "web-tk",
    key: "webTk",
    tone: "warm",
    featured: false,
    screenshot: {
      src: "/images/projects/web-tk/01-beranda.webp",
      width: 1440,
      height: 900,
      altKey: "pages.projects.items.webTk.previewAlt",
    },
    featureKeys: [
      "pages.projects.items.webTk.features.0",
      "pages.projects.items.webTk.features.1",
      "pages.projects.items.webTk.features.2",
      "pages.projects.items.webTk.features.3",
      "pages.projects.items.webTk.features.4",
    ],
    screens: [
      {
        src: "/images/projects/web-tk/01-beranda.webp",
        titleKey: "pages.projects.items.webTk.screens.0.title",
        descKey: "pages.projects.items.webTk.screens.0.desc",
      },
      {
        src: "/images/projects/web-tk/02-profil.webp",
        titleKey: "pages.projects.items.webTk.screens.1.title",
        descKey: "pages.projects.items.webTk.screens.1.desc",
      },
      {
        src: "/images/projects/web-tk/03-program.webp",
        titleKey: "pages.projects.items.webTk.screens.2.title",
        descKey: "pages.projects.items.webTk.screens.2.desc",
      },
      {
        src: "/images/projects/web-tk/04-ppdb.webp",
        titleKey: "pages.projects.items.webTk.screens.3.title",
        descKey: "pages.projects.items.webTk.screens.3.desc",
      },
      {
        src: "/images/projects/web-tk/05-berita.webp",
        titleKey: "pages.projects.items.webTk.screens.4.title",
        descKey: "pages.projects.items.webTk.screens.4.desc",
      },
      {
        src: "/images/projects/web-tk/06-galeri.webp",
        titleKey: "pages.projects.items.webTk.screens.5.title",
        descKey: "pages.projects.items.webTk.screens.5.desc",
      },
      {
        src: "/images/projects/web-tk/07-masuk-admin.webp",
        titleKey: "pages.projects.items.webTk.screens.6.title",
        descKey: "pages.projects.items.webTk.screens.6.desc",
      },
    ],
    demoUrl: null,
    codeUrl: "https://github.com/Zaki-Blip/Web_TK",
    tech: ["laravel", "bootstrap", "mysql"],
  },
];

export const TECH_LABEL_KEYS = {
  php: "pages.projects.tech.php",
  laravel: "pages.projects.tech.laravel",
  filament: "pages.projects.tech.filament",
  mysql: "pages.projects.tech.mysql",
  sql: "pages.projects.tech.sql",
  react: "pages.projects.tech.react",
  reactrouter: "pages.projects.tech.reactrouter",
  nextjs: "pages.projects.tech.nextjs",
  typescript: "pages.projects.tech.typescript",
  tailwind: "pages.projects.tech.tailwind",
  vite: "pages.projects.tech.vite",
  vercel: "pages.projects.tech.vercel",
  prisma: "pages.projects.tech.prisma",
  javascript: "pages.projects.tech.javascript",
  html: "pages.projects.tech.html",
  css: "pages.projects.tech.css",
  bootstrap: "pages.projects.tech.bootstrap",
};

const TONE_CLASSES = {
  sea: "project-card__shot--sea",
  aqua: "project-card__shot--aqua",
  warm: "project-card__shot--warm",
};

export function make(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

export function i18nText(tag, className, key) {
  const node = make(tag, className);
  node.setAttribute("data-i18n", key);
  return node;
}

export function safeExternalUrl(value) {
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

export function createTechChip(tech) {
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
    img.loading = index === 0 ? "eager" : "lazy";
    if (index === 0) img.setAttribute("fetchpriority", "high");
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

  // Penjelasan interaktif saat gambar disentuh (tap/klik) atau diarahkan kursor (hover)
  const overlay = make("div", "project-card__overlay");
  overlay.append(
    i18nText("p", "project-card__overlay-title", `${baseKey}.touchTitle`),
    i18nText("p", "project-card__overlay-text", `${baseKey}.touchDesc`),
  );

  const toggle = make("button", "project-card__touch-btn");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("data-i18n-label", "pages.projects.touchToggleLabel");
  toggle.append(i18nText("span", "project-card__touch-hint", "pages.projects.touchHint"));

  toggle.addEventListener("click", () => {
    const open = media.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  media.append(overlay, toggle);
  return media;
}

export function createAction(url, labelKey, variant, projectNameKey) {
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

  const actions = make("div", "project-card__actions");
  const detailLink = make("a", "btn btn--primary btn--sm");
  detailLink.href = `/project.html?id=${encodeURIComponent(project.id)}`;
  detailLink.append(
    i18nText("span", null, "pages.projects.detailCta"),
    document.createTextNode(" "),
    i18nText("span", "sr-only", `${baseKey}.name`),
  );
  actions.append(detailLink);

  const demo = createAction(project.demoUrl, "pages.projects.demo", "secondary", `${baseKey}.name`);
  const code = createAction(project.codeUrl, "pages.projects.code", "secondary", `${baseKey}.name`);
  if (demo) actions.append(demo);
  if (code) actions.append(code);
  body.append(actions);

  article.append(body);
  return article;
}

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
