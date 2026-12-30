"use strict";

// Replace this with the studio's WhatsApp number in international format, digits only.
const WHATSAPP_NUMBER = "947XXXXXXXXX";
const whatsappConfigured = /^\d{8,15}$/.test(WHATSAPP_NUMBER);

document.addEventListener("DOMContentLoaded", () => {
  const byId = (id) => document.getElementById(id);
  const notice = byId("whatsappNotice");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

  const hidePreloader = () => byId("rooPreloader")?.classList.add("is-hidden");
  window.hideRooPreloader = hidePreloader;
  try {
    if (sessionStorage.getItem("rooSeen")) hidePreloader();
    else sessionStorage.setItem("rooSeen", "1");
  } catch {
    // The preloader still disappears on the timer if storage is unavailable.
  }
  window.setTimeout(hidePreloader, 900);

  const showWhatsAppNotice = () => {
    if (notice) {
      notice.hidden = false;
      notice.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };
  [byId("navWhatsappBtn"), byId("rxWa")].forEach((link) => {
    if (!link) return;
    if (whatsappConfigured) {
      link.href = whatsappUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showWhatsAppNotice();
      });
    }
  });

  const dateInput = byId("bookingDate");
  if (dateInput) {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().slice(0, 10);
  }

  const footer = byId("footerCopy");
  if (footer) footer.textContent = footer.textContent.replace(/©\s+\d{4}/, `© ${new Date().getFullYear()}`);

  document.querySelectorAll("[data-package]").forEach((link) => {
    link.addEventListener("click", () => {
      const select = byId("bookingPackage");
      if (select) select.value = link.dataset.package || "";
    });
  });

  const form = byId("bookingForm");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!whatsappConfigured) {
      showWhatsAppNotice();
      return;
    }
    const data = new FormData(form);
    const message = [
      "ආයුබෝවන් Rū Studio, booking එකක් ගැන විමසන්න කැමතියි.",
      `නම: ${data.get("name")}`,
      `දුරකථන අංකය: ${data.get("phone")}`,
      `සේවාව: ${data.get("package")}`,
      `දිනය: ${data.get("date")}`,
      data.get("message") ? `අමතර විස්තර: ${data.get("message")}` : "",
    ].filter(Boolean).join("\n");
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "මෙනුව විවෘත කරන්න" : "මෙනුව වසන්න");
    nav?.classList.toggle("is-open", !isOpen);
  });
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "මෙනුව විවෘත කරන්න");
    });
  });

  const box = byId("lightboxModal");
  const image = byId("lightboxImg");
  const caption = byId("lightboxCaption");
  const cards = () => [...document.querySelectorAll("#portfolioGrid [data-lightbox-url]")];
  if (!box || !image || !caption) return;

  let activeIndex = 0;
  const openLightbox = (index) => {
    const items = cards();
    if (!items.length) return;
    activeIndex = (index + items.length) % items.length;
    image.src = items[activeIndex].dataset.lightboxUrl;
    caption.textContent = items[activeIndex].dataset.lightboxTitle || "";
    box.classList.remove("hidden");
    document.body.classList.add("modal-open");
    byId("lightboxClose")?.focus();
  };
  const closeLightbox = () => {
    box.classList.add("hidden");
    document.body.classList.remove("modal-open");
  };
  const step = (amount) => openLightbox(activeIndex + amount);

  cards().forEach((card, index) => card.addEventListener("click", () => openLightbox(index)));
  byId("lightboxClose")?.addEventListener("click", closeLightbox);
  byId("lightboxPrevious")?.addEventListener("click", () => step(-1));
  byId("lightboxNext")?.addEventListener("click", () => step(1));
  box.addEventListener("click", (event) => {
    if (event.target === box) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (box.classList.contains("hidden")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });
  let touchStartX = 0;
  box.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0]?.clientX || 0;
  }, { passive: true });
  box.addEventListener("touchend", (event) => {
    const delta = (event.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(delta) > 50) step(delta > 0 ? -1 : 1);
  }, { passive: true });
});
