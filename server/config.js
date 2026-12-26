'use strict';

const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '';
const DATA_DIR = path.join(ROOT, '.data');

const FILES = {
  visits: path.join(DATA_DIR, 'visits.json'),
  notes: path.join(DATA_DIR, 'notes.json')
};

const DEFAULT_VISIT_BASE = 229;
const MAX_BODY_BYTES = 512 * 1024;
const MAX_STORED_NOTES = 120;
const MAX_RETURNED_NOTES = 60;

// Public allow-list of top-level directories/files that static server may serve
const PUBLIC_ALLOW_PREFIXES = ['/v2/', '/src/'];
const PUBLIC_ALLOW_FILES = new Set(['/', '/index.html', '/resume.html']);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN'
};

module.exports = {
  ROOT,
  PUBLIC_DIR,
  PORT,
  HOST,
  DATA_DIR,
  FILES,
  DEFAULT_VISIT_BASE,
  MAX_BODY_BYTES,
  MAX_STORED_NOTES,
  MAX_RETURNED_NOTES,
  PUBLIC_ALLOW_PREFIXES,
  PUBLIC_ALLOW_FILES,
  MIME_TYPES,
  SECURITY_HEADERS
};
