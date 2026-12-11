---
id: 02-bad
source_hash: sha256:0000000000000000000000000000000000000000000000000000000000000000
---

Sure, here is the translation:

# Form များ

`action` နဲ့ form တစ်ခု ဖန်တီးပြီး Server Action ထဲမှာ တန်ဖိုးတွေကို ဖတ်ပါ။ [React reference](https://react.dev/docs) ကို ကြည့်ပါ။

## အဆင့် ၁

```ts
export async function create(formData: FormData) {
  const id = formData.get('ID');
  return id;
}
```

## အဆင့် ၂

ျမန္မာ app ကို run ပြီး စာမျက်နှာကို ဖွင့်ပါ။

## Summary

Form တစ်ခု ဖန်တီးပြီးပါပြီ။
