// One-Star Earth — an alien's verdict on Earth's room service.
// The alien reviewer ordered dinner to the room and waited so long
// the food arrived colder than the planet's night side.
// A one-star review of a hotel where the kitchen sits downstairs
// yet the meal still travels further than the guest ever did.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const defaultOut = join(scriptDir, "output");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || defaultOut;
mkdirSync(outDir, { recursive: true });
const text = "Room service took two hours, arrived cold, and charged a delivery fee for the journey from the kitchen downstairs. One star; the food travelled further than I did.";
writeFileSync(join(outDir, "entry.txt"), text);
