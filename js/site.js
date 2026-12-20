(function () {
  "use strict";

  var root = document.documentElement;
  var themeButton = document.getElementById("theme-toggle");
  var menuButton = document.getElementById("menu-toggle");
  var navigation = document.getElementById("primary-navigation");
  var compactNavigation = window.matchMedia("(max-width: 1050px)");
  var localization = window.PortfolioI18n;

  function message(key, english) {
    return localization ? localization.t(key) : english;
  }

  function setTheme(theme, persist) {
    root.dataset.theme = theme;
    if (themeButton) {
      var isDark = theme === "dark";
      themeButton.setAttribute("aria-pressed", String(isDark));
      var label = isDark ? message("theme.light", "Light mode") : message("theme.dark", "Dark mode");
      themeButton.setAttribute("aria-label", isDark
        ? message("theme.switchLight", "Switch to light mode")
        : message("theme.switchDark", "Switch to dark mode"));
      themeButton.textContent = label;
    }
    if (persist) {
      try {
        window.localStorage.setItem("portfolio-theme", theme);
      } catch (error) {
        // The selected theme still applies for this page when storage is unavailable.
      }
    }
  }

  setTheme(root.dataset.theme || "light", false);

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      if (localization) localization.clearQueryPreference("theme");
      setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }

  function setMenuOpen(isOpen) {
    if (!menuButton || !navigation) return;
    navigation.dataset.open = String(isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    var label = menuButton.querySelector(".menu-toggle__label");
    if (label) label.textContent = isOpen ? message("menu.close", "Close") : message("menu", "Menu");
  }

  function updateLocalizedChrome() {
    if (themeButton) {
      var isDark = root.dataset.theme === "dark";
      themeButton.textContent = isDark ? message("theme.light", "Light mode") : message("theme.dark", "Dark mode");
      themeButton.setAttribute("aria-label", isDark
        ? message("theme.switchLight", "Switch to light mode")
        : message("theme.switchDark", "Switch to dark mode"));
    }
    if (menuButton) {
      var label = menuButton.querySelector(".menu-toggle__label");
      if (label) label.textContent = menuButton.getAttribute("aria-expanded") === "true"
        ? message("menu.close", "Close") : message("menu", "Menu");
    }
    var year = document.getElementById("current-year");
    if (year) {
      var date = new Date();
      year.textContent = root.lang === "fa"
        ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(date)
        : String(date.getFullYear());
    }
  }

  function syncNavigation() {
    setMenuOpen(false);
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    navigation.addEventListener("click", function (event) {
      if (compactNavigation.matches && event.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && compactNavigation.matches && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    if (typeof compactNavigation.addEventListener === "function") {
      compactNavigation.addEventListener("change", syncNavigation);
    } else if (typeof compactNavigation.addListener === "function") {
      compactNavigation.addListener(syncNavigation);
    }
  }

  var navigationLinks = Array.prototype.slice.call(
    document.querySelectorAll(".primary-navigation a[href^='#']")
  );

  if ("IntersectionObserver" in window && navigationLinks.length) {
    var linkById = new Map(navigationLinks.map(function (link) {
      return [link.getAttribute("href").slice(1), link];
    }));
    var activeSection = null;
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && (!activeSection || entry.intersectionRatio >= activeSection.ratio)) {
          activeSection = { id: entry.target.id, ratio: entry.intersectionRatio };
        }
      });

      if (activeSection) {
        navigationLinks.forEach(function (link) { link.removeAttribute("aria-current"); });
        var activeLink = linkById.get(activeSection.id);
        if (activeLink) activeLink.setAttribute("aria-current", "location");
        activeSection = null;
      }
    }, { rootMargin: "-28% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] });

    linkById.forEach(function (link, id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  var year = document.getElementById("current-year");
  if (year) updateLocalizedChrome();
  document.addEventListener("portfolio:languagechange", updateLocalizedChrome);

  var dialog = document.getElementById("certificate-dialog");
  var dialogImage = document.getElementById("certificate-dialog-image");

  document.querySelectorAll(".certificate-preview").forEach(function (button) {
    button.addEventListener("click", function () {
      var image = button.querySelector("img");
      if (!image || !dialog || !dialogImage) return;
      dialogImage.src = image.currentSrc || image.src;
      dialogImage.alt = image.alt;
      if (typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  if (dialog && dialogImage) {
    var dialogCloseButton = dialog.querySelector(".dialog-close");
    if (dialogCloseButton) {
      dialogCloseButton.addEventListener("click", function (event) {
        event.preventDefault();
        dialog.close();
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      dialogImage.removeAttribute("src");
    });
  }
})();
