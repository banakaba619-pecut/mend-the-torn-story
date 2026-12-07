// character.js — Ana, the bookbinder, big in the scene: a tapered apron
// that reads as a garment (not a round plate), a dark shawl over her
// shoulders, spectacles, grey bun, ink on her fingers. She sits at the
// desk, left of the hero page, one arm reaching to hold it. Her mood
// follows the stage: waiting, nodding, smiling, joyful.
function anaMood(stage) {
  if (stage === "S1") return "nod";
  if (stage === "S2" || stage === "S3") return "smile";
  if (stage === "S4") return "joy";
  return "wait";
}

export function drawAna(ctx, state) {
  const mood = anaMood(state ? state.stage : "S0");
  const cx = 255;

  // grounding shadow on the desk
  ctx.fillStyle = "rgba(43, 24, 8, 0.25)";
  ctx.beginPath();
  ctx.ellipse(cx, 548, 130, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // dress, oxblood red, wide at the desk
  ctx.fillStyle = "#7a1e1e";
  ctx.beginPath();
  ctx.moveTo(cx - 55, 258);
  ctx.lineTo(cx + 55, 258);
  ctx.lineTo(cx + 110, 560);
  ctx.lineTo(cx - 110, 560);
  ctx.closePath();
  ctx.fill();

  // tapered white apron: narrow at the shoulders, flaring to the desk,
  // with a dark outline — a garment, not a round plate
  ctx.fillStyle = "#fbf6e8";
  ctx.beginPath();
  ctx.moveTo(cx - 58, 306);
  ctx.lineTo(cx + 58, 306);
  ctx.lineTo(cx + 104, 496);
  ctx.quadraticCurveTo(cx + 104, 524, cx + 74, 524);
  ctx.lineTo(cx - 74, 524);
  ctx.quadraticCurveTo(cx - 104, 524, cx - 104, 496);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#2a2118";
  ctx.lineWidth = 4;
  ctx.stroke();
  // dark shawl over her shoulders: a deep teal V across the chest, with
  // a gold pin — it breaks the white mass and says "person" at a glance
  ctx.fillStyle = "#1e3a4a";
  ctx.beginPath();
  ctx.moveTo(cx - 74, 264);
  ctx.lineTo(cx + 74, 264);
  ctx.lineTo(cx + 42, 356);
  ctx.lineTo(cx, 384);
  ctx.lineTo(cx - 42, 356);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#c9a227";
  ctx.beginPath();
  ctx.arc(cx, 366, 6, 0, Math.PI * 2);
  ctx.fill();
  // apron straps, over the shawl
  ctx.strokeStyle = "#fbf6e8";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx - 42, 264);
  ctx.lineTo(cx - 72, 330);
  ctx.moveTo(cx + 42, 264);
  ctx.lineTo(cx + 72, 330);
  ctx.stroke();
  // apron pocket with a pen
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(cx - 34, 396, 68, 46);
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + 12, 396);
  ctx.lineTo(cx + 22, 372);
  ctx.stroke();

  // arms: skin, round caps
  ctx.strokeStyle = "#e8b98a";
  ctx.lineWidth = 16;
  ctx.lineCap = "round";
  if (mood === "joy") {
    // both arms raised in joy
    ctx.beginPath();
    ctx.moveTo(cx - 48, 292);
    ctx.lineTo(cx - 108, 216);
    ctx.moveTo(cx + 48, 292);
    ctx.lineTo(cx + 104, 212);
    ctx.stroke();
  } else {
    // left arm rests on the desk
    ctx.beginPath();
    ctx.moveTo(cx - 48, 292);
    ctx.lineTo(cx - 92, 392);
    ctx.lineTo(cx - 104, 452);
    ctx.stroke();
    // right arm reaches out to hold the hero page
    ctx.beginPath();
    ctx.moveTo(cx + 48, 292);
    ctx.lineTo(cx + 120, 342);
    ctx.lineTo(cx + 196, 388);
    ctx.stroke();
  }
  // ink on her fingers
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  if (mood === "joy") {
    ctx.arc(cx - 110, 212, 6, 0, Math.PI * 2);
    ctx.arc(cx + 106, 208, 6, 0, Math.PI * 2);
  } else {
    ctx.arc(cx - 106, 454, 6, 0, Math.PI * 2);
    ctx.arc(cx + 198, 390, 6, 0, Math.PI * 2);
  }
  ctx.fill();

  // head
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath();
  ctx.arc(cx, 196, 46, 0, Math.PI * 2);
  ctx.fill();
  // grey bun on top, side curls
  ctx.fillStyle = "#8d8578";
  ctx.beginPath();
  ctx.arc(cx, 148, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx - 42, 164, 12, 0, Math.PI * 2);
  ctx.arc(cx + 42, 164, 12, 0, Math.PI * 2);
  ctx.fill();

  // eyes: dots while waiting, happy arcs when she smiles or nods
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 3;
  if (mood === "wait") {
    ctx.fillStyle = "#241c12";
    ctx.beginPath();
    ctx.arc(cx - 18, 192, 4, 0, Math.PI * 2);
    ctx.arc(cx + 18, 192, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(cx - 18, 196, 8, Math.PI, 0);
    ctx.arc(cx + 18, 196, 8, Math.PI, 0);
    ctx.stroke();
  }
  // spectacles: round frames with a glint
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx - 18, 194, 14, 0, Math.PI * 2);
  ctx.arc(cx + 18, 194, 14, 0, Math.PI * 2);
  ctx.moveTo(cx - 4, 194);
  ctx.lineTo(cx + 4, 194);
  ctx.stroke();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 186);
  ctx.lineTo(cx - 14, 198);
  ctx.moveTo(cx + 10, 186);
  ctx.lineTo(cx + 22, 198);
  ctx.stroke();

  // mouth: small while waiting, wider as she warms up
  ctx.strokeStyle = "#7a1e1e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (mood === "joy") {
    ctx.fillStyle = "#7a1e1e";
    ctx.beginPath();
    ctx.arc(cx, 216, 12, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
  } else if (mood === "smile") {
    ctx.arc(cx, 214, 14, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (mood === "nod") {
    ctx.arc(cx, 216, 11, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    ctx.arc(cx, 218, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
}
