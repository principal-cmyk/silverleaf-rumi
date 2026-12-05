# reflective-questions — Prompts, guardrails and LLM failover for the 3-question reflective chat
Full index: `CLAUDE.index.md`

<!-- kg:meta repo=rumi-platform dir=bot/shared/services/coaching/reflective-questions kg=1a19acc3e621 gen=94386f9dc7d0 overflow=4 rendered=2026-12-05 kg.py=1.1.0 -->

## Entry points
- `question-prompt.js` — builds one question's prompt from corpus and prior answers
- `guardrails.js` — pure validation plus safe fallback for generated questions
- `llm-router.service.js` — primary model, retry, then fallback model
<!-- read: map-read-platform-portals 2026-10-29 -->

## Children (generated)
| path | purpose |
|---|---|
| `language-profiles.js` | Per-language data (name, script, register, gender hints) for reflective-question prompts; one entry per language |
| `guardrails.js` | Pure validator for generated reflective questions (timestamps, meta-leaks, transliteration) plus safe fallback |
| `question-prompt.js` | Builds the system prompt for one reflective question (Q1-Q3 chain) from corpus and prior answers; used by gpt5-mini |
| `corpus-prompt.js` | Builds the prompt that turns a noisy transcript into a corpus for question generation; used by gpt5-mini |
| … | 2 more → `CLAUDE.index.md` |

## Who reads this (generated)
- `guardrails.js` ← imported by `bot/shared/services/coaching/reflective-conversation.service.js:128:6e560a9c` · `bot/shared/services/gpt5-mini.service.js:735:d5aeeb7e`
- `language-profiles.js` ← imported by `bot/shared/services/coaching/reflective-conversation.service.js:129:cb1b4a9f` · `bot/shared/services/gpt5-mini.service.js:696:e574b931`
- `corpus-prompt.js` ← imported by `bot/shared/services/gpt5-mini.service.js:697:86d791bc`
- `llm-router.service.js` ← imported by `bot/shared/services/gpt5-mini.service.js:698:7c9a8fe1`
- … 1 more → `CLAUDE.index.md`

## Never (human)
- A language must be added as one entry in language-profiles.js, with no prompt-logic change (bot/shared/services/coaching/reflective-questions/language-profiles.js:11)
<!-- read: map-read-platform-portals 2026-10-29 -->

## Tests (generated)
- `tests/coaching/reflective-english-only.test.js` (corpus-prompt.js, guardrails.js, language-profiles.js, question-prompt.js)
- `tests/coaching/see-name-do.test.js` (language-profiles.js, question-prompt.js, see-name-do.js)
- … 3 more → `CLAUDE.index.md`

## Related (generated)
- docs: `bot/shared/services/coaching/CLAUDE.md`? · `docs/customization.md`?
