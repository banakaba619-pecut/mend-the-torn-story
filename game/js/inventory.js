// inventory.js — the POCKET strip: two tools from the start, and a third
// keepsake that joins them mid-game, once the bridge page is mended.
// The ribbon is real game state (it appears and hides with the mend
// count), not decoration: it is hidden at S0/S1 and shown at S2 and on.
import { inkMeterText, mendedCount } from "./memory.js";

/** Refresh the strip and the ink count from the state. */
export function renderInventory(state) {
  const folder = document.getElementById("inv-folder");
  const ink = document.getElementById("inv-ink");
  const ribbon = document.getElementById("inv-ribbon");
  folder.classList.toggle("selected", state.selectedTool === "folder");
  ink.classList.toggle("selected", state.selectedTool === "ink");
  ribbon.classList.toggle("selected", state.selectedTool === "ribbon");
  ribbon.hidden = mendedCount(state) < 2;
  ink.querySelector(".invName").textContent = "POT OF INK \u00b7 " + inkMeterText(state);
}
