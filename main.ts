// The Hundred-Play Pitch Jam: a four-line game pitch for "Mothlight".
// Writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate check: exactly 4 lines, 98 words, 521 characters (523 UTF-8 bytes) —
// plain text, no trailing newline. Revised 8 Dec 2026: concrete specifics —
// 1,000 moths, two bats, one raindrop, a 20-second glow, 12 rooftops, and a
// night-100 vote on whether the lamp stays lit.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINES = [
  'Mothlight',
  'You are the last lamp in a town of 1,000 moths, and every moth that reaches your glow trades you one of its memories.',
  'In the first 30 seconds you dim and brighten your light to steer moths past two bats and one raindrop across 12 rooftops, holding a 20-second glow to catch the brightest moth before it burns out.',
  'Each memory repaints your glow, reshuffles the rooftops, and retrains the bats, and on night 100 the moths vote whether your lamp stays lit \u2014 so no two nights, and no two lamps, ever play the same.',
];

const PITCH = LINES.join('\n');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), PITCH, 'utf8');
