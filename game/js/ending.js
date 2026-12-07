// ending.js — the room transforms when the story is whole: a gold wash,
// the book glowing at the centre, and the torn pages flying back into
// it. The room stays visible around the book; nothing covers the scene.
const FLYING_PAGES = [
  { x: 210, y: 300, rot: -0.55, w: 92, h: 68 },
  { x: 1020, y: 270, rot: 0.42, w: 92, h: 68 },
  { x: 900, y: 150, rot: 0.18, w: 84, h: 62 },
];

const SPARKS = [
  [300, 220], [420, 140], [700, 120], [860, 210], [980, 360],
  [180, 380], [1080, 470], [640, 90], [520, 470], [760, 480],
];

function drawFlyingPage(ctx, page) {
  const cx = page.x + page.w / 2;
  const cy = page.y + page.h / 2;
  // motion trail toward the book at the centre, in absolute space
  ctx.save();
  ctx.strokeStyle = "rgba(201, 162, 39, 0.7)";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(640, 330);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(page.rot);
  // the page itself, torn edge on top
  ctx.fillStyle = "#fbf6e8";
  ctx.beginPath();
  ctx.moveTo(-page.w / 2, -page.h / 2 + 8);
  ctx.lineTo(-page.w / 4, -page.h / 2 - 4);
  ctx.lineTo(0, -page.h / 2 + 6);
  ctx.lineTo(page.w / 4, -page.h / 2 - 4);
  ctx.lineTo(page.w / 2, -page.h / 2 + 8);
  ctx.lineTo(page.w / 2, page.h / 2);
  ctx.lineTo(-page.w / 2, page.h / 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#d8cdb2";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(-page.w / 2 + 12, -6, page.w - 24, 3);
  ctx.fillRect(-page.w / 2 + 12, 8, page.w - 40, 3);
  ctx.restore();
}

function drawSpark(ctx, x, y) {
  ctx.strokeStyle = "rgba(201, 162, 39, 0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 7, y);
  ctx.lineTo(x + 7, y);
  ctx.moveTo(x, y - 7);
  ctx.lineTo(x, y + 7);
  ctx.stroke();
}

/** Paint the solved-room transformation. Only runs on stage S4. */
export function paintEnding(ctx, state) {
  if (state.stage !== "S4") return;
  // gold wash over the whole room
  ctx.save();
  ctx.fillStyle = "rgba(255, 196, 80, 0.28)";
  ctx.fillRect(0, 0, 1280, 720);
  // glow behind the book at the centre
  const glow = ctx.createRadialGradient(640, 335, 40, 640, 335, 320);
  glow.addColorStop(0, "rgba(255, 214, 110, 0.55)");
  glow.addColorStop(1, "rgba(255, 214, 110, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(320, 15, 640, 640);
  ctx.restore();
  for (const page of FLYING_PAGES) drawFlyingPage(ctx, page);
  for (const [x, y] of SPARKS) drawSpark(ctx, x, y);
}
