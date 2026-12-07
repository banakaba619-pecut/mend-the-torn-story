// inventory.js — the POCKET strip: two tools from the start, and two
// keepsakes that join them as the chain spreads across rooms: the silk
// ribbon from Ivo once the river page is mended, and the brass key
// from its hook in the ink store, which opens the loft door. Four
// items at most, and the strip shows only what the player carries.
import { inkMeterText } from "./memory.js";

/** Refresh the strip and the ink count from the state. */
export function renderInventory(state) {
  const folder = document.getElementById("inv-folder");
  const ink = document.getElementById("inv-ink");
  const ribbon = document.getElementById("inv-ribbon");
  const key = document.getElementById("inv-key");
  folder.classList.toggle("selected", state.selectedTool === "folder");
  ink.classList.toggle("selected", state.selectedTool === "ink");
  ribbon.classList.toggle("selected", state.selectedTool === "ribbon");
  key.classList.toggle("selected", state.selectedTool === "key");
  ribbon.hidden = !state.hasRibbon;
  key.hidden = !state.hasKey;
  ink.querySelector(".invName").textContent = "POT OF INK \u00b7 " + inkMeterText(state);
}
