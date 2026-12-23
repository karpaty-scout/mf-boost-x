// Entry for the make.fun boost-posts bounty "Boost make.fun's newest posts on X".
// Node 22, standard library only: copy POSTS.json from the repo root into the output dir and exit 0.
// The scored artifacts are the four replies on X themselves (from one account, each replying directly
// to a different fresh post of @makefunai and carrying the play code makefun-castle-oasis-nugget);
// POSTS.json just tells the house where they are.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

const written = join(OUTPUT_DIR, 'POSTS.json');
console.log(`copied ${written}`);

