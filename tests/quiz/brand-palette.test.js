describe('rendered-document brand palette', () => {
  const load = (env) => {
    jest.resetModules();
    const saved = { ...process.env };
    Object.keys(process.env).filter((k) => k.startsWith('REPORT_')).forEach((k) => delete process.env[k]);
    Object.assign(process.env, env);
    const mod = require('../../bot/shared/templates/quiz-brand');
    const reading = require('../../bot/shared/templates/reading-report.template');
    process.env = saved;
    return { mod, reading };
  };

  test('unset: the stock palette, and rebrand changes nothing', () => {
    const { mod } = load({});
    expect(mod.PALETTE).toBe(mod.STOCK_PALETTE);
    expect(mod.rebrand('x #47BA7D y')).toBe('x #47BA7D y');
  });

  test('set: stock colours and the green tint become the brand colours', () => {
    const { mod } = load({ REPORT_COLOUR_PRIMARY: '#002368', REPORT_COLOUR_ACCENT: '#80BFEC' });
    expect(mod.PALETTE.slate).toBe('#002368');
    expect(mod.rebrand('#333748 #47BA7D rgba(71,186,125,.12)')).toBe('#002368 #80bfec rgba(128,191,236,.12)');
  });

  test('malformed colours fall back to stock', () => {
    const { mod } = load({ REPORT_COLOUR_PRIMARY: 'navy' });
    expect(mod.PALETTE).toBe(mod.STOCK_PALETTE);
  });

  test('the reading report takes the primary colour for its header', () => {
    const saved = process.env.REPORT_COLOUR_PRIMARY;
    process.env.REPORT_COLOUR_PRIMARY = '#002368';
    const { reading } = load({ REPORT_COLOUR_PRIMARY: '#002368' });
    const html = reading({ studentIdentifier: 'A', wcpm: 50, passage: { text: 'a b' } });
    expect(html).toContain('--primary:#002368');
    expect(html).not.toContain('#1e3a5f');
    if (saved === undefined) delete process.env.REPORT_COLOUR_PRIMARY; else process.env.REPORT_COLOUR_PRIMARY = saved;
  });
});
