// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// Writes a single original line defending a weird food combination to
// <output dir>/entry.txt. The output directory is $MAKEFUN_OUTPUT_DIR
// (default /output). The line is one tight sentence, under 200 characters,
// naming the foods and arguing WHY they belong together: soy sauce's salty
// umami amplifies the sweetness of vanilla ice cream, the same flavour
// logic as salted caramel — with the joke that the plain scoop was keeping
// a secret all along. The old ending claimed the scoop got "twice as
// creamy", which soy sauce cannot do; the new ending stays honest and
// lands the wit instead.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soy sauce on vanilla ice cream is salted caramel that studied abroad: one salty, umami drop makes the sweet taste sweeter and the plain scoop taste like it kept a secret.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check the same gate the sealed scorer applies: UTF-8 text of
// 1-199 characters, a single line, not only whitespace. Fail loudly
// instead of writing an entry the judge would list with Valid 0.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} chars, gate needs 1-199`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
