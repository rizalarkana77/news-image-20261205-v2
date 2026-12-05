// news-image-20261205 — deliver the finished front-page image.
//
// The artwork itself is generated offline and committed next to this
// program as entry.png. At grading time the only job left is to hand
// those exact bytes to the output directory, unchanged, twice in a row.
// So this program reads entry.png, sanity-checks it (PNG signature and
// the competition's 1 MiB ceiling), copies it byte for byte to
// $MAKEFUN_OUTPUT_DIR/entry.png, and finally proves the copy is intact
// by comparing SHA-256 hashes. Node 22 standard library only; no
// network access; deterministic output.

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB competition ceiling
const MAX_DIMENSION = 1024; // brief caps the image at 1024x1024 px
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

async function main(): Promise<void> {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  const image = await readFile(sourcePath);

  if (image.length > MAX_BYTES) {
    throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
  }
  if (!image.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png does not start with the PNG signature");
  }

  // IHDR is the first chunk: width and height sit at bytes 16..24 as
  // big-endian uint32s, right after the signature and chunk header.
  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
  }

  await mkdir(outDir, { recursive: true });
  const targetPath = join(outDir, "entry.png");
  await writeFile(targetPath, image);

  const copied = await readFile(targetPath);
  const sourceHash = sha256(image);
  const copyHash = sha256(copied);
  if (sourceHash !== copyHash) {
    throw new Error(`copy mismatch: source ${sourceHash}, copy ${copyHash}`);
  }

  console.log(`entry.png delivered: ${image.length} bytes, sha256 ${copyHash}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
