(function () {
  "use strict";

  // Print / Save CV trigger
  var printBtn = document.getElementById("print-cv-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Core expertise & vision filter
  var filterButtons = document.querySelectorAll(".filter-btn");
  var expertiseCards = document.querySelectorAll(".expertise-card");
  var visionPillars = document.querySelectorAll(".vision-pillar");
  var filterStatus = document.getElementById("filter-status");

  function setFilter(category) {
    var visibleAreas = 0;
    var visiblePillars = 0;

    expertiseCards.forEach(function (card) {
      var show = category === "all" || card.getAttribute("data-category") === category;
      card.classList.toggle("is-hidden", !show);
      if (show) visibleAreas += 1;
    });

    visionPillars.forEach(function (pillar) {
      var show = category === "all" || pillar.getAttribute("data-category") === category;
      pillar.classList.toggle("is-hidden", !show);
      if (show) visiblePillars += 1;
    });

    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (filterStatus) {
      filterStatus.textContent =
        "Showing " +
        visibleAreas +
        " expertise area" +
        (visibleAreas === 1 ? "" : "s") +
        " & " +
        visiblePillars +
        " vision pillar" +
        (visiblePillars === 1 ? "" : "s");
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  // Copy email helper
  function copyText(text, button) {
    var label = button.querySelector(".copy-label");
    var originalText = label ? label.textContent : "";

    function showCopied() {
      button.classList.add("is-copied");
      if (label) label.textContent = "Copied";
      window.setTimeout(function () {
        button.classList.remove("is-copied");
        if (label) label.textContent = originalText;
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(function () {});
    } else {
      var input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
        showCopied();
      } catch (e) {}
      document.body.removeChild(input);
    }
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      if (email) copyText(email, btn);
    });
  });

  // Active nav link highlight on click
  var navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("is-active");
      });
      link.classList.add("is-active");
    });
  });

  // Mobile navigation toggle
  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }
})();
