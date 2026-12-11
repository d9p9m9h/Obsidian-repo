---
description: Prepare a Google AI Studio translation prompt for a chapter and check if splitting is needed.
---

Prepare a chapter translation prompt for `<course-slug>` and `<chapter-id>` (ask if not provided):

1. Run `npm run prompt -- --course <slug> --chapter <id>` (or check `courses/<slug>/reports/<id>.prompt.md` if just generated).
2. Read `courses/<slug>/01-source/<id>.md` and `courses/<slug>/reports/<id>.prompt.md`.
3. Report concisely:
   - Character count & whether splitting into H2 parts is recommended (if > 18,000 chars, list exact `##` H2 split points).
   - Number of matched glossary terms (`MY` vs `EN`).
   - Any `[DIAGRAM: rendered SVG, Mermaid source unavailable]` placeholders, complex tables, or in-page `#anchor` links to watch out for.
   - Exact reminder of what to paste into Google AI Studio (`config/system-instruction.md` -> System Instructions, `reports/<id>.prompt.md` user prompt -> Chat).
