const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const contentDir = path.join(root, 'content');
const obsoleteUrls = [
  'journey.ergohaven.xyz',
  'https://eh.works/vial',
  'https://eh.industries/vial',
  'https://vial.ergohaven.xyz',
];

function markdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? markdownFiles(file) : file.endsWith('.md') ? [file] : [];
  });
}

const files = markdownFiles(contentDir);
assert.ok(files.length > 0, 'No content files found');

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const url of obsoleteUrls) {
    assert.ok(!text.includes(url), `${url} is still present in ${path.relative(root, file)}`);
  }
}

console.log(`PASS legacy documentation URL check (${files.length} content files)`);
