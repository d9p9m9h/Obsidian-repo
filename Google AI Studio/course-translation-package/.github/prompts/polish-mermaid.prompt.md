---
description: Reconstruct missing Mermaid diagrams from SVG placeholders or polish Mermaid/Markdown formatting in 03-reviewed.
---

Polish Mermaid diagrams and Markdown formatting for `<course-slug>` chapter `<chapter-id>`:

1. Read `courses/<slug>/01-source/<id>.md` and `courses/<slug>/03-reviewed/<id>.md` (or `02-translated/<id>.md` if `03-reviewed` does not exist yet — in that case write the output to `03-reviewed/<id>.md`).
2. Look for `[DIAGRAM: rendered SVG, Mermaid source unavailable]` placeholders or messy Mermaid/Markdown blocks.
3. For any existing `mermaid` block in source: keep the exact diagram type (`flowchart`, `sequenceDiagram`, etc.) so validation passes; only clean syntax, node IDs, and readable labels.
4. For any SVG placeholder where source had no Mermaid block: create a clean, valid Mermaid diagram matching the chapter's technical flow and note that `validation.allowExtraContent` / code block count may differ from source if adding a new code block.
5. Clean spacing around inline code backticks, callouts, and tables without altering URLs or code contents.
6. Run `npm run validate -- --course <slug> --chapter <id> --stage reviewed`.
