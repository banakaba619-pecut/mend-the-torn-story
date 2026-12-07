// cursor.js — the cursor says what answers back, one label per target.
// Each label is a verb plus a mark, big enough to read at thumbnail size.
export const CURSOR_LABELS = {
  "page-river": "\u25c9 READ",
  "page-bridge": "\u25c9 READ",
  "page-bell": "\u25c9 READ",
  "ink": "\u2712 DIP",
  "inkwell": "\u2712 DIP",
  "folder": "\u2261 SMOOTH",
  "press": "\u25bc PRESS",
  "ana": "\u275d TALK",
  "ivo": "\u275d TALK",
  "book": "\u25c9 READ",
  "ribbon": "\u2726 KEEP",
  "key": "\u2726 KEEP",
  "spool": "\u2726 TAKE",
  "keyhook": "\u2726 TAKE",
  "window": "\u25cb LOOK",
  "stand": "\u25cb LOOK",
  "jars": "\u25cb LOOK",
  "brush": "\u25cb LOOK",
  "roofwin": "\u25cb LOOK",
  "crate": "\u25cb LOOK",
  "door": "\u25cb LOOK",
};

export const TOOLTIPS = {
  "page-river": "A torn page. Read it \u2014 the story knows its order.",
  "page-bridge": "A torn page. Read it \u2014 the story knows its order.",
  "page-bell": "A torn page. Read it \u2014 the story knows its order.",
  "ink": "Blue ink. Dip the pen to write the missing word.",
  "inkwell": "Blue ink, up in the loft. Dip the pen to write the missing word.",
  "press": "The press. It binds the pages when all three are mended.",
  "folder": "Smooths a page flat. Stamps it MENDED \u2713.",
  "ribbon": "A silk ribbon bookmark, a gift from Ana.",
  "key": "A brass key. It opens the loft door.",
  "spool": "Spools of silk ribbon, red as sealing wax.",
  "keyhook": "A brass key on a hook by the door.",
  "ivo": "Ivo, the ink-maker. He remembers every jar.",
  "ana": "Ana, the bookbinder. She remembers every page.",
  "window": "A cold blue day outside the workshop.",
  "stand": "The old press stand. The big press is in the loft now.",
  "jars": "Jars of ink in every shade Ivo can grind.",
  "brush": "A brush, stiff with dried ink.",
  "roofwin": "The roof window, pouring the day onto the press.",
  "crate": "A crate of offcuts and torn ends.",
  "door": "The reader's door. It opens when the story is whole.",
};

/** Label the cursor chip for a target, or clear it. */
export function cursorLabelFor(target) {
  return CURSOR_LABELS[target] || "";
}

/** Tooltip line for a target, or null when it has none. */
export function tooltipFor(target) {
  return TOOLTIPS[target] || null;
}
