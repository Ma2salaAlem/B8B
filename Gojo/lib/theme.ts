// Keep the original key so existing visitors keep their choice.
export const themeKey = "betnet:1:dark";

// Apply the palette before the first paint, including when storage is blocked.
export const initialTheme = `(() => {
  let dark = false;
  try {
    dark = localStorage.getItem("${themeKey}") === "true";
  } catch {}
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();`;
