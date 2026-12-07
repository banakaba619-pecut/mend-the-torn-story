// dialogue.js — every line Ana speaks. Text comes from the content spec, verbatim.
export const DIALOGUE = {
  "D-INTRO": ["A story knows its own order.", "The river first \u2014 ask the page, not me."],
  "D-RIVER": ["You mended the river page.", "Two to go \u2014 the bridge is next, the story says so."],
  "D-BRIDGE": ["You mended the bridge page too.", "One to go \u2014 the bell comes after the bridge."],
  "D-WRONG-RIVER": ["Not yet. The river comes first \u2014", "read the rule on the page."],
  "D-WRONG-BRIDGE": ["Not yet. The bridge comes before the bell."],
  "D-PRESS-EARLY": ["Three pages first.", "The press waits for the whole story."],
  "D-INK-NOPAGE": ["Hold a page first, then I dip the pen."],
  "D-FOLDER-NOPAGE": ["Nothing to smooth yet. Lift a page first."],
  "D-FOLDER-NOINK": ["Ink first, then smooth. The word comes before the fold."],
  "D-DONE-RIVER": ["The river page is mended.", "It waits in the press."],
  "D-DONE-BRIDGE": ["The bridge page is mended.", "It waits in the press."],
  "D-DONE-BELL": ["The bell page is mended.", "It waits in the press."],
  "D-ALL-MENDED": ["All three pages are mended.", "Close the press."],
  "D-RIBBON": ["A silk ribbon, for the story's end.", "Ana pressed it into your hand herself."],
  "D-END": ["There \u2014 the story holds together again.", "You did it, dear reader."],
};

export const DONE_DIALOGUE = {
  river: "D-DONE-RIVER",
  bridge: "D-DONE-BRIDGE",
  bell: "D-DONE-BELL",
};

/** The dialogue Ana repeats when clicked, for each stage of the game. */
export function stageDialogueId(stage) {
  if (stage === "S1") return "D-RIVER";
  if (stage === "S2") return "D-BRIDGE";
  if (stage === "S3") return "D-ALL-MENDED";
  if (stage === "S4") return "D-END";
  return "D-INTRO";
}

/** Write a dialogue entry into the panel: one span per line. */
export function showDialogue(dialogueId) {
  const lines = DIALOGUE[dialogueId] || DIALOGUE["D-INTRO"];
  const box = document.getElementById("dialogueLines");
  box.textContent = "";
  for (const line of lines) {
    const span = document.createElement("span");
    span.className = "dlgLine";
    span.textContent = line;
    box.appendChild(span);
  }
}
