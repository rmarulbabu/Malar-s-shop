/* =============================================================
   PREMIUM LOCAL SHOP SHOWCASE — INTERACTIONS
   Vanilla JS, no dependencies.
   ============================================================= */
(function () {
  "use strict";

  /* ---- Contact settings (read from <body data-*>) ---------- */
  var body = document.body;
  var PHONE = body.getAttribute("data-phone") || "";
  var WHATSAPP = body.getAttribute("data-whatsapp") || "";
  var MAPS = body.getAttribute("data-maps") || "";

  function wire(selector, hrefBuilder) {
    document.querySelectorAll(selector).forEach(function (el) {
      var href = hrefBuilder();
      if (href) el.setAttribute("href", href);
      // For anchor tags that would otherwise jump, let the href do the work.
    });
  }

  wire(".js-call", function () { return PHONE ? "tel:" + PHONE.replace(/\s+/g, "") : null; });
  wire(".js-whatsapp", function () {
    if (!WHATSAPP) return null;
    var msg = encodeURIComponent("வணக்கம்! உங்கள் கடையை பற்றி அறிய விரும்புகிறேன்.");
    return "https://wa.me/" + WHATSAPP.replace(/\D/g, "") + "?text=" + msg;
  });
  wire(".js-maps", function () { return MAPS || null; });

  // Open WhatsApp / Maps in a new tab safely.
  document.querySelectorAll(".js-whatsapp, .js-maps").forEach(function (el) {
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  /* ---- Sticky nav: add blur/background on scroll ----------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 20) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ----------------------------------------- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  var scrim = document.getElementById("navScrim");

  function openMenu() {
    links.classList.add("is-open");
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add("is-open"); });
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "பட்டியலை மூடு");
    body.style.overflow = "hidden";
  }
  function closeMenu() {
    links.classList.remove("is-open");
    scrim.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "பட்டியலை திற");
    body.style.overflow = "";
    window.setTimeout(function () { if (!links.classList.contains("is-open")) scrim.hidden = true; }, 300);
  }
  toggle.addEventListener("click", function () {
    if (toggle.getAttribute("aria-expanded") === "true") closeMenu();
    else openMenu();
  });
  scrim.addEventListener("click", closeMenu);
  // Close after clicking a link (mobile)
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 720px)").matches) closeMenu();
    });
  });

  /* ---- Scrollspy: highlight active nav link ---------------- */
  var sections = ["hero", "about", "products", "gallery", "location"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navMap = {};
  links.querySelectorAll('a[href^="#"]').forEach(function (a) {
    navMap[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = navMap[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          Object.keys(navMap).forEach(function (k) { navMap[k].classList.remove("is-active"); });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- Scroll reveal animations ---------------------------- */
  var revealEls = document.querySelectorAll(".reveal, .reveal-img");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Lightbox gallery ------------------------------------ */
  var items = Array.prototype.slice.call(document.querySelectorAll(".masonry__item"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var lbClose = document.getElementById("lightboxClose");
  var lbPrev = document.getElementById("lightboxPrev");
  var lbNext = document.getElementById("lightboxNext");
  var current = 0;
  var lastFocused = null;

  function showImage(i) {
    current = (i + items.length) % items.length;
    var btn = items[current];
    var src = btn.getAttribute("data-full");
    var img = btn.querySelector("img");
    lbImg.setAttribute("src", src);
    lbImg.setAttribute("alt", img ? img.getAttribute("alt") : "");
  }
  function openLightbox(i) {
    lastFocused = document.activeElement;
    showImage(i);
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    requestAnimationFrame(function () { lightbox.classList.add("is-open"); });
    body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
    window.setTimeout(function () { lightbox.hidden = true; lbImg.setAttribute("src", ""); }, 300);
    if (lastFocused) lastFocused.focus();
  }
  items.forEach(function (btn, i) {
    btn.addEventListener("click", function () { openLightbox(i); });
  });
  lbClose.addEventListener("click", closeLightbox);
  lbNext.addEventListener("click", function () { showImage(current + 1); });
  lbPrev.addEventListener("click", function () { showImage(current - 1); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") showImage(current + 1);
    else if (e.key === "ArrowLeft") showImage(current - 1);
  });

  /* ---- Footer year ----------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
