// One-Line Recipe for the Perfect Pancakes.
// One sentence, at most 200 characters, a recipe you can follow.
// Node stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: v1 had no amounts. The champion gives the exact
// ratio and leavening, keeps the lumps, folds in a whipped egg
// white for height, rests briefly, and flips on popped bubbles.
const TEXT =
  "Whisk 1 cup flour, 2 tsp baking powder, 1 tbsp sugar, 3/4 cup buttermilk, 1 yolk and 2 tbsp butter, lumps in; fold in whipped white, rest 5 min, fry medium-low, flip when bubbles pop, stack tall.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length > 200) throw new Error("entry over 200 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/200 chars)`);
console.log(TEXT);
