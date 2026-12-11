---
description: Compare 01-source and 02-translated and write a structured review report (does not edit translated files).
---

Review `<course-slug>` chapter `<chapter-id>` (ask for `<slug>` and `<id>` if not provided).

**Rules**:

- **DO NOT** edit `01-source/<id>.md` or `02-translated/<id>.md`.
- Write the full review ONLY to `courses/<slug>/reports/<id>.review.md`.

**Steps**:

1. Read:
   - `courses/<slug>/course.yml`
   - `courses/<slug>/01-source/<id>.md`
   - `courses/<slug>/02-translated/<id>.md`
   - `courses/<slug>/reports/<id>.validation.json` (if missing, run `npm run validate -- --course <slug> --chapter <id>` first)
   - `config/glossary.yml` and `courses/<slug>/glossary.yml` (if present)
   - `config/style-guide.md`
2. Produce `courses/<slug>/reports/<id>.review.md` with these exact sections:
   - **Summary & Verdict**: Ready / Needs Fixes (include error & warning counts).
   - **1. Validator Issues**: Explain every error/warning from `<id>.validation.json` and how to fix it.
   - **2. Completeness & Accuracy**: Any skipped sentences, mistranslated technical facts, or unnatural Burmese phrasing (quote exact line/section + suggested fix).
   - **3. Glossary Audit**:
     - List any `MY` term NOT written as `my(en)` on every occurrence.
     - List any `EN` term wrongly translated or wrapped in brackets.
   - **4. Tech Section Audit**:
     - Check format (`> [!tip] Tech Section`).
     - Check whether it adds a **genuinely different technical angle** from the chapter (flag if repetitive/redundant and suggest a sharper technical angle).
     - Flag ANY real-life analogy (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, everyday metaphors) for removal.
   - **5. Formatting, Anchors & Mermaid**: Check `#anchor` links, table alignment, inline code spacing, and any `[DIAGRAM: ...]` placeholders.
   - **6. Candidate New Terms**: Table of unfamiliar terms to add to `config/new-terms.md`.
   - **7. Numbered Fix Checklist**: Exact actionable items for `/apply-fixes`.
