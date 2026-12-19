/* ------------------------------------------------------------------ */
/*  Drawn covers for experiences and services, which have no photos:  */
/*  a two-tone field, a large line icon and a tibeb band. Returned as  */
/*  data: URIs so they need no image host.                             */
/* ------------------------------------------------------------------ */

// 24×24 line-icon paths, drawn at 12× on a 1200×800 cover
const ICON: Record<string, string> = {
  coffee:
    "M9 4c0 1.2 1 1.6 1 2.8M12 3.5c0 1.2 1 1.6 1 2.8M8 9h7l-.6 2.2a5 5 0 0 1 1.6 3.8c0 2.8-2.2 5-5 5s-5-2.2-5-5a5 5 0 0 1 1.6-3.8Zm7 1.5 2.5-1.5M5 20h12",
  church: "M12 2.5v4M10 4.5h4M6.5 21v-9.5L12 7l5.5 4.5V21M3.5 21h17M10 21v-3.5a2 2 0 0 1 4 0V21M12 11.5v2",
  volcano:
    "M2.5 20.5 8.5 10h7l6 10.5ZM8.5 10c1.2 1.2 2.3 1.2 3.5 0s2.3-1.2 3.5 0M11 6.5c-.6-1.2 0-2.5 1.2-3M14 7c.8-.9 2-1 3-.3",
  mountain: "M2 20.5 9 8.5l3.6 6 2.4-3.5 7 9.5ZM7.2 11.6 9 13l1.6-1.4",
  pot: "M5 10h14v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5ZM3 10h18M9 10V7.5M13 10V6.5M17 10V8",
  plane: "M3 13.5 21 6l-4.5 14-4-5.5-9.5-1ZM12.5 14.5 21 6",
  guide: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17ZM15.5 8.5l-2 5-5 2 2-5Z",
  chef: "M7 13.5V19h10v-5.5M7 13.5a3.5 3.5 0 1 1 1.6-6.6 3.5 3.5 0 0 1 6.8 0A3.5 3.5 0 1 1 17 13.5ZM7 16.5h10",
  car: "M4 16.5v-4l2.2-5h11.6l2.2 5v4ZM4 12.5h16M7 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
};

const TIBEB =
  "<pattern id='t' width='96' height='32' patternUnits='userSpaceOnUse'>" +
  "<rect width='96' height='32' fill='#F6F4ED'/>" +
  "<path d='M16 6l10 10-10 10-10-10z' fill='#078930'/><path d='M48 6l10 10-10 10-10-10z' fill='#FCDD09'/>" +
  "<path d='M80 6l10 10-10 10-10-10z' fill='#DA121A'/></pattern>";

export function cover(icon: keyof typeof ICON, from: string, to: string) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/></linearGradient>${TIBEB}</defs>` +
    `<rect width='1200' height='800' fill='url(#g)'/>` +
    `<circle cx='600' cy='370' r='250' fill='#ffffff' fill-opacity='0.08'/>` +
    `<g transform='translate(456 226) scale(12)' fill='none' stroke='#F6F4ED' stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round'><path d='${ICON[icon]}'/></g>` +
    `<rect y='736' width='1200' height='32' fill='url(#t)'/>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
