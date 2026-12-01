// Check that every internal link and asset in the built site resolves to a file.
// Usage: node scripts/check-links.mjs [siteDir]   (default: _site)
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';

const siteDir = process.argv[2] || '_site';

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

// href/src attributes in HTML, inline links in Markdown
function extractLinks(file, text) {
  const pattern = extname(file) === '.md'
    ? /\]\(([^)\s]+)\)/g
    : /\s(?:href|src)="([^"]*)"/g;
  return [...text.matchAll(pattern)].map(m => m[1]);
}

const problems = [];
const files = walk(siteDir).filter(f => ['.html', '.md'].includes(extname(f)));

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const link of extractLinks(file, text)) {
    if (/^(https?:|mailto:|data:|#)/.test(link) || link === '') continue;

    const where = `${relative(siteDir, file)} -> ${link}`;
    if (link.startsWith('/')) {
      // The site is served under /<repo>/, so root-absolute paths escape it
      problems.push(`${where} (root-absolute path; use a relative link)`);
      continue;
    }

    const target = join(dirname(file), decodeURI(link.split(/[?#]/)[0]));
    if (!existsSync(target) || (statSync(target).isDirectory() && !existsSync(join(target, 'index.html')))) {
      problems.push(`${where} (not found)`);
    }
  }
}

if (problems.length) {
  console.error(`Broken internal links (${problems.length}):`);
  problems.forEach(p => console.error(`  ${p}`));
  process.exit(1);
}
console.log(`Links OK: ${files.length} files checked.`);
