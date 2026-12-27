import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input'))
  writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name).map((c) => c ^ 32 * ((c - 65 & 223) < 26)));
