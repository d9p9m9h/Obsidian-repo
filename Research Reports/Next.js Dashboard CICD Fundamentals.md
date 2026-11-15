# Stage 5.1 CI/CD Fundamentals: Software Delivery Lifecycle and Browser Verification Mental Model

ရှိပြီးသား Next.js App Router Dashboard သင်ခန်းစာ ပရောဂျက် (`d9p9m9h/nextjs-dashboard-learning`) နှင့် Playwright End-to-End (E2E) testing အတွက် Stage 5.1 (CI/CD Fundamentals) ၏ အခြေခံ သဘောတရား မူဘောင် (mental model) ကို စနစ်တကျ တည်ဆောက်ပေးထားသည့် သုတေသန အစီရင်ခံစာ ဖြစ်သည်။ Local computer ပေါ်တွင် ကုဒ်ပြင်ဆင်မှု စတင်ချိန်မှစ၍ Git နှင့် GitHub မှတစ်ဆင့် ပူးပေါင်းဆောင်ရွက်ခြင်း၊ GitHub Actions ဖြင့် အလိုအလျောက် စစ်ဆေးခြင်း (CI)၊ Vercel ဖြင့် Preview နှင့် Production deployment များ တင်ခြင်း၊ Neon database branch များကို ဘေးကင်းစွာ ခွဲခြားအသုံးပြုခြင်းနှင့် Playwright ဖြင့် browser အစစ်အတွင်း အလုပ်လုပ်ပုံကို စစ်ဆေးခြင်းတို့သည် တစ်ခုချင်းစီ သီးခြားတာဝန်ယူမှုရှိပြီး အချင်းချင်း မည်သို့ချိတ်ဆက် စီးဆင်းနေသည်ကို နားလည်နိုင်ရန် ရှင်းလင်းဖော်ပြထားသည်။

အဓိက တွေ့ရှိချက်အနေဖြင့် Continuous Integration (CI)၊ Continuous Delivery နှင့် Continuous Deployment တို့သည် အလိုအလျောက် လုပ်ဆောင်နိုင်စွမ်း အဆင့်ဆင့် ကွာခြားသော အလေ့အကျင့်များ ဖြစ်ကြပြီး၊ CI workflow အောင်မြင်ခြင်း သို့မဟုတ် Vercel deployment တစ်ခု အောင်မြင်ခြင်းသည် user-facing browser flows များ အမှန်တကယ် အလုပ်လုပ်ကြောင်း သက်သေမဟုတ်ကြောင်း ခွဲခြားသိမြင်ရန် လိုအပ်သည်။ ထို့အပြင် 2026-11-15 ရက်စွဲ၌ စစ်ဆေးချိန်တွင် GitHub repository (`https://github.com/d9p9m9h/nextjs-dashboard-learning`) ကို တိုက်ရိုက် ဝင်ရောက်ကြည့်ရှုနိုင်ခြင်း မရှိခဲ့သဖြင့် ပေးပို့ထားသော မူကြမ်း စာရွက်စာတမ်း ၄ ခုမှ ပရောဂျက် အချက်အလက်အားလုံးကို ယခင် မှတ်တမ်းဟောင်း (historical checkpoint) သို့မဟုတ် မစစ်ဆေးရသေးသော အခြေအနေ (unverified) အဖြစ်သာ သတ်မှတ်ထားပြီး မည်သည့် YAML၊ configuration သို့မဟုတ် database ပြောင်းလဲမှုကိုမျှ အဆိုပြုမထားပါ။

## 1. Research Objective

ဤသုတေသန၏ ရည်ရွယ်ချက်မှာ Playwright E2E testing ပါဝင်သော ရှိပြီးသား Next.js App Router Dashboard အက်ပလီကေးရှင်းတစ်ခုအတွက် မှန်ကန်ပြီး လက်တွေ့ကျသော software delivery lifecycle mental model ကို တည်ဆောက်ပေးရန် ဖြစ်သည်။ Developer တစ်ဦး၏ local code ပြောင်းလဲမှုများသည် Git/GitHub၊ automated CI checks၊ cloud deployment နှင့် browser verification အဆင့်များကို မည်သို့ ဖြတ်သန်းသွားသည်ကို နားလည်စေပြီး နောက်ပိုင်း Stage 5.2–5.6 တွင် လက်တွေ့ implementation ပြုလုပ်ရန် စဉ်းစားသည့်အခါ tool တစ်ခုချင်းစီ၏ တာဝန်၊ ချိတ်ဆက်ပုံနှင့် ဘေးကင်းရေး ကန့်သတ်ချက်များကို ကိုယ်တိုင် ခွဲခြမ်းစိတ်ဖြာနိုင်စေရန် ဖြစ်သည်။

## 2. Scope

ဤအစီရင်ခံစာသည် Stage 5 ၏ ပထမဆုံး သင်ခန်းစာ module ဖြစ်သော Stage 5.1 — CI/CD Fundamentals အတိုင်းအတာအတွင်း၌သာ အာရုံစိုက်ထားသည်။ ပါဝင်သည့် အကြောင်းအရာများမှာ CI၊ Continuous Delivery နှင့် Continuous Deployment ကွာခြားချက်များ၊ end-to-end developer workflow၊ tool ၇ ခု (Git, GitHub, GitHub Actions, Next.js, Playwright, Vercel, Neon) ၏ သီးခြားတာဝန်များ၊ pipeline တည်ဆောက်ပုံ၊ pipeline စစ်ဆေးမှု အမျိုးအစားများ၊ browser verification ထားရှိနိုင်သည့် နေရာများ၊ environment separation နှင့် database/secret safety အခြေခံများ ဖြစ်ကြသည်။

အောက်ပါ လုပ်ဆောင်ချက်များကို ဤသုတေသန၏ အတိုင်းအတာပြင်ပ (Out of Scope) အဖြစ် တိကျစွာ ချန်လှပ်ထားသည်—

1. GitHub Actions YAML workflow ဖိုင်များ ရေးသားခြင်း သို့မဟုတ် ပြင်ဆင်ခြင်း မပြုလုပ်ပါ။
    
2. CI/CD pipeline၊ Vercel Preview environment သို့မဟုတ် Playwright configuration (`playwright.config.ts`) ကို လက်တွေ့ ပြုပြင်သတ်မှတ်ခြင်း မပြုလုပ်ပါ။
    
3. Package များ၊ Node.js/pnpm ဗားရှင်းများ သို့မဟုတ် Playwright browser binary များကို install လုပ်ခြင်းနှင့် upgrade တင်ခြင်း မပြုလုပ်ပါ။
    
4. Neon database schema migration၊ data write၊ reset သို့မဟုတ် seed operation များ အဆိုပြုခြင်း မပြုလုပ်ပါ။
    
5. Secrets သို့မဟုတ် credentials များကို တောင်းခံခြင်း၊ ဖော်ပြခြင်း မပြုလုပ်ဘဲ Stage 5.2–5.6 ရှိ optional capability များကို မဖြစ်မနေ လုပ်ဆောင်ရမည်ဟု ယူဆချက် မထားပါ။
    

## 3. Key Findings

Stage 5.1 အတွက် အဓိက တွေ့ရှိချက်များကို သဘောတရား ခိုင်မာမှုနှင့် အထောက်အထား အခြေအနေအလိုက် `Stable concept`၊ `Current`၊ `Version-specific`၊ `Historical` နှင့် `Unverified` ဟူ၍ အောက်ပါအတိုင်း ခွဲခြားဖော်ပြအပ်သည်—

1. **[Stable concept] CI၊ Continuous Delivery နှင့် Continuous Deployment သည် တစ်ဆင့်ပြီးတစ်ဆင့် မြင့်တက်သွားသော delivery အလေ့အကျင့်များ ဖြစ်ကြသည်:** ပရောဂျက်၏ အခြေခံ သဘောတရား မူကြမ်းနှင့် GitHub Actions CI documentation တို့အရ CI သည် ကုဒ်ပြောင်းလဲမှုများကို မကြာခဏ ပေါင်းစည်း၍ အလိုအလျောက် စစ်ဆေးပေးခြင်း ဖြစ်ပြီး deployment ပြုလုပ်ရန် မလိုအပ်ပါ။ Continuous Delivery သည် စစ်ဆေးပြီးသား ကုဒ်ကို အချိန်မရွေး release လုပ်နိုင်သည့် အဆင့်အထိ အဆင်သင့် ပြင်ဆင်ပေးထားပြီး Production တင်ရန် လူသား၏ ဆုံးဖြတ်ချက် (manual release decision) ပါဝင်နိုင်သည်။ Continuous Deployment သည် သတ်မှတ်ထားသော အလိုအလျောက် စစ်ဆေးမှုအားလုံး အောင်မြင်ပါက လူသား၏ ထပ်ဆင့် ခွင့်ပြုချက် မလိုဘဲ Production သို့ အလိုအလျောက် ထုတ်လွှင့်ပေးခြင်း ဖြစ်သည်။
    
2. **[Stable concept] Git push၊ CI pass နှင့် Deployment success တို့သည် မတူညီသော အထောက်အထားများကိုသာ ပေးသည်:** `git push` သည် ကုဒ်ကို remote repository သို့ ပေးပို့ရုံသာ ဖြစ်ပြီး ကုဒ်မှန်ကန်ကြောင်း သက်သေမဟုတ်ပါ။ CI run အောင်မြင်ခြင်းသည် သတ်မှတ်ထားသော runner ပေါ်ရှိ static/build/test စစ်ဆေးမှုများ exit code 0 ဖြင့် ပြီးဆုံးကြောင်းသာ သက်သေပြပြီး Vercel deployment အောင်မြင်ခြင်းသည်လည်း build နှင့် deploy process ပြီးဆုံးကြောင်းသာ ပြသကာ browser အတွင်း user flow များ အလုပ်လုပ်ကြောင်း သက်သေမဟုတ်ပါ။
    
3. **[Current] Tool ၇ ခုစလုံးတွင် သီးခြားစီ ကွဲပြားသော တာဝန်နှင့် data flow များ ရှိကြသည်:** Git သည် local version history ကို မှတ်တမ်းတင်ပြီး GitHub သည် remote repo နှင့် PR/status check collaboration ကို စီမံသည်။ GitHub Actions သည် repository events များအပေါ် အခြေခံ၍ workflow/job များကို runner ပေါ်တွင် run ပေးသည်။ Next.js သည် App Router UI နှင့် server/client bundle များကို compile လုပ်၍ serve လုပ်ပေးပြီး Playwright သည် browser အစစ်ဖြင့် user interactions များကို verify လုပ်သည်။ Vercel သည် Preview နှင့် Production hosting/environments များကို စီမံပြီး Neon သည် serverless PostgreSQL data နှင့် isolated database branching ကို ပံ့ပိုးပေးသည်။
    
4. **[Current] Next.js `next build` နှင့် `next dev` တို့၏ runtime behavior မတူညီပါ:** Next.js App Router တွင် `next dev` သည် Turbopack ဖြင့် တောင်းဆိုသည့် route ကိုသာ lazy bundling လုပ်၍ `.next/dev` တွင် state သိမ်းဆည်းသော်လည်း `next build` သည် production အတွက် routes များကို compile/prerender လုပ်ပြီး TypeScript errors နှင့် Cache Components / request-time data errors (`params`, `cookies()`, `headers()`) များကို စစ်ဆေးဖော်ထုတ်ပေးသည်။
    
5. **[Current] Playwright CI လုပ်ဆောင်ချက်သည် local execution ထက် ပိုမိုတင်းကျပ်သော တည်ငြိမ်ရေး စည်းမျဉ်းများ လိုအပ်သည်:** Official Playwright CI documentation အရ CI တွင် stability ရရှိရန် sequential `workers: 1`၊ `forbidOnly`၊ `globalTimeout`၊ `retries` နှင့် failure trace (`on-first-retry`) တို့ကို အသုံးပြုရန် အကြံပြုထားပြီး Linux CI runner များတွင် browser binaries နှင့် OS dependencies များ (`--with-deps`) ထည့်သွင်းရန် လိုအပ်ကာ browser cache သိမ်းဆည်းခြင်းကို အကြံပြုမထားပါ။
    
6. **[Current] Vercel Preview Deployment များသည် Production environments များနှင့် သီးခြားခွဲထားပြီး default အားဖြင့် Protection ပါဝင်နိုင်သည်:** Vercel တွင် Preview deployments များသည် Preview-scoped environment variables များကိုသာ သုံးစွဲပြီး Production variables များကို မသုံးစွဲပါ။ New project များတွင် Standard Protection နှင့် Vercel Authentication တို့သည် default အဖြစ် စတင်တတ်သဖြင့် automated browser test များ ဝင်ရောက်စစ်ဆေးနိုင်ရန် Protection Bypass for Automation ကဲ့သို့သော စနစ်တကျ ခွင့်ပြုချက် လမ်းကြောင်း လိုအပ်သည်။
    
7. **[Current] GitHub Actions security တွင် `pull_request` နှင့် `pull_request_target` ယုံကြည်မှု နယ်နိမိတ် ကွာခြားသည်:** Fork မှလာသော PR များအတွက် `pull_request` trigger သည် secrets မပေးဘဲ read-only token ဖြင့် ဘေးကင်းစွာ run ပေးသော်လည်း `pull_request_target` သည် base repo ၏ secrets နှင့် write permissions များဖြင့် run သောကြောင့် PR code ကို checkout လုပ်၍ execute လုပ်မိပါက "pwn request" vulnerability ဖြစ်ပေါ်စေနိုင်သည်။
    
8. **[Current] Neon Database Branching သည် E2E စစ်ဆေးမှုများကို Production `main` နှင့် ခွဲထုတ်ပေးနိုင်သည်:** Neon သည် code changes နှင့် queries များကို စမ်းသပ်ရန် သီးခြား isolated test/preview branch များ ဖန်တီးနိုင်ပြီး Production `main` database ကို မထိခိုက်စေဘဲ ခွဲခြားထားနိုင်သည်။
    
9. **[Version-specific] Documentation ပါ လက်ရှိ ဗားရှင်းအချက်အလက်များ:** 2026-11-15 ရက်စွဲတွင် စစ်ဆေးသော Next.js App Router docs ၌ latest version အဖြစ် `v16.4.6` (minimum Node.js `20.9`, minimum TypeScript `v5.1.0`) ကို ဖော်ပြထားပြီး Playwright CI docs ဥပမာများတွင် `v1.64.1` container image ကိုလည်းကောင်း၊ official Playwright GitHub Releases တွင် Chromium `158.0.8127.18`, Firefox `159.0`, WebKit `27.2` ကိုလည်းကောင်း တွေ့ရှိရသည်။
    
10. **[Historical / Unverified] ပရောဂျက်၏ လက်ရှိ local နှင့် remote အခြေအနေများကို တိုက်ရိုက် အတည်မပြုနိုင်သေးပါ:** မူကြမ်း စာရွက်စာတမ်းများအရ Stages 1–4 ပြီးဆုံးခြင်း၊ Windows 11/Node.js `v26.13.0`/`pnpm@12.16.1`/`@playwright/test@1.65.0`၊ `master` default branch၊ SHA `1310159b64b927741d7a107606bfa283a7ab345c`၊ build step မပါသော CI workflow ဟောင်း၊ Vercel SSO protection နှင့် Neon `playwright-test` (`br-cold-night-bc445trr`) တို့ ရှိခဲ့ဖူးသော်လည်း ယခု သုတေသနတွင် `d9p9m9h/nextjs-dashboard-learning` repo ကို ဝင်ရောက်ကြည့်ရှုနိုင်ခြင်း မရှိသဖြင့် လက်ရှိ အခြေအနေအားလုံးမှာ `Unverified` ဖြစ်သည်။
    

## 4. Technical Explanation

### 4.1 CI, Continuous Delivery, and Continuous Deployment

Software တစ်ခုကို ရေးသားပြီး user များထံ ပို့ဆောင်ရာတွင် Continuous Integration (CI)၊ Continuous Delivery နှင့် Continuous Deployment ဟူသော အယူအဆ ၃ ခုသည် ဆက်စပ်နေသော်လည်း အလိုအလျောက် လုပ်ဆောင်သည့် နယ်ပယ်ချင်း မတူညီကြပါ။

**Continuous Integration (CI)** ဆိုသည်မှာ developer များ၏ ကုဒ်ပြောင်းလဲမှုများကို shared repository ထဲသို့ မကြာခဏ ပေါင်းစည်း (integrate) ပြီး ပေါင်းစည်းလိုက်တိုင်း အလိုအလျောက် စစ်ဆေးမှုများ (installation, linting, type checking, build validation, automated tests) ကို run ၍ အမှားများကို စောစီးစွာ ရှာဖွေဖော်ထုတ်သည့် အလေ့အကျင့် ဖြစ်သည်။ CI ၏ အဓိက မေးခွန်းမှာ "ဤကုဒ်ပြောင်းလဲမှုသည် ပေါင်းစည်းရန် ဘေးကင်းပြီး အခြေခံ စစ်ဆေးမှုများ အောင်မြင်ပါသလား" ဟူ၍ ဖြစ်ပြီး CI လုပ်ရုံမျှဖြင့် အက်ပလီကေးရှင်းကို server ပေါ်သို့ deploy တင်ပြီးပြီဟု မဆိုလိုပါ။ ဥပမာအားဖြင့် Next.js Dashboard ပရောဂျက်တွင် PR တစ်ခု ဖွင့်လိုက်ချိန် GitHub Actions က `pnpm` dependencies သွင်းခြင်းနှင့် TypeScript type check စစ်ဆေးခြင်းတို့ကို ပြုလုပ်ပေးခြင်းသည် CI ဖြစ်သည်။

**Continuous Delivery** သည် CI ထက် တစ်ဆင့်တက်၍ စစ်ဆေးအောင်မြင်ပြီးသော ကုဒ်ပြောင်းလဲမှုတိုင်းကို အချိန်မရွေး ယုံကြည်စိတ်ချစွာ release လုပ်နိုင်သည့် အဆင့် (deployable state) အထိ အလိုအလျောက် ပြင်ဆင်ပေးထားခြင်း ဖြစ်သည်။ သို့သော် Production environment သို့ အမှန်တကယ် ထုတ်လွှင့်မည့် အချိန်ကိုမူ လူသား (developer သို့မဟုတ် Project Owner) က merge button နှိပ်ခြင်း သို့မဟုတ် release approval ပေးခြင်းဖြင့် ထိန်းချုပ်ထားနိုင်သည်။ ဥပမာအားဖြင့် feature branch တစ်ခုကို Vercel Preview URL တွင် ကြိုတင်စမ်းသပ်စစ်ဆေးနိုင်အောင် အလိုအလျောက် deploy တင်ပေးထားပြီး စိတ်ချရမှသာ Production branch သို့ merge လုပ်ရန် ဆုံးဖြတ်ခြင်းမျိုး ဖြစ်သည်။

**Continuous Deployment** သည် သတ်မှတ်ထားသော အလိုအလျောက် စစ်ဆေးမှု အဆင့်တိုင်း (static checks, build, E2E tests) အောင်မြင်သည်နှင့် နောက်ထပ် လူသား၏ manual release approval မလိုတော့ဘဲ Production environment သို့ အလိုအလျောက် တိုက်ရိုက် ထုတ်လွှင့်ပေးခြင်း ဖြစ်သည်။ ဤအဆင့်ကို ကျင့်သုံးနိုင်ရန် အလွန်ယုံကြည်စိတ်ချရသော automated test suite၊ ခိုင်မာသော environment separation နှင့် အမှားဖြစ်ပါက ချက်ချင်း နောက်ပြန်ဆုတ်နိုင်သည့် rollback/recovery စနစ်များ မရှိမဖြစ် လိုအပ်သည်။

|**အယူအဆ**|**အဓိက မေးခွန်း**|**အလိုအလျောက် လုပ်ဆောင်မှု အတိုင်းအတာ**|**Production ထုတ်လွှင့်မှု ထိန်းချုပ်ပုံ**|**Dashboard ပရောဂျက် ဥပမာ**|
|---|---|---|---|---|
|Continuous Integration (CI)|ကုဒ်ပြောင်းလဲမှုသည် integrate နှင့် validate ဖြစ်သလား|Dependency install, lint, type check, build/test စစ်ဆေးမှုများ|Production deployment မပါဝင်သေးပါ|PR တင်ချိန် GitHub Actions က type generation နှင့် TS check run ပေးခြင်း|
|Continuous Delivery|ဤ revision သည် release လုပ်ရန် အဆင်သင့် ဖြစ်ပြီလား|CI + deployable package/Preview environment အထိ အဆင်သင့် ပြင်ဆင်မှု|Production release ကို လူသား၏ ခွင့်ပြုချက်/ဆုံးဖြတ်ချက်ဖြင့် ထိန်းချုပ်သည်|Vercel Preview URL တွင် စစ်ဆေးပြီးမှ Project Owner က Production သို့ merge/promote လုပ်ခြင်း|
|Continuous Deployment|စစ်ဆေးအောင်မြင်သော ကုဒ်ကို Production သို့ တိုက်ရိုက်တင်နိုင်ပြီလား|CI + Preview/Staging verification + Production rollout အားလုံး အလိုအလျောက်|Automated gates အောင်မြင်ပါက manual gate မပါဘဲ auto-deploy လုပ်သည်|`main`/`master` branch သို့ merge ဝင်သည်နှင့် full E2E အောင်မြင်ပြီး auto-production rollout ဖြစ်ခြင်း|

ပရောဂျက်တစ်ခုသည် CI နှင့် Vercel Preview deployment ကို အသုံးပြုရုံမျှဖြင့် Continuous Deployment အဆင့်အထိ မဖြစ်မနေ သွားရမည်ဟု မဆိုလိုဘဲ မိမိပရောဂျက်နှင့် သင့်တော်သည့် ယုံကြည်စိတ်ချရမှု အသေးဆုံး pipeline ကိုသာ ရွေးချယ်အသုံးပြုနိုင်သည်။

### 4.2 End-to-End Developer Workflow

Developer တစ်ဦး၏ local စက်ပေါ်မှ ကုဒ်ပြောင်းလဲမှုတစ်ခုသည် user များ အသုံးပြုနေသော Production ဝက်ဘ်ဆိုက်အထိ ရောက်ရှိသွားပုံကို အောက်ပါ အဆင့် ၇ ဆင့်ဖြင့် နားလည်နိုင်သည်—

1. **Local Development:** Developer သည် local working tree တွင် Next.js App Router component သို့မဟုတ် route တစ်ခုကို ပြင်ဆင်ပြီး `next dev` ဖြင့် စမ်းသပ်ခြင်း၊ local type check သို့မဟုတ် Playwright test များကို `http://127.0.0.1:3000` ကဲ့သို့ local server တွင် စစ်ဆေးခြင်း ပြုလုပ်သည်။ ဤအဆင့်ရှိ ပြောင်းလဲမှုများသည် မိမိကွန်ပျူတာအတွင်း၌သာ ရှိသေးပြီး remote နှင့် မသက်ဆိုင်သေးပါ။
    
2. **Git Commit and Push:** စိတ်ချရသော ပြောင်းလဲမှုကို branch တစ်ခုပေါ်တွင် `git commit` ဖြင့် local snapshot မှတ်တမ်းတင်ပြီး `git push` ဖြင့် GitHub remote repository သို့ ပို့ဆောင်သည်။ သတိပြုရမည်မှာ `git push` အောင်မြင်ခြင်းသည် ကုဒ်မှန်ကန်ကြောင်း သက်သေမဟုတ်ဘဲ အခြားသူများနှင့် automation စနစ်များ စစ်ဆေးနိုင်ရန် ကုဒ်ကို ပေးပို့လိုက်ခြင်းသာ ဖြစ်သည်။ ထို့အပြင် remote commit SHA နှင့် local working tree သည် အမြဲတမ်း ထပ်တူညီမနေနိုင်သောကြောင့် local branch၊ `HEAD` နှင့် uncommitted changes များကို သီးခြား ခွဲခြားသိမြင်ရမည်။
    
3. **Pull Request (PR):** Developer သည် feature branch မှ default branch (ဥပမာ `master` သို့မဟုတ် `main`) ထဲသို့ ပေါင်းစည်းရန် GitHub ပေါ်တွင် Pull Request ဖွင့်လှစ်သည်။ PR သည် လူသား code review နှင့် automated checks များ ဆုံစည်းရာ နေရာဖြစ်သည်။
    
4. **CI Checks (GitHub Actions):** PR ဖွင့်ခြင်း သို့မဟုတ် branch သို့ push တင်ခြင်း event ကြောင့် GitHub Actions workflow စတင် run ပြီး dependencies သွင်းခြင်း၊ type checking/linting/build validation သို့မဟုတ် Playwright tests (configure လုပ်ထားပါက) စစ်ဆေး၍ PR ပေါ်သို့ pass/fail status check ပြန်လည်ပေးပို့သည်။ တစ်ချိန်တည်းမှာပင် Vercel Git integration ချိတ်ဆက်ထားပါက Vercel သည် Preview deployment တစ်ခုကိုလည်း တည်ဆောက်ပေးနိုင်သည်။
    
5. **Merge:** Automated status checks များနှင့် developer/owner review များ အောင်မြင်ပြီးနောက် PR ကို target/default branch ထဲသို့ merge လုပ်သည်။
    
6. **Deployment (Vercel):** Production branch (`main` သို့မဟုတ် `master`) သို့ merge ဝင်ရောက်လာသည့်အခါ Vercel သည် Production environment variables များဖြင့် build အသစ်တစ်ခု ပြုလုပ်ပြီး အောင်မြင်ပါက live production domain ကို ထို deployment အသစ်သို့ ပြောင်းလဲချိတ်ဆက်ပေးသည်။
    
7. **Post-Deployment Browser Verification:** Deploy တင်ပြီးသော Preview URL သို့မဟုတ် Production URL သည် အမှန်တကယ် ဖွင့်၍ရမရ၊ error မရှိဘဲ key user flows များ (ဥပမာ navigation နှင့် page rendering) အလုပ်လုပ်မလုပ်ကို browser ဖြင့် ဘေးကင်းစွာ စစ်ဆေးအတည်ပြုပြီး လိုအပ်ပါက logs/traces စစ်ဆေးခြင်း သို့မဟုတ် rollback ပြုလုပ်ခြင်းတို့ဖြင့် အဆုံးသတ်သည်။
    

### 4.3 Distinct Roles and Interactions of the Seven Core Tools

CI/CD အကြောင်း စတင်လေ့လာသူများသည် Git၊ GitHub၊ GitHub Actions၊ Vercel နှင့် Playwright တို့ကို pipeline tool တစ်ခုတည်းကဲ့သို့ ရောထွေးမြင်တတ်ကြသည်။ လက်တွေ့တွင် အောက်ပါ tool ၇ ခုစလုံး၌ သီးခြားစီ ကွဲပြားသော တာဝန်များ ရှိကြသည်—

**Git** သည် developer ၏ စက်ပေါ်တွင် local source code history၊ commits၊ branches နှင့် merges များကို မှတ်တမ်းတင် စီမံပေးသည့် distributed version control system ဖြစ်သည်။ Git သည် cloud server ပေါ်တွင် automated tests များ run မပေးသကဲ့သို့ application ကိုလည်း host မလုပ်ပါ။ ထို local commits များကို `git push` မှတစ်ဆင့် **GitHub** သို့ ပေးပို့သောအခါ GitHub သည် remote repository hosting၊ Pull Requests၊ code review၊ branch protection rules၊ status checks display နှင့် webhooks/events များ ထုတ်လွှတ်ပေးသည့် collaboration platform အဖြစ် တာဝန်ယူသည်။ GitHub ကိုယ်တိုင်က Next.js app ကို compile လုပ်၍ browser run ပေးခြင်း မဟုတ်ဘဲ ထိုတာဝန်ကို **GitHub Actions** သို့ event မှတစ်ဆင့် လွှဲအပ်သည်။

**GitHub Actions** သည် GitHub repository events များ (`push`, `pull_request`, `deployment_status` စသည်) ကို တုံ့ပြန်၍ virtual machine/container runners များပေါ်တွင် workflow jobs များကို အလိုအလျောက် run ပေးသည့် CI/CD automation platform ဖြစ်သည်။ ၎င်းသည် orchestration platform သာ ဖြစ်ပြီး test assertions ရေးသားခြင်း သို့မဟုတ် web app ကို အမြဲတမ်း host လုပ်ခြင်း မပြုလုပ်ပါ။ ယင်းအစား runner ပေါ်တွင် **Next.js** နှင့် **Playwright** ကဲ့သို့သော application နှင့် testing tools များကို execute လုပ်ပေးခြင်း ဖြစ်သည်။ **Next.js** သည် Dashboard web application ကို တည်ဆောက်ထားသော React framework (App Router) ဖြစ်ပြီး file-system routing၊ Server နှင့် Client Components ခွဲခြားခြင်း၊ Turbopack ဖြင့် dev/production bundling လုပ်ခြင်း၊ TypeScript route-aware types ထုတ်ပေးခြင်းနှင့် `next build` / `next start` runtime တို့ကို တာဝန်ယူသည်။

**Playwright** သည် Chromium၊ Firefox နှင့် WebKit ကဲ့သို့ browser engine အစစ်များကို အလိုအလျောက် ထိန်းချုပ်ပြီး user တစ်ဦးကဲ့သို့ click လုပ်ခြင်း၊ page navigate လုပ်ခြင်း၊ DOM/text assertions စစ်ဆေးခြင်းနှင့် HTML report / Trace Viewer (`trace.zip`) မှတ်တမ်းများ ထုတ်ပေးခြင်းတို့ကို တာဝန်ယူသည့် E2E testing tool ဖြစ်သည်။ Playwright သည် local တွင်သာမက GitHub Actions runner ပေါ်တွင်လည်းကောင်း၊ **Vercel** Preview URL ကို ချိန်ရွယ်၍လည်းကောင်း အသုံးပြုနိုင်သော verification tool ဖြစ်သည်။ **Vercel** သည် Git repository နှင့် ချိတ်ဆက်၍ Next.js application ကို build လုပ်ပြီး Preview URLs (PR နှင့် non-production branches များအတွက်) နှင့် Production domain (Production branch အတွက်) တို့တွင် host လုပ်ပေးသည့် cloud deployment platform ဖြစ်သည်။ ထို့အပြင် environment variables scoping၊ Deployment Protection နှင့် instant rollback တို့ကို စီမံပေးသော်လည်း browser E2E test များကို ကိုယ်တိုင် ရေးသားစစ်ဆေးပေးသည့် test runner မဟုတ်ပါ။ နောက်ဆုံးအနေဖြင့် **Neon** သည် application ၏ customer နှင့် invoice data များ သိမ်းဆည်းထားသော serverless PostgreSQL database platform ဖြစ်ပြီး Production `main` branch နှင့် သီးခြားခွဲထားသော isolated database branches (ဥပမာ test branch) များ ဖန်တီးနိုင်သည့် branching စနစ်ကို ပံ့ပိုးပေးသည်။

|**Tool**|**အဓိက တာဝန်**|**မလုပ်ဆောင်သည့် တာဝန်**|**အခြား Tool များနှင့် ချိတ်ဆက်ပုံ**|
|---|---|---|---|
|Git|Local commit history, branching, merging|Remote hosting, automated test run|Local snapshot များကို GitHub သို့ `git push` ဖြင့် ပို့သည်|
|GitHub|Remote repo, PRs, branch protection, event dispatch|Code compile, browser execution, production hosting|Push/PR events များဖြင့် GitHub Actions နှင့် Vercel ကို trigger လုပ်သည်|
|GitHub Actions|Workflows, jobs နှင့် steps များကို runner ပေါ်တွင် execute လုပ်ခြင်း|Persistent web hosting, DB storage|Next.js checks နှင့် Playwright tests များကို run ပြီး PR status ပြန်ပို့သည်|
|Next.js|App Router UI, SSR/Client boundaries, `next build`, `next start`|Version control, CI runner, DB management|Neon မှ data ဆွဲယူ၍ Vercel သို့မဟုတ် `webServer` ပေါ်တွင် run သည်|
|Playwright|Real browser automation, assertions, HTML report နှင့် trace|App hosting, unit/type checking|Local `webServer` သို့မဟုတ် Vercel URL ကို browser ဖြင့် စစ်ဆေးသည်|
|Vercel|Build & Hosting, Preview/Production URLs, env vars, protection|Database storage, Playwright assertions|GitHub push/PR မှ deploy တင်ပြီး `deployment_status` ပြန်ပို့နိုင်သည်|
|Neon|Serverless PostgreSQL storage & database branching|Frontend routing, CI job execution|Connection string (env var) မှတစ်ဆင့် Next.js server သို့ data ပေးသည်|

### 4.4 Anatomy of a CI/CD Pipeline and Architecture Diagram

**Pipeline** ဆိုသည်မှာ code ပြောင်းလဲမှုတစ်ခု ဖြစ်ပေါ်လာချိန်တွင် ကြိုတင်သတ်မှတ်ထားသော စစ်ဆေးမှုနှင့် ထုတ်လွှင့်မှု အဆင့်များကို အလိုအလျောက် အစဉ်လိုက် (သို့မဟုတ် ပြိုင်တူ) လုပ်ဆောင်သွားသည့် စနစ်တကျ ချိတ်ဆက်ထားသော automated flow ဖြစ်သည်။ GitHub Actions တွင် **Workflow** ဆိုသည်မှာ repository ၏ `.github/workflows/` folder အောက်တွင် YAML ဖိုင်ဖြင့် သတ်မှတ်ထားသော automated process တစ်ခုလုံး ဖြစ်ပြီး job တစ်ခု သို့မဟုတ် တစ်ခုထက်ပို၍ ပါဝင်နိုင်သည်။ Repository တစ်ခုတည်းတွင် PR စစ်ဆေးသော workflow၊ release workflow စသဖြင့် အများအပြား ရှိနိုင်သည်။ ထို workflow ကို စတင်နှိုးဆော်ပေးသည့် repository activity (ဥပမာ `push`, `pull_request`, schedule, REST API သို့မဟုတ် manual dispatch) ကို **Trigger (Event)** ဟု ခေါ်ပြီး event ဖြစ်ပွားချိန်တွင် commit SHA (`GITHUB_SHA`) နှင့် Git reference (`GITHUB_REF`) တို့ပါ ပူးတွဲပါရှိလာသည်။

Workflow တစ်ခုအတွင်း၌ **Runner** ခေါ် virtual machine သို့မဟုတ် container machine environment ပေါ်တွင် စုစည်း run သော လုပ်ငန်းစုကို **Job** ဟု ခေါ်သည်။ GitHub Actions runner များသည် job တစ်ခုစီအတွက် သန့်ရှင်းသော (fresh/ephemeral) စက်များ ဖြစ်လေ့ရှိပြီး developer ၏ local စက်ရှိ cache များ၊ browser များနှင့် local `.env` ဖိုင်များ မပါဝင်ပါ။ Default အားဖြင့် job များသည် တစ်ခုနှင့်တစ်ခု မှီခိုမှုမရှိဘဲ ပြိုင်တူ (parallel) run ကြသော်လည်း `needs` သတ်မှတ်၍ ရှေ့ job အောင်မြင်မှ နောက် job run ရန် ချိတ်ဆက်နိုင်ပြီး ရှေ့ job ကျရှုံးပါက မှီခိုနေသော နောက် jobs များကို skip လုပ်သည်။ Job တစ်ခုအတွင်း အစဉ်လိုက် run သော တစ်ခုချင်းစီသော shell command သို့မဟုတ် ကြိုတင်ရေးသားထားသော reusable **Action** ကို **Step** ဟု ခေါ်ပြီး တူညီသော job ထဲရှိ steps များသည် တူညီသော runner filesystem ကို မျှဝေသုံးစွဲကြသည်။

Job run ပြီးနောက် ပြန်လည်စစ်ဆေးနိုင်ရန် သို့မဟုတ် အခြား job သို့ လွှဲပေးရန် သိမ်းဆည်းထားသော file/output (ဥပမာ Playwright ၏ `playwright-report/` folder သို့မဟုတ် `trace.zip` ဖိုင်) ကို **Artifact** ဟု ခေါ်သည်။ Artifact သည် dependencies ပြန်သွင်းချိန် မြန်စေရန် သိမ်းသော **Cache** နှင့် မတူညီသလို secret-bearing ဖိုင်များကို artifact ထဲ မထည့်မိစေရန် ဂရုစိုက်ရသည်။ နောက်ဆုံးတွင် workflow သို့မဟုတ် job ပြီးဆုံးချိန်၌ success (passed) သို့မဟုတ် failure (failed) အဖြစ် GitHub PR/commit ပေါ်တွင် ပြသသော ရလဒ်ကို **Status** ဟု ခေါ်ပြီး required status check အဖြစ် သတ်မှတ်ထားပါက check fail ဖြစ်နေသမျှ PR ကို merge လုပ်ခွင့် ပိတ်ထားနိုင်သည်။

Beginner များ နားလည်လွယ်စေရန် GitHub Actions Pipeline Architecture Flow ကို အောက်ပါ စာသားပုံကြမ်း (text diagram) နှင့် ဇယားဖြင့် ဖော်ပြနိုင်သည်—

1. **Event & Trigger:** Developer push / Pull Request event ──▶ GitHub သည် `.github/workflows/` ကို `GITHUB_SHA` ၌ ရှာဖွေ၍ matching workflow ကို နှိုးပေးသည်။
    
2. **Runner Provisioning:** GitHub Actions သည် Job တစ်ခုစီအတွက် သန့်ရှင်းသော ephemeral runner machine တစ်ခု ဖန်တီးပေးသည်။
    
3. **Sequential Steps inside Job:** Step 1 (Source checkout) ──▶ Step 2 (Runtime/package manager setup) ──▶ Step 3 (Install dependencies from lockfile) ──▶ Step 4 (Static/Type/Build checks) ──▶ Step 5 (Playwright E2E tests if configured) ──▶ Step 6 (Upload report/trace artifacts)။
    
4. **Job Graph & Final Status:** Job များကြား `needs` dependencies အတိုင်း စစ်ဆေးပြီးနောက် ──▶ Workflow Status (`Success` သို့မဟုတ် `Failure`) ကို GitHub PR checks သို့ ပြန်လည်ပေးပို့သည်။
    

|**Pipeline အစိတ်အပိုင်း**|**ခေတ်သစ် CI တွင် တာဝန်**|**ဝင်လာသော Input**|**ထွက်လာသော Output**|
|---|---|---|---|
|Trigger / Event|Workflow မည်သည့်အချိန် စမည်ကို ဆုံးဖြတ်ခြင်း|`push`, `pull_request`, `deployment_status`|`GITHUB_SHA`, `GITHUB_REF`, event payload|
|Workflow|Pipeline တစ်ခုလုံး၏ blueprint|Trigger နှင့် job graph (`needs`)|Overall workflow run history & status|
|Runner|Job များ run ရန် သီးခြား computing environment|OS image / Docker container|Isolated, ephemeral execution space|
|Job|Runner တစ်ခုပေါ်တွင် အတူတကွ run သော steps အုပ်စု|Code checkout + environment + secrets (လိုအပ်လျှင်)|Job pass/fail status + artifacts|
|Step|တစ်ခုချင်းစီသော shell command သို့မဟုတ် Action|ရှေ့ step မှ runner filesystem state|Exit code (0 = pass, non-zero = fail) + logs|
|Artifact|Debugging အတွက် သိမ်းဆည်းသော ရလဒ်ဖိုင်|`playwright-report/`, `trace.zip`, screenshots|GitHub UI မှ download ဆွဲစစ်နိုင်သော evidence|
|Status|PR merge လုပ်သင့်မသင့် အချက်ပြမှု|Workflow/Job pass or fail results|GitHub PR check indicator (Green/Red)|

### 4.5 Pipeline Checks: What Each Proves and Does Not Prove

Pipeline တစ်ခုအတွင်း ထည့်သွင်းနိုင်သော စစ်ဆေးမှု အမျိုးအစားများသည် တစ်ခုနှင့်တစ်ခု အစားထိုး၍မရဘဲ pipeline ၏ မတူညီသော အဆင့်များတွင် ထားရှိ၍ မတူညီသော အမှားအမျိုးအစားများကို ဖမ်းယူပေးနိုင်သည် (complementary checks)။

Pipeline ၏ အစောဆုံး အဆင့်တွင် **Dependency Installation** ကို ပြုလုပ်ရပြီး ၎င်းသည် lockfile နှင့် package manager တို့ဖြင့် လိုအပ်သော packages အားလုံး resolution ပြုလုပ်၍ သွင်းယူနိုင်ကြောင်း သက်သေပြသော်လည်း code logic မှန်ကန်မှုကို မစစ်ဆေးပါ။ ထို့နောက် အမြန်ဆုံး feedback ပေးနိုင်သည့် static analysis အဆင့်တွင် **Linting (ESLint)** နှင့် **Next.js Type Generation + TypeScript Type Checking** တို့ ပါဝင်သည်။ ESLint သည် သတ်မှတ်ထားသော static code rules များနှင့် ကိုက်ညီမှုရှိမရှိ စစ်ဆေးပေးသော်လည်း runtime logic၊ TypeScript types သို့မဟုတ် UI rendering မှန်ကန်မှုကို သက်သေမပြပါ။ Type generation နှင့် TypeScript checking သည် `next-env.d.ts`၊ App Router ၏ route-aware type helpers များ နှင့် `tsconfig.json` အရ variable/prop/function type များ ကိုက်ညီကြောင်း စစ်ဆေးပေးပြီး Next.js TypeScript plugin သည် `'use client'` directive မှားသုံးမှု သို့မဟုတ် Client hooks (`useState`) ကို Server Component ထဲ မှားထည့်မှုမျိုးကိုပင် ကူညီသတိပေးနိုင်သည်။ သို့သော် API endpoint ပြန်ပေးသော data structure အမှန်၊ Neon SQL query ရလဒ် သို့မဟုတ် browser ထဲတွင် button နှိပ်၍ရမရကို မသက်သေပြပါ။

Static checks များ အောင်မြင်ပြီးနောက် **Unit / Integration Tests** (သုံးစွဲပါက) သည် individual utility functions သို့မဟုတ် module အချို့ တွဲဖက်အလုပ်လုပ်ပုံကို browser မဖွင့်ဘဲ စစ်ဆေးပေးသော်လည်း real browser rendering၊ CSS visibility၊ client hydration သို့မဟုတ် full deployment wiring ကို မသက်သေပြပါ။ **Production Build Validation (`next build`)** သည် application တစ်ခုလုံး production အတွက် compile ဖြစ်မဖြစ်၊ App Router pages များအတွက် static shell ထုတ်နိုင်မနိုင်၊ request-time values (`params`, `cookies()`, `headers()`) နှင့် streaming/fallback boundaries (`loading.js`) များ မှန်ကန်စွာ နေရာချထားခြင်း ရှိမရှိ စစ်ဆေးပေးပြီး `typescript.ignoreBuildErrors` ဖွင့်မထားပါက TypeScript ကိုပါ စစ်ဆေးပေးသည်။ ထို့ကြောင့် build validation သည် ပုံမှန်အားဖြင့် static lint/type checks များနောက်တွင် သို့မဟုတ် deployment packaging မတိုင်မီ ထားရှိလေ့ရှိသော်လည်း runtime environment variables အစုံဖြင့် အမှန်တကယ် run သည့်အခါ user clicks များ အလုပ်လုပ်မလုပ်ကိုမူ မစစ်ဆေးပါ။

နောက်ဆုံးအနေဖြင့် application ကို နှိုးပြီးနောက် သို့မဟုတ် Preview/Production deploy တင်ပြီးနောက် run သည့် **Playwright E2E Tests** သည် browser အစစ်ကို ဖွင့်၍ routing၊ navigation၊ visible UI text၊ client-server interaction နှင့် data rendering စသည့် user-visible flows များ အလုပ်လုပ်ကြောင်း သက်သေပြသည်။ သို့သော် Playwright E2E test အနည်းငယ် (smoke tests) အောင်မြင်ရုံမျှဖြင့် project တစ်ခုလုံး၏ TypeScript types များ အပြစ်ကင်းကြောင်း သို့မဟုတ် production build error မရှိကြောင်း သက်သေမပြနိုင်ပါ။

|**Pipeline စစ်ဆေးမှု**|**Pipeline နေရာ (Placement)**|**သက်သေပြနိုင်သည့်အရာ (What it proves)**|**သက်သေမပြနိုင်သည့်အရာ (What it does NOT prove)**|**Dashboard ပရောဂျက် ချိတ်ဆက်မှု**|
|---|---|---|---|---|
|Dependency installation|Runner အစဦး အဆင့်|Lockfile အတိုင်း packages resolve/install ဖြစ်သည်|Code compile ဖြစ်မဖြစ်၊ app run ဖြစ်မဖြစ်|ယခင် CI checkpoint တွင် ပါဝင်ခဲ့သည် (Historical)|
|Linting (ESLint)|Early static check (PR / Local)|Static rules နှင့် code style စည်းမျဉ်းများ ကိုက်ညီသည်|Type safety, build success, runtime behavior|Next.js default scripts တွင် `eslint` ပါဝင်သည်|
|Next.js typegen + TypeScript check|Early static check (PR / Local)|Static types နှင့် App Router route types များ ကိုက်ညီသည်|Runtime SQL data မှန်ကန်မှု, CSS/DOM, user flow|ယခင် CI checkpoint ၏ အဓိက စစ်ဆေးမှု (Historical)|
|Unit / Integration tests|Pre-build / Pre-E2E logic check|သီးခြား logic units နှင့် connected modules မှန်ကန်သည်|Browser layout, real hydration, network/auth gates|App logic ကြီးထွားလာချိန်တွင်သာ ရွေးချယ်သုံးနိုင်သည်|
|Production build (`next build`)|Static checks အပြီး / Pre-deploy|App ကို compile/prerender လုပ်၍ deployable output ထွက်သည်|Live runtime requests, browser interactions|ယခင် CI checkpoint တွင် ရည်ရွယ်ချက်ရှိရှိ ဖြုတ်ထားခဲ့သည် (Historical)|
|Playwright E2E tests|App server run ပြီး / Preview / Post-deploy|Browser အစစ်ထဲ၌ စစ်ဆေးထားသော user flows များ အလုပ်လုပ်သည်|မစစ်ရသေးသော routes များ, full TS/build validity|Customers/Invoices smoke နှင့် sidebar nav စစ်ခဲ့ဖူးသည် (Historical)|

### 4.6 What CI Success and Deployment Success Do and Do Not Establish

Software delivery တွင် အများဆုံး မှားယွင်းယူဆတတ်သော အချက်နှစ်ခုမှာ "CI အစိမ်းရောင် (Green) ပြလျှင် အက်ပလီကေးရှင်း အပြစ်ကင်းပြီ" ဟူသော ယူဆချက်နှင့် "Vercel deployment Ready ဖြစ်လျှင် User များ သုံး၍ရပြီ" ဟူသော ယူဆချက်တို့ ဖြစ်ကြသည်။

**အောင်မြင်သော CI run တစ်ခုက သက်သေပြသည်မှာ** ထို workflow တွင် ထည့်သွင်းထားသော command များသည် ထို commit SHA၊ ထို runner OS (ဥပမာ Linux VM) နှင့် ထို CI environment variables များအောက်တွင် exit code `0` ဖြင့် ပြီးဆုံးခဲ့ကြောင်းသာ ဖြစ်သည်။ **သက်သေမပြနိုင်သည်မှာ** မထည့်သွင်းထားသော စစ်ဆေးမှုများ (ဥပမာ CI workflow တွင် E2E မပါပါက browser behavior ကို မသက်သေပြပါ)၊ test data နှင့် မတူညီသော real production Neon data အခြေအနေများ၊ local စက်နှင့် CI runner ကြား OS/concurrency ကွဲလွဲချက်များ နှင့် production domain ပေါ်ရှိ runtime environment variables များ ပြည့်စုံမှု ရှိမရှိတို့ ဖြစ်ကြသည်။

ထို့အတူ **Vercel deployment success နှင့် user-facing browser verification မတူညီရခြင်း** မှာ Vercel ၏ deployment တစ်ခု အောင်မြင်သည်ဆိုခြင်းသည် Vercel platform က project ကို build လုပ်၍ routing infrastructure ပေါ်သို့ ချိတ်ဆက်တင်ပေးခြင်း လုပ်ငန်းစဉ် ပြီးဆုံးသွားကြောင်းသာ ဆိုလိုသောကြောင့် ဖြစ်သည်။ Build time တွင် အောင်မြင်ခဲ့သော်လည်း request time ၌ Preview သို့မဟုတ် Production environment variable တစ်ခု မှားယွင်းနေခြင်း၊ Neon database branch ချိတ်ဆက်မှု timeout ဖြစ်ခြင်း၊ Next.js Client Component hydration error တက်၍ button နှိပ်မရဖြစ်ခြင်း၊ CSS overlap ဖြစ်၍ element ဖုံးကွယ်နေခြင်း သို့မဟုတ် Vercel Deployment Protection (SSO login screen) ခံနေခြင်းတို့ကြောင့် user-facing browser flow များ ပျက်ယွင်းနေနိုင်သည်။ ထို့ကြောင့် build/deploy အောင်မြင်မှုသည် browser verification အတွက် အခြေခံ လိုအပ်ချက်သာ ဖြစ်ပြီး အစားထိုး အတည်ပြုချက် မဟုတ်ပါ။

### 4.7 Where Playwright Browser Verification Fits in the Lifecycle

Playwright E2E browser verification ကို software delivery lifecycle ၏ အဓိက နေရာ ၃ နေရာတွင် ထည့်သွင်းစဉ်းစားနိုင်ပြီး တစ်နေရာစီ၌ မတူညီသော ရည်ရွယ်ချက် ရှိကြသည်—

**၁။ Deployment မတိုင်မီ — Local စက် သို့မဟုတ် CI Runner ပေါ်တွင် စစ်ဆေးခြင်း (Pre-deployment):** Push မတင်မီ developer ၏ local စက်ပေါ်တွင် စစ်ဆေးခြင်း သို့မဟုတ် PR ဖွင့်လိုက်ချိန် GitHub Actions runner ပေါ်တွင် browser binaries များ သွင်း၍ Playwright ၏ `webServer` မှတစ်ဆင့် Next.js app ကို runner အတွင်း (`localhost` / `127.0.0.1:3000`) ၌ နှိုးပြီး browser ဖြင့် စစ်ဆေးခြင်း ဖြစ်သည်။ ဤနည်းလမ်းသည် ကုဒ်မကျိုးပျက်သေးခင် PR အဆင့်မှာပင် regression များကို စောစီးစွာ တားဆီးနိုင်ပြီး Vercel deployment ကို စောင့်ဆိုင်းရန် မလိုပါ။ သို့သော် GitHub Actions runner ပေါ်တွင် browser နှင့် OS dependencies (`--with-deps`) သွင်းရခြင်း၊ `next dev` သို့မဟုတ် `next build` + `next start` ကို runner ပေါ်၌ နှိုးရခြင်းနှင့် CI runner မှ isolated test database သို့ ချိတ်ဆက်ရန် environment variables များ လိုအပ်ခြင်းတို့ ရှိသည်။

**၂။ Vercel Preview Deployment ပေါ်တွင် စစ်ဆေးခြင်း (Against a Preview Deployment):** PR သို့မဟုတ် feature branch ကို Vercel က Preview URL အဖြစ် build ပြီး deploy တင်ပေးပြီးနောက် (`deployment_status` event မှ `success` ဖြစ်ချိန်) GitHub Actions ရှိ Playwright က ထို Preview URL (`PLAYWRIGHT_TEST_BASE_URL`) ကို browser ဖြင့် လှမ်းစစ်ဆေးခြင်း ဖြစ်သည်။ (Secondary engineering blog ဖြစ်သော QA.tech ကမူ Vercel သည် April 2025 မှစ၍ `repository_dispatch` ကိုလည်း အကြံပြုကြောင်း ဖော်ပြထားသော်လည်း official Vercel documentation အပိုင်းအစတွင်မူ တိုက်ရိုက် အတည်ပြုချက် မပါဝင်သေးပါ။) ဤနည်းလမ်း၏ အားသာချက်မှာ Vercel ၏ တကယ့် production-like hosting environment၊ Preview environment variables နှင့် built bundle အစစ်ကို စစ်ဆေးနိုင်ခြင်း ဖြစ်သည်။ သို့သော် Vercel Preview တွင် Deployment Protection (SSO/Vercel Authentication) ဖွင့်ထားပါက Protection Bypass for Automation ကဲ့သို့ ခွင့်ပြုချက် စီမံရန် လိုအပ်ခြင်း၊ Vercel build ပြီးဆုံးချိန်ကို စောင့်ရခြင်း၊ Preview URL တွင် Neon database ကို safe non-production branch နှင့် ချိတ်ဆက်ထားကြောင်း သေချာစေရန် လိုအပ်ခြင်းနှင့် QA.tech blog တွင် ထောက်ပြထားသကဲ့သို့ branch URL အစား commit URL ကို မသုံးမိပါက နောက်ထပ် push ဝင်ချိန် URL content ပြောင်းသွားနိုင်ခြင်းတို့ကို သတိပြုရမည်။

**၃။ Production Deployment ပြီးနောက် စစ်ဆေးခြင်း (Post-deployment Verification):** Production branch (`main` သို့မဟုတ် `master`) သို့ merge ဝင်၍ Production domain ပေါ်သို့ deploy တင်ပြီးနောက် live URL သည် တကယ် reachable ဖြစ်မဖြစ်နှင့် အခြေခံ smoke routes များ အလုပ်လုပ်မလုပ် စစ်ဆေးခြင်း ဖြစ်သည်။ ဤအဆင့်သည် Production environment variables နှင့် live domain routing မှန်ကန်ကြောင်း နောက်ဆုံး အတည်ပြုပေးနိုင်သော်လည်း အရေးကြီးဆုံး ကန့်သတ်ချက်မှာ real customer/production data ကို ဖန်တီးခြင်း၊ ပြင်ဆင်ခြင်း၊ ဖျက်ခြင်း လုံးဝ မပြုလုပ်သော **read-only smoke checks** များသာ ဖြစ်သင့်ခြင်း ဖြစ်သည်။

### 4.8 Environment Separation, Secrets, Test Data, and Database Safety

CI/CD lifecycle တစ်ခုတွင် code များ မှန်ကန်စွာ စီးဆင်းရုံသာမက environments၊ secrets နှင့် database data များကို တင်းကျပ်စွာ ခွဲခြားကာကွယ်ထားရန် လိုအပ်သည်။ Local Development (developer စက်)၊ CI Runner (GitHub Actions ephemeral VM)၊ Preview Environment (Vercel PR preview) နှင့် Production Environment (live domain) ဟူ၍ အဆင့် ၄ ခုကို သီးခြားစီ ခွဲခြားထားရမည်။ Vercel တွင် Preview deployments များသည် Preview-scoped environment variables များကိုသာ သုံးစွဲပြီး Production variables များကို မသုံးစွဲသကဲ့သို့ branch တစ်ခုချင်းစီအတွက် override values များ ထားရှိနိုင်သည်။ Local တွင် စမ်းသပ်၍ အောင်မြင်နေခြင်းသည် local `.env` နှင့် local tool versions များကြောင့် ဖြစ်နိုင်ပြီး fresh CI runner တွင် ထို environment မပါရှိကြောင်း အမြဲသတိပြုရမည်။

Secrets (ဥပမာ database connection strings, API keys, protection bypass tokens) များကို source code, Git commits, logs, HTML reports, screenshots သို့မဟုတ် `trace.zip` artifacts များထဲတွင် မည်သည့်အခါမျှ မထည့်သွင်းရပါ။ GitHub Actions ၏ တရားဝင် security guidelines များအရ `GITHUB_TOKEN` ကို အနည်းဆုံး လိုအပ်သော permission (`contents: read` စသည်) ဖြင့်သာ ထားရှိရမည် (principle of least privilege)။ Runner ၏ log masking သည် exact secret string ကိုသာ ဖုံးကွယ်ပေးနိုင်သဖြင့် structured JSON/YAML blobs များကို secret တစ်ခုတည်းအဖြစ် မသိမ်းသင့်ဘဲ encoded/derived tokens များကိုလည်း mask/register လုပ်ရန်နှင့် error logs (`STDOUT`/`STDERR`) ကို စစ်ဆေးရန် လိုအပ်သည်။ ထို့အပြင် fork pull requests များကို လက်ခံသည့်အခါ untrusted PR code ကို checkout လုပ်၍ execute လုပ်မည့် workflow များတွင် secrets မပါဘဲ read-only token ဖြင့် run သော `pull_request` trigger ကိုသာ သုံးသင့်ပြီး `pull_request_target` ကို ရှောင်ကြဉ်ရမည်။ Deployment Protection bypass secret များကိုလည်း URL query parameter ထဲ ထည့်သုံးမည့်အစား request header ဖြင့်သာ ပို့ဆောင်ခြင်းက URL logs နှင့် screenshots ထဲ secret ပေါက်ကြားခြင်းမှ ကာကွယ်ပေးကြောင်း secondary blog (QA.tech) တွင် ထောက်ပြထားပြီး SSO/Deployment Protection ကို automation အောင်မြင်ရုံသက်သက်ဖြင့် ပိတ်ပစ်ခြင်း (weakening security) မပြုလုပ်သင့်ပါ။

Database safety အတွက် Neon Serverless Postgres ၏ အဓိက အားသာချက်မှာ **Database Branching** ဖြစ်သည်။ Production branch (`main`) ကို မထိခိုက်စေဘဲ full copy သို့မဟုတ် isolated test branch တစ်ခု ဖန်တီး၍ database-backed E2E tests များနှင့် queries များကို စမ်းသပ်နိုင်ကြောင်း Neon official docs နှင့် secondary technical publication (The New Stack) တို့တွင် ရှင်းလင်းထားသည်။ CI/CD lifecycle တွင် mutating E2E tests များ (data create/update/delete လုပ်သော tests) ကို Neon production `main` ပေါ်တွင် မည်သည့်အခါမျှ run ခွင့်မပြုရဘဲ Production verification ပြုလုပ်လျှင်လည်း read-only smoke checks များဖြင့်သာ ကန့်သတ်ထားရမည်။

## 5. Practical Examples for the Existing Next.js Dashboard Project

### 5.1 Separating Historical, Current Verified, Unverified, and Illustrative Facts

ဤသင်ခန်းစာ ပရောဂျက်တွင် ယခင် မှတ်တမ်းဟောင်းများကို လက်ရှိ အခြေအနေအမှန်ဟု မှားယွင်းမယူဆမိစေရန် အချက်အလက်များကို အမျိုးအစား ၄ ခုဖြင့် တိကျစွာ ခွဲခြားထားသည်။

ပထမအနေဖြင့် **Historical Project Facts** များသည် 2026-11-15 ရက်စွဲပါ မူကြမ်း စာရွက်စာတမ်းများတွင် မှတ်တမ်းတင်ထားသော ယခင် အခြေအနေဟောင်းများသာ ဖြစ်ကြသည်။ ယင်းမှတ်တမ်းများအရ repository မှာ `https://github.com/d9p9m9h/nextjs-dashboard-learning` ဖြစ်ပြီး `2026-11-15` checkpoint တစ်ခုတွင် default branch `master` နှင့် remote HEAD `1310159b64b927741d7a107606bfa283a7ab345c` ရှိခဲ့ဖူးသည်။ Stages 1–4 ပြီးဆုံးခဲ့ပြီး Stage 4 Task 5 (Trace Viewer) တွင် database-backed Dashboard test ကို `--trace on` override ဖြင့် run ရာ user-reported output `1 passed (20.4s)` ရရှိခဲ့ကြောင်းနှင့် ယခင် local setup တွင် Windows 11 (`C:\__d9p__\nextjs-dashboard-learning`)၊ Node.js `v26.13.0`၊ `pnpm@12.16.1`၊ `@playwright/test@1.65.0`၊ Chromium browser၊ `./tests`၊ `http://127.0.0.1:3000`၊ Customers/Invoices smoke tests နှင့် sidebar navigation test တို့ ရှိခဲ့ဖူးကြောင်း မှတ်တမ်းတင်ထားသည်။ ထို့အပြင် ယခင် CI checkpoint တွင် GitHub Actions workflow သည် dependencies install လုပ်ခြင်း၊ Next.js type generation နှင့် TypeScript type checking တို့ကိုသာ လုပ်ဆောင်ခဲ့ပြီး Playwright E2E မပါဝင်သေးသလို production build step ကိုလည်း ရည်ရွယ်ချက်ရှိရှိ ဖြုတ်ထားခဲ့သည်။ Vercel read-only check (`2026-11-15` checkpoint) တွင် repo နှင့် ချိတ်ဆက်ထားသော်လည်း non-custom domain များ၌ SSO protection ရှိနေပြီး Preview-target deployment မတွေ့ရှိခဲ့ဘဲ Neon တွင် production branch `main` နှင့် သီးခြား isolated branch `playwright-test` (`br-cold-night-bc445trr`) ကို read-only database-backed Playwright testing အတွက် သုံးစွဲခဲ့ဖူးသည်။

ဒုတိယအနေဖြင့် **Current Verified External Facts** များသည် 2026-11-15 ရက်စွဲတွင် စစ်ဆေးသော တရားဝင် product documentation များမှ အတည်ပြုချက်များ ဖြစ်ကြသည်—Next.js App Router (`v16.4.6` in docs) တွင် `next dev` သည် Turbopack ဖြင့် lazy bundling လုပ်ပြီး `next build` သည် production compilation, prerendering နှင့် TypeScript check ကို လုပ်ဆောင်သည်။ GitHub Actions သည် `.github/workflows/` ရှိ workflow definitions များကို event trigger များဖြင့် runner ပေါ်၌ run ပြီး status checks ပြန်ပို့သည်။ Playwright CI documentation သည် `workers: 1`, `forbidOnly`, `globalTimeout`, `--with-deps` browser installation, HTML report artifact upload နှင့် `on-first-retry` tracing တို့ကို ဖော်ပြထားသည်။ Vercel သည် new projects များ၌ Standard Protection နှင့် Vercel Authentication ကို default ထားရှိတတ်ပြီး Preview/Production environment variables များကို သီးခြား ခွဲခြားထားကာ Neon သည် isolated test/preview database branches များ ဖန်တီးနိုင်သည်။

တတိယအနေဖြင့် **Unverified Current Project State** မှာ ယခု သုတေသနအတွင်း `https://github.com/d9p9m9h/nextjs-dashboard-learning` သို့ ဝင်ရောက်ကြည့်ရှု၍ မရခဲ့သောကြောင့် လက်ရှိ remote HEAD commit၊ default branch သည် `master` ပင် ဟုတ်မဟုတ်၊ `.github/workflows/` ရှိ workflow ဖိုင်အမည်/trigger/jobs/runner/permissions နှင့် `package.json` / `playwright.config.ts` လက်ရှိ စာသားများကို အတည်မပြုနိုင်သေးခြင်း ဖြစ်သည်။ ထို့အတူ ယနေ့ လက်ရှိ Vercel Preview/SSO settings နှင့် Neon `playwright-test` branch (`br-cold-night-bc445trr`) တို့ ဆက်လက်တည်ရှိမှုကိုလည်း လက်တွေ့ service inspection မပြုလုပ်ရသေးသဖြင့် `Unverified` ဖြစ်သည်။ စတုတ္ထအနေဖြင့် **Illustrative Concepts** များ (အပိုင်း ၅.၂ ပါ walkthrough) သည် tool ၇ ခု ချိတ်ဆက်ပုံကို နားလည်စေရန် စိတ်ကူးဖြင့် သရုပ်ပြသော ဥပမာသာ ဖြစ်ပြီး လက်ရှိ workflow ဖိုင်ကို ပြောင်းလဲရန် အဆိုပြုချက် မဟုတ်ပါ။

|**အချက်အလက် အမျိုးအစား**|**အဓိက အကြောင်းအရာများ**|**အထောက်အထား အခြေအနေ**|
|---|---|---|
|Historical Project Facts|Stages 1–4 ပြီးဆုံးမှု, `1 passed (20.4s)` (`--trace on`), Win 11 / Node `v26.13.0` / `pnpm@12.16.1` / `@playwright/test@1.65.0`, `master` branch, build step မပါသော workflow ဟောင်း, Vercel SSO check, Neon `playwright-test` (`br-cold-night-bc445trr`)|2026-11-15 မူကြမ်း checkpoint မှတ်တမ်းဟောင်း (လက်ရှိ အခြေအနေဟု မယူဆရ)|
|Current Verified External Facts|Next.js `v16.4.6` `next dev`/`next build` behavior, GitHub Actions workflow/security model, Playwright CI flags, Vercel env scoping & protection, Neon branching|2026-11-15 တရားဝင် documentation များဖြင့် အတည်ပြုပြီး|
|Unverified Current Project State|လက်ရှိ remote HEAD, default branch, `.github/workflows/` ဖိုင်အမည်/triggers/jobs/runner/permissions, `package.json`, `playwright.config.ts`, live Vercel & Neon settings|Repo ဝင်မရခဲ့မှုကြောင့် မစစ်ဆေးရသေး (`Unverified`)|
|Illustrative Concepts|အပိုင်း ၅.၂ ပါ Dashboard UI ပြင်ဆင်မှုတစ်ခု local မှ Production ထိ ဖြတ်သန်းပုံ သရုပ်ပြ ဥပမာ|သင်ကြားရေး သရုပ်ပြ ဥပမာသာ ဖြစ်သည် (implementation proposal မဟုတ်ပါ)|

### 5.2 Illustrative End-to-End Walkthrough Without Implementation Changes

အောက်ပါ walkthrough သည် မည်သည့် YAML သို့မဟုတ် configuration ပြောင်းလဲမှုကိုမျှ အဆိုပြုခြင်း မပြုဘဲ Next.js Dashboard ပရောဂျက်တွင် Customers စာမျက်နှာ (`Customers`) မှ Invoices စာမျက်နှာ (`Invoices`) သို့ သွားသော sidebar navigation သို့မဟုတ် Dashboard UI ခေါင်းစဉ်တစ်ခုကို အသေးစား ပြုပြင်သည့်အခါ tool ၇ ခု မည်သို့ ချိတ်ဆက်အလုပ်လုပ်မည်ကို ပြသသော **Illustrative Scenario** ဖြစ်သည်—

1. **Local Development (Next.js + Neon Isolated Branch):** သင့် Windows စက်ပေါ်တွင် App Router page component တစ်ခုကို ပြင်ဆင်ပြီး `next dev` ဖြင့် `http://127.0.0.1:3000` ၌ ဖွင့်ကြည့်သည်။ Dashboard page သည် server ဘက်မှ database query ဆွဲယူရန် လိုအပ်ပါက local `.env` သည် Neon Production `main` မဟုတ်ဘဲ သီးခြား isolated test branch ဘက်သို့ ညွှန်ပြထားရမည်။ ထို့နောက် local ၌ existing smoke test ကို run ကြည့်ခြင်းဖြင့် sidebar navigation မှ Customers မှ Invoices သို့ ကောင်းမွန်စွာ ကူးပြောင်းနိုင်ကြောင်း ဦးစွာ စစ်ဆေးနိုင်သည်။
    
2. **Version Control (Git):** ပြောင်းလဲမှု ကျေနပ်ပါက `master` (သို့မဟုတ် `main`) branch ပေါ် တိုက်ရိုက် commit မလုပ်ဘဲ feature branch အသစ်တစ်ခု ခွဲထုတ်၍ `git commit` မှတ်တမ်းတင်ပြီး `git push` ဖြင့် remote repo သို့ ပို့လိုက်သည်။
    
3. **Collaboration & Trigger (GitHub):** GitHub ပေါ်တွင် ထို feature branch မှ default branch ထဲသို့ Pull Request (PR) တစ်ခု ဖွင့်လိုက်သည်။ ဤ PR event သည် GitHub Actions နှင့် Vercel (ချိတ်ဆက်ထားပါက) နှစ်ခုစလုံးသို့ အချက်ပြပေးသည်။
    
4. **Automated Validation (GitHub Actions):** GitHub Actions သည် clean runner VM တစ်ခုပေါ်တွင် PR code ကို checkout လုပ်၍ dependencies သွင်းခြင်း၊ Next.js route types ထုတ်ပေးခြင်းနှင့် TypeScript type check စစ်ဆေးခြင်းတို့ကို လုပ်ဆောင်ပေးသည် (အနာဂတ် Stage 5.2/5.3 တွင် ရွေးချယ်သဘောတူညီပါက build validation သို့မဟုတ် headless Playwright E2E check ကိုပါ ထည့်သွင်းစဉ်းစားနိုင်သည့် နေရာ ဖြစ်သည်)။ စစ်ဆေးမှု အောင်မြင်ပါက PR ပေါ်တွင် green status check ပေါ်လာသည်။
    
5. **Isolated Preview Environment (Vercel + Neon):** တစ်ဖက်တွင် Vercel သည် PR branch အတွက် Preview deployment URL တစ်ခုကို Preview-scoped environment variables များဖြင့် build လုပ်ပေးသည်။ အကယ်၍ Preview သည် database နှင့် ချိတ်ဆက်ထားပါက Preview environment သည် Production `main` database အစား isolated branch ကိုသာ သုံးစွဲခြင်းဖြင့် production data ကို ကာကွယ်ပေးသည်။
    
6. **Human Review & Merge (GitHub):** Project Owner က CI status check၊ code diff နှင့် Preview URL (ဖွင့်ကြည့်နိုင်ပါက) တို့ကို စစ်ဆေးကျေနပ်ပြီးမှသာ PR ကို default branch ထဲသို့ merge လုပ်သည်။
    
7. **Production Release & Safe Verification (Vercel + Playwright):** Merge ဝင်သည်နှင့် Vercel သည် Production environment variables နှင့် Production Neon `main` database ကို ချိတ်ဆက်ထားသော Production deployment အသစ်ကို တည်ဆောက်၍ live domain သို့ ထုတ်လွှင့်ပေးသည်။ ထို့နောက် real data ကို လုံးဝ မထိခိုက်စေဘဲ Customers နှင့် Invoices routes များ ပွင့်မပွင့်၊ console errors မရှိဘဲ navigation အလုပ်လုပ်မလုပ် စသည့် read-only verification ဖြင့် delivery cycle တစ်ခုလုံးကို စိတ်ချစွာ ပိတ်သိမ်းသည်။
    

## 6. Alternatives and Trade-offs

Stage 5.1 အခြေခံ သဘောတရားများအရ pipeline design၊ browser verification နေရာနှင့် browser matrix တို့ကို ရွေးချယ်စဉ်းစားရာတွင် အောက်ပါ trade-offs များကို ချိန်ဆနိုင်သည်—

### 6.1 Delivery Model Alternatives

|**ရွေးချယ်စရာ**|**အကျိုးကျေးဇူး (Benefits)**|**ကြိုတင်လိုအပ်ချက် (Prerequisites)**|**ရှုပ်ထွေးမှု (Complexity)**|**လုံခြုံရေး (Security)**|**ကုန်ကျစရိတ် (Cost)**|**ကြာမြင့်ချိန် (Execution Time)**|**ထိန်းသိမ်းမှုဝန် (Maintenance Burden)**|
|---|---|---|---|---|---|---|---|
|CI Only (Validation Only)|PR တိုင်းတွင် type/lint အမှားများကို မြန်မြန် ဖမ်းမိသည်|Workflow နှင့် checks သတ်မှတ်ချက်|နည်းသည်|Secrets အနည်းဆုံး (သို့) မလိုဘဲ run နိုင်သည်|အနည်းဆုံး CI minutes|အမြန်ဆုံး (browser install နှင့် full E2E မပါသောကြောင့်)|နည်းသည်|
|Continuous Delivery (CI + Preview + Manual Release)|Release မတိုင်မီ Preview တွင် လူကိုယ်တိုင် စစ်ဆေးနိုင်သည်|CI + Vercel Preview env vars + safe DB separation|အလယ်အလတ်|Preview protection နှင့် non-prod DB separation လိုသည်|CI + Preview build compute|အလယ်အလတ်|အလယ်အလတ်|
|Continuous Deployment (Full Auto Production Rollout)|Merge ပြီးသည်နှင့် manual step မပါဘဲ user ထံ မြန်မြန်ရောက်သည်|ခိုင်မာသော E2E tests, strict checks, fast rollback|မြင့်သည်|Production secrets & deployment gates တင်းကျပ်ရမည်|မြင့်သည် (full test matrix + deploy)|အကြာဆုံး (all gates pass မှ deploy)|မြင့်သည် (flaky tests ရှိလျှင် pipeline ပိတ်ဆို့နိုင်)|

### 6.2 Playwright Browser Verification Placement Alternatives

|**ထားရှိသည့် နေရာ**|**အကျိုးကျေးဇူး (Benefits)**|**ကြိုတင်လိုအပ်ချက် (Prerequisites)**|**ရှုပ်ထွေးမှု (Complexity)**|**လုံခြုံရေး (Security)**|**ကုန်ကျစရိတ် (Cost)**|**ကြာမြင့်ချိန် (Execution Time)**|**ထိန်းသိမ်းမှုဝန် (Maintenance Burden)**|
|---|---|---|---|---|---|---|---|
|၁။ CI Runner တွင် Local `webServer` ဖြင့် စစ်ဆေးခြင်း|Deploy မတိုင်မီ PR code ကို ချက်ချင်း စစ်နိုင်သည်|Runner ပေါ်တွင် browser + OS deps install, safe test env vars|အလယ်အလတ်|Fork PRs တွင် DB secrets မပေးမိစေရန် `pull_request` boundary စစ်ရမည်|GitHub Actions runner minutes (browser install ပါဝင်)|ကြာသည် (install + app boot + tests)|Runner env နှင့် local env ကွဲလွဲမှုများ ထိန်းညှိရသည်|
|၂။ Vercel Preview URL ပေါ်တွင် စစ်ဆေးခြင်း|Real Vercel build, routing နှင့် Preview env vars ကို စစ်နိုင်သည်|Preview ready event (`deployment_status`), protection bypass|မြင့်သည် (Vercel + GitHub နှစ်ခုစလုံး ညှိရ)|Protection Bypass secret header စီမံရန် လိုသည်|GitHub runner + Vercel Preview build usage|အကြာဆုံး (Vercel build စောင့် + browser tests)|Deployment Protection နှင့် branch/commit URL အပြောင်းအလဲ (QA.tech blog အရ) စောင့်ကြည့်ရသည်|
|၃။ Post-Deployment Production Smoke Check|Live domain, live env vars နှင့် routing အမှန်ကို အတည်ပြုသည်|Stable public/test-safe read-only routes, rollback plan|နည်း–အလယ်အလတ်|Neon `main` ကို မထိခိုက်စေရန် read-only သာ ဖြစ်ရမည်|နည်းသည် (small smoke suite)|မြန်သည် (အဓိက routes အနည်းငယ်သာ)|နည်းသည် (သို့သော် live data မပြောင်းလဲစေရန် တင်းကျပ်စွာ ထိန်းရမည်)|

### 6.3 Cross-Browser Scope Alternatives

|**Browser Strategy**|**အကျိုးကျေးဇူး (Benefits)**|**ကြိုတင်လိုအပ်ချက် (Prerequisites)**|**ရှုပ်ထွေးမှု (Complexity)**|**လုံခြုံရေး (Security)**|**ကုန်ကျစရိတ် (Cost)**|**ကြာမြင့်ချိန် (Execution Time)**|**ထိန်းသိမ်းမှုဝန် (Maintenance Burden)**|
|---|---|---|---|---|---|---|---|
|Chromium Baseline Only|Setup မြန်သည်၊ Next.js learning objective နှင့် ကိုက်ညီသည်|Playwright + Chromium binary|နည်းသည်|မျက်နှာပြင်ကျဉ်းသည် (surface area နည်း)|အနည်းဆုံး|အမြန်ဆုံး|အနည်းဆုံး|
|Full Matrix (Chromium + Firefox + WebKit)|Browser engine မတူညီမှုကြောင့် CSS/JS bugs များ ဖမ်းမိနိုင်သည်|Multi-browser binaries + OS deps (သို့) sharding|မြင့်သည်|Multi-browser container/runner permissions|Browser ၃ မျိုးစလုံးအတွက် CI minutes သိသိသာသာ ပိုကုန်နိုင်သည်|Sharding မသုံးလျှင် sequential execution ကြောင့် ကြာမြင့်ချိန် ပိုများသည်|Engine-specific flaky failures များ ရှင်းရန် ဝန်ပိုများသည်|

## 7. Limitations, Risks, and Unresolved Questions

ဤသုတေသန ရလဒ်များကို လက်တွေ့ နားလည်မှု သို့မဟုတ် နောက် Stage များတွင် အသုံးချရာ၌ အောက်ပါ ကန့်သတ်ချက်များ၊ ဟာကွက်များနှင့် အန္တရာယ်များကို ရှင်းလင်းစွာ သတိပြုရန် လိုအပ်သည်—

**Repository တိုက်ရိုက် စစ်ဆေးခွင့် မရရှိခဲ့ခြင်း (Evidence Gap):** `https://github.com/d9p9m9h/nextjs-dashboard-learning` ကို ဝင်ရောက်ကြည့်ရှုရာတွင် ဝင်ရောက်၍မရ (inaccessible) ဖြစ်ခဲ့သဖြင့် repository ၏ လက်ရှိ default branch၊ latest commit SHA၊ `.github/workflows/` ဖိုင်များ၊ `package.json` scripts နှင့် `playwright.config.ts` တို့ကို တိုက်ရိုက် ဖတ်ရှုအတည်ပြုနိုင်ခြင်း မရှိပါ။

**Project Source ဖိုင်တစ်ခု မပါဝင်ခြင်း (Missing Draft Context):** `PROJECT_OVERVIEW_AND_LEARNING_CHARTER.md` တွင် Project Sources ၅ ဖိုင် ရှိကြောင်း ဖော်ပြထားသော်လည်း ဤသုတေသန context တွင် မူကြမ်း ၄ ဖိုင် (`CI_CD_KNOWLEDGE_BASE.md`, `PROJECT_OVERVIEW_AND_LEARNING_CHARTER.md`, `PROJECT_TECHNICAL_CONTEXT_AND_GUARDRAILS.md`, `TEACHING_STYLE_AND_LEARNING_FLOW.md`) သာ ပါဝင်ပြီး `RESEARCH_AND_REFERENCE_POLICY.md` မပါဝင်ပါ။ ထို့အပြင် CI နှင့် Continuous Delivery / Continuous Deployment တို့၏ အဓိပ္ပာယ် ခွဲခြားမှုအပိုင်းတွင် အဓိက စာသားအကိုးအကားမှာ ပရောဂျက် မူကြမ်း (`CI_CD_KNOWLEDGE_BASE.md`) နှင့် GitHub Actions CI docs တို့ ဖြစ်နေပြီး Vercel docs က Preview/Production deployments ကိုသာ ရှင်းပြထားသဖြင့် ထို terminology ၃ ခုလုံးကို တစ်နေရာတည်း နှိုင်းယှဉ်ထားသော external primary source တစ်ခု ထပ်မံ စစ်ဆေးနိုင်လျှင် ပိုမို ခိုင်မာမည် ဖြစ်သည်။

**Version များနှင့် Secondary Source အချက်အလက် ကန့်သတ်ချက် (Version & Citation Gaps):** Playwright official releases စာမျက်နှာ အပိုင်းအစတွင် Chromium `158.0.8127.18`၊ Firefox `159.0` နှင့် WebKit `27.2` တို့ကိုသာ တွေ့ရပြီး release tag နံပါတ် တိုက်ရိုက် မပါဝင်ပါ။ တစ်ချိန်တည်းတွင် Playwright CI docs ဥပမာ၌ `v1.64.1` ကို ဖော်ပြထားပြီး ပရောဂျက် မှတ်တမ်းဟောင်း၌ `@playwright/test@1.65.0` နှင့် Node.js `v26.13.0` ကို ဖော်ပြထားရာ ၎င်းတို့သည် စာရွက်စာတမ်း ဥပမာဗားရှင်းနှင့် ယခင် local စက်ဗားရှင်း ဟောင်းများ ဖြစ်ကြောင်း ခွဲခြားသိရမည်။ ထို့အပြင် Git official site (`git-scm.com/book/en/v2`) မှ ရရှိသော အချက်အလက်သည် Chapter 3 မာတိကာ ခေါင်းစဉ်များသာ ဖြစ်ပြီး Vercel `repository_dispatch` (April 2025) နှင့် `x-vercel-protection-bypass` header အသေးစိတ်တို့မှာလည်း secondary technical blog (QA.tech) မှသာ ရရှိထားသဖြင့် official Vercel docs တွင် ထပ်မံ စစ်ဆေးအတည်ပြုရန် လိုအပ်သည်။

**Live Vercel နှင့် Neon State များ Unverified ဖြစ်နေခြင်း:** 2026-11-15 checkpoint တွင် မှတ်တမ်းတင်ထားသော Vercel SSO protection၊ Preview deployment မရှိခြင်း၊ Neon `playwright-test` branch (`br-cold-night-bc445trr`) နှင့် environment variables များ၏ လက်ရှိ အခြေအနေများကို တိုက်ရိုက် မစစ်ဆေးရသေးပါ။

**Security နှင့် Data Mutation Risk များ:** CI workflow တွင် secret ပါဝင်သော environment ၌ `pull_request_target` ဖြင့် PR code run မိခြင်း၊ artifact/trace ထဲသို့ sensitive data ပါသွားခြင်း၊ deployment protection ကို မသင့်လျော်ဘဲ ပိတ်ပစ်မိခြင်း သို့မဟုတ် Neon production `main` ကို ညွှန်ပြထားသော connection string ဖြင့် mutating test run မိခြင်းတို့သည် အကြီးမားဆုံး ဘေးအန္တရာယ်များ ဖြစ်ကြသည်။

**Unresolved Questions (နောက် Stage များတွင် ဆုံးဖြတ်ရန် ကျန်ရှိသော မေးခွန်းများ):** Stage 5.2–5.6 သို့ မကူးမီ (က) လက်ရှိ repository ရှိ `.github/workflows` ဖိုင်၏ အခြေအနေ အမှန်က မည်သို့ ရှိသနည်း၊ (ခ) Stage 5.2 တွင် Playwright E2E ကို GitHub Actions ထဲ ထည့်သွင်းလိုပါသလား (သို့မဟုတ် optional အဖြစ် ချန်ထားမည်လား)၊ (ဂ) Stage 5.3 တွင် `next build` step ကို ပြန်ထည့်ရန် လိုအပ်ပါသလား၊ (ဃ) Stage 5.4 တွင် Vercel SSO Protection အောက်ရှိ Preview deployments များကို automated testing လုပ်လိုပါသလား ဟူသော မေးခွန်းများကို Project Owner က ဆက်လက် စစ်ဆေးဆုံးဖြတ်ရန် ကျန်ရှိနေသည်။

## 8. Sources

အောက်ပါ ဇယားတွင် ဤအစီရင်ခံစာ၌ အသုံးပြုထားသော တရားဝင် primary documentation များ၊ official repository releases များ၊ secondary technical sources များနှင့် ပရောဂျက် မူကြမ်းဖိုင်များကို ဖော်ပြထားသည်—

|**Source ID**|**Title**|**Publisher / Type**|**URL**|**Date (if available in source)**|**Supported Claims**|
|---|---|---|---|---|---|
|1|CI/CD Knowledge Base (Working Draft)|Project Draft Document|`uploaded:CI_CD_KNOWLEDGE_BASE.md`|Not stated|Delivery lifecycle 8 steps, CI/CD concepts, check distinctions, prior build-step removal note, safety rules|
|2|CI/CD Foundations & Automated Browser Verification (Project Overview)|Project Draft Document|`uploaded:PROJECT_OVERVIEW_AND_LEARNING_CHARTER.md`|Not stated|Stage 5.1–5.6 roadmap, optional scope, Project Source map, ownership and approval vocabulary|
|3|Project Technical Context & Guardrails (Working Draft)|Project Draft Document|`uploaded:PROJECT_TECHNICAL_CONTEXT_AND_GUARDRAILS.md`|2026-11-15 checkpoint|Historical local/GitHub/CI/Vercel/Neon checkpoints, Stage 4 Task 5 Trace Viewer record, DB safety boundary|
|4|Teaching Style & Learning Flow (Working Draft)|Project Draft Document|`uploaded:TEACHING_STYLE_AND_LEARNING_FLOW.md`|Not stated|Burmese terminology policy, outcome-first learning flow, distinguishing tool responsibilities|
|5|Understanding GitHub Actions (Getting Started)|GitHub Docs (Primary)|https://docs.github.com/articles/getting-started-with-github-actions|Not stated|Definitions of workflows, events, jobs, steps, actions, and parallel vs ordered execution|
|6|Workflows (GitHub Actions Concepts)|GitHub Docs (Primary)|https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows|Not stated|`.github/workflows` lookup on event, `GITHUB_SHA` and `GITHUB_REF`, security & runner categories|
|7|Quickstart for GitHub Actions|GitHub Docs (Primary)|https://docs.github.com/en/actions/get-started/quickstart|Not stated|GitHub Actions defined as CI/CD platform automating build, test, and deployment|
|9|Using jobs in a workflow|GitHub Docs (Primary)|https://docs.github.com/actions/using-jobs/using-jobs-in-a-workflow|Not stated|`needs` prerequisite job dependencies, failure skipping propagation, `always()`|
|15|Webhook events and payloads|GitHub Docs (Primary)|https://docs.github.com/en/webhooks/webhook-events-and-payloads|Not stated|Branch protection rules, check runs/suites, push webhook behavior|
|19|Test queries (Neon Branching)|Neon Docs (Primary)|https://neon.com/docs/guides/branching-test-queries|Not stated|Running queries safely on an isolated Neon test branch|
|20|Workflow primer (Neon)|Neon Docs (Primary)|https://neon.com/docs/get-started/workflow-primer|Not stated|Creating Neon database branches per PR/preview deployment for testing|
|21|TypeScript (App Router Config)|Next.js Docs (Primary)|https://nextjs.org/docs/app/api-reference/config/typescript|Not stated|Built-in TypeScript, App Router route-aware type helpers, custom TS plugin, `next-env.d.ts`|
|22|TypeScript (Pages Router Config)|Next.js Docs (Primary)|https://nextjs.org/docs/pages/api-reference/config/typescript|Not stated|`typescript.ignoreBuildErrors`, CLI type checking details|
|23|App Router Documentation|Next.js Docs (Primary)|https://nextjs.org/docs/app|Not stated (shows v16.4.6)|App Router architecture (Server Components, Suspense, Server Functions) and Latest v16.4.6|
|24|Building your application|Next.js Docs (Primary)|https://nextjs.org/docs/app/guides/building|Not stated|`next build` compilation, prerendering, route table, TS check, `.next/dev`, PPR validation errors|
|25|Installation (Next.js App Router)|Next.js Docs (Primary)|https://nextjs.org/docs/app/getting-started/installation|Not stated|Node.js 20.9+ min, TypeScript 5.1.0+ min, scripts (`dev`, `build`, `start`, `lint`), supported browsers|
|27|Turbopack (API Reference)|Next.js Docs (Primary)|https://nextjs.org/docs/app/api-reference/turbopack|Not stated|Default Rust-based bundler, lazy bundling in `next dev`, incremental caching|
|29|Running and debugging tests|Playwright Docs (Primary)|https://playwright.dev/docs/running-tests|Not stated|HTML test report viewing (`show-report`) and debugging workflow|
|31|Collaborating with pull requests|GitHub Docs (Primary)|https://docs.github.com/en/enterprise-server@3.21/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/committing-changes-to-a-pull-request-branch-created-from-a-fork|Not stated|Documentation topics confirming status checks, required status checks, and pull requests|
|35|Playwright Releases|Microsoft / GitHub (Primary)|https://github.com/microsoft/playwright/releases|Not stated|Bundled browser versions: Chromium 158.0.8127.18, Mozilla Firefox 159.0, WebKit 27.2|
|36|`d9p9m9h/nextjs-dashboard-learning`|GitHub Repository Check|https://github.com/d9p9m9h/nextjs-dashboard-learning|Checked 2026-11-15|Repository URL returned inaccessible during this research pass|
|37|Deploying Git Repositories with Vercel|Vercel Docs (Primary)|https://vercel.com/docs/git|Not stated|Auto Preview/Production deployments, `main`/`master` branch resolution, fork PR authorization, rollbacks|
|38|Preview Deployments (Vercel Academy)|Vercel Academy (Primary)|https://vercel.com/academy/svelte-on-vercel/preview-deployments|Not stated|Conceptual PR preview URL updates, GitHub PR check and comment workflow|
|39|Environments (Vercel Deployments)|Vercel Docs (Primary)|https://vercel.com/docs/deployments/environments|Not stated|Local/Preview/Production envs, Preview-scoped env vars, Standard Protection & Vercel Authentication defaults|
|40|Deployments Overview|Vercel Docs (Primary)|https://vercel.com/docs/deployments|Not stated|Definition of Vercel deployment as successful build result, deployment methods and logs|
|41|How to Test Vercel Preview Deployments Before You Merge|QA.tech Blog (Secondary)|https://qa.tech/blog/test-vercel-preview-deployments|Not stated (notes Apr 2025 / Nov 2023)|Secondary context on commit vs branch URL, `x-vercel-protection-bypass` header vs query param, `repository_dispatch` note|
|44|Setting up CI (with linked Test Retries, Configuration, WebServer, Trace Viewer docs)|Playwright Docs (Primary)|https://playwright.dev/docs/ci|Not stated|CI 3-step setup, `--with-deps`, `workers: 1`, `retries`, `forbidOnly`, `globalTimeout`, `webServer`, `deployment_status`, `trace.zip`, `v1.64.1` container example|
|45|Securely using `pull_request_target`|GitHub Docs (Primary)|https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target|Not stated|Default public repo `pull_request_target` policy, cache poisoning mitigation, ephemeral runners|
|46|Secure use reference (GitHub Actions)|GitHub Docs (Primary)|https://docs.github.com/en/actions/reference/security/secure-use|Not stated|Least privilege `GITHUB_TOKEN`, secret masking limits, avoiding structured secrets, log auditing/rotation|
|47|Securely using `pull_request_target` (GHES 3.20)|GitHub Docs (Primary)|https://docs.github.com/en/enterprise-server@3.20/actions/reference/security/securely-using-pull_request_target|Not stated|Contrast of `pull_request` vs `pull_request_target`, pwn request RCE risks when checking out PR code|
|48|GitHub Actions Hardening Skill|GitHub Awesome Copilot (Official Repo)|https://github.com/github/awesome-copilot/blob/main/skills/github-actions-hardening/SKILL.md|Not stated|Trust matrix (`pull_request` vs `pull_request_target`), script injection, SHA pinning, splitting untrusted/trusted workflows|
|51|Deployment Protection now supports protected rewrites|Vercel Changelog (Primary)|https://vercel.com/changelog/deployment-protection-now-supports-protected-rewrites|2024-10-11|Official confirmation of Protection Bypass for Automation feature alongside Vercel Authentication|
|53|Neon Branching in Serverless PostgreSQL|The New Stack (Secondary)|https://thenewstack.io/neon-branching-in-serverless-postgresql/|Not stated|Secondary explanation of database branching providing a full isolated copy without affecting `main`|
|54|Pro Git (2nd Edition) — Chapter 3: Git Branching|Git Official Book (Primary)|https://git-scm.com/book/en/v2|Not stated|Chapter 3 TOC confirming core Git branching, merging, and remote branches structure|

## 9. Version Information

1. **Next.js (Official Docs Verified):** App Router documentation header ၌ Latest version `v16.4.6` ကို ဖော်ပြထားပြီး minimum Node.js `20.9` နှင့် minimum TypeScript `v5.1.0` လိုအပ်သည်။ ပရောဂျက်အတွင်း လက်ရှိ install လုပ်ထားသော `next` ဗားရှင်းမှာမူ `Unverified` ဖြစ်သည်။
    
2. **Playwright (Official Releases vs Docs vs Historical):** Microsoft Playwright official releases တွင် bundled browsers များအဖြစ် Chromium `158.0.8127.18`၊ Mozilla Firefox `159.0` နှင့် WebKit `27.2` တို့ ပါဝင်ကြောင်း ဖော်ပြထားသော်လည်း (ရရှိထားသော release notes အပိုင်းအစတွင် release tag နံပါတ် တိုက်ရိုက် မပါဝင်ပါ) Playwright CI docs ဥပမာများတွင် `v1.64.1` Docker image (`mcr.microsoft.com/playwright:v1.64.1-noble`) ကို ဖော်ပြထားသည်။ ပရောဂျက် မှတ်တမ်းဟောင်းတွင်မူ `@playwright/test@1.65.0` ဟု ဖော်ပြထားခဲ့ဖူးပြီး လက်ရှိ အခြေအနေမှာ `Unverified` ဖြစ်သည်။
    
3. **Node.js and Package Manager (Project Historical vs Doc Baseline):** ယခင် user-reported မှတ်တမ်းဟောင်းတွင် Node.js `v26.13.0` နှင့် `pnpm@12.16.1` ဟု ဖော်ပြထားခဲ့ဖူးပြီး လက်ရှိ စက်ပေါ်ရှိ အခြေအနေမှာ `Unverified` ဖြစ်သည်။ (Next.js ၏ official documentation requirement မှာ minimum Node.js `20.9` ဖြစ်သည်။)
    
4. **GitHub Actions, Vercel, and Neon:** Cloud-hosted SaaS platforms များ ဖြစ်သောကြောင့် single client package version မရှိဘဲ `2026-11-15` ရက်စွဲရှိ official documentation များအပေါ် အခြေခံထားသည်။ Playwright CI docs ဥပမာများတွင် `actions/checkout@v6`, `actions/setup-node@v6`, `actions/upload-artifact@v5` တို့ကို အသုံးပြုပြထားသည်။
    

## 10. Research Date

2026-11-15 (၂၀၂၆ ခုနှစ်၊ နိုဝင်ဘာလ ၁၅ ရက်နေ့တွင် တရားဝင် documentation များနှင့် ပေးပို့ထားသော မူကြမ်း ၄ ဖိုင်တို့ကို တိုက်ဆိုင်စစ်ဆေး ပြုစုထားသည်)။

## 11. Self-Verification Summary

1. **In-Scope Questions Coverage:** မေးခွန်း ၁ မှ ၁၀ အထိ အားလုံးကို Section 4 (Q1–Q8) နှင့် Section 5 (Q9–Q10) တို့တွင် အပြည့်အဝ ဖြေဆိုထားပြီး ဖြစ်သည်။
    
2. **Constraint & Scope Compliance:** GitHub Actions YAML မရေးခြင်း၊ Playwright/Vercel/DB config များ မပြင်ဆင်ခြင်း၊ package/browser install မလုပ်ခြင်း၊ DB write/migration/reset/seed မဆိုပြုခြင်း၊ Neon `main` ကို mutating tests မှ ကာကွယ်ခြင်းနှင့် secrets များ မဖော်ပြခြင်း စည်းမျဉ်းအားလုံးကို လိုက်နာထားသည်။
    
3. **Evidence Discipline & Labeling:** မူကြမ်း စာရွက်စာတမ်း ၄ ခုမှ အချက်များကို `Historical` / `Unverified` အဖြစ် ခွဲခြားထားပြီး `d9p9m9h/nextjs-dashboard-learning` repo ဝင်မရခဲ့မှု နှင့် `RESEARCH_AND_REFERENCE_POLICY.md` မပါဝင်မှုကို ပွင့်လင်းစွာ ဖော်ပြထားသည်။ မရှိသော ဗားရှင်းနံပါတ်များ သို့မဟုတ် အထောက်အထားများကို ဖြည့်စွက်ရေးသားခြင်း လုံးဝ မရှိပါ။
    
4. **Acceptance Outcome Neutrality:** Research acceptance outcome (`Verify` သို့မဟုတ် `Rejected`) ကို သတ်မှတ်ပေးခြင်း မပြုဘဲ ChatGPT ၏ လွတ်လပ်သော စစ်ဆေးမှုနှင့် Project Owner ၏ နောက်ဆုံး ဆုံးဖြတ်ချက်အတွက် ချန်လှပ်ထားသည်။
    

## End-to-End Lifecycle Diagram

အောက်ပါ စီးဆင်းမှုသည် Next.js App Router Dashboard ပရောဂျက်တစ်ခု၏ စိတ်ကူးသရုပ်ပြ (conceptual) delivery lifecycle အကျဉ်းချုပ် ဖြစ်သည်—

1. **Local Workspace:** Next.js App Router code edit (`next dev`) + isolated Neon test branch ──▶ Local Playwright check (`http://127.0.0.1:3000`)
    
2. **Git Versioning:** `git commit` on feature branch ──▶ `git push` to remote repository
    
3. **GitHub Collaboration:** Pull Request opened against target branch (`master` or `main`)
    
4. **GitHub Actions CI (Validation):** Trigger (`pull_request` / `push`) ──▶ Ephemeral Runner ──▶ Install dependencies, Next.js typegen, TypeScript check (optional future build / Playwright E2E) ──▶ Upload artifacts (`playwright-report/`, `trace.zip`) & return PR Status Check
    
5. **Vercel Preview (Pre-production CD):** Branch/PR build ──▶ Unique Preview URL (uses Preview env vars & non-prod DB branch; gated by Deployment Protection if enabled)
    
6. **Human Review & Merge:** Owner reviews PR checks & preview ──▶ Merge PR into Production branch
    
7. **Vercel Production Rollout:** Build with Production env vars & Production Neon `main` ──▶ Live Production domain update
    
8. **Post-Deployment Verification:** Safe, read-only smoke verification on real browser ──▶ Inspect logs/traces or rollback if a regression appears
    

## Glossary of Essential Terms

|**Technical Term**|**မြန်မာလို အဓိပ္ပာယ် ရှင်းလင်းချက်**|
|---|---|
|Continuous Integration (CI)|ကုဒ်ပြောင်းလဲမှုများကို မကြာခဏ ပေါင်းစည်း၍ အလိုအလျောက် စစ်ဆေးမှုများဖြင့် အမှားစောစီးစွာ ဖမ်းယူသည့် အလေ့အကျင့်။|
|Continuous Delivery|စစ်ဆေးပြီးသား ကုဒ်ကို အချိန်မရွေး release လုပ်နိုင်ရန် အဆင်သင့် ပြင်ဆင်ထားပြီး human approval ဖြင့် Production တင်နိုင်သည့် အဆင့်။|
|Continuous Deployment|Automated gates အားလုံး အောင်မြင်ပါက လူသား၏ release approval ထပ်မလိုဘဲ Production သို့ အလိုအလျောက် ထုတ်လွှင့်သည့် အဆင့်။|
|Workflow|`.github/workflows/` အတွင်း သတ်မှတ်ထားသော automated process တစ်ခုလုံး (jobs တစ်ခု သို့မဟုတ် အများ ပါဝင်သည်)။|
|Trigger (Event)|Workflow တစ်ခု စတင် run စေသော repository/platform activity (ဥပမာ `push`, `pull_request`, `deployment_status`)။|
|Runner|GitHub Actions job တစ်ခုကို လက်တွေ့ run ပေးသော clean, ephemeral virtual machine သို့မဟုတ် container။|
|Job|Runner တစ်ခုတည်းပေါ်တွင် အတူတကွ run သော steps အစုအဝေး (`needs` ဖြင့် အခြား jobs များနှင့် ချိတ်ဆက်နိုင်သည်)။|
|Step|Job တစ်ခုအတွင်း အစဉ်လိုက် run သော shell command သို့မဟုတ် reusable Action တစ်ခု။|
|Artifact|Workflow run ပြီးနောက် diagnosis အတွက် သိမ်းဆည်းထားသော ရလဒ်ဖိုင် (ဥပမာ `playwright-report/` နှင့် `trace.zip`)။|
|Status Check|PR သို့မဟုတ် commit တစ်ခုအပေါ် automated check/deployment အောင်မြင်မှု ရှိမရှိ ပြသသော pass/fail indicator။|
|Preview Deployment|Feature branch သို့မဟုတ် PR ကို Production မတင်မီ Preview-scoped env vars ဖြင့် ကြိုတင်စမ်းသပ်ရန် Vercel က ထုတ်ပေးသော live URL။|
|Production Deployment|Live users များ အသုံးပြုနေသော domain သို့ Production env vars များဖြင့် တင်ပေးသော application version။|
|Deployment Protection|Preview/non-production URLs များကို ခွင့်ပြုချက်မရှိသူများ မမြင်နိုင်စေရန် Vercel Authentication ဖြင့် ကာကွယ်ထားမှု။|
|Database Branching (Neon)|Production `main` data ကို မထိခိုက်စေဘဲ စမ်းသပ်မှုများအတွက် isolated PostgreSQL branch ခွဲထုတ်သုံးစွဲခြင်း။|
|Trace Viewer|Playwright test run အတွင်း ဖြစ်ပျက်ခဲ့သော actions, DOM snapshots, console နှင့် network logs များကို ပြန်လည်စစ်ဆေးသည့် GUI tool။|
|`webServer` (Playwright)|Playwright tests များ မစတင်မီ local Next.js server ကို အလိုအလျောက် နှိုး၍ ready ဖြစ်သည်အထိ စောင့်ပေးသော configuration။|

## Most Important Claims ChatGPT Should Independently Verify

1. `https://github.com/d9p9m9h/nextjs-dashboard-learning` repository ၏ လက်ရှိ default branch (`master` vs `main`)၊ current HEAD commit SHA၊ `.github/workflows/` ဖိုင်များ၏ ဖွဲ့စည်းပုံ၊ `package.json` (Next.js/Playwright/Node/pnpm ဗားရှင်းများ) နှင့် `playwright.config.ts` လက်ရှိ အခြေအနေများ (ယခု သုတေသနတွင် repo inaccessible ဖြစ်ခဲ့သောကြောင့်)။
    
2. ဤ context တွင် မပါဝင်ခဲ့သော `RESEARCH_AND_REFERENCE_POLICY.md` ဖိုင်ရှိ research acceptance criteria နှင့် Project Sources ၅ ဖိုင်လုံး၏ approval status။
    
3. Vercel project ၏ လက်ရှိ Deployment Protection (SSO/Vercel Authentication)၊ Preview deployment behavior နှင့် Preview environment variables setting များ။
    
4. Secondary source (QA.tech blog) တွင် ဖော်ပြထားသော Vercel ၏ `repository_dispatch` (`vercel.deployment.success`) အကြံပြုချက် (April 2025) နှင့် `x-vercel-protection-bypass` header behavior တို့ကို လက်ရှိ Vercel official documentation နှင့် တိုက်ဆိုင်အတည်ပြုခြင်း။
    
5. Neon dashboard ပေါ်ရှိ `main` branch နှင့် `playwright-test` (`br-cold-night-bc445trr`) isolated branch တို့၏ လက်ရှိ တည်ရှိမှုနှင့် read-only safety boundary။
    
6. Microsoft Playwright official release notes မှ လက်ရှိ exact package release tag နံပါတ် (`v1.64.1` vs `1.65.0` vs latest release matching Chromium `158.0.8127.18`)။
    
7. CI၊ Continuous Delivery နှင့် Continuous Deployment ဟူသော အယူအဆ ၃ ခု ခွဲခြားမှု (ယခု အစီရင်ခံစာတွင် working draft `CI_CD_KNOWLEDGE_BASE.md` ကို အဓိက မှီငြမ်းထားသဖြင့် လိုအပ်ပါက canonical industry/official standards များနှင့် တိုက်ဆိုင်အတည်ပြုရန်)။
    

## Topics Intentionally Deferred to Stages 5.2–5.6

1. **Stage 5.2 — GitHub Actions CI:** လက်ရှိ repository ၏ workflow YAML ဖိုင်ကို ဖတ်ရှုစစ်ဆေးခြင်း၊ trigger/jobs/steps/permissions syntax နားလည်ခြင်းနှင့် Playwright E2E ကို CI ထဲ ထည့်သင့်မထည့်သင့် ဆုံးဖြတ်ခြင်း။
    
2. **Stage 5.3 — Code Quality & Build Pipeline:** Linting (ESLint)၊ TypeScript type checking၊ Next.js type generation နှင့် ယခင် ဖြုတ်ထားခဲ့သော production build (`next build`) step တို့ကို pipeline တွင် မည်သို့ ချိန်ညှိသင့်ကြောင်း လေ့လာခြင်း။
    
3. **Stage 5.4 — Vercel CD & Preview Deployment:** Vercel Preview နှင့် Production lifecycle၊ environment variables scoping၊ SSO/Deployment Protection နှင့် automated tests များအတွက် secure integration paths များကို အသေးစိတ် လေ့လာခြင်း။
    
4. **Stage 5.5 — Cross-browser Testing:** Chromium baseline အပြင် Firefox နှင့် WebKit browser coverage ထည့်သွင်းခြင်း၏ တန်ဖိုး၊ CI runtime/sharding ကုန်ကျစရိတ်နှင့် maintenance trade-offs များကို ချိန်ဆခြင်း။
    
5. **Stage 5.6 — Post-deployment Verification:** Preview/Production deployment များအပေါ် browser smoke verification လုပ်ဆောင်ခြင်း၊ logs/traces များဖြင့် failure diagnosis လုပ်ခြင်းနှင့် rollback fundamentals များကို လေ့လာခြင်း။