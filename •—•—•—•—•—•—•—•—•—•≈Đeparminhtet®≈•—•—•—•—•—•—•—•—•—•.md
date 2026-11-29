# Workflow 

**Step 1: Preprocess**
```powershell
node pipeline.mjs preprocess "chapters/16 Next Steps.md" --out ./work/ch
```

**Step 2: AI Studio မှာ ဘာသာပြန် (`MODE: TRANSLATE`)**
- Chapter ၁ ခု = **Chat အသစ် ၁ ခု** (Tools အကုန်ပိတ်)၊ `_glossary.md` ကို Attach တင်ပါ။
- `prompt-part-1.txt` (Part 2, 3 ရှိရင် ဆက်တိုက်) Paste လုပ်ပြီး `out-part-1.md`, `out-part-2.md`, ... အဖြစ် သိမ်းပါ။

**Step 3: ဘာသာပြန် စစ်ဆေးခြင်း (`validate-translate`)**
```powershell
node pipeline.mjs validate-translate ./work/ch/out-part-1.md --meta ./work/ch/meta.json --glossary _glossary.md
```
*(Part ၁ ခုတည်းရှိတဲ့ Chapter ဆိုရင် `out-part-1.md` တစ်ဖိုင်တည်း ပေးပါ။)*

**Step 4: Code/Image ပြန်ထည့် + Frontmatter Stamp (`restore`)**
```powershell
node pipeline.mjs restore ./work/ch/out-part-1.md --meta ./work/ch/meta.json --out ./translated/15-Adding-Metadata.md --glossary _glossary.md --fold-solutions
```
- `--glossary _glossary.md`: Frontmatter ထဲမှာ `glossary: "_glossary@0.1"` လို့ Version မှတ်တမ်း ထည့်ပေးပါမယ်။
- `--fold-solutions`: Chapter ထဲမှာ Solution toggle (`[SOLUTION-START]`) ပါရင် Obsidian foldable callout (`> [!tip]-`) အဖြစ် တစ်ခါတည်း ခေါက်ပေးပါမယ် (မပါတဲ့ Chapter ဆိုရင်လည်း ဘာမှ မထိခိုက်ပါ)။
- **Glossary Update (အသစ်တိုးချင်ရင်)**: ထွက်လာတဲ့ `11-mutating-data.md.new-terms.md` ထဲက ကြိုက်တဲ့ bullet တွေကို `_glossary.md` အောက်ဆုံးမှာ ကူးထည့်ပြီး Run လိုက်ပါ:
  ```powershell
  node pipeline.mjs glossary-fix _glossary.md --write
  ```

**Step 5: AI Studio မှာ ရှင်းလင်းချက် Callout ထုတ် (`MODE: TEACH`)**
- ခုနက Chapter ဘာသာပြန်ခဲ့တဲ့ Chat အတူတူထဲမှာပဲ `MODE: TEACH` prompt ပို့ပြီး `./work/ch11/teach.md` အဖြစ် သိမ်းပါ။

```text
MODE: TEACH
CHAPTER: 04
SOURCE: https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages
ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။
```

**Step 6: Callout စစ်ပြီး Obsidian ဖိုင်ထုတ် (`validate-teach` + `inject-teach`)**
```powershell
node pipeline.mjs validate-teach ./work/ch/teach.md --translated ./translated/.md
```

```powershell
node pipeline.mjs inject-teach ./translated/.md --teach ./work/ch/teach.md --out ./obsidian/.md
```

**Step 7: နောက်ဆုံး Code Parity စစ်ဆေးခြင်း (`check-code`)**
```powershell
node pipeline.mjs check-code "chapters/.md" ./obsidian/.md --ignore-mermaid
```
- `PASS` ပြပြီဆိုရင် `./obsidian/11-mutating-data.md` ကို Obsidian Vault ထဲ ထည့်သုံးလို့ ရပါပြီ!
---
# Prompt 1

```text

```
---
# Prompt 2

```text

```