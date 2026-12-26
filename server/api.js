'use strict';

const {
  FILES,
  DEFAULT_VISIT_BASE,
  MAX_STORED_NOTES,
  MAX_RETURNED_NOTES,
  SECURITY_HEADERS
} = require('./config');
const { readJSON, writeJSON, readBody, sanitizeNotePayload } = require('./store');

function sendJSON(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  }, SECURITY_HEADERS));
  res.end(body);
}

function handleApi(req, res, urlPath) {
  if (urlPath === '/api/health') {
    return sendJSON(res, 200, {
      status: 'ok',
      service: 'vivek-vyas-portfolio',
      uptimeSec: Math.round(process.uptime())
    });
  }

  if (urlPath === '/api/visits') {
    const data = readJSON(FILES.visits, { count: DEFAULT_VISIT_BASE });
    if (req.method === 'POST') {
      data.count = Math.max(DEFAULT_VISIT_BASE, Number(data.count) || DEFAULT_VISIT_BASE) + 1;
      writeJSON(FILES.visits, data);
    }
    return sendJSON(res, 200, { count: data.count || DEFAULT_VISIT_BASE + 1 });
  }

  if (urlPath === '/api/notes') {
    if (req.method === 'GET') {
      const data = readJSON(FILES.notes, { notes: [] });
      const notes = Array.isArray(data.notes) ? data.notes.slice(0, MAX_RETURNED_NOTES) : [];
      return sendJSON(res, 200, { notes });
    }

    if (req.method === 'POST') {
      readBody(req).then((raw) => {
        if (raw === null) {
          return sendJSON(res, 413, { error: 'payload too large' });
        }
        let body;
        try {
          body = JSON.parse(raw || '{}');
        } catch (_) {
          return sendJSON(res, 400, { error: 'invalid json' });
        }

        const entry = sanitizeNotePayload(body);
        if (!entry) {
          return sendJSON(res, 400, { error: 'invalid note' });
        }

        const data = readJSON(FILES.notes, { notes: [] });
        const notes = Array.isArray(data.notes) ? data.notes : [];
        notes.unshift(entry);
        writeJSON(FILES.notes, { notes: notes.slice(0, MAX_STORED_NOTES) });
        return sendJSON(res, 200, { note: entry });
      });
      return;
    }

    return sendJSON(res, 405, { error: 'method not allowed' });
  }

  return sendJSON(res, 404, { error: 'not found' });
}

module.exports = { handleApi, sendJSON };
