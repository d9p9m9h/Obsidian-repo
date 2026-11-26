---
chapter: 11
title: Mutating Data
title_my: Data ပြောင်းလဲပြင်ဆင်ခြင်း
source: https://nextjs.org/learn/dashboard-app/mutating-data
type: translation
status: draft
---
[အခန်း 11](https://nextjs.org/learn/dashboard-app/mutating-data)

# Data ပြောင်းလဲပြင်ဆင်ခြင်း (Mutating Data)

အရင်အခန်းမှာ URL Search Params နဲ့ Next.js API တွေကို သုံးပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) တို့ကို ထည့်သွင်းတည်ဆောက်ခဲ့ပါတယ်။ Invoices page ပေါ်မှာ ငွေတောင်းခံလွှာ (invoice) တွေကို ဖန်တီးနိုင်၊ ပြင်ဆင်နိုင်၊ ဖျက်ပစ်နိုင်တဲ့ လုပ်ဆောင်ချက်ကို ထပ်ထည့်ပြီး ဆက်လက်လုပ်ဆောင်ကြရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-react-dark.1kumm5o_446uk.svg)

React Server Actions ဆိုတာ ဘာလဲနဲ့ data ကို ပြောင်းလဲပြင်ဆင် (mutate) ရာမှာ အဲဒါတွေကို ဘယ်လို အသုံးပြုရမလဲ။

Form တွေနဲ့ Server Components တွေကို ဘယ်လို တွဲဖက်အသုံးပြုရမလဲ။

Type validation အပါအဝင် မူရင်း (native) `FormData` object နဲ့ အလုပ်လုပ်ခြင်းဆိုင်ရာ အကောင်းဆုံး နည်းလမ်းတွေ (best practices)။

`revalidatePath` API ကို သုံးပြီး client cache ကို ဘယ်လို revalidate လုပ်ရမလဲ။

သီးခြား ID တွေနဲ့ dynamic route segment တွေကို ဘယ်လို ဖန်တီးရမလဲ။

## Server Actions ဆိုတာ ဘာလဲ (What are Server Actions?)

React Server Actions တွေက server ပေါ်မှာ asynchronous code တွေကို တိုက်ရိုက် run နိုင်စေပါတယ်။ Data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့အတွက် API endpoint တွေ သီးသန့် ဖန်တီးနေရတဲ့ လိုအပ်ချက်ကို ဖယ်ရှားပေးပါတယ်။ အဲဒီအစား server ပေါ်မှာ အလုပ်လုပ်ပြီး Client ဒါမှမဟုတ် Server Components တွေကနေ ခေါ်ယူအသုံးပြုနိုင်တဲ့ asynchronous function တွေကိုပဲ ရေးသားရတာ ဖြစ်ပါတယ်။

Web application တွေဟာ ခြိမ်းခြောက်မှုအမျိုးမျိုးရဲ့ တိုက်ခိုက်ခံရနိုင်ခြေ ရှိတာကြောင့် လုံခြုံရေး (security) ဟာ ထိပ်တန်း ဦးစားပေးအချက် ဖြစ်ပါတယ်။ ဒီနေရာမှာ Server Actions တွေက အရေးပါလာတာ ဖြစ်ပါတယ်။ အဲဒါတွေထဲမှာ encrypted closures၊ တင်းကျပ်တဲ့ input စစ်ဆေးမှုတွေ (strict input checks)၊ error message hashing၊ host ကန့်သတ်ချက်တွေ (host restrictions) နဲ့ အခြား feature များစွာ ပါဝင်ပြီး အဲဒါတွေအားလုံး ပူးပေါင်းအလုပ်လုပ်ကာ application ရဲ့ လုံခြုံရေးကို သိသိသာသာ မြှင့်တင်ပေးပါတယ်။

## Server Actions တွေနဲ့ form တွေကို တွဲဖက်အသုံးပြုခြင်း (Using forms with Server Actions)

React မှာ action တွေကို ခေါ်ယူအသုံးပြုဖို့ `<form>` element ထဲက `action` attribute ကို သုံးနိုင်ပါတယ်။ အဲဒီ action က ဖမ်းယူရရှိထားတဲ့ data တွေ ပါဝင်တဲ့ မူရင်း [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData) object ကို အလိုအလျောက် လက်ခံရရှိမှာ ဖြစ်ပါတယ်။

ဥပမာ:

```
// Server Component
export default function Page() {
  // Action
  async function create(formData: FormData) {
    'use server';
 
    // Logic to mutate data...
  }
 
  // Invoke the action using the "action" attribute
  return <form action={create}>...</form>;
}
```

Server Components တွေကနေ Server Actions တွေကို ခေါ်ယူအသုံးပြုတဲ့ form တွေက progressive enhancement ကို ပံ့ပိုးပေးပါတယ်။ Network connection နှေးနေတဲ့အချိန်မျိုးမှာ client ဘက်မှာ JavaScript load မပြီးသေးခင်ကတည်းက အဲဒီ form တွေကို submit လုပ်နိုင်ပါတယ်။

## Next.js နဲ့ Server Actions (Next.js with Server Actions)

Server Actions တွေကို Next.js ရဲ့ [caching](https://nextjs.org/docs/app/building-your-application/caching) စနစ်နဲ့လည်း နက်နက်ရှိုင်းရှိုင်း ချိတ်ဆက်ပေါင်းစပ်ထားပါတယ်။ Server Action ကနေတစ်ဆင့် form တစ်ခုကို submit လုပ်လိုက်တဲ့အခါ အဲဒီ action ကို သုံးပြီး data ကို ပြောင်းလဲပြင်ဆင်နိုင်ရုံသာမက `revalidatePath` နဲ့ `revalidateTag` လို API တွေကို သုံးပြီး သက်ဆိုင်ရာ cache ကိုပါ revalidate လုပ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Server Actions တွေကို အသုံးပြုခြင်းရဲ့ အကျိုးကျေးဇူးတစ်ခုက ဘာလဲ။

A

ပိုမိုကောင်းမွန်တဲ့ SEO။

B

Progressive Enhancement။

C

ပိုမိုမြန်ဆန်တဲ့ Website တွေ။

D

Data Encryption။

ဒါတွေအားလုံး ဘယ်လို အတူတကွ အလုပ်လုပ်ကြသလဲဆိုတာ ကြည့်လိုက်ကြရအောင်!

## ငွေတောင်းခံလွှာတစ်စောင် ဖန်တီးခြင်း (Creating an invoice)

ငွေတောင်းခံလွှာအသစ်တစ်စောင် ဖန်တီးဖို့အတွက် လုပ်ဆောင်ရမယ့် အဆင့်တွေကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

1. User ရဲ့ input တွေကို ဖမ်းယူဖို့ form တစ်ခု ဖန်တီးပါ။
2. Server Action တစ်ခု ဖန်တီးပြီး form ကနေ အဲဒါကို ခေါ်ယူအသုံးပြုပါ။
3. Server Action ထဲမှာ `formData` object ကနေ data တွေကို ထုတ်ယူပါ။
4. Database ထဲ ထည့်သွင်းမယ့် data တွေကို validate လုပ်ပြီး ပြင်ဆင်ပါ။
5. Data တွေကို ထည့်သွင်းပြီး ဖြစ်ပေါ်လာနိုင်တဲ့ error တွေကို ကိုင်တွယ်ဖြေရှင်းပါ။
6. Cache ကို revalidate လုပ်ပြီး user ကို invoices page ဆီ ပြန်လည် redirect လုပ်ပေးပါ။

### 1. Route အသစ်နဲ့ form တစ်ခု ဖန်တီးခြင်း (1. Create a new route and form)

စတင်ဖို့အတွက် `/invoices` folder ထဲမှာ `page.tsx` ဖိုင် (file) တစ်ခုနဲ့ `/create` လို့ခေါ်တဲ့ route segment အသစ်တစ်ခု ထပ်ထည့်ပါ:

![Invoices folder ထဲမှာ ထပ်ဆင့်ထည့်ထားတဲ့ create folder နဲ့ အဲဒီအထဲမှာ page.tsx ဖိုင် ရှိနေပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fcreate-invoice-route.png&w=3840&q=75)

ငွေတောင်းခံလွှာအသစ်တွေ ဖန်တီးဖို့ ဒီ route ကို အသုံးပြုရမှာ ဖြစ်ပါတယ်။ `page.tsx` ဖိုင်ထဲမှာ အောက်ပါ code ကို paste လုပ်ပြီး အချိန်အနည်းငယ်ပေးကာ လေ့လာကြည့်ပါ:

/dashboard/invoices/create/page.tsx

```
import Form from '@/app/ui/invoices/create-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page() {
  const customers = await fetchCustomers();
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Create Invoice',
            href: '/dashboard/invoices/create',
            active: true,
          },
        ]}
      />
      <Form customers={customers} />
    </main>
  );
}
```

ဒီ page က `customers` တွေကို fetch လုပ်ပြီး `<Form>` component ဆီ ပေးပို့တဲ့ Server Component တစ်ခု ဖြစ်ပါတယ်။ အချိန်ကုန်သက်သာအောင် `<Form>` component ကို ကြိုတင်ဖန်တီးပေးထားပြီးသား ဖြစ်ပါတယ်။

`<Form>` component ဆီ သွားကြည့်လိုက်ရင် အဲဒီ form မှာ:

- **customers** စာရင်းပါဝင်တဲ့ `<select>` (dropdown) element တစ်ခု ပါဝင်ပါတယ်။
- **amount** အတွက် `type="number"` ပါတဲ့ `<input>` element တစ်ခု ပါဝင်ပါတယ်။
- status အတွက် `type="radio"` ပါတဲ့ `<input>` element နှစ်ခု ပါဝင်ပါတယ်။
- `type="submit"` ပါတဲ့ button တစ်ခု ပါဝင်ပါတယ်။

[http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create) မှာ အောက်ပါ UI ကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်:

![breadcrumbs နဲ့ form ပါဝင်တဲ့ Create invoices page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fcreate-invoice-page.png&w=1920&q=75)

### 2. Server Action တစ်ခု ဖန်တီးခြင်း (2. Create a Server Action)

ကောင်းပါပြီ၊ အခု form ကို submit လုပ်တဲ့အခါ ခေါ်ယူအသုံးပြုမယ့် Server Action တစ်ခုကို ဖန်တီးကြရအောင်။

`lib/` directory ထဲကို သွားပြီး `actions.ts` လို့ နာမည်ပေးထားတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ ဒီဖိုင်ရဲ့ ထိပ်ဆုံးမှာ React ရဲ့ [`use server`](https://react.dev/reference/react/use-server) directive ကို ထည့်သွင်းပါ:

/app/lib/actions.ts

```
'use server';
```

`'use server'` ကို ထည့်လိုက်ခြင်းအားဖြင့် ဖိုင်ထဲက export လုပ်ထားတဲ့ function တွေအားလုံးကို Server Actions တွေအဖြစ် သတ်မှတ်ပေးလိုက်တာ ဖြစ်ပါတယ်။ အဲဒီနောက် ဒီ server function တွေကို Client နဲ့ Server component တွေထဲမှာ import လုပ်ပြီး အသုံးပြုနိုင်ပါတယ်။ ဒီဖိုင်ထဲမှာ ပါဝင်ပေမယ့် _အသုံးမပြုထားတဲ့_ function တွေကိုတော့ နောက်ဆုံး application bundle ထဲကနေ အလိုအလျောက် ဖယ်ရှားပေးသွားမှာ ဖြစ်ပါတယ်။

Action ထဲမှာ `"use server"` ကို ထည့်ပြီး Server Components တွေထဲမှာလည်း Server Actions တွေကို တိုက်ရိုက် ရေးသားနိုင်ပါတယ်။ ဒါပေမယ့် ဒီသင်ခန်းစာအတွက်တော့ အဲဒါတွေအားလုံးကို သီးခြားဖိုင်တစ်ခုထဲမှာ စနစ်တကျ စုစည်းထားပါမယ်။ Action တွေအတွက် သီးခြားဖိုင်တစ်ခု ထားရှိဖို့ အကြံပြုပါတယ်။

`actions.ts` ဖိုင်ထဲမှာ `formData` ကို လက်ခံတဲ့ async function အသစ်တစ်ခု ဖန်တီးပါ:

/app/lib/actions.ts

```
'use server';
 
export async function createInvoice(formData: FormData) {}
```

အဲဒီနောက် `<Form>` component ထဲမှာ `actions.ts` ဖိုင်ကနေ `createInvoice` ကို import လုပ်ပါ။ `<form>` element မှာ `action` attribute ကို ထည့်ပြီး `createInvoice` action ကို ခေါ်သုံးပါ။

/app/ui/invoices/create-form.tsx

```
import { CustomerField } from '@/app/lib/definitions';
import Link from 'next/link';
import {
  CheckIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/app/ui/button';
import { createInvoice } from '@/app/lib/actions';
 
export default function Form({
  customers,
}: {
  customers: CustomerField[];
}) {
  return (
    <form action={createInvoice}>
      // ...
  )
}
```

> **သိထားသင့်တာ**: HTML မှာဆိုရင် `action` attribute ဆီကို URL လိပ်စာတစ်ခု ထည့်ပေးရပါတယ်။ အဲဒီ URL လိပ်စာဟာ form data တွေကို ပေးပို့ (submit) ရမယ့် ဦးတည်ရာနေရာ (ပုံမှန်အားဖြင့် API endpoint တစ်ခု) ဖြစ်ပါတယ်။
> 
> ဒါပေမယ့် React မှာတော့ `action` attribute ကို အထူး prop တစ်ခုအဖြစ် သတ်မှတ်ထားပါတယ် — ဆိုလိုတာက action တွေကို ခေါ်ယူအသုံးပြုနိုင်အောင် React က အဲဒီအပေါ်မှာ ထပ်ဆင့်တည်ဆောက်ပေးထားတာ ဖြစ်ပါတယ်။
> 
> နောက်ကွယ်မှာ Server Actions တွေက `POST` API endpoint တစ်ခုကို ဖန်တီးပေးပါတယ်။ ဒါကြောင့် Server Actions တွေကို သုံးတဲ့အခါ API endpoint တွေကို ကိုယ်တိုင် ဖန်တီးနေစရာ မလိုတော့တာ ဖြစ်ပါတယ်။

### 3. `formData` ထဲက data တွေကို ထုတ်ယူခြင်း (3. Extract the data from `formData`)

`actions.ts` ဖိုင်ထဲ ပြန်သွားပြီး `formData` ထဲက တန်ဖိုးတွေကို ထုတ်ယူရမှာဖြစ်ပြီး အသုံးပြုနိုင်တဲ့ [method အချို့](https://developer.mozilla.org/en-US/docs/Web/API/FormData) ရှိပါတယ်။ ဒီဥပမာအတွက်တော့ [`.get(name)`](https://developer.mozilla.org/en-US/docs/Web/API/FormData/get) method ကို သုံးကြရအောင်။

/app/lib/actions.ts

```
'use server';
 
export async function createInvoice(formData: FormData) {
  const rawFormData = {
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  };
  // Test it out:
  console.log(rawFormData);
}
```

> **အကြံပြုချက်:** Field တွေ အများကြီးပါတဲ့ form တွေနဲ့ အလုပ်လုပ်နေရတယ်ဆိုရင် JavaScript ရဲ့ [`Object.fromEntries()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries) နဲ့ [`entries()`](https://developer.mozilla.org/en-US/docs/Web/API/FormData/entries) method ကို တွဲသုံးဖို့ စဉ်းစားကြည့်နိုင်ပါတယ်။

အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိမမိ စစ်ဆေးဖို့ form ကို စမ်းသုံးကြည့်ပါ။ Submit လုပ်ပြီးတဲ့အခါ form ထဲမှာ ခုနက ရိုက်ထည့်လိုက်တဲ့ data တွေကို (browser ထဲမှာ မဟုတ်ဘဲ) **terminal** ထဲမှာ log ထုတ်ပြထားတာကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။

အခု data တွေက object ပုံစံ ဖြစ်သွားပြီမို့ အလုပ်လုပ်ရတာ အများကြီး ပိုလွယ်ကူသွားပါပြီ။

### 4. Data တွေကို validate လုပ်ပြီး ပြင်ဆင်ခြင်း (4. Validate and prepare the data)

Form data တွေကို database ဆီ မပို့ခင် မှန်ကန်တဲ့ format နဲ့ မှန်ကန်တဲ့ type တွေ ဖြစ်နေဖို့ သေချာစေချင်မှာ ဖြစ်ပါတယ်။ သင်ခန်းစာရဲ့ အစောပိုင်းအခန်းတွေကနေ မှတ်မိမယ်ဆိုရင် invoices table က data တွေကို အောက်ပါ format အတိုင်း မျှော်လင့်ထားတာ ဖြစ်ပါတယ်:

/app/lib/definitions.ts

```
export type Invoice = {
  id: string; // Will be created on the database
  customer_id: string;
  amount: number; // Stored in cents
  status: 'pending' | 'paid';
  date: string;
};
```

လောလောဆယ် form ကနေ `customer_id`၊ `amount` နဲ့ `status` တို့ကိုပဲ ရရှိထားပါသေးတယ်။

#### Type validation နဲ့ အမျိုးအစား ပြောင်းလဲခြင်း (Type validation and coercion)

Form ကနေ ရလာတဲ့ data တွေက database ထဲမှာ မျှော်လင့်ထားတဲ့ type တွေနဲ့ ကိုက်ညီမှု ရှိမရှိ validate လုပ်ဖို့ အရေးကြီးပါတယ်။ ဥပမာအနေနဲ့ action ထဲမှာ `console.log` တစ်ခု ထည့်ကြည့်မယ်ဆိုရင်:

```
console.log(typeof rawFormData.amount);
```

`amount` ဟာ `number` မဟုတ်ဘဲ `string` type ဖြစ်နေတာကို သတိထားမိပါလိမ့်မယ်။ အဲဒါက `type="number"` ပါတဲ့ `input` element တွေဟာ တကယ်တမ်းမှာ number မဟုတ်ဘဲ string ကိုပဲ ပြန်ထုတ်ပေး (return) တာကြောင့် ဖြစ်ပါတယ်!

Type validation ကို ကိုင်တွယ်ဖြေရှင်းဖို့ ရွေးချယ်စရာ နည်းလမ်းအချို့ ရှိပါတယ်။ Type တွေကို ကိုယ်တိုင် manual validate လုပ်လို့ ရပေမယ့် type validation library တစ်ခုကို သုံးတာက အချိန်နဲ့ အားစိုက်ထုတ်မှုကို သက်သာစေနိုင်ပါတယ်။ ဒီဥပမာအတွက်တော့ ဒီအလုပ်ကို ရိုးရှင်းလွယ်ကူအောင် ကူညီပေးနိုင်တဲ့ TypeScript-first validation library တစ်ခုဖြစ်တဲ့ [Zod](https://zod.dev/) ကို အသုံးပြုသွားပါမယ်။

`actions.ts` ဖိုင်ထဲမှာ Zod ကို import လုပ်ပြီး form object ရဲ့ ပုံစံနဲ့ ကိုက်ညီတဲ့ schema တစ်ခု သတ်မှတ်ပါ။ ဒီ schema က `formData` ကို database ထဲ မသိမ်းဆည်းခင် validate လုပ်ပေးမှာ ဖြစ်ပါတယ်။

/app/lib/actions.ts

```
'use server';
 
import { z } from 'zod';
 
const FormSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  amount: z.coerce.number(),
  status: z.enum(['pending', 'paid']),
  date: z.string(),
});
 
const CreateInvoice = FormSchema.omit({ id: true, date: true });
 
export async function createInvoice(formData: FormData) {
  // ...
}
```

`amount` field ကိုတော့ string ကနေ number အဖြစ် အမျိုးအစား ပြောင်းလဲ (coerce) ပေးဖို့နဲ့ တစ်ပြိုင်နက်တည်းမှာ သူ့ရဲ့ type ကိုပါ validate လုပ်ဖို့ အထူးသတ်မှတ်ထားပါတယ်။

အဲဒီနောက် type တွေကို validate လုပ်ဖို့ `rawFormData` ကို `CreateInvoice` ထဲ ထည့်ပေးနိုင်ပါတယ်:

/app/lib/actions.ts

```
// ...
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
}
```

#### တန်ဖိုးတွေကို cents နဲ့ သိမ်းဆည်းခြင်း (Storing values in cents)

JavaScript ရဲ့ floating-point error တွေကို ဖယ်ရှားဖို့နဲ့ ပိုမိုတိကျမှု ရှိစေဖို့အတွက် ငွေကြေးတန်ဖိုးတွေကို database ထဲမှာ cents ယူနစ်နဲ့ သိမ်းဆည်းထားတာက ပုံမှန်အားဖြင့် ကောင်းမွန်တဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။

Amount ကို cents အဖြစ် ပြောင်းလဲကြရအောင်:

/app/lib/actions.ts

```
// ...
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
}
```

#### ရက်စွဲအသစ်တွေ ဖန်တီးခြင်း (Creating new dates)

နောက်ဆုံးအနေနဲ့ ငွေတောင်းခံလွှာ ဖန်တီးတဲ့ရက်စွဲအတွက် "YYYY-MM-DD" format နဲ့ ရက်စွဲအသစ်တစ်ခု ဖန်တီးကြရအောင်:

/app/lib/actions.ts

```
// ...
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
}
```

### 5. Database ထဲသို့ data ထည့်သွင်းခြင်း (5. Inserting the data into your database)

အခု database အတွက် လိုအပ်တဲ့ တန်ဖိုးတွေအားလုံး ရရှိပြီမို့ ငွေတောင်းခံလွှာအသစ်ကို database ထဲ ထည့်သွင်းဖို့ SQL query တစ်ခု ဖန်တီးပြီး variable တွေကို ထည့်ပေးနိုင်ပါပြီ:

/app/lib/actions.ts

```
import { z } from 'zod';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 
  await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
}
```

လောလောဆယ်မှာတော့ error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း မလုပ်သေးပါဘူး။ ဒီအကြောင်းကို နောက်အခန်းမှာ ဆွေးနွေးသွားပါမယ်။ အခုလောလောဆယ်တော့ နောက်တစ်ဆင့်ကို ဆက်သွားကြရအောင်။

### 6. Revalidate လုပ်ခြင်းနဲ့ redirect လုပ်ခြင်း (6. Revalidate and redirect)

Next.js မှာ user ရဲ့ browser ထဲက route segment တွေကို အချိန်အတိုင်းအတာတစ်ခုအထိ သိမ်းဆည်းထားပေးတဲ့ client-side router cache တစ်ခု ရှိပါတယ်။ ဒီ cache က [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#1-prefetching) နဲ့အတူ server ဆီ ပေးပို့ရတဲ့ request အရေအတွက်ကို လျှော့ချပေးရင်း user တွေအနေနဲ့ route တွေကြားမှာ မြန်မြန်ဆန်ဆန် ကူးပြောင်းသွားလာနိုင်အောင် စွမ်းဆောင်ပေးပါတယ်။

Invoices route မှာ ပြသထားတဲ့ data တွေကို update လုပ်နေတာ ဖြစ်တဲ့အတွက် ဒီ cache ကို ရှင်းလင်းပြီး server ဆီ request အသစ်တစ်ခု ပို့ခိုင်း (trigger) ချင်မှာ ဖြစ်ပါတယ်။ ဒါကို Next.js က [`revalidatePath`](https://nextjs.org/docs/app/api-reference/functions/revalidatePath) function နဲ့ လုပ်ဆောင်နိုင်ပါတယ်:

/app/lib/actions.ts

```
'use server';
 
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export async function createInvoice(formData: FormData) {
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
 
  await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
 
  revalidatePath('/dashboard/invoices');
}
```

Database ကို update လုပ်ပြီးတာနဲ့ `/dashboard/invoices` path ကို revalidate လုပ်သွားမှာဖြစ်ပြီး server ကနေ data အသစ်တွေကို ပြန်လည် fetch လုပ်ပေးမှာ ဖြစ်ပါတယ်။

ဒီအချိန်မှာ user ကို `/dashboard/invoices` page ဆီ ပြန်လည် redirect လုပ်ပေးချင်မှာလည်း ဖြစ်ပါတယ်။ ဒါကို Next.js က [`redirect`](https://nextjs.org/docs/app/api-reference/functions/redirect) function နဲ့ လုပ်ဆောင်နိုင်ပါတယ်:

/app/lib/actions.ts

```
'use server';
 
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export async function createInvoice(formData: FormData) {
  // ...
 
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}
```

ဂုဏ်ယူပါတယ်! ပထမဆုံး Server Action ကို အောင်မြင်စွာ တည်ဆောက်ပြီးသွားပါပြီ။ ငွေတောင်းခံလွှာအသစ်တစ်စောင် ထပ်ထည့်ပြီး စမ်းသပ်ကြည့်ပါ၊ အားလုံး မှန်မှန်ကန်ကန် အလုပ်လုပ်တယ်ဆိုရင်:

1. Submit လုပ်လိုက်တဲ့အခါ `/dashboard/invoices` route ဆီကို redirect လုပ်သွားသင့်ပါတယ်။
2. ငွေတောင်းခံလွှာအသစ်ကို table ရဲ့ ထိပ်ဆုံးမှာ မြင်တွေ့ရသင့်ပါတယ်။

## ငွေတောင်းခံလွှာတစ်စောင်ကို update လုပ်ခြင်း (Updating an invoice)

ငွေတောင်းခံလွှာ update လုပ်တဲ့ form ဟာ ငွေတောင်းခံလွှာ ဖန်တီးတဲ့ form နဲ့ ဆင်တူပေမယ့် database ထဲက record ကို update လုပ်ဖို့အတွက် ငွေတောင်းခံလွှာရဲ့ `id` ကို ထည့်ပေးရမှာကတော့ ကွဲပြားပါတယ်။ ငွေတောင်းခံလွှာ `id` ကို ဘယ်လို ရယူပြီး ထည့်ပေးရမလဲဆိုတာ ကြည့်ကြရအောင်။

ငွေတောင်းခံလွှာတစ်စောင်ကို update လုပ်ဖို့အတွက် လုပ်ဆောင်ရမယ့် အဆင့်တွေကတော့:

1. ငွေတောင်းခံလွှာ `id` နဲ့ dynamic route segment အသစ်တစ်ခု ဖန်တီးပါ။
2. Page params ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူပါ။
3. Database ထဲက သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ပါ။
4. ငွေတောင်းခံလွှာ data တွေနဲ့ form ထဲမှာ ကြိုတင်ဖြည့်သွင်း (pre-populate) ထားပါ။
5. Database ထဲက ငွေတောင်းခံလွှာ data တွေကို update လုပ်ပါ။

### 1. ငွေတောင်းခံလွှာ `id` နဲ့ Dynamic Route Segment တစ်ခု ဖန်တီးခြင်း (1. Create a Dynamic Route Segment with the invoice `id`)

Segment နာမည် အတိအကျကို ကြိုမသိထားဘဲ data အပေါ် အခြေခံပြီး route တွေ ဖန်တီးချင်တဲ့အခါ Next.js က [Dynamic Route Segments](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes) တွေကို ဖန်တီးခွင့်ပေးထားပါတယ်။ အဲဒါတွေက blog post ခေါင်းစဉ်တွေ၊ product page တွေ စသည်ဖြင့် ဖြစ်နိုင်ပါတယ်။ Folder နာမည်ကို လေးထောင့်ကွင်း (square brackets) ထဲ ထည့်ရေးခြင်းအားဖြင့် dynamic route segment တွေကို ဖန်တီးနိုင်ပါတယ်။ ဥပမာအနေနဲ့ `[id]`၊ `[post]` ဒါမှမဟုတ် `[slug]` တို့ ဖြစ်ပါတယ်။

`/invoices` folder ထဲမှာ `[id]` လို့ခေါ်တဲ့ dynamic route အသစ်တစ်ခု ဖန်တီးပြီး အဲဒီအထဲမှာ `page.tsx` ဖိုင်ပါတဲ့ `edit` လို့ခေါ်တဲ့ route အသစ်တစ်ခု ထပ်ဖန်တီးပါ။ ဖိုင်ဖွဲ့စည်းပုံ (file structure) က အောက်ပါအတိုင်း ဖြစ်သင့်ပါတယ်:

![Invoices folder ထဲမှာ ထပ်ဆင့်ထည့်ထားတဲ့ [id] folder နဲ့ အဲဒီအထဲမှာ edit folder ရှိနေပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fedit-invoice-route.png&w=3840&q=75)

`<Table>` component ထဲမှာ table record တွေကနေ ငွေတောင်းခံလွှာရဲ့ `id` ကို လက်ခံရယူတဲ့ `<UpdateInvoice />` button တစ်ခု ရှိနေတာကို သတိထားမိပါလိမ့်မယ်။

/app/ui/invoices/table.tsx

```
export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  return (
    // ...
    <td className="flex justify-end gap-2 whitespace-nowrap px-6 py-4 text-sm">
      <UpdateInvoice id={invoice.id} />
      <DeleteInvoice id={invoice.id} />
    </td>
    // ...
  );
}
```

`<UpdateInvoice />` component ဆီ သွားပြီး `id` prop ကို လက်ခံနိုင်အောင် `Link` ရဲ့ `href` ကို update လုပ်ပါ။ Dynamic route segment တစ်ခုဆီ ချိတ်ဆက်ဖို့ template literals တွေကို သုံးနိုင်ပါတယ်:

/app/ui/invoices/buttons.tsx

```
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
 
// ...
 
export function UpdateInvoice({ id }: { id: string }) {
  return (
    <Link
      href={`/dashboard/invoices/${id}/edit`}
      className="rounded-md border p-2 hover:bg-gray-100"
    >
      <PencilIcon className="w-5" />
    </Link>
  );
}
```

### 2. Page `params` ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူခြင်း (2. Read the invoice `id` from page `params`)

`<Page>` component ဆီ ပြန်သွားပြီး အောက်ပါ code ကို paste လုပ်ပါ:

/app/dashboard/invoices/[id]/edit/page.tsx

```
import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page() {
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Edit Invoice',
            href: `/dashboard/invoices/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form invoice={invoice} customers={customers} />
    </main>
  );
}
```

(`edit-form.tsx` ဖိုင်ကနေ) မတူညီတဲ့ form တစ်ခုကို import လုပ်ထားတာကလွဲရင် `/create` ငွေတောင်းခံလွှာ page နဲ့ ဆင်တူနေတာကို သတိထားမိပါလိမ့်မယ်။ ဒီ form ထဲမှာ customer ရဲ့ နာမည်၊ ငွေတောင်းခံလွှာ ပမာဏနဲ့ status တို့အတွက် `defaultValue` နဲ့ **ကြိုတင်ဖြည့်သွင်းထား**သင့်ပါတယ်။ Form field တွေကို ကြိုတင်ဖြည့်သွင်းဖို့ `id` ကို သုံးပြီး သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ဖို့ လိုအပ်ပါတယ်။

`searchParams` အပြင် page component တွေက `id` ကို ရယူအသုံးပြုနိုင်တဲ့ `params` လို့ခေါ်တဲ့ prop တစ်ခုကိုလည်း လက်ခံပါတယ်။ `<Page>` component ကို အဲဒီ prop လက်ခံနိုင်အောင် update လုပ်ပါ:

/app/dashboard/invoices/[id]/edit/page.tsx

```
import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomers } from '@/app/lib/data';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  // ...
}
```

### 3. သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ခြင်း (3. Fetch the specific invoice)

အဲဒီနောက်:

- `fetchInvoiceById` လို့ခေါ်တဲ့ function အသစ်တစ်ခုကို import လုပ်ပြီး `id` ကို argument တစ်ခုအဖြစ် ထည့်ပေးပါ။
- Dropdown အတွက် customer နာမည်တွေကို fetch လုပ်ဖို့ `fetchCustomers` ကို import လုပ်ပါ။

ငွေတောင်းခံလွှာနဲ့ customer တွေ နှစ်ခုစလုံးကို တစ်ပြိုင်နက်တည်း (in parallel) fetch လုပ်ဖို့ `Promise.all` ကို သုံးနိုင်ပါတယ်:

/dashboard/invoices/[id]/edit/page.tsx

```
import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchInvoiceById, fetchCustomers } from '@/app/lib/data';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);
  // ...
}
```

`invoice` ဟာ `undefined` ဖြစ်နိုင်ခြေ ရှိနေတာကြောင့် terminal ထဲမှာ `invoice` prop အတွက် ယာယီ TypeScript error တစ်ခုကို မြင်တွေ့ရပါလိမ့်မယ်။ လောလောဆယ် ဒါကို စိတ်မပူပါနဲ့၊ နောက်အခန်းမှာ error handling ထည့်သွင်းတဲ့အခါ ဖြေရှင်းသွားမှာ ဖြစ်ပါတယ်။

ကောင်းပါပြီ! အခု အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်ပြီးမပြီး စမ်းသပ်ကြည့်ကြရအောင်။ [http://localhost:3000/dashboard/invoices](http://localhost:3000/dashboard/invoices) ဆီ သွားပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင် (edit) ဖို့ ခဲတံ (Pencil) icon ပေါ် click နှိပ်ပါ။ Page ပြောင်းသွားပြီးတဲ့နောက် ငွေတောင်းခံလွှာ အသေးစိတ်အချက်အလက်တွေနဲ့ ကြိုတင်ဖြည့်သွင်းထားတဲ့ form တစ်ခုကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်:

![breadcrumbs နဲ့ form ပါဝင်တဲ့ Edit invoices page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fedit-invoice-page.png&w=1920&q=75)

URL လိပ်စာဟာလည်း အခုလို `id` တစ်ခုနဲ့ update ဖြစ်သွားသင့်ပါတယ်: `http://localhost:3000/dashboard/invoice/uuid/edit`

> **UUID တွေ vs. Auto-incrementing Key တွေ**
> 
> တစ်ခုချင်းတိုးသွားတဲ့ key တွေ (ဥပမာ 1၊ 2၊ 3 စသည်ဖြင့်) အစား UUID တွေကို အသုံးပြုထားပါတယ်။ ဒီလိုသုံးတာက URL ကို ပိုရှည်စေပေမယ့် UUID တွေက ID ချင်း ထပ်တာ (ID collision) ဖြစ်နိုင်ခြေကို ဖယ်ရှားပေးပြီး တစ်ကမ္ဘာလုံးအတိုင်းအတာနဲ့ တစ်ခုတည်းသာ ရှိစေ (globally unique) တဲ့အပြင် enumeration attack တွေ ဖြစ်နိုင်ခြေကိုပါ လျှော့ချပေးတာမို့ database အကြီးစားတွေအတွက် အသင့်တော်ဆုံး ဖြစ်စေပါတယ်။
> 
> ဒါပေမယ့် ပိုမိုသပ်ရပ်ရှင်းလင်းတဲ့ URL တွေကို ပိုနှစ်သက်တယ်ဆိုရင်တော့ auto-incrementing key တွေကို သုံးဖို့ ပိုကြိုက်ကောင်း ကြိုက်နိုင်ပါတယ်။

### 4. Server Action ဆီ `id` ထည့်ပေးခြင်း (4. Pass the `id` to the Server Action)

နောက်ဆုံးအနေနဲ့ database ထဲက မှန်ကန်တဲ့ record ကို update လုပ်နိုင်ဖို့ Server Action ဆီ `id` ကို ထည့်ပေးချင်မှာ ဖြစ်ပါတယ်။ အခုလိုမျိုး `id` ကို argument အဖြစ် **ထည့်ပေးလို့ မရပါဘူး**:

/app/ui/invoices/edit-form.tsx

```
// Passing an id as argument won't work
<form action={updateInvoice(id)}>
```

အဲဒီအစား JS ရဲ့ `bind` ကို သုံးပြီး Server Action ဆီ `id` ကို ထည့်ပေးနိုင်ပါတယ်။ ဒါက Server Action ဆီ ထည့်ပေးလိုက်တဲ့ ဘယ်တန်ဖိုးကိုမဆို encode လုပ်ပေးထားမှာ သေချာစေပါတယ်။

/app/ui/invoices/edit-form.tsx

```
// ...
import { updateInvoice } from '@/app/lib/actions';
 
export default function EditInvoiceForm({
  invoice,
  customers,
}: {
  invoice: InvoiceForm;
  customers: CustomerField[];
}) {
  const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);
 
  return <form action={updateInvoiceWithId}>{/* ... */}</form>;
}
```

> **မှတ်ချက်:** Form ထဲမှာ hidden input field တစ်ခု သုံးတာလည်း အလုပ်ဖြစ်ပါတယ် (ဥပမာ `<input type="hidden" name="id" value={invoice.id} />`)။ ဒါပေမယ့် အဲဒီတန်ဖိုးတွေက HTML source ထဲမှာ စာသားအပြည့်အစုံအတိုင်း ပေါ်နေမှာဖြစ်လို့ အရေးကြီးတဲ့ လျှို့ဝှက် data (sensitive data) တွေအတွက်တော့ မသင့်တော်ပါဘူး။

အဲဒီနောက် `actions.ts` ဖိုင်ထဲမှာ `updateInvoice` ဆိုတဲ့ action အသစ်တစ်ခု ဖန်တီးပါ:

/app/lib/actions.ts

```
// Use Zod to update the expected types
const UpdateInvoice = FormSchema.omit({ id: true, date: true });
 
// ...
 
export async function updateInvoice(id: string, formData: FormData) {
  const { customerId, amount, status } = UpdateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
 
  const amountInCents = amount * 100;
 
  await sql`
    UPDATE invoices
    SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
    WHERE id = ${id}
  `;
 
  revalidatePath('/dashboard/invoices');
  redirect('/dashboard/invoices');
}
```

`createInvoice` action နဲ့ ဆင်တူစွာပဲ ဒီနေရာမှာ:

1. `formData` ကနေ data တွေကို ထုတ်ယူနေပါတယ်။
2. Zod နဲ့ type တွေကို validate လုပ်နေပါတယ်။
3. Amount ကို cents အဖြစ် ပြောင်းလဲနေပါတယ်။
4. SQL query ဆီ variable တွေကို ထည့်ပေးနေပါတယ်။
5. Client cache ကို ရှင်းလင်းပြီး server request အသစ်တစ်ခု ပို့ဖို့ `revalidatePath` ကို ခေါ်သုံးနေပါတယ်။
6. User ကို invoices page ဆီ redirect လုပ်ပေးဖို့ `redirect` ကို ခေါ်သုံးနေပါတယ်။

ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင် (edit) ပြီး စမ်းသပ်ကြည့်ပါ။ Form ကို submit လုပ်ပြီးတဲ့အခါ invoices page ဆီ redirect လုပ်သွားသင့်ပြီး အဲဒီငွေတောင်းခံလွှာလည်း update ဖြစ်သွားသင့်ပါတယ်။

## ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ခြင်း (Deleting an invoice)

Server Action တစ်ခုကို သုံးပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ဖို့အတွက် delete button ကို `<form>` element တစ်ခုနဲ့ အုပ်ထား (wrap) ပြီး `bind` ကို သုံးကာ Server Action ဆီ `id` ကို ထည့်ပေးပါ:

/app/ui/invoices/buttons.tsx

```
import { deleteInvoice } from '@/app/lib/actions';
 
// ...
 
export function DeleteInvoice({ id }: { id: string }) {
  const deleteInvoiceWithId = deleteInvoice.bind(null, id);
 
  return (
    <form action={deleteInvoiceWithId}>
      <button type="submit" className="rounded-md border p-2 hover:bg-gray-100">
        <span className="sr-only">Delete</span>
        <TrashIcon className="w-4" />
      </button>
    </form>
  );
}
```

`actions.ts` ဖိုင်ထဲမှာ `deleteInvoice` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါ။

/app/lib/actions.ts

```
export async function deleteInvoice(id: string) {
  await sql`DELETE FROM invoices WHERE id = ${id}`;
  revalidatePath('/dashboard/invoices');
}
```

ဒီ action ကို `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာဖြစ်တဲ့အတွက် `redirect` ကို ခေါ်စရာ မလိုပါဘူး။ `revalidatePath` ကို ခေါ်လိုက်တာက server request အသစ်တစ်ခုကို စတင် (trigger) စေပြီး table ကို re-render လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

## ထပ်ဆင့်ဖတ်ရန် (Further reading)

ဒီအခန်းမှာ data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့ Server Actions တွေကို ဘယ်လို အသုံးပြုရမလဲဆိုတာ လေ့လာခဲ့ရပါတယ်။ ဒါ့အပြင် Next.js cache ကို revalidate လုပ်ဖို့ `revalidatePath` API နဲ့ user ကို page အသစ်တစ်ခုဆီ redirect လုပ်ဖို့ `redirect` ကို ဘယ်လို သုံးရမလဲဆိုတာကိုပါ လေ့လာခဲ့ရပါတယ်။

ထပ်ဆင့် လေ့လာမှုအနေနဲ့ [Server Actions တွေနဲ့ လုံခြုံရေး](https://nextjs.org/blog/security-nextjs-server-components-actions) အကြောင်းကိုလည်း ဆက်လက်ဖတ်ရှုနိုင်ပါတယ်။
