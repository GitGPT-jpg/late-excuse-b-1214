import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Sorry I'm late — I waved at a security camera thinking it was a friend,";
const punch = "and then felt too committed to the friendship to turn around for three blocks.";

function validate(line: string): string {
  if ((line.match(/[.!?]/g) || []).length !== 1) throw new Error("must be one sentence");
  if (line.includes("\n")) throw new Error("must be one line");
  if (line.length < 1 || line.length > 160) throw new Error("length out of range");
  return line;
}

const line = validate(`${opener} ${punch}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
