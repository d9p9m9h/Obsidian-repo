---
chapter: 14
title: Adding Authentication
title_my: Authentication ထည့်သွင်းခြင်း
source: https://nextjs.org/learn/dashboard-app/adding-authentication
type: translation
status: draft
glossary: "_glossary@2.1"
---
[အခန်း 14](https://nextjs.org/learn/dashboard-app/adding-authentication)

# Authentication ထည့်သွင်းခြင်း (Adding Authentication)

ပြီးခဲ့တဲ့ အခန်းမှာတော့ form validation ထည့်သွင်းတာနဲ့ အသုံးပြုရလွယ်ကူမှု (accessibility) ကို မြှင့်တင်တာတွေ လုပ်ပြီး ငွေတောင်းခံလွှာ (invoice) route တွေ တည်ဆောက်တာကို အပြီးသတ်ခဲ့ပါပြီ။ ဒီအခန်းမှာတော့ dashboard ထဲကို authentication ထည့်သွင်းသွားမှာ ဖြစ်ပါတယ်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

authentication ဆိုတာ ဘာလဲ။

![](https://nextjs.org/_next/static/immutable/media/logo-next-dark.1oybuvpermeie.svg)

NextAuth.js ကို သုံးပြီး ကိုယ့် app ထဲ authentication ထည့်သွင်းနည်း။

Proxy ကို သုံးပြီး user တွေကို redirect လုပ်ကာ ကိုယ့် route တွေကို ကာကွယ်နည်း။

![](https://nextjs.org/_next/static/immutable/media/logo-react-dark.1kumm5o_446uk.svg)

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

```
import AcmeLogo from '@/app/ui/acme-logo';
import LoginForm from '@/app/ui/login-form';
import { Suspense } from 'react';
 
export default function LoginPage() {
  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
          <div className="w-32 text-white md:w-36">
            <AcmeLogo />
          </div>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
```

ဒီ page က `<LoginForm />` ကို import လုပ်ထားတာ တွေ့ရမှာဖြစ်ပြီး အဲဒီ component ကို ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ update လုပ်သွားမှာ ဖြစ်ပါတယ်။ ဒီ component ဟာ ဝင်ရောက်လာတဲ့ request (URL search params) ထဲက အချက်အလက်တွေကို ရယူသုံးစွဲမှာ ဖြစ်တဲ့အတွက် React `<Suspense>` နဲ့ အုပ်ပေးထားတာ ဖြစ်ပါတယ်။

## NextAuth.js (NextAuth.js)

Application ထဲကို authentication ထည့်သွင်းဖို့ [NextAuth.js](https://nextjs.authjs.dev/) ကို အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ NextAuth.js က session တွေ စီမံခန့်ခွဲတာ၊ sign-in နဲ့ sign-out လုပ်တာတွေအပြင် တခြား authentication ဆိုင်ရာ ရှုပ်ထွေးမှု အများစုကို အလိုအလျောက် ကိုင်တွယ်ဖြေရှင်းပေးပါတယ်။ ဒီ feature တွေကို ကိုယ်တိုင် အစအဆုံး ရေးသားဖန်တီးနိုင်ပေမယ့် အချိန်ကုန်ပြီး အမှားအယွင်း ဖြစ်နိုင်ခြေ များပါတယ်။ NextAuth.js ကတော့ ဒီလုပ်ငန်းစဉ်ကို ရိုးရှင်းလွယ်ကူစေပြီး Next.js application တွေအတွက် auth ဆိုင်ရာ တစ်စုတစ်စည်းတည်းသော ဖြေရှင်းချက်တစ်ခုကို ပေးစွမ်းပါတယ်။

## NextAuth.js ကို ပြင်ဆင်သတ်မှတ်ခြင်း (Setting up NextAuth.js)

Terminal ထဲမှာ အောက်ပါ command ကို run ပြီး NextAuth.js ကို install လုပ်ပါ-

Terminal

```
pnpm i next-auth@beta
```

ဒီနေရာမှာ Next.js 14+ နဲ့ တွဲဖက်အသုံးပြုနိုင်တဲ့ NextAuth.js ရဲ့ `beta` version ကို install လုပ်နေတာ ဖြစ်ပါတယ်။

နောက်တစ်ဆင့်အနေနဲ့ application အတွက် secret key တစ်ခု ထုတ်ယူပါ။ ဒီ key ကို cookie တွေကို encrypt လုပ်ဖို့ အသုံးပြုပြီး user session တွေရဲ့ လုံခြုံရေးကို သေချာစေပါတယ်။ Terminal ထဲမှာ အောက်ပါ command ကို run ပြီး ထုတ်ယူနိုင်ပါတယ်-

Terminal

```
# macOS
openssl rand -base64 32
# Windows can use https://generate-secret.vercel.app/32
```

ပြီးရင် `.env` ဖိုင် (file) ထဲမှာ ထုတ်ယူထားတဲ့ key ကို `AUTH_SECRET` variable ထဲ ထည့်ပေးပါ-

.env

```
AUTH_SECRET=your-secret-key
```

Production မှာ auth အလုပ်လုပ်ဖို့အတွက် Vercel project ထဲက environment variables တွေကိုလည်း update လုပ်ပေးဖို့ လိုပါတယ်။ Vercel ပေါ်မှာ environment variables တွေ ဘယ်လိုထည့်ရမလဲဆိုတာကို ဒီ [လမ်းညွှန်](https://vercel.com/docs/environment-variables) မှာ ကြည့်ရှုနိုင်ပါတယ်။

### pages option ထည့်သွင်းခြင်း (Adding the pages option)

Project ရဲ့ root နေရာမှာ `authConfig` object ကို export ပေးတဲ့ `auth.config.ts` ဖိုင်တစ်ခု ဖန်တီးပါ။ ဒီ object ထဲမှာ NextAuth.js အတွက် configuration option တွေ ပါဝင်မှာ ဖြစ်ပါတယ်။ လောလောဆယ်မှာတော့ `pages` option တစ်ခုတည်းပဲ ပါဝင်ဦးမှာပါ-

/auth.config.ts

```
import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  pages: {
    signIn: '/login',
  },
} satisfies NextAuthConfig;
```

Custom sign-in၊ sign-out နဲ့ error page တွေအတွက် route ကို သတ်မှတ်ပေးဖို့ `pages` option ကို သုံးနိုင်ပါတယ်။ ဒါက မဖြစ်မနေ ထည့်ရမှာတော့ မဟုတ်ပေမယ့် `pages` option ထဲမှာ `signIn: '/login'` လို့ ထည့်လိုက်ခြင်းအားဖြင့် user ကို NextAuth.js ရဲ့ မူရင်း page အစား ကိုယ်တိုင်ဖန်တီးထားတဲ့ login page ဆီကို redirect လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

## Next.js Proxy နဲ့ route တွေကို ကာကွယ်ခြင်း (Protecting your routes with Next.js Proxy)

နောက်တစ်ဆင့်အနေနဲ့ route တွေကို ကာကွယ်ပေးမယ့် logic ကို ထည့်သွင်းပါ။ ဒါက user တွေ login ဝင်မထားဘဲ dashboard page တွေကို ဝင်ရောက်ကြည့်ရှုလို့ မရအောင် တားဆီးပေးပါလိမ့်မယ်။

/auth.config.ts

```
import type { NextAuthConfig } from 'next-auth';
 
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
```

`authorized` callback ကို [Next.js Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) နဲ့ page တစ်ခုဆီ ဝင်ရောက်ဖို့ request မှာ ခွင့်ပြုချက် (authorized) ရှိမရှိ စစ်ဆေးအတည်ပြုရာမှာ အသုံးပြုပါတယ်။ ဒါကို request တစ်ခု မပြီးဆုံးခင်မှာ ခေါ်ယူအသုံးပြုပြီး `auth` နဲ့ `request` property တွေပါတဲ့ object တစ်ခုကို လက်ခံရရှိပါတယ်။ `auth` property ထဲမှာ user ရဲ့ session ပါဝင်ပြီး `request` property ထဲမှာတော့ ဝင်ရောက်လာတဲ့ request ပါဝင်ပါတယ်။

`providers` option ဆိုတာကတော့ မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။ လောလောဆယ်မှာတော့ NextAuth config ပြည့်စုံစေဖို့ အလွတ် array တစ်ခုအနေနဲ့ ထားထားတာပါ။ ဒီအကြောင်းကို [Credentials provider ထည့်သွင်းခြင်း](https://nextjs.org/learn/dashboard-app/adding-authentication#adding-the-credentials-provider) အပိုင်းမှာ ပိုပြီး လေ့လာရပါလိမ့်မယ်။

နောက်တစ်ဆင့်အနေနဲ့ `authConfig` object ကို Proxy ဖိုင်တစ်ခုထဲ import လုပ်ဖို့ လိုအပ်ပါတယ်။ Project ရဲ့ root နေရာမှာ `proxy.ts` လို့ခေါ်တဲ့ ဖိုင်တစ်ခု ဖန်တီးပြီး အောက်ပါ code ကို ကူးထည့်ပါ-

/proxy.ts

```
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
 
export default NextAuth(authConfig).auth;
 
export const config = {
  // https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
```

ဒီနေရာမှာ NextAuth.js ကို `authConfig` object နဲ့ စတင်သတ်မှတ် (initialize လုပ်) ပြီး `auth` property ကို export ပေးထားပါတယ်။ ဒါ့အပြင် သတ်မှတ်ထားတဲ့ path တွေပေါ်မှာပဲ run စေဖို့ Proxy ထဲက `matcher` option ကိုလည်း သုံးထားပါတယ်။

ဒီအလုပ်အတွက် Proxy ကို အသုံးပြုခြင်းရဲ့ အားသာချက်ကတော့ Proxy က authentication ကို စစ်ဆေးအတည်ပြုပြီးတဲ့အထိ ကာကွယ်ထားတဲ့ route တွေကို render စတင်လုပ်မှာတောင် မဟုတ်တဲ့အတွက် application ရဲ့ လုံခြုံရေးနဲ့ စွမ်းဆောင်ရည် (performance) နှစ်ခုလုံးကို ပိုမိုကောင်းမွန်စေတာပဲ ဖြစ်ပါတယ်။

### Password ကို hash လုပ်ခြင်း (Password hashing)

Password တွေကို database ထဲ မသိမ်းဆည်းခင် **hash** လုပ်ထားတာဟာ ကောင်းမွန်တဲ့ အလေ့အကျင့်တစ်ခု ဖြစ်ပါတယ်။ Hashing ဆိုတာ password တစ်ခုကို ကျပန်းပုံစံပေါ်နေတဲ့ သတ်မှတ်အရှည်ရှိ စာလုံးတန်းတစ်ခုအဖြစ် ပြောင်းလဲပေးတာဖြစ်ပြီး user ရဲ့ data တွေ ပေါက်ကြားသွားရင်တောင် လုံခြုံရေးအလွှာတစ်ခုအနေနဲ့ ကာကွယ်ပေးနိုင်ပါတယ်။

Database ကို seed လုပ်ခဲ့တုန်းက user ရဲ့ password ကို database ထဲ မသိမ်းခင် hash လုပ်ဖို့ `bcrypt` လို့ခေါ်တဲ့ package ကို သုံးခဲ့ပါတယ်။ user ရိုက်ထည့်လိုက်တဲ့ password နဲ့ database ထဲက password တူညီမှု ရှိမရှိ တိုက်ဆိုင်စစ်ဆေးဖို့ ဒီအခန်းရဲ့ နောက်ပိုင်းမှာ အဲဒါကို _ထပ်မံ_ အသုံးပြုရပါဦးမယ်။ ဒါပေမယ့် `bcrypt` package အတွက် သီးခြားဖိုင်တစ်ခု ဖန်တီးပေးဖို့ လိုအပ်ပါတယ်။ ဘာကြောင့်လဲဆိုတော့ `bcrypt` ဟာ Next.js Proxy မှာ မရနိုင်တဲ့ Node.js API တွေအပေါ် မှီခိုနေလို့ ဖြစ်ပါတယ်။

`authConfig` object ကို ဖြန့်ထည့် (spread လုပ်) ထားတဲ့ `auth.ts` လို့ခေါ်တဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ-

/auth.ts

```
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
});
```

### Credentials provider ထည့်သွင်းခြင်း (Adding the Credentials provider)

နောက်တစ်ဆင့်အနေနဲ့ NextAuth.js အတွက် `providers` option ကို ထည့်သွင်းပေးဖို့ လိုပါတယ်။ `providers` ဆိုတာ Google ဒါမှမဟုတ် GitHub လိုမျိုး မတူညီတဲ့ login နည်းလမ်းတွေကို စာရင်းသွင်းထားတဲ့ array တစ်ခု ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာအတွက်တော့ [Credentials provider](https://authjs.dev/getting-started/providers/credentials-tutorial) တစ်ခုတည်းကိုပဲ အဓိကထား အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။

Credentials provider က user တွေကို username နဲ့ password သုံးပြီး login ဝင်နိုင်အောင် ခွင့်ပြုပေးပါတယ်။

/auth.ts

```
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [Credentials({})],
});
```

> **သိထားသင့်တာ:**
> 
> [OAuth](https://authjs.dev/getting-started/providers/oauth-tutorial) ဒါမှမဟုတ် [email](https://authjs.dev/getting-started/providers/email-tutorial) လိုမျိုး တခြားရွေးချယ်စရာ provider တွေလည်း ရှိပါသေးတယ်။ ရွေးချယ်နိုင်တဲ့ စာရင်းအပြည့်အစုံကို [NextAuth.js docs](https://authjs.dev/getting-started/providers) မှာ ကြည့်ရှုနိုင်ပါတယ်။

### Sign-in လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the sign in functionality)

Authentication logic ကို ကိုင်တွယ်ဖို့ `authorize` function ကို အသုံးပြုနိုင်ပါတယ်။ Server Actions တွေလိုပဲ database ထဲမှာ user ရှိမရှိ မစစ်ဆေးခင် email နဲ့ password ကို validate လုပ်ဖို့ `zod` ကို သုံးနိုင်ပါတယ်-

/auth.ts

```
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);
      },
    }),
  ],
});
```

Credentials တွေကို validate လုပ်ပြီးတဲ့နောက် database ထဲကနေ user ကို query လုပ်ရှာဖွေပေးမယ့် `getUser` function အသစ်တစ်ခု ဖန်တီးပါ။

/auth.ts

```
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
async function getUser(email: string): Promise<User | undefined> {
  try {
    const user = await sql<User[]>`SELECT * FROM users WHERE email=${email}`;
    return user[0];
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);
 
        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email);
          if (!user) return null;
        }
 
        return null;
      },
    }),
  ],
});
```

ပြီးရင် password တွေ တူညီမှု ရှိမရှိ စစ်ဆေးဖို့ `bcrypt.compare` ကို ခေါ်ယူပါ-

/auth.ts

```
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
// ...
 
export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        // ...
 
        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          const user = await getUser(email);
          if (!user) return null;
          const passwordsMatch = await bcrypt.compare(password, user.password);
 
          if (passwordsMatch) return user;
        }
 
        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});
```

နောက်ဆုံးအနေနဲ့ password တွေ တူညီတယ်ဆိုရင် user ကို return ပြန်ပေးပြီး မတူညီဘူးဆိုရင်တော့ user login ဝင်လို့မရအောင် `null` ကို return ပြန်ပေးရပါမယ်။

### Login form ကို update လုပ်ခြင်း (Updating the login form)

အခု auth logic ကို login form နဲ့ ချိတ်ဆက်ပေးဖို့ လိုအပ်ပါတယ်။ `actions.ts` ဖိုင်ထဲမှာ `authenticate` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါ။ ဒီ action က `auth.ts` ထဲကနေ `signIn` function ကို import လုပ်ရမှာ ဖြစ်ပါတယ်-

/app/lib/actions.ts

```
'use server';
 
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
 
// ...
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}
```

တကယ်လို့ `'CredentialsSignin'` error ဖြစ်ပေါ်ခဲ့ရင် သင့်လျော်တဲ့ error message တစ်ခု ပြသပေးရပါမယ်။ NextAuth.js error တွေအကြောင်းကို [documentation](https://errors.authjs.dev/) မှာ လေ့လာနိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ `login-form.tsx` component ထဲမှာ server action ကို ခေါ်သုံးဖို့၊ form errors တွေကို ကိုင်တွယ်ဖို့နဲ့ form ရဲ့ pending state ကို ပြသဖို့ React ရဲ့ `useActionState` ကို အသုံးပြုနိုင်ပါတယ်-

app/ui/login-form.tsx

```
'use client';
 
import { lusitana } from '@/app/ui/fonts';
import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
import { useActionState } from 'react';
import { authenticate } from '@/app/lib/actions';
import { useSearchParams } from 'next/navigation';
 
export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
 
  return (
    <form action={formAction} className="space-y-3">
      <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
        <h1 className={`${lusitana.className} mb-3 text-2xl`}>
          Please log in to continue.
        </h1>
        <div className="w-full">
          <div>
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="email"
            >
              Email
            </label>
            <div className="relative">
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                required
              />
              <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
          <div className="mt-4">
            <label
              className="mb-3 mt-5 block text-xs font-medium text-gray-900"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <input
                className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                id="password"
                type="password"
                name="password"
                placeholder="Enter password"
                required
                minLength={6}
              />
              <KeyIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>
        <input type="hidden" name="redirectTo" value={callbackUrl} />
        <Button className="mt-4 w-full" aria-disabled={isPending}>
          Log in <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
        </Button>
        <div
          className="flex h-8 items-end space-x-1"
          aria-live="polite"
          aria-atomic="true"
        >
          {errorMessage && (
            <>
              <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-500">{errorMessage}</p>
            </>
          )}
        </div>
      </div>
    </form>
  );
}
```

## Logout လုပ်ဆောင်ချက် ထည့်သွင်းခြင်း (Adding the logout functionality)

`<SideNav />` ထဲကို logout လုပ်ဆောင်ချက် ထည့်သွင်းဖို့ `<form>` element ထဲမှာ `auth.ts` က `signOut` function ကို ခေါ်ယူအသုံးပြုပါ-

/ui/dashboard/sidenav.tsx

```
import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import AcmeLogo from '@/app/ui/acme-logo';
import { PowerIcon } from '@heroicons/react/24/outline';
import { signOut } from '@/auth';
 
export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2">
      // ...
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>
        <form
          action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}
        >
          <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block">Sign Out</div>
          </button>
        </form>
      </div>
    </div>
  );
}
```

## စမ်းသပ်အသုံးပြုကြည့်ခြင်း (Try it out)

အခု စမ်းသပ်ကြည့်လိုက်ပါ။ အောက်ပါ credentials တွေကို အသုံးပြုပြီး application ထဲကို login ဝင်တာနဲ့ log out ထွက်တာတွေ လုပ်နိုင်ပြီ ဖြစ်ပါတယ်-

- Email: `user@nextmail.com`
- Password: `123456`
