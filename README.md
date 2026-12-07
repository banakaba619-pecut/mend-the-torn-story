# MEND THE TORN STORY

[![MEND THE TORN STORY](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)

**A bookbinder restores a torn storybook, one page at a time, in the order the story itself demands.**

Old Ana keeps a workshop of paper, ink, and a binding press. A storybook has come apart into three torn pages. The reader arrives soon, and the story only holds together in its own order.

## How to play

- **Read the page.** The river page waits on the desk, big and torn, its river world painted inside it — blue water, green banks, warm bread at dawn. The other two pages wait folded shut in the torn stack by the press — lift a page in its turn and its closing line prints the rule: first the river, then the bridge, then the bell. Each page carries its own painted world: the river in blue, the stone bridge in green, the bell square in amber. Click a page out of order and Ana tells you why it is not its turn yet.
- **Mend one page in three clicks.** Lift the page, dip the pen in the ink pot to write its missing word, then smooth it flat with the bone folder. The page earns its big gold MENDED stamp and joins the stack by the press.
- **Ana remembers.** Her words change after each page you mend, her bubble says it aloud — "ANA — I remember the river!" — and the titlebar always shows the next thing to do: MEND THE RIVER PAGE, then the bridge, then the bell, until THE STORY IS WHOLE.
- **A ribbon, mid-game.** Once the bridge page is mended, Ana presses a silk ribbon bookmark into your hand — a third pocket item, there to keep for the story's end.
- **Close the press.** When all three pages are mended, click the binding press. The book rises again, whole, the room turns gold — and the door stands open: the reader has arrived.

## The game

- One painted workshop scene, drawn in code: a dark teal wall with a cool blue window and a sunbeam across the desk, Ana big at her desk in her tapered apron and dark shawl, one large torn page with its world painted inside it, a torn stack, an ink pot, the binding press, and a shut door on the right wall. The room darkens and warms as you mend — teal day, warm corner, amber dusk with the window light dominant — until it turns gold, the door opens, and the reader arrives.
- Three hotspots that answer at once: the torn page, the ink pot, the binding press — each with a gold glow and a label tied to it by a line, plus Ana herself, who talks back (her bubble names her: "ANA — Ask me!"). The cursor names what each one does: READ, DIP, PRESS, TALK, SMOOTH.
- A POCKET strip with two tools from the start — BONE FOLDER and POT OF INK (with its ink count, 3/3 down to EMPTY) — and a SILK RIBBON that joins them once the bridge page is mended.
- A story-driven puzzle: the order comes from the story text, never from combining items. Every wrong click is a scolding with zero penalty — try again at once.
- No network, no outside files: open `game/index.html` in a desktop browser and play.

## Run it

```sh
# serve the game folder, then open http://localhost:8080
node serve.ts
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` into the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`. It writes only inside the output directory and produces byte-identical output on every run.

## Files

- `game/index.html` — the page
- `game/css/style.css` — workshop palette and layout
- `game/js/main.js` — boot, loop, clicks, keys
- `game/js/scene.js` — paints the workshop
- `game/js/character.js` — draws Ana
- `game/js/hotspots.js` — hover, tooltip, cursor label
- `game/js/dialogue.js` — every line Ana speaks
- `game/js/inventory.js` — the POCKET strip and ink meter
- `game/js/memory.js` — the titlebar objective, what Ana remembers
- `game/js/puzzle.js` — the mend ritual, states S0 to S4
- `game/js/cursor.js` — cursor labels and tooltips
- `game/js/ending.js` — the golden room, the pages flying home, the reader at the door
- `game/js/shots.js` — deterministic `?shot=` states for screenshots
- `main.ts` — the hand-in program
- `vendor/makefun-game.ts` — the kit library, unchanged
- `screenshots/` — four renders of the game: cover, hotspot, memory, solved
