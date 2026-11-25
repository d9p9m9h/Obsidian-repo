```pwsh
Nextjs Learning — Workspace ~> node pipeline.mjs preprocess "chapters/03 Optimizing Fonts and Images.md" --out ./work/ch03            
Preprocess completed -> ./work/ch03
- Chapter 03: "Optimizing Fonts and Images" (https://nextjs.org/learn/dashboard-app/optimizing-fonts-images)
- Code blocks replaced: 8
- Images replaced:      2
- Headings found:       11
- Split into parts:     1 (maxChars=10000)
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch03/out-part-1.md --meta ./work/ch03/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
PASS: 0 errors, 0 warnings.
Nextjs Learning — Workspace ~> node pipeline.mjs restore ./work/ch03/out-part-1.md --meta ./work/ch03/meta.json --out ./translated/03-Optimizing-Fonts-and-Images.md --fold-solutions 
[ERROR] Code block #3 differs from original source!
Nextjs Learning — Workspace ~> node pipeline.mjs restore ./work/ch03/out-part-1.md --meta ./work/ch03/meta.json --out ./translated/03-Optimizing-Fonts-and-Images.md --fold-solutions
[ERROR] Code block #3 differs from original source!
Nextjs Learning — Workspace ~> node pipeline.mjs restore ./work/ch03/out-part-1.md --meta ./work/ch03/meta.json --out ./translated/03-Optimizing-Fonts-and-Images.md 
Restored file written -> ./translated/03-Optimizing-Fonts-and-Images.md
- Code blocks verified byte-for-byte: 8/8
- Images restored: 2/2
- Extracted NEW-TERMS -> ./translated/03-Optimizing-Fonts-and-Images.md.new-terms.md
Nextjs Learning — Workspace ~> node pipeline.mjs validate-teach ./work/ch03/teach.md --translated ./translated/03-Optimizing-Fonts-and-Images.md

=== Validation Report (validate-teach) ===
[ERROR] Line 49: HTML tag "<body>" found; only Obsidian markdown/callouts allowed.
[ERROR] Line 88: Myanmar digits (၀-၉) found; use Arabic digits (0-9).
[ERROR] Line 88: HTML tag "<img>" found; only Obsidian markdown/callouts allowed.
[ERROR] Line 89: Myanmar digits (၀-၉) found; use Arabic digits (0-9).
[ERROR] Line 97: Myanmar digits (၀-၉) found; use Arabic digits (0-9).
Summary: 5 error(s), 0 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-teach ./work/ch03/teach.md --translated ./translated/03-Optimizing-Fonts-and-Images.md

=== Validation Report (validate-teach) ===
PASS: 0 errors, 0 warnings.
Nextjs Learning — Workspace ~> node pipeline.mjs inject-teach ./translated/03-Optimizing-Fonts-and-Images.md --teach ./work/ch03/teach.md --out ./obsidian/03-Optimizing-Fonts-and-Images.md
Injected 9 callout block(s) -> ./obsidian/03-Optimizing-Fonts-and-Images.md
Nextjs Learning — Workspace ~> node pipeline.mjs check-code "chapters/03 Optimizing Fonts and Images.md" ./obsidian/03-Optimizing-Fonts-and-Images.md --ignore-mermaid
PASS: All 8 code block(s) match byte-for-byte.
```