import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY: string = "After six years of drool, sweat, midnight punches, and being dropped on the floor for the cold side, I deserve a pillowcase that isn't also a confession.";
const MAX_CHARACTERS: number = 160;

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (ENTRY.length === 0 || ENTRY.length > MAX_CHARACTERS) {
  throw new Error(`Entry must be between 1 and ${MAX_CHARACTERS} characters.`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "./output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath: string = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, ENTRY + "\n", "utf8");

const readBack: string = fs.readFileSync(outputPath, "utf8").replace(/\r?\n$/, "");
if (readBack !== ENTRY) {
  throw new Error("Read-back verification failed.");
}

console.log(JSON.stringify({ entry: ENTRY, characters: ENTRY.length }));
