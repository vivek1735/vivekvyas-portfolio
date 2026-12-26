/**
 * Vivek Vyas Portfolio — Cloudflare Worker + SQLite Durable Object Backend
 *
 * Routes:
 *   GET  /api/health  -> Runtime health status
 *   GET  /api/visits  -> Current global visitor count
 *   POST /api/visits  -> Atomically increments global visitor count (+1 per open, starting at 230)
 *   GET  /api/notes   -> Latest guestbook sticky notes (up to 60)
 *   POST /api/notes   -> Sanitizes and persists a new guestbook sticky note
 *   *                 -> Falls back to env.ASSETS (Cloudflare Static Assets CDN + SPA)
 */

import { DurableObject } from 'cloudflare:workers';

const DEFAULT_VISIT_BASE = 229;
const MAX_BODY_BYTES = 512 * 1024;
const MAX_STORED_NOTES = 120;
const MAX_RETURNED_NOTES = 60;
const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN'
};

function isJunkWord(word) {
  const letters = String(word).replace(/[^A-Za-z]/g, '');
  return letters.length >= 4 && KEYBOARD_ROWS.some((row) => row.includes(letters.toLowerCase()));
}

function isJunkText(text) {
  return String(text || '').split(/\s+/).some(isJunkWord);
}

function isTooShort(text) {
  const trimmed = String(text || '').trim();
  return trimmed.length < 8 || trimmed.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length < 2;
}

export function sanitizeNotePayload(body) {
  if (!body || typeof body !== 'object') return null;

  const name = String(body.name || '').trim().slice(0, 40);
  const note = String(body.note || '').trim().slice(0, 200);
  if (!name || !note || isTooShort(note) || isJunkText(note) || isJunkText(name)) {
    return null;
  }

  const photo =
    typeof body.photo === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(body.photo)
      ? body.photo
      : '';

  const entry = {
    id: 'n-' + crypto.randomUUID(),
    name,
    note,
    photo,
    avatar: String(body.avatar || name).slice(0, 40),
    at: Date.now()
  };

  const company = String(body.company || '').trim().slice(0, 40);
  const role = String(body.role || '').trim().slice(0, 40);
  if (company) entry.company = company;
  if (role) entry.role = role;

  if (
    company &&
    body.brand &&
    typeof body.brand.s === 'string' &&
    typeof body.brand.h === 'string' &&
    /^[a-z0-9]{1,60}$/.test(body.brand.s) &&
    /^[0-9A-Fa-f]{6}$/.test(body.brand.h)
  ) {
    entry.brand = { s: body.brand.s, h: body.brand.h };
  }

  return entry;
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS
    }
  });
}

async function readBoundedText(request, maxBytes) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return null;
  }
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    return null;
  }
  return new TextDecoder('utf-8').decode(buffer);
}

/**
 * SQLite-backed Durable Object for globally consistent portfolio state.
 * Routed by concern ("visits" vs "notes") so visitor bursts and note writes stay isolated.
 */
export class PortfolioState extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS counters (
          name TEXT PRIMARY KEY,
          value INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS notes (
          id TEXT PRIMARY KEY,
          payload TEXT NOT NULL,
          created_at INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_notes_created_at ON notes (created_at DESC);
      `);
    });
  }

  async getVisits() {
    const rows = this.ctx.storage.sql
      .exec(`SELECT value FROM counters WHERE name = 'visits'`)
      .toArray();
    return rows.length ? Math.max(DEFAULT_VISIT_BASE, Number(rows[0].value) || DEFAULT_VISIT_BASE) : DEFAULT_VISIT_BASE;
  }

  async incrementVisits() {
    this.ctx.storage.sql.exec(
      `INSERT INTO counters (name, value) VALUES ('visits', ?)
       ON CONFLICT(name) DO UPDATE SET value = MAX(value, ?) + 1`,
      DEFAULT_VISIT_BASE + 1,
      DEFAULT_VISIT_BASE
    );
    const rows = this.ctx.storage.sql
      .exec(`SELECT value FROM counters WHERE name = 'visits'`)
      .toArray();
    return rows.length ? Number(rows[0].value) : DEFAULT_VISIT_BASE + 1;
  }

  async listNotes() {
    const rows = this.ctx.storage.sql
      .exec(`SELECT payload FROM notes ORDER BY created_at DESC LIMIT ?`, MAX_RETURNED_NOTES)
      .toArray();
    const notes = [];
    for (const row of rows) {
      try {
        notes.push(JSON.parse(row.payload));
      } catch (_) {
        /* ignore malformed persisted row */
      }
    }
    return notes;
  }

  async addNote(entry) {
    this.ctx.storage.sql.exec(
      `INSERT INTO notes (id, payload, created_at) VALUES (?, ?, ?)`,
      entry.id,
      JSON.stringify(entry),
      entry.at
    );
    this.ctx.storage.sql.exec(
      `DELETE FROM notes WHERE id NOT IN (
         SELECT id FROM notes ORDER BY created_at DESC LIMIT ?
       )`,
      MAX_STORED_NOTES
    );
    return entry;
  }
}

async function handleApiRequest(request, env, url) {
  const { pathname } = url;
  const { method } = request;

  if (pathname === '/api/health') {
    if (method !== 'GET' && method !== 'HEAD') {
      return jsonResponse({ error: 'method not allowed' }, 405);
    }
    return jsonResponse({
      status: 'ok',
      service: 'vivek-vyas-portfolio',
      runtime: 'cloudflare-workers'
    });
  }

  if (pathname === '/api/visits') {
    if (method !== 'GET' && method !== 'POST') {
      return jsonResponse({ error: 'method not allowed' }, 405);
    }
    const stub = env.PORTFOLIO_STATE.getByName('visits');
    const count = method === 'POST' ? await stub.incrementVisits() : await stub.getVisits();
    return jsonResponse({ count });
  }

  if (pathname === '/api/notes') {
    if (method === 'GET') {
      const stub = env.PORTFOLIO_STATE.getByName('notes');
      const notes = await stub.listNotes();
      return jsonResponse({ notes });
    }

    if (method === 'POST') {
      const raw = await readBoundedText(request, MAX_BODY_BYTES);
      if (raw === null) {
        return jsonResponse({ error: 'payload too large' }, 413);
      }
      let body;
      try {
        body = JSON.parse(raw || '{}');
      } catch (_) {
        return jsonResponse({ error: 'invalid json' }, 400);
      }

      const entry = sanitizeNotePayload(body);
      if (!entry) {
        return jsonResponse({ error: 'invalid note' }, 400);
      }

      const stub = env.PORTFOLIO_STATE.getByName('notes');
      const saved = await stub.addNote(entry);
      return jsonResponse({ note: saved });
    }

    return jsonResponse({ error: 'method not allowed' }, 405);
  }

  return jsonResponse({ error: 'not found' }, 404);
}

export default {
  async fetch(request, env) {
    const startedAt = Date.now();
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      try {
        const response = await handleApiRequest(request, env, url);
        console.log(JSON.stringify({
          level: 'info',
          event: 'api_request',
          method: request.method,
          path: url.pathname,
          status: response.status,
          durationMs: Date.now() - startedAt
        }));
        return response;
      } catch (err) {
        console.error(JSON.stringify({
          level: 'error',
          event: 'api_error',
          method: request.method,
          path: url.pathname,
          message: err instanceof Error ? err.message : String(err),
          durationMs: Date.now() - startedAt
        }));
        return jsonResponse({ error: 'internal server error' }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
