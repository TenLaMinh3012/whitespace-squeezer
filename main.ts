// Whitespace squeezer: collapse space/tab runs to one space, trim
// line ends, and allow at most one consecutive blank line. Leading
// and trailing blank lines are removed entirely.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";

function squeeze(input: string): string {
  // Normalize each line first: single spaces inside, nothing at edges.
  const lines = input
    .split(/\r?\n/)
    .map((l) => l.replace(/[ \t]+/g, " ").replace(/^ | $/g, ""));

  // Then collapse blank-line runs, skipping blanks before any content.
  const out: string[] = [];
  let blank = false;
  for (const l of lines) {
    if (l === "") {
      if (!blank && out.length) out.push("");
      blank = true;
    } else {
      out.push(l);
      blank = false;
    }
  }

  // No trailing blank line; exactly one final newline when non-empty.
  while (out.length && out[out.length - 1] === "") out.pop();
  return out.length ? out.join("\n") + "\n" : "";
}

const arg = process.argv[2];
if (arg) {
  // Single-file mode: result goes to stdout.
  process.stdout.write(squeeze(readFileSync(arg, "utf8")));
} else {
  // Batch mode: every /input/*.in becomes /output/*.out.
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input")) {
    if (f.endsWith(".in")) {
      writeFileSync(
        "/output/" + f.replace(/\.in$/, ".out"),
        squeeze(readFileSync("/input/" + f, "utf8")),
      );
    }
  }
}
