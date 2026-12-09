const themeButton = document.querySelector(".theme-toggle");
if (themeButton) {
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = null;
  try {
    preference = localStorage.getItem("theme");
  } catch {
    // Storage may be disabled in private browsing.
  }
  function applyTheme() {
    const dark = preference === "dark" || (preference !== "light" && systemTheme.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.title = dark ? "Use light mode" : "Use dark mode";
  }
  themeButton.addEventListener("click", () => {
    preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", preference);
    } catch {
      // Keep the preference for the current page.
    }
    applyTheme();
  });
  systemTheme.addEventListener("change", applyTheme);
  applyTheme();
  themeButton.hidden = false;
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll(".motion-toggle").forEach((button) => {
  const poster = button.parentElement.querySelector("picture source");
  function setPaused(paused) {
    poster.media = paused ? "all" : "not all";
    button.classList.toggle("motion-paused", paused);
    const label = paused ? "Play animation" : "Pause animation";
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  setPaused(reducedMotion.matches);
  reducedMotion.addEventListener("change", (event) => setPaused(event.matches));
  button.addEventListener("click", () => setPaused(poster.media !== "all"));
  button.hidden = false;
});
