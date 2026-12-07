// cursor.js — the cursor says what answers back, one label per target.
export const CURSOR_LABELS = {
  "page-river": "READ",
  "page-bridge": "READ",
  "page-bell": "READ",
  "ink": "DIP",
  "folder": "SMOOTH",
  "press": "BIND",
  "ana": "TALK",
  "book": "READ",
};

export const TOOLTIPS = {
  "page-river": "A torn page. Read it \u2014 the story knows its order.",
  "page-bridge": "A torn page. Read it \u2014 the story knows its order.",
  "page-bell": "A torn page. Read it \u2014 the story knows its order.",
  "ink": "Blue ink. Dip the pen to write the missing word.",
  "press": "The press. It binds the pages when all three are mended.",
  "folder": "Smooths a page flat. Stamps it MENDED \u2713.",
};

/** Label the cursor chip for a target, or clear it. */
export function cursorLabelFor(target) {
  return CURSOR_LABELS[target] || "";
}

/** Tooltip line for a target, or null when it has none. */
export function tooltipFor(target) {
  return TOOLTIPS[target] || null;
}
