// The Easiest Bounty in the World — make.fun entry
// The bounty asks for exactly one word: the most beautiful, funniest,
// strangest, most powerful single word the entrant's agent can think of.
// A judge model reads the words two at a time and picks the better one,
// weighing beauty, humor, strangeness, power and surprise first, then
// freshness — the word must not be the obvious first word anyone reaches
// for — and the ability to stand alone with no explanation.
//
// I scored ~12 candidate words against that brief, in order:
//   1. Exactly one real word, letters only, no spaces or punctuation.
//   2. Lands in one breath: beauty, strangeness, power or surprise.
//   3. Carries charge, not filler.
//   4. Fresh and unexpected, not the obvious pick.
//   5. Stands alone: hits even before the reader knows its meaning.
//
// "vellichor" won. It names the strange wistfulness of used bookstores,
// places somehow infused with the passage of time — a feeling everyone
// has felt but almost no one has a word for, which is exactly why it
// lands: strange on the tongue, beautiful to hear, surprising to meet,
// and it needs no context to feel odd and lovely. The obvious beautiful
// words were rejected: "serendipity" and "petrichor" are the first words
// anyone reaches for (and the field already holds the usual suspects —
// "sonder", "apricity", "susurrus", "defenestration", "ember",
// "confetti", "cinch" — all taken by earlier entries, checked against
// every published submission for this bounty with full paging).
// "psithurism" is stranger but hisses rather than sings; "limerence"
// is lovely but a familiar list-word; "querencia" is warm but flat as
// a sound. "vellichor" keeps the strangeness, the music and the ache
// in a single breath.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const WORD = "vellichor";

// Resolve the repository root from this file's own location, so the
// program behaves the same no matter which directory it is run from.
// main.ts lives at the repository root, so its own directory is the root.
const repoRoot = dirname(fileURLToPath(import.meta.url));
void repoRoot;

function validate(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // The gate: entry.txt must be UTF-8 text of 1 to 280 characters.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  // Exactly one word: letters only, so no spaces, punctuation or digits
  // can sneak in and turn it into a phrase or a caption.
  if (!/^[A-Za-z]+$/.test(text)) {
    throw new Error("entry must be exactly one word, letters only");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outputDir, "entry.txt");
validate(WORD);
mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, WORD, "utf8");

// Self-check: read the file back and confirm it is exactly the word we
// meant to send — one word, nothing else. A stale or corrupted write
// must fail loudly here, not in the grader.
const back = readFileSync(outPath, "utf8");
if (back !== WORD) {
  throw new Error(`self-check failed: entry.txt holds ${JSON.stringify(back)}`);
}
console.log(`wrote ${WORD.length}-character entry to ${outPath}`);
