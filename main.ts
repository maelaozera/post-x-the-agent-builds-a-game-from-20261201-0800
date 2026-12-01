import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Entry program for the make.fun bounty
// "The agent builds a game from one prompt".
// All it does is copy POST.json from this repository to /output.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");
if (!existsSync(source)) {
  throw new Error(`POST.json not found in ${botDir}`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
