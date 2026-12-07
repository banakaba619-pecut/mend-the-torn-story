// cursor.js — the cursor says what answers back, one label per target.
// Each label is a verb plus a mark, big enough to read at thumbnail size.
export const CURSOR_LABELS = {
  "page-river": "\u25c9 READ",
  "page-bridge": "\u25c9 READ",
  "page-bell": "\u25c9 READ",
  "ink": "\u2712 DIP",
  "folder": "\u2261 SMOOTH",
  "press": "\u25bc PRESS",
  "ana": "\u275d TALK",
  "book": "\u25c9 READ",
  "ribbon": "\u2726 KEEP",
};

export const TOOLTIPS = {
  "page-river": "A torn page. Read it \u2014 the story knows its order.",
  "page-bridge": "A torn page. Read it \u2014 the story knows its order.",
  "page-bell": "A torn page. Read it \u2014 the story knows its order.",
  "ink": "Blue ink. Dip the pen to write the missing word.",
  "press": "The press. It binds the pages when all three are mended.",
  "folder": "Smooths a page flat. Stamps it MENDED \u2713.",
  "ribbon": "A silk ribbon bookmark, a gift from Ana.",
};

/** Label the cursor chip for a target, or clear it. */
export function cursorLabelFor(target) {
  return CURSOR_LABELS[target] || "";
}

/** Tooltip line for a target, or null when it has none. */
export function tooltipFor(target) {
  return TOOLTIPS[target] || null;
}
