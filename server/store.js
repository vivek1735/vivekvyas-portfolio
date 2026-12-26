'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { DATA_DIR, MAX_BODY_BYTES } = require('./config');

const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (_) {
    return fallback;
  }
}

function writeJSON(file, value) {
  ensureDataDir();
  const tmp = file + '.' + process.pid + '.' + Date.now() + '.tmp';
  try {
    fs.writeFileSync(tmp, JSON.stringify(value), 'utf8');
    fs.renameSync(tmp, file);
  } catch (_) {
    try {
      fs.writeFileSync(file, JSON.stringify(value), 'utf8');
    } catch (__) {
      /* ignore local persistence error */
    }
    try {
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
    } catch (__) {
      /* ignore cleanup error */
    }
  }
}

function readBody(req, limit = MAX_BODY_BYTES) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        req.destroy();
        resolve(null);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', () => resolve(null));
  });
}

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

function sanitizeNotePayload(body) {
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

module.exports = {
  readJSON,
  writeJSON,
  readBody,
  sanitizeNotePayload,
  DATA_DIR: path.resolve(DATA_DIR)
};
