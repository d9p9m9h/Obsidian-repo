# Course Translation Project Instructions (Muse Ember 1.1)

This workspace translates official engineering courses (e.g. Next.js SEO, web.dev/learn) into Burmese (Myanmar Unicode) using a strict separation of duties:

- **Deterministic scripts** (`scripts/`): scraping, HTML->Markdown conversion, prompt generation, structural/glossary/Zawgyi validation, manifest tracking, frontmatter stamping.
- **Google AI Studio**: primary chapter translation (using `config/system-instruction.md`).
- **You (Muse Ember 1.1 in Copilot Chat)**: chapter review reports, applying targeted fixes, Mermaid/Markdown polishing, glossary conversion, and finalizing commands.

## Non-Negotiable Workspace Rules

1. **Never edit `courses/*/00-raw/*` or `courses/*/01-source/*`** manually. Those are script-managed snapshots.
2. **Never silently rewrite `02-translated/*` during a review.** Reviews write reports to `courses/<slug>/reports/<id>.review.md`. Fixes go to `courses/<slug>/03-reviewed/<id>.md` (or only when explicitly running `/apply-fixes` / `/polish-mermaid`).
3. **Glossary Rule**:
   - `MY` terms MUST ALWAYS appear as `my(en)` on **every occurrence**, not just the first time.
   - `EN` terms MUST remain English-only (no Burmese translation, no parentheses).
4. **Tech Section Rule**:
   - Format: Obsidian callout `> [!tip] Tech Section` (no fenced code blocks inside).
   - Must explain from a **different technical angle** than the chapter body (no summarizing/paraphrasing what the chapter already said).
   - **NO real-life analogies** (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, etc.).
5. **Structure Preservation**: Keep heading counts/levels, code blocks, inline code, links, images, and table dimensions matching `01-source/<id>.md`.
6. **Myanmar Unicode only**: Never output Zawgyi.
7. Always read `config/glossary.yml`, `courses/<slug>/glossary.yml`, and `courses/<slug>/reports/<id>.validation.json` (if present) before reviewing or fixing a chapter.
