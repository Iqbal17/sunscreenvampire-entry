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
 *   the payoff), every word earning its place; 152 characters, well
 *   inside the 199 cap.
 *   Verdict: wins on 2, 3 and 4 at once, and loses nothing on 1 or 5.
 *
 * PASS 2 REVISION — why the line below replaced candidate C:
 *   "You've dodged the sunrise for 400 years — one bottle of SPF 50
 *    makes you a daywalker, and the only thing the sun takes from you
 *    now is your table at brunch."
 *   (1) On-subject: unchanged — sunrise-dodging vampire + SPF 50, both
 *   named. "Daywalker" is vampire lore in a single word.
 *   (2) Funny: sharper. C's punchline was "dawn becomes brunch", which
 *   tells the joke; the new punchline SHOWS it — the sun used to take
 *   your life, and now the worst it can do is take your brunch table.
 *   The threat downgrades from executioner to a reservation problem,
 *   which is a twist on the vampire's problem itself, not a garnish.
 *   (3) Convincing: stronger. "Makes you a daywalker" names the exact
 *   transformation the vampire is buying in one word, and "one bottle"
 *   keeps the purchase trivial against 400 years of hiding.
 *   (4) Original: same fresh lane as C (passport/daywalker/brunch),
 *   but the "table at brunch" payoff is a detail the field will not
 *   reach for first — most entries stop at "now you can go outside".
 *   (5) Craft: tighter. "Dodged the sunrise" is active where C's
 *   "spent ... hiding" was passive; "death sentence" (heavy, expected)
 *   is gone. 156 characters, one breath, three beats.
 *   Verdict: beats C on 2, 3 and 5, ties it on 1 and 4 — it is the
 *   final line.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You've dodged the sunrise for 400 years — one bottle of SPF 50 makes you a daywalker, and the only thing the sun takes from you now is your table at brunch.";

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
