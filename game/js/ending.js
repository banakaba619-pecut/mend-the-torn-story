// ending.js — the room transforms when the story is whole: a gold wash,
// the book glowing at the centre, and the torn pages flying back into
// it. The room stays visible around the book; nothing covers the scene.
// And the door on the right wall stands open: the reader has arrived,
// a small dark silhouette in the warm doorway — the payoff has a person.
import { animT } from "./anim.js";
const FLYING_PAGES = [
  { x: 210, y: 330, rot: -0.55, w: 92, h: 68 },
  { x: 1020, y: 270, rot: 0.42, w: 92, h: 68 },
  { x: 900, y: 150, rot: 0.18, w: 84, h: 62 },
];

const SPARKS = [
  [300, 220], [420, 140], [700, 120], [860, 210], [980, 360],
  [180, 380], [1080, 470], [640, 90], [520, 470], [760, 480],
];

function drawFlyingPage(ctx, page, i) {
  // a gentle bob in live play; fixed at its base pose in shot mode
  const bob = Math.sin(animT() * 1.2 + i * 1.4) * 3;
  const cx = page.x + page.w / 2;
  const cy = page.y + page.h / 2 + bob;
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

function drawSpark(ctx, x, y, i) {
  // each spark twinkles on its own phase in live play; at the frozen
  // timer the alpha is fixed per spark
  const a = 0.55 + 0.45 * Math.sin(animT() * 2 + i * 1.3);
  ctx.strokeStyle = `rgba(201, 162, 39, ${a.toFixed(3)})`;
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
  // the reader: a small figure in a long coat with a red scarf, hair
  // in a bun, holding a cream book to the chest, standing in the glow
  // — kept above the press label, so the whole figure stays visible
  ctx.fillStyle = "#2a1a12";
  // long coat, flaring to the doorway floor
  ctx.beginPath();
  ctx.moveTo(1186, 172);
  ctx.lineTo(1216, 172);
  ctx.lineTo(1226, 258);
  ctx.lineTo(1176, 258);
  ctx.closePath();
  ctx.fill();
  // coat collar and brass buttons
  ctx.fillStyle = "#3a2a18";
  ctx.beginPath();
  ctx.moveTo(1190, 172);
  ctx.lineTo(1201, 184);
  ctx.lineTo(1212, 172);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#c9a227";
  for (const y of [196, 214, 232]) {
    ctx.beginPath();
    ctx.arc(1201, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // head with a bun, and a hint of a face turned toward the room
  ctx.fillStyle = "#2a1a12";
  ctx.beginPath();
  ctx.arc(1201, 150, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(1201, 136, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath();
  ctx.arc(1204, 152, 4, 0, Math.PI * 2);
  ctx.fill();
  // a red scarf around the neck, its end over the shoulder
  ctx.fillStyle = "#7a1e1e";
  ctx.fillRect(1188, 166, 26, 8);
  ctx.beginPath();
  ctx.moveTo(1210, 174);
  ctx.lineTo(1220, 174);
  ctx.lineTo(1218, 196);
  ctx.lineTo(1208, 196);
  ctx.closePath();
  ctx.fill();
  // the book the reader carries, cream against the dark shape, pages lined
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(1190, 206, 22, 16);
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2;
  ctx.strokeRect(1190, 206, 22, 16);
  ctx.strokeStyle = "#8a7a5c";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(1193, 211);
  ctx.lineTo(1209, 211);
  ctx.moveTo(1193, 216);
  ctx.lineTo(1209, 216);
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
  paintReaderAtDoor(ctx);
  FLYING_PAGES.forEach((page, i) => drawFlyingPage(ctx, page, i));
  SPARKS.forEach(([x, y], i) => drawSpark(ctx, x, y, i));
}
