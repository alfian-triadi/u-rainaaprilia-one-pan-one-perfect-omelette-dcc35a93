// One Pan, One Perfect Omelette — make.fun entry
// Writes the complete recipe as plain text to /output/entry.txt.
// Deterministic: no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `THE GOLDEN FRENCH OMELETTE — One Pan, 5 Minutes

For 1: 3 large eggs, 1 tbsp + 1 tsp butter, 2 tbsp grated Gruyere, 1 tbsp chopped chives, salt, white pepper, 1 tbsp cold water.

1. Whisk eggs, salt, pepper and water 30 seconds until uniform, no white streaks.
2. Melt butter in an 8-inch pan over medium heat, 1 minute, until foaming, not brown.
3. Pour in the eggs. Stir constantly 20 seconds until soft curds form.
4. Stop stirring, heat to low, scatter cheese and chives on one half. Cook 30 seconds until just set, still glossy.
5. Fold in thirds, slide onto a plate, rest 20 seconds. Serve at once.

VARIATIONS
- Mushroom & thyme: saute 3 sliced mushrooms in butter 2 minutes first, add thyme.
- Smoked salmon & dill: use 30 g salmon and 1 tsp dill instead of cheese.

TIPS
1. Cold water makes steam that keeps the inside fluffy.
2. Never let the butter brown — it means the pan is too hot and the eggs turn rubbery.
3. Pull it off while the top still looks wet; leftover heat finishes it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
