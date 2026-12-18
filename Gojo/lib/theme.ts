// Keep the original key so existing visitors keep their choice.
export const themeKey = "betnet:1:dark";
export const darkQuery = "(prefers-color-scheme: dark)";

// Apply the palette before the first paint, including when storage is blocked.
export const initialTheme = `(() => {
  let dark = window.matchMedia("${darkQuery}").matches;
  try {
    const saved = localStorage.getItem("${themeKey}");
    if (saved === "true" || saved === "false") dark = saved === "true";
  } catch {}
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();`;
