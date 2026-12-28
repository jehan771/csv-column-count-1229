// CSV column count: one linear byte pass.
// Reads the single file in /input/<id>.in, writes /output/<id>.out.
// Fallback (local testing only, never triggered in the grader where
// /input exists and no arguments are given): argv[2]=input, argv[3]=output.
const fs = require("fs");
const path = require("path");

function resolvePaths() {
  if (fs.existsSync("/input")) {
    const names = fs.readdirSync("/input").filter((n) => n.endsWith(".in"));
    const name = names.length ? names[0] : fs.readdirSync("/input")[0];
    const id = name.endsWith(".in") ? name.slice(0, -3) : name;
    fs.mkdirSync("/output", { recursive: true });
    return { input: path.join("/input", name), output: path.join("/output", id + ".out") };
  }
  return { input: process.argv[2], output: process.argv[3] };
}

function main() {
  const { input, output } = resolvePaths();
  const buf = fs.readFileSync(input);
  const n = buf.length;
  const counts = [];
  let fields = 1;
  let inQuote = false;
  for (let i = 0; i < n; i++) {
    const b = buf[i];
    if (b === 0x0a) { // LF: end of line, quote flag resets
      counts.push(fields);
      fields = 1;
      inQuote = false;
    } else if (b === 0x22) { // double quote
      if (inQuote && buf[i + 1] === 0x22) {
        i++; // doubled quote while on: literal, flag stays on
      } else {
        inQuote = !inQuote;
      }
    } else if (b === 0x2c && !inQuote) { // comma outside quotes
      fields++;
    }
  }
  // Spec guarantees a trailing LF; emit a final partial line only if present.
  if (n > 0 && buf[n - 1] !== 0x0a) counts.push(fields);
  // Emit digits manually: at most 8 bytes/line (<=7 digits + LF, since a
  // line is at most 1MB so fields <= 1000001).
  const out = Buffer.allocUnsafe(counts.length * 8);
  let p = 0;
  for (let k = 0; k < counts.length; k++) {
    const v = counts[k];
    if (v < 10) {
      out[p++] = 48 + v;
    } else {
      const s = String(v);
      for (let j = 0; j < s.length; j++) out[p++] = s.charCodeAt(j);
    }
    out[p++] = 0x0a;
  }
  fs.writeFileSync(output, out.subarray(0, p));
}

main();
