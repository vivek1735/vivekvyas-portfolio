'use strict';

const fs = require('fs');
const path = require('path');
const {
  PUBLIC_DIR,
  MIME_TYPES,
  SECURITY_HEADERS,
  PUBLIC_ALLOW_PREFIXES,
  PUBLIC_ALLOW_FILES
} = require('./config');

function isAllowedPublicPath(urlPath) {
  if (PUBLIC_ALLOW_FILES.has(urlPath)) return true;
  if (PUBLIC_ALLOW_PREFIXES.some((prefix) => urlPath.startsWith(prefix))) {
    // Disallow dotfiles anywhere inside public folders
    return !urlPath.split('/').some((seg) => seg.startsWith('.'));
  }
  return false;
}

function cacheHeaderFor(urlPath) {
  if (urlPath.startsWith('/v2/')) return 'public, max-age=604800';
  if (urlPath.startsWith('/src/')) return 'no-cache';
  return 'no-cache';
}

function sendFile(req, res, status, filePath, urlPath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const baseHeaders = Object.assign({
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheHeaderFor(urlPath || '')
  }, SECURITY_HEADERS);

  if (req && req.headers && req.headers.range && status === 200) {
    let stat;
    try {
      stat = fs.statSync(filePath);
    } catch (_) {
      res.writeHead(404, SECURITY_HEADERS);
      res.end('Not Found');
      return;
    }
    const total = stat.size;
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(total - 1, parseInt(match[2], 10)) : total - 1;
      if (start <= end && start < total) {
        res.writeHead(206, Object.assign({}, baseHeaders, {
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Content-Length': (end - start) + 1
        }));
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
      res.writeHead(416, Object.assign({ 'Content-Range': `bytes */${total}` }, SECURITY_HEADERS));
      res.end();
      return;
    }
  }

  res.writeHead(status, baseHeaders);
  if (req && req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

function handleStatic(req, res, urlPath) {
  const indexPath = path.join(PUBLIC_DIR, 'index.html');

  // Block Cloudflare edge metadata files (_headers, _redirects) and dotfiles directly
  if (/^\/_(?:headers|redirects)$/.test(urlPath) || urlPath.split('/').some((seg) => seg.startsWith('.'))) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, SECURITY_HEADERS));
    res.end('Forbidden');
    return;
  }

  // Match Cloudflare auto-trailing-slash clean route for /resume -> public/resume.html
  if (urlPath === '/resume' || urlPath === '/resume/') {
    return sendFile(req, res, 200, path.join(PUBLIC_DIR, 'resume.html'), '/resume.html');
  }

  // Extensionless client-side routes (/journey, /work/devconnect, /about, /contact) -> SPA index.html
  const hasExt = path.extname(urlPath) !== '';
  if (!hasExt && urlPath !== '/') {
    return sendFile(req, res, 200, indexPath, '/index.html');
  }

  if (!isAllowedPublicPath(urlPath)) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, SECURITY_HEADERS));
    res.end('Forbidden');
    return;
  }

  const normalized = urlPath === '/' ? 'index.html' : path.normalize(urlPath).replace(/^([/\\]|\.\.[/\\])+/, '');
  const target = path.resolve(PUBLIC_DIR, normalized);

  if (!target.startsWith(PUBLIC_DIR + path.sep) && target !== indexPath) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, SECURITY_HEADERS));
    res.end('Forbidden');
    return;
  }

  fs.stat(target, (err, stat) => {
    if (!err && stat.isFile()) {
      return sendFile(req, res, 200, target, urlPath);
    }
    res.writeHead(404, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, SECURITY_HEADERS));
    res.end('Not Found');
  });
}

module.exports = { handleStatic, sendFile };
