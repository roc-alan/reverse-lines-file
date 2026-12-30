import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name);

// A line ends at each LF. A trailing LF ends the last line and starts
// no further line; a last line without an LF is still a line. An empty
// file has no lines at all.
const starts: number[] = [];
let lineStart = 0;
let newline = bytes.indexOf(10, 0);
while (newline !== -1) {
  starts.push(lineStart);
  lineStart = newline + 1;
  newline = bytes.indexOf(10, lineStart);
}
const endsWithNewline =
  bytes.length > 0 && bytes[bytes.length - 1] === 10;
if (lineStart < bytes.length) {
  starts.push(lineStart);
}
// The end of a line is one byte before the next line starts; the last
// line ends at the final LF, or at the end of the file without one.
const lastEnd = endsWithNewline ? bytes.length - 1 : bytes.length;

const output = Buffer.allocUnsafe(
  bytes.length + (bytes.length > 0 && !endsWithNewline ? 1 : 0),
);
let position = 0;
for (let line = starts.length - 1; line >= 0; line--) {
  const end = line + 1 < starts.length ? starts[line + 1] - 1 : lastEnd;
  bytes.copy(output, position, starts[line], end);
  position += end - starts[line];
  output[position++] = 10;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), output);
