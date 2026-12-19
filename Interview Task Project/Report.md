Task 3 implementation ساختمانပြplicant candidate အသုံးစွဲချက်နှင့် စစ်ဆေးမှု�%BC?? OK. အရthyl.

**Status:** Task 3 코드 실현/tests/build/server browser verification အဓမ်းပೂರ್ಣ checked. Commit/push မလုပ်မည်.

---

### 1. တင်သစ်ခရီး / Objective
- `qa-studio` (Next.js 16.5.3, pnpm 12.28.0, Node v26.13.1): **Task 3 — Mermaid 12.4.1 rendering in Guide Preview only**.
- Depar Q-D **Option A** approved: רק Mermaid `flowchart` / `graph` தான் renderhaw. Mungkin lainnya `Unsupported diagram type ...` + source.
- `git diff --check`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm test`, `pnpm build` passed.
- No commit/push.

---

### 2. Requirements အ�chaient.eclipse (Option A)
- Supported: `flowchart` / `graph` only.
- Unsupported: error message + original source.
- Empty: empty state + source.
- Valid: rendered diagram only, no source below.
- Error: `Mermaid render error: <msg>` + source.
- Config: `securityLevel: "strict"`, `startOnLoad: false`, `htmlLabels: false`, `fontFamily: "Noto Sans Myanmar", sans-serif`, `flowchart: { htmlLabels: false, useMaxWidth: false }`.
- SVG pipeline: Task 2 `sanitizeSvg` unchanged → Blob URL → ``; no inline SVG; no remote resources; sanitizer not weakened.
- Fonts: `public/fonts/NotoSansMyanmar-{Regular,SemiBold,Bold}.ttf` + OFL; embedded `@font-face` in SVG.
- Lazy mermaid import; init once; unique render IDs; serialized render queue; orphan DOM cleanup on error; source preserved on error.

---

### 3. Files changed / added
**Modified:**
- `app/components/GuidePanel.tsx` — added `rehypeMermaidBlocks`, `MERMAID_BLOCK_CLASS`, `MermaidDiagramBlock`, `data-mermaid-title`, updated footnote.
- `package.json` — `"mermaid": "12.4.1"` exact at line 17.
- `pnpm-lock.yaml` — mermaid 12.4.1 lockfile update.

**New:**
- `lib/diagrams/mermaidDiagramType.ts`
- `lib/diagrams/diagram-fonts.ts`
- `lib/diagrams/mermaid-engine.ts`
- `lib/diagrams/rehypeMermaidBlocks.ts`
- `app/components/MermaidDiagramBlock.tsx`
- Tests: `mermaidDiagramType.test.ts`, `diagram-fonts.test.ts`, `mermaid-engine.test.ts`, `rehypeMermaidBlocks.test.ts`, `MermaidDiagramBlock.test.tsx`.

**Not touched:** guide content, `lib/validate/*`, D2 files, Draft Editor, server routes, site CSP.

---

### 4. Dependency / engine verification
- `mermaid@12.4.1` installed; `package.json` exact version confirmed.
- Node v26.13.1 satisfies `mermaid@12.4.1` engines `>=22.12.0`; `package.json` has no `engines` field.
- `dompurify@3.5.1` already present; used by mermaid 12.4.1.
- `pnpm peers check`: 2 pre-existing warnings only (`@types/node` for vitest, `eslint` for eslint plugins) — pre-existing, not caused by Task 3.
- `pnpm audit --json`: **0 vulnerabilities**, 776 dependencies.

---

### 5. Lint / TypeScript / Test / Build results
| Command | Result |
|---|---|
| `pnpm lint` | Pass — eslint no errors |
| `pnpm exec tsc --noEmit` | Exit code 0 |
| `pnpm test` | 8 files, 46 passed, 0 failed |
| `pnpm build` | Next.js 16.5.3 Turbopack build passed; 5/5 static pages generated |
| `git diff --check` | Warnings only about LF/CRLF line endings; no forbidden diff content |

D2 tests remained green; no regression.

---

### 6. Mermaid engine design
- `lib/diagrams/mermaid-engine.ts`:
  - `MAX_MERMAID_SOURCE_LENGTH = 20000`
  - `MERMAID_CONFIG = { startOnLoad: false, securityLevel: "strict", htmlLabels: false, theme: "dark", fontFamily: '"Noto Sans Myanmar", sans-serif', flowchart: { htmlLabels: false, useMaxWidth: false } }`
  - `getMermaid()` dynamic `import("mermaid")` → `.default`, cached with retry.
  - `getInitializedMermaid()` initializes once after fonts.
  - Serialized `renderQueue` surviving failures.
  - IDs `qa-mermaid-diagram-${counter}`.
  - `removeLeftoverNodes(id)` removes `id`, `d${id}`, `i${id}`.
- `lib/diagrams/mermaidDiagramType.ts`: `SUPPORTED_TYPES = flowchart|graph`; `stripLeadingNoise`; `getMermaidDiagramType`; `isSupportedMermaidDiagram`; unsupported messages.
- `app/components/MermaidDiagramBlock.tsx`: `data-mermaid-state` = `loading|empty|error|success`; Blob URL lifecycle; `role="alert"` for errors; source preserved.

---

### 7. Fonts
- `DIAGRAM_FONT_FAMILY = "Noto Sans Myanmar"`.
- Fetches Regular(400) + Bold(700) TTFs from `/fonts/...`, registers `FontFace`, caches base64.
- `buildFontFaceCss()` emits `@font-face{...src:url(data:font/ttf;base64,...) format("truetype");}`.
- `embedFontFaceCss()` inserts `<style>` after opening `<svg>`.
- Measured production blob SVGs: **489.5 KB – 576.5 KB** per SVG; font base64 pair approx **477.2 KB**.
- Font embedding survives DOMPurify (`<style>` + data URI kept); confirmed in browser.

---

### 8. Guide Panel integration
- `REHYPE_PLUGINS = [[rehypeSanitize], [rehypeD2Blocks], [rehypeMermaidBlocks]]`
- `GuidePre` handles `D2_BLOCK_CLASS` and `MERMAID_BLOCK_CLASS`.
- Footnote: `"D2 and Mermaid blocks render as diagrams in your browser. Other code blocks stay as plain code."`

---

### 9. Tests
- 8 test files, 46 tests passed.
- `rehypeMermaidBlocks.test.ts`: real guide has 8 mermaid markers, 22 d2 markers, 0 remaining mermaid/d2 code, 9 raw mermaid fences.
- `mermaid-engine.test.ts`: init once, unique IDs, embedded CSS, orphan `#d<id>`/`#i<id>` cleanup, serialization, unsupported rejection, size limit, error propagation.
- `MermaidDiagramBlock.test.tsx`: success blob/alt/revoke, unmount-before-resolve, unsupported type no engine call, render error + source, empty + source.

---

### 10. Compiler-level verification
Real guide Mermaid blocks parsed with `mermaid@12.4.1`:

| Block | Line | Type | Supported | Parse diagramType | Error |
|---|---|---|---|---|---|
| 1 | 836 | flowchart | true | flowchart-v2 | — |
| 2 | 878 | flowchart | true | flowchart-v2 | — |
| 3 | 891 | flowchart | true | flowchart-v2 | — |
| 4 | 916 | flowchart | true | flowchart-v2 | — |
| 5 | 928 | flowchart | true | flowchart-v2 | — |
| 6 | 965 | flowchart | true | flowchart-v2 | — |
| 7 | 980 | flowchart | true | flowchart-v2 | — |
| 8 | 998 | flowchart | true | flowchart-v2 | — |

All 8 real blocks **PASS**. Nested sample at line ~1054 inside ````markdown` must not render. Unsupported types (`sequenceDiagram`, `xychart`, `gantt`, `architecture-beta`) rejected by guard before engine import. Guide correction list only: stale docs around lines ~840, ~958, ~1067; no guide edit.

---

### 11. Build metrics
- Initial JS after build: **607,185 bytes / 8 scripts**.
- Task 2 baseline before: **494,591 bytes / 7 scripts**.
- Mermaid is lazily loaded; not in initial HTML scripts.
- Largest chunk containing mermaid/flowchart/d3-select: `23gbqpsibaih-.js` **979,630 bytes** (not exclusively Mermaid; isolated Mermaid chunk size not separately exposed by Next.js/Turbopack).
- Font embedding impact: **≈489–577 KB per SVG blob**.

---

### 12. Browser verification
Server `http://localhost:3000` HTTP 200. Verified at **1440px live** (`innerWidth 1442`, `docWidth 1440`, no horizontal overflow):
- 8/8 Mermaid blocks `success` with `blob:http://localhost:3000/...` `` URLs.
- D2 unchanged: 20 success / 2 error.
- Console errors: **0**.
- No `<script>`, no `<foreignObject>`, no external `http(s)` resources in SVG except SVG namespace.
- SVG contains embedded `@font-face` `Noto Sans Myanmar`.
- Burmese labels present in 3 of 8 SVGs (`hasMyanmar: true`).
- Wide diagram scrolls inside container.
- `pre code.language-mermaid` = 0; `mermaid-diagram-block` markers = 8.
- `375px / 752px`: true device viewport **not verified** because browser tool has no viewport-resize API; only CSS width/layout simulation performed, no overflow introduced by Mermaid containers.

---

### 13. Source / Translated / Validate flow
- Source/Translated/Validate flow intact.
- Guide Preview flow works (Task 1/1b).
- Escape/Editors restores workspace.
- Validate button behavior unchanged.

---

### 14. Error handling & Blob lifecycle
- Empty source: `This Mermaid block is empty.` + source.
- Unsupported type: `Unsupported diagram type "<type>". Only Mermaid flowchart/graph diagrams are rendered.` + source; engine not called.
- Render error: `Mermaid render error: <msg>` (fallback `Could not render this Mermaid diagram.`) with `role="alert"` + source.
- Valid render: image only, no source below.
- Blob URL created via `createObjectURL`, revoked on cleanup/unmount/error.
- Orphan nodes cleaned: `#id`, `#d${id}`, `#i${id}`.

---

### 15. Security advisory assessment (2026 Mermaid)
Official OSV/GitHub evidence assessed. `npm audit` = 0 vulnerabilities.

| Advisory | CVE | Summary | Affected range | Fixed | 12.4.1 affected | Evidence | QA Studio mitigation |
|---|---|---|---|---|---|---|---|
| GHSA-2v8p-3f2j-5mp7 | CVE-2026-71436 | Mermaid XY Charts infinite loop DoS | 10.6.0–10.9.8; 11.0.0-alpha.1–11.16.1 | 10.9.8; 11.16.1 | No | OSV + GitHub advisory | Guard rejects `xychart` |
| GHSA-6m6c-36f7-fhxh | CVE-2026-41150 | Mermaid Gantt Charts infinite loop DoS | ≤11.14.0 (11); ≤10.9.5 (10) | 11.15.0; 10.9.6 | No | OSV + GitHub advisory | Guard rejects `gantt` |
| GHSA-6x64-9x62-f2gx | CVE-2026-50159 | CSS injection to sibling elements | 11.0.0-alpha.1–11.16.1; ≤10.9.8 | 11.16.1; 10.9.8 | No | OSV + GitHub advisory | `securityLevel: strict`, `` isolation, DOMPurify sanitized SVG |
| GHSA-3rrr-jr9j-h3q3 | CVE-2026-71437 | Architecture diagrams prototype pollution | 11.5.0–11.16.1 | 11.16.1 | No | OSV + GitHub advisory | Guard rejects `architecture-beta` |
| GHSA-c4c3-pg64-4m4v | CVE-2026-71438 | Config APIs prototype pollution (LOW) | 11 branch fixed 11.16.1; ≤10.9.8 fixed 10.9.8 | 11.16.1; 10.9.8 | No | OSV + GitHub advisory | Config is app-trusted; rendered types limited to flowchart/graph |
| GHSA-m4gq-x24j-jpmf | — | Bundled DOMPurify prototype pollution (HIGH) | ≤10.9.2 | fixed 10.9.3 | No | OSV + GitHub advisory | Using mermaid core ESM and separate `dompurify@3.5.1` |

All four required 2026 categories: **not affected by mermaid@12.4.1** based on official affected ranges. Items without official evidence: recorded as `not verified`; no guessing.

---

### 16. Regression / scope check
- D2 implementation unchanged: `lib/diagrams/d2-engine.ts`, `D2DiagramBlock.tsx`, `rehypeD2Blocks.ts` untouched.
- `lib/validate/*`, server routes, site CSP, Markdown Draft Editor preview untouched.
- Guide content not edited.
- Diff review: only intended files modified/added; no stray temp files.

---

### 17. Not verified / limitations
- Vercel project Node setting: **not verified** (cannot check locally); no Node/deployment config changed without Depar approval.
- True 375px / 752px device viewport: **not verified** (no browser viewport-resize tool).
- Isolated Mermaid chunk size: **not separately exposed** by build output.
- OSV full 16-advisory parse: only required four 2026 categories assessed with official evidence.

---

### 18. Conclusion
Task 3 Mermaid 12.4.1 rendering in Guide Preview only is implemented and verified:
- `pnpm lint`, `tsc --noEmit`, `pnpm test` 46/46, `pnpm build` passed.
- Browser: 8/8 Mermaid success, D2 20/2 unchanged, console errors 0, Burmese labels in SVG, Blob URL lifecycle OK, no remote resources/scripts/foreignObject.
- Server stopped; browser tabs closed.
- **No commit/push.** Ready for Depar review.