// One-Star Reviews of Planet Earth — entry program.
// Writes the tournament-winning one-line review to entry.txt.
// Stdlib only (node:fs, node:path). Deterministic: same bytes every run.
// Authorised by the user's standing words: "gas in semua misi yang mepet,
// lu bisa cek sendiri kan" / "Gas gas pokoknya gaush nunggu gw bilang gas
// gas aja" / "Kalo kena flag gas langsung aja jgn nunggu gw" (2026-11-21).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Resolved from this file's own directory, never process.cwd().
const HERE = dirname(fileURLToPath(import.meta.url));

// Tournament winner (30+ candidates, head-to-head, single winner):
// 3 beats — 24-hour day / 25-hour body clock / jet-lagged in my own bed.
// Final clause is the punch, and the punch image ("in my own bed") is the
// last beat: jet lag is a travel condition, happening at home.
const REVIEW =
  "One star. The day is 24 hours but my body runs on a 25-hour clock, so every morning I wake up jet-lagged in my own bed.";

// Gate: the sealed scorer needs 1-159 characters, not only whitespace.
if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`review must be 1-159 chars, got ${REVIEW.length}`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review must not be only whitespace");
}

// Single-level mkdir only: recursive mkdir can spin forever on some
// filesystems (proven: /proc) instead of throwing, so never use it here.
// The output dir's parent must already exist (true for /output and /tmp).
function ensureDir(dir) {
  try {
    mkdirSync(dir);
  } catch (err) {
    if (!err || err.code !== "EEXIST") throw err;
  }
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
try {
  ensureDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
} catch {
  // Fallback: ./out resolved from this file's own directory, never cwd.
  const fallback = join(HERE, "out");
  ensureDir(fallback);
  writeFileSync(join(fallback, "entry.txt"), REVIEW, "utf8");
  console.log(`wrote ${REVIEW.length} chars to ${join(fallback, "entry.txt")}`);
  process.exit(0);
}
console.log(`wrote ${REVIEW.length} chars to ${join(outDir, "entry.txt")}`);
