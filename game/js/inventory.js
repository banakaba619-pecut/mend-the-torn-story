// inventory.js — the POCKET strip: two tools, one selected at a time.
import { inkMeterText } from "./memory.js";

/** Refresh the strip and the ink meter from the state. */
export function renderInventory(state) {
  const folder = document.getElementById("inv-folder");
  const ink = document.getElementById("inv-ink");
  folder.classList.toggle("selected", state.selectedTool === "folder");
  ink.classList.toggle("selected", state.selectedTool === "ink");
  document.getElementById("inkMeter").textContent = inkMeterText(state);
}
