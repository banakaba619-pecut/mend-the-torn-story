// character.js — Ana, the bookbinder, big in the scene: a tapered apron
// that reads as a garment (not a round plate), a dark shawl over her
// shoulders, spectacles, grey bun, ink on her fingers. She sits at the
// desk, left of the hero page, one arm reaching to hold it. Her mood
// follows the stage: waiting, nodding, smiling, joyful. In live play
// she breathes and blinks; in shot mode the timer is 0, so she holds
// her base pose.
import { animT } from "./anim.js";
function anaMood(stage) {
  if (stage === "S1") return "nod";
  if (stage === "S2" || stage === "S3") return "smile";
  if (stage === "S4") return "joy";
  return "wait";
}

/** A hand at the end of an arm: a skin palm with three small fingers
 * fanning out along the arm's line, and a speck of ink on one finger.
 * (hx, hy) is the palm, (jx, jy) the joint the arm comes from. */
function drawHand(ctx, hx, hy, jx, jy) {
  const ang = Math.atan2(hy - jy, hx - jx);
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath();
  ctx.arc(hx, hy, 10, 0, Math.PI * 2);
  ctx.fill();
  for (const off of [-0.45, 0, 0.45]) {
    const a = ang + off;
    ctx.beginPath();
    ctx.arc(hx + Math.cos(a) * 12, hy + Math.sin(a) * 12, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(hx + Math.cos(ang) * 13, hy + Math.sin(ang) * 13, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

export function drawAna(ctx, state) {
  const mood = anaMood(state ? state.stage : "S0");
  // Ana stands a step to the left of the hero page, so her reaching
  // hand clears the page edge instead of ending on it.
  const cx = 225;
  const t = animT();
  const blink = t > 0 && (t % 3.7) < 0.12;

  // grounding shadow on the desk
  ctx.fillStyle = "rgba(43, 24, 8, 0.25)";
  ctx.beginPath();
  ctx.ellipse(cx, 548, 130, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // a slow breath: the whole figure rises a breath in live play
  ctx.save();
  ctx.translate(0, Math.sin(t * 1.1) * 1.5);

  // dress, oxblood red, wide at the desk, with fold shading
  ctx.fillStyle = "#7a1e1e";
  ctx.beginPath();
  ctx.moveTo(cx - 55, 258);
  ctx.lineTo(cx + 55, 258);
  ctx.lineTo(cx + 110, 560);
  ctx.lineTo(cx - 110, 560);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 80, 300);
  ctx.quadraticCurveTo(cx - 92, 430, cx - 84, 556);
  ctx.moveTo(cx + 80, 300);
  ctx.quadraticCurveTo(cx + 92, 430, cx + 84, 556);
  ctx.stroke();
  // hem stitch along the dress bottom
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(cx - 102, 548);
  ctx.lineTo(cx + 102, 548);
  ctx.stroke();
  ctx.setLineDash([]);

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
  // apron fold lines, curving down from the waist
  ctx.strokeStyle = "rgba(42, 33, 24, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 40, 330);
  ctx.quadraticCurveTo(cx - 52, 430, cx - 46, 520);
  ctx.moveTo(cx + 40, 330);
  ctx.quadraticCurveTo(cx + 52, 430, cx + 46, 520);
  ctx.moveTo(cx, 340);
  ctx.quadraticCurveTo(cx + 4, 430, cx, 520);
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
  // gold dots along the shawl edge
  ctx.fillStyle = "#c9a227";
  for (const [dx, dy] of [[-58, 300], [-46, 326], [58, 300], [46, 326], [-20, 348], [20, 348]]) {
    ctx.beginPath();
    ctx.arc(cx + dx, dy, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // a lace collar at the neck: a white band with rounded ends
  ctx.fillStyle = "#fbf6e8";
  ctx.fillRect(cx - 26, 254, 52, 10);
  ctx.beginPath();
  ctx.arc(cx - 26, 259, 5, 0, Math.PI * 2);
  ctx.arc(cx + 26, 259, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d8cdb2";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 254);
  ctx.lineTo(cx + 26, 254);
  ctx.stroke();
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
  // apron pocket with a pen, stitched round the edge
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(cx - 34, 396, 68, 46);
  ctx.strokeStyle = "#8a7a5c";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(cx - 32, 398, 64, 42);
  ctx.setLineDash([]);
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
  // hands at the ends of the arms: a skin palm with three small
  // fingers fanning out along the arm's line, and a speck of ink on
  // one finger. A filled palm, not a ring, so the hand reads as a hand.
  if (mood === "joy") {
    drawHand(ctx, cx - 110, 212, cx - 48, 292);
    drawHand(ctx, cx + 106, 208, cx + 48, 292);
  } else {
    drawHand(ctx, cx - 106, 454, cx - 92, 392);
    drawHand(ctx, cx + 198, 390, cx + 120, 342);
  }

  // head
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath();
  ctx.arc(cx, 196, 46, 0, Math.PI * 2);
  ctx.fill();
  // blush on both cheeks
  ctx.fillStyle = "rgba(200, 90, 90, 0.45)";
  ctx.beginPath();
  ctx.arc(cx - 30, 212, 7, 0, Math.PI * 2);
  ctx.arc(cx + 30, 212, 7, 0, Math.PI * 2);
  ctx.fill();
  // grey bun on top, side curls, and hair strands
  ctx.fillStyle = "#8d8578";
  ctx.beginPath();
  ctx.arc(cx, 148, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx - 42, 164, 12, 0, Math.PI * 2);
  ctx.arc(cx + 42, 164, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#6e675c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, 148, 12, Math.PI * 1.1, Math.PI * 1.9);
  ctx.moveTo(cx - 42, 156);
  ctx.quadraticCurveTo(cx - 48, 168, cx - 42, 176);
  ctx.moveTo(cx + 42, 156);
  ctx.quadraticCurveTo(cx + 48, 168, cx + 42, 176);
  ctx.stroke();
  // eyebrows above the spectacles
  ctx.strokeStyle = "#6e675c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 28, 172);
  ctx.lineTo(cx - 10, 170);
  ctx.moveTo(cx + 10, 170);
  ctx.lineTo(cx + 28, 172);
  ctx.stroke();

  // eyes: dots while waiting, happy arcs when she smiles or nods —
  // or shut lines during a blink
  ctx.strokeStyle = "#1e3a5f";
  ctx.lineWidth = 3;
  if (blink) {
    ctx.beginPath();
    ctx.moveTo(cx - 26, 192);
    ctx.lineTo(cx - 10, 192);
    ctx.moveTo(cx + 10, 192);
    ctx.lineTo(cx + 26, 192);
    ctx.stroke();
  } else if (mood === "wait") {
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
  ctx.restore();
}

// Ivo, the ink-maker, at his table in the ink store: a younger man in
// a green apron and a flat cap, a brush in one hand, a jar of blue ink
// in the other. He stands behind his table on the right of the room,
// so the spool table and the shelves stay clear on the left.
export function drawIvo(ctx, state) {
  const cx = 1050;
  const mood = state && state.hasRibbon ? "smile" : "wait";
  const t = animT();
  const blink = t > 0 && (t % 4.3) < 0.12;

  // grounding shadow on the floor
  ctx.fillStyle = "rgba(20, 16, 8, 0.3)";
  ctx.beginPath();
  ctx.ellipse(cx, 552, 120, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, Math.sin(t * 1.1 + 1) * 1.5);

  // coat, deep green, wide at the table, with fold shading
  ctx.fillStyle = "#2c4a34";
  ctx.beginPath();
  ctx.moveTo(cx - 52, 262);
  ctx.lineTo(cx + 52, 262);
  ctx.lineTo(cx + 104, 556);
  ctx.lineTo(cx - 104, 556);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 76, 300);
  ctx.quadraticCurveTo(cx - 86, 430, cx - 80, 552);
  ctx.moveTo(cx + 76, 300);
  ctx.quadraticCurveTo(cx + 86, 430, cx + 80, 552);
  ctx.stroke();
  // brass buttons down the coat front
  ctx.fillStyle = "#c9a227";
  for (const y of [300, 340, 380]) {
    ctx.beginPath();
    ctx.arc(cx, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // apron, tan, narrower than the coat, with a dark outline
  ctx.fillStyle = "#d8c49a";
  ctx.beginPath();
  ctx.moveTo(cx - 52, 306);
  ctx.lineTo(cx + 52, 306);
  ctx.lineTo(cx + 92, 500);
  ctx.quadraticCurveTo(cx + 92, 524, cx + 66, 524);
  ctx.lineTo(cx - 66, 524);
  ctx.quadraticCurveTo(cx - 92, 524, cx - 92, 500);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#2a2118";
  ctx.lineWidth = 4;
  ctx.stroke();
  // apron fold lines and a stitched pocket edge
  ctx.strokeStyle = "rgba(42, 33, 24, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 36, 330);
  ctx.quadraticCurveTo(cx - 46, 430, cx - 40, 520);
  ctx.moveTo(cx + 36, 330);
  ctx.quadraticCurveTo(cx + 46, 430, cx + 40, 520);
  ctx.stroke();
  ctx.strokeStyle = "#8a7a5c";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(cx - 28, 402, 56, 38);
  ctx.setLineDash([]);
  ctx.strokeStyle = "#d8c49a";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(cx - 38, 266);
  ctx.lineTo(cx - 62, 326);
  ctx.moveTo(cx + 38, 266);
  ctx.lineTo(cx + 62, 326);
  ctx.stroke();
  ctx.fillStyle = "#b8a67e";
  ctx.fillRect(cx - 30, 400, 60, 42);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(cx - 8, 388, 16, 14);

  // arms: left holds a brush up, right holds a jar of blue ink
  ctx.strokeStyle = "#c98a5a";
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 46, 296);
  ctx.lineTo(cx - 96, 380);
  ctx.lineTo(cx - 108, 436);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 46, 296);
  ctx.lineTo(cx + 92, 380);
  ctx.lineTo(cx + 100, 440);
  ctx.stroke();
  // cream cuffs at both wrists, under the brush and the jar
  ctx.fillStyle = "#fbf6e8";
  ctx.beginPath();
  ctx.arc(cx - 108, 436, 10, 0, Math.PI * 2);
  ctx.arc(cx + 100, 440, 10, 0, Math.PI * 2);
  ctx.fill();
  // the brush in his left hand
  ctx.strokeStyle = "#5d3a1e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 108, 436);
  ctx.lineTo(cx - 128, 392);
  ctx.stroke();
  ctx.fillStyle = "#1e3a5f";
  ctx.beginPath();
  ctx.arc(cx - 130, 388, 7, 0, Math.PI * 2);
  ctx.fill();
  // the jar of blue ink in his right hand, with a sheen streak
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(cx + 84, 424, 34, 30);
  ctx.fillStyle = "#2c4f7c";
  ctx.fillRect(cx + 84, 424, 34, 8);
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.fillRect(cx + 88, 430, 4, 20);

  // head
  ctx.fillStyle = "#c98a5a";
  ctx.beginPath();
  ctx.arc(cx, 198, 44, 0, Math.PI * 2);
  ctx.fill();
  // flat cap, dark green, with a small brim and stitching arcs
  ctx.fillStyle = "#24402e";
  ctx.beginPath();
  ctx.arc(cx, 176, 46, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(cx - 46, 172, 92, 10);
  ctx.fillRect(cx + 30, 180, 34, 8);
  ctx.strokeStyle = "rgba(201, 162, 39, 0.6)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, 176, 34, Math.PI * 1.15, Math.PI * 1.85);
  ctx.moveTo(cx - 20, 176);
  ctx.lineTo(cx - 20, 146);
  ctx.moveTo(cx + 20, 176);
  ctx.lineTo(cx + 20, 146);
  ctx.stroke();
  // beard, short and dark, with a mustache over the smile
  ctx.fillStyle = "#3a2a18";
  ctx.beginPath();
  ctx.arc(cx, 224, 26, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#3a2a18";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 14, 214);
  ctx.quadraticCurveTo(cx - 4, 208, cx, 214);
  ctx.quadraticCurveTo(cx + 4, 208, cx + 14, 214);
  ctx.stroke();
  // eyebrows, and eyes — or shut lines during a blink
  ctx.strokeStyle = "#3a2a18";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 27, 176);
  ctx.lineTo(cx - 9, 174);
  ctx.moveTo(cx + 9, 174);
  ctx.lineTo(cx + 27, 176);
  ctx.stroke();
  if (blink) {
    ctx.beginPath();
    ctx.moveTo(cx - 25, 196);
    ctx.lineTo(cx - 9, 196);
    ctx.moveTo(cx + 9, 196);
    ctx.lineTo(cx + 25, 196);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#241c12";
    ctx.beginPath();
    ctx.arc(cx - 17, 196, 4, 0, Math.PI * 2);
    ctx.arc(cx + 17, 196, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "#3a2a18";
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (mood === "smile") ctx.arc(cx, 216, 13, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(cx, 218, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

