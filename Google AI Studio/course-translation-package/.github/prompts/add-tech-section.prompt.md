---
description: Add Tech Section callouts (different technical angle, zero real-life analogies) to a validated translation.
---

Add `> [!tip] Tech Section` callouts to `<course-slug>` chapter `<chapter-id>`:

1. Read:
   - `courses/<slug>/01-source/<id>.md`
   - `courses/<slug>/02-translated/<id>.md` (or `03-reviewed/<id>.md` if it already exists)
   - `config/glossary.yml`, `courses/<slug>/glossary.yml`, and `config/style-guide.md`
2. Identify 1 to 3 topics in this chapter where engineers benefit from a **genuinely different technical angle** (internals, crawler/browser mechanics, production pitfalls, or architectural trade-offs — NEVER repeating or summarizing what the chapter already explains).
3. Write `> [!tip] Tech Section: <Focus>` callouts directly after the relevant sections into `courses/<slug>/03-reviewed/<id>.md`:
   - **NO real-life analogies** (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, etc.).
   - **NO fenced code blocks** inside callouts (use prose and inline code).
   - Follow `MY` (`my(en)` on every occurrence), `EN` (English only), `VERB` (English root + Burmese helper), and `0-9` ASCII digits.
   - Preserve all original headings, code blocks, links, images, and tables 1-to-1.
4. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed` and report the result.
