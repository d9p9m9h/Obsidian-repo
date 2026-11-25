---
chapter: 1
title: Getting Started
title_my: Getting Started
source: https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project
type: translation
status: draft
---
[အခန်း 1](https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project)

# စတင်ခြင်း (Getting Started)

## Project အသစ်တစ်ခု ဖန်တီးခြင်း (Creating a new project)

`npm` ဒါမှမဟုတ် `yarn` ထက် ပိုမြန်ပြီး ပိုထိရောက်တာကြောင့် package manager အနေနဲ့ [`pnpm`](https://pnpm.io/) ကို သုံးဖို့ အကြံပြုပါတယ်။ `pnpm` ကို install မလုပ်ရသေးဘူးဆိုရင် အောက်ပါအတိုင်း run ပြီး global အနေနဲ့ install လုပ်နိုင်ပါတယ်:

Terminal

@@CODE_1@@

Next.js app တစ်ခု ဖန်တီးဖို့အတွက် terminal ကို ဖွင့်ပြီး ကိုယ့်ရဲ့ project ကို သိမ်းထားချင်တဲ့ folder ထဲ [`cd`](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line#basic_built-in_terminal_commands) နဲ့ ဝင်ပါ၊ ပြီးရင် အောက်ပါ command ကို run ပါ:

Terminal

@@CODE_2@@

ဒီ command က Next.js application တစ်ခုကို ပြင်ဆင်တည်ဆောက်ပေးတဲ့ Command Line Interface (CLI) tool တစ်ခုဖြစ်တဲ့ [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app) ကို အသုံးပြုထားတာပါ။ အပေါ်က command ထဲမှာ ဒီသင်ခန်းစာအတွက် [စတင်ရန် နမူနာ (starter example)](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) ကို သုံးဖို့ `--example` flag ကိုလည်း တွဲသုံးထားပါတယ်။

## Project ကို လေ့လာကြည့်ခြင်း (Exploring the project)

Code တွေကို အစကနေ စပြီး ရေးခိုင်းတတ်တဲ့ tutorial တွေနဲ့ မတူဘဲ ဒီသင်ခန်းစာထဲက code အများစုကိုတော့ ကြိုတင်ရေးသားပေးထားပြီးသား ဖြစ်ပါတယ်။ ဒါက ရှိပြီးသား codebase တွေနဲ့ တွဲဖက်အလုပ်လုပ်ရလေ့ရှိတဲ့ လက်တွေ့လုပ်ငန်းခွင်က development ပုံစံကို ပိုပြီး ထင်ဟပ်စေပါတယ်။

ကျွန်တော်တို့ရဲ့ ရည်ရွယ်ချက်က application code တွေ *အားလုံး* ကို လိုက်ရေးနေစရာ မလိုဘဲ Next.js ရဲ့ အဓိက feature တွေကို လေ့လာတဲ့အပေါ်မှာပဲ အာရုံစိုက်နိုင်အောင် ကူညီပေးဖို့ပါ။

Install လုပ်ပြီးတဲ့နောက် project ကို code editor ထဲမှာ ဖွင့်ပြီး `nextjs-dashboard` ထဲကို သွားပါ။

Terminal

@@CODE_3@@

Project ကို လေ့လာကြည့်ဖို့ အချိန်နည်းနည်း ပေးလိုက်ကြရအောင်။

### Folder ဖွဲ့စည်းပုံ (Folder structure)

Project ထဲမှာ အောက်ပါ folder ဖွဲ့စည်းပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်:

@@IMG_1|alt=အဓိက folder တွေနဲ့ ဖိုင် (file) တွေဖြစ်တဲ့ app၊ public နဲ့ config ဖိုင်တွေကို ပြသထားတဲ့ dashboard project ရဲ့ folder ဖွဲ့စည်းပုံ။@@

- **`/app`**: Application အတွက် route တွေ၊ component တွေနဲ့ logic တွေ အားလုံး ပါဝင်ပြီး အများဆုံး အလုပ်လုပ်ရမယ့် နေရာဖြစ်ပါတယ်။
- **`/app/lib`**: ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေလိုမျိုး application ထဲမှာ အသုံးပြုတဲ့ function တွေ ပါဝင်ပါတယ်။
- **`/app/ui`**: Card တွေ၊ table တွေနဲ့ form တွေလိုမျိုး application အတွက် UI component တွေ အားလုံး ပါဝင်ပါတယ်။ အချိန်ကုန်သက်သာအောင် ဒီ component တွေကို styling ကြိုတင်ထည့်သွင်းပေးထားပါတယ်။
- **`/public`**: ပုံတွေလိုမျိုး application အတွက် static asset တွေ အားလုံး ပါဝင်ပါတယ်။
- **Config ဖိုင်များ (Config Files)**: Application ရဲ့ root နေရာမှာ `next.config.ts` လို config ဖိုင်တွေကိုလည်း တွေ့ရပါလိမ့်မယ်။ ဒီဖိုင်အများစုက `create-next-app` ကို သုံးပြီး project အသစ်တစ်ခု စတင်တဲ့အခါ အလိုအလျောက် ဖန်တီးပြီး ကြိုတင် configure လုပ်ထားပေးတာ ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာမှာ ဒါတွေကို ပြင်ဆင်ဖို့ လိုအပ်မှာ မဟုတ်ပါဘူး။

ဒီ folder တွေကို စိတ်ကြိုက် ဝင်ရောက်လေ့လာကြည့်နိုင်ပါတယ်၊ code တွေ ဘာလုပ်နေသလဲဆိုတာ အားလုံး နားမလည်သေးရင်လည်း စိတ်မပူပါနဲ့။

### ယာယီအစားထိုး Data (Placeholder data)

User interface တွေကို တည်ဆောက်တဲ့အခါ ယာယီအစားထိုး data (placeholder data) အချို့ ရှိနေတာက အထောက်အကူ ဖြစ်စေပါတယ်။ Database ဒါမှမဟုတ် API မရရှိနိုင်သေးဘူးဆိုရင် အောက်ပါအတိုင်း လုပ်ဆောင်နိုင်ပါတယ်:

- JSON format နဲ့ဖြစ်ဖြစ် JavaScript object တွေအနေနဲ့ဖြစ်ဖြစ် ယာယီအစားထိုး data ကို အသုံးပြုခြင်း။
- [mockAPI](https://mockapi.io/) လို 3rd party service တစ်ခုခုကို အသုံးပြုခြင်း။

ဒီ project အတွက် `app/lib/placeholder-data.ts` ထဲမှာ ယာယီအစားထိုး data အချို့ကို ထည့်သွင်းပေးထားပါတယ်။ ဖိုင်ထဲက JavaScript object တစ်ခုချင်းစီက database ထဲက table တစ်ခုစီကို ကိုယ်စားပြုပါတယ်။ ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) table အတွက်:

/app/lib/placeholder-data.ts

@@CODE_4@@

[Database တည်ဆောက်ပြင်ဆင်ခြင်း](https://nextjs.org/learn/dashboard-app/setting-up-your-database) အခန်းမှာတော့ database ကို *seed* လုပ်ဖို့ (ကနဦး data အချို့ ထည့်သွင်းဖို့) ဒီ data တွေကို အသုံးပြုရပါမယ်။

### TypeScript (TypeScript)

ဖိုင်အများစုမှာ `.ts` ဒါမှမဟုတ် `.tsx` နောက်ဆက် (suffix) ပါတာကိုလည်း သတိထားမိမှာပါ။ ဒါက project ကို TypeScript နဲ့ ရေးသားထားလို့ ဖြစ်ပါတယ်။ ခေတ်သစ် web နယ်ပယ်အခြေအနေကို ထင်ဟပ်စေတဲ့ သင်ခန်းစာတစ်ခုကို ဖန်တီးချင်ခဲ့တာကြောင့်ပါ။

TypeScript ကို မသိသေးရင်လည်း ကိစ္စမရှိပါဘူး - လိုအပ်တဲ့အခါ TypeScript code snippet တွေကို ထည့်ပေးသွားမှာပါ။

လောလောဆယ် `/app/lib/definitions.ts` ဖိုင်ကို ကြည့်လိုက်ပါ။ ဒီနေရာမှာ database ကနေ ပြန်ပေးမယ့် type တွေကို ကိုယ်တိုင် သတ်မှတ်ထားပါတယ်။ ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ table မှာ အောက်ပါ type တွေ ရှိပါတယ်:

/app/lib/definitions.ts

@@CODE_5@@

TypeScript ကို အသုံးပြုခြင်းအားဖြင့် ငွေတောင်းခံလွှာ `amount` ထဲကို `number` အစား `string` မှားထည့်မိတာမျိုးလို component တွေ ဒါမှမဟုတ် database ဆီ မှားယွင်းတဲ့ data format မပို့မိစေဖို့ သေချာအောင် ထိန်းသိမ်းနိုင်ပါတယ်။

> **TypeScript developer တစ်ယောက်ဖြစ်တယ်ဆိုရင်:**
>
> - ကျွန်တော်တို့က data type တွေကို ကိုယ်တိုင် ကြေညာသတ်မှတ်ထားပေမယ့် ပိုကောင်းတဲ့ type-safety ရဖို့အတွက် database schema အပေါ် မူတည်ပြီး type တွေကို အလိုအလျောက် ထုတ်ပေးတဲ့ [Prisma](https://www.prisma.io/) ဒါမှမဟုတ် [Drizzle](https://orm.drizzle.team/) ကို သုံးဖို့ အကြံပြုပါတယ်။
> - Next.js က project မှာ TypeScript သုံးထားမထား အလိုအလျောက် စစ်ဆေးသိရှိပြီး လိုအပ်တဲ့ package တွေနဲ့ configuration ကို အလိုအလျောက် install လုပ်ပေးပါတယ်။ ဒါ့အပြင် auto-completion နဲ့ type-safety အတွက် ကူညီပေးဖို့ code editor အတွက် [TypeScript plugin](https://nextjs.org/docs/app/building-your-application/configuring/typescript#typescript-plugin) တစ်ခုလည်း Next.js နဲ့အတူ ပါဝင်လာပါတယ်။

## Development Server ကို Run ခြင်း (Running the development server)

Project ရဲ့ package တွေကို install လုပ်ဖို့ `pnpm i` ကို run ပါ။

Terminal

@@CODE_6@@

ပြီးရင် development server ကို စတင်ဖို့ `pnpm dev` ကို ဆက် run ပါ။

Terminal

@@CODE_7@@

`pnpm dev` က Next.js development server ကို port `3000` ပေါ်မှာ စတင် run ပေးပါတယ်။ အလုပ်လုပ်မလုပ် စစ်ကြည့်ရအောင်။

Browser မှာ [http://localhost:3000](http://localhost:3000/) ကို ဖွင့်ကြည့်ပါ။ Home page က အခုလို တမင် styling မထည့်ရသေးတဲ့ ပုံစံမျိုး ပေါ်နေသင့်ပါတယ်:

@@IMG_2|alt='Acme' ဆိုတဲ့ ခေါင်းစဉ်၊ ဖော်ပြချက်စာသားနဲ့ login link တို့ ပါဝင်တဲ့ styling မထည့်ရသေးတဲ့ page။@@

<!-- NEW-TERMS
- package manager | KEEP | package manager | Package များကို စီမံခန့်ခွဲသည့် tool (ဥပမာ npm, yarn, pnpm)
- Command Line Interface (CLI) | KEEP | Command Line Interface (CLI) | Terminal command ဖြင့် အသုံးပြုသည့် tool
- codebase | KEEP | codebase | Project တစ်ခုလုံး၏ source code အစုအဝေး
- route | KEEP | route | Application ၏ URL လမ်းကြောင်း
- utility function | KEEP | utility function | နေရာအများတွင် ပြန်လည်အသုံးပြုနိုင်သော အကူ function
- static asset | KEEP | static asset | ပုံများကဲ့သို့ မပြောင်းလဲဘဲ တိုက်ရိုက်သုံးသည့် ဖိုင်များ
- root | KEEP | root | Project folder structure ၏ အပေါ်ဆုံး ပင်မနေရာ
- placeholder data | MY+EN | ယာယီအစားထိုး data (placeholder data) | Database/API မရှိသေးမီ အစားထိုးသုံးသည့် နမူနာ data
- seed | KEEP | seed (seed လုပ်) | Database ထဲသို့ ကနဦး data ထည့်သွင်းခြင်း
- type-safety | KEEP | type-safety | Data type မှန်ကန်မှုကို စစ်ဆေးကာကွယ်ပေးနိုင်စွမ်း
- database schema | KEEP | database schema | Database ၏ table နှင့် data ဖွဲ့စည်းပုံ
- development server | KEEP | development server | Code ရေးသားစဉ် စက်ထဲ၌ စမ်းသပ် run သည့် server
- port | KEEP | port | Network/server ချိတ်ဆက်သည့် နံပါတ် (ဥပမာ 3000)
-->