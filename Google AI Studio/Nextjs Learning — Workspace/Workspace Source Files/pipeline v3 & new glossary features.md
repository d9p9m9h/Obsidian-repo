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