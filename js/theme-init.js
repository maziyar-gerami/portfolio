(function () {
  var savedTheme = null;
  var savedLanguage = null;
  var defaultLanguage = "en";
  var requestedTheme = null;
  var requestedLanguage = null;
  try {
    var query = new URLSearchParams(window.location.search);
    requestedTheme = query.get("theme");
    requestedLanguage = query.get("lang");
  } catch (error) {
    requestedTheme = null;
    requestedLanguage = null;
  }
  try {
    savedTheme = window.localStorage.getItem("portfolio-theme");
    savedLanguage = window.localStorage.getItem("portfolio-language");
  } catch (error) {
    savedTheme = null;
    savedLanguage = null;
  }

  var prefersDark = false;
  if (typeof window.matchMedia === "function") {
    prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  var theme = requestedTheme === "light" || requestedTheme === "dark"
    ? requestedTheme
    : (savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (prefersDark ? "dark" : "light"));

  document.documentElement.dataset.theme = theme;
  var language = requestedLanguage === "fa" || requestedLanguage === "en"
    ? requestedLanguage
    : (savedLanguage === "fa" ? "fa" : defaultLanguage);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
})();
