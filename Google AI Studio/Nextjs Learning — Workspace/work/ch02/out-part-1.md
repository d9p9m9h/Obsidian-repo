---
chapter: 02
title: CSS Styling
title_my: CSS ဖြင့် Styling ပြုလုပ်ခြင်း
source: https://nextjs.org/learn/dashboard-app/css-styling
type: translation
status: draft
---
[အခန်း 02](https://nextjs.org/learn/dashboard-app/css-styling)

# CSS ဖြင့် Styling ပြုလုပ်ခြင်း (CSS Styling)

လက်ရှိမှာတော့ home page မှာ style တွေ ဘာမှ မရှိသေးပါဘူး။ Next.js application ကို style လုပ်နိုင်တဲ့ မတူညီတဲ့ နည်းလမ်းတွေကို လေ့လာကြည့်ရအောင်ပါ။

ဒီအခန်းမှာ...
လေ့လာမယ့် ခေါင်းစဉ်များ

Application ထဲကို global CSS ဖိုင် (file) တစ်ခု ဘယ်လို ထည့်သွင်းမလဲ။

Styling လုပ်တဲ့ မတူညီတဲ့ နည်းလမ်းနှစ်ခုဖြစ်တဲ့ Tailwind နဲ့ CSS modules။

`clsx` utility package ကို သုံးပြီး class name တွေကို အခြေအနေအလိုက် (conditionally) ဘယ်လို ထည့်သွင်းမလဲ။

## Global style များ (Global styles)

`/app/ui` folder ထဲကို ကြည့်လိုက်ရင် `global.css` ဆိုတဲ့ ဖိုင်တစ်ဖိုင်ကို တွေ့ရပါလိမ့်မယ်။ CSS reset rule တွေ၊ လင့်ခ် (link) တွေလို HTML element တွေအတွက် site တစ်ခုလုံးဆိုင်ရာ style တွေ စတဲ့ CSS rule တွေကို application ထဲက route **အားလုံး** ဆီ ထည့်သွင်းဖို့ ဒီဖိုင်ကို သုံးနိုင်ပါတယ်။

`global.css` ကို application ထဲက ဘယ် component ထဲမှာမဆို import လုပ်နိုင်ပေမယ့် အပေါ်ဆုံးအဆင့် component ထဲမှာ ထည့်ထားတာက ပုံမှန်အားဖြင့် ကောင်းတဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။ Next.js မှာဆိုရင် အဲဒါက [root layout](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts) ပဲ ဖြစ်ပါတယ် (ဒီအကြောင်းကို နောက်ပိုင်းမှာ ထပ်ရှင်းပြပါမယ်)။

`/app/layout.tsx` ဆီ သွားပြီး `global.css` ဖိုင်ကို import လုပ်ခြင်းအားဖြင့် application ထဲကို global style တွေ ထည့်သွင်းပါ:

/app/layout.tsx

@@CODE_1@@

Development server ဆက် run နေတုန်းမှာပဲ ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ထဲမှာ preview ကြည့်လိုက်ပါ။ အခုဆိုရင် home page က အခုလို မြင်ရပါလိမ့်မယ်:

@@IMG_1|alt='Acme' logo၊ ဖော်ပြချက်စာသားနဲ့ login လင့်ခ်တို့ ပါဝင်ပြီး style ထည့်ထားတဲ့ စာမျက်နှာ။@@

ဒါပေမယ့် ခဏနေပါဦး၊ CSS rule တွေ ဘာမှ မထည့်ရသေးဘဲနဲ့ ဒီ style တွေက ဘယ်က ရောက်လာတာလဲ။

`global.css` ထဲကို ကြည့်လိုက်မယ်ဆိုရင် `@tailwind` directive တချို့ကို သတိထားမိပါလိမ့်မယ်:

`/app/ui/global.css`

@@CODE_2@@

## Tailwind (Tailwind)

[Tailwind](https://tailwindcss.com/) ဆိုတာ React code ထဲမှာပဲ [utility class တွေ](https://tailwindcss.com/docs/utility-first) ကို တိုက်ရိုက် မြန်မြန်ဆန်ဆန် ရေးသားခွင့်ပြုခြင်းအားဖြင့် development လုပ်ငန်းစဉ်ကို မြန်ဆန်စေတဲ့ CSS framework တစ်ခု ဖြစ်ပါတယ်။

Tailwind မှာဆိုရင် class name တွေ ထည့်ပြီး element တွေကို style လုပ်ပါတယ်။ ဥပမာ `"text-blue-500"` ကို ထည့်ပေးလိုက်ရင် `<h1>` စာသားက အပြာရောင် ပြောင်းသွားပါလိမ့်မယ်:

@@CODE_3@@

CSS style တွေကို global အနေနဲ့ မျှဝေသုံးစွဲထားပေမယ့် class တစ်ခုချင်းစီကို element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်စေပါတယ်။ ဆိုလိုတာက element တစ်ခုကို ထပ်ထည့်တာပဲဖြစ်ဖြစ် ဖျက်လိုက်တာပဲဖြစ်ဖြစ် သီးခြား stylesheet တွေကို ထိန်းသိမ်းနေရတာမျိုး၊ style ချင်း ထပ်တာ (style collision) မျိုး ဒါမှမဟုတ် application ကြီးမားလာတာနဲ့အမျှ CSS bundle အရွယ်အစား ကြီးထွားလာတာမျိုးတွေအတွက် စိတ်ပူစရာ မလိုတော့ပါဘူး။

Project အသစ်တစ်ခု စတင်ဖို့ `create-next-app` ကို သုံးတဲ့အခါ Next.js က Tailwind သုံးချင်လားလို့ မေးပါလိမ့်မယ်။ `yes` ကို ရွေးလိုက်မယ်ဆိုရင် Next.js က လိုအပ်တဲ့ package တွေကို အလိုအလျောက် install လုပ်ပေးပြီး application ထဲမှာ Tailwind ကို configure လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

`/app/page.tsx` ကို ကြည့်လိုက်ရင် နမူနာထဲမှာ Tailwind class တွေ သုံးထားတာကို တွေ့ရပါလိမ့်မယ်။

`/app/page.tsx`

@@CODE_4@@

Tailwind ကို ပထမဆုံးအကြိမ် သုံးဖူးတာဆိုရင်လည်း စိတ်မပူပါနဲ့။ အချိန်ကုန်သက်သာအောင် အသုံးပြုရမယ့် component တွေအားလုံးကို ကြိုတင် style လုပ်ပေးထားပြီးသား ဖြစ်ပါတယ်။

Tailwind နဲ့ စမ်းသပ်ကြည့်ကြရအောင်! အောက်က code ကို copy ကူးပြီး `/app/page.tsx` ထဲက `<p>` element ရဲ့ အပေါ်မှာ paste လုပ်လိုက်ပါ:

`/app/page.tsx`

@@CODE_5@@

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အထက်က code snippet ကို သုံးလိုက်တဲ့အခါ ဘယ်လို ပုံသဏ္ဌာန်ကို မြင်ရသလဲ။

A

`A yellow star`
အဝါရောင် ကြယ်တစ်ပွင့်

B

`A blue triangle`
အပြာရောင် တြိဂံတစ်ခု

C

`A black triangle`
အနက်ရောင် တြိဂံတစ်ခု

D

`A red circle`
အနီရောင် စက်ဝိုင်းတစ်ခု

သမားရိုးကျ CSS rule တွေ ရေးရတာ ဒါမှမဟုတ် style တွေကို JSX နဲ့ သီးခြားခွဲထားရတာကို ပိုနှစ်သက်တယ်ဆိုရင် CSS Modules က အစားထိုး ရွေးချယ်စရာကောင်းတစ်ခု ဖြစ်ပါတယ်။

## CSS Modules (CSS Modules)

[CSS Modules](https://nextjs.org/docs/app/getting-started/css#css-modules) က သီးသန့် (unique) class name တွေကို အလိုအလျောက် ဖန်တီးပေးခြင်းအားဖြင့် CSS ကို component တစ်ခုအတွင်းမှာပဲ scope သတ်မှတ်ပေးနိုင်တာမို့ style ချင်း ထပ်မှာကိုလည်း စိတ်ပူစရာ မလိုတော့ပါဘူး။

ဒီသင်ခန်းစာမှာ Tailwind ကိုပဲ ဆက်လက်အသုံးပြုသွားမှာ ဖြစ်ပေမယ့် CSS modules ကို သုံးပြီး အထက်က quiz ထဲက ရလဒ်အတိုင်း ဘယ်လို ရရှိနိုင်မလဲဆိုတာ ခဏလောက် ကြည့်ကြည့်ရအောင်ပါ။

`/app/ui` ထဲမှာ `home.module.css` ဆိုတဲ့ ဖိုင်အသစ်တစ်ဖိုင် ဖန်တီးပြီး အောက်ပါ CSS rule တွေကို ထည့်သွင်းလိုက်ပါ:

`/app/ui/home.module.css`

@@CODE_6@@

ပြီးရင် `/app/page.tsx` ဖိုင်ထဲမှာ style တွေကို import လုပ်ပြီး ကိုယ်ထည့်ထားတဲ့ `<div>` ထဲက Tailwind class name တွေနေရာမှာ `styles.shape` နဲ့ အစားထိုးလိုက်ပါ:

`/app/page.tsx`

@@CODE_7@@

ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ထဲမှာ preview ကြည့်လိုက်ပါ။ အရင်အတိုင်း တူညီတဲ့ ပုံသဏ္ဌာန်ကိုပဲ မြင်ရပါလိမ့်မယ်။

Tailwind နဲ့ CSS modules တို့က Next.js application တွေကို style လုပ်ရာမှာ အသုံးအများဆုံး နည်းလမ်းနှစ်ခု ဖြစ်ပါတယ်။ တစ်ခုကိုပဲ သုံးမလား၊ နောက်တစ်ခုကိုပဲ သုံးမလားဆိုတာကတော့ ကိုယ့်ရဲ့ နှစ်သက်မှုပေါ်မှာ မူတည်ပါတယ် - application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကိုတောင် တွဲသုံးလို့ ရပါသေးတယ်!

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

CSS modules ကို အသုံးပြုခြင်းရဲ့ အကျိုးကျေးဇူးတစ်ခုက ဘာလဲ။

A

`Increase the global scope of CSS classes, making them easier to manage across different files.`
CSS class တွေရဲ့ global scope ကို တိုးမြှင့်ပေးပြီး မတူညီတဲ့ ဖိုင်တွေကြားမှာ စီမံခန့်ခွဲရ ပိုလွယ်ကူစေပါတယ်။

B

`Provide a way to make CSS classes locally scoped to components by default, reducing the risk of styling conflicts.`
CSS class တွေကို default အနေနဲ့ component တွေဆီမှာပဲ locally scoped ဖြစ်အောင် လုပ်ဆောင်ပေးနိုင်ပြီး styling conflict ဖြစ်နိုင်ခြေကို လျှော့ချပေးပါတယ်။

C

Automatically compress and minify CSS files for faster page loading.
Page load မြန်ဆန်စေဖို့ CSS ဖိုင်တွေကို အလိုအလျောက် compress နဲ့ minify လုပ်ပေးပါတယ်။

## `clsx` library ကို သုံးပြီး class name တွေကို toggle လုပ်ခြင်း (Using the `clsx` library to toggle class names)

State ဒါမှမဟုတ် တခြား သတ်မှတ်ချက်တစ်ခုခုပေါ် မူတည်ပြီး element တစ်ခုကို အခြေအနေအလိုက် style လုပ်ဖို့ လိုအပ်တဲ့ အခါမျိုးတွေ ရှိနိုင်ပါတယ်။

[`clsx`](https://www.npmjs.com/package/clsx) က class name တွေကို လွယ်လွယ်ကူကူ toggle လုပ်နိုင်စေတဲ့ library တစ်ခု ဖြစ်ပါတယ်။ အသေးစိတ်အချက်အလက်တွေအတွက် [documentation](https://github.com/lukeed/clsx) ကို ကြည့်ကြည့်ဖို့ အကြံပြုပါတယ်၊ ဒါပေမယ့် အခြေခံ အသုံးပြုပုံကတော့ အခုလို ဖြစ်ပါတယ်:

- `status` ကို လက်ခံတဲ့ `InvoiceStatus` component တစ်ခု ဖန်တီးချင်တယ်လို့ ယူဆကြည့်ပါ။ အဲဒီ status က `'pending'` ဒါမှမဟုတ် `'paid'` ဖြစ်နိုင်ပါတယ်။
- တကယ်လို့ `'paid'` ဖြစ်နေရင် အရောင်ကို အစိမ်းရောင် ဖြစ်စေချင်ပါတယ်။ တကယ်လို့ `'pending'` ဖြစ်နေရင် အရောင်ကို မီးခိုးရောင် ဖြစ်စေချင်ပါတယ်။

`clsx` ကို သုံးပြီး class တွေကို အခြေအနေအလိုက် အခုလို ထည့်သွင်းအသုံးပြုနိုင်ပါတယ်:

`/app/ui/invoices/status.tsx`

@@CODE_8@@

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Code editor ထဲမှာ "clsx" ကို ရှာကြည့်ပါ၊ ဘယ် component တွေက class name တွေကို အခြေအနေအလိုက် ထည့်သွင်းဖို့ အဲဒါကို သုံးထားသလဲ။

A

`status.tsx` နဲ့ `pagination.tsx`

B

`table.tsx` နဲ့ `status.tsx`

C

`nav-links.tsx` နဲ့ `table.tsx`

## တခြား Styling နည်းလမ်းများ (Other styling solutions)

ဆွေးနွေးခဲ့တဲ့ နည်းလမ်းတွေအပြင် Next.js application ကို အောက်ပါတို့နဲ့လည်း style လုပ်နိုင်ပါသေးတယ်:

- `.css` နဲ့ `.scss` ဖိုင်တွေကို import လုပ်ခွင့်ပေးတဲ့ Sass။
- [styled-jsx](https://github.com/vercel/styled-jsx)၊ [styled-components](https://github.com/vercel/next.js/tree/canary/examples/with-styled-components) နဲ့ [emotion](https://github.com/vercel/next.js/tree/canary/examples/with-emotion) တို့လို CSS-in-JS library တွေ။

အချက်အလက် ထပ်မံသိရှိဖို့ [CSS documentation](https://nextjs.org/docs/app/building-your-application/styling) ကို ကြည့်ရှုနိုင်ပါတယ်။

<!-- NEW-TERMS
- global CSS / global style | KEEP | global CSS / global style | Application တစ်ခုလုံးဆိုင်ရာ CSS style များ
- root layout | KEEP | root layout | Next.js application ၏ အပေါ်ဆုံးအဆင့် layout component
- CSS rule | KEEP | CSS rule | CSS စည်းမျဉ်းသတ်မှတ်ချက်
- CSS reset | KEEP | CSS reset | Browser default style များကို ပြန်လည်ညှိပေးသည့် CSS စည်းမျဉ်းများ
- directive | KEEP | directive | `@tailwind` ကဲ့သို့ CSS framework ညွှန်ကြားချက်
- utility class | KEEP | utility class | Tailwind တွင် သုံးသည့် အသင့်သုံး CSS class များ
- stylesheet | KEEP | stylesheet | CSS style များ ရေးသားထားသော ဖိုင်
- style collision | MY+EN | style ချင်း ထပ်တာ (style collision) | CSS class name တူညီမှုကြောင့် style ချင်း ထပ်ခြင်း
- styling conflict | KEEP | styling conflict | CSS class style ချင်း ငြိစွန်းမှု
- CSS bundle | KEEP | CSS bundle | Build လုပ်ပြီး ထွက်လာသော CSS ဖိုင်အစုအဝေး
- CSS Modules | KEEP | CSS Modules | Component အလိုက် scope သီးသန့်ခွဲပေးသော CSS စနစ်
- scope (locally scoped / global scope) | KEEP | scope / locally scoped / global scope | CSS class သက်ရောက်မှု ဧရိယာ
- clsx | KEEP | clsx | Class name များကို အခြေအနေအလိုက် toggle လုပ်သည့် library
- toggle | KEEP | toggle (toggle လုပ်) | အခြေအနေအလိုက် အဖွင့်အပိတ်/အပြောင်းအလဲ ပြုလုပ်ခြင်း
- conditionally | MY+EN | အခြေအနေအလိုက် (conditionally) | အခြေအနေတစ်ခုခုပေါ် မူတည်၍ လုပ်ဆောင်ခြင်း
- Sass | KEEP | Sass | CSS preprocessor (`.scss` ဖိုင်များ သုံးနိုင်)
- CSS-in-JS | KEEP | CSS-in-JS | JavaScript ထဲတွင် CSS ရေးသားသည့် library ပုံစံ
- styled-jsx / styled-components / emotion | KEEP | styled-jsx / styled-components / emotion | CSS-in-JS library နာမည်များ
- compress / minify | KEEP | compress / minify | ဖိုင်အရွယ်အစား သေးငယ်အောင် ချုံ့ခြင်း
- browser | KEEP | browser | Web စာမျက်နှာများ ကြည့်ရှုသည့် software
-->