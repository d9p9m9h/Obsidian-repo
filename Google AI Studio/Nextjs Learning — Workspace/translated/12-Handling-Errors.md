---
chapter: 12
title: Handling Errors
title_my: Error များကို ကိုင်တွယ်ဖြေရှင်းခြင်း
source: https://nextjs.org/learn/dashboard-app/error-handling
type: translation
status: draft
glossary: "_glossary@2"
---
[အခန်း 12](https://nextjs.org/learn/dashboard-app/error-handling)

# Error များကို ကိုင်တွယ်ဖြေရှင်းခြင်း (Handling Errors)

ပြီးခဲ့တဲ့ အခန်းမှာ Server Actions တွေကို သုံးပြီး data ကို ဘယ်လို ပြောင်းလဲပြင်ဆင် (mutate) လုပ်ရမလဲဆိုတာ လေ့လာခဲ့ပြီးပါပြီ။ JavaScript ရဲ့ `try/catch` statement တွေနဲ့ uncaught exception တွေအတွက် Next.js API တွေကို သုံးပြီး error တွေကို _အဆင်ပြေချောမွေ့စွာ_ ဘယ်လို ကိုင်တွယ်ဖြေရှင်းနိုင်မလဲဆိုတာ ကြည့်လိုက်ကြရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

route segment တွေထဲက error တွေကို ဖမ်းယူဖို့နဲ့ user ဆီ fallback UI ပြသဖို့ အထူး `error.tsx` ဖိုင် (file) ကို ဘယ်လို အသုံးပြုရမလဲ။

404 error တွေ (မရှိတဲ့ resource တွေအတွက်) ကို ကိုင်တွယ်ဖြေရှင်းဖို့ `notFound` function နဲ့ `not-found` ဖိုင်ကို ဘယ်လို အသုံးပြုရမလဲ။

## Server Actions တွေထဲ `try/catch` ထည့်သွင်းခြင်း (Adding `try/catch` to Server Actions)

ပထမဆုံးအနေနဲ့ error တွေကို အဆင်ပြေချောမွေ့စွာ ကိုင်တွယ်ဖြေရှင်းနိုင်စေဖို့ Server Actions တွေထဲမှာ JavaScript ရဲ့ `try/catch` statement တွေကို ထည့်သွင်းလိုက်ကြရအောင်။

ဒါကို ဘယ်လိုလုပ်ရမလဲ သိပြီးသားဆိုရင် Server Actions တွေကို update လုပ်ဖို့ မိနစ်အနည်းငယ် အချိန်ပေးလိုက်ပါ၊ ဒါမှမဟုတ် အောက်က code ကို ကူးယူအသုံးပြုနိုင်ပါတယ်:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/lib/actions.ts
> ```
> export async function createInvoice(formData: FormData) {
>   const { customerId, amount, status } = CreateInvoice.parse({
>     customerId: formData.get('customerId'),
>     amount: formData.get('amount'),
>     status: formData.get('status'),
>   });
>  
>   const amountInCents = amount * 100;
>   const date = new Date().toISOString().split('T')[0];
>  
>   try {
>     await sql`
>       INSERT INTO invoices (customer_id, amount, status, date)
>       VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
>     `;
>   } catch (error) {
>     // We'll also log the error to the console for now
>     console.error(error);
>     return {
>       message: 'Database Error: Failed to Create Invoice.',
>     };
>   }
>  
>   revalidatePath('/dashboard/invoices');
>   redirect('/dashboard/invoices');
> }
> ```
> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/lib/actions.ts
> ```
> export async function updateInvoice(id: string, formData: FormData) {
>   const { customerId, amount, status } = UpdateInvoice.parse({
>     customerId: formData.get('customerId'),
>     amount: formData.get('amount'),
>     status: formData.get('status'),
>   });
>  
>   const amountInCents = amount * 100;
>  
>   try {
>     await sql`
>         UPDATE invoices
>         SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
>         WHERE id = ${id}
>       `;
>   } catch (error) {
>     // We'll also log the error to the console for now
>     console.error(error);
>     return { message: 'Database Error: Failed to Update Invoice.' };
>   }
>  
>   revalidatePath('/dashboard/invoices');
>   redirect('/dashboard/invoices');
> }
> ```

`redirect` ကို `try/catch` block ရဲ့ အပြင်ဘက်မှာ ဘယ်လို ခေါ်ဆိုထားသလဲဆိုတာ သတိပြုကြည့်ပါ။ ဘာလို့လဲဆိုတော့ `redirect` က error တစ်ခုကို throw လုပ်ပြီး အလုပ်လုပ်တာကြောင့် အဲဒီ error ကို `catch` block က ဖမ်းယူမိသွားနိုင်လို့ ဖြစ်ပါတယ်။ ဒါကို ရှောင်ရှားဖို့ `try/catch` **နောက်မှာ** `redirect` ကို ခေါ်ဆိုနိုင်ပါတယ်။ `try` အောင်မြင်မှသာ `redirect` ဆီကို ရောက်ရှိနိုင်မှာ ဖြစ်ပါတယ်။

database ပြဿနာကို ဖမ်းယူပြီး Server Action ကနေ အသုံးဝင်တဲ့ message တစ်ခု ပြန်ပို့ပေးခြင်းအားဖြင့် ဒီ error တွေကို အဆင်ပြေချောမွေ့စွာ ကိုင်တွယ်ဖြေရှင်းနေတာ ဖြစ်ပါတယ်။

action ထဲမှာ uncaught exception တစ်ခု ရှိလာရင် ဘာဖြစ်သွားမလဲ။ ဒါကို error တစ်ခု ကိုယ်တိုင် throw လုပ်ပြီး simulate လုပ်ကြည့်နိုင်ပါတယ်။ ဥပမာအနေနဲ့ `deleteInvoice` action ထဲက function ရဲ့ ထိပ်ဆုံးမှာ error တစ်ခု throw လုပ်ကြည့်ပါ:

/app/lib/actions.ts

```
export async function deleteInvoice(id: string) {
  throw new Error('Failed to Delete Invoice');
 
  // Unreachable code block
  await sql`DELETE FROM invoices WHERE id = ${id}`;
  revalidatePath('/dashboard/invoices');
}
```

ငွေတောင်းခံလွှာ (invoice) တစ်ခုကို ဖျက်ဖို့ ကြိုးစားတဲ့အခါ localhost ပေါ်မှာ error ကို မြင်ရပါလိမ့်မယ်။ production ကို သွားတဲ့အခါကျရင်တော့ မမျှော်လင့်ထားတဲ့ အရာတစ်ခုခု ဖြစ်ပွားချိန်မှာ user ကို message တစ်ခု ပိုပြီး အဆင်ပြေချောမွေ့စွာ ပြသချင်မှာပါ။

ဒီနေရာမှာ Next.js ရဲ့ [`error.tsx`](https://nextjs.org/docs/app/api-reference/file-conventions/error) ဖိုင်က အသုံးဝင်လာတာ ဖြစ်ပါတယ်။ စမ်းသပ်ပြီးတဲ့နောက်နဲ့ နောက်အပိုင်းကို မကူးပြောင်းခင်မှာ ကိုယ်တိုင် ထပ်ထည့်ထားတဲ့ ဒီ error ကို ပြန်ဖယ်ရှားဖို့ သေချာအောင် လုပ်ပါ။

## `error.tsx` နဲ့ error အားလုံးကို ကိုင်တွယ်ဖြေရှင်းခြင်း (Handling all errors with `error.tsx`)

`error.tsx` ဖိုင်ကို route segment တစ်ခုအတွက် UI boundary တစ်ခု သတ်မှတ်ဖို့ အသုံးပြုနိုင်ပါတယ်။ ဒါက မမျှော်လင့်ထားတဲ့ error တွေအတွက် **catch-all** တစ်ခုအဖြစ် လုပ်ဆောင်ပေးပြီး user တွေဆီ fallback UI တစ်ခု ပြသနိုင်စေပါတယ်။

`/dashboard/invoices` folder ထဲမှာ `error.tsx` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပြီး အောက်က code ကို ကူးထည့်လိုက်ပါ:

/dashboard/invoices/error.tsx

```
'use client';
 
import { useEffect } from 'react';
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error(error);
  }, [error]);
 
  return (
    <main className="flex h-full flex-col items-center justify-center">
      <h2 className="text-center">Something went wrong!</h2>
      <button
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
        onClick={
          // Attempt to recover by trying to re-render the invoices route
          () => reset()
        }
      >
        Try again
      </button>
    </main>
  );
}
```

အထက်က code နဲ့ပတ်သက်ပြီး သတိပြုမိမယ့် အချက်အနည်းငယ် ရှိပါတယ်:

- **"use client"** - `error.tsx` က Client Component တစ်ခု ဖြစ်ဖို့ လိုအပ်ပါတယ်။
- ဒါက prop နှစ်ခုကို လက်ခံပါတယ်:
    - `error`: ဒီ object က JavaScript ရဲ့ မူရင်း [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error) object ရဲ့ instance တစ်ခု ဖြစ်ပါတယ်။
    - `reset`: ဒါက error boundary ကို reset လုပ်ဖို့ function တစ်ခု ဖြစ်ပါတယ်။ လုပ်ဆောင်တဲ့အခါ ဒီ function က route segment ကို re-render လုပ်ဖို့ ကြိုးစားပါလိမ့်မယ်။

ငွေတောင်းခံလွှာတစ်ခုကို ထပ်ပြီး ဖျက်ဖို့ ကြိုးစားတဲ့အခါ အောက်ပါ UI ကို မြင်ရပါလိမ့်မယ်:

![လက်ခံတဲ့ prop တွေကို ပြသနေတဲ့ error.tsx ဖိုင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Ferror-page.png&w=1920&q=75)

## `notFound` function နဲ့ 404 error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း (Handling 404 errors with the `notFound` function)

error တွေကို အဆင်ပြေချောမွေ့စွာ ကိုင်တွယ်ဖြေရှင်းနိုင်တဲ့ နောက်ထပ်နည်းလမ်းတစ်ခုကတော့ `notFound` function ကို အသုံးပြုခြင်း ဖြစ်ပါတယ်။ `error.tsx` က uncaught exception တွေကို ဖမ်းယူရာမှာ အသုံးဝင်ပေမဲ့ `notFound` ကိုတော့ မရှိတဲ့ resource တစ်ခုကို fetch လုပ်ဖို့ ကြိုးစားတဲ့အခါ အသုံးပြုနိုင်ပါတယ်။

ဥပမာအနေနဲ့ [http://localhost:3000/dashboard/invoices/2e94d1ed-d220-449f-9f11-f0bbceed9645/edit](http://localhost:3000/dashboard/invoices/2e94d1ed-d220-449f-9f11-f0bbceed9645/edit) ကို ဝင်ကြည့်ပါ။

ဒါက database ထဲမှာ မရှိတဲ့ UUID အတုတစ်ခု ဖြစ်ပါတယ်။

`error.tsx` ကို သတ်မှတ်ထားတဲ့ `/invoices` ရဲ့ child route တစ်ခု ဖြစ်တာကြောင့် `error.tsx` ချက်ချင်း အလုပ်လုပ်သွားတာကို မြင်ရပါလိမ့်မယ်။

ဒါပေမဲ့ ပိုပြီး တိတိကျကျ ဖော်ပြချင်တယ်ဆိုရင်တော့ user ဝင်ရောက်ကြည့်ရှုဖို့ ကြိုးစားနေတဲ့ resource ကို ရှာမတွေ့ကြောင်း ပြောပြဖို့ 404 error တစ်ခု ပြသနိုင်ပါတယ်။

`data.ts` ထဲက `fetchInvoiceById` function ထဲကို သွားပြီး ပြန်ရလာတဲ့ `invoice` အတွက် console log တစ်ခု ထည့်ကြည့်ခြင်းအားဖြင့် အဲဒီ resource ကို ရှာမတွေ့ကြောင်း အတည်ပြုနိုင်ပါတယ်:

/app/lib/data.ts

```
export async function fetchInvoiceById(id: string) {
  try {
    // ...
 
    console.log(invoice); // Invoice is an empty array []
    return invoice[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoice.');
  }
}
```

database ထဲမှာ အဲဒီ ငွေတောင်းခံလွှာ မရှိဘူးဆိုတာ သိသွားပြီဖြစ်လို့ အဲဒါကို ကိုင်တွယ်ဖြေရှင်းဖို့ `notFound` ကို အသုံးပြုကြရအောင်။ `/dashboard/invoices/[id]/edit/page.tsx` ဖိုင်ဆီကို သွားပြီး `'next/navigation'` ကနေ `{ notFound }` ကို import လုပ်ပါ။

ပြီးရင် ငွေတောင်းခံလွှာ မရှိခဲ့ရင် `notFound` ကို ခေါ်ဆိုဖို့ conditional တစ်ခုကို အသုံးပြုနိုင်ပါတယ်:

/dashboard/invoices/[id]/edit/page.tsx

```
import { fetchInvoiceById, fetchCustomers } from '@/app/lib/data';
import { notFound } from 'next/navigation';
 
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);
 
  if (!invoice) {
    notFound();
  }
 
  // ...
}
```

ပြီးနောက် user ကို error UI ပြသဖို့ `/edit` folder ထဲမှာ `not-found.tsx` ဖိုင်တစ်ခု ဖန်တီးပါ။

![edit folder ထဲက not-found.tsx ဖိုင်](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fnot-found-file.png&w=3840&q=75)

`not-found.tsx` ဖိုင်ထဲမှာ အောက်က code ကို ကူးထည့်လိုက်ပါ:

/dashboard/invoices/[id]/edit/not-found.tsx

```
import Link from 'next/link';
import { FaceFrownIcon } from '@heroicons/react/24/outline';
 
export default function NotFound() {
  return (
    <main className="flex h-full flex-col items-center justify-center gap-2">
      <FaceFrownIcon className="w-10 text-gray-400" />
      <h2 className="text-xl font-semibold">404 Not Found</h2>
      <p>Could not find the requested invoice.</p>
      <Link
        href="/dashboard/invoices"
        className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
      >
        Go Back
      </Link>
    </main>
  );
}
```

route ကို refresh လုပ်လိုက်ပါ၊ အခုဆိုရင် အောက်ပါ UI ကို မြင်ရပါလိမ့်မယ်:

![404 Not Found စာမျက်နှာ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2F404-not-found-page.png&w=1920&q=75)

ဒါက မှတ်သားထားသင့်တဲ့ အချက်တစ်ခုပါ၊ `notFound` က `error.tsx` ထက် ဦးစားပေး အလုပ်လုပ်မှာ ဖြစ်လို့ ပိုပြီး တိကျတဲ့ error တွေကို ကိုင်တွယ်ဖြေရှင်းချင်တဲ့အခါ အဲဒါကို ယူသုံးနိုင်ပါတယ်!

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Next.js ထဲက ဘယ်ဖိုင်က route segment တွေထဲက မမျှော်လင့်ထားတဲ့ error တွေအတွက် catch-all တစ်ခုအဖြစ် လုပ်ဆောင်ပေးသလဲ။

A

404.tsx

B

not-found.tsx

C

error.tsx

D

catch-all.tsx

## ထပ်ဆင့်ဖတ်ရန် (Further reading)

Next.js ထဲက error handling အကြောင်း ပိုမိုလေ့လာဖို့ အောက်ပါ documentation တွေကို ကြည့်ရှုနိုင်ပါတယ်:

- [Error Handling](https://nextjs.org/docs/app/building-your-application/routing/error-handling)
- [`error.js` API ကိုးကားချက် (API Reference)](https://nextjs.org/docs/app/api-reference/file-conventions/error)
- [`notFound()` API ကိုးကားချက်](https://nextjs.org/docs/app/api-reference/functions/not-found)
- [`not-found.js` API ကိုးကားချက်](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)
