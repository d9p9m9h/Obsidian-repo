# Course Translation Workflow Guide (Complete Cheat Sheet)

> **4-Layer Principle**:
>
> - **Scripts (`npm run ...`)**: Scrape, Convert, Prompt Prep, Validate, Finalize, Status
> - **Google AI Studio**: Primary Translation (`config/system-instruction.md` + `reports/<id>.prompt.md`)
> - **Muse Ember 1.1 (VS Code Copilot Chat)**: Review Report, Apply Fixes, Tech Section, Mermaid Polish
> - **Human Gate**: Glossary Decisions, Final Spot-Check, Approve & Publish

---

## 0. One-Time Setup & Verification (တစ်ကြိမ်သာ လုပ်ရန်)

Project root folder (`course-translation/`) ထဲမှာ run ပါ:

```bash
# 1) Dependencies သွင်းပါ
npm install

# 2) Playwright Chromium browser သွင်းပါ (တစ်ကြိမ်သာ)
npm run setup:browser

# 3) TypeScript & Offline Demo စစ်ဆေးပါ
npm run typecheck
npm run convert -- --course _demo
npm run validate -- --course _demo
npm run status -- --course _demo
```

*Expected Demo Result*: `01-good` = `ok (0 error(s), 1 warning(s))`, `02-bad` = `x (9 error(s), 1 warning(s))`

---

## Phase A: Course အသစ် စတင်ခြင်း (တစ် Course လျှင် တစ်ကြိမ်)

### Step A1: Course Folder ပြင်ဆင်ခြင်း

- **Ready-made starter များ**: `courses/webdev-learn-html/` နဲ့ `courses/webdev-learn-html/` ကို အသင့်သုံးနိုင်ပါတယ်။

- **Course အသစ် (ဥပမာ `webdev-learn-css`)**: `courses/_template` (သို့ `courses/webdev-learn-html`) ကို `courses/<slug>` အဖြစ် copy ကူးပြီး `course.yml` ကို ပြင်ပါ။

### Step A2: Chapter Link များ ရှာထုတ်ခြင်း (`--discover`)

`course.yml` ထဲက `discover:` block ကို စစ်ပြီး run ပါ:

```bash
npm run scrape -- --course webdev-learn-html --discover
```

- Terminal မှာ ထွက်လာတဲ့ `chapters:` YAML စာရင်းကို `courses/<slug>/course.yml` ထဲ copy ကူးထည့်ပြီး **အစီအစဉ် (order)** ကို စစ်ပါ။
- *(Optional — Login လိုတဲ့ site ဆိုရင်)*:

  ```bash
  # Browser ဖွင့်ပြီး ကိုယ်တိုင် login ဝင်ကာ session သိမ်းပါ (.auth/ ကို gitignore လုပ်ထားပြီးသား)
  npx playwright codegen --save-storage=.auth/state.json https://example.com/login
  ```

### Step A3: Pilot Test — Chapter 1 တစ်ခုတည်း အရင်စမ်းပါ

တစ် Course လုံး မဆွဲခင် Chapter 1 တစ်ခုတည်းနဲ့ selector မှန်/မမှန် စစ်ပါ:

```bash
npm run scrape -- --course webdev-learn-html --chapter 01-welcome --headed --images
```

- `courses/webdev-learn-html/01-source/01-welcome.md` ကို VS Code မှာ ဖွင့်ကြည့်ပါ။
- မလိုတဲ့ nav/quiz/feedback စာတွေ ပါလာရင် `course.yml` ရဲ့ `selectors.remove` (သို့ `selectors.content`) ကို ပြင်ပြီး browser မလိုဘဲ offline ပြန်ထုတ်စစ်ပါ:

  ```bash
  npm run convert -- --course webdev-learn-html --chapter 01-welcome
  ```

- **Optional Flags for `scrape`**:
  - `--force` — `00-raw/<id>.html` ရှိပြီးသားကို အသစ်ပြန်ဆွဲရန်
  - `--no-convert` — HTML (`00-raw`) ပဲ သိမ်းပြီး Markdown မထုတ်သေးရန်
  - `--storage-state .auth/state.json` — login ဝင်ပြီးသား session သုံးရန်
  - `--delay 2000` — request တစ်ခုနဲ့တစ်ခုကြား စောင့်ချိန် ms ပြောင်းရန် (default: `1500`)

### Step A4: Chapter အားလုံး Scrape လုပ်ခြင်း

Pilot chapter အဆင်ပြေပြီဆိုမှ တစ် Course လုံး ဆွဲပါ:

```bash
npm run scrape -- --course webdev-learn-html --images
```

- *(Optional — နောက်ပိုင်း `course.yml` selector ပြင်မိရင်)*:

  ```bash
  npm run convert -- --course webdev-learn-html --images
  ```

### Step A5: Glossary ပြင်ဆင်ခြင်း (Optional)

- Global terms (`config/glossary.yml`) အပြင် ဒီ course သီးသန့် terms တွေကို `courses/<slug>/glossary.yml` မှာ ဖြည့်ပါ။

- မှတ်စု/ဇယားဟောင်း ရှိရင် Copilot Chat မှာ `/convert-glossary` ခေါ်ပြီး YAML ပြောင်းနိုင်ပါတယ်။

---

## Phase B: Chapter တစ်ခုချင်း ဘာသာပြန် Loop (နေ့စဉ် Workflow)

### Step B1: Prompt ထုတ်ခြင်း (`npm run prompt`)

- **ပုံမှန် Chapter (တစ်ဖိုင်တည်း + Tech Section တစ်ခါတည်း ထည့်)**:

  ```bash
  npm run prompt -- --course webdev-learn-html --chapter 01-welcome
  ```

- **Recommended — Chapter ကြီးရင် (သို့) Code Block များရင် (Two-Pass + Placeholders + Split)**:

  ```bash
  # Pass 1: ဘာသာပြန်သီးသန့် + @@CODE_n@@ placeholder + H2 အလိုက် 10,000 chars ခွဲ
  npm run prompt -- --course webdev-learn-html --chapter 05-web-vitals --mode translate --placeholders --max-chars 10000
  ```

- **Optional Flags for `prompt`**:
  - `--mode full` (default) — ဘာသာပြန် + Tech Section တစ်ခါတည်း
  - `--mode translate` — ဘာသာပြန်သီးသန့် (fidelity အမြင့်ဆုံး)
  - `--mode teach` — `02-translated/<id>.md` ပြီးမှ Tech Section သီးသန့်ထုတ်ရန်
  - `--placeholders` — Code block ကို `@@CODE_n@@`, image ကို `@@IMG_n|alt=...@@` အဖြစ် ဝှက်ပေး (output token သက်သာ + code parity 100%)
  - `--max-chars 10000` — ရှည်တဲ့ chapter ကို H2 အလိုက် `part-1`, `part-2`... ခွဲပေး (0 = မခွဲ)

- *(Copilot Chat helper)*: `/prepare-prompt`

---

### Step B2: Google AI Studio မှာ ဘာသာပြန်ခြင်း

1. AI Studio Chat အသစ်ဖွင့်ပါ။
2. Tools အားလုံး (Google Search, URL Context, Code Execution စသည်) ကို **ပိတ် (OFF)** ထားပါ။
3. **System Instructions** အကွက်ထဲ `config/system-instruction.md` ကို paste ထည့်ပါ။
4. `courses/<slug>/reports/<id>.prompt.md` ထဲက `--- USER PROMPT ---` အောက်ပိုင်းကို chat ထဲ paste ထည့်ပြီး run ပါ။
5. ထွက်လာတဲ့ Markdown ကို copy ကူးပြီး:
   - Single prompt ဆိုရင် → `courses/<slug>/02-translated/<id>.md` အဖြစ် သိမ်းပါ။
   - Multi-part (`part-1`, `part-2`...) ဆိုရင် → `02-translated/<id>.part-1.md`, `02-translated/<id>.part-2.md`... အဖြစ် chat တစ်ခုတည်းမှာ ဆက်တိုက် run ပြီး သိမ်းပါ။

---

### Step B3: Finalize Translated & Validate (Script Layer)

AI Studio output ထဲက မတော်တဆ outer ` ```markdown ` fence ကို ဖြုတ်ပေး၊ part တွေကို ပေါင်းပေး၊ `@@CODE_n@@` placeholder တွေကို ပြန်ထည့်ပေး၊ `source_hash` frontmatter တပ်ပြီး စစ်ဆေးပါ:

```bash
# 1) Clean, Merge Parts, Restore Placeholders, Stamp Frontmatter
npm run finalize -- --course webdev-learn-html --chapter 01-welcome --stage translated

# 2) Structural + Glossary + Tech Section + Zawgyi Validate
npm run validate -- --course webdev-learn-html --chapter 01-welcome
```

- **Optional Flags for `validate`**:
  - `--chapter 01-intro --chapter 02-setup` — Chapter များစွာ တစ်ပြိုင်နက် စစ်ရန် (`--chapter` မပါရင် တစ် course လုံး စစ်မည်)
  - `--stage translated` (default) | `--stage reviewed` — ဘယ် folder (`02-translated` vs `03-reviewed`) ကို စစ်မလဲ ရွေးရန်
  - `--strict` — Warning တွေကိုပါ Error အဖြစ် သတ်မှတ်ပြီး fail ပြရန်

---

### Step B4: Muse Ember 1.1 Review & Polish (VS Code Copilot Chat)

VS Code Copilot Chat (Model: `meta/muse-ember-1.1:free`) မှာ အောက်ပါ slash commands တွေကို အစဉ်အတိုင်း သုံးပါ:

1. **Review Report ထုတ်ခိုင်းခြင်း** *(မူရင်း translated ဖိုင်ကို မထိပါ)*:

   ```text
   /review-chapter course: webdev-learn-html chapter: 01-welcome
   ```

   → `reports/01-welcome.review.md` ထွက်လာမယ် (Glossary `my(en)` စစ်ချက်၊ Tech Section ရှုထောင့်ကွဲ/real-life analogy ပါမပါ စစ်ချက်၊ New Terms candidate တွေ ပါမယ်)။

2. *(Optional — `--mode translate` နဲ့ ဘာသာပြန်သီးသန့် လုပ်ခဲ့ရင်)* **Tech Section ထည့်ခြင်း**:

   ```text
   /add-tech-section course: webdev-learn-html chapter: 01-welcome
   ```

   *(AI Studio နဲ့ ထည့်ချင်ရင် `npm run prompt -- --course <slug> --chapter <id> --mode teach` သုံးနိုင်ပါတယ်)*။

3. **Report အတိုင်း Fix များ Apply လုပ်ခြင်း**:

   ```text
   /apply-fixes course: webdev-learn-html chapter: 01-welcome
   ```

   → `03-reviewed/01-welcome.md` ထွက်လာပြီး `validate --stage reviewed` ကို အလိုအလျောက် စစ်ပေးမယ်။

4. *(Optional — SVG Mermaid placeholder ပါလာရင် / Diagram မသေသပ်ရင်)*:

   ```text
   /polish-mermaid course: webdev-learn-html chapter: 01-welcome
   ```

*(Manual Command — Copilot မသုံးဘဲ terminal ကနေ စစ်ချင်ရင်)*:

```bash
npm run validate -- --course webdev-learn-html --chapter 01-welcome --stage reviewed --strict
```

---

### Step B5: Human Spot-Check, Approve & Obsidian Export (Human Gate)

`03-reviewed/<id>.md` ကို VS Code / Obsidian မှာ မျက်စိနဲ့ အမြန်စစ်ပါ:

- [ ] `#anchor` link တွေ (warning ပြထားရင်) ဘာသာပြန် heading နဲ့ ကိုက်ရဲ့လား
- [ ] Tech Section က မူရင်းစာပိုဒ်ကို ထပ်ပြန်မပြောဘဲ ရှုထောင့်အသစ်နဲ့ ရှင်းထားပြီး လက်တွေ့ဘဝနှိုင်းယှဉ်ချက် မပါဘူးလား
- [ ] `reports/<id>.review.md` ထဲက New Terms တွေကို `config/new-terms.md` (သို့) `glossary.yml` ထဲ ထည့်သင့်တာ ထည့်ပြီးပြီလား
- [ ] Quiz အဖြေတွေ မူရင်းအတိုင်း ထိန်းထားရဲ့လား

အားလုံး စိတ်ကြိုက်ဖြစ်ရင် **Approve** (နဲ့ **Obsidian Export**) လုပ်ပါ:

```bash
# Approve only (0 error ဖြစ်မှ status = approved ပြောင်းပေးမည်)
npm run finalize -- --course webdev-learn-html --chapter 01-welcome --stage approved

# (Optional) Approve + Obsidian Vault ထဲသို့ တိုက်ရိုက် copy ကူးပေးရန် (assets/ ပါ အလိုအလျောက် ပါမည်)
npm run finalize -- --course webdev-learn-html --chapter 01-welcome --stage approved --export "D:/Obsidian/Courses"

# (Copilot Chat ကနေ လုပ်ချင်ရင်)
# /finalize-chapter course: webdev-learn-html chapter: 01-welcome
```

---

## Phase C: Progress Tracking & Source Update Maintenance

```bash
# Course တစ်ခုလုံးရဲ့ chapter status ကြည့်ရန်
npm run status -- --course webdev-learn-html
```

**Status Flow**:
`pending` → `scraped` → `converted` → `translated` → `validated` | `failed` → `reviewed` → `approved`

- **မူရင်း Website စာမျက်နှာ ပြောင်းမပြောင်း စစ်ချင်ရင်**:

  ```bash
  npm run scrape -- --course webdev-learn-html --force --images
  npm run status -- --course webdev-learn-html
  ```

  - ဘာသာပြန်ပြီးသား chapter တစ်ခုရဲ့ မူရင်းစာမျက်နှာ ပြောင်းသွားရင် `manifest.json` မှာ `SOURCE CHANGED` ပေါ်လာပြီး `validate` က `STALE_TRANSLATION` error နဲ့ သတိပေးပါမယ်။

---

## Quick Command Reference (အတိုချုပ် ဇယား)

| Command | အလုပ်လုပ်ပုံ | Key Options |
| --- | --- | --- |
| `npm run scrape -- --course X` | Browser ဖွင့်၊ expand လုပ်၊ `00-raw` + `01-source` ထုတ် | `--discover`, `--chapter ID`, `--headed`, `--force`, `--images`, `--no-convert`, `--storage-state PATH`, `--delay MS` |
| `npm run convert -- --course X` | `00-raw` HTML ကနေ offline Markdown ပြန်ထုတ် | `--chapter ID`, `--images` |
| `npm run prompt -- --course X` | AI Studio prompt (`reports/<id>.prompt.md`) ထုတ် | `--chapter ID`, `--mode full\|translate\|teach`, `--placeholders`, `--max-chars N` |
| `npm run finalize -- --course X` | Clean, merge parts, restore placeholders, stamp frontmatter, export | `--chapter ID`, `--stage translated\|reviewed\|approved`, `--export DIR` |
| `npm run validate -- --course X` | Structure, code, link, image, glossary, Tech Section, Zawgyi စစ် | `--chapter ID`, `--stage translated\|reviewed`, `--strict` |
| `npm run status -- --course X` | Chapter အားလုံးရဲ့ status, error/warning အရေအတွက် ပြ | — |

---

**တိုတိုဖြေရရင် — Workflow script (`npm run prompt`) ကို သုံးမယ်ဆိုရင် `glossary.yml` ကို သီးသန့် upload ပေးစရာ မလိုပါဘူး။**

### ဘယ်အချိန် Upload ပေးဖို့ လို/မလို

1. **`npm run prompt` သုံးတဲ့အခါ (Recommended — မလိုပါ)**
   * `npm run prompt -- --course webdev-learn-html --chapter 04-metadata` ကို run လိုက်ရင် script က `config/glossary.yml` နဲ့ `courses/webdev-learn-html/glossary.yml` နှစ်ခုလုံးကို ဖတ်ပြီး **ဒီ `04-metadata.md` ထဲမှာ တကယ်ပါတဲ့ terms တွေကိုပဲ စစ်ထုတ်ကာ** `reports/04-metadata.prompt.md` ထဲ အလိုအလျောက် ထည့်ပေးပါတယ်။
   * AI Studio ထဲ `config/system-instruction.md` (System Instructions မှာ) နဲ့ `reports/04-metadata.prompt.md` (Chat ထဲမှာ) ကို paste ထည့်ရုံပါပဲ။ Term 150+ လုံး upload ထည့်ပေးတာထက် token ပိုသက်သာပြီး AI အာရုံမများစေပါဘူး။
2. **Script မသုံးဘဲ `.md` ဖိုင် တိုက်ရိုက် upload လုပ်ပြီး ဘာသာပြန်ခိုင်းတဲ့အခါ (လိုပါတယ်)**
   * အခုလို `04-metadata.md` ကို Chat ထဲ တိုက်ရိုက် upload ပေးပြီး ဘာသာပြန်ခိုင်းမယ်ဆိုရင်တော့ `glossary.yml` (နဲ့ `system-instruction.md`) ကိုပါ တွဲပေးမှ `MY` (`my(en)`), `EN`, `VERB` စည်းမျဉ်းတွေကို AI က တိတိကျကျ လိုက်နာနိုင်မှာပါ။

*(သတိပြုစရာ တစ်ခု)* — သင်တင်ပေးထားတဲ့ `courses/webdev-learn-html/glossary.yml` ထဲမှာ global `config/glossary.yml` ထဲက terms 150+ လုံးပါ ထပ်တူ ထည့်ထားတာ တွေ့ရပါတယ်။ Pipeline က `config/glossary.yml` ကို အလိုအလျောက် load လုပ်ပြီးသားမို့ `courses/webdev-learn-html/glossary.yml` ထဲမှာ HTML/web.dev သီးသန့် terms တွေပဲ ထားရင် ပိုသန့်ရှင်းပါတယ် (အခုအတိုင်းထားလည်း duplicate error တော့ မတက်ပါဘူး)။

---

### ဘာသာမပြန်ခင် သင့် `04-metadata.md` ကို စစ်ကြည့်ပေးချက် (အရမ်းအရေးကြီး!)

ပထမဆုံး scrape ဖြစ်တာမို့ `04-metadata.md` ကို ဖတ်ကြည့်တဲ့အခါ **ပုံတွေ (`../assets/*.png`) နဲ့ markdown structure ကောင်းကောင်း ထွက်လာပေမဲ့** ဘာသာမပြန်ခင် ပြင်သင့်တဲ့ အချက် **၃ ခု** တွေ့ရပါတယ်:

1. **Title / H1 နဲ့ အောက်ခြေမှာ Website UI စာတွေ ရောပါနေပါတယ်**:
   * **ထိပ်ဆုံး H1**: `# Metadata Stay organized with collections Save and categorize content based on your preferences.` (Collection bookmark UI စာတွေ ပါလာတာပါ)
   * **On this page TOC**: `#the_required_meta_tags_revisited` စတဲ့ anchor list
   * **Quiz အဖြေတွေ ပွင့်ထွက်နေခြင်း**: `Check your understanding` အောက်မှာ `Try again.` / `Correct!` ဆိုတဲ့ hidden feedback စာတွေ ပါလာပါတယ်
   * **အောက်ဆုံး Nav & Rating**: `Previous arrow_back Document structure`, `Next Semantic HTML arrow_forward`, `Was this helpful?`
   * **ပြင်နည်း (Browser ပြန်ဖွင့်စရာ မလိုပါ)**:
     `courses/webdev-learn-html/00-raw/04-metadata.html` ကို VS Code မှာ ဖွင့်ပြီး `Ctrl+F` နဲ့ `"Stay organized with collections"`, `"On this page"`, `"Was this helpful?"`, `"arrow_back"` တို့ကို ရှာကြည့်ပါ။ အဲဒါတွေကို အုပ်ထားတဲ့ HTML tag/class (ဥပမာ `<devsite-toc>`, `<devsite-bookmark>` စသည်) တွေကို `courses/webdev-learn-html/course.yml` ရဲ့ `selectors.remove` ထဲ ထည့်ပြီး:
     ```bash
     npm run convert -- --course webdev-learn-html --chapter 04-metadata
     ```
     ပြန် run လိုက်ရုံနဲ့ သန့်သွားပါလိမ့်မယ်။

2. **Chapter ရှည်ပြီး Code Block 9 ခု (HTML ရှည်ကြီးအပါအဝင်) ပါနေပါတယ်**:
   * `04-metadata.md` က စာလုံး ~15,600 ရှိတာမို့ AI Studio မှာ တစ်ခါတည်း ပြန်ရင် output ဖြတ်ကျတာမျိုး မဖြစ်အောင်:
     ```bash
     npm run prompt -- --course webdev-learn-html --chapter 04-metadata --mode translate --placeholders --max-chars 10000
     ```
     နဲ့ ထုတ်သုံးတာ အကောင်းဆုံးပါ (`@@CODE_1@@` ... `@@CODE_9@@` နဲ့ part ခွဲပေးပြီး `npm run finalize` က ပြန်ပေါင်းပေးပါလိမ့်မယ်)။

3. **Code Blocks တွေမှာ Language tag (`html`) မပါသေးပါ**:
   * Code block တွေက ` ``` ` အလွတ်ဖြစ်နေပါတယ် (web.dev ရဲ့ HTML code block element ကြောင့်ပါ)။ Validation တော့ မထိခိုက်ပေမဲ့ HTML syntax highlight လိုချင်ရင် `00-raw/04-metadata.html` ထဲက `<pre>` tag ပုံစံကို ကြည့်ပြီး ညှိလို့ရပါတယ်။

**ဘယ်လို ဆက်လုပ်ချင်ပါသလဲ?**
1. `00-raw/04-metadata.html` ထဲက `"Stay organized"`, `"On this page"`, `"Was this helpful?"` နားက HTML code snippet လေးတွေ ကူးပေးရင် `webdev-learn-html/course.yml` အတွက် `selectors.remove` အတိအကျ ထုတ်ပေးပါမယ် (ဒါဆို `web.dev/learn/*` chapter အားလုံး တစ်ခါတည်း သန့်သွားပါမယ်)။
2. ဒါမှမဟုတ် ဒီဖိုင်အတိုင်းပဲ ဘာသာပြန်စမ်းချင်ရင်လည်း အခုတန်း ပြန်ပေးလို့ ရပါတယ်။
