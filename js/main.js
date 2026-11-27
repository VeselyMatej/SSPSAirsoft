/* Airsoftový klub SSPŠ – header, mobile menu, scroll reveal */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector(".site-header");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");

  if (toggle && menu) {
    var focusable = function () {
      return Array.prototype.slice.call(
        document.querySelectorAll(".brand, .menu-toggle, #mobile-menu a")
      );
    };

    var openMenu = function () {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Zavřít menu");
      document.body.classList.add("is-locked");
      header.classList.add("site-header--menu-open");
      var first = menu.querySelector("a");
      if (first) first.focus();
    };

    var closeMenu = function (returnFocus) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Otevřít menu");
      document.body.classList.remove("is-locked");
      header.classList.remove("site-header--menu-open");
      if (returnFocus) toggle.focus();
    };

    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
      else openMenu();
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (menu.hidden) return;
      if (e.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (e.key === "Tab") {
        var items = focusable();
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
      if (mq.matches && !menu.hidden) closeMenu(false);
    });
  }

  /* ---------- Gallery lightbox ----------
     Each .gallery__link points to the full-size JPG, so without JS (or without
     <dialog> support) the link simply opens the photo. */
  var lightbox = document.getElementById("lightbox");
  var galleryLinks = Array.prototype.slice.call(document.querySelectorAll(".gallery__link"));

  if (lightbox && galleryLinks.length && typeof lightbox.showModal === "function") {
    var lbSource = lightbox.querySelector("source");
    var lbImg = lightbox.querySelector(".lightbox__img");
    var lbText = lightbox.querySelector(".lightbox__text");
    var lbCount = lightbox.querySelector(".lightbox__count");
    var lbIndex = 0;
    var lbOpener = null;

    var showPhoto = function (i) {
      lbIndex = (i + galleryLinks.length) % galleryLinks.length;
      var link = galleryLinks[lbIndex];
      var thumb = link.querySelector("img");
      lbSource.srcset = link.getAttribute("data-webp");
      lbSource.sizes = "100vw";
      lbImg.removeAttribute("src");
      lbImg.setAttribute("width", thumb.getAttribute("width"));
      lbImg.setAttribute("height", thumb.getAttribute("height"));
      lbImg.sizes = "100vw";
      lbImg.srcset = link.getAttribute("data-jpg");
      lbImg.src = link.getAttribute("href");
      lbImg.alt = thumb.alt;
      lbText.textContent = thumb.alt;
      lbCount.textContent = (lbIndex + 1) + " / " + galleryLinks.length;
    };

    galleryLinks.forEach(function (link, i) {
      link.addEventListener("click", function (e) {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        lbOpener = link;
        showPhoto(i);
        lightbox.showModal();
        document.body.classList.add("is-locked");
      });
    });

    lightbox.querySelector(".lightbox__btn--close").addEventListener("click", function () { lightbox.close(); });
    lightbox.querySelector(".lightbox__btn--prev").addEventListener("click", function () { showPhoto(lbIndex - 1); });
    lightbox.querySelector(".lightbox__btn--next").addEventListener("click", function () { showPhoto(lbIndex + 1); });

    // Esc is handled by <dialog> itself and fires "close"
    lightbox.addEventListener("close", function () {
      document.body.classList.remove("is-locked");
      if (lbOpener) lbOpener.focus();
    });

    lightbox.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); showPhoto(lbIndex - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); showPhoto(lbIndex + 1); }
    });

    // click on the dark area around the photo closes it
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });

    // swipe left / right on touch screens
    var touchX = null;
    lightbox.addEventListener("touchstart", function (e) {
      touchX = e.touches.length === 1 ? e.touches[0].clientX : null;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) showPhoto(dx < 0 ? lbIndex + 1 : lbIndex - 1);
    }, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });

    revealItems.forEach(function (el) { observer.observe(el); });
  }
})();
