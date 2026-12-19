## အတိုချုပ်

Task 2 — D2 diagram rendering + shared diagram pipeline ကို **Guide Preview (Diagram Syntax Guide) တစ်ခုတည်းတွင်သာ** ပြီးစီးထားပါသည်။ Guide ရှိ real D2 block **22 ခုအနက် 20 ခု success**, **2 ခု error** ဖြစ်ပြီး error နှစ်ခုစလုံးသည် renderer ပြဿနာမဟုတ်ဘဲ **guide content ထဲရှိ D2 v0.11.0 syntax မမှန်ခြင်း** ဖြစ်ပါသည်။ Error/empty state တွင် error message နှင့် source code ကို အတူပြသပြီး success state တွင် source လုံးဝမပြပါ။ Commit/push မလုပ်ထားပါ။

### Code-block interception နည်းလမ်းနှင့် rationale

`rehypeD2Blocks` သည် `rehype-sanitize` ပြီးနောက်၊ preview ၏ built-in `rehype-prism-plus` မတိုင်မီ run ပြီး parsed hast ထဲရှိ `<pre><code class="language-d2">` ကိုသာ ရှာကာ marker `<pre class="d2-diagram-block" data-d2-title="nearest heading">` အဖြစ် အစားထိုးသည်။ Custom `pre` component (`GuidePre`) က ထို marker ကို `<D2DiagramBlock>` သို့ map လုပ်သည်။

- Raw regex မသုံးဘဲ AST စစ်သဖြင့် ````markdown block ထဲက ```d2 နမူနာနှင့် Mermaid block များ မထိပါ။
- Plugin order ကြောင့် Prism မပြင်ဆင်မီ ဖြတ်နိုင်သည်။
- WASM/DOMPurify ကို `D2DiagramBlock` အတွင်း dynamic import လုပ်သဖြင့် initial JS နှင့် guide-only JS ထဲ မပါဝင်ပါ။
- Nearest heading ကို `alt` အတွက် အသုံးပြုသဖြင့် `<img alt>` သည် ဖော်ပြချက်ပြည့်စုံသည်။

---

## Packages နှင့် Fonts

| အမျိုးအစား | Package / asset | Version | Rationale / license |
| --- | --- | --- | --- |
| dependency | `@d2lang/d2` | `0.4.0` (exact) | D2 core `v0.11.0` ပါဝင်; `await d2.version()` = `v0.11.0`; wasm ထဲတွင် `v0.11.0` စာသားတွေ့; MPL-2.0 |
| dependency | `dompurify` | `3.5.1` (exact) | D2 SVG ကို sanitize လုပ်ရန်; types bundled; MPL-2.0 OR Apache-2.0 |
| devDependency | `vitest` | `5.1.2` (exact) | `pnpm test` runner; TS/ESM tests ကို config နည်းဖြင့် run နိုင် |
| devDependency | `jsdom` | `31.3.0` (exact) | DOMPurify နှင့် React component tests အတွက် DOM |
| devDependency | `remark-rehype` | `11.1.2` (exact) | Test များတွင် real markdown → hast pipeline ကို တည်ဆောက်ရန် |

- `pnpm test` script (`vitest run`) ကို `package.json` တွင် ထည့်ထားသည်; config သည် `vitest.config.mts`။
- Build တွင် `@d2lang/d2` browser chunk သည် `.next/static/chunks/458wmt17r3b8c.js` **5,977,077 bytes** ဖြစ်ပြီး Diagram tab ဖွင့်မှသာ load ဖြစ်သည်။ Turbopack နှင့် ပြဿနာမရှိဘဲ build အောင်မြင်သည်။

### Myanmar font

- **Source:** npm tarball `https://registry.npmjs.org/@expo-google-fonts/noto-sans-myanmar/-/noto-sans-myanmar-0.4.2.tgz` (`@expo-google-fonts/noto-sans-myanmar@0.4.2`), metadata version **v27**, lastModified `2026-01-20`; TTF name version **2.107**။
- **License:** ဖိုင်များသည် **SIL Open Font License 1.1**; package `LICENSE_FONT` ကို `public/fonts/NotoSansMyanmar-OFL.txt` အဖြစ် ကူးထားသည်။ (Package တစ်ခုလုံး license သည် `MIT AND OFL-1.1`; package `LICENSE` သည် Expo MIT ဖြစ်ပြီး font license မဟုတ်ပါ။)
- **Files (`public/fonts/`):**
  - `NotoSansMyanmar-Regular.ttf` — 183,164 bytes
  - `NotoSansMyanmar-SemiBold.ttf` — 183,584 bytes
  - `NotoSansMyanmar-Bold.ttf` — 183,356 bytes
  - `NotoSansMyanmar-OFL.txt` — 4,383 bytes
- **Glyph coverage (fontTools):** TTF တစ်ခုစီတွင် cmap 564 entries; Myanmar U+1000–109F **160**, `A-Z` **26**, `a-z` **26**, `0-9` **10** ပါဝင်ပြီး `မြန်မာAa0` အားလုံး ရှိသည်။
- **Weight mapping:**
  - `fontRegular` ← Regular (400)
  - `fontSemibold` ← SemiBold (600)
  - `fontBold` ← Bold (700)
  - `fontItalic` ← Regular bytes (Noto Sans Myanmar တွင် italic face မရှိသဖြင့် Myanmar glyph မပျောက်စေရန် Regular ကိုပဲ သုံးထားသည်)
- **ဖိုင်ဖတ်ပုံ:** `fetch("/fonts/...")` → `Uint8Array` (D2 သည် `.ttf` bytes သာ လက်ခံသည်)။ Browser network တွင် TTF သုံးခုလုံး `200` ဖြင့် တင်ခဲ့သည်။
- **D2 font embedding စစ်ဆေးချက်:** D2 သည် SVG ထဲ၌ `<style>` နှင့် `@font-face { font-family: d2-<hash>-font-*; src: url(data:application/font-woff;base64,...) }` အဖြစ် font ကို **WOFF subset** ထည့်ပေးသည်။ ထို subset သည် `Noto Sans Myanmar Regular/Bold`, version 2.107 ဖြစ်ပြီး source တွင် သုံးထားသော glyph များ (ဥပမာ cmap 27 — Myanmar 18 + အသုံးပြုထားသော Latin) ပါဝင်သည်။ ထို့ကြောင့် `<img>` သည် page ၏ `@font-face` ကို မသုံးနိုင်သော်လည်း SVG ထဲပါ embedded font ဖြင့် မြန်မာစာသားများ ဖော်ပြနိုင်သည်။ Success SVG 20 ခုလုံးတွင် embedded `@font-face` ပါဝင်ပြီး **block 2, 3, 6, 18, 19** များတွင် SVG `<text>` ထဲ၌ Myanmar characters ပါရှိသည်။ **Pixel-level visual confirmation ကို Depar ထံ ချန်ထားပါသည်။**

---

## Security configuration

`sanitizeSvg` (`lib/diagrams/sanitizeSvg.ts`) သည် `dompurify` ၏ `Config` type ကို အသုံးပြုထားသည်:

```ts
export const SVG_SANITIZE_CONFIG: Config = {
  USE_PROFILES: { svg: true, svgFilters: true },
  FORBID_TAGS: [
    "script",
    "foreignObject",
    "iframe",
    "object",
    "embed",
    "image",
    "use",
    "feImage",
    "a",
  ],
};
```

- Flow: D2 SVG string → `sanitizeSvg` → `<svg` ဖြင့် စသည်ကို စစ် → `Blob` (`image/svg+xml`) → `URL.createObjectURL` → `<img src alt>`။
- `<style>` ကို ချန်ထားရသည် (D2 ၏ font နှင့် color အတွက် လိုအပ်သည်); DOMPurify က event handler များ (`onload`, `onclick`, `onerror`) နှင့် `javascript:` href များကို ဖယ်ရှားသည်။
- Unit tests တွင် `<script>`, event handlers, `javascript:` href, external `image`/`use`, `foreignObject` များကို ဖုံးအုပ်ထားသည်။
- Blob URL ကို unmount/source ပြောင်းချိန်တွင် `revokeObjectURL` လုပ်သည်; render မပြီးမီ unmount ဖြစ်လျှင် Blob URL မဖန်တီးပါ။
- Source ကို React text အဖြစ်သာ ပြသသည်; success state တွင် source လုံးဝမပြပါ။ Error/empty state တွင် `role="alert"` message နှင့် `<pre><code>{source}</code></pre>` ကို ပြသည်။
- Server route အသစ်မထည့်ပါ; CSP အသစ်မထည့်ပါ။ D2 ၏ worker သည် default embedded/blob worker ကို သုံးသည်။
- **မှတ်ချက်:** External `<image>` (icons.d2lang.com icon) ကို sanitizer က အလိုအလျောက် ဖယ်ရှားသဖြင့် block 13 သည် diagram အဖြစ် success ဖြစ်သော်လည်း remote icon မပါဝင်ပါ။

---

## ပြောင်းလဲထားသော / အသစ်ထည့်ထားသော files

**Modified**
- `app/components/GuidePanel.tsx` — `rehypeD2Blocks` plugin ထည့်ခြင်း၊ custom `pre` component, footnote ကို “D2 blocks render as diagrams in your browser. Mermaid blocks are still shown as plain code.” ဟု ပြင်ခြင်း
- `package.json` — dependencies/devDependencies နှင့် `"test": "vitest run"`
- `pnpm-lock.yaml`

**New**
- `app/components/D2DiagramBlock.tsx`
- `app/components/D2DiagramBlock.test.tsx`
- `lib/diagrams/d2-engine.ts`
- `lib/diagrams/sanitizeSvg.ts`
- `lib/diagrams/sanitizeSvg.test.ts`
- `lib/diagrams/rehypeD2Blocks.ts`
- `lib/diagrams/rehypeD2Blocks.test.ts`
- `vitest.config.mts`
- `public/fonts/NotoSansMyanmar-Regular.ttf`
- `public/fonts/NotoSansMyanmar-SemiBold.ttf`
- `public/fonts/NotoSansMyanmar-Bold.ttf`
- `public/fonts/NotoSansMyanmar-OFL.txt`

**မပြောင်းလဲသော:** `content/guides/*`, `lib/validate/*`, `app/components/MarkdownEditorPanel.tsx` (Draft Editor preview), `app/components/ValidatorForm.tsx` (Task 1b), existing validation, `next.config.ts`, `AGENTS.md`။

---

## Checks များနှင့် ရလဒ်

| Check | Result |
| --- | --- |
| `pnpm test` | **3 test files passed, 18 tests passed** — `sanitizeSvg` (script/handler/javascript:/external image-use/foreignObject/viewBox), `rehypeD2Blocks` (language detection, nested ````markdown` not rendered, real guide 23 raw fences → 22 markers, 8 Mermaid untouched), `D2DiagramBlock` (Blob URL create/revoke, unmount race, error + source, empty + source) |
| `pnpm lint` | exit 0 |
| `pnpm exec tsc --noEmit` | exit 0 |
| `pnpm build` | Next.js `16.5.3` Turbopack — compiled successfully |
| `git diff --check` | exit 0 (LF/CRLF warnings သာ) |
| `pnpm audit` | `No known vulnerabilities found` |
| Node D2 probe | `await d2.version()` → `v0.11.0`; `jsVersion` → `0.4.0` |
| Browser (production `pnpm start`) | Desktop Chromium; `innerWidth=1442px`, layout `clientWidth=1427px`; console errors **0** |

### Browser verification အသေးစိတ်

- **Initial JS:** guide မဖွင့်မီ page load တွင် script 7 ခု = **494,591 bytes (≈483.0 KiB)**; Task 1 baseline ≈482.9 KB နှင့် တူညီသည့် initial chunks ဖြစ်ပြီး D2 chunk မပါဝင်ပါ။ `[data-d2-block]` = 0; D2 chunk မတင်ရသေးပါ။
- Diagram tab ဖွင့်ပြီးနောက်မှသာ D2 chunk **5,977,077 bytes** နှင့် fonts TTF 3 ခု load ဖြစ်သည်။ Diagram အပြီးသတ် load ပြီးနောက် JS စုစုပေါင်း decoded ≈7,667,702 bytes (ထဲတွင် Prism/guide chunks များလည်း ပါသည်)။
- **Guide flow:** “Open guide” click → ချက်ချင်း loading state တွင် visible textareas 0, Validate hidden, Draft Editor hidden → ~2s နောက် guide ပေါ်လာ → Diagram tab ပြောင်းချိန် loading ပြန်ဖြစ်ပြီး blocks render → Markdown tab တွင် D2 blocks 0 / footer မရှိ → Escape နှိပ်လျှင် Guide ပိတ်၍ textareas 2 ခု၊ Validate button ပြန်ပေါ်လာပြီး ယခင်လုပ်ထားသော validation ရလဒ် `PASSED` ဆက်ရှိသည်။
- **Validation ပုံမှန်အလုပ်လုပ်ခြင်း:** `# Title\n\nHello 1` / `# Title\n\nHello 2` ဖြင့် Validate → `PASSED — Validation completed. No errors or warnings were found.` / `Both documents match the expected heading structure.`
- **Nested Markdown / Mermaid:** `pre code.language-markdown` 1 ခုတွင် ````d2 နမူနာ (len 126) ဆက်လက် code အဖြစ်ရှိ; `pre code.language-mermaid` **8** ခု plain code အဖြစ်ရှိ; `pre code.language-d2` ကျန်မရှိ (0)။
- **Overflow:** `document.documentElement.scrollWidth = 1427 = clientWidth`; page horizontal overflow မရှိ။ Diagram ကြီးများသည် ကိုယ်ပိုင် container အတွင်း scroll ဖြစ်သည် — block **2, 9, 15, 18, 19, 20, 21** (scrollWidth 1,183–3,157 px vs container 962 px), အားလုံး `overflow-x: auto`။
- **Alt text:** ဥပမာ — `D2 diagram: 12. Icons နှင့် Images`, `D2 diagram: နမူနာ 2 — Software Architecture Diagram (QA Studio)`; 64 chars ကျော်လျှင် `...` ဖြင့် ဖြတ်ထားသည်။

---

## Per-block ရလဒ် (real D2 blocks 22 ခု)

| # | Guide line | Section heading | ရလဒ် | Error / note |
| ---: | ---: | --- | --- | --- |
| 1 | 43 | 4. D2 အခြေခံ Syntax (Basic Syntax) | ✅ success | source hidden; SVG `data-d2-version="v0.11.0"` |
| 2 | 70 | 5. Object Identifiers နှင့် Labels | ✅ success | Myanmar SVG text; container scroll (1344/962) |
| 3 | 103 | 6. D2 Connections နှင့် Arrows | ✅ success | Myanmar SVG text |
| 4 | 135 | အရေးကြီး စည်းမျဉ်း — Label မဟုတ်ဘဲ Key ဖြင့် ချိတ်ဆက်ပါ | ✅ success | source hidden |
| 5 | 152 | Arrowheads (မြားခေါင်း ပုံစံနှင့် အစွန်း Label များ) | ✅ success | source hidden |
| 6 | 176 | 7. အခြေခံ Shapes များ (Common Shapes) | ✅ success | Myanmar SVG text |
| 7 | 196 | 8. Containers နှင့် Nested Structures | ✅ success | source hidden |
| 8 | 226 | Parent Scope (_) ကို ရည်ညွှန်းခြင်း | ✅ success | source hidden |
| 9 | 250 | Reusable classes: နှင့် Precedence | ✅ success | container scroll (1183/962) |
| 10 | 294 | 10. Diagram Direction | ✅ success | source hidden |
| 11 | 324 | A. Layout Engines | ✅ success | source hidden |
| 12 | 352 | B. Layout Modes (layout:) | ✅ success | source hidden |
| 13 | 369 | 12. Icons နှင့် Images | ✅ success | remote `<image>` icon ကို sanitizer ဖယ်ထားသဖြင့် icon မပြပါ |
| 14 | 395 | 13. SQL Tables နှင့် ERD | ✅ success | source hidden |
| 15 | 430 | 14. UML Class Diagrams | ✅ success | container scroll (1299/962) |
| 16 | 456 | 15. Sequence Diagrams | ❌ **error** | `D2 render error: [{"range":"index,18:10:535-18:18:543","errmsg":"index:19:11: unknown edge-group shape option \"numbered\" (available: branched)"},{"range":"index,2:8:71-2:16:79","errmsg":"index:3:9: sequence diagram shape.numbered must be true or false"}]`; error + source (950 chars) ပြသည် |
| 17 | 518 | Globs နှင့် Variables | ✅ success | source hidden |
| 18 | 562 | နမူနာ 1 — ရိုးရှင်းသော လုပ်ငန်းစဉ် Diagram (QA Studio Translation Workflow) | ✅ success | container scroll (1682/962) |
| 19 | 608 | နမူနာ 2 — Software Architecture Diagram (QA Studio) | ✅ success | container scroll (2914/962) |
| 20 | 672 | နမူနာ 3 — Nested Application Infrastructure Diagram | ✅ success | container scroll (3157/962) |
| 21 | 725 | နမူနာ 4 — SQL Table / ERD (Hypothetical QA Application) | ✅ success | container scroll (1709/962); Node probe တွင် `stored_data` deprecation warning သာ |
| 22 | 786 | နမူနာ 5 — Sequence Diagram (QA Studio Validation Pipeline) | ❌ **error** | `D2 render error: [{"range":"index,18:10:528-18:18:536","errmsg":"index:19:11: unknown edge-group shape option \"numbered\" (available: branched)"},{"range":"index,2:8:71-2:16:79","errmsg":"index:3:9: sequence diagram shape.numbered must be true or false"}]`; error + source (948 chars) ပြသည် |

### Guide ပိုင်းတွင်သာ ပြင်သင့်သည့်အချက်များ (guide ကို မပြင်ထားပါ)

Block 16 နှင့် 22 သည် “မှားယွင်းသော ဥပမာ” အဖြစ် တမင်ရေးထားခြင်းမဟုတ်ဘဲ **valid example များအဖြစ် တင်ပြထားသော syntax များ** ဖြစ်ပြီး D2 v0.11.0 က ငြင်းပယ်သည်။ Node probe နှင့် browser နှစ်ခုလုံးတွင် တူညီစွာ error ဖြစ်သည်။

1. Sequence diagram object (`shape: sequence-diagram`) ၏ `shape.numbered` ကို `paired` မဟုတ်ဘဲ **`true` သို့မဟုတ် `false`** ဖြစ်ရမည် (guide line 459 နှင့် 789)။
2. `shape: edge-group` အောက်ရှိ `shape.numbered: true` ကို ဖယ်ရှားရမည် — v0.11.0 တွင် edge-group အတွက် `branched` သာ ရနိုင်သည် (line 475 နှင့် 805)။
3. ဆက်စပ် prose (line 496 ဝန်းကျင်) တွင် “`shape.numbered` တွင် `paired`, `filled`, `tinted`, `inline`, `false` သုံးနိုင်သည်” ဟူသည့် ဖော်ပြချက်ကို v0.11.0 အမှန်နှင့် ကိုက်ညီအောင် ပြန်စစ်သင့်သည်။
4. ထပ်ဆောင်း (optional): block 19 ၏ `stored_data` ကို `stored-data` သို့ ပြောင်းရန် (v0.11.0 deprecation warning); block 13 ၏ remote icon URL များသည် sanitizer/security ကြောင့် မပြဖြစ်ကြောင်း guide တွင် မှတ်ချက်ထည့်နိုင်သည်။

---

## ကန့်သတ်ချက်များ / မစစ်ဆေးရသေးသည့်အချက်များ

- `content/guides/diagram-syntax-guide.md` ကို လုံးဝမပြင်ထားသဖြင့် block 16 နှင့် 22 သည် guide ပိုင်ရှင် မပြင်မချင်း error message + source ဖြင့် ဆက်လက်ပြသမည်။
- Remote icon/image များကို security အရ တမင်ပိတ်ထားသဖြင့် block 13 တွင် icon မမြင်ရပါ။
- Empty D2 block သည် guide တွင် မရှိသဖြင့် empty state ကို unit test ဖြင့်သာ စစ်ထားသည်။
- Blob URL revoke ကို unit tests ဖြင့် စစ်ထားပြီး browser network log ဖြင့် တိုက်ရိုက်မတိုင်းထားပါ။
- Myanmar glyph ၏ pixel-level visual appearance ကို ကျွန်ုပ်တို့မစစ်ဆေးဘဲ DOM/SVG/embedded font-subset အထောက်အထားသာ ပေးထားသည်; final visual confirmation ကို Depar လုပ်ရန် ချန်ထားသည်။
- Desktop viewport သည် `innerWidth=1442px` (layout `1427px`) ဖြစ်ပြီး တိကျသော 1440px မဟုတ်ပါ; mobile/a11y အသစ် မစစ်ဆေးပါ။
- GitHub API/Google Fonts တိုက်ရိုက်မရနိုင်သဖြင့် font ကို npm registry tarball မှ ရယူထားသည်။