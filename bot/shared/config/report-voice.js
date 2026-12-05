'use strict';
/**
 * The organisation's house writing style for generated report text (the coaching report narrative), as a short
 * instruction from REPORT_VOICE_GUIDE. Unset means no extra instruction. No organisation is named in code; the
 * wording rules live in the deployment's env.
 */
const MAX = 1200;

function reportVoiceGuide(env = process.env) {
  const raw = (env.REPORT_VOICE_GUIDE || '').replace(/\s+/g, ' ').trim();
  if (!raw) return '';
  return `\nHOUSE STYLE (follow it in every string you write, in any language; it never changes a verbatim quote): ${raw.slice(0, MAX)}\n`;
}

module.exports = { reportVoiceGuide };
