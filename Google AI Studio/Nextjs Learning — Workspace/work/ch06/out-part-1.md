---
chapter: 06
title: Setting Up Your Database
title_my: Database ကို ပြင်ဆင်သတ်မှတ်ခြင်း
source: https://nextjs.org/learn/dashboard-app/setting-up-your-database
type: translation
status: draft
---
[အခန်း 06](https://nextjs.org/learn/dashboard-app/setting-up-your-database)

# Database ကို ပြင်ဆင်သတ်မှတ်ခြင်း (Setting Up Your Database)

Dashboard ပေါ်မှာ ဆက်လက်မလုပ်ဆောင်နိုင်ခင် data အချို့ လိုအပ်ပါလိမ့်မယ်။ ဒီအခန်းမှာ [Vercel ရဲ့ marketplace integration တွေ](https://vercel.com/marketplace?category=storage) ထဲက တစ်ခုကနေ PostgreSQL database တစ်ခုကို ပြင်ဆင်သတ်မှတ်သွားမှာ ဖြစ်ပါတယ်။ PostgreSQL နဲ့ ရင်းနှီးပြီးသားဖြစ်ပြီး ကိုယ်ပိုင် database provider ကိုပဲ သုံးချင်တယ်ဆိုရင်တော့ ဒီအခန်းကို ကျော်ပြီး ကိုယ့်ဘာသာ ပြင်ဆင်သတ်မှတ်နိုင်ပါတယ်။ မဟုတ်ဘူးဆိုရင်တော့ ဆက်သွားကြရအောင်!

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

@@IMG_1|alt=@@

Project ကို GitHub ပေါ် push လုပ်ပါ။

@@IMG_2|alt=@@

Vercel အကောင့်တစ်ခု ပြင်ဆင်ပြီး instant preview တွေနဲ့ deployment တွေအတွက် GitHub repo ကို ချိတ်ဆက်ပါ။

Postgres database တစ်ခု ဖန်တီးပြီး project နဲ့ ချိတ်ဆက်ပါ။

Database ကို ကနဦး data တွေနဲ့ seed လုပ်ပါ။

## GitHub repository တစ်ခု ဖန်တီးခြင်း (Create a GitHub repository)

စတင်ဖို့အတွက် repository ကို GitHub ပေါ် push မလုပ်ရသေးရင် push လုပ်လိုက်ကြရအောင်။ ဒါက database ပြင်ဆင်သတ်မှတ်ဖို့နဲ့ deploy လုပ်ဖို့ကို ပိုပြီးလွယ်ကူစေပါလိမ့်မယ်။

Repository ပြင်ဆင်သတ်မှတ်ရာမှာ အကူအညီလိုအပ်တယ်ဆိုရင် [GitHub ပေါ်က ဒီလမ်းညွှန်](https://help.github.com/en/github/getting-started-with-github/create-a-repo) ကို ကြည့်ရှုနိုင်ပါတယ်။

> **သိထားသင့်တာ:**
> 
> - GitLab ဒါမှမဟုတ် Bitbucket လိုမျိုး တခြား git provider တွေကိုလည်း သုံးနိုင်ပါတယ်။
> - GitHub ကို အခုမှ စသုံးသူဖြစ်တယ်ဆိုရင် ပိုမိုရိုးရှင်းလွယ်ကူတဲ့ development လုပ်ငန်းစဉ် (development workflow) အတွက် [GitHub Desktop App](https://desktop.github.com/) ကို သုံးဖို့ အကြံပြုပါတယ်။

## Vercel အကောင့်တစ်ခု ဖန်တီးခြင်း (Create a Vercel account)

အကောင့်တစ်ခု ဖန်တီးဖို့ [vercel.com/signup](https://vercel.com/signup) ကို သွားပါ။ အခမဲ့ဖြစ်တဲ့ "hobby" plan ကို ရွေးချယ်ပါ။ GitHub နဲ့ Vercel အကောင့်တွေကို ချိတ်ဆက်ဖို့ **Continue with GitHub** ကို ရွေးချယ်ပါ။

## Project ကို ချိတ်ဆက်ပြီး deploy လုပ်ခြင်း (Connect and deploy your project)

နောက်တစ်ဆင့်အနေနဲ့ ခုနက ဖန်တီးထားတဲ့ GitHub repository ကို ရွေးချယ်ပြီး **import** လုပ်နိုင်တဲ့ ဒီမျက်နှာပြင်ဆီ ရောက်ရှိသွားပါလိမ့်မယ်:

@@IMG_3|alt=User ရဲ့ GitHub Repository စာရင်းနဲ့ import project မျက်နှာပြင်ကို ပြသနေတဲ့ Vercel Dashboard screenshot@@

Project ကို နာမည်ပေးပြီး **Deploy** ကို နှိပ်ပါ။

@@IMG_4|alt=Project name field နဲ့ deploy button ကို ပြသနေတဲ့ Deployment မျက်နှာပြင်@@

ဟေး! 🎉 သင့် project ကို အခု deploy လုပ်ပြီးသွားပါပြီ။

@@IMG_5|alt=Project name၊ domain နဲ့ deployment အခြေအနေကို ပြသနေတဲ့ Project overview မျက်နှာပြင်@@

GitHub repository ကို ချိတ်ဆက်ထားခြင်းအားဖြင့် **main** branch ဆီ ပြောင်းလဲမှုတွေ push လုပ်လိုက်တိုင်း Vercel က ဘာ configuration မှ မလိုဘဲ application ကို အလိုအလျောက် redeploy လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။ Pull request တွေ ဖွင့်တဲ့အခါမှာလည်း [instant preview URL တွေ](https://vercel.com/docs/deployments/environments#preview-environment-pre-production#preview-urls) ကို ရရှိမှာဖြစ်ပြီး ဒါတွေက deployment error တွေကို စောစီးစွာ ရှာဖွေတွေ့ရှိစေနိုင်သလို အကြံပြုချက်ရယူဖို့အတွက် team member တွေဆီ project ရဲ့ preview ကို မျှဝေပေးနိုင်စေပါတယ်။

## Postgres database တစ်ခု ဖန်တီးခြင်း (Create a Postgres database)

နောက်တစ်ဆင့်အနေနဲ့ database တစ်ခု ပြင်ဆင်သတ်မှတ်ဖို့ **Continue to Dashboard** ကို နှိပ်ပြီး project dashboard ထဲက **Storage** tab ကို ရွေးချယ်ပါ။ **Create Database** ကို ရွေးချယ်ပါ။ သင့် Vercel အကောင့် ဖန်တီးခဲ့တဲ့ အချိန်ပေါ် မူတည်ပြီး Neon ဒါမှမဟုတ် Supabase လိုမျိုး ရွေးချယ်စရာတွေကို တွေ့ရနိုင်ပါတယ်။ နှစ်သက်ရာ provider ကို ရွေးချယ်ပြီး **Continue** ကို နှိပ်ပါ။

@@IMG_6|alt=KV၊ Blob နဲ့ Edge Config တို့နဲ့အတူ Postgres ရွေးချယ်စရာကို ပြသနေတဲ့ Connect Store မျက်နှာပြင်@@

လိုအပ်ရင် region နဲ့ storage plan ကို ရွေးချယ်ပါ။ Vercel project တွေအားလုံးအတွက် [default region](https://vercel.com/docs/functions/configuring-functions/region) က **Washington D.C (iad1)** ဖြစ်ပြီး data request တွေအတွက် [နှောင့်နှေးကြန့်ကြာမှု (latency)](https://developer.mozilla.org/en-US/docs/Web/Performance/Understanding_latency) ကို လျှော့ချဖို့ ရွေးချယ်လို့ရနိုင်ရင် ဒါကို ရွေးချယ်ဖို့ အကြံပြုပါတယ်။

@@IMG_7|alt=Database နာမည်နဲ့ region ကို ပြသနေတဲ့ Database ဖန်တီးမှု modal@@

ချိတ်ဆက်ပြီးသွားရင် `.env.local` tab ဆီ သွားပြီး **Show secret** နဲ့ **Copy Snippet** ကို နှိပ်ပါ။ Copy မကူးခင် လျှို့ဝှက်အချက်အလက်တွေကို ဖော်ပြဖို့ သေချာအောင် လုပ်ပါ။

@@IMG_8|alt=ဝှက်ထားတဲ့ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေကို ပြသနေတဲ့ .env.local tab@@

သင့် code editor ဆီ သွားပြီး `.env.example` ဖိုင် (file) ကို **`.env`** လို့ နာမည်ပြောင်းပါ။ Vercel ကနေ copy ကူးလာတဲ့ အကြောင်းအရာတွေကို paste ထည့်လိုက်ပါ။

> **အရေးကြီး:** GitHub ပေါ် push လုပ်တဲ့အခါ database လျှို့ဝှက်အချက်အလက်တွေ ပေါက်ကြားမသွားစေဖို့ `.gitignore` ဖိုင်ထဲ သွားပြီး ignore လုပ်ထားတဲ့ ဖိုင်တွေထဲမှာ `.env` ပါဝင်နေကြောင်း သေချာအောင် စစ်ဆေးပါ။

## Database ကို seed လုပ်ခြင်း (Seed your database)

အခုဆိုရင် database ကို ဖန်တီးပြီးပြီဖြစ်လို့ ကနဦး data အချို့နဲ့ seed လုပ်လိုက်ကြရအောင်။

Browser ထဲကနေ ဝင်ရောက်အသုံးပြုနိုင်တဲ့ API တစ်ခုကို ထည့်သွင်းပေးထားပြီး အဲဒီ API က database ထဲကို ကနဦး data အစုအဝေးတစ်ခု ထည့်သွင်းပေးမယ့် seed script တစ်ခုကို run ပေးမှာ ဖြစ်ပါတယ်။

အဲဒီ script က table တွေ ဖန်တီးဖို့အတွက် **SQL** ကို သုံးထားပြီး table တွေ ဖန်တီးပြီးတဲ့နောက်မှာ `placeholder-data.ts` ဖိုင်ထဲက data တွေနဲ့ ဖြည့်သွင်းပေးမှာ ဖြစ်ပါတယ်။

သင့် local development server က `pnpm run dev` နဲ့ run နေကြောင်း သေချာစစ်ဆေးပြီး browser ထဲမှာ [`localhost:3000/seed`](http://localhost:3000/seed) ဆီ ဝင်ရောက်ကြည့်ပါ။ ပြီးဆုံးသွားတဲ့အခါ browser ထဲမှာ "Database seeded successfully" ဆိုတဲ့ စာသားကို တွေ့ရပါလိမ့်မယ်။ အားလုံးပြီးစီးသွားပြီဆိုရင်တော့ ဒီဖိုင်ကို ဖျက်ပစ်နိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Database တွေနဲ့ ပတ်သက်တဲ့အခါ 'seeding' ဆိုတာ ဘာလဲ။

A

Database ထဲက data အားလုံးကို ဖျက်ပစ်ခြင်း

B

Database ရဲ့ schema ကို import လုပ်ခြင်း

C

Database ထဲကို ကနဦး data အစုအဝေးတစ်ခု ထည့်သွင်းခြင်း

D

Database တစ်ခုထဲက table တွေကြားမှာ relationship တွေ ဖန်တီးခြင်း

> **ပြဿနာ ဖြေရှင်းခြင်း (Troubleshooting)**:
> 
> - .env ဖိုင်ထဲကို copy မကူးထည့်ခင် database လျှို့ဝှက်အချက်အလက်တွေကို ဖော်ကြည့်ဖို့ သေချာအောင် လုပ်ပါ။
> - အဲဒီ script က user ရဲ့ password ကို hash လုပ်ဖို့ `bcrypt` ကို သုံးထားတာဖြစ်ပြီး `bcrypt` က သင့် environment နဲ့ အဆင်မပြေဘူးဆိုရင် အဲဒီအစား [`bcryptjs`](https://www.npmjs.com/package/bcryptjs) ကို သုံးဖို့ script ကို ပြင်ဆင်နိုင်ပါတယ်။
> - Database ကို seed လုပ်နေစဉ် ပြဿနာတစ်စုံတစ်ရာ ကြုံတွေ့ရပြီး script ကို ပြန် run ချင်တယ်ဆိုရင် database query interface ထဲမှာ `DROP TABLE tablename` ကို run ပြီး ရှိပြီးသား table တွေကို ဖျက်ပစ် (drop လုပ်) နိုင်ပါတယ်။ အသေးစိတ်ကို အောက်က [query များ လုပ်ဆောင်ခြင်း အပိုင်း](https://nextjs.org/learn/dashboard-app/setting-up-your-database#executing-queries) မှာ ကြည့်ရှုပါ။ ဒါပေမဲ့ သတိထားရမှာက ဒီ command က table တွေနဲ့ အဲဒီထဲက data အားလုံးကို ဖျက်ပစ်မှာ ဖြစ်ပါတယ်။ အခုသုံးနေတဲ့ နမူနာ app မှာတော့ ယာယီအစားထိုး data (placeholder data) တွေနဲ့ လုပ်ဆောင်နေတာမို့ ဒီလိုလုပ်လို့ ရပေမယ့် production app မှာတော့ ဒီ command ကို မ run သင့်ပါဘူး။

## Query များ လုပ်ဆောင်ခြင်း (Executing queries)

အရာအားလုံး မျှော်လင့်ထားတဲ့အတိုင်း အလုပ်လုပ်နေကြောင်း သေချာစေဖို့ query တစ်ခု လုပ်ဆောင်ကြည့်ရအောင်။ Database ကို query လုပ်ဖို့အတွက် နောက်ထပ် Route Handler တစ်ခုဖြစ်တဲ့ `app/query/route.ts` ကို သုံးပါမယ်။ ဒီဖိုင်ထဲမှာ အောက်ပါ SQL query ပါဝင်တဲ့ `listInvoices()` function တစ်ခုကို တွေ့ရပါလိမ့်မယ်။

@@CODE_1@@

ဖိုင်ကို uncomment လုပ်ပါ၊ `Response.json() block` ကို ဖယ်ရှားပါ၊ ပြီးရင် browser ထဲမှာ [`localhost:3000/query`](http://localhost:3000/query) ဆီ သွားပါ။ ငွေတောင်းခံလွှာ (invoice) ရဲ့ `amount` နဲ့ `name` ကို ပြန်ပေးတာ တွေ့ရပါလိမ့်မယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

ဒီငွေတောင်းခံလွှာက ဘယ်ဖောက်သည် (customer) နဲ့ သက်ဆိုင်သလဲ။

A

Lee Robinson

B

Evil Rabbit

C

Delba de Oliveira

D

Michael Novotny

<!-- NEW-TERMS
- database | KEEP | database | database schema / database query စသည်တို့နှင့်အညီ KEEP
- PostgreSQL | KEEP | PostgreSQL | Database စနစ် နာမည်
- marketplace integration | KEEP | marketplace integration | Vercel marketplace ချိတ်ဆက်မှု
- provider | KEEP | provider | database provider / git provider
- GitHub | KEEP | GitHub | Platform နာမည်
- git | KEEP | git | Version control စနစ် နာမည်
- account | MY | အကောင့် |
- push | KEEP | push (push လုပ်) | Git repository သို့ code တင်ခြင်း
- branch | KEEP | branch | Git branch
- pull request | KEEP | pull request | Git pull request
- preview URL | KEEP | preview URL | Vercel preview deployment URL
- deployment | KEEP | deployment | Application deploy လုပ်မှု
- Neon | KEEP | Neon | Postgres provider နာမည်
- Supabase | KEEP | Supabase | Postgres provider နာမည်
- region | KEEP | region | Server/Database တည်ရှိရာ cloud region
- latency | MY+EN | နှောင့်နှေးကြန့်ကြာမှု (latency) | Data request ကြန့်ကြာချိန်
- development workflow | MY+EN | development လုပ်ငန်းစဉ် (development workflow) | Development လုပ်ဆောင်မှု အဆင့်ဆင့်
- table | KEEP | table | Database table
- Troubleshooting | MY+EN | ပြဿနာ ဖြေရှင်းခြင်း (Troubleshooting) | ပြဿနာရှာဖွေဖြေရှင်းမှု
- drop | MY+EN | ဖျက်ပစ် (drop လုပ်) | Database table ဖျက်ပစ်ခြင်း
- customer | MY+EN | ဖောက်သည် (customer) | ငွေတောင်းခံလွှာနှင့် သက်ဆိုင်သည့် customer
-->