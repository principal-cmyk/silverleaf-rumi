'use strict';
/**
 * The organisation's colours for the documents and images the bot renders (quiz PDFs and cards, reading report,
 * observation report), from the same env as the dashboard (REPORT_COLOUR_PRIMARY / _ACCENT / _HIGHLIGHT / _NEUTRAL,
 * "#rrggbb"). Unset or malformed means null: callers keep their stock palette. No organisation is named in code.
 */
const HEX = /^#[0-9a-f]{6}$/i;

const pick = (env, name) => {
  const v = (env[name] || '').trim();
  return HEX.test(v) ? v.toLowerCase() : null;
};
const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (c) => '#' + c.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
/** `hex` moved `amount` (0..1) of the way towards white (`towards` = 255) or black (0). */
const shade = (hex, towards, amount) => toHex(rgb(hex).map((c) => c + (towards - c) * amount));

/** { primary, accent, highlight, neutral } or null when no primary colour is set. */
function reportColours(env = process.env) {
  const primary = pick(env, 'REPORT_COLOUR_PRIMARY');
  if (!primary) return null;
  return {
    primary,
    accent: pick(env, 'REPORT_COLOUR_ACCENT') || shade(primary, 255, 0.5),
    highlight: pick(env, 'REPORT_COLOUR_HIGHLIGHT'),
    neutral: pick(env, 'REPORT_COLOUR_NEUTRAL') || '#6b7280',
  };
}

const fs = require('fs');
const path = require('path');
const REPO_ROOT = path.join(__dirname, '..', '..', '..');
const LOGO_TYPES = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };

/** The deployment's logo as { mime, b64 } for an <img> data URI, or null. `onDark` picks REPORT_LOGO_ON_DARK_FILE. */
function reportLogo(onDark, env = process.env) {
  const raw = (env[onDark ? 'REPORT_LOGO_ON_DARK_FILE' : 'REPORT_LOGO_FILE'] || '').trim();
  if (!raw) return null;
  const file = path.resolve(REPO_ROOT, raw);
  const mime = LOGO_TYPES[path.extname(file).toLowerCase()];
  if (!mime) return null;
  try {
    return { mime, b64: fs.readFileSync(file).toString('base64') };
  } catch {
    return null;
  }
}

module.exports = { reportColours, reportLogo, shade, rgb };
