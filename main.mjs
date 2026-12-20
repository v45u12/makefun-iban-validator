import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";

function isLetter(c) { return c >= 65 && c <= 90; }
function isDigit(c) { return c >= 48 && c <= 57; }

function check(raw) {
  let s = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== " ") s += ch;
  }
  s = s.toUpperCase();
  const c0 = s.charCodeAt(0), c1 = s.charCodeAt(1);
  const cc = isLetter(c0) && isLetter(c1) ? s.slice(0, 2) : "XX";
  const n = s.length;
  if (n < 15 || n > 34 || cc === "XX") return cc + " INVALID";
  if (!isDigit(s.charCodeAt(2)) || !isDigit(s.charCodeAt(3))) return cc + " INVALID";
  for (let i = 4; i < n; i++) {
    const c = s.charCodeAt(i);
    if (!isDigit(c) && !isLetter(c)) return cc + " INVALID";
  }
  // mod-97 over the rearranged string, expanding letters to two digits,
  // folded incrementally so no big integers are ever built.
  let rem = 0;
  for (let k = 0; k < n; k++) {
    const c = s.charCodeAt(k < n - 4 ? k + 4 : k - (n - 4));
    if (isDigit(c)) {
      rem = (rem * 10 + (c - 48)) % 97;
    } else {
      const v = c - 55; // A=10 .. Z=35
      rem = (rem * 10 + ((v / 10) | 0)) % 97;
      rem = (rem * 10 + (v % 10)) % 97;
    }
  }
  return cc + (rem === 1 ? " VALID" : " INVALID");
}

function processText(text) {
  if (text === "") return "";
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].endsWith("\r") ? lines[i].slice(0, -1) : lines[i];
    out[i] = check(line);
  }
  return out.length ? out.join("\n") + "\n" : "";
}

function runFiles() {
  const names = readdirSync("/input").filter((n) => n.endsWith(".in")).sort();
  if (names.length === 0) return false;
  mkdirSync("/output", { recursive: true });
  for (const name of names) {
    const path = "/output/" + name.slice(0, -3) + ".out";
    writeFileSync(path, processText(readFileSync("/input/" + name, "utf8")));
    chmodSync(path, 0o644);
  }
  return true;
}

if (!(existsSync("/input") && runFiles())) {
  process.stdout.write(processText(readFileSync(0, "utf8")));
}
