# reflective-questions — full index (generated)

<!-- kg:index repo=rumi-platform dir=bot/shared/services/coaching/reflective-questions -->
Every row the door could not hold, ungrouped. Not auto-loaded; same hop as `CLAUDE.md`.

## Children (all, generated)
| path | purpose |
|---|---|
| `corpus-prompt.js` | Builds the prompt that turns a noisy transcript into a corpus for question generation; used by gpt5-mini |
| `guardrails.js` | Pure validator for generated reflective questions (timestamps, meta-leaks, transliteration) plus safe fallback |
| `language-profiles.js` | Per-language data (name, script, register, gender hints) for reflective-question prompts; one entry per language |
| `llm-router.service.js` | OpenRouter failover ladder for reflective questions: primary model, one retry, then fallback; used by gpt5-mini |
| `question-prompt.js` | Builds the system prompt for one reflective question (Q1-Q3 chain) from corpus and prior answers; used by gpt5-mini |
| `see-name-do.js` | (unmapped) |

## Who reads this (all, generated)
- `corpus-prompt.js` ← imported by `bot/shared/services/gpt5-mini.service.js:697:86d791bc`
- `guardrails.js` ← imported by `bot/shared/services/coaching/reflective-conversation.service.js:128:6e560a9c` · `bot/shared/services/gpt5-mini.service.js:735:d5aeeb7e`
- `language-profiles.js` ← imported by `bot/shared/services/coaching/reflective-conversation.service.js:129:cb1b4a9f` · `bot/shared/services/gpt5-mini.service.js:696:e574b931`
- `llm-router.service.js` ← imported by `bot/shared/services/gpt5-mini.service.js:698:7c9a8fe1`
- `question-prompt.js` ← imported by `bot/shared/services/gpt5-mini.service.js:733:ef82afe5`

## Tests (all, generated)
- `corpus-prompt.js` ← `tests/coaching/reflective-english-only.test.js`
- `guardrails.js` ← `tests/coaching/reflective-english-only.test.js` · `tests/coaching/reflective-v12-question-chain.test.js`
- `language-profiles.js` ← `tests/coaching/reflective-english-only.test.js` · `tests/coaching/reflective-v12-question-chain.test.js` · `tests/coaching/see-name-do.test.js`
- `question-prompt.js` ← `tests/coaching/reflective-english-only.test.js` · `tests/coaching/see-name-do.test.js`
- `see-name-do.js` ← `tests/coaching/see-name-do.test.js`

## Related (all, generated)
- docs: `bot/shared/services/coaching/CLAUDE.md`? · `docs/customization.md`?
