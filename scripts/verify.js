'use strict';

/* =========================================================================
 * Automated Portfolio QA & Cloudflare Integrity Suite (`npm run verify`)
 * Zero external dependencies — verifies Cloudflare Workers config, JS/ESM
 * syntax, asset references, zero legacy strings, static allow-list security,
 * API endpoints & HTTP 206 audio streaming.
 * ========================================================================= */

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { execFileSync } = require('child_process');
const { createAppServer } = require('../server/index');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
let passed = 0;

function pass(label) {
  passed += 1;
  console.log('  [PASS]', label);
}

function stripJsoncComments(raw) {
  // Strip // line comments outside strings while preserving URLs like https://
  return raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^(\s*)\/\/.*$/gm, '$1')
    .replace(/,\s*([}\]])/g, '$1');
}

function request(port, method, reqPath, { headers = {}, body = null } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, method, path: reqPath, headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks).toString('utf8')
      }));
    });
    req.on('error', reject);
    if (body !== null) req.write(body);
    req.end();
  });
}

async function run() {
  console.log('\nRunning Vivek Vyas Portfolio (Cloudflare Edition) Verification Suite...\n');

  // 1. JavaScript & ESM syntax checks across client, local server & Cloudflare Worker
  const jsFiles = [
    'server.js',
    'server/config.js',
    'server/store.js',
    'server/api.js',
    'server/static.js',
    'server/index.js',
    'worker/index.mjs',
    'public/src/js/theme-init.js',
    'public/src/data/portfolio.js',
    'public/src/js/app.js',
    'public/src/js/extras.js',
    'scripts/verify.js'
  ];
  for (const rel of jsFiles) {
    execFileSync(process.execPath, ['--check', path.join(ROOT, rel)]);
  }
  pass(`All ${jsFiles.length} JavaScript & ESM modules pass syntax check`);

  // 2. Cloudflare Workers configuration, Worker contract & zero Vercel leftovers
  assert(!fs.existsSync(path.join(ROOT, 'vercel.json')), 'vercel.json must not exist in Cloudflare build');
  assert(!fs.existsSync(path.join(ROOT, 'api')), 'api/ Vercel directory must not exist in Cloudflare build');
  assert(fs.existsSync(path.join(PUBLIC_DIR, '_headers')), 'public/_headers is required');
  assert(fs.existsSync(path.join(PUBLIC_DIR, '_redirects')), 'public/_redirects is required');

  const wranglerRaw = fs.readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8');
  const wrangler = JSON.parse(stripJsoncComments(wranglerRaw));
  assert.strictEqual(wrangler.main, 'worker/index.mjs');
  assert(Array.isArray(wrangler.compatibility_flags) && wrangler.compatibility_flags.includes('nodejs_compat'));
  assert.strictEqual(wrangler.assets.directory, './public');
  assert.strictEqual(wrangler.assets.binding, 'ASSETS');
  assert.strictEqual(wrangler.assets.not_found_handling, 'single-page-application');
  assert(wrangler.assets.run_worker_first.includes('/api/*'));
  assert.strictEqual(wrangler.durable_objects.bindings[0].name, 'PORTFOLIO_STATE');
  assert.strictEqual(wrangler.durable_objects.bindings[0].class_name, 'PortfolioState');
  assert(wrangler.migrations[0].new_sqlite_classes.includes('PortfolioState'));
  assert.strictEqual(wrangler.observability.enabled, true);
  assert.strictEqual(wrangler.observability.logs.enabled, true);
  assert.strictEqual(wrangler.observability.traces.enabled, true);

  const workerSrc = fs.readFileSync(path.join(ROOT, 'worker/index.mjs'), 'utf8');
  assert(workerSrc.includes('export class PortfolioState extends DurableObject'));
  assert(workerSrc.includes('env.PORTFOLIO_STATE.getByName('));
  assert(workerSrc.includes('env.ASSETS.fetch('));
  assert(workerSrc.includes('crypto.randomUUID()'));
  assert(!workerSrc.includes('Math.random('), 'Worker should use crypto.randomUUID(), never Math.random()');
  pass('Cloudflare wrangler.jsonc, Worker DO bindings, observability & edge rules validated (zero Vercel leftovers)');

  // 3. Verify all /src/... and /v2/... paths referenced in public HTML, CSS & data exist on disk
  const scanFiles = [
    'public/index.html',
    'public/resume.html',
    'public/src/data/portfolio.js',
    'public/src/styles/base.css',
    'public/src/styles/theme.css',
    'public/src/styles/case-studies.css',
    'public/src/styles/overrides.css'
  ];
  const missing = [];
  for (const rel of scanFiles) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    for (const m of text.matchAll(/(?:src|href)=["'](\/(?:src|v2)\/[^"'?#]+)["']|url\(["']?(\/(?:src|v2)\/[^"')?#]+)["']?\)/g)) {
      const asset = m[1] || m[2];
      if (!asset || asset.includes('${')) continue;
      const diskPath = path.join(PUBLIC_DIR, asset.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) missing.push(`${rel} -> ${asset}`);
    }
  }
  const dataSrc = fs.readFileSync(path.join(PUBLIC_DIR, 'src/data/portfolio.js'), 'utf8');
  for (const m of dataSrc.matchAll(/['"]((?:app-|photo-|vivek-)[a-z0-9-]+\.(?:jpg|png|webp))['"]/gi)) {
    const diskPath = path.join(PUBLIC_DIR, 'v2', 'vivek', m[1]);
    if (!fs.existsSync(diskPath)) missing.push(`public/src/data/portfolio.js -> /v2/vivek/${m[1]}`);
  }
  assert.strictEqual(missing.length, 0, 'Missing referenced assets:\n' + missing.join('\n'));
  pass('All referenced /src/ and /v2/ assets exist inside public/');

  // 4. Brand hygiene check (no legacy template owner strings in public HTML/data/manifest)
  const brandFiles = [
    'public/index.html',
    'public/resume.html',
    'public/src/data/portfolio.js',
    'public/v2/icon/site.webmanifest'
  ];
  for (const rel of brandFiles) {
    const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert(!/james\s*chugh|chugh\.james/i.test(txt), `Found legacy template string in ${rel}`);
  }
  pass('Zero legacy template owner strings across public HTML, data & webmanifest');

  // 5. Spin up ephemeral test server on random port (0) and verify routes, security & APIs
  const visitsFile = path.join(ROOT, '.data', 'visits.json');
  const prevVisits = fs.existsSync(visitsFile) ? fs.readFileSync(visitsFile, 'utf8') : null;

  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const home = await request(port, 'GET', '/');
    assert.strictEqual(home.status, 200);
    assert(home.body.includes('/src/data/portfolio.js'), 'index.html should load /src/data/portfolio.js');
    assert.strictEqual(home.headers['x-content-type-options'], 'nosniff');
    pass('GET / returns 200 OK with modular scripts and security headers');

    const spa = await request(port, 'GET', '/work/skillfirst');
    assert.strictEqual(spa.status, 200);
    assert(spa.body.includes('<title>Vivek Vyas'), 'SPA route should serve index.html');
    pass('GET /work/skillfirst SPA rewrite returns 200 OK');

    const resumeClean = await request(port, 'GET', '/resume');
    assert.strictEqual(resumeClean.status, 200);
    assert(resumeClean.body.includes('Vivek Vyas'), '/resume should serve resume.html');
    pass('GET /resume clean route returns 200 OK');

    for (const priv of [
      '/server.js',
      '/server/config.js',
      '/wrangler.jsonc',
      '/worker/index.mjs',
      '/package.json',
      '/.data/visits.json',
      '/scripts/verify.js',
      '/_headers',
      '/_redirects'
    ]) {
      const r = await request(port, 'GET', priv);
      assert.strictEqual(r.status, 403, `Expected 403 for ${priv}, got ${r.status}`);
    }
    pass('Static allow-list blocks private server, Worker, Wrangler, metadata & data files (403 Forbidden)');

    const mp3Head = await request(port, 'HEAD', '/v2/vivek/theme-song.mp3');
    assert.strictEqual(mp3Head.status, 200);
    assert.strictEqual(mp3Head.headers['content-type'], 'audio/mpeg');
    assert.strictEqual(mp3Head.headers['accept-ranges'], 'bytes');

    const mp3Range = await request(port, 'GET', '/v2/vivek/theme-song.mp3', { headers: { Range: 'bytes=0-1023' } });
    assert.strictEqual(mp3Range.status, 206);
    assert.strictEqual(mp3Range.headers['content-length'], '1024');
    assert(/^bytes 0-1023\/\d+$/.test(mp3Range.headers['content-range']));
    pass('Audio /v2/vivek/theme-song.mp3 serves audio/mpeg with 206 Partial Content');

    const health = await request(port, 'GET', '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(JSON.parse(health.body).status, 'ok');
    pass('GET /api/health returns 200 OK');

    const v1 = JSON.parse((await request(port, 'POST', '/api/visits')).body);
    const v2 = JSON.parse((await request(port, 'POST', '/api/visits')).body);
    assert.strictEqual(v2.count, v1.count + 1);
    assert(v1.count >= 230, `Expected visit count >= 230, got ${v1.count}`);
    pass(`POST /api/visits increments +1 per open (${v1.count} -> ${v2.count})`);

    const notesGet = await request(port, 'GET', '/api/notes');
    assert.strictEqual(notesGet.status, 200);
    assert(Array.isArray(JSON.parse(notesGet.body).notes));
    const badNote = await request(port, 'POST', '/api/notes', {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test', note: 'hi' })
    });
    assert.strictEqual(badNote.status, 400);
    pass('GET/POST /api/notes responds properly and rejects too-short spam notes (400)');
  } finally {
    await new Promise((resolve) => server.close(resolve));
    if (prevVisits !== null) {
      fs.writeFileSync(visitsFile, prevVisits, 'utf8');
    }
  }

  console.log(`\nAll ${passed} Cloudflare verification checks passed!\n`);
}

run().catch((err) => {
  console.error('\n[FAIL]', err.stack || err.message);
  process.exit(1);
});
