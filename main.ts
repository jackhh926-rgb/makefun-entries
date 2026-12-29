// Balanced brackets checker for make.fun.
// Reads the single /input/<id>.in file and writes /output/<id>.out:
// one lowercase true/false line per input line, LF-terminated.
// Only () [] {} count; every other byte is ignored. Lines end at LF only.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((n) => n.endsWith(".in"));
if (!name) process.exit(0);
const id = name.slice(0, -3);
const data = readFileSync(`${inputDir}/${name}`);

const out = [];
const stack = [];
let ok = true;

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    // LF: end of line
    out.push(ok && stack.length === 0 ? "true\n" : "false\n");
    stack.length = 0;
    ok = true;
  } else if (b === 40) {
    stack.push(41); // ( expects )
  } else if (b === 91) {
    stack.push(93); // [ expects ]
  } else if (b === 123) {
    stack.push(125); // { expects }
  } else if (b === 41 || b === 93 || b === 125) {
    if (stack.pop() !== b) ok = false;
  }
  // every other byte is ignored entirely
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${id}.out`, out.join(""));
