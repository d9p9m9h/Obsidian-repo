---
applyTo: "courses/*/02-translated/*.md,courses/*/03-reviewed/*.md,courses/*/reports/*.review.md"
---

When working on translated or reviewed chapters:

1. Always compare against the matching `courses/<slug>/01-source/<id>.md` and `courses/<slug>/course.yml`.
2. Enforce `config/style-guide.md` and the merged glossary (`config/glossary.yml` + `courses/<slug>/glossary.yml`).
3. Verify every `MY` glossary term uses `my(en)` on **every** occurrence and every `EN` term stays English-only.
4. Check every `> [!tip] Tech Section` callout:
   - Must present a distinct technical angle (internals, runtime behavior, edge case, trade-off) not already explained in the chapter.
   - Must contain zero real-life analogies or off-course references.
5. Do not alter code block contents, inline code, link URLs, image URLs, or table row/column counts.
