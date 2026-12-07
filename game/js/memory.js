// memory.js — what Ana remembers, and the objective line that always
// rides in the titlebar. Memory speaks in full sentences (bubble,
// dialogue, stamps), never as an empty placeholder.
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

/** The objective line for the titlebar: the next page to mend, or the whole story. */
export function objectiveText(state) {
  const done = mendedCount(state);
  if (state.stage === "S4") return "THE STORY IS WHOLE";
  if (done === 0) return "MEND THE RIVER PAGE";
  if (done === 1) return "MEND THE BRIDGE PAGE";
  if (done === 2) return "MEND THE BELL PAGE";
  return "CLOSE THE PRESS";
}

/** What Ana says aloud about what she remembers, in her own words. */
export function rememberAloud(state) {
  const done = PAGE_ORDER.filter((p) => state.mended[p]);
  if (done.length === 0) return "Ask me!";
  if (done.length === 1) return "I remember the river!";
  if (done.length === 2) return "River, bridge \u2014 I remember!";
  return "The story lives!";
}

/** What Ivo says aloud about his trade, in his own words. */
export function ivoAloud(state) {
  if (!state.mended.river) return "Ask me about ink!";
  if (!state.hasRibbon) return "A ribbon for the bridge page!";
  if (!state.hasKey) return "The brass key hangs here too.";
  return "Ink, ribbon, and keys \u2014 done!";
}

/** The name of a room, for the scene tabs. */
export function roomName(room) {
  if (room === "inkstore") return "INK STORE";
  if (room === "loft") return "LOFT";
  return "WORKSHOP";
}

/** Ink count, folded into the POT OF INK item name: "3/3" down to EMPTY, one use per page. */
export function inkMeterText(state) {
  if (state.ink <= 0) return "EMPTY";
  return state.ink + "/3";
}
