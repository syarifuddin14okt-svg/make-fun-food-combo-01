// Defend Your Weirdest Food Combo in One Line
// make.fun bounty: u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// Writes a single original line defending a weird food combination to
// <output dir>/entry.txt. The output directory is $MAKEFUN_OUTPUT_DIR
// (default /output). The line is one tight sentence, under 200 characters,
// naming the foods and arguing WHY they belong together: soy sauce's salty
// umami amplifies the sweetness of vanilla ice cream, the same flavour
// logic as salted caramel.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soy sauce on vanilla ice cream is salted caramel's worldly cousin: one salty, umami drop makes the sweet taste sweeter and the scoop twice as creamy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
