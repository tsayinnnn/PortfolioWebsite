/**
 * Runs inline before first paint, so the loading screen never flashes in late
 * and revealed sections never flash out. It doesn't depend on the React
 * bundle: if that fails to load, the intro still ends and the page is shown.
 *
 * <html data-intro="play|done">  the vault loading screen, once per visit
 * <html data-hold>               page entrances wait until the doors part
 * <html data-motion>             sections wait to be revealed on scroll
 *
 * It also publishes the cursor position as --cx, --cy, --nx and --ny, which
 * the glow, the member card, the photo and the coins read. Mouse only.
 */
export const BOOT_SCRIPT = `(function () {
  var root = document.documentElement;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  var frame = 0;
  addEventListener("pointermove", function (event) {
    if (reduced.matches || event.pointerType !== "mouse" || frame) return;
    var x = event.clientX, y = event.clientY;
    frame = requestAnimationFrame(function () {
      frame = 0;
      root.style.setProperty("--cx", x + "px");
      root.style.setProperty("--cy", y + "px");
      root.style.setProperty("--nx", (x / innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--ny", (y / innerHeight - 0.5).toFixed(3));
    });
  }, { passive: true });
  reduced.addEventListener("change", function () {
    cancelAnimationFrame(frame);
    frame = 0;
    ["--cx", "--cy", "--nx", "--ny"].forEach(function (name) { root.style.removeProperty(name); });
  });
  if (reduced.matches) return;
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
