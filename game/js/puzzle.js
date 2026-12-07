// puzzle.js — the mend ritual and the state machine S0 to S4.
// One page takes three clicks in story order: lift the page, write the
// missing word with ink, smooth it flat with the bone folder.
import { DONE_DIALOGUE, stageDialogueId } from "./dialogue.js";
import { PAGE_ORDER, mendedCount, nextRequiredPage } from "./memory.js";

export const MISSING_WORDS = { river: "CLEAR", bridge: "STONES", bell: "SQUARE" };

/** A fresh game: torn pages, full ink, Ana on her opening line. */
export function createGameState() {
  return {
    stage: "S0",
    held: null,
    written: { river: false, bridge: false, bell: false },
    mended: { river: false, bridge: false, bell: false },
    ink: 3,
    dialogueId: "D-INTRO",
    shakePage: null,
    pressBounce: false,
    selectedTool: null,
    hover: null,
    cursorText: "",
    cursorX: 640,
    cursorY: 360,
    tooltipText: null,
    tooltipX: 0,
    tooltipY: 0,
    tagVerb: null,
  };
}

/** The three torn pages, in scrambled visual order on the desk. */
export function pageSpot(page) {
  if (page === "bell") return "left";
  if (page === "river") return "centre";
  return "right";
}

function mendHeldPage(state) {
  const page = state.held;
  state.mended[page] = true;
  state.held = null;
  state.selectedTool = null;
  const n = mendedCount(state);
  if (n === 1) { state.stage = "S1"; state.dialogueId = "D-RIVER"; }
  else if (n === 2) { state.stage = "S2"; state.dialogueId = "D-BRIDGE"; }
  else { state.stage = "S3"; state.dialogueId = "D-ALL-MENDED"; }
}

function clickPage(state, page) {
  if (state.stage === "S4") return;
  if (state.mended[page]) {
    state.dialogueId = DONE_DIALOGUE[page];
    return;
  }
  const next = nextRequiredPage(state);
  if (page !== next) {
    state.shakePage = page;
    state.dialogueId = next === "river" ? "D-WRONG-RIVER" : "D-WRONG-BRIDGE";
    return;
  }
  state.held = page;
}

function useInk(state) {
  if (state.stage === "S4") return;
  if (state.stage === "S3") { state.dialogueId = "D-ALL-MENDED"; return; }
  if (!state.held) { state.dialogueId = "D-INK-NOPAGE"; return; }
  if (state.written[state.held]) return;
  state.written[state.held] = true;
  state.ink -= 1;
}

function useFolder(state) {
  if (state.stage === "S4") return;
  if (state.stage === "S3") { state.dialogueId = "D-ALL-MENDED"; return; }
  if (!state.held) { state.dialogueId = "D-FOLDER-NOPAGE"; return; }
  if (!state.written[state.held]) { state.dialogueId = "D-FOLDER-NOINK"; return; }
  mendHeldPage(state);
}

function clickPress(state) {
  if (state.stage === "S4") {
    resetGame(state);
    return;
  }
  if (state.stage === "S3") {
    state.stage = "S4";
    state.dialogueId = "D-END";
    return;
  }
  state.pressBounce = true;
  state.dialogueId = "D-PRESS-EARLY";
}

/** Back to the start: torn pages, full ink, opening line. */
export function resetGame(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

/**
 * One click, by target name: page-river, page-bridge, page-bell, ink,
 * folder, press, ana, book, ribbon. Wrong-order clicks scold and cost nothing.
 */
export function applyClick(state, target) {
  if (target === "ana") {
    state.dialogueId = stageDialogueId(state.stage);
    return;
  }
  if (target === "ribbon") {
    state.dialogueId = "D-RIBBON";
    return;
  }
  if (target === "book" || target === "press") { clickPress(state); return; }
  if (target === "ink") { useInk(state); return; }
  if (target === "folder") { useFolder(state); return; }
  if (target === "page-river") { clickPage(state, "river"); return; }
  if (target === "page-bridge") { clickPage(state, "bridge"); return; }
  if (target === "page-bell") { clickPage(state, "bell"); return; }
}
