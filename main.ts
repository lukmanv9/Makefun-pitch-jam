// The Hundred-Play Pitch Jam: a four-line game pitch for "Mothlight".
// Writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate check: exactly 4 lines, 80 words, 427 characters (433 UTF-8 bytes) —
// inside the 120-word / 800-character limit, plain text, no trailing newline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINES = [
  'Mothlight',
  'You are the last lamp in a town of moths, and every moth that reaches your glow trades you one of its memories.',
  'In the first 30 seconds you dim and brighten your light to steer three moths past bats and raindrops, catching the brightest one before it burns out.',
  'Each moth\u2019s memory repaints your glow, reshuffles the rooftops, and retrains which bats hunt you, so no two nights \u2014 and no two lamps \u2014 ever play the same.',
];

const PITCH = LINES.join('\n');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), PITCH, 'utf8');
