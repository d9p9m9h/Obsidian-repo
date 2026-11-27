---
chapter: 14
title: Adding Authentication
title_my: Authentication ထည့်သွင်းခြင်း
source: https://nextjs.org/learn/dashboard-app/adding-authentication
type: translation
status: draft
---
[အခန်း 14](https://nextjs.org/learn/dashboard-app/adding-authentication)

# Authentication ထည့်သွင်းခြင်း (Adding Authentication)

ပြီးခဲ့တဲ့ အခန်းမှာတော့ form validation ထည့်သွင်းတာနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ကို မြှင့်တင်တာတွေ လုပ်ပြီး ငွေတောင်းခံလွှာ (invoice) route တွေ တည်ဆောက်တာကို အပြီးသတ်ခဲ့ပါပြီ။ ဒီအခန်းမှာတော့ dashboard ထဲကို authentication ထည့်သွင်းသွားမှာ ဖြစ်ပါတယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

authentication ဆိုတာ ဘာလဲ။

@@IMG_1|alt=@@

NextAuth.js ကို သုံးပြီး ကိုယ့် app ထဲ authentication ထည့်သွင်းနည်း။

Proxy ကို သုံးပြီး user တွေကို redirect လုပ်ကာ ကိုယ့် route တွေကို ကာကွယ်နည်း။

@@IMG_2|alt=@@

pending state တွေနဲ့ form errors တွေကို ကိုင်တွယ်ဖို့ React ရဲ့ `useActionState` ကို အသုံးပြုနည်း။

## Authentication ဆိုတာ ဘာလဲ? (What is authentication?)

Authentication ဟာ ယနေ့ခေတ် web application အများစုရဲ့ အရေးကြီးတဲ့ အစိတ်အပိုင်းတစ်ခု ဖြစ်ပါတယ်။ ဒါက user တစ်ယောက်ဟာ သူပြောတဲ့သူ ဟုတ်မဟုတ် စနစ်ကနေ စစ်ဆေးတဲ့ နည်းလမ်း ဖြစ်ပါတယ်။

လုံခြုံမှုရှိတဲ့ website တစ်ခုဟာ user ရဲ့ ကိုယ်ပိုင်အထောက်အထား (identity) ကို စစ်ဆေးဖို့ နည်းလမ်းပေါင်းစုံကို သုံးလေ့ရှိပါတယ်။ ဥပမာအားဖြင့် username နဲ့ password ထည့်ပြီးတဲ့အခါ website က device ဆီကို verification code တစ်ခု ပို့ပေးတာမျိုး ဒါမှမဟုတ် Google Authenticator လို ပြင်ပ app တစ်ခုခုကို သုံးတာမျိုး လုပ်နိုင်ပါတယ်။ ဒီ 2-factor authentication (2FA) က လုံခြုံရေး (security) ကို ပိုမိုမြှင့်တင်ပေးပါတယ်။ တစ်စုံတစ်ယောက်က password ကို သိသွားရင်တောင် သီးသန့် token မပါဘဲ အကောင့်ထဲ ဝင်ရောက်နိုင်မှာ မဟုတ်ပါဘူး။

### Authentication နဲ့ Authorization နှိုင်းယှဉ်ချက် (Authentication vs. Authorization)

Web development မှာ authentication နဲ့ authorization တို့ဟာ မတူညီတဲ့ အခန်းကဏ္ဍတွေကနေ လုပ်ဆောင်ကြပါတယ်-

- **Authentication** ဆိုတာ user ဟာ သူပြောတဲ့သူ အမှန်တကယ် ဟုတ်မဟုတ် သေချာအောင် စစ်ဆေးတာ ဖြစ်ပါတယ်။ username နဲ့ password လို ကိုယ့်မှာရှိတဲ့ အရာတစ်ခုခုနဲ့ ကိုယ်ပိုင်အထောက်အထားကို သက်သေပြရတာ ဖြစ်ပါတယ်။
- **Authorization** ကတော့ နောက်တစ်ဆင့် ဖြစ်ပါတယ်။ user ရဲ့ ကိုယ်ပိုင်အထောက်အထားကို အတည်ပြုပြီးတာနဲ့ application ရဲ့ ဘယ်အပိုင်းတွေကို သုံးစွဲခွင့်ရှိတယ်ဆိုတာကို authorization က ဆုံးဖြတ်ပေးပါတယ်။

ဒါကြောင့် authentication က ဘယ်သူလဲဆိုတာကို စစ်ဆေးပေးပြီး authorization ကတော့ application ထဲမှာ ဘာတွေလုပ်နိုင်တယ်၊ ဘာတွေကို ဝင်ရောက်ကြည့်ရှုခွင့်ရှိတယ်ဆိုတာကို ဆုံးဖြတ်ပေးတာ ဖြစ်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အောက်ပါတို့ထဲက ဘယ်အချက်က authentication နဲ့ authorization တို့ရဲ့ ကွာခြားချက်ကို အကောင်းဆုံး ဖော်ပြထားသလဲ?

A

Authentication က ဘာတွေကို ဝင်ရောက်ခွင့်ရှိတယ်ဆိုတာ ဆုံးဖြတ်ပေးပြီး Authorization က ကိုယ်ပိုင်အထောက်အထားကို စစ်ဆေးအတည်ပြုပေးတယ်။

B

Authentication နဲ့ authorization နှစ်ခုလုံးက application ရဲ့ ဘယ်အပိုင်းတွေကို user ဝင်ရောက်ခွင့်ရှိတယ်ဆိုတာ ဆုံးဖြတ်ပေးတယ်။

C

Authentication က ကိုယ်ပိုင်အထောက်အထားကို စစ်ဆေးအတည်ပြုပေးပြီး Authorization က ဘာတွေကို ဝင်ရောက်ခွင့်ရှိတယ်ဆိုတာ ဆုံးဖြတ်ပေးတယ်။

D

ကွာခြားချက် မရှိပါဘူး။ စကားလုံးနှစ်ခုလုံးက အတူတူပါပဲ။

## Login route ဖန်တီးခြင်း (Creating the login route)

Application ထဲမှာ `/login` လို့ခေါ်တဲ့ route အသစ်တစ်ခု ဖန်တီးပြီး အောက်ပါ code ကို ကူးထည့်ပြီး စတင်လိုက်ပါ-

/app/login/page.tsx

@@CODE_1@@

ဒီ page က `<LoginForm />` ကို import လုပ်ထားတာ တွေ့ရမှာဖြစ်ပြီး အဲဒီ component ကို ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ update လုပ်သွားမှာ ဖြစ်ပါတယ်။ ဒီ component ဟာ ဝင်ရောက်လာတဲ့ request (URL search params) ထဲက အချက်အလက်တွေကို ရယူသုံးစွဲမှာ ဖြစ်တဲ့အတွက် React `<Suspense>` နဲ့ အုပ်ပေးထားတာ ဖြစ်ပါတယ်။

## NextAuth.js (NextAuth.js)

Application ထဲကို authentication ထည့်သွင်းဖို့ [NextAuth.js](https://nextjs.authjs.dev/) ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ NextAuth.js က session တွေ စီမံခန့်ခွဲတာ၊ sign-in နဲ့ sign-out လုပ်တာတွေအပြင် တခြား authentication ဆိုင်ရာ ရှုပ်ထွေးမှု အများစုကို အလိုအလျောက် ကိုင်တွယ်ဖြေရှင်းပေးပါတယ်။ ဒီ feature တွေကို ကိုယ်တိုင် အစအဆုံး ရေးသားဖန်တီးနိုင်ပေမယ့် အချိန်ကုန်ပြီး အမှားအယွင်း ဖြစ်နိုင်ခြေ များပါတယ်။ NextAuth.js ကတော့ ဒီလုပ်ငန်းစဉ်ကို ရိုးရှင်းလွယ်ကူစေပြီး Next.js application တွေအတွက် auth ဆိုင်ရာ တစ်စုတစ်စည်းတည်းသော ဖြေရှင်းချက်တစ်ခုကို ပေးစွမ်းပါတယ်။

## NextAuth.js ကို ပြင်ဆင်သတ်မှတ်ခြင်း (Setting up NextAuth.js)

Terminal ထဲမှာ အောက်ပါ command ကို run ပြီး NextAuth.js ကို install လုပ်ပါ-

Terminal

@@CODE_2@@

ဒီနေရာမှာ Next.js 14+ နဲ့ တွဲဖက်အသုံးပြုနိုင်တဲ့ NextAuth.js ရဲ့ `beta` version ကို install လုပ်နေတာ ဖြစ်ပါတယ်။

နောက်တစ်ဆင့်အနေနဲ့ application အတွက် secret key တစ်ခု ထုတ်ယူပါ။ ဒီ key ကို cookie တွေကို encrypt လုပ်ဖို့ အသုံးပြုပြီး user session တွေရဲ့ လုံခြုံရေးကို သေချာစေပါတယ်။ Terminal ထဲမှာ အောက်ပါ command ကို run ပြီး ထုတ်ယူနိုင်ပါတယ်-

Terminal

@@CODE_3@@

ပြီးရင် `.env` ဖိုင် (file) ထဲမှာ ထုတ်ယူထားတဲ့ key ကို `AUTH_SECRET` variable ထဲ ထည့်ပေးပါ-

.env

@@CODE_4@@

Production မှာ auth အလုပ်လုပ်ဖို့အတွက် Vercel project ထဲက environment variables တွေကိုလည်း update လုပ်ပေးဖို့ လိုပါတယ်။ Vercel ပေါ်မှာ environment variables တွေ ဘယ်လိုထည့်ရမလဲဆိုတာကို ဒီ [လမ်းညွှန်](https://vercel.com/docs/environment-variables) မှာ ကြည့်ရှုနိုင်ပါတယ်။

### pages option ထည့်သွင်းခြင်း (Adding the pages option)

Project ရဲ့ root နေရာမှာ `authConfig` object ကို export ပေးတဲ့ `auth.config.ts` ဖိုင်တစ်ခု ဖန်တီးပါ။ ဒီ object ထဲမှာ NextAuth.js အတွက် configuration option တွေ ပါဝင်မှာ ဖြစ်ပါတယ်။ လောလောဆယ်မှာတော့ `pages` option တစ်ခုတည်းပဲ ပါဝင်ဦးမှာပါ-

/auth.config.ts

@@CODE_5@@

Custom sign-in၊ sign-out နဲ့ error page တွေအတွက် route ကို သတ်မှတ်ပေးဖို့ `pages` option ကို သုံးနိုင်ပါတယ်။ ဒါက မဖြစ်မနေ ထည့်ရမှာတော့ မဟုတ်ပေမယ့် `pages` option ထဲမှာ `signIn: '/login'` လို့ ထည့်လိုက်ခြင်းအားဖြင့် user ကို NextAuth.js ရဲ့ မူရင်း page အစား ကိုယ်တိုင်ဖန်တီးထားတဲ့ login page ဆီကို redirect လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

## Next.js Proxy နဲ့ route တွေကို ကာကွယ်ခြင်း (Protecting your routes with Next.js Proxy)

နောက်တစ်ဆင့်အနေနဲ့ route တွေကို ကာကွယ်ပေးမယ့် logic ကို ထည့်သွင်းပါ။ ဒါက user တွေ login ဝင်မထားဘဲ dashboard page တွေကို ဝင်ရောက်ကြည့်ရှုလို့ မရအောင် တားဆီးပေးပါလိမ့်မယ်။

/auth.config.ts

@@CODE_6@@

`authorized` callback ကို [Next.js Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) နဲ့ page တစ်ခုဆီ ဝင်ရောက်ဖို့ request မှာ ခွင့်ပြုချက် (authorized) ရှိမရှိ စစ်ဆေးအတည်ပြုရာမှာ အသုံးပြုပါတယ်။ ဒါကို request တစ်ခု မပြီးဆုံးခင်မှာ ခေါ်ယူအသုံးပြုပြီး `auth` နဲ့ `request` property တွေပါတဲ့ object တစ်ခုကို လက်ခံရရှိပါတယ်။ `auth` property ထဲမှာ user ရဲ့ session ပါဝင်ပြီး `request` property ထဲမှာတော့ ဝင်ရောက်လာတဲ့ request ပါဝင်ပါတယ်။

`providers` option ဆိုတာကတော့ မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။ လောလောဆယ်မှာတော့ NextAuth config ပြည့်စုံစေဖို့ အလွတ် array တစ်ခုအနေနဲ့ ထားထားတာပါ။ ဒီအကြောင်းကို [Credentials provider ထည့်သွင်းခြင်း](https://nextjs.org/learn/dashboard-app/adding-authentication#adding-the-credentials-provider) အပိုင်းမှာ ပိုပြီး လေ့လာရပါလိမ့်မယ်။

နောက်တစ်ဆင့်အနေနဲ့ `authConfig` object ကို Proxy ဖိုင်တစ်ခုထဲ import လုပ်ဖို့ လိုအပ်ပါတယ်။ Project ရဲ့ root နေရာမှာ `proxy.ts` လို့ခေါ်တဲ့ ဖိုင်တစ်ခု ဖန်တီးပြီး အောက်ပါ code ကို ကူးထည့်ပါ-

/proxy.ts

@@CODE_7@@

ဒီနေရာမှာ NextAuth.js ကို `authConfig` object နဲ့ စတင်သတ်မှတ် (initialize လုပ်) ပြီး `auth` property ကို export ပေးထားပါတယ်။ ဒါ့အပြင် သတ်မှတ်ထားတဲ့ path တွေပေါ်မှာပဲ run စေဖို့ Proxy ထဲက `matcher` option ကိုလည်း သုံးထားပါတယ်။

ဒီအလုပ်အတွက် Proxy ကို အသုံးပြုခြင်းရဲ့ အားသာချက်ကတော့ Proxy က authentication ကို စစ်ဆေးအတည်ပြုပြီးတဲ့အထိ ကာကွယ်ထားတဲ့ route တွေကို render စတင်လုပ်မှာတောင် မဟုတ်တဲ့အတွက် application ရဲ့ လုံခြုံရေးနဲ့ စွမ်းဆောင်ရည် (performance) နှစ်ခုလုံးကို ပိုမိုကောင်းမွန်စေတာပဲ ဖြစ်ပါတယ်။

### Password ကို hash လုပ်ခြင်း (Password hashing)

Password တွေကို database ထဲ မသိမ်းဆည်းခင် **hash** လုပ်ထားတာဟာ ကောင်းမွန်တဲ့ အလေ့အကျင့်တစ်ခု ဖြစ်ပါတယ်။ Hashing ဆိုတာ password တစ်ခုကို ကျပန်းပုံစံပေါ်နေတဲ့ သတ်မှတ်အရှည်ရှိ စာလုံးတန်းတစ်ခုအဖြစ် ပြောင်းလဲပေးတာဖြစ်ပြီး user ရဲ့ data တွေ ပေါက်ကြားသွားရင်တောင် လုံခြုံရေးအလွှာတစ်ခုအနေနဲ့ ကာကွယ်ပေးနိုင်ပါတယ်။

Database ကို seed လုပ်ခဲ့တုန်းက user ရဲ့ password ကို database ထဲ မသိမ်းခင် hash လုပ်ဖို့ `bcrypt` လို့ခေါ်တဲ့ package ကို သုံးခဲ့ပါတယ်။ user ရိုက်ထည့်လိုက်တဲ့ password နဲ့ database ထဲက password တူညီမှု ရှိမရှိ တိုက်ဆိုင်စစ်ဆေးဖို့ ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ အဲဒါကို _ထပ်မံ_ အသုံးပြုရပါဦးမယ်။ ဒါပေမယ့် `bcrypt` package အတွက် သီးခြားဖိုင်တစ်ခု ဖန်တီးပေးဖို့ လိုအပ်ပါတယ်။ ဘာကြောင့်လဲဆိုတော့ `bcrypt` ဟာ Next.js Proxy မှာ မရနိုင်တဲ့ Node.js API တွေအပေါ် မှီခိုနေလို့ ဖြစ်ပါတယ်။

`authConfig` object ကို ဖြန့်ထည့် (spread လုပ်) ထားတဲ့ `auth.ts` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ-

/auth.ts

@@CODE_8@@

### Credentials provider ထည့်သွင်းခြင်း (Adding the Credentials provider)

နောက်တစ်ဆင့်အနေနဲ့ NextAuth.js အတွက် `providers` option ကို ထည့်သွင်းပေးဖို့ လိုပါတယ်။ `providers` ဆိုတာ Google ဒါမှမဟုတ် GitHub လိုမျိုး မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာအတွက်တော့ [Credentials provider](https://authjs.dev/getting-started/providers/credentials-tutorial) တစ်ခုတည်းကိုပဲ အဓိကထား အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။

Credentials provider က user တွေကို username နဲ့ password သုံးပြီး login ဝင်နိုင်အောင် ခွင့်ပြုပေးပါတယ်။

/auth.ts

@@CODE_9@@

> **သိထားသင့်တာ:**
> 
> [OAuth](https://authjs.dev/getting-started/providers/oauth-tutorial) ဒါမှမဟုတ် [email](https://authjs.dev/getting-started/providers/email-tutorial) လိုမျိုး တခြားရွေးချယ်စရာ provider တွေလည်း ရှိပါသေးတယ်။ ရွေးချယ်နိုင်တဲ့ စာရင်းအပြည့်အစုံကို [NextAuth.js docs](https://authjs.dev/getting-started/providers) မှာ ကြည့်ရှုနိုင်ပါတယ်။

### Sign-in လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the sign in functionality)

Authentication logic ကို ကိုင်တွယ်ဖို့ `authorize` function ကို အသုံးပြုနိုင်ပါတယ်။ Server Actions တွေလိုပဲ database ထဲမှာ user ရှိမရှိ မစစ်ဆေးခင် email နဲ့ password ကို validate လုပ်ဖို့ `zod` ကို သုံးနိုင်ပါတယ်-

/auth.ts

@@CODE_10@@

Credentials တွေကို validate လုပ်ပြီးတဲ့နောက် database ထဲကနေ user ကို query လုပ်ရှာဖွေပေးမယ့် `getUser` function အသစ်တစ်ခု ဖန်တီးပါ။

/auth.ts

@@CODE_11@@

ပြီးရင် password တွေ တူညီမှု ရှိမရှိ စစ်ဆေးဖို့ `bcrypt.compare` ကို ခေါ်ယူပါ-

/auth.ts

@@CODE_12@@

နောက်ဆုံးအနေနဲ့ password တွေ တူညီတယ်ဆိုရင် user ကို return ပြန်ပေးပြီး မတူညီဘူးဆိုရင်တော့ user login ဝင်လို့မရအောင် `null` ကို return ပြန်ပေးရပါမယ်။

### Login form ကို update လုပ်ခြင်း (Updating the login form)

အခု auth logic ကို login form နဲ့ ချိတ်ဆက်ပေးဖို့ လိုအပ်ပါတယ်။ `actions.ts` ဖိုင်ထဲမှာ `authenticate` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါ။ ဒီ action က `auth.ts` ထဲကနေ `signIn` function ကို import လုပ်ရမှာ ဖြစ်ပါတယ်-

/app/lib/actions.ts

@@CODE_13@@

တကယ်လို့ `'CredentialsSignin'` error ဖြစ်ပေါ်ခဲ့ရင် သင့်လျော်တဲ့ error message တစ်ခု ပြသပေးရပါမယ်။ NextAuth.js error တွေအကြောင်းကို [documentation](https://errors.authjs.dev/) မှာ လေ့လာနိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ `login-form.tsx` component ထဲမှာ server action ကို ခေါ်သုံးဖို့၊ form errors တွေကို ကိုင်တွယ်ဖို့နဲ့ form ရဲ့ pending state ကို ပြသဖို့ React ရဲ့ `useActionState` ကို အသုံးပြုနိုင်ပါတယ်-

app/ui/login-form.tsx

@@CODE_14@@

## Logout လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the logout functionality)

`<SideNav />` ထဲကို logout လုပ်ဆောင်ချက် ထည့်သွင်းဖို့ `<form>` element ထဲမှာ `auth.ts` က `signOut` function ကို ခေါ်ယူအသုံးပြုပါ-

/ui/dashboard/sidenav.tsx

@@CODE_15@@

## စမ်းသပ်အသုံးပြုကြည့်ခြင်း (Try it out)

အခု စမ်းသပ်ကြည့်လိုက်ပါ။ အောက်ပါ credentials တွေကို အသုံးပြုပြီး application ထဲကို login ဝင်တာနဲ့ log out ထွက်တာတွေ လုပ်နိုင်ပြီ ဖြစ်ပါတယ်-

- Email: `user@nextmail.com`
- Password: `123456`

<!-- NEW-TERMS
- 2-factor authentication (2FA) | KEEP | 2-factor authentication (2FA) | လုံခြုံရေးနှစ်ဆင့် စစ်ဆေးမှု
- verification code | KEEP | verification code | အတည်ပြုကုဒ်
- token | KEEP | token | Authentication token
- identity | MY+EN | ကိုယ်ပိုင်အထောက်အထား (identity) | User မည်သူမည်ဝါဖြစ်ကြောင်း အထောက်အထား
- session | KEEP | session | User login session
- environment variables | KEEP | environment variables | .env ဖိုင်နှင့် hosting ရှိ variable များ
- production | KEEP | production | တကယ့်အသုံးပြုသူများအတွက် deploy လုပ်ထားသော အခြေအနေ
- secret key | KEEP | secret key | Cookie encrypt လုပ်ရန် လျှို့ဝှက် key
- encrypt | KEEP | encrypt (encrypt လုပ်) | Data ကို ကုဒ်သွင်းကာကွယ်ခြင်း
- callback | KEEP | callback | Function တစ်ခုအတွင်း ခေါ်ယူအသုံးပြုသည့် function
- credentials | KEEP | credentials | Login ဝင်ရန် အကောင့်အချက်အလက် (email/username နှင့် password)
- pending state | KEEP | pending state | Action လုပ်ဆောင်နေဆဲ စောင့်ဆိုင်းရသည့် အခြေအနေ
- initialize | MY+EN | စတင်သတ်မှတ် (initialize လုပ်) | Library/object ကို စတင်အသုံးပြုရန် ပြင်ဆင်ခြင်း
- spread | MY+EN | ဖြန့်ထည့် (spread လုပ်) | JavaScript spread syntax ဖြင့် object property များ ထည့်သွင်းခြင်း
-->