// scene.js — paints the workshop: cool blue window, wooden desk, ink pot,
// binding press, mended-page stack, and Ana. All art is drawn, no images.
import { drawAna } from "./character.js";
import { PAGE_ORDER } from "./memory.js";

const MOTES = [
  [120, 120, 3], [300, 90, 2], [520, 140, 3], [760, 80, 2],
  [940, 130, 3], [240, 240, 2], [620, 210, 2], [860, 250, 3],
  [180, 180, 2], [1080, 90, 2], [420, 90, 2], [700, 170, 2],
];

function paintWall(ctx) {
  ctx.fillStyle = "#f5efe0";
  ctx.fillRect(0, 0, 1280, 300);
  ctx.fillStyle = "#e7dcc2";
  ctx.fillRect(0, 292, 1280, 8);
}

function paintWindow(ctx) {
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(40, 56, 230, 170);
  const panes = ["#9dbedb", "#7fa8cc", "#b8d2e8", "#8fb4d4"];
  let i = 0;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      ctx.fillStyle = panes[i % panes.length];
      ctx.fillRect(50 + c * 110, 66 + r * 80, 100, 70);
      i += 1;
    }
  }
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(145, 66, 10, 150);
  ctx.fillRect(50, 136, 210, 10);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(32, 226, 246, 12);
  // a small potted plant on the sill
  ctx.fillStyle = "#7a1e1e";
  ctx.fillRect(238, 196, 26, 30);
  ctx.fillStyle = "#4a7a3a";
  ctx.beginPath();
  ctx.arc(251, 192, 14, Math.PI, 0);
  ctx.arc(240, 198, 9, Math.PI, 0);
  ctx.arc(262, 198, 9, Math.PI, 0);
  ctx.fill();
}

function paintDesk(ctx) {
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(0, 300, 1280, 260);
  ctx.fillStyle = "#9a6a3e";
  ctx.fillRect(0, 300, 1280, 60);
  ctx.strokeStyle = "#6e4525";
  ctx.lineWidth = 2;
  for (let y = 380; y < 560; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(0, 520, 1280, 40);
}

function paintInkPot(ctx) {
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.moveTo(62, 470);
  ctx.lineTo(62, 510);
  ctx.quadraticCurveTo(62, 528, 82, 528);
  ctx.lineTo(132, 528);
  ctx.quadraticCurveTo(152, 528, 152, 510);
  ctx.lineTo(152, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#0f2038";
  ctx.beginPath();
  ctx.ellipse(107, 470, 45, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2c4f7c";
  ctx.beginPath();
  ctx.ellipse(107, 470, 38, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // quill leaning on the pot, to its left
  ctx.strokeStyle = "#fbf6e8";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(64, 470);
  ctx.lineTo(40, 412);
  ctx.stroke();
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 470);
  ctx.lineTo(40, 412);
  ctx.stroke();
}

function paintPress(ctx, state) {
  const glow = state.stage === "S3" || state.stage === "S4";
  if (glow) {
    ctx.save();
    ctx.shadowColor = "#c9a227";
    ctx.shadowBlur = 40;
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(1104, 388, 146, 146);
    ctx.restore();
  }
  ctx.fillStyle = "#6e4525";
  ctx.fillRect(1098, 382, 18, 158);
  ctx.fillRect(1238, 382, 18, 158);
  ctx.fillRect(1098, 382, 158, 20);
  ctx.fillRect(1098, 524, 158, 16);
  // screw column
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(1218, 402, 18, 60);
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(1227, 402, 14, 0, Math.PI * 2);
  ctx.fill();
  // lid: raised while it bounces, closed on the win
  const lift = state.pressBounce ? 26 : 0;
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(1112, 452 - lift, 130, 18);
  ctx.fillStyle = "#5d3a1e";
  ctx.fillRect(1112, 470 - lift, 130, 8);
  // base plate with a paper edge peeking out
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1116, 500, 122, 24);
  ctx.strokeStyle = "#d8cdb2";
  ctx.strokeRect(1116, 500, 122, 24);
}

function paintStack(ctx, state) {
  const done = PAGE_ORDER.filter((p) => state.mended[p]);
  done.forEach((page, i) => {
    const x = 876 + i * 68;
    const y = 472 + i * 3;
    ctx.save();
    ctx.translate(x + 32, y + 26);
    ctx.rotate((i - 1) * 0.06);
    ctx.fillStyle = "#fbf6e8";
    ctx.fillRect(-32, -26, 64, 52);
    ctx.strokeStyle = "#d8cdb2";
    ctx.lineWidth = 1;
    ctx.strokeRect(-32, -26, 64, 52);
    ctx.rotate(-0.14);
    ctx.fillStyle = "#7a1e1e";
    ctx.font = "700 11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("MENDED \u2713", 0, 4);
    ctx.restore();
  });
}

function paintWinGlow(ctx, state) {
  if (state.stage !== "S4") return;
  ctx.save();
  ctx.fillStyle = "rgba(201, 162, 39, 0.22)";
  ctx.beginPath();
  ctx.arc(640, 330, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintMotes(ctx) {
  ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
  for (const [x, y, r] of MOTES) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Paint the whole scene for the current state. No time, no randomness. */
export function paintScene(ctx, state) {
  ctx.clearRect(0, 0, 1280, 720);
  paintWall(ctx);
  paintWindow(ctx);
  paintDesk(ctx);
  paintInkPot(ctx);
  paintStack(ctx, state);
  paintPress(ctx, state);
  drawAna(ctx);
  paintWinGlow(ctx, state);
  paintMotes(ctx);
}
