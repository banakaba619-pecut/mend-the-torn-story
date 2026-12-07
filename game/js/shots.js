// shots.js — deterministic ?shot= states for the four screenshots.
// Each shot sets the exact game state, hover, tooltip, and cursor label
// the content spec lists, so every run renders the same pixels.
import { createGameState } from "./puzzle.js";

/** Build the state for one named shot: cover, hotspot, memory, solved. */
export function stateForShot(name) {
  const state = createGameState();
  if (name === "cover") {
    state.hover = "page-river";
    state.cursorText = "READ";
    state.cursorX = 740;
    state.cursorY = 455;
    state.tooltipText = "A torn page. Read it \u2014 the story knows its order.";
    state.tooltipX = 430;
    state.tooltipY = 108;
    return state;
  }
  if (name === "hotspot") {
    state.stage = "S1";
    state.mended.river = true;
    state.held = "bridge";
    state.written.bridge = true;
    state.ink = 2;
    state.dialogueId = "D-RIVER";
    state.selectedTool = "folder";
    state.cursorText = "SMOOTH";
    state.cursorX = 700;
    state.cursorY = 430;
    return state;
  }
  if (name === "memory") {
    state.stage = "S2";
    state.mended.river = true;
    state.mended.bridge = true;
    state.held = "bell";
    state.ink = 1;
    state.dialogueId = "D-BRIDGE";
    state.hover = "ink";
    state.cursorText = "DIP";
    state.cursorX = 106;
    state.cursorY = 470;
    state.tooltipText = "Blue ink. Dip the pen to write the missing word.";
    state.tooltipX = 180;
    state.tooltipY = 392;
    return state;
  }
  if (name === "solved") {
    state.stage = "S4";
    state.mended.river = true;
    state.mended.bridge = true;
    state.mended.bell = true;
    state.ink = 0;
    state.dialogueId = "D-END";
    return state;
  }
  return state;
}

/** The four shots, in dossier order. */
export const SHOT_NAMES = ["cover", "hotspot", "memory", "solved"];
