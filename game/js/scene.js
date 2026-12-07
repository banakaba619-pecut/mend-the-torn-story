// scene.js — paints the workshop, restaged for v2b: one hero page at the
// centre, Ana big at the desk, a sunbeam from the window for depth, and
// a room that darkens to teal and warms shot by shot until it turns gold
// at the end. A closed door waits on the right wall; it opens in the
// ending. All art is drawn, no images.
import { drawAna } from "./character.js";
import { paintEnding } from "./ending.js";
import { PAGE_ORDER } from "./memory.js";

// One palette per stage: cool teal day, one warm corner, amber dusk with
// the window light dominant, deeper dusk, gold. The wall is dark teal now,
// so the warm light reads at thumbnail size instead of washing out.
const PALETTES = {
  S0: { wall: "#23484c", trim: "#1a363a", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#9dbedb", "#7fa8cc", "#b8d2e8", "#8fb4d4"], beam: "rgba(190, 220, 240, 0.40)", beamCore: "rgba(220, 238, 250, 0.45)", overlay: null, glow: null, glowR: 0, beamWide: false },
  S1: { wall: "#2e5046", trim: "#23403a", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#9dbedb", "#7fa8cc", "#b8d2e8", "#8fb4d4"], beam: "rgba(255, 232, 170, 0.50)", beamCore: "rgba(255, 246, 210, 0.5)", overlay: "rgba(255, 190, 90, 0.14)", glow: "rgba(255, 210, 120, 0.45)", glowR: 220, beamWide: false },
  S2: { wall: "#46382a", trim: "#33271c", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#ffd97a", "#f7b84e", "#ffe9a8", "#f2a93e"], beam: "rgba(255, 200, 110, 0.62)", beamCore: "rgba(255, 232, 170, 0.55)", overlay: "rgba(255, 140, 60, 0.16)", glow: "rgba(255, 190, 90, 0.55)", glowR: 300, beamWide: true },
  S3: { wall: "#4a3822", trim: "#372a18", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#ffd97a", "#f7b84e", "#ffe9a8", "#f2a93e"], beam: "rgba(255, 200, 110, 0.62)", beamCore: "rgba(255, 232, 170, 0.55)", overlay: "rgba(255, 170, 70, 0.18)", glow: "rgba(255, 190, 90, 0.50)", glowR: 280, beamWide: true },
  S4: { wall: "#54401f", trim: "#3f3016", frame: "#4a3220", desk: "#7a4e2c", deskTop: "#8a5a33", panes: ["#ffd97a", "#f7b84e", "#ffe9a8", "#f2a93e"], beam: "rgba(255, 220, 140, 0.60)", beamCore: "rgba(255, 240, 190, 0.55)", overlay: null, glow: "rgba(255, 210, 110, 0.45)", glowR: 260, beamWide: true },
};

const MOTES = [
  [150, 240, 3], [240, 290, 2], [340, 330, 3], [450, 380, 2],
  [560, 430, 3], [660, 470, 2], [300, 260, 2], [520, 350, 2],
  [120, 300, 2], [740, 500, 2], [420, 300, 2], [620, 400, 2],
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

// The window's own halo: from S1 on, the light around the panes is the
// room's dominant warm source, and at dusk it owns the wall.
function paintWindowGlow(ctx, pal) {
  if (!pal.glow) return;
  ctx.save();
  const glow = ctx.createRadialGradient(140, 128, 20, 140, 128, pal.glowR);
  glow.addColorStop(0, pal.glow);
  glow.addColorStop(1, "rgba(255, 190, 90, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 700, 420);
  ctx.restore();
}

// The door on the right wall, shut while the story is torn. It opens in
// the ending, when the reader arrives.
function paintDoor(ctx) {
  ctx.fillStyle = "#3a2a18";
  ctx.fillRect(1148, 62, 106, 228);
  ctx.fillStyle = "#4a3220";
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
function paintSunbeam(ctx, pal) {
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
  for (const [x, y, r] of MOTES) {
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

// The binding press, front-right, whole, with a big yellow lever.
function paintPress(ctx, state) {
  const glow = state.stage === "S3" || state.stage === "S4";
  ctx.save();
  if (glow) {
    ctx.shadowColor = "#c9a227";
    ctx.shadowBlur = 40;
  } else {
    ctx.shadowColor = "#c9a227";
    ctx.shadowBlur = 18;
  }
  ctx.strokeStyle = "rgba(201, 162, 39, 0.8)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1120, 380, 146, 180);
  ctx.restore();
  ctx.fillStyle = "#6e4525";
  ctx.fillRect(1120, 380, 18, 180);
  ctx.fillRect(1248, 380, 18, 180);
  ctx.fillRect(1120, 380, 146, 20);
  ctx.fillRect(1120, 540, 146, 20);
  // screw column
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(1184, 400, 18, 70);
  // big yellow lever, angled up-right, with a round knob
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(1193, 420);
  ctx.lineTo(1258, 330);
  ctx.stroke();
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(1260, 328, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#6e4525";
  ctx.lineWidth = 2;
  ctx.stroke();
  // lid: raised while it bounces, closed on the win
  const lift = state.pressBounce ? 26 : 0;
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(1134, 470 - lift, 118, 18);
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(1134, 488 - lift, 118, 8);
  // base plate with a paper edge peeking out
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1138, 514, 110, 24);
  ctx.strokeStyle = "#d8cdb2";
  ctx.strokeRect(1138, 514, 110, 24);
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

function paintWarmWash(ctx, pal) {
  if (!pal.overlay) return;
  ctx.save();
  ctx.fillStyle = pal.overlay;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.restore();
}

/** Paint the whole scene for the current state. No time, no randomness. */
export function paintScene(ctx, state) {
  const pal = PALETTES[state.stage] || PALETTES.S0;
  ctx.clearRect(0, 0, 1280, 720);
  paintWall(ctx, pal);
  paintWindow(ctx, pal);
  paintWindowGlow(ctx, pal);
  paintDoor(ctx);
  paintDesk(ctx, pal);
  // The beam comes after the desk now: in v2 the desk covered it below
  // y 290, leaving only a short strip on the wall. The light must lie
  // across the desk to read as the room's dominant source.
  paintSunbeam(ctx, pal);
  paintStack(ctx, state);
  paintPress(ctx, state);
  drawAna(ctx, state);
  paintInkPot(ctx);
  paintWarmWash(ctx, pal);
  paintEnding(ctx, state);
}
