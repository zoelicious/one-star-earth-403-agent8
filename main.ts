// One-Star Earth — an alien's verdict on Earth's queues.
// The alien reviewer stayed on Earth for one holiday and spent it
// standing in lines: for food, for the toilet, for the view.
// A one-star review of a planet where waiting is the main attraction.
// The queues even queue: a line for the line, like a hotel whose best
// amenity is its own waiting list — the complaint itself is the facility.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const defaultOut = join(scriptDir, "output");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || defaultOut;
mkdirSync(outDir, { recursive: true });
const text = "Everything here requires a queue: the food, the toilet, the view, and the queue for the queue. One star; I spent my holiday standing still.";
writeFileSync(join(outDir, "entry.txt"), text);
