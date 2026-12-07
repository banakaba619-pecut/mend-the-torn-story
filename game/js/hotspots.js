// hotspots.js — hover behaviour: glow, tooltip, and cursor label per target.
import { cursorLabelFor, tooltipFor } from "./cursor.js";

const TOOLTIP_SPOTS = {
  "page-river": [500, 130],
  "page-bridge": [500, 120],
  "page-bell": [420, 120],
  "ink": [260, 380],
  "inkwell": [420, 300],
  "press": [900, 300],
  "ana": [420, 180],
  "ivo": [820, 180],
  "spool": [560, 380],
  "keyhook": [820, 180],
  "jars": [120, 300],
  "brush": [680, 420],
  "window": [280, 220],
  "stand": [980, 320],
  "roofwin": [400, 210],
  "crate": [300, 420],
  "door": [1000, 300],
};

/** Show the hover state for a target: label, tooltip, and glow. */
export function hoverOn(state, target) {
  state.hover = target;
  state.cursorText = cursorLabelFor(target);
  const tip = tooltipFor(target);
  if (tip && TOOLTIP_SPOTS[target]) {
    state.tooltipText = tip;
    state.tooltipX = TOOLTIP_SPOTS[target][0];
    state.tooltipY = TOOLTIP_SPOTS[target][1];
  } else {
    state.tooltipText = null;
  }
}

/** Clear every hover state. */
export function hoverOff(state) {
  state.hover = null;
  state.cursorText = "";
  state.tooltipText = null;
}

/** Attach hover listeners to every clickable element in the stage. */
export function attachHotspotHover(state, refresh) {
  const stage = document.getElementById("stage");
  stage.addEventListener("mouseover", (event) => {
    const el = event.target.closest("[data-hot], .page, .invItem, #bookOverlay, .stackZone, .navTab, .navArrow");
    if (!el) return;
    if (el.classList.contains("stackZone")) {
      state.hover = "page-" + el.dataset.page;
      state.cursorText = "READ";
      state.tooltipText = null;
    } else if (el.classList.contains("invItem")) {
      const map = { "inv-folder": "folder", "inv-ribbon": "ribbon", "inv-key": "key" };
      state.hover = map[el.id] || "ink";
      state.cursorText = cursorLabelFor(state.hover);
      state.tooltipText = null;
    } else if (el.id === "bookOverlay") {
      state.hover = "book";
      state.cursorText = "READ";
      state.tooltipText = null;
    } else if (el.classList.contains("navTab")) {
      state.hover = null;
      state.cursorText = "";
      state.tooltipText = null;
    } else if (el.classList.contains("navArrow")) {
      state.hover = null;
      state.cursorText = "";
      state.tooltipText = null;
    } else if (el.classList.contains("page")) {
      hoverOn(state, "page-" + el.dataset.page);
    } else {
      hoverOn(state, el.dataset.hot);
    }
    refresh();
  });
  stage.addEventListener("mouseout", (event) => {
    const el = event.target.closest("[data-hot], .page, .invItem, #bookOverlay, .stackZone, .navTab, .navArrow");
    if (!el) return;
    if (el.contains(event.relatedTarget)) return;
    hoverOff(state);
    refresh();
  });
  stage.addEventListener("mousemove", (event) => {
    const rect = stage.getBoundingClientRect();
    state.cursorX = Math.round(event.clientX - rect.left);
    state.cursorY = Math.round(event.clientY - rect.top);
    refresh();
  });
}
