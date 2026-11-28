// Entry for make.fun bounty "Sum up 27 November's world news in one image"
// (news-image-20261127). Node 22, standard library only.
//
// The image is entry.png beside this file. It was drawn while building the
// entry by gen_image.py (PIL + DejaVu Sans, run once, offline). This program
// copies it to /output/entry.png, byte for byte, so two runs write the same
// bytes and the gate sees exactly the image in the repository.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const source = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(source);

// The gate wants a PNG or JPEG of at most 1 MiB and at most 1024x1024 px.
// This entry.png is a PNG, so read its width and height from its IHDR chunk
// (bytes 16-23) and warn on stderr if it is past a limit. The gate itself
// still decides; this only shows a problem early on a local run.
const isPng = bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50
  && bytes[2] === 0x4e && bytes[3] === 0x47;
if (!isPng) console.error('main.ts: entry.png is not a PNG');
if (isPng) {
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (bytes.length > 1048576) console.error(`main.ts: entry.png is ${bytes.length} bytes (max 1048576)`);
  if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} pixels (max 1024x1024)`);
}

copyFileSync(source, join(outDir, 'entry.png'));

// Confirm the copy landed whole: the output file must be the same size.
const copied = statSync(join(outDir, 'entry.png')).size;
if (copied !== bytes.length) throw new Error(`main.ts: copied ${copied} bytes, expected ${bytes.length}`);
console.log(`main.ts: copied entry.png (${statSync(source).size} bytes) to ${join(outDir, 'entry.png')}`);
