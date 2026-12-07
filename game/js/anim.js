// anim.js — one timer for ambient motion. In shot mode the timer is
// held at 0, so every screenshot run renders the same pixels. In live
// play the timer runs from performance.now, and every moving part is a
// fixed-phase sine of it — no randomness anywhere.
let T = 0;
export function setAnimTime(t) { T = t; }
export function animT() { return T; }
