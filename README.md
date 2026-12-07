# MEND THE TORN STORY

[![MEND THE TORN STORY](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)

**A bookbinder restores a torn storybook, one page at a time, in the order the story itself demands.**

Old Ana keeps a workshop of paper, ink, and a binding press. A storybook has come apart into three torn pages. The reader arrives soon, and the story only holds together in its own order.

## How to play

- **Read the page.** The river page waits on the desk, big and torn. The other two pages wait folded shut in the torn stack by the press — lift a page in its turn and its closing line prints the rule: first the river, then the bridge, then the bell. Click a page out of order and Ana tells you why it is not its turn yet.
- **Mend one page in three clicks.** Lift the page, dip the pen in the ink pot to write its missing word, then smooth it flat with the bone folder. The page earns its big gold MENDED stamp and joins the stack by the press.
- **Ana remembers.** Her words change after each page you mend, her bubble says it aloud, and the thin ledger on the desk front keeps it in a full sentence: ANA REMEMBERS: river ✓, then bridge ✓, then bell ✓.
- **Close the press.** When all three pages are mended, click the binding press. The book rises again, whole, and the story holds together.

## The game

- One painted workshop scene, drawn in code: a cool blue window with a sunbeam across the desk, Ana big at her desk in her round apron, one large torn page, a torn stack, an ink pot, and the binding press. The room warms as you mend, until it turns gold.
- Three hotspots that answer at once: the torn page, the ink pot, the binding press — each with a gold glow and a label tied to it by a line, plus Ana herself, who talks back. The cursor names what each one does: READ, DIP, PRESS, TALK, SMOOTH.
- A POCKET strip with two tools: BONE FOLDER and POT OF INK.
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
- `game/js/memory.js` — the desk ledger, what Ana remembers
- `game/js/puzzle.js` — the mend ritual, states S0 to S4
- `game/js/cursor.js` — cursor labels and tooltips
- `game/js/ending.js` — the golden room and the pages flying home
- `game/js/shots.js` — deterministic `?shot=` states for screenshots
- `main.ts` — the hand-in program
- `vendor/makefun-game.ts` — the kit library, unchanged
- `screenshots/` — four renders of the game: cover, hotspot, memory, solved
