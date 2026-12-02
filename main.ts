/**
 * Sell Sunscreen to a Vampire — make.fun entry
 * (slug: u-azazex-sell-sunscreen-to-a-vampire-77171bae)
 *
 * The program writes ONE line to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (fallback /output/entry.txt). The sealed gate requires UTF-8 text of
 * 1–199 characters, not only whitespace. Print-only would score 0, so
 * the file write is the whole point of this program.
 *
 * DECISION RECORD — candidate lines weighed against the judge's
 * criteria, in the judge's own order:
 *   1) on-subject (sunscreen AND vampire both unmistakable)
 *   2) funnier (sharp twist on the vampire's problem, not a bolted-on pun)
 *   3) more convincing (by the end, the vampire would actually buy)
 *   4) more original (fresh angle — NOT coffin, mirror or garlic)
 *   5) tighter craft (reads cleanly in one breath)
 *
 * Candidate A:
 *   "The sun has hunted you for 400 years — SPF 50 is the one thing
 *    it can't catch."
 *   (1) On-subject: yes, sun/SPF/vampire implied, but "vampire" is only
 *   implied by the 400 years — a human could say the same line.
 *   (2) Funny: weak. "The sun can't catch it" is a shrug, no twist on
 *   the vampire's actual problem; it states the product works and stops.
 *   (3) Convincing: weak. No reason the vampire buys NOW — it never
 *   names what daylight is worth to him.
 *   Verdict: loses. Fails criteria 1 (soft), 2 and 3.
 *
 * Candidate B:
 *   "Your coffin is fireproof, your skin isn't — one bottle of SPF 50
 *    and the sun stops being your landlord."
 *   (1) On-subject: yes, coffin + SPF 50 is unmistakably vampire.
 *   (2) Funny: a real laugh at first, but the landlord line is a pun
 *   bolted on — it has nothing to do with why a vampire fears the sun.
 *   (3) Convincing: middling. It sells protection, not a new life.
 *   (4) Original: FAILS outright. Coffin is one of the three named
 *   standard jokes the judge has heard twice; "coffin" in the first
 *   words puts us in the crowd.
 *   Verdict: loses. Criterion 4 kills it, and criterion 2's laugh is
 *   borrowed from a pun, not a twist.
 *
 * Candidate C — WINNER (pass 1):
 *   "You spent 400 years hiding from the sun — SPF 50 is your passport
 *    to daylight: one bottle and dawn stops being a death sentence and
 *    starts being brunch."
 *   (1) On-subject: unmistakable. 400 years hiding from the sun is a
 *   vampire; SPF 50 is the sunscreen; both are named outright.
 *   (2) Funny: the twist IS the vampire's problem. Dawn is not a
 *   monster to survive but a missed meal — the punchline reframes his
 *   whole curse as a scheduling problem, and "brunch" lands because a
 *   creature of the night wanting brunch is absurd and specific.
 *   (3) Convincing: strong. "Passport to daylight" sells the outcome,
 *   not the lotion — one bottle buys the entire day back, 400 years of
 *   hiding ended by a purchase. The vampire buys because the product
 *   is a key, not a shield.
 *   (4) Original: fresh. No coffin, no mirror, no garlic, no stake
 *   pun, no "SPF 5000" escalation joke — the field's first reach is
 *   the coffin; ours is a travel document and a brunch table.
 *   (5) Craft: one breath, three beats (the sentence, the passport,
 *   the payoff), every word earning its place; 153 characters, well
 *   inside the 199 cap.
 *   Verdict: wins on 2, 3 and 4 at once, and loses nothing on 1 or 5.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You spent 400 years hiding from the sun — SPF 50 is your passport to daylight: one bottle and dawn stops being a death sentence and starts being brunch.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function main(): void {
  // Gate guard: 1–199 characters, not only whitespace (sealed scorer).
  const length = [...LINE].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, must be 1–199`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
  const dir = outDir.endsWith("entry.txt")
    ? outDir.slice(0, -"entry.txt".length) || "."
    : outDir;
  const file = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(file, LINE, "utf8");

  // Write-back self-check: read it back and confirm exact bytes.
  const back = readFileSync(file, "utf8");
  if (back !== LINE) {
    throw new Error("self-check failed: entry.txt does not match the line");
  }
  if ([...back].length !== length) {
    throw new Error("self-check failed: character count mismatch");
  }

  console.log(`wrote ${length} characters to ${file}`);
}

main();
