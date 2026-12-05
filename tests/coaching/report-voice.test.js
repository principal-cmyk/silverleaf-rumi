const { reportVoiceGuide } = require('../../bot/shared/config/report-voice');

describe('report voice guide', () => {
  test('is empty when unset', () => {
    expect(reportVoiceGuide({})).toBe('');
  });
  test('is one instruction line with whitespace collapsed and a length cap', () => {
    const out = reportVoiceGuide({ REPORT_VOICE_GUIDE: '  Use UK English.\n\nSay students.  ' });
    expect(out).toContain('Use UK English. Say students.');
    expect(reportVoiceGuide({ REPORT_VOICE_GUIDE: 'x'.repeat(5000) }).length).toBeLessThan(1400);
  });
});
