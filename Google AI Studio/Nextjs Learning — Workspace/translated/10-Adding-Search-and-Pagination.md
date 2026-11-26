---
chapter: 10
title: Adding Search and Pagination
title_my: ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း
source: https://nextjs.org/learn/dashboard-app/adding-search-and-pagination
type: translation
status: draft
---
[အခန်း 10](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination)

# ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း (Adding Search and Pagination)

ပြီးခဲ့တဲ့ အခန်းမှာ dashboard ရဲ့ ကနဦး loading စွမ်းဆောင်ရည် (performance) ကို streaming နဲ့ ပိုကောင်းအောင် ပြုလုပ်ခဲ့ပြီးပါပြီ။ အခု `/invoices` page ကို ဆက်သွားပြီး ရှာဖွေမှု (search) နဲ့ စာမျက်နှာခွဲပြသမှု (pagination) ကို ဘယ်လို ထည့်သွင်းမလဲဆိုတာ လေ့လာကြပါမယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

Next.js API တွေဖြစ်တဲ့ `useSearchParams`၊ `usePathname` နဲ့ `useRouter` တို့ကို ဘယ်လို အသုံးပြုမလဲဆိုတာ လေ့လာပါမယ်။

URL search params ကို သုံးပြီး ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို တည်ဆောက်ပါမယ်။

## စတင်မယ့် code (Starting code)

ကိုယ့်ရဲ့ `/dashboard/invoices/page.tsx` ဖိုင် (file) ထဲမှာ အောက်က code ကို ကူးထည့်ပါ:

/app/dashboard/invoices/page.tsx

```
import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
 
export default async function Page() {
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      {/*  <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense> */}
      <div className="mt-5 flex w-full justify-center">
        {/* <Pagination totalPages={totalPages} /> */}
      </div>
    </div>
  );
}
```

အခု အလုပ်လုပ်သွားမယ့် page နဲ့ component တွေနဲ့ ရင်းနှီးကျွမ်းဝင်အောင် အချိန်နည်းနည်းပေးပြီး ကြည့်လိုက်ပါ:

1. `<Search/>` က user တွေကို သီးခြား ငွေတောင်းခံလွှာ (invoice) တွေ ရှာဖွေနိုင်စေပါတယ်။
2. `<Pagination/>` က user တွေကို ငွေတောင်းခံလွှာ စာမျက်နှာတွေကြား ကူးပြောင်းနိုင်စေပါတယ်။
3. `<Table/>` က ငွေတောင်းခံလွှာတွေကို ပြသပေးပါတယ်။

ကိုယ့်ရဲ့ ရှာဖွေမှု လုပ်ဆောင်ချက်က client နဲ့ server နှစ်ဖက်လုံးမှာ ချိတ်ဆက်အလုပ်လုပ်မှာ ဖြစ်ပါတယ်။ User တစ်ယောက်က client ဘက်ကနေ ငွေတောင်းခံလွှာတစ်ခုကို ရှာဖွေလိုက်တဲ့အခါ URL params တွေ update ဖြစ်သွားမယ်၊ server ဘက်မှာ data ကို fetch လုပ်မယ်၊ ပြီးရင် table က data အသစ်တွေနဲ့ server ပေါ်မှာ ပြန် re-render လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

## URL search params ကို ဘာကြောင့် သုံးရသလဲ (Why use URL search params?)

အပေါ်မှာ ပြောခဲ့သလိုပဲ search state ကို စီမံခန့်ခွဲဖို့ URL search params ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ Client-side state နဲ့ လုပ်နေကျဖြစ်တယ်ဆိုရင် ဒီပုံစံက အသစ်အဆန်း ဖြစ်နေနိုင်ပါတယ်။

URL params တွေနဲ့ ရှာဖွေမှုကို တည်ဆောက်မယ်ဆိုရင် အကျိုးကျေးဇူး အချို့ ရှိပါတယ်:

- **Bookmark မှတ်ထားနိုင်ပြီး မျှဝေနိုင်တဲ့ URL တွေ**: search parameter တွေက URL ထဲမှာ ရှိနေတာကြောင့် user တွေအနေနဲ့ သူတို့ရဲ့ search query တွေနဲ့ filter တွေ အပါအဝင် application ရဲ့ လက်ရှိ state ကို နောင်ပြန်ကြည့်ဖို့ ဒါမှမဟုတ် တခြားသူတွေကို မျှဝေဖို့ bookmark မှတ်သိမ်းထားနိုင်ပါတယ်။
- **Server-side rendering**: URL parameter တွေကို ကနဦး state ကို render လုပ်ဖို့ server ပေါ်မှာ တိုက်ရိုက် ယူသုံးနိုင်တာမို့ server rendering ကို ကိုင်တွယ်ရတာ ပိုလွယ်ကူစေပါတယ်။
- **Analytics နဲ့ tracking**: search query တွေနဲ့ filter တွေကို URL ထဲမှာ တိုက်ရိုက်ထည့်ထားတာကြောင့် client-side logic အပိုတွေ ထပ်လိုအပ်စရာမလိုဘဲ user ရဲ့ အပြုအမူကို ခြေရာခံ (track လုပ်) ရတာ ပိုလွယ်ကူစေပါတယ်။

## ရှာဖွေမှု လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the search functionality)

ရှာဖွေမှု လုပ်ဆောင်ချက်ကို တည်ဆောက်ဖို့ အသုံးပြုရမယ့် Next.js client hook တွေကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

- **`useSearchParams`** - လက်ရှိ URL ရဲ့ parameter တွေကို ရယူအသုံးပြုခွင့် ပေးပါတယ်။ ဥပမာအားဖြင့် `/dashboard/invoices?page=1&query=pending` ဆိုတဲ့ URL အတွက် search params က `{page: '1', query: 'pending'}` ပုံစံမျိုး ဖြစ်နေပါလိမ့်မယ်။
- **`usePathname`** - လက်ရှိ URL ရဲ့ pathname ကို ဖတ်ရှုခွင့် ပေးပါတယ်။ ဥပမာ `/dashboard/invoices` ဆိုတဲ့ route အတွက် `usePathname` က `'/dashboard/invoices'` ကို ပြန်ပေးပါလိမ့်မယ်။
- **`useRouter`** - client component တွေအတွင်းမှာ route တွေကြား code ကနေတစ်ဆင့် (programmatically) ကူးပြောင်းသွားလာနိုင်စေပါတယ်။ အသုံးပြုနိုင်တဲ့ [နည်းလမ်းများစွာ](https://nextjs.org/docs/app/api-reference/functions/use-router#userouter) ရှိပါတယ်။

တည်ဆောက်မယ့် အဆင့်တွေရဲ့ အကျဉ်းချုပ်ကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

1. User ရိုက်ထည့်လိုက်တဲ့ input ကို ဖမ်းယူပါမယ်။
2. URL ကို search params တွေနဲ့ update လုပ်ပါမယ်။
3. URL နဲ့ input field ကို တစ်ထပ်တည်း sync ဖြစ်နေအောင် ထားပါမယ်။
4. Search query နဲ့ ကိုက်ညီအောင် table ကို update လုပ်ပါမယ်။

### 1. User ရဲ့ input ကို ဖမ်းယူခြင်း (1. Capture the user's input)

`<Search>` Component (`/app/ui/search.tsx`) ထဲကို ဝင်ကြည့်လိုက်ရင် အောက်ပါတို့ကို တွေ့ရပါလိမ့်မယ်:

- `"use client"` - ဒါက Client Component တစ်ခု ဖြစ်တာကြောင့် event listener တွေနဲ့ hook တွေကို သုံးလို့ရပါတယ်။
- `<input>` - ဒါကတော့ ရှာဖွေဖို့ စာရိုက်ထည့်ရတဲ့ search input ဖြစ်ပါတယ်။

`handleSearch` function အသစ်တစ်ခု ဖန်တီးပြီး `<input>` element ထဲမှာ `onChange` listener တစ်ခု ထည့်ပေးပါ။ Input တန်ဖိုး ပြောင်းလဲသွားတိုင်း `onChange` က `handleSearch` ကို ခေါ်ဆို (invoke) ပေးသွားမှာ ဖြစ်ပါတယ်။

/app/ui/search.tsx

```
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
 
export default function Search({ placeholder }: { placeholder: string }) {
  function handleSearch(term: string) {
    console.log(term);
  }
 
  return (
    <div className="relative flex flex-1 shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
```

Browser developer tools ထဲက console ကို ဖွင့်ပြီး search field ထဲမှာ စာရိုက်ထည့်ကြည့်ရင်း မှန်မှန်ကန်ကန် အလုပ်လုပ်မလုပ် စစ်ဆေးကြည့်ပါ။ Browser console ထဲမှာ ရှာဖွေစာသား (search term) ကို log ထုတ်ပြနေတာ မြင်ရပါလိမ့်မယ်။

ကောင်းပါပြီ! User ရဲ့ ရှာဖွေမှု input ကို ဖမ်းယူနိုင်နေပါပြီ။ အခု ရှာဖွေစာသားနဲ့ URL ကို update လုပ်ပေးဖို့ လိုအပ်ပါတယ်။

### 2. Search params တွေနဲ့ URL ကို update လုပ်ခြင်း (2. Update the URL with the search params)

`next/navigation` ကနေ `useSearchParams` hook ကို Import လုပ်ပြီး variable တစ်ခုထဲ ထည့်သတ်မှတ် (assign) လိုက်ပါ:

/app/ui/search.tsx

```
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
 
  function handleSearch(term: string) {
    console.log(term);
  }
  // ...
}
```

`handleSearch` ထဲမှာ `searchParams` variable အသစ်ကို သုံးပြီး [`URLSearchParams`](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) instance အသစ်တစ်ခု ဖန်တီးပါ။

/app/ui/search.tsx

```
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
 
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
  }
  // ...
}
```

`URLSearchParams` ဆိုတာ URL query parameter တွေကို ပြုပြင်ကိုင်တွယ်ဖို့ utility method တွေ ထောက်ပံ့ပေးတဲ့ Web API တစ်ခု ဖြစ်ပါတယ်။ ရှုပ်ထွေးတဲ့ string literal တစ်ခု ကိုယ်တိုင်တည်ဆောက်မယ့်အစား ဒါကို သုံးပြီး `?page=1&query=a` လိုမျိုး params string ကို အလွယ်တကူ ရယူနိုင်ပါတယ်။

ပြီးနောက် user ရိုက်ထည့်လိုက်တဲ့ input အပေါ် မူတည်ပြီး params string ကို `set` လုပ်ပါ။ တကယ်လို့ input က အလွတ်ဖြစ်နေတယ်ဆိုရင် `delete` လုပ်ပစ်ရပါမယ်:

/app/ui/search.tsx

```
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
 
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
  }
  // ...
}
```

အခု query string ရရှိသွားပြီ ဖြစ်ပါတယ်။ URL ကို update လုပ်ဖို့ Next.js ရဲ့ `useRouter` နဲ့ `usePathname` hook တွေကို အသုံးပြုနိုင်ပါပြီ။

`'next/navigation'` ကနေ `useRouter` နဲ့ `usePathname` ကို Import လုပ်ပြီး `handleSearch` ထဲမှာ `useRouter()` ကနေ ရတဲ့ `replace` method ကို အသုံးပြုပါ:

/app/ui/search.tsx

```
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
 
export default function Search() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
 
  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`);
  }
}
```

ဘာတွေဖြစ်နေသလဲဆိုတာ အသေးစိတ် ကြည့်ရအောင်:

- `${pathname}` ဆိုတာ လက်ရှိ path ဖြစ်ပြီး ဒီနေရာမှာတော့ `"/dashboard/invoices"` ဖြစ်ပါတယ်။
- User က search bar ထဲမှာ စာရိုက်ထည့်လိုက်တာနဲ့ `params.toString()` က ဒီ input ကို URL နဲ့ ကိုက်ညီတဲ့ format အဖြစ် ပြောင်းလဲပေးပါတယ်။
- `replace(${pathname}?${params.toString()})` က user ရဲ့ ရှာဖွေမှု data နဲ့ URL ကို update လုပ်ပေးပါတယ်။ ဥပမာ user က "Lee" လို့ ရှာလိုက်ရင် `/dashboard/invoices?query=lee` ဖြစ်သွားပါလိမ့်မယ်။
- Next.js ရဲ့ client-side navigation ကြောင့် page ကို reload လုပ်စရာမလိုဘဲ URL က update ဖြစ်သွားပါတယ် (ဒီအကြောင်းကို [စာမျက်နှာတွေကြား ကူးပြောင်းခြင်း](https://nextjs.org/learn/dashboard-app/navigating-between-pages) အခန်းမှာ လေ့လာခဲ့ပြီး ဖြစ်ပါတယ်)။

### 3. URL နဲ့ input ကို တစ်ထပ်တည်း ချိတ်ဆက်ထားခြင်း (3. Keeping the URL and input in sync)

Input field က URL နဲ့ တစ်ထပ်တည်း sync ဖြစ်နေပြီး share လုပ်တဲ့အခါမှာလည်း တန်ဖိုး ပြန်ဖြည့်ထားပေးနိုင်အောင် `searchParams` ကနေ ဖတ်ယူပြီး input ထဲကို `defaultValue` ထည့်ပေးနိုင်ပါတယ်:

/app/ui/search.tsx

```
<input
  className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
  placeholder={placeholder}
  onChange={(e) => {
    handleSearch(e.target.value);
  }}
  defaultValue={searchParams.get('query')?.toString()}
/>
```

> **`defaultValue` နဲ့ `value` / Controlled နဲ့ Uncontrolled**
> 
> Input တစ်ခုရဲ့ တန်ဖိုးကို ထိန်းချုပ်ဖို့ state ကို သုံးနေတယ်ဆိုရင် controlled component ဖြစ်အောင် `value` attribute ကို သုံးရပါလိမ့်မယ်။ ဆိုလိုတာက React က input ရဲ့ state ကို စီမံခန့်ခွဲပေးသွားမှာ ဖြစ်ပါတယ်။
> 
> ဒါပေမယ့် state ကို မသုံးထားတာကြောင့် `defaultValue` ကို သုံးနိုင်ပါတယ်။ ဆိုလိုတာက browser မူရင်း input (native input) ကပဲ သူ့ရဲ့ state ကို သူ့ဘာသာ စီမံခန့်ခွဲသွားမှာ ဖြစ်ပါတယ်။ Search query ကို state အစား URL ထဲမှာ သိမ်းထားတာဖြစ်လို့ ဒီလိုလုပ်တာ အဆင်ပြေပါတယ်။

### 4. Table ကို update လုပ်ခြင်း (4. Updating the table)

နောက်ဆုံးအနေနဲ့ search query နဲ့ ကိုက်ညီအောင် table component ကို update လုပ်ပေးဖို့ လိုပါတယ်။

ငွေတောင်းခံလွှာ page ကို ပြန်သွားပါ။

Page component တွေက [`searchParams` လို့ခေါ်တဲ့ prop တစ်ခုကို လက်ခံတာကြောင့်](https://nextjs.org/docs/app/api-reference/file-conventions/page) လက်ရှိ URL params တွေကို `<Table>` component ဆီ ထည့်ပေးနိုင်ပါတယ်။

/app/dashboard/invoices/page.tsx

```
import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/fonts';
import { Suspense } from 'react';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
 
export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
 
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        {/* <Pagination totalPages={totalPages} /> */}
      </div>
    </div>
  );
}
```

`<Table>` Component ထဲကို သွားကြည့်မယ်ဆိုရင် `query` နဲ့ `currentPage` ဆိုတဲ့ prop နှစ်ခုကို `fetchFilteredInvoices()` function ဆီ ထည့်ပေးထားပြီး အဲဒီ function က query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကို ပြန်ထုတ်ပေးတာ တွေ့ရပါလိမ့်မယ်။

/app/ui/invoices/table.tsx

```
// ...
export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoices(query, currentPage);
  // ...
}
```

ဒီပြောင်းလဲမှုတွေ ထည့်သွင်းပြီးပြီဆိုတော့ စမ်းသပ်ကြည့်လိုက်ပါ။ စာသားတစ်ခုခု ရှာဖွေလိုက်တဲ့အခါ URL ကို update လုပ်သွားမယ်၊ အဲဒီကနေ server ဆီ request အသစ်တစ်ခု ပို့မယ်၊ server ပေါ်မှာ data ကို fetch လုပ်မယ်၊ ပြီးရင် ကိုယ့်ရဲ့ query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာတွေကိုပဲ ပြန်ပေးမှာ ဖြစ်ပါတယ်။

> **`useSearchParams()` hook နဲ့ `searchParams` prop ကို ဘယ်အချိန်မှာ သုံးသင့်သလဲ။**
> 
> Search params တွေကို ထုတ်ယူဖို့ မတူညီတဲ့ နည်းလမ်းနှစ်ခု သုံးခဲ့တာကို သတိထားမိမှာပါ။ ဘယ်တစ်ခုကို သုံးမလဲဆိုတာက client ပေါ်မှာ အလုပ်လုပ်နေသလား၊ server ပေါ်မှာ အလုပ်လုပ်နေသလား ဆိုတဲ့အပေါ် မူတည်ပါတယ်။
> 
> - `<Search>` က Client Component ဖြစ်တာကြောင့် client ဘက်ကနေ params တွေကို ရယူဖို့ `useSearchParams()` hook ကို သုံးခဲ့ပါတယ်။
> - `<Table>` ကတော့ ကိုယ်ပိုင် data ကို fetch လုပ်တဲ့ Server Component ဖြစ်တာကြောင့် page ကနေ component ဆီ `searchParams` prop ကို လက်ဆင့်ကမ်း ပေးနိုင်ပါတယ်။
> 
> ယေဘုယျစည်းမျဉ်းအနေနဲ့ client ဘက်ကနေ params တွေကို ဖတ်ချင်တယ်ဆိုရင် server ဆီ ပြန်သွားစရာမလိုအောင် `useSearchParams()` hook ကို သုံးပါ။

### အကောင်းဆုံး နည်းလမ်း- Debouncing (Best practice: Debouncing)

ဂုဏ်ယူပါတယ်! Next.js နဲ့ ရှာဖွေမှုကို တည်ဆောက်နိုင်ခဲ့ပါပြီ! ဒါပေမယ့် ဒါကို ပိုကောင်းအောင် optimize လုပ်နိုင်တဲ့ နည်းလမ်းတစ်ခု ရှိပါသေးတယ်။

`handleSearch` function ထဲမှာ အောက်က `console.log` ကို ထည့်ပေးပါ:

/app/ui/search.tsx

```
function handleSearch(term: string) {
  console.log(`Searching... ${term}`);
 
  const params = new URLSearchParams(searchParams);
  if (term) {
    params.set('query', term);
  } else {
    params.delete('query');
  }
  replace(`${pathname}?${params.toString()}`);
}
```

ပြီးရင် search bar ထဲမှာ "Delba" လို့ ရိုက်ထည့်ပြီး dev tools ထဲက console ကို စစ်ကြည့်ပါ။ ဘာတွေ ဖြစ်နေသလဲ။

Dev Tools Console

```
Searching... D
Searching... De
Searching... Del
Searching... Delb
Searching... Delba
```

စာလုံးတစ်လုံး ရိုက်နှိပ်မှု (keystroke) တိုင်းမှာ URL ကို update လုပ်နေပြီး အဲဒါကြောင့် keystroke တိုင်းမှာ database ကို query လုပ်နေမိတာ ဖြစ်ပါတယ်! အခု application က သေးငယ်သေးလို့ ပြဿနာမဟုတ်ပေမယ့် application မှာ user ထောင်ပေါင်းများစွာ ရှိပြီး တစ်ယောက်ချင်းစီက keystroke တိုင်းမှာ database ဆီ request အသစ်တစ်ခုစီ ပို့နေမယ်ဆိုရင် ဘယ်လိုဖြစ်မလဲ မြင်ယောင်ကြည့်ပါ။

**Debouncing** ဆိုတာ function တစ်ခု အလုပ်လုပ်နှုန်း (fire ဖြစ်တဲ့နှုန်း) ကို ကန့်သတ်ပေးတဲ့ programming နည်းစနစ်တစ်ခု ဖြစ်ပါတယ်။ ဒီအခြေအနေမှာတော့ user စာရိုက်တာ ရပ်သွားတဲ့အချိန်မှသာ database ကို query လုပ်ချင်တာ ဖြစ်ပါတယ်။

> **Debouncing အလုပ်လုပ်ပုံ:**
> 
> 1. **Trigger Event**: debounce လုပ်သင့်တဲ့ event တစ်ခု (ဥပမာ search box ထဲမှာ keystroke တစ်ခုခု) ဖြစ်ပွားတဲ့အခါ timer တစ်ခု စတင်ပါတယ်။
> 2. **စောင့်ဆိုင်းချိန် (Wait)**: timer အချိန်မကုန်ခင် event အသစ်တစ်ခု ထပ်ဖြစ်လာရင် timer ကို အစကနေ ပြန် reset လုပ်ပါတယ်။
> 3. **အလုပ်လုပ်ဆောင်ခြင်း (Execution)**: timer က countdown အဆုံးထိ ရောက်သွားတဲ့အခါမှ debounce လုပ်ထားတဲ့ function ကို run (execute) လုပ်ပါတယ်။

ကိုယ်ပိုင် debounce function တစ်ခုကို ကိုယ်တိုင်ရေးသားတာ အပါအဝင် debouncing ကို နည်းလမ်းအနည်းငယ်နဲ့ တည်ဆောက်နိုင်ပါတယ်။ ရိုးရှင်းစေဖို့အတွက် [`use-debounce`](https://www.npmjs.com/package/use-debounce) လို့ခေါ်တဲ့ library တစ်ခုကို သုံးကြပါမယ်။

`use-debounce` ကို Install လုပ်ပါ:

Terminal

```
pnpm i use-debounce
```

`<Search>` Component ထဲမှာ `useDebouncedCallback` လို့ခေါ်တဲ့ function တစ်ခုကို Import လုပ်ပါ:

/app/ui/search.tsx

```
// ...
import { useDebouncedCallback } from 'use-debounce';
 
// Inside the Search Component...
const handleSearch = useDebouncedCallback((term) => {
  console.log(`Searching... ${term}`);
 
  const params = new URLSearchParams(searchParams);
  if (term) {
    params.set('query', term);
  } else {
    params.delete('query');
  }
  replace(`${pathname}?${params.toString()}`);
}, 300);
```

ဒီ function က `handleSearch` ထဲက code တွေကို wrap လုပ်ပေးမှာဖြစ်ပြီး user စာရိုက်တာ ရပ်သွားပြီးနောက် သတ်မှတ်ထားတဲ့ အချိန်တစ်ခု (300ms) ပြည့်မှသာ code ကို run ပေးမှာ ဖြစ်ပါတယ်။

အခု search bar ထဲမှာ စာပြန်ရိုက်ကြည့်ပြီး dev tools ထဲက console ကို ဖွင့်ကြည့်ပါ။ အောက်ပါအတိုင်း မြင်ရပါလိမ့်မယ်:

Dev Tools Console

```
Searching... Delba
```

Debouncing လုပ်လိုက်တာကြောင့် database ဆီ ပို့တဲ့ request အရေအတွက်ကို လျှော့ချနိုင်ပြီး resource တွေကို ချွေတာနိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ရှာဖွေမှု feature မှာ debouncing က ဘယ်ပြဿနာကို ဖြေရှင်းပေးသလဲ။

A

Database query တွေကို ပိုမြန်စေတယ်

B

URL ကို bookmark မှတ်ထားနိုင်အောင် လုပ်ပေးတယ်

C

Keystroke တိုင်းမှာ database query အသစ်တစ်ခု လုပ်တာကို တားဆီးပေးတယ်

D

SEO optimization အတွက် ကူညီပေးတယ်

## စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း (Adding pagination)

ရှာဖွေမှု feature ကို ထည့်သွင်းပြီးတဲ့နောက်မှာ table က တစ်ကြိမ်ကို ငွေတောင်းခံလွှာ 6 ခုပဲ ပြသနေတာကို သတိထားမိမှာပါ။ ဒါက `data.ts` ထဲက `fetchFilteredInvoices()` function က စာမျက်နှာတစ်ခုစီအတွက် ငွေတောင်းခံလွှာ အများဆုံး 6 ခုပဲ ပြန်ပေးတာကြောင့် ဖြစ်ပါတယ်။

စာမျက်နှာခွဲပြသမှု ထည့်သွင်းလိုက်တာကြောင့် user တွေအနေနဲ့ ငွေတောင်းခံလွှာတွေ အားလုံးကို ကြည့်ရှုနိုင်ဖို့ မတူညီတဲ့ စာမျက်နှာတွေကြား ကူးပြောင်းသွားလာနိုင်စေပါတယ်။ ရှာဖွေမှုမှာ လုပ်ခဲ့သလိုပဲ URL params တွေကို သုံးပြီး စာမျက်နှာခွဲပြသမှုကို ဘယ်လို တည်ဆောက်မလဲဆိုတာ ကြည့်ကြရအောင်။

`<Pagination/>` component ဆီ သွားကြည့်လိုက်ရင် အဲဒါက Client Component တစ်ခု ဖြစ်နေတာကို တွေ့ရပါလိမ့်မယ်။ Client ဘက်မှာ data ကို fetch မလုပ်ချင်ပါဘူး၊ ဘာကြောင့်လဲဆိုတော့ အဲဒီလိုလုပ်ရင် ကိုယ့်ရဲ့ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ ပေါက်ကြားသွားနိုင်လို့ပါ (API layer တစ်ခု သုံးမထားဘူးဆိုတာ သတိရပါ)။ အဲဒီအစား data ကို server ပေါ်မှာ fetch လုပ်ပြီး component ဆီ prop တစ်ခုအနေနဲ့ ထည့်ပေးနိုင်ပါတယ်။

`/dashboard/invoices/page.tsx` ထဲမှာ `fetchInvoicesPages` လို့ခေါ်တဲ့ function အသစ်တစ်ခုကို Import လုပ်ပြီး `searchParams` ထဲက `query` ကို argument အဖြစ် ထည့်ပေးပါ:

/app/dashboard/invoices/page.tsx

```
// ...
import { fetchInvoicesPages } from '@/app/lib/data';
 
export default async function Page(
  props: {
    searchParams?: Promise<{
      query?: string;
      page?: string;
    }>;
  }
) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchInvoicesPages(query);
 
  return (
    // ...
  );
}
```

`fetchInvoicesPages` က search query အပေါ် မူတည်ပြီး စုစုပေါင်း စာမျက်နှာ အရေအတွက်ကို ပြန်ပေးပါတယ်။ ဥပမာအားဖြင့် search query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာ 12 ခု ရှိပြီး စာမျက်နှာတစ်ခုစီမှာ ငွေတောင်းခံလွှာ 6 ခု ပြသတယ်ဆိုရင် စုစုပေါင်း စာမျက်နှာ အရေအတွက်က 2 ခု ဖြစ်ပါလိမ့်မယ်။

ပြီးရင် `totalPages` prop ကို `<Pagination/>` component ဆီ ထည့်ပေးပါ:

/app/dashboard/invoices/page.tsx

```
// ...
 
export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchInvoicesPages(query);
 
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}
```

`<Pagination/>` component ဆီ သွားပြီး `usePathname` နဲ့ `useSearchParams` hook တွေကို Import လုပ်ပါ။ ဒါတွေကို လက်ရှိ စာမျက်နှာကို ရယူဖို့နဲ့ စာမျက်နှာ အသစ်ကို သတ်မှတ် (set လုပ်) ဖို့ သုံးသွားမှာ ဖြစ်ပါတယ်။ ဒီ component ထဲက code တွေကိုလည်း uncomment လုပ်ဖို့ မမေ့ပါနဲ့။ `<Pagination/>` logic ကို မတည်ဆောက်ရသေးတာကြောင့် application က ခဏတာ error တက် (break ဖြစ်) နေပါလိမ့်မယ်။ အခု အဲဒါကို တည်ဆောက်ကြပါစို့!

/app/ui/invoices/pagination.tsx

```
'use client';
 
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Link from 'next/link';
import { generatePagination } from '@/app/lib/utils';
import { usePathname, useSearchParams } from 'next/navigation';
 
export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
 
  // ...
}
```

ပြီးနောက် `<Pagination>` Component ထဲမှာ `createPageURL` လို့ခေါ်တဲ့ function အသစ်တစ်ခု ဖန်တီးပါ။ ရှာဖွေမှုတုန်းကလိုပဲ စာမျက်နှာ နံပါတ်အသစ်ကို သတ်မှတ်ဖို့ `URLSearchParams` ကို သုံးမှာဖြစ်ပြီး URL string ကို ဖန်တီးဖို့ `pathName` ကို သုံးပါမယ်။

/app/ui/invoices/pagination.tsx

```
'use client';
 
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Link from 'next/link';
import { generatePagination } from '@/app/lib/utils';
import { usePathname, useSearchParams } from 'next/navigation';
 
export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
 
  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };
 
  // ...
}
```

ဘာတွေဖြစ်နေသလဲဆိုတာ အသေးစိတ် ကြည့်ရအောင်:

- `createPageURL` က လက်ရှိ search parameter တွေရဲ့ instance တစ်ခုကို ဖန်တီးပေးပါတယ်။
- ပြီးတော့ `"page"` parameter ကို ပေးလိုက်တဲ့ စာမျက်နှာ နံပါတ်အဖြစ် update လုပ်ပေးပါတယ်။
- နောက်ဆုံးမှာ pathname နဲ့ update လုပ်ထားတဲ့ search parameter တွေကို သုံးပြီး URL အပြည့်အစုံကို တည်ဆောက်ပေးပါတယ်။

`<Pagination>` component ရဲ့ ကျန်တဲ့အပိုင်းတွေကတော့ styling နဲ့ မတူညီတဲ့ state တွေ (`first`၊ `last`၊ `active`၊ `disabled` စတာတွေ) ကို ကိုင်တွယ်ထားတာ ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာမှာတော့ အဲဒါတွေကို အသေးစိတ် ရှင်းမပြတော့ပေမယ့် `createPageURL` ကို ဘယ်နေရာတွေမှာ ခေါ်သုံးထားသလဲဆိုတာ code ထဲ ဝင်ကြည့်နိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ user က search query အသစ်တစ်ခု ရိုက်ထည့်လိုက်တဲ့အခါ စာမျက်နှာ နံပါတ်ကို 1 ဆီ ပြန် reset လုပ်ချင်ပါတယ်။ ဒါကို `<Search>` component ထဲက `handleSearch` function ကို update လုပ်ပေးပြီး လုပ်ဆောင်နိုင်ပါတယ်:

/app/ui/search.tsx

```
'use client';
 
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
 
export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();
 
  const handleSearch = useDebouncedCallback((term) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);
 
```

## အနှစ်ချုပ် (Summary)

ဂုဏ်ယူပါတယ်! URL search params နဲ့ Next.js API တွေကို သုံးပြီး ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို တည်ဆောက်နိုင်ခဲ့ပါပြီ။

အနှစ်ချုပ်ရမယ်ဆိုရင် ဒီအခန်းမှာ:

- ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို client state အစား URL search parameter တွေနဲ့ ကိုင်တွယ်ခဲ့ပါတယ်။
- Server ပေါ်မှာ data ကို fetch လုပ်ခဲ့ပါတယ်။
- ပိုမိုချောမွေ့တဲ့ client-side transition တွေအတွက် `useRouter` router hook ကို အသုံးပြုနေပါတယ်။

ဒီပုံစံတွေက client-side React နဲ့ အလုပ်လုပ်တဲ့အခါ သုံးနေကျပုံစံတွေနဲ့ ကွဲပြားနေနိုင်ပေမယ့် အခုဆိုရင် URL search params ကို သုံးတာနဲ့ ဒီ state ကို server ဘက်ဆီ ရွှေ့တင် (lift လုပ်) တာရဲ့ အကျိုးကျေးဇူးတွေကို ပိုပြီး နားလည်သဘောပေါက်သွားပြီလို့ မျှော်လင့်ပါတယ်။
