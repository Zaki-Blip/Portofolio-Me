/**
 * Sumber tunggal data galeri (Bagian 6).
 *
 * Lima entri di bawah adalah CONTOH yang jelas ditandai di tampilan:
 * - photo: null  -> slide menggambar placeholder gradasi token + nama slide
 *                   dan pil "Contoh foto".
 * - title/text   -> keterangan contoh lewat i18n (pages.gallery.items.<key>).
 *
 * Untuk mengganti dengan foto asli:
 * 1. Isi teks di src/i18n/id.json dan en.json pada
 *    pages.gallery.items.<key> (title, text, alt).
 * 2. Simpan foto WebP di public/images/gallery/. Foto tampil 4:5 di HP dan
 *    16:10 mulai 640px dengan object-fit: cover; siapkan foto 1600x1000 px
 *    (16:10, sRGB, ±100-180 KB) dan opsional 800x500 px untuk srcset.
 * 3. Isi objek photo:
 *    photo: {
 *      src: "/images/gallery/nama-foto-1600.webp",
 *      srcset: "/images/gallery/nama-foto-800.webp 800w, /images/gallery/nama-foto-1600.webp 1600w",
 *      sizes: "(min-width: 640px) 896px, calc(100vw - 72px)",
 *      width: 1600,
 *      height: 1000,
 *      altKey: "pages.gallery.items.kegiatanSekolah.alt",
 *    }
 * Foto berikutnya di-preload lewat new Image() sebelum berpindah slide.
 */

const TONE_CLASSES = {
  sea: "sea",
  aqua: "aqua",
  warm: "warm",
  dusk: "dusk",
  tide: "tide",
};

const SWIPE_MIN = 40;

export const GALLERY_SLIDES = [
  { id: "kegiatan-sekolah", key: "kegiatanSekolah", tone: "sea", photo: null },
  { id: "praktik-lab", key: "praktikLab", tone: "aqua", photo: null },
  { id: "acara-komunitas", key: "acaraKomunitas", tone: "warm", photo: null },
  { id: "tampilan-proyek", key: "tampilanProyek", tone: "dusk", photo: null },
  { id: "keseharian", key: "keseharian", tone: "tide", photo: null },
];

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

function createSlideMedia(slide, baseKey, index) {
  const media = make("div", "gallery-slide__media");
  const photo = slide.photo;

  if (photo && typeof photo.src === "string" && photo.src.trim() !== "") {
    const img = document.createElement("img");
    img.className = "gallery-slide__image";
    img.src = photo.src;
    if (photo.srcset) img.srcset = photo.srcset;
    img.sizes = photo.sizes || "(min-width: 640px) 896px, calc(100vw - 72px)";
    img.width = Number.isFinite(photo.width) ? photo.width : 1600;
    img.height = Number.isFinite(photo.height) ? photo.height : 1000;
    // Slide pertama aktif saat halaman dibuka; sisanya lazy dan di-preload
    // lewat new Image() sebelum berpindah.
    img.loading = index === 0 ? "eager" : "lazy";
    img.decoding = "async";
    img.draggable = false;
    img.setAttribute("data-i18n-alt", photo.altKey || `${baseKey}.alt`);
    media.append(img);
    return media;
  }

  const tone = TONE_CLASSES[slide.tone] || TONE_CLASSES.sea;
  const placeholder = make("div", `gallery-slide__placeholder gallery-slide__placeholder--${tone}`);
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute("data-i18n-label", `${baseKey}.alt`);

  const order = make("span", "gallery-slide__index");
  order.setAttribute("aria-hidden", "true");
  order.textContent = String(index + 1).padStart(2, "0");

  placeholder.append(
    order,
    i18nText("span", "gallery-slide__badge", "pages.gallery.photoNote"),
    i18nText("span", "gallery-slide__name", `${baseKey}.title`),
  );
  media.append(placeholder);
  return media;
}

function createSlide(slide, index) {
  const baseKey = `pages.gallery.items.${slide.key}`;
  const figure = make("figure", "gallery-slide");
  figure.dataset.gallerySlide = String(index);

  const caption = make("figcaption", "gallery-slide__caption");
  caption.append(
    i18nText("p", "gallery-slide__kicker", "pages.gallery.captionNote"),
    i18nText("p", "gallery-slide__title", `${baseKey}.title`),
    i18nText("p", "gallery-slide__text", `${baseKey}.text`),
  );

  figure.append(createSlideMedia(slide, baseKey, index), caption);
  return figure;
}

/**
 * Render slide dari GALLERY_SLIDES lalu biarkan initI18n() mengisi teksnya.
 * Dipanggil sebelum initI18n() dan initReveal() di main.js.
 */
export function initGallery() {
  if (document.body.dataset.page !== "gallery") return;

  const panel = document.querySelector("[data-gallery]");
  const track = panel?.querySelector("[data-gallery-track]");
  if (!panel || !track || !Array.isArray(GALLERY_SLIDES) || GALLERY_SLIDES.length === 0) return;

  const slides = [];
  const fragment = document.createDocumentFragment();
  GALLERY_SLIDES.forEach((slide, index) => {
    const node = createSlide(slide, index);
    slides.push(node);
    fragment.append(node);
  });
  track.replaceChildren(fragment);

  const fallback = panel.querySelector("[data-gallery-fallback]");
  if (fallback) fallback.hidden = true;
  const controls = panel.querySelector("[data-gallery-controls]");
  if (controls) controls.hidden = false;

  const currentEl = panel.querySelector("[data-gallery-current]");
  const totalEl = panel.querySelector("[data-gallery-total]");
  const prevButton = panel.querySelector("[data-gallery-prev]");
  const nextButton = panel.querySelector("[data-gallery-next]");
  const total = GALLERY_SLIDES.length;
  const preloaded = new Set();
  let active = 0;

  if (totalEl) totalEl.textContent = String(total);

  function preloadNext() {
    const next = GALLERY_SLIDES[(active + 1) % total];
    const photo = next?.photo;
    if (!photo || typeof photo.src !== "string" || photo.src.trim() === "") return;
    if (preloaded.has(photo.src)) return;
    preloaded.add(photo.src);

    const image = new Image();
    if (photo.sizes) image.sizes = photo.sizes;
    if (photo.srcset) image.srcset = photo.srcset;
    image.decoding = "async";
    image.src = photo.src;
  }

  function show(index) {
    const target = ((index % total) + total) % total;
    active = target;

    slides.forEach((slide, i) => {
      const isActive = i === target;
      slide.classList.toggle("is-active", isActive);
      slide.classList.toggle("gallery-slide--before", i < target);
      slide.classList.toggle("gallery-slide--after", i > target);
      if (isActive) slide.removeAttribute("aria-hidden");
      else slide.setAttribute("aria-hidden", "true");
    });

    if (currentEl) currentEl.textContent = String(target + 1);
    preloadNext();
  }

  prevButton?.addEventListener("click", () => show(active - 1));
  nextButton?.addEventListener("click", () => show(active + 1));

  // Tombol panah keyboard bekerja saat fokus ada di area galeri (track/tombol).
  panel.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(active - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(active + 1);
    }
  });

  // Swipe horizontal: touch-action: pan-y di track membiarkan scroll vertikal
  // tetap ditangani browser, sementara geser horizontal dibaca pointer events.
  let gesture = null;

  track.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    try {
      track.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture tidak wajib; gesture tetap jalan tanpa itu.
    }
  });

  track.addEventListener("pointerup", (event) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    try {
      track.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
    show(dx < 0 ? active + 1 : active - 1);
  });

  track.addEventListener("pointercancel", (event) => {
    if (gesture && event.pointerId === gesture.id) gesture = null;
  });

  show(0);
}
