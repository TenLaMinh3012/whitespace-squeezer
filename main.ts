// Whitespace squeezer: byte pass. Collapse space/tab runs to one
// space inside a line, drop runs at line edges, keep every LF.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";

function squeeze(buf: Buffer): Buffer {
  const out = Buffer.allocUnsafe(buf.length);
  let o = 0;
  let atLineStart = true;
  let pendingSpace = false;
  for (let i = 0; i < buf.length; i++) {
    const b = buf[i];
    if (b === 10) {
      pendingSpace = false;
      out[o++] = 10;
      atLineStart = true;
    } else if (b === 32 || b === 9) {
      if (!atLineStart) pendingSpace = true;
    } else {
      if (pendingSpace) {
        out[o++] = 32;
        pendingSpace = false;
      }
      out[o++] = b;
      atLineStart = false;
    }
  }
  return out.subarray(0, o);
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(inDir)) {
  if (f.endsWith(".in")) {
    writeFileSync(
      outDir + "/" + f.replace(/\.in$/, ".out"),
      squeeze(readFileSync(inDir + "/" + f)),
    );
  }
}
