// main.js — boot and loop for MEND THE TORN STORY.
// Wires clicks, hover, and keys to the puzzle, repaints the scene every
// frame, and renders the DOM (dialogue, choices, pages, pocket) from state.
import { applyClick, createGameState, MISSING_WORDS, pageRoom, resetGame } from "./puzzle.js";
import { showDialogue } from "./dialogue.js";
import { renderChoices } from "./choices.js";
import { ivoAloud, objectiveText, nextRequiredPage, rememberAloud, roomName } from "./memory.js";
import { renderInventory } from "./inventory.js";
import { attachHotspotHover, hoverOff } from "./hotspots.js";
import { paintScene } from "./scene.js";
import { stateForShot } from "./shots.js";
import { setAnimTime } from "./anim.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const stage = document.getElementById("stage");

const params = new URLSearchParams(window.location.search);
const shotName = params.get("shot");
// Shot mode freezes every animation: CSS motion off, canvas timer at 0.
if (shotName) document.documentElement.classList.add("shot-mode");
let state = shotName ? stateForShot(shotName) : createGameState();

// Room each DOM hotspot belongs to: hidden in the other rooms.
const HOTSPOT_ROOMS = {
  "hot-ink": "workshop",
  "hot-press": "loft",
  "hot-ana": "workshop",
  "hot-window": "workshop",
  "hot-stand": "workshop",
  "hot-ivo": "inkstore",
  "hot-spool": "inkstore",
  "hot-jars": "inkstore",
  "hot-brush": "inkstore",
  "hot-keyhook": "inkstore",
  "hot-roofwin": "loft",
  "hot-crate": "loft",
  "hot-door": "loft",
  "hot-inkwell": "loft",
};

/** Push the whole state into the DOM: dialogue, choices, pages, pocket. */
function render() {
  showDialogue(state.dialogueId);
  document.getElementById("speakerTag").textContent = state.room === "inkstore" ? "IVO" : "ANA";
  renderChoices(state, render);
  stage.dataset.stage = state.stage;
  stage.dataset.room = state.room;
  document.getElementById("objective").textContent = objectiveText(state);
  document.getElementById("anaBubble").textContent = "ANA \u2014 " + rememberAloud(state);
  document.getElementById("ivoBubble").textContent = "IVO \u2014 " + ivoAloud(state);
  // On the cover the verb rides on the page tag itself, so no floating
  // chip is needed there: "TORN PAGE · READ" is one block, not two.
  const tag = document.querySelector("#page-river .pageTag");
  if (tag) tag.textContent = state.tagVerb ? "TORN PAGE \u00b7 " + state.tagVerb : "TORN PAGE";
  document.getElementById("stamp1").hidden = !state.mended.river || state.stage === "S4" || state.room === "inkstore";
  document.getElementById("stamp2").hidden = !state.mended.bridge || state.stage === "S4" || state.room === "inkstore";
  renderInventory(state);
  const next = nextRequiredPage(state);
  for (const page of ["river", "bridge", "bell"]) {
    const el = document.getElementById("page-" + page);
    el.classList.toggle("mended", state.mended[page]);
    el.classList.toggle("held", state.held === page);
    el.classList.toggle("hovered", state.hover === "page-" + page);
    // Only the page the story calls for shows, and only in its own
    // room: the rest wait, folded shut, in the torn stack by the press.
    // A held page waits too while the player walks to another room.
    const wrongRoom = pageRoom(page) !== state.room;
    el.classList.toggle("stacked", wrongRoom || (state.held !== page && (state.mended[page] || page !== next)));
    document.getElementById("stack-" + page).style.display = state.mended[page] && state.room === "workshop" ? "block" : "none";
    const word = el.querySelector(".blank, .filledWord");
    if (word) {
      if (state.written[page]) {
        word.textContent = MISSING_WORDS[page];
        word.className = "filledWord";
      } else {
        word.textContent = "____";
        word.className = "blank";
      }
    }
  }
  for (const [id, room] of Object.entries(HOTSPOT_ROOMS)) {
    const el = document.getElementById(id);
    el.style.display = room === state.room ? "" : "none";
    el.classList.toggle("hovered", state.hover === el.dataset.hot);
  }
  document.getElementById("anaBubble").style.display = state.room === "workshop" ? "" : "none";
  document.getElementById("ivoBubble").style.display = state.room === "inkstore" ? "" : "none";
  for (const room of ["workshop", "inkstore", "loft"]) {
    const tab = document.getElementById("tab-" + room);
    tab.classList.toggle("active", state.room === room);
    tab.classList.toggle("locked", room === "loft" && !state.hasKey);
    tab.textContent = room === "loft" && !state.hasKey ? "LOFT \u00b7 LOCKED" : roomName(room);
  }
  document.getElementById("navPrev").style.visibility = state.room === "workshop" ? "hidden" : "visible";
  document.getElementById("navNext").style.visibility = state.room === "loft" ? "hidden" : "visible";
  const tooltip = document.getElementById("tooltip");
  if (state.tooltipText) {
    tooltip.hidden = false;
    tooltip.textContent = state.tooltipText;
    tooltip.style.left = state.tooltipX + "px";
    tooltip.style.top = state.tooltipY + "px";
  } else {
    tooltip.hidden = true;
  }
  const cursor = document.getElementById("cursorLabel");
  if (state.cursorText) {
    cursor.hidden = false;
    cursor.textContent = state.cursorText;
    cursor.style.left = state.cursorX + "px";
    cursor.style.top = state.cursorY + "px";
  } else {
    cursor.hidden = true;
  }
  document.getElementById("bookOverlay").hidden = state.stage !== "S4";
}

/** One click: run the puzzle, shake a wrong page, then re-render. */
function clickTarget(target) {
  applyClick(state, target);
  render();
  if (state.shakePage) {
    const page = state.shakePage;
    const el = document.getElementById("page-" + page);
    el.classList.add("shake");
    state.shakePage = null;
    window.setTimeout(() => el.classList.remove("shake"), 500);
  }
  if (state.pressBounce) {
    window.setTimeout(() => { state.pressBounce = false; }, 450);
  }
}

function bindClicks() {
  for (const page of ["river", "bridge", "bell"]) {
    document.getElementById("page-" + page).addEventListener("click", () => clickTarget("page-" + page));
    document.getElementById("stack-" + page).addEventListener("click", () => clickTarget("page-" + page));
  }
  for (const hot of ["ink", "inkwell", "press", "ana", "ivo", "spool", "keyhook", "jars", "brush", "window", "stand", "roofwin", "crate", "door"]) {
    document.getElementById("hot-" + hot).addEventListener("click", () => clickTarget(hot));
  }
  document.getElementById("inv-folder").addEventListener("click", () => {
    state.selectedTool = "folder";
    clickTarget("folder");
  });
  document.getElementById("inv-ink").addEventListener("click", () => {
    state.selectedTool = "ink";
    clickTarget("ink");
  });
  document.getElementById("inv-ribbon").addEventListener("click", () => {
    state.selectedTool = "ribbon";
    clickTarget("ribbon");
  });
  document.getElementById("inv-key").addEventListener("click", () => {
    state.selectedTool = "key";
    clickTarget("key");
  });
  document.getElementById("bookOverlay").addEventListener("click", () => clickTarget("book"));
  for (const room of ["workshop", "inkstore", "loft"]) {
    document.getElementById("tab-" + room).addEventListener("click", () => clickTarget("nav-" + room));
  }
  document.getElementById("navPrev").addEventListener("click", () => clickTarget("nav-prev"));
  document.getElementById("navNext").addEventListener("click", () => clickTarget("nav-next"));
  stage.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const el = event.target.closest("[data-hot], .page, .stackZone");
    if (!el) return;
    event.preventDefault();
    if (el.classList.contains("page") || el.classList.contains("stackZone")) clickTarget("page-" + el.dataset.page);
    else clickTarget(el.dataset.hot);
  });
  stage.addEventListener("mouseleave", () => { hoverOff(state); render(); });
}

function loop() {
  // Live play: the timer runs, so dust drifts, the glow breathes, Ana
  // blinks. Shot mode: the timer stays at 0, so the frame is fixed.
  setAnimTime(shotName ? 0 : performance.now() / 1000);
  paintScene(ctx, state);
  window.requestAnimationFrame(loop);
}

bindClicks();
attachHotspotHover(state, render);
render();
loop();
window.__shotReady = true;
window.__gameState = state;
window.__resetGame = () => { resetGame(state); render(); };
