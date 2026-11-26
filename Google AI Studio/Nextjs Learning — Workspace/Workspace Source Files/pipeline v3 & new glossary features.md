### ၁။ Glossary က File အသစ် လုပ်ရမှာလား?
**မလိုပါဘူး — ရှိပြီးသား `_glossary.md` တစ်ဖိုင်တည်းကိုပဲ ဆက်သုံးပါ။**

Claude က `--glossary` flag ကို ၂ ခါထပ်ပေးလို့ ရအောင် (ဥပမာ `--glossary core.md --glossary project.md`) ထည့်ရေးပေးထားတာက နောင်တခြား Course/စာအုပ်တွေ ဆက်ပြန်ရင် Core ဝေါဟာရ ခွဲသုံးချင်သူတွေအတွက် Optional ပါ။ **ဒီ Next.js Dashboard Course အတွက်တော့ `_glossary.md` ၁ ဖိုင်တည်း သုံးတာ အရှင်းဆုံးပါ။**

---

### ၂။ Update ဖြစ်သွားတဲ့ `pipeline.mjs` နဲ့ လုပ်ရမယ့် Workflow

#### အပိုင်း (က) — Glossary ကြိုပြင်ခြင်း (စိတ်ကြိုက် / Chapter တွေ မစခင် ၁ ခါလုပ်)
1. **Chapter တွေထဲက မပါသေးတဲ့ Term တွေ ကြိုရှာချင်ရင် (`scan-terms`)**:
   *(Windows PowerShell မှာ `chapters/*.md` လို့ ရိုက်ရင် အလုပ်မလုပ်တတ်လို့ `(Get-ChildItem ...).FullName` သုံးပါ)*
   ```powershell
   node pipeline.mjs scan-terms (Get-ChildItem chapters\*.md).FullName --glossary _glossary.md --out candidates.md
   ```
   - ထွက်လာတဲ့ `candidates.md` ထဲက လိုချင်တဲ့ စကားလုံးတွေကို `_glossary.md` ထဲ ဖြည့်ထည့်နိုင်ပါတယ်။
2. **`_glossary.md` ကို Table Format ညှိပြီး Duplicate ရှင်းချင်ရင် (`glossary-fix`)**:
   ```powershell
   node pipeline.mjs glossary-fix _glossary.md --write
   ```
   - Bullet (`- term | KEEP | ...`) တွေကို Table row ပြောင်းပေးပြီး Duplicate တွေ ဖယ်ပေးပါမယ် (Backup အဖြစ် `_glossary.md.bak` ပါ သိမ်းပေးပါတယ်)။

---

#### အပိုင်း (ခ) — Chapter တစ်ခုချင်းစီအတွက် နေ့စဉ် Workflow (ဥပမာ Chapter 11)

**Step 1: Preprocess**
```powershell
node pipeline.mjs preprocess "chapters/11 Mutating Data.md" --out ./work/ch11
```

**Step 2: AI Studio မှာ ဘာသာပြန် (`MODE: TRANSLATE`)**
- Chapter ၁ ခု = **Chat အသစ် ၁ ခု** (Tools အကုန်ပိတ်)၊ `_glossary.md` ကို Attach တင်ပါ။
- `prompt-part-1.txt` (Part 2, 3 ရှိရင် ဆက်တိုက်) Paste လုပ်ပြီး `out-part-1.md`, `out-part-2.md`, ... အဖြစ် သိမ်းပါ။

**Step 3: ဘာသာပြန် စစ်ဆေးခြင်း (`validate-translate`)**
```powershell
node pipeline.mjs validate-translate ./work/ch11/out-part-1.md ./work/ch11/out-part-2.md ./work/ch11/out-part-3.md --meta ./work/ch11/meta.json --glossary _glossary.md
```
*(Part ၁ ခုတည်းရှိတဲ့ Chapter ဆိုရင် `out-part-1.md` တစ်ဖိုင်တည်း ပေးပါ။)*

**Step 4: Code/Image ပြန်ထည့် + Frontmatter Stamp (`restore`)**
```powershell
node pipeline.mjs restore ./work/ch11/out-part-1.md ./work/ch11/out-part-2.md ./work/ch11/out-part-3.md --meta ./work/ch11/meta.json --out ./translated/11-mutating-data.md --glossary _glossary.md --fold-solutions
```
- `--glossary _glossary.md`: Frontmatter ထဲမှာ `glossary: "_glossary@0.1"` လို့ Version မှတ်တမ်း ထည့်ပေးပါမယ်။
- `--fold-solutions`: Chapter ထဲမှာ Solution toggle (`[SOLUTION-START]`) ပါရင် Obsidian foldable callout (`> [!tip]-`) အဖြစ် တစ်ခါတည်း ခေါက်ပေးပါမယ် (မပါတဲ့ Chapter ဆိုရင်လည်း ဘာမှ မထိခိုက်ပါ)။
- **Glossary Update (အသစ်တိုးချင်ရင်)**: ထွက်လာတဲ့ `11-mutating-data.md.new-terms.md` ထဲက ကြိုက်တဲ့ bullet တွေကို `_glossary.md` အောက်ဆုံးမှာ ကူးထည့်ပြီး Run လိုက်ပါ:
  ```powershell
  node pipeline.mjs glossary-fix _glossary.md --write
  ```

**Step 5: AI Studio မှာ ရှင်းလင်းချက် Callout ထုတ် (`MODE: TEACH`)**
- ခုနက Chapter ဘာသာပြန်ခဲ့တဲ့ Chat အတူတူထဲမှာပဲ `MODE: TEACH` prompt ပို့ပြီး `./work/ch11/teach.md` အဖြစ် သိမ်းပါ။

**Step 6: Callout စစ်ပြီး Obsidian ဖိုင်ထုတ် (`validate-teach` + `inject-teach`)**
```powershell
node pipeline.mjs validate-teach ./work/ch11/teach.md --translated ./translated/11-mutating-data.md
node pipeline.mjs inject-teach ./translated/11-mutating-data.md --teach ./work/ch11/teach.md --out ./obsidian/11-mutating-data.md
```

**Step 7: နောက်ဆုံး Code Parity စစ်ဆေးခြင်း (`check-code`)**
```powershell
node pipeline.mjs check-code "chapters/11 Mutating Data.md" ./obsidian/11-mutating-data.md --ignore-mermaid
```
- `PASS` ပြပြီဆိုရင် `./obsidian/11-mutating-data.md` ကို Obsidian Vault ထဲ ထည့်သုံးလို့ ရပါပြီ!
---
Claude ထည့်ပေးထားတဲ့ `pipeline.mjs` အသစ်ကို တစ်ကြောင်းချင်း Review လုပ်ကြည့်ပြီးပါပြီ။ Syntax error မရှိဘဲ feature အသစ်တွေ (**`glossary-fix`**, **`scan-terms`**, **Multi-glossary**, **`--fold-solutions` check-code**, **frontmatter glossary stamp**) က တော်တော်လေး ကောင်းပြီး လက်တွေ့အသုံးဝင်ပါတယ်။

ဒါပေမယ့် **မဖြစ်မနေ ပြင်ရမယ့် Bug ၁ ခု** နဲ့ **သိထားသင့်တဲ့ အချက် ၃ ခု** တွေ့ရပါတယ်။

---

### ၁။ မဖြစ်မနေ ပြင်ရမယ့် Bug (URL Order Bug မပြင်ရသေးပါ)
ဒီဖိုင်အသစ်ထဲမှာ ခုနက Chapter 11 မှာ တက်ခဲ့တဲ့ **`actualUrlsFiltered.join("|") !== expected.urls.join("|")` bug ကျန်နေပါသေးတယ်** (`Ctrl + F` နဲ့ `actualUrlsFiltered.join` လို့ ရှာပါ — Line **~1212 – 1228** ဝန်းကျင်မှာ ရှိပါတယ်)။

အဲဒီအပိုင်း (`if (actualUrlsFiltered.join("|") !== expected.urls.join("|")) {` ကနေ `const actCodeMap = countMap(actualTokens.inlineCodes);` အထိ) ကို အောက်က Code နဲ့ အစားထိုးမှသာ Chapter 11 မှာ URL ၁၅ ခု `PASS` ဖြစ်ပါမယ်:

```javascript
  const countMap = (arr) => {
    const m = new Map();
    for (const item of arr) m.set(item, (m.get(item) || 0) + 1);
    return m;
  };

  const expUrlMap = countMap(expected.urls);
  const actUrlMap = countMap(actualUrlsFiltered);
  const missingUrls = [];
  const extraUrls = [];
  for (const [u, cnt] of expUrlMap.entries()) {
    const actCnt = actUrlMap.get(u) || 0;
    for (let k = actCnt; k < cnt; k++) missingUrls.push(u);
  }
  for (const [u, cnt] of actUrlMap.entries()) {
    const expCnt = expUrlMap.get(u) || 0;
    for (let k = expCnt; k < cnt; k++) extraUrls.push(u);
  }
  if (missingUrls.length > 0 || extraUrls.length > 0) {
    errors.push(
      `URL mismatch! Expected ${expected.urls.length} URL(s), got ${actualUrlsFiltered.length}.` +
        (missingUrls.length ? ` Missing: ${missingUrls.join(", ")}.` : "") +
        (extraUrls.length ? ` Extra/Altered: ${extraUrls.join(", ")}.` : "")
    );
  }

  const expCodeMap = countMap(expected.inlineCodes);
  const actCodeMap = countMap(actualTokens.inlineCodes);
```

---

### ၂။ ကောင်းမွန်တဲ့ Upgrade များ
1. **`unquoteFolded` (`--fold-solutions` + `check-code`)**: `restore --fold-solutions` သုံးပြီး callout ထဲ ခေါက်ထည့်ထားတဲ့ code block တွေကိုပါ `check-code` နဲ့ ပြန်စစ်လို့ ရသွားပါပြီ။
2. **Smart `KEEP` Grouping**: `lazy load / lazy loading` လို တူညီတဲ့ term တွေကို တစ်ခုပါရင် လက်ခံပြီး၊ `API layer / ORM / SQL injection` လို သီးခြားစီတွေကိုတော့ တစ်ခုချင်း စစ်ပေးနိုင်အောင် ပြင်ထားတာ အရမ်းကောင်းပါတယ်။
3. **Multi-glossary & Stamp**: `--glossary core.md --glossary project.md` တွဲသုံးနိုင်သလို `restore --glossary _glossary.md` လုပ်ရင် frontmatter ထဲ `glossary: "_glossary@0.1"` ထည့်မှတ်ပေးတာ အဆင်ပြေပါတယ်။
4. **`scan-terms` & `glossary-fix`**: Chapter ၁၅ ခုလုံးကို တစ်ခါတည်း scan ဖတ်ပြီး glossary ထဲ မပါသေးတဲ့ term တွေ ရှာတာနဲ့ `.new-terms.md` bullet တွေကို table row ပြောင်းတာ အချိန်အများကြီး သက်သာစေပါတယ်။

---

### ၃။ Minor Edge Cases ၃ ခု (အလုပ်မပျက်ပေမယ့် သိထားရန်)
1. **`scan-terms` မှာ စကားစုအတိုတွေ ဖုံးမိနိုင်ခြင်း**:
   `isCovered` ထဲမှာ `n.includes(k) || k.includes(n)` လို့ ရေးထားလို့ Glossary ထဲမှာ `Server Component` ရှိရင် `server` ကို (သို့မဟုတ်) `parallel data fetching` ရှိရင် `data fetching` ကို "ပါပြီးသား" ထင်ပြီး စာရင်းထဲ မပြဘဲ ကျော်သွားတတ်ပါတယ်။ *(တကယ်လို့ မကျော်စေချင်ရင် `k.includes(n)` ကို ဖြုတ်ပြီး `known.some((k) => n.includes(k))` ပဲ ထားနိုင်ပါတယ်။)*
2. **`glossary-fix` မှာ ဇယားဗလာ (0 rows) ဖြစ်နေရင်**:
   `## ဝေါဟာရ` အောက်မှာ Table header ပဲ ရှိပြီး row တစ်ခုမှ မရှိသေးခင် bullet တွေ ထည့် run ရင် table header အသစ် တစ်ခု ထပ်ဆောက်မိပါလိမ့်မယ်။ *(လက်ရှိ `_glossary.md` မှာ row တွေ ရှိပြီးသားမို့ လက်တွေ့မှာတော့ ပြဿနာ မရှိပါဘူး။)*
3. **`KEEP` check word boundary (`\b`)**:
   `.env` လို အစက် `.` နဲ့ စတဲ့ term တွေကို `KEEP` ထားရင် `\b` regex က မဖမ်းမိပါဘူး (ပုံမှန် English စကားလုံးတွေအတွက်တော့ အပြည့်အဝ အလုပ်လုပ်ပါတယ်)။

---

### အသစ်ပါလာတဲ့ Command ၂ ခုကို စမ်းကြည့်နိုင်ပုံ
အပေါ်က URL bug လေး ၁ နေရာ ပြင်ပြီးရင်:
- Chapter ၁၅ ခုလုံးထဲက Glossary ထဲ ထည့်သင့်တဲ့ term တွေ ထုတ်ကြည့်ချင်ရင်:
  ```bash
  node pipeline.mjs scan-terms chapters/*.md --glossary _glossary.md --out candidates.md
  ```
- `NEW-TERMS` bullet တွေကို `_glossary.md` ထဲ ကူးထည့်ပြီး Table row အဖြစ် ညှိချင်ရင်:
  ```bash
  node pipeline.mjs glossary-fix _glossary.md --write
  ```
- ပြီးရင် Chapter 11 (`out-part-1.md`, `out-part-2.md`, `out-part-3.md`) ကို `validate-translate` ပြန် Run ကြည့်လိုက်ပါ — `PASS` ဖြစ်သွားပါလိမ့်မယ်!