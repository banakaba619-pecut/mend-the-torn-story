// ending.js — the room transforms when the story is whole: a gold wash,
// the book glowing at the centre, and the torn pages flying back into
// it. The room stays visible around the book; nothing covers the scene.
// And the door on the right wall stands open: the reader has arrived,
// a small dark silhouette in the warm doorway — the payoff has a person.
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

/** Paint the open door and the reader in it. Only runs on stage S4. */
function paintReaderAtDoor(ctx) {
  // the doorway, open and warm
  const glow = ctx.createLinearGradient(1156, 70, 1156, 290);
  glow.addColorStop(0, "#ffe9a8");
  glow.addColorStop(1, "#f7b84e");
  ctx.fillStyle = glow;
  ctx.fillRect(1156, 70, 90, 220);
  // warm spill from the doorway across the desk
  ctx.save();
  ctx.fillStyle = "rgba(255, 200, 110, 0.35)";
  ctx.beginPath();
  ctx.moveTo(1156, 290);
  ctx.lineTo(1246, 290);
  ctx.lineTo(1120, 520);
  ctx.lineTo(1000, 520);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // the reader: a small dark silhouette, head and shoulders and a book
  // held to the chest, standing in the light — kept above the press
  // label, so the whole figure stays visible
  ctx.fillStyle = "#2a1a12";
  ctx.beginPath();
  ctx.arc(1201, 150, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1186, 178);
  ctx.lineTo(1216, 178);
  ctx.lineTo(1224, 252);
  ctx.lineTo(1178, 252);
  ctx.closePath();
  ctx.fill();
  // the book the reader carries, cream against the dark shape
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1192, 206, 20, 14);
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2;
  ctx.strokeRect(1192, 206, 20, 14);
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
  paintReaderAtDoor(ctx);
  for (const page of FLYING_PAGES) drawFlyingPage(ctx, page);
  for (const [x, y] of SPARKS) drawSpark(ctx, x, y);
}
