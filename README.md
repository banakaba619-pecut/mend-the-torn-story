# MEND THE TORN STORY

[![MEND THE TORN STORY](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)

**A bookbinder restores a torn storybook, one page at a time, in the order the story itself demands.**

Old Ana keeps a workshop of paper, ink, and a binding press. A storybook has come apart into three torn pages. The reader arrives soon, and the story only holds together in its own order.

## How to play

- **Read the page.** Every torn page prints the rule at its foot: first the river, then the bridge, then the bell. Click a page out of order and Ana tells you why it is not its turn yet.
- **Mend one page in three clicks.** Lift the page, dip the pen in the ink pot to write its missing word, then smooth it flat with the bone folder. The page earns its MENDED stamp and joins the stack by the press.
- **Ana remembers.** Her words change after each page you mend, and the ledger on the desk front keeps the count: MENDED 0/3 up to 3/3, with each page she recalls.
- **Close the press.** When all three pages are mended, click the binding press. The book rises again, whole, and the story holds together.

## The game

- One painted workshop scene, drawn in code: cool blue window panes, a wooden desk, Ana in her round apron, three torn pages, an ink pot, and the binding press.
- Three hotspots that answer at once: the torn page, the ink pot, the binding press. The cursor names what each one does: READ, DIP, BIND, TALK, SMOOTH.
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
- `game/js/shots.js` — deterministic `?shot=` states for screenshots
- `main.ts` — the hand-in program
- `vendor/makefun-game.ts` — the kit library, unchanged
- `screenshots/` — four renders of the game: cover, hotspot, memory, solved
