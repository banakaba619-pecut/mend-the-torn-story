// puzzle.js — the mend ritual and the state machine S0 to S4, across
// three rooms. One page takes three clicks in story order: lift the
// page, write the missing word with ink, smooth it flat with the bone
// folder. The chain spreads across rooms: the river page is mended at
// the workshop bench; the bridge page needs a silk ribbon from Ivo in
// the ink store; the bell page waits in the loft, by the big press,
// and the press itself stands in the loft. The loft door stays shut
// until the player carries the brass key from the ink store.
import { DONE_DIALOGUE, stageDialogueId } from "./dialogue.js";
import { PAGE_ORDER, mendedCount, nextRequiredPage } from "./memory.js";

export const MISSING_WORDS = { river: "CLEAR", bridge: "STONES", bell: "SQUARE" };

/** Which room a page belongs to: river and bridge at the bench, bell in the loft. */
export function pageRoom(page) {
  return page === "bell" ? "loft" : "workshop";
}

/** The rooms in walking order, for the edge arrows. */
export const ROOM_ORDER = ["workshop", "inkstore", "loft"];

/** A fresh game: torn pages, full ink, Ana on her opening line. */
export function createGameState() {
  return {
    stage: "S0",
    room: "workshop",
    held: null,
    written: { river: false, bridge: false, bell: false },
    mended: { river: false, bridge: false, bell: false },
    ink: 3,
    hasRibbon: false,
    hasKey: false,
    dialogueId: "D-INTRO",
    choiceSet: null,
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
  if (page === "bridge" && !state.hasRibbon) {
    state.shakePage = page;
    state.dialogueId = "D-NEED-RIBBON";
    return;
  }
  if (page === "bell" && state.room !== "loft") {
    state.dialogueId = "D-BELL-LOFT";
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

/** Walk to another room. The loft door needs the brass key. */
function goRoom(state, room) {
  if (state.stage === "S4") { state.dialogueId = "D-END"; return; }
  if (room === state.room) return;
  if (room === "loft" && !state.hasKey) {
    state.dialogueId = "D-LOCKED";
    return;
  }
  state.room = room;
  state.choiceSet = null;
  if (room === "inkstore") state.dialogueId = "D-IVO-TALK";
  else if (room === "loft") state.dialogueId = "D-LOFT";
  else state.dialogueId = stageDialogueId(state.stage);
}

/** Take the silk ribbon from Ivo's spool. The river comes first. */
function takeRibbon(state) {
  if (state.hasRibbon) { state.dialogueId = "D-IVO-RIBBON-HAVE"; return; }
  if (!state.mended.river) { state.dialogueId = "D-IVO-RIBBON-EARLY"; return; }
  state.hasRibbon = true;
  state.dialogueId = "D-IVO-RIBBON-GIVE";
}

/** Take the brass key from its hook in the ink store. */
function takeKey(state) {
  if (state.hasKey) { state.dialogueId = "D-KEY-HAVE"; return; }
  state.hasKey = true;
  state.dialogueId = "D-KEY-TAKE";
}

/** Back to the start: torn pages, full ink, opening line. */
export function resetGame(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

const FLAVOR_DIALOGUE = {
  window: "D-FLAVOR-WINDOW",
  stand: "D-FLAVOR-STAND",
  jars: "D-FLAVOR-JARS",
  brush: "D-FLAVOR-BRUSH",
  roofwin: "D-FLAVOR-ROOFWIN",
  crate: "D-FLAVOR-CRATE",
  door: "D-FLAVOR-DOOR",
};

/**
 * One click, by target name: page-river, page-bridge, page-bell, ink,
 * inkwell, folder, press, ana, ivo, book, ribbon, key, spool, nav-*, and the
 * flavor spots (window, stand, jars, brush, roofwin, crate, door).
 * Wrong-order clicks scold and cost nothing.
 */
export function applyClick(state, target) {
  if (target === "ana") {
    state.choiceSet = "ana";
    state.dialogueId = stageDialogueId(state.stage);
    return;
  }
  if (target === "ivo") {
    state.choiceSet = "ivo";
    state.dialogueId = "D-IVO-TALK";
    return;
  }
  if (target === "ribbon") {
    state.dialogueId = "D-RIBBON";
    return;
  }
  if (target === "key") {
    state.dialogueId = state.hasKey ? "D-KEY-HAVE" : "D-KEY-TAKE";
    return;
  }
  if (target === "spool") { state.choiceSet = null; takeRibbon(state); return; }
  if (target === "keyhook") { state.choiceSet = null; takeKey(state); return; }
  if (target === "book" || target === "press") { state.choiceSet = null; clickPress(state); return; }
  if (target === "ink") { state.choiceSet = null; useInk(state); return; }
  if (target === "inkwell") { state.choiceSet = null; useInk(state); return; }
  if (target === "folder") { state.choiceSet = null; useFolder(state); return; }
  if (target === "page-river") { state.choiceSet = null; clickPage(state, "river"); return; }
  if (target === "page-bridge") { state.choiceSet = null; clickPage(state, "bridge"); return; }
  if (target === "page-bell") { state.choiceSet = null; clickPage(state, "bell"); return; }
  if (target === "nav-workshop") { goRoom(state, "workshop"); return; }
  if (target === "nav-inkstore") { goRoom(state, "inkstore"); return; }
  if (target === "nav-loft") { goRoom(state, "loft"); return; }
  if (target === "nav-prev" || target === "nav-next") {
    const i = ROOM_ORDER.indexOf(state.room);
    const j = target === "nav-next"
      ? Math.min(ROOM_ORDER.length - 1, i + 1)
      : Math.max(0, i - 1);
    goRoom(state, ROOM_ORDER[j]);
    return;
  }
  if (FLAVOR_DIALOGUE[target]) {
    state.choiceSet = null;
    state.dialogueId = FLAVOR_DIALOGUE[target];
    return;
  }
}
