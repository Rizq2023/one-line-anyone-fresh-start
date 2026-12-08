import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is one plain sentence of advice for someone starting
// over. Instead of the familiar "take one small step" genre, it
// names a concrete act for today: call someone who knew you
// before the hard stretch and ask what you were good at. Their
// memory of your strengths can carry you until your own returns.
const line =
  "Today, call someone who knew you before this and ask what you were good at; borrow their memory until yours returns.";

// Gate guard: the bounty accepts 1 to 120 characters of UTF-8
// text that is not only white space, in one sentence.
if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (line.trim() !== line) {
  throw new Error("entry line must not carry edge white space");
}
if (line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, over the 120 gate`);
}
if (/\s{2,}/.test(line) || line.includes("\n")) {
  throw new Error("entry line must stay on one line with single spaces");
}
const enders = line.match(/[.!?](?=\s|$)/g) ?? [];
if (enders.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");

// Read the file back so a short or mangled write fails here
// instead of reaching the judge as a different line.
const written = readFileSync(target, "utf8");
if (written !== line) {
  throw new Error("read-back does not match the entry line");
}
console.log(`wrote ${line.length} characters to ${target} and verified the read-back`);
