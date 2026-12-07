// character.js — Ana, the bookbinder: round apron, spectacles, ink on her fingers.
export function drawAna(ctx) {
  const cx = 1128;
  // dress, oxblood red, wide at the desk
  ctx.fillStyle = "#7a1e1e";
  ctx.beginPath();
  ctx.moveTo(cx - 58, 300);
  ctx.lineTo(cx - 34, 176);
  ctx.lineTo(cx + 34, 176);
  ctx.lineTo(cx + 58, 300);
  ctx.closePath();
  ctx.fill();
  // round white apron
  ctx.fillStyle = "#fbf6e8";
  ctx.beginPath();
  ctx.ellipse(cx, 252, 62, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d8cdb2";
  ctx.lineWidth = 2;
  ctx.stroke();
  // apron straps
  ctx.strokeStyle = "#fbf6e8";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 182);
  ctx.lineTo(cx - 44, 222);
  ctx.moveTo(cx + 26, 182);
  ctx.lineTo(cx + 44, 222);
  ctx.stroke();
  // apron pocket with a pen
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(cx - 22, 252, 44, 30);
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx + 8, 252);
  ctx.lineTo(cx + 14, 236);
  ctx.stroke();
  // arms reaching to the desk
  ctx.strokeStyle = "#e8b98a";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 30, 200);
  ctx.lineTo(cx - 66, 262);
  ctx.moveTo(cx + 30, 200);
  ctx.lineTo(cx + 62, 258);
  ctx.stroke();
  // ink on her fingers
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(cx - 68, 264, 4, 0, Math.PI * 2);
  ctx.arc(cx + 64, 260, 4, 0, Math.PI * 2);
  ctx.fill();
  // head
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath();
  ctx.arc(cx, 128, 34, 0, Math.PI * 2);
  ctx.fill();
  // grey bun
  ctx.fillStyle = "#8d8578";
  ctx.beginPath();
  ctx.arc(cx, 92, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx - 30, 108, 10, 0, Math.PI * 2);
  ctx.arc(cx + 30, 108, 10, 0, Math.PI * 2);
  ctx.fill();
  // spectacles: round frames with a glint
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx - 14, 128, 11, 0, Math.PI * 2);
  ctx.arc(cx + 14, 128, 11, 0, Math.PI * 2);
  ctx.moveTo(cx - 3, 128);
  ctx.lineTo(cx + 3, 128);
  ctx.stroke();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 20, 122);
  ctx.lineTo(cx - 12, 130);
  ctx.moveTo(cx + 8, 122);
  ctx.lineTo(cx + 16, 130);
  ctx.stroke();
  // warm smile
  ctx.strokeStyle = "#7a1e1e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, 144, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}
