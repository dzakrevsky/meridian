/* Meridian — landing interactions
   Scroll reveals, sticky header state, mobile nav, FAQ accordion,
   lead form submission to the backend (/api/leads). */

(function () {
  "use strict";

  var t = window.i18n ? window.i18n.t : function (k) { return k; };

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", t("nav.menuOpen"));
    mobileNav.classList.remove("is-open");
    mobileNav.hidden = true;
  }

  navToggle.addEventListener("click", function () {
    var open = navToggle.getAttribute("aria-expanded") === "true";
    if (open) {
      closeMobileNav();
    } else {
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", t("nav.menuClose"));
      mobileNav.hidden = false;
      mobileNav.classList.add("is-open");
    }
  });

  mobileNav.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMobileNav();
  });

  document.addEventListener("langchange", function () {
    var open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    var button = item.querySelector(".faq-question");
    button.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Lead form (main page only) ---------- */
  var form = document.getElementById("leadForm");
  if (form) initLeadForm();

  function initLeadForm() {
  var success = form.querySelector(".form-success");
  var submitBtn = document.getElementById("submitBtn");
  var errorNote = document.getElementById("formError");
  var sending = false;

  function validateField(field) {
    var value = field.value.trim();
    var valid = value.length > 0;
    if (valid && field.type === "email") {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    }
    field.classList.toggle("is-invalid", !valid);
    return valid;
  }

  form.querySelectorAll("input[required], textarea[required]").forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;

    var required = form.querySelectorAll("input[required], textarea[required]");
    var allValid = true;
    var firstInvalid = null;

    required.forEach(function (field) {
      if (!validateField(field)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    sending = true;
    errorNote.hidden = true;
    submitBtn.disabled = true;
    submitBtn.textContent = t("form.sending");

    var payload = {
      name: form.name.value.trim(),
      company: form.company.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      website: form.website.value.trim(),
      challenge: form.challenge.value.trim(),
      lang: window.i18n ? window.i18n.lang : "ru"
    };

    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function () {
        form.reset();
        success.hidden = false;
        var heading = success.querySelector("h3");
        heading.setAttribute("tabindex", "-1");
        heading.focus();
      })
      .catch(function () {
        errorNote.hidden = false;
      })
      .finally(function () {
        sending = false;
        submitBtn.disabled = false;
        submitBtn.textContent = t("form.submit");
      });
  });
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
