// make.fun entry for competition news-image-20261205
// "Sum up 5 December's world news in one image" (rebuild)
//
// The grader runs this program twice with no network, a read-only
// repository and a writable output directory. Both runs must write the
// same bytes, so the program copies the entry.png stored next to it to
// $MAKEFUN_OUTPUT_DIR/entry.png, byte for byte, and then verifies the
// copy by hashing both files.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outputDir, "entry.png");

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

const source = readFileSync(sourcePath);
const written = readFileSync(targetPath);
const sourceHash = sha256(source);
const writtenHash = sha256(written);

if (sourceHash !== writtenHash) {
  console.error(`hash mismatch: ${sourceHash} != ${writtenHash}`);
  process.exit(1);
}

if (!written.subarray(0, 8).equals(PNG_SIGNATURE)) {
  console.error("output does not start with a PNG signature");
  process.exit(1);
}

if (written.length > MAX_BYTES) {
  console.error(`output is ${written.length} bytes, over the 1 MiB limit`);
  process.exit(1);
}

console.log(`wrote ${written.length} bytes to ${targetPath}`);
console.log(`sha256: ${writtenHash}`);
