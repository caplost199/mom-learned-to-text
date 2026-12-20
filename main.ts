import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "HELLO THIS IS MOM I AM NOT YELLING THE BIG LETTERS HELP ME SEE BRING MILK AND TEXT BACK SO I KNOW THIS WORKED LOVE MOM";

function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`Line must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
}

selfCheck(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
