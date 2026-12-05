// One Emoji for the Market Today — make.fun entry program.
//
// Saturday 5 Dec 2026 was not a dip, it was a bail-out: BTC fell about
// 16.5% in 24h (from a $50,727 intraday high toward $41k), ETH about
// 17.7%, SOL about 15.6%. Stocks were closed for the weekend; crypto
// kept falling anyway. The honest glyph for that is not a chart arrow
// (everyone picks the arrow) — it is the parachute: the whole market
// is in freefall and every holder is quietly hoping theirs opens.
//
// The brief allows exactly one emoji and no words, so the program
// writes that single glyph and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "🪂"; // U+1FA82 PARACHUTE — freefall, bail-out, hope it opens.

// Gate guard: the sealed scorer wants 1–280 UTF-8 characters, and the
// judge wants exactly one emoji with no words or extra characters.
// Count grapheme clusters (not UTF-16 units — this glyph is a surrogate
// pair) and refuse to write anything that is not a lone pictograph.
const graphemes = [
  ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY),
];
if (graphemes.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${graphemes.length}`);
}
if (!/^\p{Extended_Pictographic}$/u.test(ENTRY)) {
  throw new Error("entry is not a single pictographic emoji");
}
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim() !== ENTRY) {
  throw new Error("entry fails the 1–280 character gate");
}

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, ENTRY, "utf8");
console.log(`wrote ${ENTRY} to ${destination}`);
