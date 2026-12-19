(function () {
  var savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("portfolio-theme");
  } catch (error) {
    savedTheme = null;
  }

  var prefersDark = false;
  if (typeof window.matchMedia === "function") {
    prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  var theme = savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : (prefersDark ? "dark" : "light");

  document.documentElement.dataset.theme = theme;
})();
