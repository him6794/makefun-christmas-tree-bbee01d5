import { writeFileSync, mkdirSync } from 'node:fs';

// One line spoken by the Christmas tree itself on Christmas morning: a tired tree's
// complaint after a night of holding ornaments, lights and a crooked star. Gate: at most
// 200 characters.
const LINE =
  'I held your crooked star for three weeks, refilled my own water bowl, and now at 6 a.m. you shake me like a vending machine — Merry Christmas to me: I am the decoration that pays rent in pine needles.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
