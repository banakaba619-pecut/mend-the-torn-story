// shots.js — deterministic ?shot= states for the four screenshots.
// Each shot sets the exact game state, hover, and cursor label the
// restage calls for, so every run renders the same pixels. No tooltip
// on any shot: the cover is a scene, not a form.
import { createGameState } from "./puzzle.js";

/** Build the state for one named shot: cover, hotspot, memory, solved. */
export function stateForShot(name) {
  const state = createGameState();
  if (name === "cover") {
    // Cool teal day. One hero page, its river world painted inside it,
    // Ana waiting, the torn stack shut. No floating verb chip on the
    // cover: the verb rides on the page tag ("TORN PAGE · READ").
    state.hover = "page-river";
    state.cursorText = "";
    state.tagVerb = "READ";
    state.cursorX = 700;
    state.cursorY = 460;
    state.tooltipText = null;
    return state;
  }
  if (name === "hotspot") {
    // The river is mended; the bridge page is lifted, its green stone
    // bridge painted inside it, its word written in thick blue ink, one
    // big gold MENDED stamp, one corner warming.
    state.stage = "S1";
    state.mended.river = true;
    state.held = "bridge";
    state.written.bridge = true;
    state.ink = 2;
    state.dialogueId = "D-RIVER";
    state.selectedTool = "folder";
    state.cursorText = "\u2261 SMOOTH";
    state.cursorX = 620;
    state.cursorY = 470;
    state.tooltipText = null;
    return state;
  }
  if (name === "memory") {
    // Dusk comes in and the window light takes over. Two pages mended,
    // two gold stamps, the bell page lifted with its amber square
    // painted inside it, Ana smiling, the pen at the ink pot, and the
    // silk ribbon now in the pocket.
    state.stage = "S2";
    state.mended.river = true;
    state.mended.bridge = true;
    state.held = "bell";
    state.ink = 1;
    state.dialogueId = "D-BRIDGE";
    state.hover = "ink";
    state.cursorText = "\u2712 DIP";
    state.cursorX = 250;
    state.cursorY = 480;
    state.tooltipText = null;
    return state;
  }
  if (name === "solved") {
    // The room turns gold. The book glows at the centre, the pages fly
    // back into it, Ana joyful, and the reader stands in the open door.
    state.stage = "S4";
    state.mended.river = true;
    state.mended.bridge = true;
    state.mended.bell = true;
    state.ink = 0;
    state.dialogueId = "D-END";
    state.cursorText = "\u25c9 READ";
    state.cursorX = 1010;
    state.cursorY = 540;
    state.tooltipText = null;
    return state;
  }
  return state;
}

/** The four shots, in dossier order. */
export const SHOT_NAMES = ["cover", "hotspot", "memory", "solved"];
