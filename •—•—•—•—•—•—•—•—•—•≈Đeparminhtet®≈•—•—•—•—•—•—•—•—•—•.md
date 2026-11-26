````
URL ၁၅ ခုလုံး **တစ်ခုမှ မပျောက်သလို တစ်လုံးမှ မမှားပါဘူး!** `pipeline.mjs` ရဲ့ စစ်ဆေးပုံက မြန်မာဝါကျအစီအစဉ် ပြောင်းသွားတာကို error အဖြစ် မှားဖမ်းမိတာပါ။

### ဘာကြောင့် ဖြစ်တာလဲ?
`out-part-2.md` အပိုင်း (3) ရဲ့ Tip ထဲမှာ:
- **English မူရင်းအစီအစဉ်**: `using the entries() method with JavaScript's Object.fromEntries()` (`entries` အရင် → `Object.fromEntries` နောက်)
- **မြန်မာ ဝါကျအစီအစဉ်**: `JavaScript ရဲ့ Object.fromEntries() နဲ့ entries() method ကို တွဲသုံးဖို့` (`Object.fromEntries` အရင် → `entries` နောက်)

မြန်မာစာ သဘာဝကျအောင် ရေးလိုက်လို့ Link ၂ ခု နေရာချင်း လဲသွားတာ ဖြစ်ပါတယ်။ `pipeline.mjs` က `actualUrlsFiltered.join("|") !== expected.urls.join("|")` နဲ့ **အစီအစဉ် (order) အတိအကျ** တိုက်စစ်မိလို့ `Expected 15 URL(s), got 15.` ဆိုပြီး false error ပြနေတာပါ။

---

### `pipeline.mjs` ထဲမှာ ဒီတစ်နေရာလေးပဲ ပြင်လိုက်ပါ

`cmdValidateTranslate` ထဲက `if (actualUrlsFiltered.join("|") !== expected.urls.join("|"))` ကနေ `const countMap = ...` အဆုံးအထိ အပိုင်းကို ရှာပြီး အောက်က Code နဲ့ အစားထိုးလိုက်ပါ *(အစီအစဉ် လွဲလည်း URL တစ်ခုချင်းစီရဲ့ အရေအတွက် တူ/မတူ တိတိကျကျ စစ်ပေးပါလိမ့်မယ်)*:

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

ပြင်ပြီး Save လိုက်ရင် `validate-translate` ကို ပြန် Run ကြည့်ပါ — `out-part-1.md`, `out-part-2.md`, `out-part-3.md` ၃ ဖိုင်လုံး **0 errors, 0 warnings (`PASS`)** ဖြစ်သွားပါလိမ့်မယ်! (မင်းရဲ့ ဘာသာပြန် ၃ ပိုင်းလုံး စာအရေးအသားရော Placeholder တွေပါ အကုန်သပ်ရပ်မှန်ကန်နေပါတယ်။)
````
