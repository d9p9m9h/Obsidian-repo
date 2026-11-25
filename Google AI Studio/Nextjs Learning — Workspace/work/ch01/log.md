```pwsh
extjs Learning — Workspace ~> node pipeline.mjs preprocess "chapters/01 Getting Started.md" --out ./work/ch01
Preprocess completed -> ./work/ch01
- Chapter 01: "Getting Started" (https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project)
- Code blocks replaced: 7
- Images replaced:      2
- Headings found:       7
- Split into parts:     1 (maxChars=10000)
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch01/out-part-1.md --meta ./work/ch01/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
[ERROR] Heading "TypeScript" does not follow "မြန်မာ (English)" format for source "TypeScript".
Summary: 1 error(s), 0 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch01/out-part-1.md --meta ./work/ch01/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
[ERROR] Heading "TypeScript" does not follow "မြန်မာ (English)" format for source "TypeScript".
Summary: 1 error(s), 0 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch01/out-part-1.md --meta ./work/ch01/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
[ERROR] Heading English cross-reference mismatch: expected "(TypeScript)", got "(`.ts`, `.tsx`)".
Summary: 1 error(s), 0 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch01/out-part-1.md --meta ./work/ch01/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
PASS: 0 errors, 0 warnings.
Nextjs Learning — Workspace ~> node pipeline.mjs restore ./work/ch01/out-part-1.md --meta ./work/ch01/meta.json --out ./translated/01-Getting-Started.md
Restored file written -> ./translated/01-Getting-Started.md
- Code blocks verified byte-for-byte: 7/7
- Images restored: 2/2
- Extracted NEW-TERMS -> ./translated/01-Getting-Started.md.new-terms.md
Nextjs Learning — Workspace ~> node pipeline.mjs validate-teach ./work/ch01/teach.md --translated ./translated/01-Getting-Started.md

=== Validation Report (validate-teach) ===
[WARN]  Line 55: Mermaid label ["/app (Routes, Components, Logic] should be wrapped in double quotes.
[WARN]  Line 56: Mermaid label ["/app/lib (Utility & Data Fetching] should be wrapped in double quotes.
[WARN]  Line 57: Mermaid label ["/app/ui (UI Components] should be wrapped in double quotes.
[WARN]  Line 58: Mermaid label ["/public (Static Assets] should be wrapped in double quotes.
[WARN]  Line 59: Mermaid label ["Config Files (next.config.ts] should be wrapped in double quotes.
Summary: 0 error(s), 5 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-teach ./work/ch01/teach.md --translated ./translated/01-Getting-Started.md

=== Validation Report (validate-teach) ===
[WARN]  Line 54: Mermaid flowchart has 17 nodes (rule recommends < 8 nodes).
Summary: 0 error(s), 1 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs inject-teach ./translated/01-Getting-Started.md --teach ./work/ch01/teach.md --out ./obsidian/01-Getting-Started.md
Injected 6 callout block(s) -> ./obsidian/01-Getting-Started.md
Nextjs Learning — Workspace ~> node pipeline.mjs check-code "chapters/01 Getting Started.md" ./obsidian/01-Getting-Started.md                                       
[ERROR] Code block count mismatch: original=7, final=8.
Nextjs Learning — Workspace ~> node pipeline.mjs check-code "chapters/01 Getting Started.md" ./obsidian/01-Getting-Started.md --ignore-mermaid
PASS: All 7 code block(s) match byte-for-byte.
```