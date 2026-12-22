/**
 * Halaman Kontak (Bagian 7): tombol "Salin email" dengan umpan balik
 * "Tersalin" lewat region aria-live="polite".
 *
 * Email dibaca dari data-copy-value tombol (sama dengan tampilan dan tautan
 * mailto di contact.html). Tombol salin dan region umpan balik berawal hidden
 * di HTML lalu ditampilkan di sini, sehingga tanpa JS halaman tetap berfungsi
 * penuh lewat tautan WhatsApp, mailto, LinkedIn, dan GitHub.
 */

const FEEDBACK_MS = 2200;

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Clipboard API bisa ditolak (izin/konteks); coba cara lama di bawah.
    }
  }

  const active = document.activeElement;
  const helper = document.createElement("textarea");
  helper.value = value;
  helper.setAttribute("readonly", "");
  helper.setAttribute("aria-hidden", "true");
  helper.tabIndex = -1;
  helper.className = "sr-only";
  document.body.append(helper);

  let copied = false;
  try {
    helper.focus({ preventScroll: true });
    helper.select();
    helper.setSelectionRange(0, value.length);
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  helper.remove();
  if (active instanceof HTMLElement) active.focus({ preventScroll: true });
  return copied;
}

export function initContact() {
  if (document.body.dataset.page !== "contact") return;

  const button = document.querySelector("[data-copy-email]");
  const feedback = document.querySelector("[data-copy-feedback]");
  if (!button || !feedback) return;

  const value = button.dataset.copyValue || "";
  if (!value) return;

  button.hidden = false;
  feedback.hidden = false;

  let timer = 0;

  button.addEventListener("click", async () => {
    // Teks dibaca saat klik supaya mengikuti bahasa yang sedang aktif.
    const copiedText = document.querySelector("[data-copy-copied]")?.textContent || "Tersalin";
    const failedText =
      document.querySelector("[data-copy-failed]")?.textContent || copiedText;

    window.clearTimeout(timer);
    feedback.textContent = "";
    const ok = await copyText(value);
    feedback.classList.toggle("is-error", !ok);
    feedback.textContent = ok ? copiedText : failedText;

    timer = window.setTimeout(() => {
      feedback.textContent = "";
      feedback.classList.remove("is-error");
    }, FEEDBACK_MS);
  });

  // Saat bahasa diganti, kosongkan umpan balik supaya teks bahasa lama tidak
  // tertinggal di region status.
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || !event.target.closest("[data-lang-toggle]")) return;
    window.clearTimeout(timer);
    feedback.textContent = "";
    feedback.classList.remove("is-error");
  });
}
