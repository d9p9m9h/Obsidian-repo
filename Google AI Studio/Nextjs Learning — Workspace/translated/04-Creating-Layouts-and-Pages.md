---
chapter: 04
title: Creating Layouts and Pages
title_my: Layout တွေနဲ့ Page တွေ ဖန်တီးခြင်း
source: https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages
type: translation
status: draft
glossary: "_glossary@2.5"
---
[အခန်း 04](https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages)

# Layout တွေနဲ့ Page တွေ ဖန်တီးခြင်း (Creating Layouts and Pages)

အခုချိန်ထိ application မှာ home page တစ်ခုပဲ ရှိပါသေးတယ်။ **layout** တွေနဲ့ **page** တွေကို သုံးပြီး နောက်ထပ် route တွေ ဘယ်လို ဖန်တီးနိုင်မလဲဆိုတာ လေ့လာကြည့်ရအောင်ပါ။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

file-system routing ကိုသုံးပြီး `dashboard` route တွေ ဖန်တီးခြင်း။

route segment အသစ်တွေ ဖန်တီးတဲ့အခါ folder တွေနဲ့ ဖိုင် (file) တွေရဲ့ အခန်းကဏ္ဍကို နားလည်ခြင်း။

dashboard page အများကြီးကြားမှာ မျှဝေသုံးစွဲနိုင်တဲ့ nested layout တစ်ခု ဖန်တီးခြင်း။

တစ်နေရာတည်း အတူတွဲထားရှိခြင်း (colocation)၊ partial rendering နဲ့ root layout ဆိုတာ ဘာတွေလဲဆိုတာ နားလည်ခြင်း။

## Nested routing (Nested routing)

Next.js က **folder** တွေကိုသုံးပြီး nested route တွေ ဖန်တီးတဲ့ file-system routing ကို အသုံးပြုပါတယ်။ folder တစ်ခုချင်းစီက **URL segment** တစ်ခုနဲ့ ချိတ်ဆက်နေတဲ့ **route segment** တစ်ခုကို ကိုယ်စားပြုပါတယ်။

![folder တွေက URL segment တွေနဲ့ ဘယ်လို ချိတ်ဆက်သလဲ ပြသထားတဲ့ ပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Ffolders-to-url-segments.png&w=3840&q=75)

`layout.tsx` နဲ့ `page.tsx` ဖိုင်တွေကို သုံးပြီး route တစ်ခုချင်းစီအတွက် သီးခြား UI တွေ ဖန်တီးနိုင်ပါတယ်။

`page.tsx` ဆိုတာ React component တစ်ခုကို export ပေးတဲ့ Next.js ရဲ့ အထူးဖိုင်တစ်ခုဖြစ်ပြီး route ကို ဝင်ရောက်ကြည့်ရှုနိုင်ဖို့အတွက် မဖြစ်မနေ လိုအပ်ပါတယ်။ application ထဲမှာ page ဖိုင်တစ်ခု ရှိနှင့်ပြီးသားပါ: `/app/page.tsx` - ဒါက `/` route နဲ့ သက်ဆိုင်တဲ့ home page ဖြစ်ပါတယ်။

nested route တစ်ခု ဖန်တီးဖို့အတွက် folder တွေကို တစ်ခုထဲတစ်ခု ထပ်ထည့်ပြီး အဲဒီအထဲမှာ `page.tsx` ဖိုင်တွေ ထည့်သွင်းနိုင်ပါတယ်။ ဥပမာ:

![dashboard လို့ခေါ်တဲ့ folder တစ်ခု ထည့်လိုက်ရင် '/dashboard' route အသစ် ဘယ်လို ဖန်တီးသွားသလဲ ပြသထားတဲ့ ပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fdashboard-route.png&w=3840&q=75)

`/app/dashboard/page.tsx` က `/dashboard` path နဲ့ သက်ဆိုင်ပါတယ်။ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ ကြည့်ဖို့ page ကို ဖန်တီးကြည့်ရအောင်ပါ!

## dashboard page ဖန်တီးခြင်း (Creating the dashboard page)

`/app` ထဲမှာ `dashboard` လို့ခေါ်တဲ့ folder အသစ်တစ်ခု ဖန်တီးပါ။ ပြီးရင် `dashboard` folder ထဲမှာ အောက်ပါ content ပါတဲ့ `page.tsx` ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ:

/app/dashboard/page.tsx

```
export default function Page() {
  return <p>Dashboard Page</p>;
}
```

အခု development server run နေကြောင်း သေချာစစ်ဆေးပြီး [http://localhost:3000/dashboard](http://localhost:3000/dashboard) ကို ဝင်ကြည့်ပါ။ "Dashboard Page" ဆိုတဲ့ စာသားကို မြင်ရပါလိမ့်မယ်။

Next.js မှာ မတူညီတဲ့ page တွေကို ဒီလို ဖန်တီးနိုင်ပါတယ်: folder တစ်ခုသုံးပြီး route segment အသစ်တစ်ခု ဖန်တီးပြီး အဲဒီအထဲမှာ `page` ဖိုင်တစ်ခု ထည့်ပါ။

`page` ဖိုင်တွေအတွက် အထူးနာမည် သတ်မှတ်ထားတာကြောင့် Next.js က UI component တွေ၊ test ဖိုင်တွေနဲ့ တခြားဆက်စပ် code တွေကို route တွေနဲ့ [အတူတွဲထား (colocate)](https://nextjs.org/docs/app/getting-started/project-structure#colocation) ခွင့်ပေးပါတယ်။ `page` ဖိုင်ထဲမှာ ရှိတဲ့ content ကိုပဲ public အနေနဲ့ ဝင်ရောက်ကြည့်ရှုနိုင်မှာ ဖြစ်ပါတယ်။ ဥပမာအားဖြင့် `/ui` နဲ့ `/lib` folder တွေဟာ `/app` folder ထဲမှာ route တွေနဲ့အတူ _အတူတွဲထား_ တာ ဖြစ်ပါတယ်။

## လေ့ကျင့်ခန်း: dashboard page တွေ ဖန်တီးခြင်း (Practice: Creating the dashboard pages)

နောက်ထပ် route တွေ ဖန်တီးတာကို လေ့ကျင့်ကြည့်ရအောင်ပါ။ dashboard ထဲမှာ နောက်ထပ် page နှစ်ခု ထပ်ဖန်တီးပါ:

1. **Customers Page**: ဒီ page ကို [http://localhost:3000/dashboard/customers](http://localhost:3000/dashboard/customers) မှာ ဝင်ရောက်ကြည့်ရှုနိုင်ရပါမယ်။ လောလောဆယ်မှာတော့ `<p>Customers Page</p>` element တစ်ခုကို return ပြန်ပေးရပါမယ်။
2. **Invoices Page**: ငွေတောင်းခံလွှာ (invoice) page ကို [http://localhost:3000/dashboard/invoices](http://localhost:3000/dashboard/invoices) မှာ ဝင်ရောက်ကြည့်ရှုနိုင်ရပါမယ်။ လောလောဆယ်မှာတော့ `<p>Invoices Page</p>` element တစ်ခုကိုပဲ return ပြန်ပေးရပါမယ်။

ဒီလေ့ကျင့်ခန်းကို အချိန်ယူပြီး ကြိုးစားလုပ်ကြည့်ပါ၊ အဆင်သင့်ဖြစ်ရင် အောက်က အဖြေကို ကြည့်ပါ:
> [!tip]- အဖြေကြည့်ရန် (Solution)
> အောက်ပါအတိုင်း folder ဖွဲ့စည်းပုံ ရှိနေသင့်ပါတယ်:
>
> ![login လို့ခေါ်တဲ့ folder တစ်ခု ထည့်လိုက်ရင် '/login' route အသစ် ဘယ်လို ဖန်တီးသွားသလဲ ပြသထားတဲ့ ပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Frouting-solution.png&w=3840&q=75)
> <!-- NOTE: မူရင်း IMG_3 alt text မှာ customers/invoices အစား login လို့ ရေးထားတာ ဖြစ်ပါတယ်။ -->
>
> Customers Page:
>
> /app/dashboard/customers/page.tsx
>
> ```
> export default function Page() {
>   return <p>Customers Page</p>;
> }
> ```
>
> Invoices Page:
>
> /app/dashboard/invoices/page.tsx
>
> ```
> export default function Page() {
>   return <p>Invoices Page</p>;
> }
> ```

## dashboard layout ဖန်တီးခြင်း (Creating the dashboard layout)

dashboard တွေမှာ page အများကြီးကြား မျှဝေသုံးစွဲတဲ့ navigation တစ်မျိုးမျိုး ရှိတတ်ပါတယ်။ Next.js မှာ page အများကြီးကြား မျှဝေသုံးစွဲမယ့် UI ကို ဖန်တီးဖို့ အထူး `layout.tsx` ဖိုင်ကို သုံးနိုင်ပါတယ်။ dashboard page တွေအတွက် layout တစ်ခု ဖန်တီးကြည့်ရအောင်ပါ!

`/dashboard` folder ထဲမှာ `layout.tsx` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ထည့်ပြီး အောက်ပါ code ကို paste လုပ်ပါ:

/app/dashboard/layout.tsx

```
import SideNav from '@/app/ui/dashboard/sidenav';
 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}
```

ဒီ code ထဲမှာ အကြောင်းအရာ အနည်းငယ် ပါဝင်နေတာမို့ အသေးစိတ် ခွဲကြည့်ရအောင်ပါ:

ပထမဆုံးအနေနဲ့ layout ထဲကို `<SideNav />` component ကို import လုပ်ထားပါတယ်။ ဒီဖိုင်ထဲကို import လုပ်သမျှ component တိုင်းဟာ layout ရဲ့ အစိတ်အပိုင်း ဖြစ်လာမှာပါ။

`<Layout />` component က `children` prop တစ်ခုကို လက်ခံရရှိပါတယ်။ ဒီ child က page တစ်ခု ဒါမှမဟုတ် တခြား layout တစ်ခု ဖြစ်နိုင်ပါတယ်။ အခုအခြေအနေမှာတော့ `/dashboard` ထဲက page တွေဟာ အောက်ပါအတိုင်း `<Layout />` ထဲမှာ အလိုအလျောက် nested ဖြစ်သွားပါလိမ့်မယ်:

![dashboard layout က dashboard page တွေကို children အဖြစ် ထပ်ထည့် (nesting) ထားတဲ့ folder ဖွဲ့စည်းပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fshared-layout.png&w=3840&q=75)

ပြောင်းလဲထားတာတွေကို save လုပ်ပြီး localhost ကို စစ်ဆေးကြည့်ခြင်းဖြင့် အားလုံး မှန်မှန်ကန်ကန် အလုပ်လုပ်ကြောင်း စစ်ဆေးပါ။ အောက်ပါအတိုင်း မြင်ရပါလိမ့်မယ်:

![sidenav နဲ့ main content ဧရိယာ ပါဝင်တဲ့ Dashboard page](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fshared-layout-page.png&w=1920&q=75)

Next.js မှာ layout တွေ သုံးခြင်းရဲ့ အားသာချက်တစ်ခုကတော့ navigation လုပ်တဲ့အခါ page component တွေပဲ update ဖြစ်ပြီး layout ကတော့ re-render မလုပ်တာ ဖြစ်ပါတယ်။ ဒါကို [partial rendering](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#4-partial-rendering) လို့ ခေါ်ပြီး page တွေကြား ကူးပြောင်းတဲ့အခါ layout ထဲက client-side React state ကို ထိန်းသိမ်းထားပေးပါတယ်။

![dashboard layout က dashboard page တွေကို ထပ်ထည့်ထားပေမဲ့ navigation လုပ်တဲ့အခါ page UI တွေသာ လဲလှယ်သွားပုံကို ပြသထားတဲ့ folder ဖွဲ့စည်းပုံ](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fpartial-rendering-dashboard.png&w=3840&q=75)

## Root layout (Root layout)

အခန်း 3 မှာ တခြား layout တစ်ခုဖြစ်တဲ့ `/app/layout.tsx` ထဲကို `Inter` font ကို import လုပ်ခဲ့ပါတယ်။ ပြန်အမှတ်ရစေဖို့:

/app/layout.tsx

```
import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
```

ဒါကို [root layout](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts) လို့ ခေါ်ပြီး Next.js application တိုင်းမှာ မဖြစ်မနေ လိုအပ်ပါတယ်။ root layout ထဲကို ထည့်လိုက်တဲ့ ဘယ် UI ကိုမဆို application ထဲက page **အားလုံး** ကြားမှာ မျှဝေသုံးစွဲသွားမှာ ဖြစ်ပါတယ်။ `<html>` နဲ့ `<body>` tag တွေကို ပြင်ဆင်ဖို့နဲ့ metadata ထည့်ဖို့အတွက် root layout ကို အသုံးပြုနိုင်ပါတယ် (metadata အကြောင်းကို [နောက်ပိုင်းအခန်းတစ်ခု](https://nextjs.org/learn/dashboard-app/adding-metadata) မှာ ထပ်မံလေ့လာရပါလိမ့်မယ်)။

အခုလေးတင် ဖန်တီးလိုက်တဲ့ layout အသစ် (`/app/dashboard/layout.tsx`) ဟာ dashboard page တွေအတွက်သာ သီးသန့်ဖြစ်တာမို့ အပေါ်က root layout ထဲကို UI ဘာမှ ထပ်ထည့်ဖို့ မလိုအပ်ပါဘူး။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Next.js မှာ layout ဖိုင်ရဲ့ ရည်ရွယ်ချက်က ဘာလဲ?

A

global error handler တစ်ခုအဖြစ် လုပ်ဆောင်ဖို့

B

application တစ်ခုလုံးအတွက် data fetch လုပ်ပြီး state ကို စီမံခန့်ခွဲဖို့

C

page အများကြီးကြားမှာ UI ကို မျှဝေသုံးစွဲဖို့

D

application တစ်ခုလုံးအတွက် entry point အဖြစ် လုပ်ဆောင်ဖို့
