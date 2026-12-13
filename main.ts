import { writeFileSync, mkdirSync } from "node:fs";

// Yelp review spoken by a worn-out wallet. Setup (2 a.m. $47 lamp +
// gym app renewed, unopened since March) + reversal (the wallet IS the
// receipts). Concrete spending, star-rating energy, short turn.
const line = "One star. He bought a $47 lamp at 2am, renewed a gym app he hasn't opened since March. I hold the receipts. I am the receipts.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
// Guard: the entry must be a single line with no trailing newline.
if (line.includes("\n") || line !== line.trim()) throw new Error("entry must be one trimmed line");
writeFileSync(`${out}/entry.txt`, line);
