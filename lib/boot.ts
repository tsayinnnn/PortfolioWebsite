/**
 * Runs inline before first paint, so the loading screen never flashes in late
 * and revealed sections never flash out. It doesn't depend on the React
 * bundle: if that fails to load, the intro still ends and the page is shown.
 *
 * <html data-theme="light|dark">  the saved choice, or else the device setting
 * <html data-intro="play|done">  the vault loading screen, once per visit
 * <html data-hold>               page entrances wait until the doors part
 * <html data-motion>             sections wait to be revealed on scroll
 */
export const BOOT_SCRIPT = `(function () {
  var root = document.documentElement;
  var dark = matchMedia("(prefers-color-scheme: dark)");
  function applyTheme() {
    var saved;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    root.setAttribute("data-theme", saved === "dark" || saved === "light" ? saved : dark.matches ? "dark" : "light");
  }
  applyTheme();
  dark.addEventListener("change", applyTheme);
  // Handled here, not in React, so the button works even if the bundle fails to load.
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".theme-toggle")) return;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.setAttribute("data-motion", "");
  setTimeout(function () {
    if (!window.__revealsReady) root.removeAttribute("data-motion");
  }, 6000);
  try {
    if (sessionStorage.getItem("vault-opened") || location.hash) return;
    sessionStorage.setItem("vault-opened", "1");
  } catch (e) { return; }
  root.setAttribute("data-intro", "play");
  root.setAttribute("data-hold", "");
  var timer = setTimeout(finish, 2300);
  function finish() {
    clearTimeout(timer);
    removeEventListener("pointerdown", finish);
    removeEventListener("keydown", finish);
    root.setAttribute("data-intro", "done");
    setTimeout(function () {
      root.removeAttribute("data-hold");
      dispatchEvent(new Event("intro-done"));
    }, 600);
  }
  addEventListener("pointerdown", finish);
  addEventListener("keydown", finish);
})();`;
