// main.js — boot and loop for MEND THE TORN STORY.
// Wires clicks, hover, and keys to the puzzle, repaints the scene every
// frame, and renders the DOM (dialogue, ledger, pages, pocket) from state.
import { applyClick, createGameState, MISSING_WORDS, resetGame } from "./puzzle.js";
import { showDialogue } from "./dialogue.js";
import { objectiveText, nextRequiredPage, rememberAloud } from "./memory.js";
import { renderInventory } from "./inventory.js";
import { attachHotspotHover, hoverOff } from "./hotspots.js";
import { paintScene } from "./scene.js";
import { stateForShot } from "./shots.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const stage = document.getElementById("stage");

const params = new URLSearchParams(window.location.search);
const shotName = params.get("shot");
let state = shotName ? stateForShot(shotName) : createGameState();

/** Push the whole state into the DOM: dialogue, ledger, pages, pocket. */
function render() {
  showDialogue(state.dialogueId);
  stage.dataset.stage = state.stage;
  document.getElementById("objective").textContent = objectiveText(state);
  document.getElementById("anaBubble").textContent = "ANA \u2014 " + rememberAloud(state);
  // On the cover the verb rides on the page tag itself, so no floating
  // chip is needed there: "TORN PAGE · READ" is one block, not two.
  const tag = document.querySelector("#page-river .pageTag");
  if (tag) tag.textContent = state.tagVerb ? "TORN PAGE \u00b7 " + state.tagVerb : "TORN PAGE";
  document.getElementById("stamp1").hidden = !state.mended.river || state.stage === "S4";
  document.getElementById("stamp2").hidden = !state.mended.bridge || state.stage === "S4";
  renderInventory(state);
  const next = nextRequiredPage(state);
  for (const page of ["river", "bridge", "bell"]) {
    const el = document.getElementById("page-" + page);
    el.classList.toggle("mended", state.mended[page]);
    el.classList.toggle("held", state.held === page);
    el.classList.toggle("hovered", state.hover === "page-" + page);
    // Only the page the story calls for shows: the rest wait, folded
    // shut, in the torn stack by the press.
    el.classList.toggle("stacked", state.held !== page && (state.mended[page] || page !== next));
    document.getElementById("stack-" + page).style.display = state.mended[page] ? "block" : "none";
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
  for (const hot of ["ink", "press", "ana"]) {
    document.getElementById("hot-" + hot).classList.toggle("hovered", state.hover === hot);
  }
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
  for (const hot of ["ink", "press", "ana"]) {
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
  document.getElementById("bookOverlay").addEventListener("click", () => clickTarget("book"));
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
