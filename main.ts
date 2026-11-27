// One Emoji, One Dream Vacation — R3 entry.
//
// The entry is exactly one emoji: U+1F305 SUNRISE (🌅), the sun rising
// over the sea. One code point, four UTF-8 bytes, no variation selector,
// no trailing newline, nothing else.
//
// Why this emoji, from the R2 band study (±5 around our R2 rank 86/439):
//   81 desert 🏜️ · 82 volcano 🌋 · 83 diving mask 🤿 · 84 wave 🌊
//   85 flamingo 🦩 · 87 dodo 🦤 · 88 diving mask 🤿 · 89 turtle 🐢
//   90 ice cream 🍦 · 91 snowy mountain 🏔️ — and our R2 was desert.
// The band is crowded with desert, diving, animals and mountains.
// A sunrise over the sea is none of those: it is the first morning of
// the trip itself, a postcard a stranger reads at a glance — sun,
// horizon, water — specific to one dream (dawn at the coast) rather
// than any holiday, and instantly clear at small size on any screen.
// The obvious island 🏝️ was left alone: the field is flooded with it,
// byte-identical copies share one rate, and the earlier receipt wins.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The one emoji, written as an explicit code-point escape so the source
// can never drift into a look-alike glyph or a variation selector.
const EMOJI = "🌅"; // U+1F305 SUNRISE

// ---- Validation guard (from the start, not bolted on later) ----
// The sealed gate allows UTF-8 text of 1 to 8 characters, not only
// whitespace. We hold ourselves to the strictest reading: exactly one
// code point, exactly the intended emoji, no newline, no whitespace.
const points = [...EMOJI];
if (points.length !== 1) {
  throw new Error(`entry must be exactly 1 code point, got ${points.length}`);
}
if (EMOJI.codePointAt(0) !== 0x1f305) {
  throw new Error("entry must be U+1F305 SUNRISE");
}
if (EMOJI !== "\u{1F305}") {
  throw new Error("entry bytes do not match the intended emoji");
}
if (EMOJI.trim() !== EMOJI || /\s/.test(EMOJI)) {
  throw new Error("entry must contain no whitespace");
}

// ---- Write the entry, then prove it back byte-for-byte ----
const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, EMOJI, "utf8");

// Read it back and verify: the file on disk must be byte-identical to
// the validated emoji, or the run fails loudly instead of shipping a
// near-miss the gate would refuse.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== EMOJI) {
  throw new Error("output file is not byte-identical to the entry emoji");
}
if (Buffer.byteLength(back, "utf8") !== 4) {
  throw new Error(`output must be 4 UTF-8 bytes, got ${Buffer.byteLength(back, "utf8")}`);
}
if ([...back].length !== 1) {
  throw new Error("output must be exactly 1 code point");
}

console.log("wrote 1 emoji (U+1F305) to /output/entry.txt");
