---
chapter: 03
title: Optimizing Fonts and Images
title_my: Font နှင့် ပုံတွေကို Optimize လုပ်ခြင်း
source: https://nextjs.org/learn/dashboard-app/optimizing-fonts-images
type: translation
status: draft
---
[အခန်း 03](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images)

# Font နှင့် ပုံတွေကို Optimize လုပ်ခြင်း (Optimizing Fonts and Images)

ပြီးခဲ့တဲ့ အခန်းမှာ Next.js application ကို ဘယ်လို styling လုပ်ရမလဲဆိုတာ လေ့လာခဲ့ပြီးပါပြီ။ အခု custom font တစ်ခုနဲ့ hero image တစ်ပုံ ထပ်ထည့်ပြီး home page ကို ဆက်လက်ပြင်ဆင်ကြည့်ရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

`next/font` နဲ့ custom font တွေ ဘယ်လို ထည့်မလဲ။

`next/image` နဲ့ ပုံတွေ ဘယ်လို ထည့်မလဲ။

Next.js မှာ font တွေနဲ့ ပုံတွေကို ဘယ်လို optimize လုပ်သလဲ။

## Font တွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize fonts?)

Website တစ်ခုရဲ့ ဒီဇိုင်းပိုင်းမှာ font တွေက အရေးပါတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပါတယ်။ ဒါပေမယ့် ကိုယ့် project ထဲမှာ custom font တွေ သုံးတဲ့အခါ အဲဒီ font ဖိုင် (file) တွေကို fetch လုပ်ပြီး load တင်ပေးရတာမျိုး ရှိနေရင် စွမ်းဆောင်ရည် (performance) ကို ထိခိုက်နိုင်ပါတယ်။

[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) ဆိုတာ website တစ်ခုရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ဖို့ Google က သုံးတဲ့ တိုင်းတာချက် (metric) တစ်ခု ဖြစ်ပါတယ်။ Font တွေနဲ့ ပတ်သက်ရင် browser က စစချင်းမှာ စာသားတွေကို fallback font ဒါမှမဟုတ် system font နဲ့ အရင် render လုပ်ပြထားပြီး၊ custom font ကို load လုပ်ပြီးသွားမှ အစားထိုး ပြောင်းလဲလိုက်တဲ့အခါ layout shift ဖြစ်တတ်ပါတယ်။ အဲဒီလို ပြောင်းလဲလိုက်တာကြောင့် စာလုံးအရွယ်အစား၊ အကွာအဝေး ဒါမှမဟုတ် layout တွေ ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားစေနိုင်ပါတယ်။

![စာမျက်နှာ စတင် load လုပ်ချိန်နဲ့ နောက်ပိုင်း custom font ကို load လုပ်ပြီးချိန်မှာ layout shift ဖြစ်သွားတာကို ပြထားတဲ့ နမူနာ UI ပုံ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Ffont-layout-shift.png&w=3840&q=75)

`next/font` module ကို သုံးတဲ့အခါ Next.js က application ထဲက font တွေကို အလိုအလျောက် optimize လုပ်ပေးပါတယ်။ Build time မှာပဲ font ဖိုင်တွေကို download ဆွဲထားပြီး တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးတာ ဖြစ်ပါတယ်။ ဆိုလိုတာက user တစ်ယောက် ကိုယ့် application ကို ဝင်ကြည့်တဲ့အခါ စွမ်းဆောင်ရည်ကို ထိခိုက်စေမယ့် font အတွက် အပို network request တွေ ထပ်ပို့စရာ မလိုတော့ပါဘူး။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Next.js က font တွေကို ဘယ်လို optimize လုပ်သလဲ။

A

စွမ်းဆောင်ရည်ကို ပိုကောင်းစေတဲ့ အပို network request တွေ ဖြစ်ပေါ်စေပါတယ်။

B

Custom font တွေအားလုံးကို ပိတ်ပစ်လိုက်ပါတယ်။

C

Runtime မှာ font တွေအားလုံးကို preload လုပ်ပေးပါတယ်။

D

အပို network request တွေ မရှိစေဖို့ font ဖိုင်တွေကို တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးပါတယ်။

## Primary font ထည့်သွင်းခြင်း (Adding a primary font)

ဒါ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ မြင်ရအောင် application ထဲကို custom Google font တစ်ခု ထည့်ကြည့်ရအောင်။

`/app/ui` folder ထဲမှာ `fonts.ts` ဆိုတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ Application တစ်ခုလုံးမှာ သုံးမယ့် font တွေကို ဒီဖိုင်ထဲမှာ သိမ်းထားမှာ ဖြစ်ပါတယ်။

`next/font/google` module ကနေ `Inter` font ကို import လုပ်ပါ - ဒါက ကိုယ့်ရဲ့ primary font ဖြစ်ပါလိမ့်မယ်။ ပြီးရင် ဘယ် [subset](https://fonts.google.com/knowledge/glossary/subsetting) ကို load လုပ်ချင်သလဲဆိုတာ သတ်မှတ်ပေးပါ။ ဒီနေရာမှာတော့ `'latin'` ကို သုံးပါမယ်:

/app/ui/fonts.ts

```
import { Inter } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] });
```

နောက်ဆုံးအနေနဲ့ `/app/layout.tsx` ထဲက `<body>` element မှာ အဲဒီ font ကို ထည့်ပေးပါ:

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

`<body>` element မှာ `Inter` ကို ထည့်လိုက်ခြင်းအားဖြင့် application တစ်ခုလုံးမှာ အဲဒီ font သက်ရောက်သွားမှာ ဖြစ်ပါတယ်။ ဒီနေရာမှာ font ကို ပိုချောမွေ့စေတဲ့ Tailwind ရဲ့ [`antialiased`](https://tailwindcss.com/docs/font-smoothing) class ကိုပါ ထည့်ပေးထားပါတယ်။ ဒီ class ကို မဖြစ်မနေ သုံးဖို့ မလိုပေမယ့် သုံးလိုက်ရင် ပိုပြီး သပ်ရပ်လှပစေပါတယ်။

Browser ကို သွားပြီး dev tools ကို ဖွင့်ကာ `body` element ကို ရွေးကြည့်ပါ။ Styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` တို့ သက်ရောက်နေတာကို တွေ့ရပါလိမ့်မယ်။

## လေ့ကျင့်ခန်း: Secondary font ထည့်သွင်းခြင်း (Practice: Adding a secondary font)

Application ထဲက သတ်မှတ်ထားတဲ့ element တွေမှာလည်း font တွေကို သီးသန့် ထည့်သွင်းနိုင်ပါတယ်။

အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! `fonts.ts` ဖိုင်ထဲမှာ `Lusitana` ဆိုတဲ့ secondary font ကို import လုပ်ပြီး `/app/page.tsx` ဖိုင်ထဲက `<p>` element မှာ ထည့်ပေးပါ။ အရင်တုန်းကလို subset သတ်မှတ်ပေးရမယ့်အပြင် font **weight** အမျိုးမျိုးကိုပါ ထပ်ပြီး သတ်မှတ်ပေးရပါမယ်။ ဥပမာ `400` (normal) နဲ့ `700` (bold) တို့လိုပေါ့။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။
> **အရိပ်အမြွက် (Hint) များ:**
> 
> - Font မှာ ဘယ် weight option တွေ ထည့်ပေးရမလဲ မသေချာရင် code editor ထဲက TypeScript error တွေကို စစ်ကြည့်ပါ။
> - ဘယ် option တွေ ရနိုင်သလဲဆိုတာ ကြည့်ဖို့ [Google Fonts](https://fonts.google.com/) website ကို သွားပြီး `Lusitana` ကို ရှာကြည့်ပါ။
> - [Font အများအပြား ထည့်သွင်းခြင်း](https://nextjs.org/docs/app/building-your-application/optimizing/fonts#using-multiple-fonts) နဲ့ [option စာရင်းအပြည့်အစုံ](https://nextjs.org/docs/app/api-reference/components/font#font-function-arguments) အတွက် documentation ကို ကြည့်ပါ။


> [!tip]- အဖြေကြည့်ရန် (Solution)
> /app/ui/fonts.ts
> ```
> import { Inter, Lusitana } from 'next/font/google';
>  
> export const inter = Inter({ subsets: ['latin'] });
>  
> export const lusitana = Lusitana({
>   weight: ['400', '700'],
>   subsets: ['latin'],
> });
> ```
> /app/page.tsx
> ```
> import AcmeLogo from '@/app/ui/acme-logo';
> import { ArrowRightIcon } from '@heroicons/react/24/outline';
> import Link from 'next/link';
> import { lusitana } from '@/app/ui/fonts';
>  
> export default function Page() {
>   return (
>     // ...
>     <p
>       className={`${lusitana.className} text-xl text-gray-800 md:text-3xl md:leading-normal`}
>     >
>       <strong>Welcome to Acme.</strong> This is the example for the{' '}
>       <a href="https://nextjs.org/learn/" className="text-blue-500">
>         Next.js Learn Course
>       </a>
>       , brought to you by Vercel.
>     </p>
>     // ...
>   );
> }
> ```

နောက်ဆုံးအနေနဲ့ `<AcmeLogo />` component မှာလည်း Lusitana ကို သုံးထားပါတယ်။ Error မတက်အောင် comment ပိတ်ထားခဲ့တာဖြစ်လို့ အခု ပြန်ဖွင့် (uncomment လုပ်) ပေးလို့ ရပါပြီ:

/app/page.tsx

```
// ...
 
export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
        <AcmeLogo />
        {/* ... */}
      </div>
    </main>
  );
}
```

ကောင်းပါပြီ၊ ကိုယ့် application ထဲကို custom font နှစ်မျိုး ထည့်ပြီးသွားပါပြီ! နောက်တစ်ဆင့်အနေနဲ့ home page မှာ hero image တစ်ပုံ ထပ်ထည့်ကြည့်ရအောင်။

## ပုံတွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize images?)

Next.js က ပုံတွေလိုမျိုး **static asset** တွေကို အပေါ်ဆုံးအဆင့် [`/public`](https://nextjs.org/docs/app/building-your-application/optimizing/static-assets) folder အောက်ကနေ ထုတ်ပေး (serve လုပ်) နိုင်ပါတယ်။ `/public` ထဲက ဖိုင်တွေကို application ထဲမှာ ညွှန်းဆို အသုံးပြုလို့ ရပါတယ်။

သာမန် HTML နဲ့ဆိုရင် ပုံတစ်ပုံကို အောက်ပါအတိုင်း ထည့်ရမှာ ဖြစ်ပါတယ်:

```
<img
  src="/hero.png"
  alt="Screenshots of the dashboard project showing desktop version"
/>
```

ဒါပေမယ့် ဒီလိုလုပ်ခြင်းက အောက်ပါအချက်တွေကို ကိုယ်တိုင် (manual) လုပ်ဆောင်ရမယ်လို့ ဆိုလိုပါတယ်:

- မတူညီတဲ့ screen အရွယ်အစားတွေမှာ ပုံက responsive ဖြစ်အောင် သေချာစီမံရခြင်း။
- မတူညီတဲ့ device တွေအတွက် ပုံအရွယ်အစားတွေကို သတ်မှတ်ပေးရခြင်း။
- ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် ကာကွယ်ရခြင်း။
- User ရဲ့ viewport အပြင်ဘက်မှာ ရှိနေတဲ့ ပုံတွေကို lazy load လုပ်ပေးရခြင်း။

Image Optimization ဆိုတာ web development နယ်ပယ်မှာ သီးသန့် ကျွမ်းကျင်မှုတစ်ခုအဖြစ်တောင် သတ်မှတ်နိုင်လောက်အောင် ကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခုပါ။ ဒီ optimization တွေကို ကိုယ်တိုင် လိုက်လုပ်နေမယ့်အစား `next/image` component ကို သုံးပြီး ပုံတွေကို အလိုအလျောက် optimize လုပ်နိုင်ပါတယ်။

## `<Image>` component (The `<Image>` component)

`<Image>` component က HTML `<img>` tag ကို ထပ်ဆင့်တိုးချဲ့ထားတာဖြစ်ပြီး အောက်ပါ အလိုအလျောက် image optimization လုပ်ဆောင်ချက်တွေ တစ်ပါတည်း ပါဝင်လာပါတယ်:

- ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် အလိုအလျောက် ကာကွယ်ပေးခြင်း။
- Viewport သေးတဲ့ device တွေဆီ အရွယ်အစားကြီးတဲ့ ပုံတွေ မပို့မိစေဖို့ ပုံအရွယ်အစားကို ပြန်ညှိပေးခြင်း။
- Default အနေနဲ့ ပုံတွေကို lazy load လုပ်ပေးခြင်း (viewport ထဲ ဝင်လာမှသာ ပုံကို load လုပ်ခြင်း)။
- Browser က support ပေးတဲ့အခါ [WebP](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#webp) နဲ့ [AVIF](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#avif_image) တို့လို ခေတ်မီ format တွေနဲ့ ပုံတွေကို ထုတ်ပေးခြင်း။

## Desktop hero image ထည့်သွင်းခြင်း (Adding the desktop hero image)

`<Image>` component ကို သုံးကြည့်ရအောင်။ `/public` folder ထဲကို ကြည့်လိုက်ရင် `hero-desktop.png` နဲ့ `hero-mobile.png` ဆိုပြီး ပုံနှစ်ပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်။ ဒီပုံနှစ်ပုံက လုံးဝမတူညီတဲ့ ပုံတွေဖြစ်ပြီး user ရဲ့ device က desktop လား mobile လားဆိုတာပေါ် မူတည်ပြီး ပြသပေးသွားမှာ ဖြစ်ပါတယ်။

`/app/page.tsx` ဖိုင်ထဲမှာ [`next/image`](https://nextjs.org/docs/api-reference/next/image) ကနေ component ကို import လုပ်ပါ။ ပြီးရင် comment အောက်မှာ ပုံကို ထည့်ပေးပါ:

/app/page.tsx

```
import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { lusitana } from '@/app/ui/fonts';
import Image from 'next/image';
 
export default function Page() {
  return (
    // ...
    <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
      {/* Add Hero Images Here */}
      <Image
        src="/hero-desktop.png"
        width={1000}
        height={760}
        className="hidden md:block"
        alt="Screenshots of the dashboard project showing desktop version"
      />
    </div>
    //...
  );
}
```

ဒီနေရာမှာ `width` ကို `1000` နဲ့ `height` ကို `760` pixels လို့ သတ်မှတ်ပေးထားပါတယ်။ Layout shift မဖြစ်အောင် ပုံတွေရဲ့ `width` နဲ့ `height` ကို သတ်မှတ်ပေးထားတာက ကောင်းတဲ့ အလေ့အကျင့်တစ်ခုဖြစ်ပြီး ဒီတန်ဖိုးတွေဟာ မူရင်းပုံရဲ့ aspect ratio နဲ့ **တစ်ထပ်တည်းတူညီ** နေသင့်ပါတယ်။ ဒီတန်ဖိုးတွေက ပုံကို render လုပ်ပြမယ့် အရွယ်အစား _မဟုတ်ဘဲ_ aspect ratio ကို သိရှိနိုင်ဖို့ အသုံးပြုတဲ့ တကယ့် ပုံဖိုင်အစစ်ရဲ့ အရွယ်အစားသာ ဖြစ်ပါတယ်။

Mobile screen တွေမှာ ပုံကို DOM ထဲကနေ ဖယ်ရှားဖို့ `hidden` class နဲ့ desktop screen တွေမှာ ပုံကို ပြသဖို့ `md:block` class တို့ကို သုံးထားတာကိုလည်း သတိထားမိပါလိမ့်မယ်။

အခုဆိုရင် home page က အောက်ပါပုံစံအတိုင်း မြင်ရမှာ ဖြစ်ပါတယ်:

![Custom font နဲ့ hero image ထည့်သွင်းပြီး style လုပ်ထားတဲ့ home page ပုံ။](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Flearn%2Fdark%2Fhome-page-with-hero.png&w=1920&q=75)

## လေ့ကျင့်ခန်း: Mobile hero image ထည့်သွင်းခြင်း (Practice: Adding the mobile hero image)

အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! ခုနက ထည့်လိုက်တဲ့ ပုံရဲ့ အောက်မှာ `hero-mobile.png` အတွက် နောက်ထပ် `<Image>` component တစ်ခု ထပ်ထည့်ပေးပါ။

- ပုံမှာ `width` ကို `560` နဲ့ `height` ကို `620` pixels ရှိရပါမယ်။
- Mobile screen တွေမှာ ပြသပြီး desktop မှာ ဖျောက်ထားရပါမယ် - desktop နဲ့ mobile ပုံတွေ မှန်မှန်ကန်ကန် ပြောင်းလဲပြသမှု ရှိမရှိ စစ်ဆေးဖို့ dev tools ကို သုံးကြည့်နိုင်ပါတယ်။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။
> [!tip]- အဖြေကြည့်ရန် (Solution)
> ```typescript
> import AcmeLogo from '@/app/ui/acme-logo';
> import { ArrowRightIcon } from '@heroicons/react/24/outline';
> import Link from 'next/link';
> import { lusitana } from '@/app/ui/fonts';
> import Image from 'next/image';
>  
> export default function Page() {
>   return (
>     // ...
>     <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
>       {/* Add Hero Images Here */}
>       <Image
>         src="/hero-desktop.png"
>         width={1000}
>         height={760}
>         className="hidden md:block"
>         alt="Screenshots of the dashboard project showing desktop version"
>       />
>       <Image
>         src="/hero-mobile.png"
>         width={560}
>         height={620}
>         className="block md:hidden"
>         alt="Screenshot of the dashboard project showing mobile version"
>       />
>     </div>
>     //...
>   );
> }
> ```

ကောင်းလိုက်တာ! အခုဆိုရင် home page မှာ custom font နဲ့ hero image တွေ စုံစုံလင်လင် ရှိနေပါပြီ။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

မှန် သို့မဟုတ် မှား: အတိုင်းအတာ (dimensions) သတ်မှတ်မထားတဲ့ ပုံတွေနဲ့ web font တွေဟာ layout shift ဖြစ်လေ့ရှိတဲ့ အကြောင်းရင်းတွေထဲမှာ ပါဝင်ပါတယ်။

A

မှန်

B

မှား

## ထပ်ဆင့်ဖတ်ရန် (Recommended reading)

Remote image တွေကို optimize လုပ်တာနဲ့ local font ဖိုင်တွေကို အသုံးပြုတာအပါအဝင် ဒီခေါင်းစဉ်တွေနဲ့ ပတ်သက်ပြီး ထပ်လေ့လာစရာတွေ အများကြီး ရှိပါသေးတယ်။ Font တွေနဲ့ ပုံတွေအကြောင်း ပိုပြီး နက်နက်နဲနဲ လေ့လာချင်ရင် အောက်ပါ link တွေမှာ ကြည့်ရှုနိုင်ပါတယ်:

- [Image Optimization လမ်းညွှန် (Image Optimization Docs)](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Font Optimization လမ်းညွှန် (Font Optimization Docs)](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [ပုံများဖြင့် Web စွမ်းဆောင်ရည် မြှင့်တင်ခြင်း (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)
- [Web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
- [Core Web Vitals က SEO အပေါ် ဘယ်လို သက်ရောက်မှု ရှိသလဲ (How Core Web Vitals Affect SEO)](https://vercel.com/blog/how-core-web-vitals-affect-seo)
- [Indexing လုပ်ငန်းစဉ်တစ်လျှောက် Google က JavaScript ကို ဘယ်လို ကိုင်တွယ်သလဲ (How Google handles JavaScript throughout the indexing process)](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)
