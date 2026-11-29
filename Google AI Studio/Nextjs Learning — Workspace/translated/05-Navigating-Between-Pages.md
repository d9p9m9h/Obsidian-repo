---
chapter: 05
title: Navigating Between Pages
title_my: Page တွေကြား ကူးပြောင်းခြင်း
source: https://nextjs.org/learn/dashboard-app/navigating-between-pages
type: translation
status: draft
glossary: "_glossary@2.5"
---
[အခန်း 05](https://nextjs.org/learn/dashboard-app/navigating-between-pages)

# Page တွေကြား ကူးပြောင်းခြင်း (Navigating Between Pages)

အရင်အခန်းမှာ dashboard layout နဲ့ page တွေကို ဖန်တီးခဲ့ပြီးပါပြီ။ အခု dashboard route တွေကြား user တွေ ကူးပြောင်းသွားလာနိုင်ဖို့ link တချို့ ထည့်ကြည့်ရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

`next/link` component ကို ဘယ်လို သုံးမလဲ။

`usePathname()` hook နဲ့ active link ကို ဘယ်လို ပြသမလဲ။

Next.js မှာ navigation ဘယ်လို အလုပ်လုပ်သလဲ။

## Navigation ကို ဘာကြောင့် optimize လုပ်သင့်သလဲ (Why optimize navigation?)

Page တွေကြား link ချိတ်ဖို့ အရင်တုန်းကတော့ `<a>` HTML element ကို သုံးလေ့ရှိပါတယ်။ လက်ရှိမှာ sidebar link တွေက `<a>` element တွေကို သုံးထားပေမဲ့ browser ပေါ်မှာ home၊ invoices နဲ့ customers page တွေကြား ကူးပြောင်းကြည့်တဲ့အခါ ဘာဖြစ်သွားသလဲ သတိထားကြည့်ပါ။

မြင်လိုက်လား။

Page တစ်ခု ကူးပြောင်းလိုက်တိုင်း page တစ်ခုလုံး refresh ဖြစ်သွားပါတယ်!

## `<Link>` component (The `<Link>` component)

Next.js မှာ ကိုယ့် application ထဲက page တွေကြား link ချိတ်ဖို့ `<Link />` Component ကို သုံးနိုင်ပါတယ်။ `<Link>` က JavaScript နဲ့ [client-side navigation](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#how-routing-and-navigation-works) လုပ်ခွင့်ပေးပါတယ်။

`<Link />` component ကို သုံးဖို့ `/app/ui/dashboard/nav-links.tsx` ကို ဖွင့်ပြီး [`next/link`](https://nextjs.org/docs/app/api-reference/components/link) ကနေ `Link` component ကို import လုပ်ပါ။ ပြီးရင် `<a>` tag နေရာမှာ `<Link>` နဲ့ အစားထိုးလိုက်ပါ:

/app/ui/dashboard/nav-links.tsx

```
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
 
// ...
 
export default function NavLinks() {
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3"
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
```

မြင်တဲ့အတိုင်းပဲ `Link` component က `<a>` tag တွေ သုံးတာနဲ့ ဆင်တူပေမဲ့ `<a href="…">` အစား `<Link href="…">` ကို သုံးရတာ ဖြစ်ပါတယ်။

ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး localhost ထဲမှာ အလုပ်လုပ်မလုပ် စစ်ကြည့်ပါ။ အခုဆိုရင် page တစ်ခုလုံး refresh ဖြစ်တာမျိုး မမြင်ရဘဲ page တွေကြား ကူးပြောင်းနိုင်နေပါပြီ။ ကိုယ့် application ရဲ့ အစိတ်အပိုင်းတွေကို server ပေါ်မှာ render လုပ်ထားပေမဲ့ page တစ်ခုလုံး refresh မဖြစ်တဲ့အတွက် native web app တစ်ခုလို ခံစားရစေပါတယ်။ ဘာကြောင့် အဲဒီလို ဖြစ်ရတာလဲ။

### အလိုအလျောက် code-splitting နဲ့ prefetching (Automatic code-splitting and prefetching)

Navigation အတွေ့အကြုံ ပိုကောင်းမွန်စေဖို့ Next.js က application ကို route segment တွေအလိုက် အလိုအလျောက် code split လုပ်ပေးပါတယ်။ ဒါက စစချင်း page load လုပ်ချိန်မှာပဲ browser က application code အားလုံးကို တစ်ခါတည်း load လုပ်ရတဲ့ သမားရိုးကျ React [SPA](https://nextjs.org/docs/app/building-your-application/upgrading/single-page-applications) နဲ့ မတူပါဘူး။

Route တွေအလိုက် code ခွဲထုတ်လိုက်တာကြောင့် page တွေက တစ်ခုနဲ့တစ်ခု သီးခြားစီ ဖြစ်သွားပါတယ်။ Page တစ်ခုခုမှာ error တက်ခဲ့ရင်တောင် ကျန်တဲ့ application အပိုင်းတွေက ဆက်အလုပ်လုပ်နေဦးမှာပါ။ ဒါ့အပြင် browser အနေနဲ့ parse လုပ်ရမယ့် code ပမာဏလည်း နည်းသွားတာကြောင့် application ကို ပိုမြန်ဆန်စေပါတယ်။

ဒါ့အပြင် production မှာ [`<Link>`](https://nextjs.org/docs/api-reference/next/link) component တွေ browser ရဲ့ viewport ထဲ ပေါ်လာတိုင်း Next.js က ချိတ်ဆက်ထားတဲ့ route အတွက် code ကို background မှာ အလိုအလျောက် **prefetch** လုပ်ပေးပါတယ်။ User က link ကို နှိပ်လိုက်တဲ့အချိန်မှာ သွားမယ့် page အတွက် code က background မှာ ကြိုတင် load လုပ်ထားပြီးသား ဖြစ်နေတာကြောင့် page transition က ချက်ချင်းဆိုသလို မြန်ဆန်နေတာ ဖြစ်ပါတယ်!

[Navigation ဘယ်လို အလုပ်လုပ်သလဲ](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#how-routing-and-navigation-works) ဆိုတာကို ထပ်ပြီး လေ့လာကြည့်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Production environment မှာ `<Link>` component တစ်ခု browser ရဲ့ viewport ထဲ ပေါ်လာတဲ့အခါ Next.js က ဘာလုပ်သလဲ။

A

အပို CSS တွေကို download လုပ်ပါတယ်

B

ပုံတွေကို preload လုပ်ပါတယ်

C

ချိတ်ဆက်ထားတဲ့ route အတွက် code ကို prefetch လုပ်ပါတယ်

D

ချိတ်ဆက်ထားတဲ့ route အတွက် lazy loading ကို ဖွင့်ပေးပါတယ်

## Pattern: Active link တွေကို ပြသခြင်း (Pattern: Showing active links)

User လက်ရှိ ဘယ် page ကို ရောက်နေသလဲဆိုတာ ပြသဖို့ active link ကို ပြပေးတာက အသုံးများတဲ့ UI pattern တစ်ခု ဖြစ်ပါတယ်။ ဒီလိုလုပ်ဖို့ URL ထဲကနေ user ရဲ့ လက်ရှိ path ကို ယူဖို့ လိုအပ်ပါတယ်။ အဲဒီ path ကို စစ်ဆေးပြီး ဒီ pattern ကို အကောင်အထည်ဖော်နိုင်ဖို့ Next.js မှာ [`usePathname()`](https://nextjs.org/docs/app/api-reference/functions/use-pathname) လို့ခေါ်တဲ့ hook တစ်ခု ထည့်ပေးထားပါတယ်။

[`usePathname()`](https://nextjs.org/docs/app/api-reference/functions/use-pathname) က React hook တစ်ခုဖြစ်တာကြောင့် `nav-links.tsx` ကို Client Component အဖြစ် ပြောင်းလဲပေးဖို့ လိုအပ်ပါတယ်။ ဖိုင် (file) ရဲ့ ထိပ်ဆုံးမှာ React ရဲ့ `"use client"` directive ကို ထည့်ပြီး `next/navigation` ကနေ `usePathname()` ကို import လုပ်ပါ:

/app/ui/dashboard/nav-links.tsx

```
'use client';
 
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
 
// ...
```

အဲဒီနောက် `<NavLinks />` component ထဲမှာ path ကို `pathname` လို့ခေါ်တဲ့ variable တစ်ခုမှာ assign လုပ်ပေးပါ:

/app/ui/dashboard/nav-links.tsx

```
export default function NavLinks() {
  const pathname = usePathname();
  // ...
}
```

> **မှတ်ချက်**: `nav-links.tsx` က Next.js အတွက် အထူးဖိုင်တစ်ခု မဟုတ်ပါဘူး — ကြိုက်တဲ့နာမည် ပေးလို့ရပါတယ်။ တကယ်လို့ နာမည်ပြောင်းလိုက်မယ်ဆိုရင် သက်ဆိုင်ရာ import statement တွေကိုလည်း လိုက်ပြီး update လုပ်ဖို့ သေချာဂရုစိုက်ပါ။

[CSS styling](https://nextjs.org/learn/dashboard-app/css-styling) အခန်းမှာ မိတ်ဆက်ပေးခဲ့တဲ့ `clsx` library ကို သုံးပြီး link active ဖြစ်နေတဲ့အခါ class name တွေကို အခြေအနေအလိုက် (conditionally) ထည့်သွင်းသုံးစွဲနိုင်ပါတယ်။ `link.href` နဲ့ `pathname` ကိုက်ညီတဲ့အခါ link ကို အပြာရောင်စာသားနဲ့ အပြာနုရောင် background နဲ့ ပြသပေးရမှာ ဖြစ်ပါတယ်။

`nav-links.tsx` အတွက် နောက်ဆုံး code ကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

/app/ui/dashboard/nav-links.tsx

```
'use client';
 
import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
 
// ...
 
export default function NavLinks() {
  const pathname = usePathname();
 
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
```

Save လုပ်ပြီး localhost မှာ စစ်ကြည့်ပါ။ အခုဆိုရင် active link ကို အပြာရောင်နဲ့ highlight လုပ်ထားတာ မြင်ရမှာ ဖြစ်ပါတယ်။
