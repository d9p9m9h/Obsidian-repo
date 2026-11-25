အကြောင်းရင်းကို ရှာတွေ့ပါပြီ! မင်းရဲ့ `out-part-1.md` **ဘာမှ မမှားပါဘူး** — အရမ်းကောင်းပြီး ၁၀၀% မှန်နေပါတယ်။ `pipeline.mjs` ထဲက logic လေးတစ်ခုက `00 Introduction.md` အတွက် နည်းနည်းပိုဖြတ်မိသွားတာပါ။

### ဘာကြောင့် Error ပြသွားတာလဲ?
1. `00 Introduction.md` ရဲ့ ထိပ်ဆုံးကြောင်း (`line 0`) မှာ `[Chapter 0](...)` မဟုတ်ဘဲ `[Introduction](https://nextjs.org/learn/dashboard-app)` (သို့) `[App Router](...)` လို့ ပါနေခဲ့ပါတယ်။
2. `detectTopChapterMeta` က `[Chapter \d+]` ကိုပဲ စစ်ထားမိလို့ အဲဒီထိပ်ဆုံး link ကို မဖယ်မိဘဲ `meta.json` ထဲမှာ `https://nextjs.org/learn/dashboard-app` ပါသွားပြီး **URL 7 ခု** ဖြစ်သွားပါတယ်။
3. `out-part-1.md` ထဲမှာ AI က `[အခန်း 00](https://nextjs.org/learn/dashboard-app)` လို့ မှန်မှန်ကန်ကန် **URL 7 ခု** ထုတ်ပေးခဲ့ပေမယ့် `validate-translate` က ထိပ်ဆုံး `[အခန်း 00]` ကို အပိုထင်ပြီး ၁ ခု ဖြတ်ချလိုက်လို့ **7 vs 6** ဆိုပြီး Error တက်သွားတာပါ။

---

### `pipeline.mjs` ထဲမှာ ဒီ ၂ နေရာလေးပဲ ပြင်လိုက်ပါ

#### ၁။ `detectTopChapterMeta` ထဲမှာ (ထိပ်ဆုံး `[Chapter ...]` မဟုတ်တဲ့ Link ကိုပါ ဖမ်းနိုင်အောင်)
`pipeline.mjs` ထဲက `detectTopChapterMeta` function ကို ရှာပြီး အောက်ကအတိုင်း အစားထိုးပါ:

```javascript
function detectTopChapterMeta(body, sourcePath) {
  const lines = body.split("\n");
  let detectedChapter = null;
  let detectedSource = null;
  let stripLineIdx = -1;

  for (let i = 0; i < Math.min(lines.length, 10); i++) {
    const t = lines[i].trim();
    if (!t) continue;
    if (/^#\s+/.test(t)) break;
    const cm = t.match(/^\[Chapter\s+(\d+)\]\(([^)]+)\)$/i);
    if (cm) {
      detectedChapter = cm[1].padStart(2, "0");
      detectedSource = cm[2].trim();
      stripLineIdx = i;
      break;
    }
    const anyTopLink = t.match(/^\[[^\]]+\]\((https?:\/\/[^)]+)\)$/i);
    if (anyTopLink) {
      detectedSource = anyTopLink[1].trim();
      stripLineIdx = i;
      break;
    }
  }

  if (!detectedChapter) {
    const fm = path.basename(sourcePath).match(/^(\d{1,2})\b/);
    if (fm) detectedChapter = fm[1].padStart(2, "0");
  }

  let cleanedBody = body;
  if (stripLineIdx !== -1) {
    lines.splice(stripLineIdx, 1);
    cleanedBody = lines.join("\n").replace(/^\n+/, "");
  }

  return { detectedChapter, detectedSource, cleanedBody };
}
```

#### ၂။ `cmdValidateTranslate` ထဲမှာ (URL ပိုနေမှသာ shift လုပ်အောင်)
`cmdValidateTranslate` ထဲက `hasTopChapterLink` အပိုင်းကို ရှာပြီး အောက်ကအတိုင်း အစားထိုးပါ:

```javascript
  const hasTopChapterLink = /^\[အခန်း\s+\d+\]\(([^)]+)\)/m.test(
    translatedBody.split("\n").slice(0, 6).join("\n")
  );
  if (
    (partIndex === null || partIndex === 0) &&
    hasTopChapterLink &&
    actualUrlsFiltered[0] === meta.sourceUrl &&
    actualUrlsFiltered.length === expected.urls.length + 1
  ) {
    actualUrlsFiltered.shift();
  }
```

---

ဒီ ၂ နေရာ ပြင်ပြီး Save လိုက်ရင် `preprocess` ပြန် Run စရာတောင် မလိုဘဲ မင်းရဲ့ လက်ရှိ Command ကို ပြန် Run ကြည့်လိုက်ပါ:
```bash
node pipeline.mjs validate-translate .\work\ch01\out-part-1.md --meta .\work\ch01\meta.json --glossary _glossary.md
```
`PASS: 0 errors, 0 warnings.` ပြသွားပါလိမ့်မယ်။ ပြီးရင် `restore` နဲ့ `MODE: TEACH` ဆက်လုပ်လို့ ရပါပြီ!