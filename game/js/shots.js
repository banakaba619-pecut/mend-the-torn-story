// shots.js — deterministic ?shot= states for the four screenshots.
// Each shot sets the exact game state, hover, and cursor label the
// restage calls for, so every run renders the same pixels. No tooltip
// on any shot: the cover is a scene, not a form. The four shots show
// three different rooms plus the payoff.
import { createGameState } from "./puzzle.js";

/** Build the state for one named shot: cover, hotspot, memory, solved. */
export function stateForShot(name) {
  const state = createGameState();
  if (name === "cover") {
    // Cool teal day in the workshop. One hero page, its river world
    // painted inside it, Ana waiting, the torn stack shut, the scene
    // tabs naming all three rooms. No floating verb chip on the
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
    // The ink store, after the river is mended: deep green shelves,
    // the round amber window, Ivo at his table, the red silk spool
    // waiting, and Ivo's three choices on show.
    state.room = "inkstore";
    state.stage = "S1";
    state.mended.river = true;
    state.ink = 2;
    state.dialogueId = "D-IVO-TALK";
    state.choiceSet = "ivo";
    state.hover = "spool";
    state.cursorText = "\u2726 TAKE";
    state.cursorX = 430;
    state.cursorY = 440;
    state.tooltipText = null;
    return state;
  }
  if (name === "memory") {
    // The loft, after the bridge is mended: warm brown beams, the big
    // round roof window, the big press, the bell page lifted with its
    // amber square painted inside it, ribbon and brass key in the
    // pocket, two gold stamps on the table, Ana's words remembering
    // the bridge.
    state.room = "loft";
    state.stage = "S2";
    state.mended.river = true;
    state.mended.bridge = true;
    state.hasRibbon = true;
    state.hasKey = true;
    state.held = "bell";
    state.written.bell = true;
    state.ink = 1;
    state.dialogueId = "D-BRIDGE";
    state.selectedTool = "folder";
    state.hover = "page-bell";
    state.cursorText = "\u2261 SMOOTH";
    state.cursorX = 620;
    state.cursorY = 470;
    state.tooltipText = null;
    return state;
  }
  if (name === "solved") {
    // The room turns gold. The book glows at the centre, the pages fly
    // back into it, Ana joyful in the loft, and the reader stands in
    // the open door.
    state.room = "loft";
    state.stage = "S4";
    state.mended.river = true;
    state.mended.bridge = true;
    state.mended.bell = true;
    state.hasRibbon = true;
    state.hasKey = true;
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
