(function () {
  "use strict";
  var key = "site-theme";
  var root = document.documentElement;
  var saved = localStorage.getItem(key);
  if (saved !== "light" && saved !== "dark") {
    saved = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  root.setAttribute("data-theme", saved);

  document.getElementById("themeToggle")?.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(key, next);
  });
})();
