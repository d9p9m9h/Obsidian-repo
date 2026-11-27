---
chapter: 15
title: Adding Metadata
title_my: Metadata ထည့်သွင်းခြင်း
source: https://nextjs.org/learn/dashboard-app/adding-metadata
type: translation
status: draft
glossary: "_glossary@2.2"
---
[အခန်း 15](https://nextjs.org/learn/dashboard-app/adding-metadata)

# Metadata ထည့်သွင်းခြင်း (Adding Metadata)

Metadata ဟာ SEO နဲ့ မျှဝေနိုင်စွမ်း (shareability) အတွက် အလွန်အရေးကြီးပါတယ်။ ဒီအခန်းမှာ Next.js application ထဲကို metadata ဘယ်လိုထည့်သွင်းနိုင်သလဲဆိုတာ ဆွေးနွေးသွားပါမယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

Metadata ဆိုတာ ဘာလဲ။

Metadata အမျိုးအစားများ။

Metadata ကို သုံးပြီး Open Graph image ဘယ်လိုထည့်သွင်းမလဲ။

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

Metadata ကို သုံးပြီး favicon ဘယ်လိုထည့်သွင်းမလဲ။

## Metadata ဆိုတာ ဘာလဲ (What is metadata?)

Web development မှာ metadata က web စာမျက်နှာတစ်ခုနဲ့ ပတ်သက်တဲ့ အပိုအချက်အလက်တွေကို ပေးစွမ်းပါတယ်။ Metadata ကို စာမျက်နှာဆီ လာရောက်ကြည့်ရှုတဲ့ user တွေ မြင်ရမှာ မဟုတ်ပါဘူး။ အဲဒီအစား စာမျက်နှာရဲ့ HTML ထဲမှာ၊ အများအားဖြင့် `<head>` element ထဲမှာ ထည့်သွင်းမြှုပ်နှံထားပြီး နောက်ကွယ်ကနေ အလုပ်လုပ်ပါတယ်။ ဒီဖုံးကွယ်ထားတဲ့ အချက်အလက်တွေဟာ web စာမျက်နှာထဲက အကြောင်းအရာတွေကို ပိုမိုကောင်းမွန်စွာ နားလည်ဖို့ လိုအပ်တဲ့ search engine တွေနဲ့ တခြားစနစ်တွေအတွက် အလွန်အရေးကြီးပါတယ်။

## Metadata ဘာကြောင့် အရေးကြီးတာလဲ (Why is metadata important?)

Metadata ဟာ web စာမျက်နှာတစ်ခုရဲ့ SEO ကို မြှင့်တင်ပေးရာမှာ အရေးပါတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပြီး search engine တွေနဲ့ social media platform တွေအတွက် ပိုမိုလွယ်ကူစွာ ဝင်ရောက်ဖတ်ရှုနိုင်ပြီး နားလည်နိုင်စေပါတယ်။ သင့်တော်မှန်ကန်တဲ့ metadata က search engine တွေကို web စာမျက်နှာတွေကို ထိထိရောက်ရောက် index လုပ်နိုင်အောင် ကူညီပေးပြီး ရှာဖွေမှုရလဒ်တွေမှာ အဆင့် (ranking) မြင့်တက်စေပါတယ်။ ဒါ့အပြင် Open Graph လို metadata တွေက social media ပေါ်မှာ မျှဝေထားတဲ့ link တွေရဲ့ ပုံပန်းသွင်ပြင်ကို ပိုမိုကောင်းမွန်စေပြီး အကြောင်းအရာကို user တွေအတွက် ပိုမိုဆွဲဆောင်မှုရှိကာ အချက်အလက်ပြည့်စုံစေပါတယ်။

## Metadata အမျိုးအစားများ (Types of metadata)

Metadata အမျိုးအစား အမျိုးမျိုးရှိပြီး တစ်ခုချင်းစီက သီးသန့်ရည်ရွယ်ချက်တစ်ခုစီကို ဆောင်ရွက်ပေးပါတယ်။ အသုံးများတဲ့ အမျိုးအစားတချို့ကတော့:

**Title Metadata**: Browser tab ပေါ်မှာ ပြသတဲ့ web စာမျက်နှာရဲ့ ခေါင်းစဉ်အတွက် တာဝန်ယူပါတယ်။ Search engine တွေကို web စာမျက်နှာက ဘာအကြောင်းအရာလဲဆိုတာ နားလည်စေဖို့ ကူညီပေးတာမို့ SEO အတွက် အလွန်အရေးကြီးပါတယ်။

```
<title>Page Title</title>
```

**Description Metadata**: ဒီ metadata က web စာမျက်နှာရဲ့ အကြောင်းအရာ အကျဉ်းချုပ်ကို ပေးစွမ်းပြီး search engine ရလဒ်တွေမှာ မကြာခဏ ပြသလေ့ရှိပါတယ်။

```
<meta name="description" content="A brief description of the page content." />
```

**Keyword Metadata**: ဒီ metadata ထဲမှာ web စာမျက်နှာရဲ့ အကြောင်းအရာနဲ့ ဆက်စပ်တဲ့ keyword တွေ ပါဝင်ပြီး search engine တွေကို စာမျက်နှာကို index လုပ်နိုင်အောင် ကူညီပေးပါတယ်။

```
<meta name="keywords" content="keyword1, keyword2, keyword3" />
```

**Open Graph Metadata**: ဒီ metadata က web စာမျက်နှာတစ်ခုကို social media platform တွေပေါ် မျှဝေတဲ့အခါ ဖော်ပြပုံကို ပိုမိုကောင်းမွန်စေပြီး ခေါင်းစဉ် (title)၊ ဖော်ပြချက် (description) နဲ့ preview image တို့လို အချက်အလက်တွေကို ပေးစွမ်းပါတယ်။

```
<meta property="og:title" content="Title Here" />
<meta property="og:description" content="Description Here" />
<meta property="og:image" content="image_url_here" />
```

**Favicon Metadata**: ဒီ metadata က browser ရဲ့ address bar ဒါမှမဟုတ် tab မှာ ပြသတဲ့ favicon (icon အသေးလေး) ကို web စာမျက်နှာနဲ့ ချိတ်ဆက်ပေးပါတယ်။

```
<link rel="icon" href="path/to/favicon.ico" />
```

## Metadata ထည့်သွင်းခြင်း (Adding metadata)

Next.js မှာ application ရဲ့ metadata ကို သတ်မှတ်ဖို့ သုံးနိုင်တဲ့ Metadata API ရှိပါတယ်။ Application ထဲကို metadata ထည့်သွင်းနိုင်တဲ့ နည်းလမ်း နှစ်မျိုး ရှိပါတယ်:

- **Config-based**: `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင် (file) တစ်ခုထဲမှာ [static `metadata` object](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadata-object) တစ်ခု ဒါမှမဟုတ် dynamic [`generateMetadata` function](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function) တစ်ခုကို export လုပ်ပါ။
- **File-based**: Next.js မှာ metadata ရည်ရွယ်ချက်တွေအတွက် သီးသန့်အသုံးပြုတဲ့ အထူးဖိုင်အမျိုးမျိုး ရှိပါတယ်:
    - `favicon.ico`၊ `apple-icon.jpg` နဲ့ `icon.jpg`: Favicon တွေနဲ့ icon တွေအတွက် အသုံးပြုပါတယ်
    - `opengraph-image.jpg` နဲ့ `twitter-image.jpg`: Social media ပုံတွေအတွက် အသုံးပြုပါတယ်
    - `robots.txt`: Search engine crawling အတွက် ညွှန်ကြားချက်တွေကို ပေးပါတယ်
    - `sitemap.xml`: Website ရဲ့ ဖွဲ့စည်းပုံနဲ့ ပတ်သက်တဲ့ အချက်အလက်တွေကို ပေးစွမ်းပါတယ်

Static metadata အတွက် ဒီဖိုင်တွေကို လွတ်လွတ်လပ်လပ် အသုံးပြုနိုင်သလို၊ project ထဲမှာပဲ code နဲ့ (programmatically) ထုတ်ပေးနိုင်ပါတယ်။

ဒီနည်းလမ်းနှစ်ခုစလုံးမှာ Next.js က page တွေအတွက် သက်ဆိုင်ရာ `<head>` element တွေကို အလိုအလျောက် ထုတ်ပေးသွားမှာ ဖြစ်ပါတယ်။

### Favicon နဲ့ Open Graph image (Favicon and Open Graph image)

`/public` folder ထဲမှာ `favicon.ico` နဲ့ `opengraph-image.jpg` ဆိုတဲ့ ပုံနှစ်ပုံ ရှိနေတာကို သတိထားမိပါလိမ့်မယ်။

ဒီပုံတွေကို `/app` folder ရဲ့ root ထဲကို ရွှေ့လိုက်ပါ။

ဒီလိုလုပ်ပြီးသွားရင် Next.js က ဒီဖိုင်တွေကို favicon နဲ့ OG image အဖြစ် အလိုအလျောက် သိရှိပြီး အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ Dev tools ထဲက application ရဲ့ `<head>` element ကို စစ်ဆေးကြည့်ပြီး ဒါကို အတည်ပြုနိုင်ပါတယ်။

> **သိထားသင့်တာ:** [`ImageResponse`](https://nextjs.org/docs/app/api-reference/functions/image-response) constructor ကို သုံးပြီး dynamic OG image တွေကိုလည်း ဖန်တီးနိုင်ပါတယ်။

### Page title နဲ့ description များ (Page title and descriptions)

Title နဲ့ description တို့လို အပို page အချက်အလက်တွေ ထည့်သွင်းဖို့အတွက် ဘယ် `layout.js` ဒါမှမဟုတ် `page.js` ဖိုင်ကနေမဆို [`metadata` object](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadata-fields) တစ်ခုကိုလည်း ထည့်သွင်းပေးနိုင်ပါတယ်။ `layout.js` ထဲက ဘယ် metadata ကိုမဆို အဲဒီ layout ကို သုံးတဲ့ page အားလုံးက ဆက်ခံ (inherit) ရရှိမှာ ဖြစ်ပါတယ်။

Root layout ထဲမှာ အောက်ပါ field တွေပါဝင်တဲ့ `metadata` object အသစ်တစ်ခုကို ဖန်တီးပါ:

/app/layout.tsx

```
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Acme Dashboard',
  description: 'The official Next.js Course Dashboard, built with App Router.',
  metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
};
 
export default function RootLayout() {
  // ...
}
```

Next.js က title နဲ့ metadata တွေကို application ထဲကို အလိုအလျောက် ထည့်သွင်းပေးသွားမှာ ဖြစ်ပါတယ်။

ဒါပေမဲ့ သတ်မှတ်ထားတဲ့ page တစ်ခုအတွက် သီးသန့် custom title ထည့်ချင်တယ်ဆိုရင်ကော ဘယ်လိုလုပ်မလဲ။ Page ကိုယ်တိုင်ထဲမှာ `metadata` object တစ်ခု ထည့်သွင်းပြီး ဒီလိုလုပ်ဆောင်နိုင်ပါတယ်။ Nested page တွေထဲက metadata က parent ထဲက metadata ကို အစားထိုးလွှမ်းမိုး (override) သွားမှာ ဖြစ်ပါတယ်။

ဥပမာအနေနဲ့ `/dashboard/invoices` page မှာ page title ကို update လုပ်နိုင်ပါတယ်:

/app/dashboard/invoices/page.tsx

```
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: 'Invoices | Acme Dashboard',
};
```

ဒါက အလုပ်ဖြစ်ပေမဲ့ page တိုင်းမှာ application ရဲ့ title ကို ထပ်ခါတလဲလဲ ပြန်ရေးနေရပါတယ်။ တကယ်လို့ ကုမ္ပဏီနာမည်လိုမျိုး တစ်ခုခု ပြောင်းလဲသွားခဲ့ရင် page တိုင်းမှာ လိုက်ပြီး update လုပ်နေရမှာ ဖြစ်ပါတယ်။

အဲဒီအစား page title တွေအတွက် template တစ်ခု သတ်မှတ်ဖို့ `metadata` object ထဲက `title.template` field ကို အသုံးပြုနိုင်ပါတယ်။ ဒီ template ထဲမှာ page title နဲ့ ထည့်သွင်းချင်တဲ့ တခြားဘယ်အချက်အလက်ကိုမဆို ထည့်ထားနိုင်ပါတယ်။

Root layout ထဲမှာ template တစ်ခုပါဝင်အောင် `metadata` object ကို update လုပ်ပါ:

/app/layout.tsx

```
import { Metadata } from 'next';
 
export const metadata: Metadata = {
  title: {
    template: '%s | Acme Dashboard',
    default: 'Acme Dashboard',
  },
  description: 'The official Next.js Learn Dashboard built with App Router.',
  metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
};
```

Template ထဲက `%s` နေရာမှာ သက်ဆိုင်ရာ page title နဲ့ အစားထိုးသွားမှာ ဖြစ်ပါတယ်။

အခု `/dashboard/invoices` page ထဲမှာ page title ကို ထည့်သွင်းနိုင်ပါပြီ:

/app/dashboard/invoices/page.tsx

```
export const metadata: Metadata = {
  title: 'Invoices',
};
```

`/dashboard/invoices` page ဆီ သွားပြီး `<head>` element ကို စစ်ဆေးကြည့်ပါ။ Page title က အခု `Invoices | Acme Dashboard` ဖြစ်နေတာကို မြင်တွေ့ရပါလိမ့်မယ်။

## လေ့ကျင့်ခန်း: Metadata ထည့်သွင်းခြင်း (Practice: Adding metadata)

အခု metadata အကြောင်း လေ့လာပြီးပြီဆိုတော့ တခြား page တွေမှာလည်း title တွေ ထည့်သွင်းပြီး လေ့ကျင့်ကြည့်ပါ:

1. `/login` page။
2. `/dashboard/` page။
3. `/dashboard/customers` page။
4. `/dashboard/invoices/create` page။
5. `/dashboard/invoices/[id]/edit` page။

Next.js Metadata API ဟာ အစွမ်းထက်ပြီး ပြောင်းလွယ်ပြင်လွယ်ရှိတာကြောင့် application ရဲ့ metadata အပေါ် အပြည့်အဝ ထိန်းချုပ်နိုင်စွမ်းကို ပေးစွမ်းပါတယ်။ ဒီနေရာမှာ အခြေခံ metadata တချို့ ဘယ်လိုထည့်ရမလဲဆိုတာကို ပြသပေးခဲ့ပေမဲ့ `keywords`၊ `robots`၊ `canonical` နဲ့ တခြား field များစွာကိုလည်း ထည့်သွင်းနိုင်ပါတယ်။ [documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) ကို စိတ်ကြိုက်ဝင်ရောက်လေ့လာပြီး application ထဲကို ထပ်ထည့်ချင်တဲ့ ဘယ် metadata ကိုမဆို ထည့်သွင်းကြည့်နိုင်ပါတယ်။
