// memory.js — the desk ledger: what Ana remembers, always on screen,
// in full sentences, never as an empty placeholder.
export const PAGE_ORDER = ["river", "bridge", "bell"];

/** How many pages are mended so far. */
export function mendedCount(state) {
  let n = 0;
  for (const p of PAGE_ORDER) if (state.mended[p]) n += 1;
  return n;
}

/** The next page the story asks for, or null when all three are mended. */
export function nextRequiredPage(state) {
  for (const p of PAGE_ORDER) if (!state.mended[p]) return p;
  return null;
}

/** Ledger line for the desk front edge, matching the dialogue at every stage. */
export function ledgerText(state) {
  const done = PAGE_ORDER.filter((p) => state.mended[p]);
  if (done.length === 0) return "ANA IS WAITING";
  const remembered = done.map((p) => p + " \u2713").join(" \u00b7 ");
  return "ANA REMEMBERS: " + remembered;
}

/** What Ana says aloud about what she remembers, in her own words. */
export function rememberAloud(state) {
  const done = PAGE_ORDER.filter((p) => state.mended[p]);
  if (done.length === 0) return "Ask me!";
  if (done.length === 1) return "I remember the river!";
  if (done.length === 2) return "River, bridge \u2014 I remember!";
  return "The story lives!";
}

/** Ink meter text: 3/3 down to EMPTY, one use per page. */
export function inkMeterText(state) {
  if (state.ink <= 0) return "INK: EMPTY";
  return "INK: " + state.ink + "/3";
}
