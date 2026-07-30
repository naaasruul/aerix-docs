// Light/dark theme toggle, persisted in localStorage. Shared by every page.
(function () {
  const STORAGE_KEY = "aerix-docs-theme";
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) document.documentElement.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    const current = document.documentElement.getAttribute("data-theme") || "corporate";
    toggle.checked = current === "business";
    toggle.addEventListener("change", function () {
      const theme = toggle.checked ? "business" : "corporate";
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(STORAGE_KEY, theme);
    });
  });
})();
