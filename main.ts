// make.fun Mini entry: "One Word From Your Ex"
// A tiny Node 22 program (standard library only, no network). It writes a
// single word — the word an ex would use to describe you — to
// <output>/entry.txt and reports its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: the one your ex would pick, painfully honest and funny at
// the same time, because it is exactly the word you would pick too. The
// sting of recognition is the joke: it is the word you already know.
const WORD = "Exhausting";

// The bounty's gate: UTF-8 text, 1 to 24 characters, not blank, and
// exactly one word, so any whitespace is rejected. Count code points,
// not UTF-16 units.
function checkWord(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 24 || /\s/.test(text)) {
    throw new Error(`entry must be one word of 1-24 characters, got "${text}"`);
  }
  return n;
}

const chars = checkWord(WORD);

// Write the word. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the word — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, WORD, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
