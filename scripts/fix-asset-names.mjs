// Sites asset paths cannot contain "~". Docusaurus emits
// assets/js/runtime~main.<hash>.js, so rename it and fix the references.
import {readdirSync, readFileSync, writeFileSync, renameSync, statSync} from 'node:fs';
import {join, basename} from 'node:path';

const buildDir = 'build';
const assetsDir = join(buildDir, 'assets', 'js');
const renames = [];

for (const name of readdirSync(assetsDir)) {
  if (name.includes('~')) {
    const next = name.replaceAll('~', '-');
    renameSync(join(assetsDir, name), join(assetsDir, next));
    renames.push([name, next]);
  }
}

if (renames.length === 0) {
  console.log('No asset names to fix.');
  process.exit(0);
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(js|html|css|json|txt)$/.test(basename(p))) {
      let text = readFileSync(p, 'utf8');
      let changed = false;
      for (const [from, to] of renames) {
        if (text.includes(from)) {
          text = text.split(from).join(to);
          changed = true;
        }
      }
      if (changed) writeFileSync(p, text);
    }
  }
}

walk(buildDir);
for (const [from, to] of renames) console.log(`renamed ${from} -> ${to}`);
