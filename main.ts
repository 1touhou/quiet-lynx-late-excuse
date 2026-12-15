import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry I'm late — my neighbor's cat sat on my car keys like a tiny landlord collecting rent, and moving her felt like an eviction I couldn't afford emotionally.";

function validate(value: string): void {
  if (value.length < 1 || value.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${value.length}`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (value !== value.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("line must not contain control characters");
    }
  }
}

validate(line);

const outputPath = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
const payload = Buffer.from(`${line}\n`, "utf8");
writeFileSync(outputPath, payload);

const written = readFileSync(outputPath);
if (!written.equals(payload)) {
  throw new Error("read-back verification failed");
}

console.log(line);
