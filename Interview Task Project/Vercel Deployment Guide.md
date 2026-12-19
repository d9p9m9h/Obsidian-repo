ကောင်းပါတယ်၊ ဒီ message က "Deployment not required" ကနေ **Depar က deploy လုပ်မယ်** လို့ ပြောင်းလိုက်တာဖြစ်ပါတယ်။ ဒါကို Notion မှာ ရေးဖို့ approve လုပ်ပေးပါ (အောက်ဆုံးမှာ ပြထားပါတယ်)။

## အရင်ရှင်းထားချင်တာ

**Branch ခွဲရုံနဲ့ deploy မရပ်ပါဘူး။** Vercel docs အရ default က branch တိုင်းမှာ push တိုင်း deployment ဖြစ်ပါတယ်။ `main` ကို Production၊ တခြား branch ကို Preview deployment အဖြစ် ဖန်တီးပါတယ်။ Preview မဖြစ်စေချင်ရင် `vercel.json` ထဲက `git.deploymentEnabled` နဲ့ branch တစ်ခုချင်းစီကို ပိတ်ရပါတယ်။

## Guide

**အပိုင်း A: Vercel မချိတ်ခင် (local)**

1. `git status` က clean ဖြစ်ကြောင်း စစ်ပါ။ `pnpm build` ကို ကိုယ်တိုင် run ပြီး အောင်ကြောင်း မြင်ပါ။
2. Working branch ခွဲပါ၊ နာမည်ကို `dev` လို့ ယူထားပါတယ် (ကြိုက်တာပေးလို့ရပါတယ်):
    
    ```
    git switch -c dev
    git push -u origin dev
    ```
    
    Vercel မချိတ်ရသေးတော့ ဒီ push က deploy မဖြစ်ပါဘူး။
    
3. ဒီနောက်ပိုင်း code ပြင်တာ `dev` ပေါ်မှာပဲ လုပ်ပါ။ `main` ကို deploy လုပ်ချင်တဲ့အခါမှ merge လုပ်ပါ။

**အပိုင်း B: Vercel မှာ import**  
4. vercel.com မှာ GitHub နဲ့ login ဝင်ပါ။ **Add New → Project** ကနေ `d9p9m9h/qa-studio` ကို Import လုပ်ပါ။ GitHub App ကို repo ကို access ပေးရပါမယ်။  
5. Framework က **Next.js** လို့ auto detect ဖြစ်မယ်ဆိုတာ စစ်ပါ။ Build/Install command တွေ မပြောင်းပါနဲ့။ Environment Variables မလိုပါဘူး (code ထဲ `process.env` မရှိပါ)။  
6. **Production Branch** က `main` ဖြစ်နေကြောင်း စစ်ပါ (Project Settings → Git)။ ပြီးရင် **Deploy** နှိပ်ပါ။  
7. Build log ကို ဖတ်ပါ။ အထူးသဖြင့် ဘယ် **pnpm version** နဲ့ **Node version** သုံးလဲဆိုတာ ကြည့်ပါ။ Error ရှိရင် log ကို ကျွန်တော့်ဆီ paste လုပ်ပါ။

**အပိုင်း C: `dev` push တွေကို deploy မဖြစ်အောင် ပိတ်ချင်ရင်**  
8. Repo root မှာ `vercel.json` ဖန်တီးပါ:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": {
    "deploymentEnabled": {
      "dev": false
    }
  }
}
```

9. ဒီ file ကို `dev` ပေါ်မှာ commit လုပ်ပြီး `main` ကိုလည်း merge လုပ်ပါ။ Config က push လုပ်လိုက်တဲ့ commit ထဲက file ကို ဖတ်တာမို့ `dev` မှာ ရှိနေဖို့လိုပါတယ်။
10. Test လုပ်ပါ: `dev` မှာ အသေးအမွှားပြင်ပြီး push လုပ်ကာ Vercel dashboard ရဲ့ Deployments မှာ အသစ်မပေါ်ကြောင်း ကြည့်ပါ။

**အပိုင်း D: နေ့စဉ် workflow**

- ပြင်တယ်: `dev` မှာ commit/push (ပိတ်ထားရင် deploy မဖြစ်)။
- Deploy လုပ်ချင်တဲ့အခါ:
    
    ```
    git switch main
    git merge dev
    git push
    git switch dev
    ```
    
    `main` push က Production deploy ကို စတင်ပါမယ်။
    

**အပိုင်း E: Deploy ပြီးရင် စမ်းရမယ့်အရာ**  
Live URL မှာ Source နဲ့ Translated paste လုပ်ပြီး Validate နှိပ်ပါ။ Markdown Draft Editor ကို ဖွင့်ပါ (Load/Apply)။ File upload ကို စမ်းပါ။ ဖုန်းထဲက browser နဲ့လည်း ဖွင့်ကြည့်ပါ။ Local မှာ မစမ်းရသေးတဲ့ mobile width ကို ဒီမှာ စစ်လို့ရပါတယ်။

## Confirmed facts

- `git.deploymentEnabled` ကို branch နာမည်နဲ့ `false` သတ်မှတ်လို့ရတာ Vercel docs မှာ ရှိပါတယ်။
- Repo မှာ `.vercel` ကို `.gitignore` လုပ်ထားပြီးသားပါ။

## Needs verification

- `pnpm@12.28.0` ကို Vercel က လက်ခံမလား။ Docs table မှာ pnpm 6–10 ပဲ ပါပါတယ်။ အဆင့် 7 မှာ build log ကနေ စစ်ပါ။ အဆင်မပြေရင် Corepack (`ENABLE_EXPERIMENTAL_COREPACK=1`) ဒါမှမဟုတ် `packageManager` ကို ပြောင်းဖို့ ဆုံးဖြတ်ရပါမယ်။ ဒါက သင့်ရဲ့ pnpm decision ဖြစ်လို့ options ပြပြီး သင်ရွေးရမှာပါ။
- `next.config.ts` ထဲက experimental options တွေ Vercel ပေါ်မှာ အလုပ်လုပ်မလား မစမ်းရသေးပါ။
- Vercel community မှာ "branch ရဲ့ ပထမဆုံး push ကို `deploymentEnabled` က တားနိုင်လား" ဆိုတဲ့ မေးခွန်းတွေ ရှိပေမယ့် ကျွန်တော်တွေ့တဲ့ ရလဒ်တွေထဲမှာ တရားဝင်အဖြေ မတွေ့ပါဘူး။ ဒါကြောင့် `dev` ကို Vercel မချိတ်ခင် ကြိုတင် push လုပ်ခိုင်းတာပါ။

## Notion မှာ ရေးဖို့ အဆိုပြုချက် (approve ပေးရင်)

Decision Log ထဲက Deployment row ကို "Depar က Vercel deploy ကိုယ်တိုင် လုပ်မယ် (2026-12-19)" လို့ update လုပ်မယ်။ Branch strategy (`dev` နဲ့ `main`) ကိုလည်း ထည့်မယ်။ Open item အနေနဲ့ pnpm 12 compatibility ကို မှတ်မယ်။ ဒီတစ်ခါ edit ကို ပြင်ပြီး exact text ကို အရင်ပြပါမယ်။ Notion ကို deploy ပြီးမှ ရေးမလား၊ အခုပဲ ရေးမလား ပြောပေးပါ။