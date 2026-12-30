/* iDK theme: light/dark, remembered across pages. Load in <head> (no defer) so the theme applies before first paint. */
(function () {
  var KEY = "idk-theme";
  var root = document.documentElement;

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === "dark" || v === "light" ? v : null; } catch (e) { return null; }
  }
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#171613" : "#f6f1e7");
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      var dark = theme === "dark";
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      btn.title = dark ? "Switch to light mode" : "Switch to dark mode";
      btn.textContent = dark ? "\u2600\uFE0E" : "\u263E\uFE0E";
    }
  }

  apply(saved() || "light"); // light is the default; the toggle saves a choice

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    if (!header || header.querySelector(".theme-toggle")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    var anchor = header.querySelector(".header-search") || header.querySelector(".menu-toggle") || header.querySelector(".primary-nav");
    if (anchor === header.querySelector(".header-search")) anchor.after(btn); else header.insertBefore(btn, anchor);
    apply(root.getAttribute("data-theme") || "light");
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
    });
  });

  // keep open tabs in sync when the choice changes in another tab
  window.addEventListener("storage", function (e) { if (e.key === KEY && (e.newValue === "dark" || e.newValue === "light")) apply(e.newValue); });
})();
