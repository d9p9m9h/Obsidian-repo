 # STEP 2

Task ပြီးပါပြီ။ Report ကို အောက်မှာ ရေးထားပါတယ်။

## 1. Files ဖန်တီး/ပြောင်းလဲမှု

**ဖန်တီးထားသော files**
- `lib/validate/types.ts` — `IssueLevel`, `IssueCategory`, `Issue` types
- `lib/validate/markdown.ts` — `parseMarkdown`, `collectNodes`, အပိုထည့်ထားသော `isParent` guard
- `lib/validate/structure.ts` — `checkStructure`, `checkHeadings`, `checkCodeBlocks`, `checkUrls`

**ပြောင်းလဲသော files**
- `package.json` — dependency 4 ခု ထည့်ထား
- `pnpm-lock.yaml` — install ကြောင့် အလိုအလျောက် ပြောင်း

`app/page.tsx`, `app/layout.tsx`, `app/components/*`, `AGENTS.md` ကို ဒီ task မှာ မထိပါ။ (`git status` မှာ `M AGENTS.md` မြင်ရတာက user ကိုယ်တိုင် "Respons language" section ထည့်ထားလို့ပါ။)

## 2. Dependencies ထည့်ထားမှု

| Package | Version | ဘာကြောင့် |
|---|---|---|
| `unified` | `11.0.5` | Markdown ကို AST အဖြစ် parse လုပ်ဖို့ pipeline |
| `remark-parse` | `11.0.0` | Markdown ကို mdast tree ပြောင်းပေးဖို့ |
| `remark-gfm` | `4.0.1` | GFM syntax (table, autolink စသဖြင့်) ဖတ်နိုင်ဖို့ |
| `@types/mdast` | `4.0.4` (dev) | pnpm strict resolution မှာ `mdast` types ရှာမတွေ့လို့ ထည့် |

## 3. Command ရလဒ်များ

| Command | ရလဒ် | အဓိက output |
|---|---|---|
| `pnpm lint` | ✅ pass (exit 0) | `$ eslint` ပဲ ထွက်ပြီး error/warning မရှိ |
| `pnpm exec tsc --noEmit` | ✅ pass (exit 0) | output မရှိ |
| `pnpm build` | ✅ pass (exit 0) | `✓ Compiled successfully in 20.6s`, `Finished TypeScript in 4.5s`, `✓ Generating static pages (4/4)` |

**ပထမ run မှာ ရှိခဲ့တဲ့ error များနဲ့ ပြင်ဆင်မှု**
- `TS2307: Cannot find module 'mdast'` → `pnpm add -D @types/mdast` နဲ့ ဖြေရှင်း
- `node.children is of type 'unknown'` → `isParent(node): node is Parent` guard နဲ့ ဖြေရှင်း
- `Node is not assignable to Link | Image` → `isUrlNode(node): node is Link | Image` guard နဲ့ ဖြေရှင်း

`as` cast မရှိပါ၊ `any` မရှိပါ။

## 4. Check တစ်ခုချင်း စည်းမျဉ်းနှင့် ဥပမာ (hand-traced, not executed — လက်နဲ့ ခြေရာခံထားသည်၊ run မလုပ်ထားပါ)

**a) `checkHeadings`**
- စည်းမျဉ်း: Source နဲ့ Translation မှာ heading အရေအတွက် တူရမယ်၊ နောက် index တစ်ခုချင်းစီရဲ့ depth (`#` အရေအတွက်) တူရမယ်။
- ဥပမာ (Source 3 lines / Translated 2 lines):
  - Source: `# Title` / `## Section`
  - Translated: `# ခေါင်းစဉ်` / `### ကဏ္ဍ`
  - ရလဒ်: index 0 တူ (1 vs 1)၊ index 1 မတူ (2 vs 3) → `{ code: "STRUCT_HEADING_LEVEL", level: "error", category: "structure", message: "Heading 2 should be level 2, found level 3.", line: 2 }`

**b) `checkCodeBlocks`**
- စည်းမျဉ်း: code block အရေအတွက် တူရမယ်၊ index တစ်ခုချင်းစီရဲ့ language နဲ့ content (value) တူရမယ်။
- ဥပမာ:
  - Source: ```` ```js\nconst a = 1;\n``` ````
  - Translated: ```` ```python\nconst a = 1;\n``` ````
  - ရလဒ်: `{ code: "STRUCT_CODE_LANG", level: "error", category: "structure", message: 'Code block 1 should use language "js", found "python".', line: 1 }` (content တူတာမို့ `STRUCT_CODE_CONTENT` မထွက်ပါ)

**c) `checkUrls`**
- စည်းမျဉ်း: link နဲ့ image က URL တွေကို document order အတိုင်း စုပြီး အရေအတွက်နဲ့ တစ်ခုချင်းစီရဲ့ URL တူရမယ်။
- ဥပမာ:
  - Source: `[docs](https://a.com)`
  - Translated: `[စာတမ်း](https://b.com)`
  - ရလဒ်: `{ code: "STRUCT_URL_MISMATCH", level: "error", category: "structure", message: 'URL 1 should be "https://a.com", found "https://b.com".', line: 1 }`

**Count မတူတဲ့အခါ**: `STRUCT_HEADING_COUNT`, `STRUCT_CODE_COUNT`, `STRUCT_URL_COUNT` ထွက်မယ်၊ ဒါပေမယ့် နှစ်ဖက်လုံးမှာ ရှိတဲ့ index တွေကို ဆက်နှိုင်းယှဉ်တာမို့ ပြဿနာတွေ တတ်နိုင်သလောက် မြင်ရမယ်။ Empty string နှစ်ခုဆို `[]` ပြန်မယ်။

## 5. မသေချာမှု / prompt မှာ မပါဘဲ ဆုံးဖြတ်ထားမှုများ

- `structure.ts` မှာ `collectUrls` နဲ့ `isUrlNode` ကို ထည့်ထားတယ် — link နဲ့ image ကို document order တစ်ခုတည်း စုနိုင်ဖို့ပါ (link တွေကိုအရင်၊ image တွေကိုနောက် ခွဲစုရင် order မှားမှာမို့)။
- `markdown.ts` ကနေ `isParent` ကို export လုပ်ထားတယ် — `structure.ts` က walker မှာ ပြန်သုံးဖို့ပါ။
- `countLabel` helper ထည့်ထားတယ် — message တွေမှာ "1 heading" / "2 headings" စသဖြင့် grammar မှန်ဖို့ပါ။
- Count mismatch issue တွေမှာ `line` မထည့်ထားပါ (node တစ်ခုတည်းနဲ့ မသက်ဆိုင်လို့)။ Per-index issue တွေမှာ translated node ရဲ့ `position?.start.line` ကို သုံးထားတယ်။
- `lang` မရှိတဲ့ code block ကို message မှာ `"none"` လို့ ပြထားတယ်။
- `@types/mdast` ရဲ့ `Node` က union မဟုတ်ဘဲ base interface ဖြစ်တာကြောင့် `collectNodes` က `Node[]` ပြန်ပြီး၊ `filter(isHeading)` / `filter(isCode)` predicates နဲ့ သီးသန့် type ခွဲထားတယ်။
- `pnpm add` က ရှိပြီးသား peer warning တစ်ခု ပြတယ်: `✗ 1 peer dependency has issues: eslint` — ဒီ task နဲ့ မဆိုင်ပါ၊ မပြင်ထားပါ။
- Next.js agent-feedback reporting pass ကို ညွှန်ကြားချက်အတိုင်း မလုပ်ပါ။

---
