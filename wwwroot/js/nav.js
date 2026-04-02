(function () {
  "use strict";

  var burger = document.getElementById("navBurger");
  var nav = document.getElementById("siteNav");

  function setDrawer(open) {
    document.body.classList.toggle("nav-drawer-open", open);
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  burger?.addEventListener("click", function () {
    setDrawer(!document.body.classList.contains("nav-drawer-open"));
  });

  document.querySelectorAll("[data-dropdown]").forEach(function (wrap) {
    var btn = wrap.querySelector(".nav-dropdown__btn");
    if (!btn) return;

    btn.addEventListener("click", function (e) {
      if (window.matchMedia("(min-width: 961px)").matches) return;
      e.stopPropagation();
      var open = !wrap.classList.contains("is-open");
      document.querySelectorAll("[data-dropdown].is-open").forEach(function (w) {
        if (w !== wrap) {
          w.classList.remove("is-open");
          var b = w.querySelector(".nav-dropdown__btn");
          if (b) b.setAttribute("aria-expanded", "false");
        }
      });
      wrap.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("[data-dropdown]")) return;
    document.querySelectorAll("[data-dropdown].is-open").forEach(function (w) {
      w.classList.remove("is-open");
      var b = w.querySelector(".nav-dropdown__btn");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setDrawer(false);
      document.querySelectorAll("[data-dropdown].is-open").forEach(function (w) {
        w.classList.remove("is-open");
        var b = w.querySelector(".nav-dropdown__btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    }
  });

  nav?.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 960px)").matches) setDrawer(false);
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 960) setDrawer(false);
  });
})();
