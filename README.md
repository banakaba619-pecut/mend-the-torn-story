# MEND THE TORN STORY

[![MEND THE TORN STORY](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/banakaba619-pecut/mend-the-torn-story/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)

**A bookbinder restores a torn storybook, one page at a time, in the order the story itself demands — across three rooms.**

Old Ana keeps a workshop of paper, ink, and a binding press. A storybook has come apart into three torn pages. The reader arrives soon, and the story only holds together in its own order. The mend spreads across three rooms: Ana's workshop, Ivo's ink store, and the loft where the big press stands under a round roof window.

## How to play

- **Walk between three rooms.** The titlebar names them — WORKSHOP, INK STORE, LOFT — with edge arrows that walk in order. Each room has its own palette, focal point, and warm source: cool teal day at Ana's bench, deep green shelves and a red silk spool at Ivo's, warm brown beams and the big press in the loft.
- **Read the page.** The river page waits on the desk, big and torn, its river world painted inside it — blue water, green banks, warm bread at dawn. The other two pages wait folded shut in the torn stack — lift a page in its turn and its closing line prints the rule: first the river, then the bridge, then the bell. Each page carries its own painted world: the river in blue, the stone bridge in green, the bell square in amber. Click a page out of order and Ana tells you why it is not its turn yet.
- **Mend one page in three clicks.** Lift the page, dip the pen in the ink pot to write its missing word, then smooth it flat with the bone folder. The page earns its big gold MENDED stamp and joins the stack by the press.
- **The chain spreads across rooms.** The bridge page needs a silk ribbon first — ask Ivo in the ink store, or take a spool, and the ribbon joins your pocket. The loft door needs a brass key from its hook in the ink store. The bell page waits in the loft itself, on the table by the big press, and the press only binds the story there.
- **Talk, and choose what to ask.** Click Ana or Ivo and three visible questions appear — ask about the river, the bridge, the reader; ask about the ribbon, the ink, the brass key. Each answer changes with progress, and Ivo's ribbon and key answers hand the item over the first time they are asked.
- **Ana remembers, and so does Ivo.** Her words change after each page you mend, her bubble says it aloud — "ANA — I remember the river!" — and the titlebar always shows the next thing to do: MEND THE RIVER PAGE, then the bridge, then the bell, until THE STORY IS WHOLE.
- **Close the press.** When all three pages are mended, climb to the loft and click the binding press. The book rises again, whole, the room turns gold — and the door stands open: the reader has arrived.

## The game

- Three painted rooms, drawn in code: the workshop (a dark teal wall with a cool blue window and a sunbeam across the desk, Ana big at her desk in her tapered apron and dark shawl, one large torn page with its world painted inside it, a torn stack, an ink pot, an empty press stand, and a shut door); the ink store (deep green walls, three shelves of ink jars in every shade, a round amber window, a table with a red silk spool and a brush, a brass key on its hook, and Ivo the ink-maker in his green apron and flat cap); the loft (warm brown beams, a big round roof window pouring the day onto the press, the big binding press with its long yellow lever, a crate of offcuts, and the reader's door). The rooms warm as you mend — teal day, warm corner, amber dusk with the window glow dominant — until the loft turns gold, the door opens, and the reader arrives.
- Four to eight labelled hotspots per room that answer at once: the torn page, the ink pot, the binding press, the ribbon spool, the brass key, the ink jars, the brush, the window, the crate, the reader's door — each with a gold glow and a label tied to it by a line, plus Ana and Ivo themselves, who talk back (their bubbles name them: "ANA — Ask me!", "IVO — Ask me about ink!"). The cursor names what each one does: READ, DIP, PRESS, TALK, SMOOTH, TAKE, LOOK, KEEP.
- A POCKET strip with two tools from the start — BONE FOLDER and POT OF INK (with its ink count, 3/3 down to EMPTY) — a SILK RIBBON that joins them once the river page is mended, and a BRASS KEY from the ink store that opens the loft door.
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
- `game/css/style.css` — room palettes and layout
- `game/js/main.js` — boot, loop, clicks, keys
- `game/js/scene.js` — paints the three rooms
- `game/js/character.js` — draws Ana and Ivo
- `game/js/hotspots.js` — hover, tooltip, cursor label
- `game/js/dialogue.js` — every line Ana and Ivo speak
- `game/js/choices.js` — branching talk: visible questions, answers, grants
- `game/js/inventory.js` — the POCKET strip and ink meter
- `game/js/memory.js` — the titlebar objective, what Ana and Ivo remember
- `game/js/puzzle.js` — the mend ritual, states S0 to S4, room gates
- `game/js/cursor.js` — cursor labels and tooltips
- `game/js/ending.js` — the golden room, the pages flying home, the reader at the door
- `game/js/shots.js` — deterministic `?shot=` states for screenshots
- `main.ts` — the hand-in program
- `vendor/makefun-game.ts` — the kit library, unchanged
- `screenshots/` — four renders of the game: cover, hotspot, memory, solved
