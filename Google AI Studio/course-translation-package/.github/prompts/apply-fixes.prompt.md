---
description: Apply fixes from validation and review reports and write the polished result to 03-reviewed/<id>.md.
---

Apply fixes for `<course-slug>` chapter `<chapter-id>` and produce `courses/<slug>/03-reviewed/<id>.md`.

**Steps**:

1. Read:
   - `courses/<slug>/01-source/<id>.md`
   - `courses/<slug>/02-translated/<id>.md`
   - `courses/<slug>/reports/<id>.validation.json` (if present)
   - `courses/<slug>/reports/<id>.review.md` (if present)
   - `config/glossary.yml`, `courses/<slug>/glossary.yml`, and `config/style-guide.md`
2. Create or update `courses/<slug>/03-reviewed/<id>.md` by applying all fixes while strictly preserving:
   - Exact heading count/levels, code blocks, inline code, links, images, and table shapes from `01-source/<id>.md`.
   - `MY` glossary terms as `my(en)` on **every** occurrence; `EN` terms in English only.
   - `> [!tip] Tech Section` callouts with a different technical angle and **zero** real-life analogies.
   - Proper `source_hash` YAML frontmatter (matching `01-source/<id>.md`).
3. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed` and show the result.
4. Keep `02-translated/<id>.md` untouched as the pre-review baseline.
