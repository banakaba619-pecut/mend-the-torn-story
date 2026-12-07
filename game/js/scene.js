// scene.js — paints three rooms, each with its own palette, focal
// point, and warm source, so the four shots read as a journey at
// thumbnail size: the workshop (cool teal day, Ana at her bench), the
// ink store (deep green shelves, Ivo, a red silk spool, a round amber
// window), and the loft (warm brown beams, a big round roof window,
// the big press, the reader's door). The room warms as the story is
// mended, and turns gold at the end. All art is drawn, no images.
import { drawAna, drawIvo } from "./character.js";
import { paintEnding } from "./ending.js";
import { PAGE_ORDER } from "./memory.js";

// One base palette per room. The wall colour is the room's identity:
// teal for the workshop, deep green for the ink store, warm brown
// for the loft.
const ROOM_BASE = {
  workshop: { wall: "#23484c", trim: "#1a363a", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#9dbedb", "#7fa8cc", "#b8d2e8", "#8fb4d4"], beam: "rgba(190, 220, 240, 0.40)", beamCore: "rgba(220, 238, 250, 0.45)" },
  inkstore: { wall: "#1e3a2e", trim: "#142a20", frame: "#4a3220", desk: "#5d4630", deskTop: "#6e5238", panes: ["#ffd97a", "#f7b84e", "#ffe9a8", "#f2a93e"], beam: "rgba(255, 200, 110, 0.55)", beamCore: "rgba(255, 232, 170, 0.5)" },
  loft: { wall: "#4a3822", trim: "#372a18", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#ffd97a", "#f7b84e", "#ffe9a8", "#f2a93e"], beam: "rgba(255, 200, 110, 0.62)", beamCore: "rgba(255, 232, 170, 0.55)" },
};

// Warmth grows with the stage, in every room: cool day, one warm
// corner, amber dusk with the glow dominant, deeper dusk, gold.
const STAGE_WARM = {
  S0: { overlay: null, glow: null, glowR: 0, beamWide: false },
  S1: { overlay: "rgba(255, 190, 90, 0.14)", glow: "rgba(255, 210, 120, 0.45)", glowR: 220, beamWide: false },
  S2: { overlay: "rgba(255, 140, 60, 0.16)", glow: "rgba(255, 190, 90, 0.55)", glowR: 300, beamWide: true },
  S3: { overlay: "rgba(255, 170, 70, 0.18)", glow: "rgba(255, 190, 90, 0.50)", glowR: 280, beamWide: true },
  S4: { overlay: null, glow: "rgba(255, 210, 110, 0.45)", glowR: 260, beamWide: true },
};

function paletteFor(room, stage) {
  const base = ROOM_BASE[room] || ROOM_BASE.workshop;
  const warm = STAGE_WARM[stage] || STAGE_WARM.S0;
  return { ...base, ...warm };
}

const MOTES = [
  [150, 240, 3], [240, 290, 2], [340, 330, 3], [450, 380, 2],
  [560, 430, 3], [660, 470, 2], [300, 260, 2], [520, 350, 2],
  [120, 300, 2], [740, 500, 2], [420, 300, 2], [620, 400, 2],
];

const GOLD_MOTES = [
  [300, 200, 3], [500, 160, 2], [700, 220, 3], [900, 180, 2],
  [1100, 260, 3], [200, 320, 2], [420, 300, 2], [820, 340, 2],
];

function paintWall(ctx, pal) {
  ctx.fillStyle = pal.wall;
  ctx.fillRect(0, 0, 1280, 290);
  ctx.fillStyle = pal.trim;
  ctx.fillRect(0, 282, 1280, 8);
}

function paintWindow(ctx, pal) {
  ctx.fillStyle = pal.frame;
  ctx.fillRect(30, 56, 220, 144);
  let i = 0;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      ctx.fillStyle = pal.panes[i % pal.panes.length];
      ctx.fillRect(40 + c * 105, 66 + r * 62, 95, 52);
      i += 1;
    }
  }
  ctx.fillStyle = pal.frame;
  ctx.fillRect(137, 66, 10, 124);
  ctx.fillRect(40, 122, 200, 10);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(22, 200, 236, 12);
  // a small potted plant on the sill
  ctx.fillStyle = "#7a1e1e";
  ctx.fillRect(222, 172, 24, 28);
  ctx.fillStyle = "#4a7a3a";
  ctx.beginPath();
  ctx.arc(234, 168, 13, Math.PI, 0);
  ctx.arc(224, 174, 8, Math.PI, 0);
  ctx.arc(244, 174, 8, Math.PI, 0);
  ctx.fill();
}

// The window's own halo: from S1 on, the glow around the panes is the
// room's dominant warm source, and at dusk it owns the wall.
function paintWindowGlow(ctx, pal, cx, cy) {
  if (!pal.glow) return;
  ctx.save();
  const glow = ctx.createRadialGradient(cx, cy, 20, cx, cy, pal.glowR);
  glow.addColorStop(0, pal.glow);
  glow.addColorStop(1, "rgba(255, 190, 90, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(cx - pal.glowR, cy - pal.glowR, pal.glowR * 2, pal.glowR * 2);
  ctx.restore();
}

// The door on the right wall, shut while the story is torn. It opens in
// the ending, when the reader arrives.
function paintDoor(ctx, warm) {
  ctx.fillStyle = warm ? "#4a3220" : "#3a2a18";
  ctx.fillRect(1148, 62, 106, 228);
  ctx.fillStyle = warm ? "#5d3a1e" : "#4a3220";
  ctx.fillRect(1156, 70, 90, 220);
  ctx.strokeStyle = "#2a1e10";
  ctx.lineWidth = 3;
  ctx.strokeRect(1166, 84, 70, 82);
  ctx.strokeRect(1166, 180, 70, 82);
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(1228, 196, 7, 0, Math.PI * 2);
  ctx.fill();
}

// One diagonal sunbeam from the window down to the hero page, with
// dust motes drifting in it: the room's single source of depth. At dusk
// the beam widens and turns amber, covering half the desk.
function paintSunbeam(ctx, pal, motes) {
  const wide = pal.beamWide;
  ctx.save();
  ctx.fillStyle = pal.beam;
  ctx.beginPath();
  if (wide) {
    ctx.moveTo(40, 212);
    ctx.lineTo(280, 212);
    ctx.lineTo(1020, 520);
    ctx.lineTo(360, 520);
  } else {
    ctx.moveTo(60, 212);
    ctx.lineTo(250, 212);
    ctx.lineTo(830, 520);
    ctx.lineTo(430, 520);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = pal.beamCore;
  ctx.beginPath();
  if (wide) {
    ctx.moveTo(100, 212);
    ctx.lineTo(220, 212);
    ctx.lineTo(780, 520);
    ctx.lineTo(520, 520);
  } else {
    ctx.moveTo(120, 212);
    ctx.lineTo(210, 212);
    ctx.lineTo(640, 520);
    ctx.lineTo(520, 520);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  for (const [x, y, r] of motes) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintDesk(ctx, pal) {
  ctx.fillStyle = pal.desk;
  ctx.fillRect(0, 290, 1280, 276);
  ctx.fillStyle = pal.deskTop;
  ctx.fillRect(0, 290, 1280, 60);
  ctx.strokeStyle = "#6e4525";
  ctx.lineWidth = 2;
  for (let y = 380; y < 520; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(0, 520, 1280, 46);
}

// The ink pot, front-left, big and whole: nothing covers it.
function paintInkPot(ctx) {
  ctx.save();
  ctx.shadowColor = "#c9a227";
  ctx.shadowBlur = 22;
  ctx.strokeStyle = "rgba(201, 162, 39, 0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(65, 455);
  ctx.lineTo(65, 510);
  ctx.quadraticCurveTo(65, 535, 90, 535);
  ctx.lineTo(185, 535);
  ctx.quadraticCurveTo(210, 535, 210, 510);
  ctx.lineTo(210, 455);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.moveTo(65, 455);
  ctx.lineTo(65, 510);
  ctx.quadraticCurveTo(65, 535, 90, 535);
  ctx.lineTo(185, 535);
  ctx.quadraticCurveTo(210, 535, 210, 510);
  ctx.lineTo(210, 455);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#0f2038";
  ctx.beginPath();
  ctx.ellipse(137, 455, 72, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2c4f7c";
  ctx.beginPath();
  ctx.ellipse(137, 455, 60, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // quill leaning on the pot, and a pen resting on the desk
  ctx.strokeStyle = "#fbf6e8";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(78, 452);
  ctx.lineTo(38, 372);
  ctx.stroke();
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(78, 452);
  ctx.lineTo(38, 372);
  ctx.stroke();
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(228, 522);
  ctx.lineTo(312, 496);
  ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(312, 496, 5, 0, Math.PI * 2);
  ctx.fill();
}

// The old press stand, front-right in the workshop: an empty wooden
// frame where the press used to stand, a coiled rope on its shelf, and
// a small board pointing up the stairs. The big press lives in the
// loft now; this stand says so without a word of dialogue.
function paintPressStand(ctx) {
  ctx.save();
  ctx.shadowColor = "#c9a227";
  ctx.shadowBlur = 14;
  ctx.strokeStyle = "rgba(201, 162, 39, 0.7)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1120, 380, 146, 180);
  ctx.restore();
  ctx.fillStyle = "#6e4525";
  ctx.fillRect(1120, 380, 18, 180);
  ctx.fillRect(1248, 380, 18, 180);
  ctx.fillRect(1120, 380, 146, 20);
  ctx.fillRect(1120, 540, 146, 20);
  // coiled rope on the shelf
  ctx.strokeStyle = "#c9bfa5";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(1193, 500, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1193, 500, 14, 0, Math.PI * 2);
  ctx.stroke();
  // a small board with an arrow pointing up the stairs
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1134, 420, 118, 34);
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 3;
  ctx.strokeRect(1134, 420, 118, 34);
  ctx.beginPath();
  ctx.moveTo(1150, 437);
  ctx.lineTo(1220, 437);
  ctx.lineTo(1210, 427);
  ctx.moveTo(1220, 437);
  ctx.lineTo(1210, 447);
  ctx.stroke();
}

// The torn stack by the press: the pages that wait, folded shut, their
// story hidden until the story calls for them. Mended pages join it.
function paintStack(ctx, state) {
  const waiting = PAGE_ORDER.filter((p) => !state.mended[p] && state.held !== p);
  waiting.forEach((page, i) => {
    const x = 1052 + i * 6;
    const y = 452 + i * 5;
    ctx.save();
    ctx.translate(x + 36, y + 28);
    ctx.rotate((i - 1) * 0.08);
    ctx.fillStyle = "#fbf6e8";
    ctx.beginPath();
    ctx.moveTo(-36, -28 + 6);
    ctx.lineTo(-18, -28 - 3);
    ctx.lineTo(0, -28 + 5);
    ctx.lineTo(18, -28 - 3);
    ctx.lineTo(36, -28 + 6);
    ctx.lineTo(36, 28);
    ctx.lineTo(-36, 28);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#d8cdb2";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  });
  const done = PAGE_ORDER.filter((p) => state.mended[p]);
  done.forEach((page, i) => {
    const x = 1050 + i * 8;
    const y = 444 + i * 4;
    ctx.save();
    ctx.translate(x + 36, y + 28);
    ctx.rotate((i - 1) * 0.06);
    ctx.fillStyle = "#fbf6e8";
    ctx.fillRect(-36, -28, 72, 56);
    ctx.strokeStyle = "#d8cdb2";
    ctx.lineWidth = 1;
    ctx.strokeRect(-36, -28, 72, 56);
    ctx.rotate(-0.14);
    ctx.fillStyle = "#7a1e1e";
    ctx.font = "700 11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("MENDED \u2713", 0, 4);
    ctx.restore();
  });
}

// ---- the ink store: deep green walls, shelves of jars, a round amber
// window high on the wall, a table with the red silk spool, and Ivo. ----
const JAR_COLORS = ["#1e3a5f", "#7a1e1e", "#2c6ea8", "#c9a227", "#4a7a3a", "#6e3a7a", "#b85c1e", "#2c4f7c"];

function paintInkStore(ctx, pal, state) {
  // wall and floor
  ctx.fillStyle = pal.wall;
  ctx.fillRect(0, 0, 1280, 460);
  ctx.fillStyle = pal.trim;
  ctx.fillRect(0, 452, 1280, 8);
  ctx.fillStyle = "#3a2a18";
  ctx.fillRect(0, 460, 1280, 260);
  ctx.strokeStyle = "#2a1e10";
  ctx.lineWidth = 2;
  for (let y = 520; y < 720; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // round amber window, the room's warm source, high on the wall
  paintWindowGlow(ctx, pal, 640, 130);
  ctx.fillStyle = pal.frame;
  ctx.beginPath();
  ctx.arc(640, 130, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffd97a";
  ctx.beginPath();
  ctx.arc(640, 130, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = pal.frame;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(640, 68);
  ctx.lineTo(640, 192);
  ctx.moveTo(578, 130);
  ctx.lineTo(702, 130);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(640, 130, 62, 0, Math.PI * 2);
  ctx.stroke();
  // shelves of ink jars, left wall: three boards, jars in a row
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 236 + shelf * 78;
    ctx.fillStyle = "#5d4630";
    ctx.fillRect(40, y, 520, 12);
    for (let j = 0; j < 8; j++) {
      const x = 56 + j * 62;
      const c = JAR_COLORS[(shelf * 8 + j) % JAR_COLORS.length];
      ctx.fillStyle = c;
      ctx.fillRect(x, y - 44, 34, 44);
      ctx.fillStyle = "#8a5a33";
      ctx.fillRect(x + 6, y - 52, 22, 8);
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.fillRect(x + 5, y - 40, 6, 30);
    }
  }
  // the brass key on its hook, right of the shelves
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(760, 180, 10, 0, Math.PI * 2);
  ctx.stroke();
  if (!state.hasKey) {
    ctx.fillStyle = "#c9a227";
    ctx.beginPath();
    ctx.arc(760, 214, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8a6d1a";
    ctx.beginPath();
    ctx.arc(760, 214, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(754, 226, 12, 34);
    ctx.fillRect(766, 246, 12, 6);
    ctx.fillRect(766, 256, 12, 6);
  }
  // the spool table, centre: a long table with the red silk spool
  ctx.fillStyle = pal.desk;
  ctx.fillRect(260, 460, 520, 20);
  ctx.fillStyle = pal.deskTop;
  ctx.fillRect(260, 460, 520, 12);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(280, 480, 16, 80);
  ctx.fillRect(744, 480, 16, 80);
  // the spool itself: red silk between two gold ends, ribbon trailing
  ctx.save();
  ctx.shadowColor = "#c9a227";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#7a1e1e";
  ctx.fillRect(380, 396, 110, 64);
  ctx.restore();
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(368, 390, 14, 76);
  ctx.fillRect(490, 390, 14, 76);
  ctx.fillStyle = "#a83a3a";
  ctx.fillRect(380, 396, 110, 10);
  // ribbon trailing off the spool across the table
  ctx.strokeStyle = "#a83a3a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(490, 428);
  ctx.quadraticCurveTo(560, 448, 620, 440);
  ctx.quadraticCurveTo(680, 434, 720, 452);
  ctx.stroke();
  // the brush on the table, beside the spool
  ctx.strokeStyle = "#5d3a1e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(600, 452);
  ctx.lineTo(660, 430);
  ctx.stroke();
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(664, 428, 7, 0, Math.PI * 2);
  ctx.fill();
  drawIvo(ctx, state);
}

// ---- the loft: warm brown beams, a big round roof window, the big
// press, a crate of offcuts, a shelf with an inkwell, and the reader's door. ----
function paintLoft(ctx, pal, state) {
  ctx.fillStyle = pal.wall;
  ctx.fillRect(0, 0, 1280, 520);
  // roof beams: dark diagonals from the top corners to the centre
  ctx.fillStyle = "#2a1e10";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(180, 0);
  ctx.lineTo(640, 150);
  ctx.lineTo(560, 190);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1280, 0);
  ctx.lineTo(1100, 0);
  ctx.lineTo(640, 150);
  ctx.lineTo(720, 190);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(0, 0, 1280, 14);
  // floor planks
  ctx.fillStyle = "#5d4630";
  ctx.fillRect(0, 520, 1280, 200);
  ctx.strokeStyle = "#4a3220";
  ctx.lineWidth = 2;
  for (let y = 566; y < 720; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // big round roof window, the room's warm source, high on the left
  paintWindowGlow(ctx, pal, 280, 120);
  ctx.fillStyle = pal.frame;
  ctx.beginPath();
  ctx.arc(280, 120, 84, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffd97a";
  ctx.beginPath();
  ctx.arc(280, 120, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = pal.frame;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(280, 50);
  ctx.lineTo(280, 190);
  ctx.moveTo(210, 120);
  ctx.lineTo(350, 120);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(280, 120, 70, 0, Math.PI * 2);
  ctx.stroke();
  // warm shaft from the roof window down to the press table
  ctx.save();
  ctx.fillStyle = pal.beam;
  ctx.beginPath();
  ctx.moveTo(220, 190);
  ctx.lineTo(340, 190);
  ctx.lineTo(1100, 520);
  ctx.lineTo(700, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = pal.beamCore;
  ctx.beginPath();
  ctx.moveTo(250, 190);
  ctx.lineTo(310, 190);
  ctx.lineTo(980, 520);
  ctx.lineTo(860, 520);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(255, 240, 190, 0.7)";
  for (const [x, y, r] of GOLD_MOTES) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  paintDoor(ctx, true);
  // a crate of offcuts and torn ends, front-left
  ctx.fillStyle = "#6e5238";
  ctx.fillRect(80, 440, 200, 120);
  ctx.fillStyle = "#8a6d4a";
  ctx.fillRect(80, 440, 200, 16);
  ctx.strokeStyle = "#4a3220";
  ctx.lineWidth = 3;
  ctx.strokeRect(80, 440, 200, 120);
  ctx.beginPath();
  ctx.moveTo(80, 440);
  ctx.lineTo(280, 560);
  ctx.moveTo(280, 440);
  ctx.lineTo(80, 560);
  ctx.stroke();
  ctx.fillStyle = "#fbf6e8";
  ctx.beginPath();
  ctx.moveTo(120, 440);
  ctx.lineTo(150, 412);
  ctx.lineTo(180, 440);
  ctx.closePath();
  ctx.fill();
  paintInkwellLoft(ctx);
  paintPressBig(ctx, state);
  if (state.stage === "S4") drawAna(ctx, state);
}

// The loft inkwell: a small shelf on the left wall, between the
// stamps and the hero page, with a blue bottle and a quill. It dips
// the bell page exactly like the pot in the workshop, so the ritual
// never needs the pocket button alone.
function paintInkwellLoft(ctx) {
  // shelf board with a pale top edge and two small brackets
  ctx.fillStyle = "#6e5238";
  ctx.fillRect(292, 350, 84, 10);
  ctx.fillStyle = "#8a6d4a";
  ctx.fillRect(292, 350, 84, 4);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(300, 360, 8, 10);
  ctx.fillRect(360, 360, 8, 10);
  // the bottle: dark blue glass, gold band, pale cork
  ctx.save();
  ctx.shadowColor = "#c9a227";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.moveTo(324, 314);
  ctx.lineTo(324, 338);
  ctx.quadraticCurveTo(324, 350, 336, 350);
  ctx.lineTo(340, 350);
  ctx.quadraticCurveTo(352, 350, 352, 338);
  ctx.lineTo(352, 314);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#2c4f7c";
  ctx.beginPath();
  ctx.ellipse(338, 314, 14, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(324, 318, 28, 4);
  ctx.fillStyle = "#c9bfa5";
  ctx.fillRect(332, 302, 12, 12);
  ctx.fillStyle = "#8a7a5c";
  ctx.fillRect(332, 302, 12, 3);
  // quill leaning on the shelf, its tip in the blue
  ctx.strokeStyle = "#fbf6e8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(356, 348);
  ctx.lineTo(370, 312);
  ctx.stroke();
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(356, 348);
  ctx.lineTo(370, 312);
  ctx.stroke();
}

// The binding press, big, in the loft: posts, beams, screw column, a
// long yellow lever, and a lid that lifts while it bounces and closes
// on the win. The press is the loft's focal point.
function paintPressBig(ctx, state) {
  const glow = state.stage === "S3" || state.stage === "S4";
  ctx.save();
  ctx.shadowColor = "#c9a227";
  ctx.shadowBlur = glow ? 44 : 22;
  ctx.strokeStyle = "rgba(201, 162, 39, 0.85)";
  ctx.lineWidth = 4;
  ctx.strokeRect(990, 300, 272, 280);
  ctx.restore();
  ctx.fillStyle = "#6e4525";
  ctx.fillRect(990, 300, 24, 280);
  ctx.fillRect(1238, 300, 24, 280);
  ctx.fillRect(990, 300, 272, 26);
  ctx.fillRect(990, 554, 272, 26);
  // screw column
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(1118, 326, 26, 96);
  // long yellow lever, angled up-right, with a round knob
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 16;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(1131, 360);
  ctx.lineTo(1240, 240);
  ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(1244, 236, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#6e4525";
  ctx.lineWidth = 2;
  ctx.stroke();
  // lid: raised while it bounces, closed on the win
  const lift = state.pressBounce ? 30 : 0;
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(1014, 452 - lift, 224, 24);
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(1014, 476 - lift, 224, 10);
  // base plate with a paper edge peeking out
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1020, 512, 212, 34);
  ctx.strokeStyle = "#d8cdb2";
  ctx.strokeRect(1020, 512, 212, 34);
  // a gold ribbon tied on the press, once the ribbon is earned
  if (state.hasRibbon) {
    ctx.fillStyle = "#a83a3a";
    ctx.fillRect(1118, 512, 26, 34);
    ctx.beginPath();
    ctx.moveTo(1131, 512);
    ctx.lineTo(1108, 496);
    ctx.lineTo(1122, 512);
    ctx.lineTo(1108, 528);
    ctx.closePath();
    ctx.fill();
  }
}

function paintWarmWash(ctx, pal) {
  if (!pal.overlay) return;
  ctx.save();
  ctx.fillStyle = pal.overlay;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

/** Paint the whole scene for the current state. No time, no randomness. */
export function paintScene(ctx, state) {
  const pal = paletteFor(state.room, state.stage);
  ctx.clearRect(0, 0, 1280, 720);
  if (state.room === "inkstore") {
    paintInkStore(ctx, pal, state);
    paintWarmWash(ctx, pal);
    return;
  }
  if (state.room === "loft") {
    paintLoft(ctx, pal, state);
    paintWarmWash(ctx, pal);
    paintEnding(ctx, state);
    return;
  }
  paintWall(ctx, pal);
  paintWindow(ctx, pal);
  paintWindowGlow(ctx, pal, 140, 128);
  paintDoor(ctx, false);
  paintDesk(ctx, pal);
  // The beam comes after the desk now: in v2 the desk covered it below
  // y 290, leaving only a short strip on the wall. The beam must lie
  // across the desk to read as the room's dominant source.
  paintSunbeam(ctx, pal, MOTES);
  paintStack(ctx, state);
  paintPressStand(ctx);
  drawAna(ctx, state);
  paintInkPot(ctx);
  paintWarmWash(ctx, pal);
  paintEnding(ctx, state);
}
