// dialogue.js — every line Ana and Ivo speak. Text comes from the content spec, verbatim.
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
  // --- v3: branching talk with Ana ---
  "D-ASK-RIVER": ["The river page? Cold and clear, the story says.", "A girl crossed it each dawn with warm bread."],
  "D-ASK-RIVER-DONE": ["The river page is mended and safe.", "I remember every word of it."],
  "D-ASK-BRIDGE": ["The bridge page needs a silk ribbon first.", "Ivo keeps the spools in the ink store \u2014 go and ask him."],
  "D-ASK-BRIDGE-DONE": ["The bridge page is mended and safe.", "The bell page waits in the loft, by the big press."],
  "D-ASK-READER": ["The reader comes when the story is whole.", "Three pages mended, then the press, then the door."],
  "D-ASK-READER-DONE": ["The reader is here, in the doorway.", "The story holds together again."],
  "D-NEED-RIBBON": ["Not yet. The bridge page needs a silk ribbon.", "Ivo has the spools, in the ink store."],
  "D-BELL-LOFT": ["The bell page waits in the loft, by the press.", "Take the brass key and climb up to it."],
  "D-LOCKED": ["The loft door is locked.", "A brass key hangs on a hook in the ink store."],
  "D-LOFT": ["The big press stands here, under the roof window.", "The bell page waits on the table beside it."],
  // --- v3: Ivo, the ink-maker ---
  "D-IVO-TALK": ["Ink, ribbon, and keys \u2014 that is my whole trade.", "Ask me, and I will answer plain."],
  "D-IVO-RIBBON-EARLY": ["A ribbon? Mend the river page first.", "Ana sends the order, and I keep it."],
  "D-IVO-RIBBON-GIVE": ["Here \u2014 a silk ribbon, red as sealing wax.", "The bridge page will hold its fold with this."],
  "D-IVO-RIBBON-HAVE": ["You carry my ribbon already.", "Treat it kindly; silk remembers every crease."],
  "D-IVO-INK": ["My ink is blue as a deep river pool.", "Three pages, three dips \u2014 no more, no less."],
  "D-IVO-KEY-GIVE": ["Take the brass key, then.", "The loft press has waited long enough."],
  "D-IVO-KEY-HAVE": ["The brass key is yours already.", "The loft door will open for it."],
  "D-KEY-TAKE": ["A brass key, warm from the hook.", "It opens the loft door."],
  "D-KEY-HAVE": ["The brass key opens the loft door.", "Up the stairs, to the big press."],
  // --- v3: flavor spots ---
  "D-FLAVOR-WINDOW": ["The window looks over the yard.", "Cold blue day, warm bread, and a story to mend."],
  "D-FLAVOR-STAND": ["The old press stand, empty now.", "The big press stands in the loft, under the roof window."],
  "D-FLAVOR-JARS": ["Jars of ink in every shade Ivo can grind.", "Blue is the one the story asks for."],
  "D-FLAVOR-BRUSH": ["A brush, stiff with dried ink.", "Ivo cleans it each dusk and forgets by dawn."],
  "D-FLAVOR-ROOFWIN": ["The roof window pours the day onto the press.", "Dust drifts in it like slow snow."],
  "D-FLAVOR-CRATE": ["A crate of offcuts and torn ends.", "Every book Ana ever saved began in a crate like this."],
  "D-FLAVOR-DOOR": ["The reader's door, shut for now.", "It opens when the story is whole."],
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
