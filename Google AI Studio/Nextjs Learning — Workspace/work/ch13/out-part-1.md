---
chapter: 13
title: Improving Accessibility
title_my: အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း
source: https://nextjs.org/learn/dashboard-app/improving-accessibility
type: translation
status: draft
---
[အခန်း 13](https://nextjs.org/learn/dashboard-app/improving-accessibility)

# အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း (Improving Accessibility)

အရင်အခန်းမှာ error တွေ (404 error တွေ အပါအဝင်) ကို ဘယ်လို ဖမ်းယူပြီး user ဆီ fallback ပြသမလဲဆိုတာကို ကြည့်ခဲ့ပါတယ်။ ဒါပေမဲ့ နောက်ထပ် လိုအပ်နေတဲ့ အစိတ်အပိုင်းတစ်ခုဖြစ်တဲ့ form validation အကြောင်းကိုလည်း ဆွေးနွေးဖို့ လိုပါသေးတယ်။ Server Actions တွေနဲ့ server-side validation ကို ဘယ်လို အကောင်အထည်ဖော်မလဲဆိုတာနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ကိုပါ ထည့်သွင်းစဉ်းစားရင်း React ရဲ့ [`useActionState`](https://react.dev/reference/react/useActionState) hook ကို သုံးပြီး form errors တွေကို ဘယ်လို ပြသနိုင်မလဲဆိုတာ ကြည့်လိုက်ရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ အကောင်းဆုံး နည်းလမ်းများ (best practices) ကို အကောင်အထည်ဖော်ဖို့ Next.js နဲ့အတူ `eslint-plugin-jsx-a11y` ကို ဘယ်လို သုံးမလဲ။

Server-side form validation ကို ဘယ်လို အကောင်အထည်ဖော်မလဲ။

@@IMG_1|alt=@@

Form errors တွေကို ကိုင်တွယ်ပြီး user ဆီ ပြသဖို့ React `useActionState` hook ကို ဘယ်လို သုံးမလဲ။

## အသုံးပြုရလွယ်ကူမှု ဆိုတာ ဘာလဲ? (What is accessibility?)

အသုံးပြုရလွယ်ကူမှု ဆိုတာ မသန်စွမ်းသူတွေ အပါအဝင် လူတိုင်း အသုံးပြုနိုင်တဲ့ web application တွေကို ဒီဇိုင်းဆွဲပြီး တည်ဆောက်တာကို ဆိုလိုပါတယ်။ ဒါဟာ keyboard navigation၊ semantic HTML၊ ပုံတွေ၊ အရောင်တွေ၊ ဗီဒီယိုတွေ စတဲ့ နယ်ပယ်အများကြီးကို လွှမ်းခြုံထားတဲ့ ကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခု ဖြစ်ပါတယ်။

ဒီသင်ခန်းစာမှာ အသုံးပြုရလွယ်ကူမှုအကြောင်းကို အသေးစိတ် နက်နက်နဲနဲ မလေ့လာပေမဲ့ Next.js မှာ ရရှိနိုင်တဲ့ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ feature တွေနဲ့ application တွေကို ပိုပြီး အသုံးပြုရလွယ်ကူစေဖို့ အသုံးများတဲ့ နည်းလမ်းတချို့ကို ဆွေးနွေးသွားပါမယ်။

> အသုံးပြုရလွယ်ကူမှုအကြောင်း ပိုမိုလေ့လာချင်တယ်ဆိုရင် [web.dev](https://web.dev/) ရဲ့ [Learn Accessibility](https://web.dev/learn/accessibility/) သင်ခန်းစာကို လေ့လာဖို့ အကြံပြုပါတယ်။

## Next.js မှာ ESLint ရဲ့ အသုံးပြုရလွယ်ကူမှု plugin ကို အသုံးပြုခြင်း (Using the ESLint accessibility plugin in Next.js)

Next.js ရဲ့ ESLint configuration မှာ [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin ပါဝင်ပြီး အဲဒီ plugin က အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို စောစောစီးစီး ရှာဖွေဖမ်းယူနိုင်ဖို့ ကူညီပေးပါတယ်။ ဥပမာအနေနဲ့ `alt` စာသား မပါတဲ့ ပုံတွေ ရှိနေတာ၊ `aria-*` နဲ့ `role` attribute တွေကို မှားယွင်းအသုံးပြုထားတာ စတာတွေ ရှိရင် ဒီ plugin က သတိပေးပါတယ်။

ESLint ကို install လုပ်ခြင်းနဲ့ စတင်ပါ:

Terminal

@@CODE_1@@

နောက်တစ်ဆင့်အနေနဲ့ project ရဲ့ root ထဲမှာ အောက်ပါ အကြောင်းအရာ ပါဝင်တဲ့ `eslint.config.mjs` ဖိုင် (file) တစ်ခုကို ဖန်တီးပါ:

eslint.config.mjs

@@CODE_2@@

ဒီ configuration မှာ `eslint-config-next/core-web-vitals` ကို အသုံးပြုထားပြီး အဲဒီထဲမှာ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို ဖမ်းယူဖို့ [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin ပါဝင်ပါတယ်။

အခု `package.json` ဖိုင်ထဲမှာ `lint` script တစ်ခု ထည့်ပါ:

/package.json

@@CODE_3@@

ပြီးရင် terminal ထဲမှာ `pnpm lint` ကို run လိုက်ပါ:

Terminal

@@CODE_4@@

Linting error တွေ မရှိဘူးဆိုရင် ESLint က ဘာ output မှ မထုတ်ဘဲ ပြီးဆုံးသွားပါလိမ့်မယ်။ ဒါပေမဲ့ `alt` စာသား မပါတဲ့ ပုံတစ်ပုံ ရှိနေမယ်ဆိုရင် ဘာဖြစ်သွားမလဲ? ကြည့်လိုက်ရအောင်!

`/app/ui/invoices/table.tsx` ကို သွားပြီး ပုံဆီက `alt` prop ကို ဖယ်ရှားလိုက်ပါ။ `<Image>` ကို မြန်မြန်ရှာတွေ့ဖို့ editor ရဲ့ search feature ကို အသုံးပြုနိုင်ပါတယ်:

/app/ui/invoices/table.tsx

@@CODE_5@@

အခု `pnpm lint` ကို ထပ် run လိုက်ရင် အောက်ပါ သတိပေးချက် (warning) ကို မြင်တွေ့ရပါလိမ့်မယ်:

Terminal

@@CODE_6@@

Linter တစ်ခု ထည့်သွင်းပြီး configure လုပ်တာက မဖြစ်မနေ လိုအပ်တဲ့ အဆင့်တစ်ခု မဟုတ်ပေမဲ့ development လုပ်ငန်းစဉ်အတွင်း အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို ဖမ်းယူနိုင်ဖို့ အထောက်အကူဖြစ်စေနိုင်ပါတယ်။

## Form အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း (Improving form accessibility)

ကျွန်တော်တို့ရဲ့ form တွေမှာ အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ဖို့ အခုကတည်းက လုပ်ဆောင်ထားပြီးသား အချက် 3 ချက် ရှိပါတယ်:

- **Semantic HTML**: `<div>` အစား semantic element တွေ (`<input>`, `<option>` စတာတွေ) ကို အသုံးပြုခြင်း။ ဒါက အထောက်အကူပြု နည်းပညာတွေ (assistive technologies - AT) ကို input element တွေအပေါ် focus လုပ်နိုင်စေပြီး user ဆီ သင့်လျော်တဲ့ ဆက်စပ်အချက်အလက်တွေ ပေးပို့နိုင်စေတာကြောင့် form ကို သွားလာအသုံးပြုရတာနဲ့ နားလည်ရတာ ပိုလွယ်ကူစေပါတယ်။
- **Label ပေးခြင်း (Labelling)**: `<label>` နဲ့ `htmlFor` attribute တို့ကို ထည့်သွင်းခြင်းက form field တစ်ခုချင်းစီမှာ ရှင်းလင်းဖော်ပြတဲ့ စာသား label တစ်ခု ရှိနေစေဖို့ သေချာစေပါတယ်။ ဒါက ဆက်စပ်အချက်အလက်ကို ပေးစွမ်းပြီး AT ပံ့ပိုးမှုကို ပိုကောင်းစေသလို user တွေကို label ပေါ် click နှိပ်ပြီး သက်ဆိုင်ရာ input field ပေါ် focus လုပ်နိုင်စေတာကြောင့် အသုံးပြုရအဆင်ပြေမှု (usability) ကိုလည်း မြှင့်တင်ပေးပါတယ်။
- **Focus Outline**: Field တွေကို focus ဖြစ်နေချိန်မှာ outline တစ်ခု ပြသနိုင်အောင် သေချာ style လုပ်ထားပါတယ်။ ဒါက page ပေါ်မှာ လက်ရှိအသုံးပြုနေတဲ့ element ကို မျက်မြင်အနေနဲ့ ညွှန်ပြပေးပြီး keyboard နဲ့ screen reader သုံးတဲ့ user နှစ်မျိုးလုံးကို form ရဲ့ ဘယ်နေရာကို ရောက်နေလဲဆိုတာ နားလည်စေဖို့ ကူညီပေးတာကြောင့် အသုံးပြုရလွယ်ကူမှုအတွက် အလွန်အရေးကြီးပါတယ်။ `tab` ကို နှိပ်ပြီး ဒါကို စစ်ဆေးကြည့်နိုင်ပါတယ်။

ဒီနည်းလမ်းတွေက form တွေကို user အများအပြားအတွက် ပိုပြီး အသုံးပြုရလွယ်ကူစေဖို့ ကောင်းမွန်တဲ့ အခြေခံအုတ်မြစ်ကို ချပေးပါတယ်။ ဒါပေမဲ့ အဲဒီအချက်တွေက **form validation** နဲ့ **error တွေ** ကိုတော့ မဖြေရှင်းပေးထားပါဘူး။

<!-- NEW-TERMS
- fallback | KEEP | fallback | Error ဖြစ်ချိန်တွင် အစားထိုးပြသသည့် အရာ (Glossary တွင် fallback UI နှင့် fallback font သာ ရှိ)
- keyboard navigation | KEEP | keyboard navigation | Keyboard ဖြင့် page/form ကို လှည့်ပတ်အသုံးပြုခြင်း
- ESLint / linter | KEEP | ESLint / linter | Code နှင့် accessibility စစ်ဆေးသည့် tool
- plugin | KEEP | plugin | ဖြည့်စွက်လုပ်ဆောင်ချက် ထည့်သွင်းပေးသည့် tool
- configuration / configure | KEEP | configuration / configure လုပ် | စနစ်/tool ချိန်ညှိသတ်မှတ်ခြင်း
- script | KEEP | script | package.json ရှိ command script
- lint / linting error | KEEP | lint / linting error | Linter မှ စစ်ဆေးတွေ့ရှိသည့် error
- warning | MY+EN | သတိပေးချက် (warning) | Terminal/Linter မှ ပြသသည့် သတိပေးစာ
- assistive technologies (AT) | MY+EN | အထောက်အကူပြု နည်းပညာတွေ (assistive technologies - AT) | Screen reader ကဲ့သို့ အသုံးပြုရလွယ်ကူစေရန် ကူညီသည့် နည်းပညာများ
- Labelling | MY+EN | Label ပေးခြင်း (Labelling) | Form field များအတွက် label သတ်မှတ်ခြင်း
- usability | MY+EN | အသုံးပြုရအဆင်ပြေမှု (usability) | Application/UI အသုံးပြုရ အဆင်ပြေလွယ်ကူမှု
-->