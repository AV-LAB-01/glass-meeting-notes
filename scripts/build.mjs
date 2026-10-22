// Copies the runnable static app + demo + assets into dist/.
// Node built-ins only, no dependencies.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIST = path.join(ROOT, 'dist');

// Top-level entries excluded from the build output.
const EXCLUDE_NAMES = new Set([
  'tests',
  'scripts',
  'dist',
  'node_modules',
  'CREDENTIALS.md',
  'PRD.md',
  'SOUL.md',
  'BRAND.md',
  'DESIGN.md',
  'ISSUES.md',
  'AGENT-LOCK.md',
  'STORE-LISTING.md',
  'PROMO-ASSETS.md',
  'store-listing.md',
  'checklist.md',
  'GLASS-LOOP-NOTES.md',
  'README.md',
  'package.json',
  'package-lock.json',
  '.git',
  '.gitignore'
]);

function isUnrealStub(name) {
  return /^v(101|201|301)/i.test(name);
}

function shouldExclude(name) {
  if (EXCLUDE_NAMES.has(name)) return true;
  if (isUnrealStub(name)) return true;
  if (name.endsWith('.md') && !EXCLUDE_NAMES.has(name)) {
    // Exclude any other internal markdown docs not explicitly runtime assets.
    return true;
  }
  return false;
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    if (path.dirname(src) === ROOT || src === ROOT) {
      // Only applied at top level via shouldExclude below (same check works for nested too,
      // but top-level is where the doc/test/script folders live).
    }
    if (shouldExclude(entry.name) || entry.name.startsWith('.') || /(?:credential|secret|token|key)/i.test(entry.name)) continue;
    if (src === ROOT && !['index.html', 'demo.html', 'filter-test.html', 'marketing.html', 'privacy-policy.html', 'terms.html', 'meeting-utils.js', 'sw.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'og-image.png', 'assets', 'locales', 'store-art'].includes(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(s, d);
    } else if (entry.isFile()) {
      await fs.copyFile(s, d);
    }
  }
}

async function main() {
  await fs.mkdir(DIST, { recursive: true });
  await copyDir(ROOT, DIST);
  console.log('Built static app into ' + DIST);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
