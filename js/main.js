/**
 * TarjePAFI Landing Page - behavior.
 * Vanilla JavaScript, no dependencies.
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const DEFAULT_LANG = "en";
  const HTML_LANG = { en: "en", es: "es-419" };
  const STORAGE_KEY = "tarjepafi-lang";
  let currentLang = DEFAULT_LANG;

  const t = (key) =>
    (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
    TRANSLATIONS[DEFAULT_LANG][key] ||
    key;

  /* ---------- Storage helpers (may be blocked in private mode) ---------- */
  function readStoredLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  /* =========================================================
     i18n (TS-CON03)
     ========================================================= */
  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = DEFAULT_LANG;
    currentLang = lang;

    document.documentElement.lang = HTML_LANG[lang];
    document.title = t("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.dataset.i18nAlt));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", t(el.dataset.i18nTitle));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    // Keep dynamic labels in sync
    updateMenuLabel();
  }

  function initLanguage() {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const initial = fromUrl || readStoredLang() || DEFAULT_LANG;
    applyLanguage(initial);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
        storeLang(btn.dataset.lang);
      });
    });
  }

  /* =========================================================
     Header: scrolled state + mobile menu (US05)
     ========================================================= */
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("main-nav");
  const menuToggle = document.querySelector(".menu-toggle");

  function updateMenuLabel() {
    if (!menuToggle) return;
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", t(open ? "a11y.closeMenu" : "a11y.openMenu"));
  }

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    updateMenuLabel();
  }

  function initHeader() {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close menu after choosing a link
    nav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Reset when resizing back to desktop
    window.matchMedia("(min-width: 901px)").addEventListener("change", (mq) => {
      if (mq.matches) setMenu(false);
    });
  }

  /* =========================================================
     Active nav link while scrolling
     ========================================================= */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* =========================================================
     FAQ accordion (US09)
     ========================================================= */
  function initFaq() {
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const answer = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(!expanded));
        answer.hidden = expanded;
        btn.closest(".faq-item").classList.toggle("is-open", !expanded);
      });
    });
  }

  /* =========================================================
     Modals: privacy
     ========================================================= */
  let lastFocused = null;

  function openModal(dialog) {
    if (!dialog) return;
    lastFocused = document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("modal-open");
  }

  function closeModal(dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function initModals() {
    const privacyModal = document.getElementById("privacy-modal");

    document.querySelectorAll("[data-open-privacy]").forEach((el) => {
      el.addEventListener("click", () => openModal(privacyModal));
    });

    document.querySelectorAll(".modal").forEach((dialog) => {
      dialog.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => closeModal(dialog));
      });
      // Click on the backdrop closes the dialog
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) closeModal(dialog);
      });
      dialog.addEventListener("close", () => {
        document.body.classList.remove("modal-open");
        if (lastFocused) lastFocused.focus();
      });
    });
  }

  /* =========================================================
     Reveal on scroll
     ========================================================= */
  function initReveal() {
    const items = document.querySelectorAll(
      ".section-header, .feature-card, .step, .segment-card, .faq-item, .split-text, .media-photo, .team-card, .video-frame"
    );
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => {
      if (el.closest(".hero")) return; // above the fold: show immediately
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ---------- Init ---------- */
  document.getElementById("year").textContent = String(new Date().getFullYear());
  initLanguage();
  initHeader();
  initScrollSpy();
  initFaq();
  initModals();
  initReveal();
})();
