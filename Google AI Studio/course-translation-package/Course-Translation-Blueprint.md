---
type: blueprint
title: Course Translation Blueprint
version: 1.0
created: 2026-12-03
based_on: "Next.js Learn — App Router Dashboard Course (Chapter 00–16)"
source_type: "web-page course copied into Obsidian as markdown"
status: living-document
---

# Course Translation Blueprint

> [!abstract] ဒါဘာလဲ
> Web page အဖြစ် ရှိတဲ့ English course တစ်ခုကို **မြန်မာလို ဘာသာပြန် + သင်ကြားချက် (callout) ထည့်ပြီး** Obsidian ထဲမှာ သုံးလို့ရတဲ့ markdown ဖိုင်တွေ အဖြစ် ထုတ်ပေးတဲ့ workflow ပါ။
> Next.js Learn ကို ဘာသာပြန်ရင်း တည်ဆောက်ခဲ့တဲ့ နည်းစနစ်ကို နောက် course တွေမှာ ပြန်သုံးဖို့ မှတ်တမ်းတင်ထားတာပါ။
>
> **အရင်ဖတ်ရမယ့်အပိုင်း**: [[#၀။ Quick start]] → [[#၅။ Workflow (course တစ်ခု၊ chapter တစ်ခု)]]
> **ပြဿနာတက်ရင်**: [[#၉။ ကြုံခဲ့ရတဲ့ ပြဿနာနဲ့ သင်ခန်းစာ]]

---

## ၀။ Quick start (course အသစ်တစ်ခုအတွက်)

1. **Workspace အသစ်ဖွင့်ပါ**: `chapters/ work/ translated/ obsidian/ "Workspace Source Files"/` folder များ၊ `pipeline.mjs`၊ `_glossary.core.md`၊ `_glossary.project.md` ကို ဖန်တီးပါ (အောက်ပါ [[#၂။ Architecture]] ကြည့်ပါ)။
2. **Chapter တစ်ခုချင်းကို markdown အဖြစ် ကူးပါ** (`chapters/NN Title.md`)။ Code block၊ ပုံ၊ quiz၊ အဖြေ (toggle) အားလုံး ပါရပါမယ်။ စည်းကမ်းတွေကို [[#၃။ Source ကူးယူခြင်း]] မှာ ကြည့်ပါ။
3. **`scan-terms`** နဲ့ ဝေါဟာရ candidate တွေ ကြိုထုတ်ပါ။ ဆုံးဖြတ်ပြီး **project glossary v1.0** ကို freeze လုပ်ပါ။
4. **Pilot chapter တစ်ခု** (တိုတိုရှင်းရှင်း၊ code နဲ့ quiz ပါတာ) ကို အစအဆုံး လုပ်ကြည့်ပါ။ ပြဿနာတွေ့ရင် system instruction/glossary ကို ပြင်ပါ။
5. **Chapter တစ်ခုချင်း loop** ကို လုပ်ပါ: `preprocess` → AI Studio (TRANSLATE) → `validate-translate` → `restore` → AI Studio (TEACH) → `validate-teach` → `inject-teach` → `check-code`။
6. Chapter အားလုံးပြီးရင် **NEW-TERMS** ကို ပေါင်းစည်း၊ `glossary-fix` လုပ်ပါ၊ ဝေါဟာရအသစ် ထပ်ဆင့်ဆုံးဖြတ်ပါ။
7. Git commit/tag လုပ်ပါ၊ repo ကို **private** ထားပါ။

---

## ၁။ မူများ (Principles) — ဘာကြောင့် ဒီလို ဒီဇိုင်းလုပ်ခဲ့လဲ

| # | မူ | အကြောင်းရင်း |
|---|---|---|
| 1 | **မူရင်းက အမှန်တရား။ AI က code/URL/ပုံကို မထိရ** | Code ကို AI က ပြန်ရေးရင် တိတ်တဆိတ် ပြောင်းသွားနိုင်တယ်။ ဒါကြောင့် code block တွေကို `@@CODE_n@@` placeholder နဲ့ အစားထိုးပြီး script က ပြန်ထည့်တယ်။ |
| 2 | **မျက်စိနဲ့ စစ်တာထက် script နဲ့ စစ်** | Chapter ၁၆ ခု၊ code block ရာနဲ့ချီတာကို လူက မစစ်နိုင်ဘူး။ `check-code` က byte-for-byte တိုက်စစ်တယ်။ |
| 3 | **TRANSLATE နဲ့ TEACH ကို ခွဲ** | ဘာသာပြန်က တိကျမှု (fidelity) လိုတယ်၊ သင်ကြားချက်က ရှင်းလင်းမှု လိုတယ်။ ရောလုပ်ရင် ဘာသာပြန်ထဲ ရှင်းလင်းချက်တွေ ဝင်လာတတ်တယ်။ |
| 4 | **ယူနစ်သေးသေး** | Chapter တစ်ခု = chat တစ်ခု။ ရှည်ရင် H2 အလိုက် part ခွဲ (`--max-chars 10000`)။ မြန်မာစာက token ပိုများလို့ output ရှည်ပြီး ဖြတ်ကျတတ်တယ်။ |
| 5 | **Glossary က ပူးတွဲစာချုပ်** | ၁၆ chapter လုံးမှာ ဝေါဟာရ တစ်သမတ်တည်း ဖြစ်ဖို့။ Layer ခွဲ (core/project)၊ freeze ပြီးရင် append-only။ |
| 6 | **AI ကဖန်တီးတာကို ရှင်းရှင်းတပ်** | Chapter ပြင်ပ အချက်ကို `[ဖိုင်ပြင်ပ]`၊ Quiz အဖြေကို "AI ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်" လို့ တပ်တယ်။ |
| 7 | **လူက အရေးကြီးတဲ့ ၃ နေရာမှာ ပါ** | Glossary ဆုံးဖြတ်ချက်၊ Pilot/chapter spot-check၊ Quiz အဖြေ စစ်ခြင်း။ |
| 8 | **Translation chat မှာ tools အကုန်ပိတ်** | Search/URL context ဖွင့်ရင် မူရင်းမဟုတ်တာတွေ ရောနိုင်တယ်။ Chapter ဖိုင်က ၅-၁၀k token လောက်ပဲမို့ 1M context ကို အသုံးမချဘူး၊ ကန့်သတ်ချက်က **output အရှည်**။ |
| 9 | **Try-first သင်ကြားမှုကို ထိန်း** | Course ရဲ့ fold ထားတဲ့ အဖြေတွေကို `**[SOLUTION-START]**…` marker နဲ့ ကူးပြီး Obsidian မှာ fold callout အဖြစ် ပြန်ပြောင်းတယ် (`--fold-solutions`)။ |

---

## ၂။ Architecture

### Pipeline

```mermaid
flowchart TD
  A["Web page course"] --> B["chapters/NN Title.md (ကူးထားတဲ့ မူရင်း)"]
  B --> C["preprocess: code/ပုံ → placeholder, H2 အလိုက် part ခွဲ"]
  C --> D["work/chNN/prompt-part-N.txt + meta.json"]
  D --> E["AI Studio: MODE TRANSLATE"]
  E --> F["work/chNN/out-part-N.md"]
  F --> G{"validate-translate"}
  G -- "ပြင်ရန်" --> E
  G -- "PASS" --> H["restore: placeholder ပြန်ထည့် + code parity စစ်"]
  H --> I["translated/NN-Title.md + new-terms.md"]
  I --> J["AI Studio: MODE TEACH"]
  J --> K["work/chNN/teach.md"]
  K --> L{"validate-teach"}
  L -- "PASS" --> M["inject-teach"]
  M --> N["obsidian/NN-Title.md (နောက်ဆုံးဖိုင်)"]
  N --> O["check-code: မူရင်းနဲ့ code တူမတူ"]
```

### Folder layout

```
<Course Workspace>/
├── pipeline.mjs                 ← CLI (preprocess/validate/restore/inject/check/glossary/scan)
├── _glossary.core.md            ← ပြန်သုံးမယ့် ယေဘုယျ ဝေါဟာရ (course တိုင်းမှာ)
├── _glossary.project.md         ← ဒီ course သီးသန့် ဝေါဟာရ
├── Workspace Source Files/
│   ├── System Instrutions.md    ← AI Studio System Instructions (canonical)
│   └── TRANSLATE & TEACH.md     ← Chat start prompts
├── chapters/                    ← မူရင်း English markdown (read-only သဘော)
├── work/chNN/                   ← prompt-part-N.txt, out-part-N.md, meta.json, teach.md, logs
├── translated/                  ← ဘာသာပြန်ပြီး (callout မပါသေး) + *.new-terms.md
└── obsidian/                    ← နောက်ဆုံးဖိုင် (ဘာသာပြန် + teaching callouts)
```

> [!tip] Single source of truth
> System instruction နဲ့ start prompt စာသားကို ဒီ guide ထဲ မကူးထားပါဘူး။ **`Workspace Source Files/` ထဲက ဖိုင်ကိုပဲ canonical လို့ သတ်မှတ်ပါ**။ ဒီ guide မှာ စည်းကမ်းတွေ၊ ရည်ရွယ်ချက်ကိုပဲ ရေးထားတာမို့ ဖိုင်နှစ်နေရာ မညီတာ မဖြစ်ပါဘူး။

### လူ၊ AI Studio၊ script တာဝန်ခွဲဝေမှု

| တာဝန် | ဘယ်သူလုပ်လဲ |
|---|---|
| Source ကူးယူခြင်း၊ solution fold ဖွင့်ကူးခြင်း | **လူ** |
| ဝေါဟာရ ဆုံးဖြတ်ချက်၊ glossary freeze | **လူ** (AI/`scan-terms` က candidate ပေး) |
| ဘာသာပြန်၊ teaching callout ရေးခြင်း | **AI Studio** |
| Placeholder အစားထိုး/ပြန်ထည့်၊ part ခွဲ၊ စစ်ဆေးမှု၊ ပေါင်းစည်းမှု | **pipeline.mjs** |
| Spot-check၊ quiz အဖြေ စစ်၊ Obsidian မှာ မျက်စိနဲ့ကြည့် | **လူ** |

---

## ၃။ Source ကူးယူခြင်း (Web page → markdown)

ဖိုင်နာမည်: `NN Title.md` (NN = ၂ လုံး chapter နံပါတ်၊ ဥပမာ `07 Fetching Data.md`)။

**ဖိုင်ရဲ့ ပထမစာကြောင်း** က `[Chapter N](chapter-url)` ပုံစံ ဖြစ်ရပါမယ်။ `preprocess` က ဒီစာကြောင်းကနေ chapter နံပါတ်နဲ့ source URL ကို auto-detect လုပ်ပါတယ်။

ကူးတဲ့အခါ ပါရမယ့်အရာများ:

- [ ] Heading အားလုံး (H1 = chapter title)
- [ ] Code block အားလုံး + file path စာကြောင်း (`/app/lib/data.ts`)
- [ ] ပုံ (`![alt](url)`) — alt စာသား မဖျက်ပါနဲ့
- [ ] Quiz မေးခွန်း + ရွေးချယ်စရာ (အဖြေတော့ web page မှာတောင် ဖုံးထားတတ်တယ်)
- [ ] **Fold/toggle ထားတဲ့ အဖြေ code** — ကူးမယ့်စာမျက်နှာမှာ **အရင် expand လုပ်ပါ**။ ပြီးရင် ဒီ marker တွေနဲ့ ထုပ်ပါ:

```markdown
**`[SOLUTION-START]`**
(solution code block)
**`[SOLUTION-END]`**
```

  ကူးလို့ မရတဲ့ fold ဆိုရင် `[FOLD-MISSING: ဘာလဲ]` လို့ မှတ်ထားပါ။ AI က ခန့်မှန်းမရေးအောင်ပါ။

- [ ] Heading နောက်က အလွတ် anchor link `[](...)` ပါရင် ပြဿနာမရှိပါ (pipeline က ဖယ်ပေးတယ်)

> [!warning] ကူးပြီးရင်
> `chapters/` ထဲက မူရင်းဖိုင်ကို **နောက်ပိုင်း မပြင်ပါနဲ့**။ `check-code` က ဒီဖိုင်ကို အခြေခံ တိုက်စစ်တာမို့ မူရင်းပြောင်းရင် ရလဒ်တွေ လွဲပါလိမ့်မယ်။

---

## ၄။ Protocols (စာချုပ်များ — AI၊ script နဲ့ လူ သုံးပါ)

### ၄.၁ Placeholder

| Token | ဘာအတွက်လဲ | AI လုပ်ရမယ့်အရာ |
|---|---|---|
| `@@CODE_n@@` | Code block တစ်ခု အစားထိုးထားတာ | တစ်လုံးမပြောင်းဘဲ တူညီတဲ့ နေရာမှာ ပြန်ထုတ် |
| `@@IMG_n\|alt=<English alt>@@` | ပုံတစ်ပုံ | `alt=` နောက်က စာသားကိုပဲ ဘာသာပြန်၊ ကျန်တာ မပြောင်း |

> `[[...]]` ကို မသုံးရခြင်းအကြောင်း: Obsidian wikilink နဲ့ ရောနေမှာမို့ `@@...@@` သုံးတယ်။

### ၄.၂ ကူးထားတဲ့အတိုင်း ထားရမယ့် marker များ

- `**[SOLUTION-START]**` / `**[SOLUTION-END]**` — အဖြေ code ဝန်းကျင်
- `[FOLD-MISSING: ...]`

### ၄.၃ Heading ပုံစံ

`## မြန်မာခေါင်းစဉ် (English Heading)` — English ကို မူရင်းအတိုင်း ကွင်းထဲ ထည့်ပါ။ Validator က heading အရေအတွက်/အစီအစဉ်ကို စစ်ပြီး TEACH mode က ဒီ English heading နဲ့ နေရာကိုက်ပါတယ်။

### ၄.၄ Output ပုံစံ

- ရလဒ်တစ်ခုလုံးကို **backtick ၄ ခု** fence (````markdown ... ````) တစ်ခုထဲမှာ ထုတ် (အထဲမှာ ``` fence ပါနိုင်လို့)။ Fence အပြင်မှာ စာမရေးရ။
- ရှည်လို့ မပြီးရင် `<!-- TRUNCATED-AFTER: <English heading> -->` ထည့်ပြီး ရပ်၊ user က `CONTINUE` ပို့။ (Validator က TRUNCATED marker ကို error အဖြစ် ဖမ်းပါတယ်။)
- Part 1 ဆိုရင် frontmatter + `[အခန်း N](url)` + H1 ပါ။ Part 2+ မှာ မထည့်။

### ၄.၅ NEW-TERMS

Glossary မှာ မပါတဲ့ ဝေါဟာရကို AI က ရလဒ်အဆုံးမှာ comment တစ်ခုနဲ့ အကြံပြု:

```
<!-- NEW-TERMS
- English | KEEP/MY/MY+EN/VERB | အကြံပြု မြန်မာ | မှတ်ချက်
-->
```

`restore --extract-terms` က ဒါကို `*.new-terms.md` အဖြစ် ထုတ်ပေးတယ်။

### ၄.၆ TEACH callout

- ဘာသာပြန်စာကို ပြန်မရေးဘဲ callout တွေသာ ထုတ်၊ တစ်ခုချင်းရဲ့ ရှေ့မှာ `<!-- AFTER: <English heading> -->` (heading ထပ်ရင် ` #n`)
- Callout မှာ: **အဓိကအချက် / ဘာကြောင့်လိုသလဲ / ဘယ်လို အလုပ်လုပ်သလဲ / နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက် / သတိပြုရန် / 🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ / စစ်ဆေးမေးခွန်း** (စာသားက မထောက်ခံတဲ့ field ကို ကျော်)
- Practice section = hint ပဲ၊ အဖြေ code မပေး
- Quiz တစ်ခုချင်းအတွက် သီးသန့် callout: `> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)`
- Chapter ပြင်ပ အချက်ကို `[ဖိုင်ပြင်ပ]` နဲ့ တပ်၊ code/version အသစ် မဖန်တီးရ
- Mermaid က optional (flowchart/sequenceDiagram၊ node ≤ 8၊ label ကို double quote)

---

## ၅။ Workflow (course တစ်ခု၊ chapter တစ်ခု)

### ၅.၁ Course တစ်ခုအတွက် တစ်ကြိမ်လုပ်

1. Workspace/Folder ဖန်တီး၊ `pipeline.mjs` ကူး၊ `Workspace Source Files/` ထဲ system instruction နဲ့ start prompts ကူး
2. Chapter အားလုံးကို `chapters/` ထဲ ကူး
3. Glossary pre-scan:

```powershell
node pipeline.mjs scan-terms chapters/*.md --glossary _glossary.core.md --out work/candidates.md
```

4. `work/candidates.md` ကို ကြည့်ပြီး decision ပေး (KEEP/MY/MY+EN/VERB)၊ `_glossary.project.md` ကို ရေး၊ **v1.0 freeze** (git tag `glossary-v1.0`)
5. Pilot chapter တစ်ခု

### ၅.၂ Chapter တစ်ခုချင်းစီ (loop)

```powershell
# 1) Preprocess
node pipeline.mjs preprocess "chapters/07 Fetching Data.md" --out work/ch07

# 2) AI Studio: chat အသစ်၊ tools ပိတ်၊ System Instructions ထည့်၊ _glossary ဖိုင်(များ) attach
#    work/ch07/prompt-part-1.txt ကို paste → ထွက်လာတဲ့ markdown ကို work/ch07/out-part-1.md အဖြစ် သိမ်း
#    (part များစွာရှိရင် chat တစ်ခုထဲမှာ part 2, 3 ကို အစဉ်လိုက်)

# 3) စစ်ဆေး
node pipeline.mjs validate-translate work/ch07/out-part-1.md --meta work/ch07/meta.json --glossary _glossary.core.md --glossary _glossary.project.md
#    ERROR ပါရင် ပြင်ခိုင်းပြီး ပြန်စစ်၊ WARN ကို ဖတ်ပြီး ဆုံးဖြတ်

# 4) Restore (part များရှိရင် out-part-*.md ကို အစဉ်လိုက်ပေး)
node pipeline.mjs restore work/ch07/out-part-1.md --meta work/ch07/meta.json `
  --out translated/07-Fetching-Data.md `
  --extract-terms translated/07-Fetching-Data.new-terms.md `
  --glossary _glossary.core.md --glossary _glossary.project.md --fold-solutions
#    "Code blocks verified byte-for-byte: X/X" မြင်ရမယ်

# 5) AI Studio (chat တူတူ): MODE: TEACH → work/ch07/teach.md သိမ်း
node pipeline.mjs validate-teach work/ch07/teach.md --translated translated/07-Fetching-Data.md

# 6) ပေါင်းစည်း + နောက်ဆုံးစစ်
node pipeline.mjs inject-teach translated/07-Fetching-Data.md --teach work/ch07/teach.md --out obsidian/07-Fetching-Data.md
node pipeline.mjs check-code "chapters/07 Fetching Data.md" obsidian/07-Fetching-Data.md --ignore-mermaid
```

### ၅.၃ Chapter တစ်ခုပြီးတိုင်း လူက လုပ်ရမယ့်အရာ (≈၁၀ မိနစ်)

- [ ] မူရင်းနဲ့ အဓိက paragraph ၃ ခု နှိုင်းယှဉ်ဖတ် (အဓိပ္ပာယ် မှန်/အတိုချုံးမထား)
- [ ] Quiz အဖြေတွေကို **live course က အဖြေနဲ့ တိုက်စစ်**
- [ ] `*.new-terms.md` ကို ကြည့်၊ ဝေါဟာရအသစ် ဆုံးဖြတ်
- [ ] Obsidian မှာ ဖွင့်ကြည့်: solution fold ဖြစ်ပါသလား၊ mermaid ပေါ်ပါသလား၊ ပုံပေါ်ပါသလား
- [ ] Commit (`chNN: translated + teach`)

### ၅.၄ Course အဆုံးမှာ

```powershell
node pipeline.mjs glossary-fix _glossary.project.md --status proposed          # dry-run
node pipeline.mjs glossary-fix _glossary.project.md --status approved --write  # .bak ဖန်တီးပေးတယ်
```

- Bullet NEW-TERMS တွေကို table row အဖြစ် ပြောင်း၊ decision တွေ ညှိ
- ပြန်သုံးသင့်တဲ့ ယေဘုယျ term တွေကို `_glossary.core.md` ကို ရွှေ့ (ကိုးကား/အကြောင်းပြချက် ပါမှ)
- Git tag (`glossary-v1.1` …)

---

## ၆။ Glossary စနစ်

### Decision အမျိုးအစား (ဒီ ၄ ခုပဲ သုံးပါ)

| Decision | အဓိပ္ပာယ် | ဥပမာ |
|---|---|---|
| `KEEP` | English အတိုင်း | Server Component, Suspense, Route Handler |
| `MY` | မြန်မာသာ | ဖိုင်၊ ကုဒ်၊ ပရောဂျက် |
| `MY+EN` | မြန်မာ + (English) ပထမဆုံးတွေ့ချိန် | request waterfall → …(request waterfall) |
| `VERB` | English root + မြန်မာ အကူကြိယာ | Install လုပ်၊ Run ပေး၊ Import လုပ် |

> `KEEP English`, `မြန်မာ` စသည့် ရေးပုံကွဲတွေကို pipeline က normalize လုပ်ပေးပေမဲ့ **ရေးတဲ့အခါ အပေါ်က ၄ ခုပဲ သုံးပါ**။ `EN` လို မသိတဲ့ တန်ဖိုးတွေ့ရင် validator က WARN ပေးတယ်။

### Layer ခွဲခြင်း

- **`_glossary.core.md`**: course တိုင်းမှာ ပြန်သုံးမယ့် ယေဘုယျ web dev ဝေါဟာရ + ကြိယာပုံစံ။ **အထောက်အထား (ကိုးကား URL/စာအုပ်) ပါမှ ထည့်**၊ "တွေ့တိုင်း ထည့်" မလုပ်ပါနဲ့။
- **`_glossary.project.md`**: ဒီ course သီးသန့် ဝေါဟာရ + Fixed phrases ("In this chapter..." စသည်)။
- `--glossary` ကို နှစ်ခုလုံး ပေးလို့ရတယ် (နောက်ဖိုင်က ရှေ့ဖိုင်ကို override)။

### Lifecycle

```
scan-terms → လူက ဆုံးဖြတ် → v1.0 freeze (git tag)
   → chapter တစ်ခုချင်း NEW-TERMS စုမယ် → glossary-fix → append-only ထပ်ထည့်
   → ပြီးသား decision ပြောင်းချင်ရင် version တိုး + ပြီးသားဖိုင်တွေမှာ search/replace
```

`restore --glossary` က chapter ဖိုင် frontmatter မှာ `glossary: "_glossary.core@1.0+_glossary.project@1.0"` လို stamp လုပ်တာမို့ ဘယ် chapter က ဘယ် version နဲ့ ထွက်တာလဲ နောက်မှ ခြေရာခံလို့ရပါတယ်။

### စာရေးပုံစံ (register) အကျဉ်း

- ပြောစကားနဲ့ နီးတဲ့ ယဉ်ကျေးပုံစံ (**-ပါတယ်၊ -တယ်၊ -ပါ**)။ စာပေသုံး -သည်/-၏ မသုံး
- Technical နာမ်စား English အတိုင်း၊ ကြိယာကို **English root + မြန်မာ အကူကြိယာ** (Install လုပ်၊ Run ပေး)
- "you" ကို ချန်၊ "your X" → "ကိုယ့် X"၊ "let's/we" → "…ကြည့်ကြရအောင်/…ကြပါမယ်"
- မြန်မာ Unicode သာ (Zawgyi မသုံး)၊ ဂဏန်းက 0-9
- Style နမူနာ ဝါကျ ၃-၅ ခုကို System Instruction ထဲ ထည့်ထားပါ

---

## ၆.၁ AI Studio setup (translation chat)

- Tools **အကုန်ပိတ်** (Search, URL context, Code execution, Function calling)
- Chapter တစ်ခု = chat တစ်ခု၊ part များကို chat တူတူမှာ အစဉ်လိုက်
- Glossary ဖိုင်(များ) ကို chat အစမှာ attach
- Chapter အလယ်မှာ model/thinking ပြောင်းမလုပ်ပါနဲ့
- Max output tokens ကို စစ်ပါ၊ ဖြတ်ကျရင် `CONTINUE`
- Thinking အဆင့်ကို pilot မှာ နှိုင်းယှဉ်စမ်းပါ (ဘာသာပြန်အတွက် အမြင့်ဆုံး မလိုနိုင်)
- ရလဒ်ကို code block ရဲ့ **copy ခလုတ်** နဲ့ ကူးပါ (rendered စာကို မကူးပါနဲ့)
- Book/copyrighted ဖိုင်ကို upload မလုပ်ခင် AI Studio ရဲ့ data-use စည်းကမ်းကို စစ်ပါ

---

## ၇။ Quality gates — script ဘာတွေ ဖမ်းပေးလဲ၊ ဘာကို မဖမ်းလဲ

| Command | ဖမ်းပေးတာ |
|---|---|
| `validate-translate` | Placeholder ပြည့်စုံ/မပြောင်း၊ heading ပုံစံ/အရေအတွက်၊ URL၊ inline code၊ **quiz အဖြေ ပေါက်ကြားမှု**၊ မြန်မာ Unicode/ဂဏန်း/register၊ glossary KEEP၊ TRUNCATED marker |
| `restore` | Placeholder ပြန်ထည့်၊ **code block byte-for-byte တူမတူ**၊ ပုံ ပြန်ထည့်၊ NEW-TERMS ထုတ်ယူ၊ glossary version stamp |
| `validate-teach` | `AFTER:` target ရှိမရှိ၊ callout syntax၊ mermaid စည်းကမ်း၊ မြန်မာစာ စည်းကမ်း |
| `inject-teach` | Callout များကို အပိုင်းအလိုက် ထည့်သွင်း |
| `check-code` | မူရင်းနဲ့ နောက်ဆုံးဖိုင် code block တူမတူ (fold လုပ်ထားတာကိုပါ) |
| `glossary-fix` | Bullet → table၊ decision normalize၊ ထပ်နေ/ဆန့်ကျင်နေတာ ဖော်ပြ |
| `scan-terms` | ဝေါဟာရ candidate စာရင်း |

**Script က မဖမ်းနိုင်တာ** (လူ စစ်ရမယ်): အဓိပ္ပာယ်လွဲမှား၊ စာကြောင်း/စာပိုဒ်ကျန်ခဲ့မှု (heading ပဲ စစ်တာ)၊ လေသံ၊ quiz အဖြေ မှန်/မမှန်၊ MY+EN ဝေါဟာရ chapter ကြား တသမတ်တည်းရှိမှု။

---

## ၈။ အခြား course တစ်ခုကို ပြောင်းသုံးတဲ့အခါ ညှိရမယ့်အချက်များ

Pipeline က အများစု generic ပါ။ Next.js Learn နဲ့ ဆက်စပ်နေတာတွေက:

| အချက် | ဘယ်မှာလဲ | လုပ်ရမယ့်အရာ |
|---|---|---|
| Chapter header ပုံစံ | ဖိုင်ပထမစာကြောင်း `[Chapter N](url)` | မတူရင် ပထမစာကြောင်းကို ဒီပုံစံနဲ့ ပြင်ကူး၊ ဒါမှမဟုတ် `preprocess --chapter NN --title "..." --source "url"` |
| Source URL default | `pipeline.mjs` ထဲက fallback URL | `--source` သုံး (default က Next.js URL) |
| Quiz ရှာဖွေပုံ | Heading ထဲမှာ "quiz" စာလုံးပါခြင်း | အခြားနာမည်ဆိုရင် validator regex ပြင် (သို့) heading ကို ညှိ |
| Solution fold | `**[SOLUTION-START]**` marker | Source ကူးချိန်မှာပဲ ထည့် |
| Fixed phrases | `_glossary.project.md` | Course ရဲ့ UI စာတန်းတွေ ("In this chapter…" အစရှိသည်) ကို ပြန်စုပြီး ဘာသာပြန်သတ်မှတ် |
| Teaching ရှုထောင့် | System Instruction | Course အကြောင်းအရာ/ဘာသာရပ် (ဥပမာ Python၊ DevOps) အလိုက် နှိုင်းယှဉ်ချက်၊ practice စည်းကမ်း ညှိ |

**Web page မဟုတ်တဲ့ source** (PDF/video) ကို ဒီ blueprint က မလွှမ်းပါဘူး။ လိုအပ်ရင် source ကူးယူတဲ့ အဆင့် (adapter) ကို သီးခြားထပ်ရေးပါ၊ ကျန်အဆင့်တွေ ဒီအတိုင်း သုံးလို့ရပါတယ်။ PDF ဆိုရင် မြန်မာစာအုပ်တွေက Zawgyi/scan ဖြစ်တတ်တာကို သတိထားပါ။

---

## ၉။ ကြုံခဲ့ရတဲ့ ပြဿနာနဲ့ သင်ခန်းစာ

| ပြဿနာ | လက္ခဏာ | ဖြေရှင်းချက် | နောင်ကာကွယ်ရေး |
|---|---|---|---|
| **`--fold-solutions` verification မအောင်** | `Code block #3 differs from original` | Verify လုပ်တုန်း fold လုပ်ထားတဲ့ `> ` prefix ကို `unquoteFolded()` နဲ့ ပြန်ဖယ်ပြီး တိုက်စစ် (restore နဲ့ check-code နှစ်ခုလုံး) | Fold ပြီး `check-code` ကို စမ်းစစ် |
| **Glossary KEEP စစ်ဆေးမှု အလုပ်မလုပ်** | `KEEP English` လို့ ရေးထားတဲ့ row ၇၇/၉၇ ကို validator က `=== "KEEP"` သာ စစ်လို့ ကျော်သွား | `normalizeDecision()` နဲ့ `KEEP*` → `KEEP` | Decision ၄ မျိုးပဲ သုံး၊ `glossary-fix` run |
| **Bullet ပုံစံ NEW-TERMS** မစစ်ခံရ | Glossary ထဲ `- English \| KEEP \| …` bullet တွေကို parser က မဖတ် | Parser က bullet row ကို လက်ခံ၊ `glossary-fix` က table ပြောင်း | NEW-TERMS ရတိုင်း `glossary-fix` |
| **Decision အမှား** | `Button \| EN` | Validator က unknown decision ကို WARN | WARN ကို မကျော်ပါနဲ့ |
| **Alternate variants WARN အမှား** | `lazy load / lazy loading` မှာ false WARN | Substring ဖြစ်တဲ့ variant တွေကို alternate အဖြစ် ယူ | — |
| **Chapter 00 meta ရှာမတွေ့** | Chapter header ပုံစံ မတူ | `detectTopChapterMeta` ပြင် | `--chapter/--title/--source` flags |
| **Output ဖြတ်ကျ** | ရှည်တဲ့ chapter (10, 11) | H2 အလိုက် part ခွဲ + `CONTINUE` | `--max-chars 10000` |
| **Quiz option ပုံစံ ကွာ** | English inline code အောက်မှာ မြန်မာစာကြောင်း ထပ်ထည့်တာ/မထည့်တာ | စည်းကမ်းကို System Instruction ထဲ ရေး | Pilot မှာ ဆုံးဖြတ် |
| **Glossary အပို row များ** | စာအုပ်ကထုတ်တဲ့ course နဲ့မဆိုင်တာ ၂၅ row ခန့် `approved` ဖြစ်နေ | Pruning + spot-check | `scan-terms` နဲ့ course-specific ကိုပဲ စတင် |
| **ပုံတွေ hot-link** | `nextjs.org/_next/image?...dark/...` URL (dark variant) | မဖြေရှင်းရသေး | `attachments/` ထဲ download လုပ်ပြီး relative link သုံးရန် (အောက်က Future) |
| **Repo public/private** | Review အတွက် public လုပ်ရ | Review ပြီးရင် private ပြန် | ကိုယ်ရေးကိုယ်တာ note/course စာသား ပါလို့ private ထား |

---

## ၁၀။ Git နှင့် သန့်ရှင်းမှု

- `.gitignore` ထဲ ထည့်ရန်: `work/*/walkthrough*.md` (chat transcript များ ကြီးမားတယ်)၊ `*.bak`
- `work/chNN/out-part-*.md`၊ `meta.json`၊ `teach.md` ကို သိမ်းထားပါ (ပြန်လုပ်လို့ရအောင်)
- Folder နာမည်မှာ em dash/space ကို ရှောင်ပါ (PowerShell quoting ခက်)
- Commit message ပုံစံ: `chNN: translated`, `chNN: teach + inject`, `glossary: v1.1`
- Tag: `glossary-v1.0`, `course-<name>-v1`
- **မူပိုင်ခွင့်**: ဘာသာပြန်ထားတာတွေက သူများ course content ကို အခြေခံတာမို့ ကိုယ်ပိုင် လေ့လာရန်အတွက်သာ ထားပြီး repo ကို private ထားပါ။ ပြန်လည်ဖြန့်ဝေခွင့်ကို မူရင်း license နဲ့ စစ်ပါ။

---

## ၁၁။ Future improvements (ထပ်လုပ်လို့ရတာ)

- [ ] `validate-translate` မှာ **paragraph/list-item အရေအတွက် ညီမျှမှု** စစ်ဆေးချက် (လက်ရှိ heading ပဲ စစ်တာ)
- [ ] ပုံတွေကို `attachments/` ထဲ download (`--download-images`) + light variant ဦးစားပေး
- [ ] Code fence မှာ language tag ကို file path ကနေ ခန့်မှန်းထည့် (`.tsx` → `tsx`) — `check-code` ကတော့ info string ကို လျစ်လျူရှုရန်လိုမယ်
- [ ] MY+EN ဝေါဟာရတွေ chapter ကြား တသမတ်တည်းရှိမရှိ စစ်တဲ့ command
- [ ] Course-specific အပိုင်းတွေကို config ဖိုင် (`course.config.json`) ထဲ ခွဲထုတ်ရန်

---

## ၁၂။ AI ကို bootstrap လုပ်ဖို့ Prompt (paste လုပ်ပါ)

```text
ကျွန်တော်/ကျွန်မက web-page course တစ်ခုကို မြန်မာလို ဘာသာပြန်ပြီး teaching callout ထည့်ပြီး
Obsidian markdown အဖြစ် ထုတ်တဲ့ workflow ရှိတယ်။ အောက်ပါ မူတွေကို လိုက်နာပါ။

- မူရင်း English markdown က အမှန်တရား။ Code block/URL/ပုံကို မထိရ။
  Code block ကို @@CODE_n@@၊ ပုံကို @@IMG_n|alt=...@@ placeholder နဲ့ အစားထိုးလာမယ်။ ပြန်ထုတ်တဲ့အခါ မပြောင်းပါနဲ့။
- MODE: TRANSLATE = တိတိကျကျ ဘာသာပြန်သာ (အကျဉ်းမချုပ်၊ ထပ်မထည့်၊ အဖြေမထည့်)။
  MODE: TEACH = ဘာသာပြန်ပြီးသားပေါ် callout သာ ထုတ် (<!-- AFTER: <English heading> --> နဲ့ နေရာသတ်မှတ်)။
- Heading ပုံစံ: ## မြန်မာ (English Heading)
- Glossary (_glossary.*.md) ကို တင်းကျပ်စွာ လိုက်နာ။ Decision: KEEP / MY / MY+EN / VERB။
  မပါတဲ့ ဝေါဟာရကို <!-- NEW-TERMS ... --> နဲ့ အကြံပြု။
- ရလဒ်ကို ````markdown fence တစ်ခုထဲမှာပဲ ထုတ်။ Fence အပြင်မှာ စာမရေးနဲ့။
  မပြီးရင် <!-- TRUNCATED-AFTER: ... --> ထည့်ပြီး CONTINUE ကို စောင့်။
- Chapter ပြင်ပ အချက်ကို [ဖိုင်ပြင်ပ] လို့ တပ်။ Quiz အဖြေကို "AI ရှာထားတာ၊ မူရင်းမဟုတ်" လို့ တပ်။
- မြန်မာ Unicode သာ၊ -ပါတယ်/-တယ် စကားပြောပုံစံ၊ ကြိယာက English root + မြန်မာ အကူကြိယာ။
- မသေချာရင် မသိဘူးလို့ ပြောပါ၊ မခန့်မှန်းပါနဲ့။

ပထမဆုံး: Workspace Source Files/System Instrutions.md ကို ဖတ်ပြီး ဒီမူတွေနဲ့ ကိုက်/မကိုက် ပြောပါ။
```

---

## ၁၃။ Cheat sheet

```powershell
node pipeline.mjs preprocess "chapters/NN Title.md" --out work/chNN [--max-chars 10000]
node pipeline.mjs validate-translate work/chNN/out-part-1.md --meta work/chNN/meta.json --glossary _glossary.core.md --glossary _glossary.project.md
node pipeline.mjs restore work/chNN/out-part-1.md --meta work/chNN/meta.json --out translated/NN-Title.md --extract-terms translated/NN-Title.new-terms.md --glossary _glossary.core.md --glossary _glossary.project.md --fold-solutions
node pipeline.mjs validate-teach work/chNN/teach.md --translated translated/NN-Title.md
node pipeline.mjs inject-teach translated/NN-Title.md --teach work/chNN/teach.md --out obsidian/NN-Title.md
node pipeline.mjs check-code "chapters/NN Title.md" obsidian/NN-Title.md --ignore-mermaid
node pipeline.mjs glossary-fix _glossary.project.md [--status approved] [--write | --out file]
node pipeline.mjs scan-terms chapters/*.md --glossary _glossary.core.md --glossary _glossary.project.md --out work/candidates.md
```

> [!note] Version မှတ်ချက်
> ဒီ guide ကို `pipeline.mjs` ရဲ့ **အောက်ပါ ပြင်ဆင်ချက်များပါတဲ့ ဗားရှင်း** နဲ့ ကိုက်အောင်ရေးထားတာပါ: `unquoteFolded` (fold verification fix)၊ glossary parser overhaul (decision normalize၊ bullet row၊ multi `--glossary`)၊ `restore --glossary` stamp၊ `glossary-fix`၊ `scan-terms`။ ဗားရှင်းဟောင်း သုံးရင် ဒီ command အချို့ မရှိပါဘူး။
