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
import { animT } from "./anim.js";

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
  // wall boards: faint vertical seams and grain strokes, so the wall
  // reads as painted wood, not a flat fill.
  ctx.strokeStyle = "rgba(0, 0, 0, 0.20)";
  ctx.lineWidth = 2;
  for (let x = 280; x < 1280; x += 160) {
    ctx.beginPath();
    ctx.moveTo(x, 46);
    ctx.lineTo(x, 290);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 1;
  for (const [x, y, len] of [[300, 90, 60], [420, 70, 44], [700, 80, 70], [900, 120, 54], [1080, 90, 48], [500, 240, 80], [820, 230, 60]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y + 4, x + len, y);
    ctx.stroke();
  }
  ctx.fillStyle = pal.trim;
  ctx.fillRect(0, 282, 1280, 8);
  // a small framed river sketch on the wall, between Ana and the page
  ctx.fillStyle = "#3a2a18";
  ctx.fillRect(306, 62, 116, 86);
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(312, 68, 104, 74);
  ctx.fillStyle = "#a8c8e0";
  ctx.fillRect(316, 72, 96, 34);
  ctx.fillStyle = "#f7e3a0";
  ctx.beginPath();
  ctx.arc(396, 82, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7fae7a";
  ctx.beginPath();
  ctx.moveTo(316, 106);
  ctx.quadraticCurveTo(360, 92, 412, 106);
  ctx.lineTo(412, 112);
  ctx.lineTo(316, 112);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2c6ea8";
  ctx.fillRect(316, 112, 96, 30);
  ctx.strokeStyle = "#dceefb";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(326, 126);
  ctx.quadraticCurveTo(340, 121, 354, 126);
  ctx.moveTo(372, 132);
  ctx.quadraticCurveTo(386, 127, 400, 132);
  ctx.stroke();
  // a wall shelf with three tiny jars, right of the page, above the stand
  ctx.fillStyle = "#5d4630";
  ctx.fillRect(1062, 252, 82, 8);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(1066, 260, 6, 8);
  ctx.fillRect(1134, 260, 6, 8);
  const tiny = ["#1e3a5f", "#7a1e1e", "#c9a227"];
  tiny.forEach((c, i) => {
    const x = 1068 + i * 26;
    ctx.fillStyle = c;
    ctx.fillRect(x, 228, 18, 24);
    ctx.fillStyle = "#8a5a33";
    ctx.fillRect(x + 3, 222, 12, 6);
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.fillRect(x + 3, 232, 3, 16);
  });
}

function paintWindow(ctx, pal) {
  ctx.fillStyle = pal.frame;
  ctx.fillRect(30, 56, 220, 144);
  // the view through the panes: sky, sun, hills, a river, birds —
  // a painted landscape, not empty glass.
  ctx.save();
  ctx.beginPath();
  ctx.rect(40, 66, 200, 124);
  ctx.clip();
  const sky = ctx.createLinearGradient(40, 66, 40, 190);
  sky.addColorStop(0, "#8fb4d4");
  sky.addColorStop(0.55, "#b8d2e8");
  sky.addColorStop(1, "#dcebf5");
  ctx.fillStyle = sky;
  ctx.fillRect(40, 66, 200, 124);
  ctx.fillStyle = "#f7e3a0";
  ctx.beginPath();
  ctx.arc(204, 92, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(247, 227, 160, 0.45)";
  ctx.beginPath();
  ctx.arc(204, 92, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7fae7a";
  ctx.beginPath();
  ctx.moveTo(40, 150);
  ctx.quadraticCurveTo(110, 118, 170, 146);
  ctx.quadraticCurveTo(210, 162, 240, 148);
  ctx.lineTo(240, 190);
  ctx.lineTo(40, 190);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#5d8a4a";
  ctx.beginPath();
  ctx.moveTo(40, 168);
  ctx.quadraticCurveTo(120, 148, 240, 166);
  ctx.lineTo(240, 190);
  ctx.lineTo(40, 190);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#2c6ea8";
  ctx.beginPath();
  ctx.moveTo(40, 176);
  ctx.quadraticCurveTo(140, 166, 240, 176);
  ctx.lineTo(240, 190);
  ctx.lineTo(40, 190);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#dceefb";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(60, 182);
  ctx.quadraticCurveTo(80, 177, 100, 182);
  ctx.moveTo(150, 184);
  ctx.quadraticCurveTo(170, 179, 190, 184);
  ctx.stroke();
  // two tiny trees on the far bank, two birds in the sky
  ctx.fillStyle = "#4a7a3a";
  ctx.beginPath();
  ctx.moveTo(66, 158);
  ctx.lineTo(74, 138);
  ctx.lineTo(82, 158);
  ctx.closePath();
  ctx.moveTo(216, 160);
  ctx.lineTo(223, 142);
  ctx.lineTo(230, 160);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#2a2118";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 84);
  ctx.quadraticCurveTo(101, 79, 106, 84);
  ctx.quadraticCurveTo(111, 79, 116, 84);
  ctx.moveTo(130, 76);
  ctx.quadraticCurveTo(134, 72, 138, 76);
  ctx.quadraticCurveTo(142, 72, 146, 76);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = pal.frame;
  ctx.fillRect(137, 66, 10, 124);
  ctx.fillRect(40, 122, 200, 10);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(22, 200, 236, 12);
  // a small potted plant on the sill, fuller than before
  ctx.fillStyle = "#7a1e1e";
  ctx.fillRect(222, 172, 24, 28);
  ctx.fillStyle = "#a83a3a";
  ctx.fillRect(222, 172, 24, 6);
  ctx.fillStyle = "#4a7a3a";
  ctx.beginPath();
  ctx.arc(234, 168, 13, Math.PI, 0);
  ctx.arc(224, 174, 8, Math.PI, 0);
  ctx.arc(244, 174, 8, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = "#3a6a2a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(234, 168);
  ctx.lineTo(234, 156);
  ctx.moveTo(226, 170);
  ctx.lineTo(220, 158);
  ctx.moveTo(242, 170);
  ctx.lineTo(248, 158);
  ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(234, 154, 3, 0, Math.PI * 2);
  ctx.arc(220, 156, 3, 0, Math.PI * 2);
  ctx.arc(248, 156, 3, 0, Math.PI * 2);
  ctx.fill();
}

// The window's own halo: from S1 on, the glow around the panes is the
// room's dominant warm source, and at dusk it owns the wall. In live
// play it breathes, a slow sine; in shot mode the timer is 0, so the
// halo sits at its base size.
function paintWindowGlow(ctx, pal, cx, cy) {
  if (!pal.glow) return;
  const breathe = 1 + 0.07 * Math.sin(animT() * 0.8);
  const r = pal.glowR * breathe;
  ctx.save();
  const glow = ctx.createRadialGradient(cx, cy, 20, cx, cy, r);
  glow.addColorStop(0, pal.glow);
  glow.addColorStop(1, "rgba(255, 190, 90, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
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
  // dust motes drift in the beam: each mote wanders a few pixels on
  // its own fixed phase, so live play shimmers and shot mode is fixed.
  const t = animT();
  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  motes.forEach(([x, y, r], i) => {
    const dx = Math.sin(t * 0.35 + i * 1.7) * 6;
    const dy = Math.cos(t * 0.28 + i * 2.3) * 4;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function paintDesk(ctx, pal) {
  ctx.fillStyle = pal.desk;
  ctx.fillRect(0, 290, 1280, 276);
  ctx.fillStyle = pal.deskTop;
  ctx.fillRect(0, 290, 1280, 60);
  // desk-top grain: long wavy strokes and plank seams
  ctx.strokeStyle = "rgba(0, 0, 0, 0.16)";
  ctx.lineWidth = 1;
  for (const [y, a] of [[306, 0], [322, 6], [338, -4]]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(320, y + a, 640, y - a, 1280, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(0, 0, 0, 0.22)";
  ctx.lineWidth = 2;
  for (let x = 220; x < 1280; x += 220) {
    ctx.beginPath();
    ctx.moveTo(x, 290);
    ctx.lineTo(x, 350);
    ctx.stroke();
  }
  ctx.strokeStyle = "#6e4525";
  ctx.lineWidth = 2;
  for (let y = 380; y < 520; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // desk-front grain and a carved diamond row along the front edge
  ctx.strokeStyle = "rgba(0, 0, 0, 0.18)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 546);
  ctx.bezierCurveTo(400, 540, 800, 552, 1280, 544);
  ctx.stroke();
  ctx.fillStyle = "#6e4525";
  ctx.fillRect(0, 520, 1280, 46);
  ctx.strokeStyle = "rgba(201, 162, 39, 0.5)";
  ctx.lineWidth = 1;
  for (let x = 40; x < 1280; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 534);
    ctx.lineTo(x + 8, 542);
    ctx.lineTo(x, 550);
    ctx.lineTo(x - 8, 542);
    ctx.closePath();
    ctx.stroke();
  }
  // desk props on the visible strips: a stack of bound books between
  // Ana and the page
  const bookCols = ["#7a1e1e", "#1e3a5f", "#2c6ea8"];
  bookCols.forEach((c, i) => {
    const y = 344 - i * 13;
    ctx.fillStyle = c;
    ctx.fillRect(392, y, 58, 12);
    ctx.fillStyle = "#fbf6e8";
    ctx.fillRect(392, y + 2, 6, 8);
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(416, y + 4, 10, 4);
  });
  // a mug of brushes on the desk top, left of the press stand
  ctx.fillStyle = "#4a7a3a";
  ctx.fillRect(1058, 302, 40, 48);
  ctx.fillStyle = "#3a6a2a";
  ctx.fillRect(1058, 302, 40, 8);
  ctx.strokeStyle = "#5d3a1e";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(1066, 302);
  ctx.lineTo(1058, 272);
  ctx.moveTo(1078, 302);
  ctx.lineTo(1078, 268);
  ctx.moveTo(1090, 302);
  ctx.lineTo(1100, 274);
  ctx.stroke();
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(1058, 270, 5, 0, Math.PI * 2);
  ctx.arc(1100, 272, 5, 0, Math.PI * 2);
  ctx.fill();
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
  // ink ripples on the surface, and a brass name plate on the pot
  ctx.strokeStyle = "rgba(220, 238, 251, 0.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(137, 455, 40, 5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(137, 455, 20, 3, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(108, 486, 58, 22);
  ctx.fillStyle = "#8a6d1a";
  ctx.font = "700 13px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("INK", 137, 502);
  // a drip down the pot's side, and a sheen streak on the glass
  ctx.fillStyle = "#0f2038";
  ctx.beginPath();
  ctx.ellipse(96, 500, 5, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.fillRect(78, 466, 8, 56);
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
  // wood grain on the posts and beams
  ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(1129, 384);
  ctx.lineTo(1129, 556);
  ctx.moveTo(1257, 384);
  ctx.lineTo(1257, 556);
  ctx.moveTo(1124, 390);
  ctx.lineTo(1262, 390);
  ctx.moveTo(1124, 550);
  ctx.lineTo(1262, 550);
  ctx.stroke();
  // a small stack of fresh paper on the top beam
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1150, 366, 86, 14);
  ctx.strokeStyle = "#d8cdb2";
  ctx.lineWidth = 1;
  ctx.strokeRect(1150, 366, 86, 14);
  ctx.beginPath();
  ctx.moveTo(1150, 371);
  ctx.lineTo(1236, 371);
  ctx.moveTo(1150, 376);
  ctx.lineTo(1236, 376);
  ctx.stroke();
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
    // faint ruled lines on each waiting page, so the stack reads as paper
    ctx.strokeStyle = "rgba(30, 58, 95, 0.25)";
    ctx.beginPath();
    ctx.moveTo(-28, -8);
    ctx.lineTo(28, -8);
    ctx.moveTo(-28, 4);
    ctx.lineTo(28, 4);
    ctx.moveTo(-28, 16);
    ctx.lineTo(10, 16);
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
  // round amber window, the room's warm source, high on the wall:
  // a painted dusk view — sun low over hills, birds heading home.
  paintWindowGlow(ctx, pal, 640, 130);
  ctx.fillStyle = pal.frame;
  ctx.beginPath();
  ctx.arc(640, 130, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(640, 130, 62, 0, Math.PI * 2);
  ctx.clip();
  const dusk = ctx.createLinearGradient(640, 68, 640, 192);
  dusk.addColorStop(0, "#ffe9a8");
  dusk.addColorStop(0.55, "#f7b84e");
  dusk.addColorStop(1, "#e08a3a");
  ctx.fillStyle = dusk;
  ctx.fillRect(578, 68, 124, 124);
  ctx.fillStyle = "#fff0b0";
  ctx.beginPath();
  ctx.arc(664, 108, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7a4e2c";
  ctx.beginPath();
  ctx.moveTo(578, 160);
  ctx.quadraticCurveTo(620, 138, 664, 156);
  ctx.quadraticCurveTo(690, 166, 702, 158);
  ctx.lineTo(702, 192);
  ctx.lineTo(578, 192);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#4a3220";
  ctx.beginPath();
  ctx.moveTo(578, 176);
  ctx.quadraticCurveTo(640, 158, 702, 176);
  ctx.lineTo(702, 192);
  ctx.lineTo(578, 192);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#2a1a12";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(600, 96);
  ctx.quadraticCurveTo(604, 92, 608, 96);
  ctx.quadraticCurveTo(612, 92, 616, 96);
  ctx.moveTo(618, 86);
  ctx.quadraticCurveTo(622, 82, 626, 86);
  ctx.quadraticCurveTo(630, 82, 634, 86);
  ctx.stroke();
  ctx.restore();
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
  // shelves of ink jars, left wall: three boards, jars in a row —
  // each jar with a cork, a paper label, and a sheen streak
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 236 + shelf * 78;
    ctx.fillStyle = "#5d4630";
    ctx.fillRect(40, y, 520, 12);
    ctx.fillStyle = "#8a6d4a";
    ctx.fillRect(40, y, 520, 3);
    for (let j = 0; j < 8; j++) {
      const x = 56 + j * 62;
      const c = JAR_COLORS[(shelf * 8 + j) % JAR_COLORS.length];
      const tall = (j % 3 === 0) ? 50 : 44;
      ctx.fillStyle = c;
      ctx.fillRect(x, y - tall, 34, tall);
      ctx.fillStyle = "#8a5a33";
      ctx.fillRect(x + 6, y - tall - 8, 22, 8);
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.fillRect(x + 5, y - tall + 4, 6, tall - 12);
      ctx.fillStyle = "#fbf6e8";
      ctx.fillRect(x + 8, y - 26, 18, 14);
      ctx.strokeStyle = "#8a7a5c";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 8, y - 26, 18, 14);
    }
  }
  // a framed ink recipe chart on the wall, right of the round window
  ctx.fillStyle = "#3a2a18";
  ctx.fillRect(830, 72, 190, 108);
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(836, 78, 178, 96);
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(836, 78, 178, 22);
  ctx.fillStyle = "#fbf6e8";
  ctx.font = "700 13px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("INK RECIPES", 844, 94);
  ctx.strokeStyle = "#8a7a5c";
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const y = 114 + i * 14;
    ctx.beginPath();
    ctx.moveTo(844, y);
    ctx.lineTo(844 + (i % 2 ? 120 : 150), y);
    ctx.stroke();
  }
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(992, 158, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2c4f7c";
  ctx.beginPath();
  ctx.arc(992, 158, 4, 0, Math.PI * 2);
  ctx.fill();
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
  // ribbon trailing off the spool across the table, its end draped
  // over the table's front edge instead of stopping in mid-air
  ctx.save();
  ctx.strokeStyle = "#a83a3a";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(490, 428);
  ctx.quadraticCurveTo(560, 448, 620, 440);
  ctx.quadraticCurveTo(680, 434, 720, 452);
  ctx.quadraticCurveTo(736, 460, 730, 478);
  ctx.stroke();
  ctx.restore();
  // the brush on the table, beside the spool, and a measuring tape
  // with a pair of scissors on the table's front edge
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
  ctx.fillStyle = "#f7e3a0";
  ctx.fillRect(300, 472, 200, 10);
  ctx.fillStyle = "#8a6d1a";
  for (let x = 308; x < 496; x += 10) ctx.fillRect(x, 472, 2, 6);
  ctx.strokeStyle = "#8a8a8a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(540, 476);
  ctx.lineTo(570, 458);
  ctx.moveTo(570, 476);
  ctx.lineTo(540, 458);
  ctx.stroke();
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(540, 476, 6, 0, Math.PI * 2);
  ctx.arc(570, 476, 6, 0, Math.PI * 2);
  ctx.stroke();
  // a small stool with a jar on it, right of the table, clear of Ivo
  ctx.fillStyle = "#5d4630";
  ctx.fillRect(840, 500, 90, 12);
  ctx.fillStyle = "#4a3220";
  ctx.fillRect(848, 512, 10, 48);
  ctx.fillRect(912, 512, 10, 48);
  ctx.fillStyle = "#2c6ea8";
  ctx.fillRect(868, 470, 30, 30);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(874, 462, 18, 8);
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.fillRect(872, 474, 4, 22);
  drawIvo(ctx, state);
}

// ---- the loft: warm brown beams, a big round roof window, the big
// press, a crate of offcuts, a shelf with an inkwell, and the reader's door. ----
function paintLoft(ctx, pal, state) {
  ctx.fillStyle = pal.wall;
  ctx.fillRect(0, 0, 1280, 520);
  // roof beams: dark diagonals from the top corners to the centre,
  // with grain strokes running along each beam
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
  ctx.strokeStyle = "rgba(201, 162, 39, 0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, 8);
  ctx.lineTo(600, 140);
  ctx.moveTo(1250, 8);
  ctx.lineTo(680, 140);
  ctx.moveTo(60, 2);
  ctx.lineTo(560, 160);
  ctx.moveTo(1220, 2);
  ctx.lineTo(720, 160);
  ctx.stroke();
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
  // big round roof window, the room's warm source, high on the left:
  // a painted morning view — sun over green hills, birds in the sky.
  paintWindowGlow(ctx, pal, 280, 120);
  ctx.fillStyle = pal.frame;
  ctx.beginPath();
  ctx.arc(280, 120, 84, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(280, 120, 70, 0, Math.PI * 2);
  ctx.clip();
  const morning = ctx.createLinearGradient(280, 50, 280, 190);
  morning.addColorStop(0, "#ffe9a8");
  morning.addColorStop(0.55, "#f7b84e");
  morning.addColorStop(1, "#f2a93e");
  ctx.fillStyle = morning;
  ctx.fillRect(210, 50, 140, 140);
  ctx.fillStyle = "#fff0b0";
  ctx.beginPath();
  ctx.arc(306, 92, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6a9a58";
  ctx.beginPath();
  ctx.moveTo(210, 150);
  ctx.quadraticCurveTo(260, 126, 310, 146);
  ctx.quadraticCurveTo(340, 158, 350, 148);
  ctx.lineTo(350, 190);
  ctx.lineTo(210, 190);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#4a7a3a";
  ctx.beginPath();
  ctx.moveTo(210, 168);
  ctx.quadraticCurveTo(280, 150, 350, 168);
  ctx.lineTo(350, 190);
  ctx.lineTo(210, 190);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#4a7a3a";
  ctx.beginPath();
  ctx.moveTo(238, 158);
  ctx.lineTo(245, 140);
  ctx.lineTo(252, 158);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#2a1a12";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(232, 84);
  ctx.quadraticCurveTo(236, 80, 240, 84);
  ctx.quadraticCurveTo(244, 80, 248, 84);
  ctx.moveTo(318, 74);
  ctx.quadraticCurveTo(322, 70, 326, 74);
  ctx.quadraticCurveTo(330, 70, 334, 74);
  ctx.stroke();
  ctx.restore();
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
  const gt = animT();
  GOLD_MOTES.forEach(([x, y, r], i) => {
    const dx = Math.sin(gt * 0.4 + i * 1.9) * 5;
    const dy = Math.cos(gt * 0.33 + i * 2.1) * 4;
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  });
  paintDoor(ctx, true);
  // a wall shelf with bound books and a tiny jar, right of the window
  ctx.fillStyle = "#6e5238";
  ctx.fillRect(1052, 232, 96, 10);
  ctx.fillStyle = "#8a6d4a";
  ctx.fillRect(1052, 232, 96, 3);
  const shelfBooks = ["#7a1e1e", "#1e3a5f", "#2c6ea8", "#4a7a3a"];
  shelfBooks.forEach((c, i) => {
    const x = 1058 + i * 20;
    ctx.fillStyle = c;
    ctx.fillRect(x, 196, 16, 36);
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(x, 206, 16, 3);
  });
  ctx.fillStyle = "#2c6ea8";
  ctx.fillRect(1132, 210, 12, 22);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(1134, 204, 8, 6);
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
  // grain on the crate boards, iron nails, and a second scrap plus a
  // small brush sticking out of the crate
  ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(90, 480);
  ctx.lineTo(270, 480);
  ctx.moveTo(90, 520);
  ctx.lineTo(270, 520);
  ctx.stroke();
  ctx.fillStyle = "#2a1e10";
  ctx.beginPath();
  ctx.arc(92, 452, 3, 0, Math.PI * 2);
  ctx.arc(268, 452, 3, 0, Math.PI * 2);
  ctx.arc(92, 548, 3, 0, Math.PI * 2);
  ctx.arc(268, 548, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8dcc0";
  ctx.beginPath();
  ctx.moveTo(200, 440);
  ctx.lineTo(214, 418);
  ctx.lineTo(232, 440);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#5d3a1e";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(240, 440);
  ctx.lineTo(256, 408);
  ctx.stroke();
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(257, 406, 5, 0, Math.PI * 2);
  ctx.fill();
  // a woven rug on the floor below the crate, and paper scraps by the press
  ctx.fillStyle = "#7a1e1e";
  ctx.fillRect(40, 580, 240, 66);
  ctx.fillStyle = "#a83a3a";
  ctx.fillRect(48, 588, 224, 50);
  // woven stripes and three diamonds in a row, so the rug reads as
  // patterned cloth, not an empty frame
  ctx.fillStyle = "rgba(201, 162, 39, 0.35)";
  ctx.fillRect(48, 596, 224, 3);
  ctx.fillRect(48, 632, 224, 3);
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 588, 224, 50);
  for (const dx of [100, 160, 220]) {
    ctx.beginPath();
    ctx.moveTo(dx, 602);
    ctx.lineTo(dx + 12, 614);
    ctx.lineTo(dx, 626);
    ctx.lineTo(dx - 12, 614);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.fillStyle = "#fbf6e8";
  ctx.save();
  ctx.translate(1080, 612);
  ctx.rotate(0.2);
  ctx.fillRect(-22, -14, 44, 28);
  ctx.restore();
  ctx.save();
  ctx.translate(1140, 628);
  ctx.rotate(-0.3);
  ctx.fillRect(-18, -12, 36, 24);
  ctx.restore();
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
  // a second, smaller green bottle on the shelf, and a folded cloth
  ctx.fillStyle = "#2c4a34";
  ctx.fillRect(302, 324, 16, 26);
  ctx.fillStyle = "#4a7a3a";
  ctx.fillRect(302, 324, 16, 6);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(306, 316, 8, 8);
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(356, 342, 20, 8);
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
  // wood grain on the posts and beams
  ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(1002, 304);
  ctx.lineTo(1002, 576);
  ctx.moveTo(1250, 304);
  ctx.lineTo(1250, 576);
  ctx.moveTo(994, 313);
  ctx.lineTo(1258, 313);
  ctx.moveTo(994, 567);
  ctx.lineTo(1258, 567);
  ctx.stroke();
  // screw column with thread lines
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(1118, 326, 26, 96);
  ctx.strokeStyle = "#5a5a5a";
  ctx.lineWidth = 2;
  for (let y = 336; y < 418; y += 10) {
    ctx.beginPath();
    ctx.moveTo(1118, y);
    ctx.lineTo(1144, y);
    ctx.stroke();
  }
  // long yellow lever, angled down-left from the screw column, with a
  // round knob — it stays inside the press frame, clear of the door,
  // its label, and the flying pages, and sways a breath in live play,
  // sitting at its base angle in shot mode
  const sway = Math.sin(animT() * 1.4) * 0.03;
  const lvx = -91 * Math.cos(sway) - 60 * Math.sin(sway);
  const lvy = -91 * Math.sin(sway) + 60 * Math.cos(sway);
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 16;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(1131, 360);
  ctx.lineTo(1131 + lvx, 360 + lvy);
  ctx.stroke();
  // a dark pivot bolt where the lever meets the screw column, so the
  // lever reads as part of the press, not a loose bar
  ctx.fillStyle = "#3a3a3a";
  ctx.beginPath();
  ctx.arc(1131, 360, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2;
  ctx.stroke();
  // the knob at the lever's end
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(1131 + lvx, 360 + lvy, 16, 0, Math.PI * 2);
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
  // a brass plate on the lid, and grain on the lid edge
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(1108, 458 - lift, 46, 12);
  ctx.fillStyle = "#8a6d1a";
  ctx.font = "700 9px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("PRESS", 1131, 467 - lift);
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
