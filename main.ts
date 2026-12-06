// Entry for the make.fun bounty "Draw the Cutest Puppy".
//
// The artwork ships inside this repository as entry.png, right next to
// this script. Running the program simply delivers that picture to the
// output directory, untouched, so every run produces the same puppy.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.png");
copyFileSync(source, destination);

console.log(`Wrote the cutest puppy to ${destination}`);
