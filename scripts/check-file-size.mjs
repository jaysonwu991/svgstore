import fs from 'node:fs';
import path from 'node:path';

const MAX_LINES = 150;
const roots = ['src', 'test', 'scripts'];
const extensions = new Set(['.mjs', '.ts']);
const oversized = [];

const visit = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      visit(file);
    } else if (extensions.has(path.extname(entry.name))) {
      const lines = fs.readFileSync(file, 'utf8').split('\n').length;
      if (lines > MAX_LINES) oversized.push({ file, lines });
    }
  }
};

for (const root of roots) visit(root);

if (oversized.length > 0) {
  for (const { file, lines } of oversized) {
    console.error(`${file}: ${lines} lines (maximum ${MAX_LINES})`);
  }
  process.exitCode = 1;
} else {
  console.log(`All source files are at most ${MAX_LINES} lines`);
}
