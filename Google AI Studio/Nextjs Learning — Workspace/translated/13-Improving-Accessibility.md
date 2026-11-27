---
chapter: 13
title: Improving Accessibility
title_my: အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း
source: https://nextjs.org/learn/dashboard-app/improving-accessibility
type: translation
status: draft
glossary: "_glossary@2"
---
[အခန်း 13](https://nextjs.org/learn/dashboard-app/improving-accessibility)

# အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း (Improving Accessibility)

အရင်အခန်းမှာ error တွေ (404 error တွေ အပါအဝင်) ကို ဘယ်လို ဖမ်းယူပြီး user ဆီ fallback ပြသမလဲဆိုတာကို ကြည့်ခဲ့ပါတယ်။ ဒါပေမဲ့ နောက်ထပ် လိုအပ်နေတဲ့ အစိတ်အပိုင်းတစ်ခုဖြစ်တဲ့ form validation အကြောင်းကိုလည်း ဆွေးနွေးဖို့ လိုပါသေးတယ်။ Server Actions တွေနဲ့ server-side validation ကို ဘယ်လို အကောင်အထည်ဖော်မလဲဆိုတာနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ကိုပါ ထည့်သွင်းစဉ်းစားရင်း React ရဲ့ [`useActionState`](https://react.dev/reference/react/useActionState) hook ကို သုံးပြီး form errors တွေကို ဘယ်လို ပြသနိုင်မလဲဆိုတာ ကြည့်လိုက်ရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ အကောင်းဆုံး နည်းလမ်းများ (best practices) ကို အကောင်အထည်ဖော်ဖို့ Next.js နဲ့အတူ `eslint-plugin-jsx-a11y` ကို ဘယ်လို သုံးမလဲ။

Server-side form validation ကို ဘယ်လို အကောင်အထည်ဖော်မလဲ။

![](https://nextjs.org/_next/static/immutable/media/logo-react-dark.1kumm5o_446uk.svg)

Form errors တွေကို ကိုင်တွယ်ပြီး user ဆီ ပြသဖို့ React `useActionState` hook ကို ဘယ်လို သုံးမလဲ။

## အသုံးပြုရလွယ်ကူမှု ဆိုတာ ဘာလဲ? (What is accessibility?)

အသုံးပြုရလွယ်ကူမှု ဆိုတာ မသန်စွမ်းသူတွေ အပါအဝင် လူတိုင်း အသုံးပြုနိုင်တဲ့ web application တွေကို ဒီဇိုင်းဆွဲပြီး တည်ဆောက်တာကို ဆိုလိုပါတယ်။ ဒါဟာ keyboard navigation၊ semantic HTML၊ ပုံတွေ၊ အရောင်တွေ၊ ဗီဒီယိုတွေ စတဲ့ နယ်ပယ်အများကြီးကို လွှမ်းခြုံထားတဲ့ ကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခု ဖြစ်ပါတယ်။

ဒီသင်ခန်းစာမှာ အသုံးပြုရလွယ်ကူမှုအကြောင်းကို အသေးစိတ် နက်နက်နဲနဲ မလေ့လာပေမဲ့ Next.js မှာ ရရှိနိုင်တဲ့ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ feature တွေနဲ့ application တွေကို ပိုပြီး အသုံးပြုရလွယ်ကူစေဖို့ အသုံးများတဲ့ နည်းလမ်းတချို့ကို ဆွေးနွေးသွားပါမယ်။

> အသုံးပြုရလွယ်ကူမှုအကြောင်း ပိုမိုလေ့လာချင်တယ်ဆိုရင် [web.dev](https://web.dev/) ရဲ့ [Learn Accessibility](https://web.dev/learn/accessibility/) သင်ခန်းစာကို လေ့လာဖို့ အကြံပြုပါတယ်။

## Next.js မှာ ESLint ရဲ့ အသုံးပြုရလွယ်ကူမှု plugin ကို အသုံးပြုခြင်း (Using the ESLint accessibility plugin in Next.js)

Next.js ရဲ့ ESLint configuration မှာ [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin ပါဝင်ပြီး အဲဒီ plugin က အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို စောစောစီးစီး ရှာဖွေဖမ်းယူနိုင်ဖို့ ကူညီပေးပါတယ်။ ဥပမာအနေနဲ့ `alt` စာသား မပါတဲ့ ပုံတွေ ရှိနေတာ၊ `aria-*` နဲ့ `role` attribute တွေကို မှားယွင်းအသုံးပြုထားတာ စတာတွေ ရှိရင် ဒီ plugin က သတိပေးပါတယ်။

ESLint ကို install လုပ်ခြင်းနဲ့ စတင်ပါ:

Terminal

```
pnpm add -D eslint eslint-config-next
```

နောက်တစ်ဆင့်အနေနဲ့ project ရဲ့ root ထဲမှာ အောက်ပါ အကြောင်းအရာ ပါဝင်တဲ့ `eslint.config.mjs` ဖိုင် (file) တစ်ခုကို ဖန်တီးပါ:

eslint.config.mjs

```
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
 
const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);
 
export default eslintConfig;
```

ဒီ configuration မှာ `eslint-config-next/core-web-vitals` ကို အသုံးပြုထားပြီး အဲဒီထဲမှာ အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို ဖမ်းယူဖို့ [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin ပါဝင်ပါတယ်။

အခု `package.json` ဖိုင်ထဲမှာ `lint` script တစ်ခု ထည့်ပါ:

/package.json

```
"scripts": {
    "build": "next build",
    "dev": "next dev",
    "start": "next start",
    "lint": "eslint ."
},
```

ပြီးရင် terminal ထဲမှာ `pnpm lint` ကို run လိုက်ပါ:

Terminal

```
pnpm lint
```

Linting error တွေ မရှိဘူးဆိုရင် ESLint က ဘာ output မှ မထုတ်ဘဲ ပြီးဆုံးသွားပါလိမ့်မယ်။ ဒါပေမဲ့ `alt` စာသား မပါတဲ့ ပုံတစ်ပုံ ရှိနေမယ်ဆိုရင် ဘာဖြစ်သွားမလဲ? ကြည့်လိုက်ရအောင်!

`/app/ui/invoices/table.tsx` ကို သွားပြီး ပုံဆီက `alt` prop ကို ဖယ်ရှားလိုက်ပါ။ `<Image>` ကို မြန်မြန်ရှာတွေ့ဖို့ editor ရဲ့ search feature ကို အသုံးပြုနိုင်ပါတယ်:

/app/ui/invoices/table.tsx

```
<Image
  src={invoice.image_url}
  className="rounded-full"
  width={28}
  height={28}
  alt={`${invoice.name}'s profile picture`} // Delete this line
/>
```

အခု `pnpm lint` ကို ထပ် run လိုက်ရင် အောက်ပါ သတိပေးချက် (warning) ကို မြင်တွေ့ရပါလိမ့်မယ်:

Terminal

```
./app/ui/invoices/table.tsx
45:25  Warning: Image elements must have an alt prop,
either with meaningful text, or an empty string for decorative images. jsx-a11y/alt-text
```

Linter တစ်ခု ထည့်သွင်းပြီး configure လုပ်တာက မဖြစ်မနေ လိုအပ်တဲ့ အဆင့်တစ်ခု မဟုတ်ပေမဲ့ development လုပ်ငန်းစဉ်အတွင်း အသုံးပြုရလွယ်ကူမှုဆိုင်ရာ ပြဿနာတွေကို ဖမ်းယူနိုင်ဖို့ အထောက်အကူဖြစ်စေနိုင်ပါတယ်။

## Form အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ခြင်း (Improving form accessibility)

ကျွန်တော်တို့ရဲ့ form တွေမှာ အသုံးပြုရလွယ်ကူမှုကို မြှင့်တင်ဖို့ အခုကတည်းက လုပ်ဆောင်ထားပြီးသား အချက် 3 ချက် ရှိပါတယ်:

- **Semantic HTML**: `<div>` အစား semantic element တွေ (`<input>`, `<option>` စတာတွေ) ကို အသုံးပြုခြင်း။ ဒါက အထောက်အကူပြု နည်းပညာတွေ (assistive technologies - AT) ကို input element တွေအပေါ် focus လုပ်နိုင်စေပြီး user ဆီ သင့်လျော်တဲ့ ဆက်စပ်အချက်အလက်တွေ ပေးပို့နိုင်စေတာကြောင့် form ကို သွားလာအသုံးပြုရတာနဲ့ နားလည်ရတာ ပိုလွယ်ကူစေပါတယ်။
- **Label ပေးခြင်း (Labelling)**: `<label>` နဲ့ `htmlFor` attribute တို့ကို ထည့်သွင်းခြင်းက form field တစ်ခုချင်းစီမှာ ရှင်းလင်းဖော်ပြတဲ့ စာသား label တစ်ခု ရှိနေစေဖို့ သေချာစေပါတယ်။ ဒါက ဆက်စပ်အချက်အလက်ကို ပေးစွမ်းပြီး AT ပံ့ပိုးမှုကို ပိုကောင်းစေသလို user တွေကို label ပေါ် click နှိပ်ပြီး သက်ဆိုင်ရာ input field ပေါ် focus လုပ်နိုင်စေတာကြောင့် အသုံးပြုရအဆင်ပြေမှု (usability) ကိုလည်း မြှင့်တင်ပေးပါတယ်။
- **Focus Outline**: Field တွေကို focus ဖြစ်နေချိန်မှာ outline တစ်ခု ပြသနိုင်အောင် သေချာ style လုပ်ထားပါတယ်။ ဒါက page ပေါ်မှာ လက်ရှိအသုံးပြုနေတဲ့ element ကို မျက်မြင်အနေနဲ့ ညွှန်ပြပေးပြီး keyboard နဲ့ screen reader သုံးတဲ့ user နှစ်မျိုးလုံးကို form ရဲ့ ဘယ်နေရာကို ရောက်နေလဲဆိုတာ နားလည်စေဖို့ ကူညီပေးတာကြောင့် အသုံးပြုရလွယ်ကူမှုအတွက် အလွန်အရေးကြီးပါတယ်။ `tab` ကို နှိပ်ပြီး ဒါကို စစ်ဆေးကြည့်နိုင်ပါတယ်။

ဒီနည်းလမ်းတွေက form တွေကို user အများအပြားအတွက် ပိုပြီး အသုံးပြုရလွယ်ကူစေဖို့ ကောင်းမွန်တဲ့ အခြေခံအုတ်မြစ်ကို ချပေးပါတယ်။ ဒါပေမဲ့ အဲဒီအချက်တွေက **form validation** နဲ့ **error တွေ** ကိုတော့ မဖြေရှင်းပေးထားပါဘူး။

## Form validation လုပ်ခြင်း (Form validation)

[http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create) ကို သွားပြီး ဘာမှ မဖြည့်ထားတဲ့ form အလွတ်တစ်ခုကို submit လုပ်ကြည့်ပါ။ ဘာဖြစ်သွားလဲ?

Error တစ်ခု တက်လာပါလိမ့်မယ်! ဒီလိုဖြစ်ရတာက Server Action ဆီကို အလွတ်ဖြစ်နေတဲ့ form တန်ဖိုးတွေ ပို့လိုက်မိလို့ ဖြစ်ပါတယ်။ Form ကို client ဘက်မှာဖြစ်ဖြစ် server ဘက်မှာဖြစ်ဖြစ် validate လုပ်ခြင်းအားဖြင့် ဒါကို တားဆီးနိုင်ပါတယ်။

### Client-Side မှာ validation လုပ်ခြင်း (Client-Side validation)

Client ဘက်မှာ form တွေကို validate လုပ်နိုင်တဲ့ နည်းလမ်းအနည်းငယ် ရှိပါတယ်။ အရိုးရှင်းဆုံး နည်းလမ်းကတော့ form တွေထဲက `<input>` နဲ့ `<select>` element တွေမှာ `required` attribute ကို ထည့်ပြီး browser က ပေးထားတဲ့ form validation ကို အားကိုးတာ ဖြစ်ပါတယ်။ ဥပမာ:

/app/ui/invoices/create-form.tsx

```
<input
  id="amount"
  name="amount"
  type="number"
  placeholder="Enter USD amount"
  className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
  required
/>
```

Form ကို ထပ်ပြီး submit လုပ်ကြည့်ပါ။ အလွတ်တန်ဖိုးတွေနဲ့ form ကို submit လုပ်ဖို့ ကြိုးစားရင် browser က သတိပေးချက်တစ်ခု ပြသပါလိမ့်မယ်။

AT တချို့က browser validation ကို ပံ့ပိုးပေးတာကြောင့် ဒီနည်းလမ်းက ယေဘုယျအားဖြင့် အဆင်ပြေပါတယ်။

Client-side validation ရဲ့ နောက်ထပ် ရွေးချယ်စရာတစ်ခုကတော့ server-side validation ဖြစ်ပါတယ်။ နောက်တစ်ပိုင်းမှာ အဲဒါကို ဘယ်လို အကောင်အထည်ဖော်မလဲဆိုတာ ကြည့်လိုက်ရအောင်။ လောလောဆယ်တော့ `required` attribute တွေ ထည့်ထားမိတယ်ဆိုရင် ဖျက်လိုက်ပါ။

### Server-Side မှာ validation လုပ်ခြင်း (Server-Side validation)

Server ဘက်မှာ form တွေကို validate လုပ်ခြင်းအားဖြင့်:

- Data ကို database ဆီ မပို့ခင် မျှော်မှန်းထားတဲ့ format အတိုင်း ရှိမရှိ သေချာစေနိုင်ပါတယ်။
- မသမာတဲ့ user တွေက client-side validation ကို ကျော်ဖြတ်သွားနိုင်တဲ့ အန္တရာယ်ကို လျှော့ချနိုင်ပါတယ်။
- ဘယ်အရာကို _valid_ ဖြစ်တဲ့ data လို့ သတ်မှတ်မလဲဆိုတာအတွက် တစ်ခုတည်းသော မှီငြမ်းရာ (source of truth) ရှိစေပါတယ်။

`create-form.tsx` component ထဲမှာ `react` ကနေ `useActionState` hook ကို import လုပ်ပါ။ `useActionState` ဟာ hook တစ်ခု ဖြစ်တာကြောင့် `"use client"` directive ကို သုံးပြီး form ကို Client Component တစ်ခုအဖြစ် ပြောင်းလဲဖို့ လိုပါလိမ့်မယ်:

/app/ui/invoices/create-form.tsx

```
'use client';
 
// ...
import { useActionState } from 'react';
```

Form Component အတွင်းမှာ `useActionState` hook က:

- Argument 2 ခုကို လက်ခံပါတယ်: `(action, initialState)`။
- တန်ဖိုး 2 ခုကို ပြန်ပေးပါတယ်: `[state, formAction]` - form state နဲ့ form ကို submit လုပ်တဲ့အခါ ခေါ်ဆိုမယ့် function တို့ ဖြစ်ပါတယ်။

`useActionState` ရဲ့ argument တစ်ခုအနေနဲ့ `createInvoice` action ကို ထည့်ပေးပြီး `<form action={}>` attribute ထဲမှာ `formAction` ကို ခေါ်သုံးပါ။

/app/ui/invoices/create-form.tsx

```
// ...
import { useActionState } from 'react';
 
export default function Form({ customers }: { customers: CustomerField[] }) {
  const [state, formAction] = useActionState(createInvoice, initialState);
 
  return <form action={formAction}>...</form>;
}
```

`initialState` ဟာ ကိုယ်သတ်မှတ်ချင်တဲ့ ဘယ်အရာမဆို ဖြစ်နိုင်ပါတယ်၊ ဒီနေရာမှာတော့ `message` နဲ့ `errors` ဆိုတဲ့ အလွတ် key 2 ခု ပါဝင်တဲ့ object တစ်ခုကို ဖန်တီးပြီး `actions.ts` ဖိုင်ကနေ `State` type ကို import လုပ်ပါ။ `State` က မရှိသေးပေမဲ့ နောက်တစ်ဆင့်မှာ ဖန်တီးသွားပါမယ်:

/app/ui/invoices/create-form.tsx

```
// ...
import { createInvoice, State } from '@/app/lib/actions';
import { useActionState } from 'react';
 
export default function Form({ customers }: { customers: CustomerField[] }) {
  const initialState: State = { message: null, errors: {} };
  const [state, formAction] = useActionState(createInvoice, initialState);
 
  return <form action={formAction}>...</form>;
}
```

အစပိုင်းမှာ ဒါက ရှုပ်ထွေးနေသလို ထင်ရပေမဲ့ server action ကို update လုပ်ပြီးသွားရင် ပိုပြီး နားလည်သဘောပေါက်သွားပါလိမ့်မယ်။ အခုပဲ အဲဒါကို လုပ်လိုက်ကြရအောင်။

`action.ts` ဖိုင်ထဲမှာ form data ကို validate လုပ်ဖို့ Zod ကို အသုံးပြုနိုင်ပါတယ်။ `FormSchema` ကို အောက်ပါအတိုင်း update လုပ်ပါ:

/app/lib/actions.ts

```
const FormSchema = z.object({
  id: z.string(),
  customerId: z.string({
    invalid_type_error: 'Please select a customer.',
  }),
  amount: z.coerce
    .number()
    .gt(0, { message: 'Please enter an amount greater than $0.' }),
  status: z.enum(['pending', 'paid'], {
    invalid_type_error: 'Please select an invoice status.',
  }),
  date: z.string(),
});
```

- `customerId` - Customer field ဟာ type `string` ကို မျှော်လင့်ထားတာမို့ အဲဒီ field အလွတ်ဖြစ်နေရင် Zod က error ထုတ်ပေးပြီးသား ဖြစ်ပါတယ်။ ဒါပေမဲ့ user က customer တစ်ယောက်ကို မရွေးချယ်ခဲ့ရင် ရှင်းလင်းဖော်ရွေတဲ့ message တစ်ခု ထည့်ပေးလိုက်ကြရအောင်။
- `amount` - Amount type ကို `string` ကနေ `number` အဖြစ် ပြောင်းလဲ (coerce) နေတာကြောင့် string အလွတ်ဖြစ်နေရင် default အနေနဲ့ 0 ဖြစ်သွားပါလိမ့်မယ်။ `.gt()` function ကို သုံးပြီး amount ကို အမြဲတမ်း 0 ထက် ကြီးစေချင်တယ်လို့ Zod ကို ပြောပြထားလိုက်ကြရအောင်။
- `status` - Status field ဟာ "pending" ဒါမှမဟုတ် "paid" ကို မျှော်လင့်ထားတာမို့ အဲဒီ field အလွတ်ဖြစ်နေရင် Zod က error ထုတ်ပေးပြီးသား ဖြစ်ပါတယ်။ User က status တစ်ခုကို မရွေးချယ်ခဲ့ရင်လည်း ရှင်းလင်းဖော်ရွေတဲ့ message တစ်ခု ထည့်ပေးလိုက်ကြရအောင်။

နောက်တစ်ဆင့်အနေနဲ့ `createInvoice` action ကို `prevState` နဲ့ `formData` ဆိုတဲ့ parameter 2 ခု လက်ခံနိုင်အောင် update လုပ်ပါ:

/app/lib/actions.ts

```
export type State = {
  errors?: {
    customerId?: string[];
    amount?: string[];
    status?: string[];
  };
  message?: string | null;
};
 
export async function createInvoice(prevState: State, formData: FormData) {
  // ...
}
```

- `formData` - အရင်အတိုင်းပဲ ဖြစ်ပါတယ်။
- `prevState` - `useActionState` hook ကနေ ပေးပို့လိုက်တဲ့ state ပါဝင်ပါတယ်။ ဒီဥပမာမှာတော့ action ထဲမှာ အဲဒါကို သုံးမှာ မဟုတ်ပေမဲ့ မဖြစ်မနေ လိုအပ်တဲ့ prop တစ်ခု ဖြစ်ပါတယ်။

ပြီးရင် Zod ရဲ့ `parse()` function ကို `safeParse()` အဖြစ် ပြောင်းလဲလိုက်ပါ:

/app/lib/actions.ts

```
export async function createInvoice(prevState: State, formData: FormData) {
  // Validate form fields using Zod
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  // ...
}
```

`safeParse()` က `success` ဒါမှမဟုတ် `error` field ပါဝင်တဲ့ object တစ်ခုကို ပြန်ပေးပါလိမ့်မယ်။ ဒါက ဒီ logic ကို `try/catch` block ထဲ ထည့်ရေးစရာ မလိုဘဲ validation ကို ပိုပြီး စနစ်တကျ ကိုင်တွယ်နိုင်ဖို့ ကူညီပေးပါလိမ့်မယ်။

အချက်အလက်တွေကို database ဆီ မပို့ခင် conditional တစ်ခုနဲ့ form field တွေ မှန်မှန်ကန်ကန် validate ဖြစ်မဖြစ် စစ်ဆေးပါ:

/app/lib/actions.ts

```
export async function createInvoice(prevState: State, formData: FormData) {
  // Validate form fields using Zod
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Invoice.',
    };
  }
 
  // ...
}
```

`validatedFields` မအောင်မြင်ခဲ့ရင် Zod ဆီက ရတဲ့ error message တွေနဲ့အတူ function ကို စောစော return ပြန်လိုက်ပါတယ်။

> **အကြံပြုချက် (Tip):** `validatedFields` ကို console.log ထုတ်ကြည့်ပြီး form အလွတ်တစ်ခုကို submit လုပ်ကာ သူ့ရဲ့ ပုံစံကို ကြည့်နိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ form validation ကို try/catch block ရဲ့ အပြင်ဘက်မှာ သီးခြားစီ ကိုင်တွယ်နေတာကြောင့် database error တွေအတွက် သီးသန့် message တစ်ခု ပြန်ပေးနိုင်ပြီး နောက်ဆုံး code က အောက်ပါအတိုင်း ဖြစ်သင့်ပါတယ်:

/app/lib/actions.ts

```
export async function createInvoice(prevState: State, formData: FormData) {
  // Validate form using Zod
  const validatedFields = CreateInvoice.safeParse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Invoice.',
    };
  }
 
  // Prepare data for insertion into the database
  const { customerId, amount, status } = validatedFields.data;
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 
  // Insert data into the database
  try {
    await sql`
      INSERT INTO invoices (customer_id, amount, status, date)
      VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
    `;
  } catch (error) {
    // If a database error occurs, return a more specific error.
    return {
      message: 'Database Error: Failed to Create Invoice.',
    };
  }
 
  // Revalidate the cache for the invoices page and redirect the user.
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}
```

ကောင်းပါပြီ၊ အခု form component ထဲမှာ error တွေကို ပြသလိုက်ကြရအောင်။ `create-form.tsx` component ဆီ ပြန်သွားပြီး form `state` ကို သုံးကာ error တွေကို ယူသုံးနိုင်ပါတယ်။

သက်ဆိုင်ရာ error တစ်ခုချင်းစီကို စစ်ဆေးပေးမယ့် **ternary operator** တစ်ခု ထည့်ပါ။ ဥပမာအနေနဲ့ customer field ရဲ့ အနောက်မှာ အောက်ပါအတိုင်း ထည့်နိုင်ပါတယ်:

/app/ui/invoices/create-form.tsx

```
<form action={formAction}>
  <div className="rounded-md bg-gray-50 p-4 md:p-6">
    {/* Customer Name */}
    <div className="mb-4">
      <label htmlFor="customer" className="mb-2 block text-sm font-medium">
        Choose customer
      </label>
      <div className="relative">
        <select
          id="customer"
          name="customerId"
          className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
          defaultValue=""
          aria-describedby="customer-error"
        >
          <option value="" disabled>
            Select a customer
          </option>
          {customers.map((name) => (
            <option key={name.id} value={name.id}>
              {name.name}
            </option>
          ))}
        </select>
        <UserCircleIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
      </div>
      <div id="customer-error" aria-live="polite" aria-atomic="true">
        {state.errors?.customerId &&
          state.errors.customerId.map((error: string) => (
            <p className="mt-2 text-sm text-red-500" key={error}>
              {error}
            </p>
          ))}
      </div>
    </div>
    // ...
  </div>
</form>
```

> **အကြံပြုချက်:** Component ထဲမှာ `state` ကို console.log ထုတ်ကြည့်ပြီး အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိရဲ့လားဆိုတာ စစ်ဆေးနိုင်ပါတယ်။ Form က အခု Client Component ဖြစ်သွားပြီမို့ Dev Tools ထဲက console ကို စစ်ဆေးကြည့်ပါ။

အထက်ပါ code ထဲမှာ အောက်ပါ aria labels တွေကိုလည်း ထည့်သွင်းထားပါတယ်:

- `aria-describedby="customer-error"`: ဒါက `select` element နဲ့ error message container ကြားမှာ ဆက်စပ်မှုတစ်ခု တည်ဆောက်ပေးပါတယ်။ `id="customer-error"` ပါတဲ့ container က `select` element ကို ရှင်းပြပေးနေတယ်ဆိုတာကို ညွှန်ပြပေးပါတယ်။ User က `select` box နဲ့ ထိတွေ့အသုံးပြုတဲ့အခါ error တွေအကြောင်း အသိပေးဖို့ screen reader တွေက ဒီရှင်းလင်းချက်ကို ဖတ်ပြပေးပါလိမ့်မယ်။
- `id="customer-error"`: ဒီ `id` attribute က `select` input အတွက် error message ကို သိမ်းဆည်းထားတဲ့ HTML element ကို သီးသန့်ခွဲခြား ဖော်ပြပေးပါတယ်။ `aria-describedby` အနေနဲ့ ဆက်စပ်မှု တည်ဆောက်နိုင်ဖို့အတွက် ဒါက မဖြစ်မနေ လိုအပ်ပါတယ်။
- `aria-live="polite"`: `div` ထဲက error အသစ်ပြောင်းလဲသွားတဲ့အခါ screen reader က user ကို ယဉ်ကျေးစွာ အသိပေးသင့်ပါတယ်။ အကြောင်းအရာ ပြောင်းလဲသွားတဲ့အခါ (ဥပမာ user က error တစ်ခုကို ပြင်လိုက်တဲ့အခါ) screen reader က ဒီအပြောင်းအလဲတွေကို ကြေညာပေးမှာ ဖြစ်ပေမဲ့ user လုပ်နေတာကို အနှောင့်အယှက် မဖြစ်စေဖို့ user ခေတ္တရပ်နားနေချိန် (idle) မှာပဲ ဖတ်ပြပေးပါလိမ့်မယ်။

# လေ့ကျင့်ခန်း: aria labels ထည့်သွင်းခြင်း (Practice: Adding aria labels)

အထက်ပါ ဥပမာကို အသုံးပြုပြီး ကျန်ရှိနေတဲ့ form field တွေမှာ error တွေ ထည့်သွင်းပါ။ Field တစ်ခုခု ကျန်နေခဲ့ရင် form ရဲ့ အောက်ခြေမှာလည်း message တစ်ခု ပြသသင့်ပါတယ်။ UI က အောက်ပါအတိုင်း မြင်တွေ့ရသင့်ပါတယ်:

![Field တစ်ခုချင်းစီအတွက် error message တွေ ပြသနေတဲ့ ငွေတောင်းခံလွှာ (invoice) ဖန်တီးမှု form။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fform-validation-page.png&w=1920&q=75)

အဆင်သင့်ဖြစ်ပြီဆိုရင် aria labels တွေကို မှန်မှန်ကန်ကန် သုံးထားမထား စစ်ဆေးဖို့ `pnpm lint` ကို run လိုက်ပါ။

ကိုယ့်ကိုယ်ကိုယ် စိန်ခေါ်ကြည့်ချင်တယ်ဆိုရင် ဒီအခန်းမှာ လေ့လာခဲ့တဲ့ အသိပညာတွေကို အသုံးချပြီး `edit-form.tsx` component ထဲမှာ form validation ထည့်သွင်းကြည့်ပါ။

လုပ်ဆောင်ဖို့ လိုအပ်တာတွေက:

- `edit-form.tsx` component ထဲမှာ `useActionState` ကို ထည့်သွင်းပါ။
- Zod ဆီက validation error တွေကို ကိုင်တွယ်နိုင်ဖို့ `updateInvoice` action ကို ပြင်ဆင်ပါ။
- Component ထဲမှာ error တွေကို ပြသပြီး အသုံးပြုရလွယ်ကူမှု ပိုကောင်းစေဖို့ aria labels တွေ ထည့်ပါ။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ဖွင့်ကြည့်ပါ:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> **ငွေတောင်းခံလွှာ ပြင်ဆင်တဲ့ Form:**
>
> /app/ui/invoices/edit-form.tsx
>
> ```
> // ...
> import { updateInvoice, State } from '@/app/lib/actions';
> import { useActionState } from 'react';
>  
> export default function EditInvoiceForm({
>   invoice,
>   customers,
> }: {
>   invoice: InvoiceForm;
>   customers: CustomerField[];
> }) {
>   const initialState: State = { message: null, errors: {} };
>   const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);
>   const [state, formAction] = useActionState(updateInvoiceWithId, initialState);
>  
>   return <form action={formAction}>{/* ... */}</form>;
> }
> ```
>
> **Server Action:**
>
> /app/lib/actions.ts
>
> ```
> export async function updateInvoice(
>   id: string,
>   prevState: State,
>   formData: FormData,
> ) {
>   const validatedFields = UpdateInvoice.safeParse({
>     customerId: formData.get('customerId'),
>     amount: formData.get('amount'),
>     status: formData.get('status'),
>   });
>  
>   if (!validatedFields.success) {
>     return {
>       errors: validatedFields.error.flatten().fieldErrors,
>       message: 'Missing Fields. Failed to Update Invoice.',
>     };
>   }
>  
>   const { customerId, amount, status } = validatedFields.data;
>   const amountInCents = amount * 100;
>  
>   try {
>     await sql`
>       UPDATE invoices
>       SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
>       WHERE id = ${id}
>     `;
>   } catch (error) {
>     return { message: 'Database Error: Failed to Update Invoice.' };
>   }
>  
>   revalidatePath('/dashboard/invoices');
>   redirect('/dashboard/invoices');
> }
> ```
