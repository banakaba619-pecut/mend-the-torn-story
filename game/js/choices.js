// choices.js — branching talk. When the player talks to Ana or Ivo,
// a row of visible choices appears above the dialogue box. Each choice
// has its own answer, and the answers change with progress: Ana's
// bridge answer points at the ribbon before it is earned and recalls
// the stones after; Ivo's ribbon and key answers hand the item over
// the first time they are asked. Choices are real play, not decoration.

/**
 * The choices on offer for one speaker, in this state. Each entry is
 * { id, label, dialogueId, grant } where grant names an item the
 * answer hands over ("ribbon" or "key") or null.
 */
export function choicesFor(speaker, state) {
  if (speaker === "ana") {
    return [
      {
        id: "ana-river",
        label: "Ask about the river",
        dialogueId: state.mended.river ? "D-ASK-RIVER-DONE" : "D-ASK-RIVER",
        grant: null,
      },
      {
        id: "ana-bridge",
        label: "Ask about the bridge",
        dialogueId: state.mended.bridge ? "D-ASK-BRIDGE-DONE" : "D-ASK-BRIDGE",
        grant: null,
      },
      {
        id: "ana-reader",
        label: "Ask about the reader",
        dialogueId: state.stage === "S4" ? "D-ASK-READER-DONE" : "D-ASK-READER",
        grant: null,
      },
    ];
  }
  if (speaker === "ivo") {
    const ribbonReady = state.mended.river && !state.hasRibbon;
    return [
      {
        id: "ivo-ribbon",
        label: "Ask about the ribbon",
        dialogueId: !state.mended.river
          ? "D-IVO-RIBBON-EARLY"
          : state.hasRibbon ? "D-IVO-RIBBON-HAVE" : "D-IVO-RIBBON-GIVE",
        grant: ribbonReady ? "ribbon" : null,
      },
      {
        id: "ivo-ink",
        label: "Ask about the ink",
        dialogueId: "D-IVO-INK",
        grant: null,
      },
      {
        id: "ivo-key",
        label: "Ask about the brass key",
        dialogueId: state.hasKey ? "D-IVO-KEY-HAVE" : "D-IVO-KEY-GIVE",
        grant: state.hasKey ? null : "key",
      },
    ];
  }
  return [];
}

/** Answer one choice: set the dialogue, hand over any granted item. */
export function applyChoice(state, choiceId) {
  const speaker = state.choiceSet;
  if (!speaker) return;
  const choice = choicesFor(speaker, state).find((c) => c.id === choiceId);
  if (!choice) return;
  if (choice.grant === "ribbon") state.hasRibbon = true;
  if (choice.grant === "key") state.hasKey = true;
  state.dialogueId = choice.dialogueId;
}

/** Render the choice row for the current speaker, or hide it. */
export function renderChoices(state, refresh) {
  const box = document.getElementById("choices");
  box.textContent = "";
  if (!state.choiceSet) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  const speakerName = state.choiceSet === "ana" ? "ANA" : "IVO";
  const tag = document.createElement("span");
  tag.className = "choiceTag";
  tag.textContent = speakerName + " \u2014 ASK:";
  box.appendChild(tag);
  for (const choice of choicesFor(state.choiceSet, state)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choiceBtn";
    btn.dataset.choice = choice.id;
    btn.textContent = choice.label;
    btn.addEventListener("click", () => {
      applyChoice(state, choice.id);
      refresh();
    });
    box.appendChild(btn);
  }
}
