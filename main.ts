// Whitespace squeezer: collapse space/tab runs, trim line ends, max one blank line.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
function squeeze(input: string): string {
  const lines = input.split("\n").map(l => l.replace(/[ \t]+/g, " ").replace(/^ | $/g, ""));
  const out: string[] = [];
  let blank = false;
  for (const l of lines) {
    if (l === "") { if (!blank && out.length) out.push(""); blank = true; }
    else { out.push(l); blank = false; }
  }
  while (out.length && out[out.length - 1] === "") out.pop();
  return out.length ? out.join("\n") + "\n" : "";
}
const arg = process.argv[2];
if (arg) process.stdout.write(squeeze(readFileSync(arg, "utf8")));
else {
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input"))
    if (f.endsWith(".in")) writeFileSync("/output/" + f.replace(/\.in$/, ".out"), squeeze(readFileSync("/input/" + f, "utf8")));
}

# Revised: tightened wording/logic after a second read.
