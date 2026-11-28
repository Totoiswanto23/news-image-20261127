// Entry runner for the news-image-20261127 make.fun bounty.
//
// It validates the finished entry image (entry.png, sitting next to this
// file) and copies it byte-for-byte into the output directory, then checks
// the copy matches the original by comparing SHA-256 hashes.
//
// Usage:
//   MAKEFUN_OUTPUT_DIR=/output node main.ts
//
// No network access, no dependencies beyond the Node standard library.

import { createHash } from "node:crypto";
import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

// The eight bytes every PNG file starts with. Checking them first makes
// sure we are looking at a real PNG before trusting anything else in it.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function sha256Of(filePath) {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex");
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");

  let data;
  try {
    data = readFileSync(source);
  } catch {
    fail(`could not read ${source}`);
  }

  if (data.length > MAX_BYTES) {
    fail(`entry.png is ${data.length} bytes, over the ${MAX_BYTES} byte limit`);
  }

  if (
    data.length < 33 ||
    !data.subarray(0, 8).equals(PNG_SIGNATURE) ||
    data.toString("ascii", 12, 16) !== "IHDR"
  ) {
    fail("entry.png is not a whole PNG file (bad signature or missing IHDR)");
  }

  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    fail(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} limit`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
  const target = join(outDir, "entry.png");
  try {
    mkdirSync(outDir, { recursive: true });
    copyFileSync(source, target);
  } catch (error) {
    fail(`could not write ${target}: ${error.message}`);
  }

  const sourceHash = sha256Of(source);
  const copyHash = sha256Of(target);
  if (sourceHash !== copyHash) {
    fail("copy check failed: the output hash does not match entry.png");
  }

  const size = statSync(target).size;
  console.log(
    `ok: copied entry.png (${size} bytes, ${width}x${height}) to ${target} (sha256 ${copyHash})`,
  );
}

main();
