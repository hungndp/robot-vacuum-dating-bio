import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the funniest dating-app bio a robot vacuum would write.
// One mechanism (bumping the same chair leg daily), one incident, twist word last.
const TEXT =
  "I bump into the same chair leg every single day and I still say sorry. Swipe right \u2014 I'm loyal, I'm polite, and I'm concussed.";

const MAX_CHARS = 160;

// Kit gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-160 chars,
// not only whitespace, a single line.
if (!TEXT || !TEXT.trim() || TEXT.length > MAX_CHARS || TEXT.includes("\n")) {
  throw new Error(
    `Bio must be a single non-blank line of 1-${MAX_CHARS} chars; got ${TEXT.length} chars.`,
  );
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // uid-65534-safe: create the dir, then clear only its CONTENTS, never the dir itself.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  // Byte-identical to the intended line: no trailing newline.
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
