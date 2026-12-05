/**
 * The dashboard's colours and fonts, from the same env as the coaching report (config/report-brand.js), served as one
 * stylesheet (/css/brand-theme.css) that every admin view links after main.css. Nothing set means an empty
 * stylesheet and the stock look; no organisation is named in code.
 *
 * Views use Tailwind's indigo scale for "the brand colour" (buttons, links, focus rings, active menu items), so the
 * scale is built from REPORT_COLOUR_PRIMARY and fed through the --indigo-* channels in tailwind.config.js. Blue and
 * purple tints in the views are remapped onto the primary and accent, so charts and badges stay on-palette.
 */
const { getReportBrand } = require('../config/report-brand');

function toRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** `hex` mixed `amount` (0..1) of the way towards `target` ([r,g,b]); returned as "r g b" for rgb(var(--x) / a). */
function mix(hex, target, amount) {
  return toRgb(hex).map((c, i) => Math.round(c + (target[i] - c) * amount)).join(' ');
}

const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];

/** Tailwind-style 50..900 scale where 600 is the brand colour itself (buttons use 600, hover uses 700). */
function scale(hex) {
  const rgb = toRgb(hex).join(' ');
  return {
    50: mix(hex, WHITE, 0.94),
    100: mix(hex, WHITE, 0.86),
    200: mix(hex, WHITE, 0.72),
    300: mix(hex, WHITE, 0.55),
    400: mix(hex, WHITE, 0.35),
    500: mix(hex, WHITE, 0.15),
    600: rgb,
    700: mix(hex, BLACK, 0.18),
    800: mix(hex, BLACK, 0.34),
    900: mix(hex, BLACK, 0.5),
  };
}

function hsl(hex) {
  const [r, g, b] = toRgb(hex).map((c) => c / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return `${Math.round((h * 60 + 360) % 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

/** The stylesheet text, or '' when no colour or font is configured. */
function buildThemeCss(env = process.env) {
  const brand = getReportBrand(env);
  const set = (name) => !!(env[name] || '').trim();
  const colourSet = set('REPORT_COLOUR_PRIMARY') || set('REPORT_COLOUR_ACCENT');
  if (!colourSet && !brand.sansFont) return '';

  const { primary, accent, highlight } = brand.colours;
  const out = [];
  if (brand.fontHref) out.push(`@import url('${brand.fontHref}');`);

  const vars = [];
  if (colourSet) {
    const s = scale(primary);
    for (const [step, rgb] of Object.entries(s)) vars.push(`--indigo-${step}: ${rgb};`);
    vars.push(
      `--primary: ${hsl(primary)};`,
      `--ring: ${hsl(primary)};`,
      `--accent: ${hsl(highlight)};`,
      `--accent-foreground: ${hsl(primary)};`,
      `--gradient-hero: linear-gradient(135deg, ${primary} 0%, rgb(${mix(primary, WHITE, 0.15)}) 100%);`,
    );
  }
  out.push(`:root { ${vars.join(' ')} }`);

  if (colourSet) {
    // Blue and purple tints used for badges and info panels follow the palette: light blue for the soft fills,
    // the primary for the text on them.
    out.push(
      `.bg-blue-50, .bg-purple-50 { background-color: rgb(${mix(accent, WHITE, 0.85)}); }`,
      `.bg-blue-100, .bg-purple-100 { background-color: rgb(${mix(accent, WHITE, 0.7)}); }`,
      `.text-blue-600, .text-blue-700, .text-blue-800, .text-blue-900, .text-purple-600, .text-purple-700, .text-purple-800 { color: ${primary}; }`,
      `.bg-blue-500, .bg-blue-600 { background-color: ${primary}; }`,
      `.hover\\:bg-blue-700:hover { background-color: rgb(${mix(primary, BLACK, 0.18)}); }`,
    );
  }

  if (brand.sansFont) {
    out.push(`body { font-family: '${brand.sansFont}', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; }`);
  }
  if (brand.serifFont) {
    out.push(`h1, h2, h3 { font-family: '${brand.serifFont}', Georgia, 'Times New Roman', serif; }`);
  }
  return out.join('\n') + '\n';
}

module.exports = { buildThemeCss, scale };
