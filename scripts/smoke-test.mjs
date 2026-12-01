// Load each page of the built site in Chromium and fail on console errors,
// uncaught exceptions, or broken search/filter behavior.
// Usage: node scripts/smoke-test.mjs [siteDir]   (default: _site)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { chromium } from 'playwright';

const siteDir = process.argv[2] || '_site';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.md': 'text/markdown', '.txt': 'text/plain' };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  try {
    const body = await readFile(join(siteDir, path || 'index.html'));
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const failures = [];

async function openPage(path) {
  const page = await browser.newPage();
  page.on('console', msg => {
    // No favicon is shipped; browsers request one anyway
    if (msg.type() === 'error' && !msg.location().url.endsWith('/favicon.ico')) {
      failures.push(`${path}: console error: ${msg.text()}`);
    }
  });
  page.on('pageerror', err => failures.push(`${path}: uncaught exception: ${err.message}`));
  await page.goto(base + path, { waitUntil: 'load' });
  return page;
}

try {
  // Home page: cards render, filter and search narrow the list
  const home = await openPage('index.html');
  const count = () => home.locator('.tool-card').count();
  const all = await count();
  if (all === 0) failures.push('index.html: no tool cards rendered');

  await home.click('.filter-btn[data-filter="forensics"]');
  const filtered = await count();
  if (!(filtered > 0 && filtered < all)) failures.push(`index.html: forensics filter shows ${filtered} of ${all} cards`);

  await home.click('.filter-btn[data-filter="all"]');
  await home.fill('#search-input', 'nmap');
  if ((await count()) !== 1) failures.push(`index.html: search "nmap" shows ${await count()} cards, expected 1`);

  // Category labels shown on the cards are searchable
  await home.fill('#search-input', 'penetration testing');
  if ((await count()) !== 3) failures.push(`index.html: search "penetration testing" shows ${await count()} cards, expected 3`);

  await home.click('#theme-toggle-btn');

  // Search and filter state round-trips through the URL
  const linked = await openPage('index.html?category=pentest&q=burp');
  const linkedCount = await linked.locator('.tool-card').count();
  const linkedFilter = await linked.getAttribute('.filter-btn.active', 'data-filter');
  if (linkedCount !== 1 || linkedFilter !== 'pentest') {
    failures.push(`index.html?category=pentest&q=burp: ${linkedCount} cards, active filter ${linkedFilter}`);
  }
  await linked.click('.filter-btn[data-filter="all"]');
  await linked.fill('#search-input', 'wire');
  const url = new URL(linked.url());
  if (url.searchParams.get('q') !== 'wire' || url.searchParams.has('category')) {
    failures.push(`index.html: URL not updated after search/filter (${url.search})`);
  }

  // Test environment page: loads cleanly, theme toggle works
  const test = await openPage('test-environment.html');
  const before = await test.getAttribute('html', 'data-theme');
  await test.click('#theme-toggle-btn');
  const after = await test.getAttribute('html', 'data-theme');
  if (before === after) failures.push('test-environment.html: theme toggle did not change the theme');
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`Smoke test failed (${failures.length}):`);
  failures.forEach(f => console.error(`  ${f}`));
  process.exit(1);
}
console.log('Smoke test OK.');
