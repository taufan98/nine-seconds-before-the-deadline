// Nine seconds before the deadline — a make.fun video-on-X entry (Node 22, standard library only).
//
// The entry is the X post itself: a 15-second vertical video about the final seconds before a
// contest closes (a 9-to-0 countdown, entries landing on the leaderboard one by one, the board
// locking at zero), ending on make.fun's referral end card. The video is posted natively on X
// from a public account with make.fun / @makefunai and the entrant's play code in the post's text.
// This program only hands the post's address to the house: it reads POST.json from the repository
// root and writes it to /output/POST.json, where the gate reads it. Nothing it writes about the
// post is scored — the house reads the post's views and interactions from X itself.
//
// Local check (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch (err) {
  console.error(`POST.json could not be read from ${source}: ${(err as Error).message}`);
  process.exit(1);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(target, raw);
// On success this program prints nothing: the gate reads /output/POST.json itself.
