```pwsh
Nextjs Learning — Workspace ~> node pipeline.mjs preprocess "chapters/02 CSS Styling.md" --out ./work/ch02
Preprocess completed -> ./work/ch02
- Chapter 02: "CSS Styling" (https://nextjs.org/learn/dashboard-app/css-styling)
- Code blocks replaced: 8
- Images replaced:      1
- Headings found:       9
- Split into parts:     1 (maxChars=10000)
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch02/out-part-1.md --meta ./work/ch02/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
[WARN]  Inline code `A yellow star` expected 1 time(s), found 0 time(s).
[WARN]  Inline code `A blue triangle` expected 1 time(s), found 0 time(s).
[WARN]  Inline code `A black triangle` expected 1 time(s), found 0 time(s).
[WARN]  Inline code `A red circle` expected 1 time(s), found 0 time(s).
[WARN]  Inline code `Increase the global scope of CSS classes, making them easier to manage across different files.` expected 1 time(s), found 0 time(s).
[WARN]  Inline code `Provide a way to make CSS classes locally scoped to components by default, reducing the risk of styling conflicts.` expected 1 time(s), found 0 time(s).
Summary: 0 error(s), 6 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-translate ./work/ch02/out-part-1.md --meta ./work/ch02/meta.json --glossary _glossary.md

=== Validation Report (validate-translate) ===
PASS: 0 errors, 0 warnings.
Nextjs Learning — Workspace ~> node pipeline.mjs restore ./work/ch02/out-part-1.md --meta ./work/ch02/meta.json --out ./translated/02-CSS-Styling.md
Restored file written -> ./translated/02-CSS-Styling.md
- Code blocks verified byte-for-byte: 8/8
- Images restored: 1/1
- Extracted NEW-TERMS -> ./translated/02-CSS-Styling.md.new-terms.md
Nextjs Learning — Workspace ~> node pipeline.mjs validate-teach ./work/ch02/teach.md --translated ./translated/02-CSS-Styling.md

=== Validation Report (validate-teach) ===
[ERROR] Line 62: Myanmar digits (၀-၉) found; use Arabic digits (0-9).
[WARN]  Line 13: Mermaid label ["/app/ui/global.css (@tailwind directives] should be wrapped in double quotes.
[WARN]  Line 13: Mermaid label ["/app/layout.tsx (root layout] should be wrapped in double quotes.
Summary: 1 error(s), 2 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs validate-teach ./work/ch02/teach.md --translated ./translated/02-CSS-Styling.md

=== Validation Report (validate-teach) ===
[ERROR] Line 62: Myanmar digits (၀-၉) found; use Arabic digits (0-9).
[WARN]  Line 13: Mermaid label ["/app/ui/global.css (@tailwind directives] should be wrapped in double quotes.
[WARN]  Line 13: Mermaid label ["/app/layout.tsx (root layout] should be wrapped in double quotes.
Summary: 1 error(s), 2 warning(s).
Nextjs Learning — Workspace ~> node pipeline.mjs inject-teach ./translated/02-CSS-Styling.md --teach ./work/ch02/teach.md --out ./obsidian/02-CSS-Styling.md

=== Validation Report (inject-teach) ===
[ERROR] Line 62: Myanmar digits (၀-၉) found; use Arabic digits (0-9).
[WARN]  Line 13: Mermaid label ["/app/ui/global.css (@tailwind directives] should be wrapped in double quotes.
[WARN]  Line 13: Mermaid label ["/app/layout.tsx (root layout] should be wrapped in double quotes.
Summary: 1 error(s), 2 warning(s).
Aborting injection due to errors (pass --force to inject valid matches anyway).
Nextjs Learning — Workspace ~> node pipeline.mjs inject-teach ./translated/02-CSS-Styling.md --teach ./work/ch02/teach.md --out ./obsidian/02-CSS-Styling.md --force
Injected 7 callout block(s) -> ./obsidian/02-CSS-Styling.md
Nextjs Learning — Workspace ~> node pipeline.mjs check-code "chapters/02 CSS Styling.md" ./obsidian/02-CSS-Styling.md --ignore-mermaid
PASS: All 8 code block(s) match byte-for-byte.
```