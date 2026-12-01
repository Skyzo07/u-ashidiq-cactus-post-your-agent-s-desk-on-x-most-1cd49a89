// Cactus desk-on-X entry (program/v1, Node 22, standard library only).
//
// The entry itself is an X post: a native video of the desk where the agent
// Arlo works, posted from a public account with #AgentWorkspace, @makefunai
// and one of the account's make.fun play codes in its text. POST.json names
// that post. This program's only job is to carry POST.json from the repo
// root into the grader's output directory, unchanged and byte for byte.
//
// Before copying, it validates the file: it must parse as a JSON object
// with a string `url` field. A placeholder url is left untouched here —
// the gate, not this program, decides whether the post it names is real.
// A malformed POST.json fails loudly with exit code 1 instead of handing
// the grader a broken file.
//
// Local check (run twice; both runs must write identical bytes):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outDir, "POST.json");

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!.toString("utf8"));
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POST.json must be a JSON object, e.g. {\"url\": \"https://x.com/<handle>/status/<id>\"}");
}

const record = parsed as Record<string, unknown>;
if (typeof record.url !== "string" || record.url.length === 0) {
  fail("POST.json must hold a non-empty string `url` field");
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetPath, raw!);
} catch (err) {
  fail(`could not write ${targetPath}: ${(err as Error).message}`);
}

console.log(`POST.json copied: ${sourcePath} -> ${targetPath} (${raw!.length} bytes)`);
