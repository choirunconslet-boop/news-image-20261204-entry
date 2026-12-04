// news-image-20261204: "Sum up 4 December's world news in one image".
//
// The entry is a newspaper front page, "THE WORLD IN ONE DAY", drawn for
// Friday 4 December 2026: Kyiv under fire, the US Senate grilling Nvidia's
// chief, Big Tech's encryption warning, El Nino lingering into 2027, Kim
// Jong Un ending his China visit, plus India, oil and sport. The artwork
// is entry.png, held in this repository; this program copies it to the
// output path the grader reads. No network, no randomness: every run
// writes the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Fail loudly rather than ship a corrupt image: entry.png must start
// with the PNG signature, or the gate would reject the entry anyway.
const src = join(here, "entry.png");
const head = readFileSync(src).subarray(0, 8);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.equals(PNG_MAGIC)) throw new Error("entry.png is not a PNG");
copyFileSync(src, join(outDir, "entry.png"));
