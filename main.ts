// Reverse line order only: LF ends a line, a trailing LF ends the last
// line (it does not add an empty one), and every other byte stays put.
// Empty input stays empty; a lone LF is one empty line, kept as one LF.
const fs = require("fs");
const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
const data = fs.readFileSync("/input/" + name);
let out;
if (data.length === 0) {
  out = Buffer.alloc(0);
} else {
  const text = data.toString("utf8");
  const lines = text.split("\n");
  // Drop only the phantom piece after a trailing LF.
  if (lines[lines.length - 1] === "") lines.pop();
  out = Buffer.from(lines.reverse().join("\n") + "\n", "utf8");
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out);
