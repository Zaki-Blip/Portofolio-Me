import { resolve } from "node:path";
import { defineConfig } from "vite";

/**
 * Vite 8 multi-page: setiap halaman HTML adalah entry point sendiri.
 * Opsi `input` di level atas dipakai untuk build dan dev.
 * `build.rollupOptions` sudah deprecated di Vite 8 (alias dari `build.rolldownOptions`).
 */
const page = (name) => resolve(import.meta.dirname, `${name}.html`);

export default defineConfig({
  appType: "mpa",
  input: {
    main: page("index"),
    about: page("about"),
    projects: page("projects"),
    project: page("project"),
    skills: page("skills"),
    gallery: page("gallery"),
    contact: page("contact"),
    notFound: page("404"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
