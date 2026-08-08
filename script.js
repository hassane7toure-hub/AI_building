(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var navLinks = document.querySelectorAll(".nav-link");
  var contactForm = document.getElementById("contact-form");
  var yearEl = document.getElementById("year");
  var revealEls = document.querySelectorAll(".reveal");

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  function showAllReveals() {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  var sectionIds = ["hero", "about", "skills", "projects", "contact"];
  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setNavOpen(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("is-nav-open", open);
    document.body.classList.toggle("is-nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function closeNav() {
    setNavOpen(false);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = header.classList.contains("is-nav-open");
      setNavOpen(!isOpen);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  document.addEventListener("click", function (e) {
    if (!header || !header.classList.contains("is-nav-open")) return;
    if (header.contains(e.target)) return;
    closeNav();
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 768px)").matches) closeNav();
  });

  function updateHeaderOnScroll() {
    if (!header) return;
    var scrolled = window.scrollY > 12;
    header.classList.toggle("is-scrolled", scrolled);
  }

  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

  function scrollToHash(hash) {
    var id = hash.replace(/^#/, "");
    var target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: scrollBehavior, block: "start" });
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href === "#") return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    history.pushState(null, "", href);
    scrollToHash(href);
    closeNav();
  });

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#" + id);
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var headerHeight =
      getComputedStyle(document.documentElement).getPropertyValue("--header-height").trim() ||
      "4.25rem";
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-" + headerHeight + " 0px -55% 0px",
        threshold: 0,
      }
    );
    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* Make hero visible before enabling hide-on-reveal, so the page never stays blank. */
  document.querySelectorAll("#hero .reveal").forEach(function (el) {
    el.classList.add("is-visible");
  });

  if (revealEls.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("reveal-enabled");

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });

    window.setTimeout(showAllReveals, 1500);
  } else {
    showAllReveals();
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showFieldError(fieldId, message) {
    var input = document.getElementById(fieldId);
    var el = document.getElementById(fieldId + "-error");
    if (el) el.textContent = message;
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function clearFormErrors() {
    ["name", "email", "message"].forEach(function (id) {
      showFieldError(id, "");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFormErrors();

      var nameInput = document.getElementById("name");
      var emailInput = document.getElementById("email");
      var messageInput = document.getElementById("message");
      var successEl = document.getElementById("form-success");
      var valid = true;
      var firstInvalid = null;

      if (!nameInput.value.trim()) {
        showFieldError("name", "Please enter your name.");
        valid = false;
        firstInvalid = firstInvalid || nameInput;
      }

      if (!emailInput.value.trim()) {
        showFieldError("email", "Please enter your email.");
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      } else if (!emailPattern.test(emailInput.value.trim())) {
        showFieldError("email", "Please enter a valid email address.");
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      }

      if (!messageInput.value.trim()) {
        showFieldError("message", "Please enter a message.");
        valid = false;
        firstInvalid = firstInvalid || messageInput;
      }

      if (!valid) {
        if (successEl) successEl.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (successEl) successEl.hidden = false;
      contactForm.reset();
      clearFormErrors();
    });
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
