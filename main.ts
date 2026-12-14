// Friday Force-Push Excuses — one line, written to /output/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry, I force-pushed main this Friday: I hallucinated a backup main where your commits still live, and I can cite it with total confidence.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
  chmodSync(path, 0o644);
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("entry.txt");
}
