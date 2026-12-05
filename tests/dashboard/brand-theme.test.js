const { buildThemeCss, scale } = require('../../dashboard/lib/brand-theme');

describe('dashboard brand theme', () => {
  test('is empty when nothing is configured', () => {
    expect(buildThemeCss({})).toBe('');
  });

  test('builds the indigo scale from the primary colour, 600 being the colour itself', () => {
    const css = buildThemeCss({ REPORT_COLOUR_PRIMARY: '#002368' });
    expect(css).toContain('--indigo-600: 0 35 104;');
    expect(scale('#002368')[50]).not.toBe(scale('#002368')[900]);
  });

  test('imports the font and ignores malformed colours', () => {
    const css = buildThemeCss({ REPORT_FONT: 'Montserrat', REPORT_COLOUR_PRIMARY: 'blue' });
    expect(css).toContain('fonts.googleapis.com');
    expect(css).toContain("font-family: 'Montserrat'");
    expect(css).not.toContain('--indigo-600: 0 0 255');
  });
});
