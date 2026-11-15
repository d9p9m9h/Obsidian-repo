### Stage 5.1 — CI/CD Fundamentals

Learning authorizedImplementation not authorized

Lesson 1 — Understanding the Application Delivery Lifecycle

ဒီနေ့ရဲ့ ပထမသင်ခန်းစာမှာ ကိုယ့်ရဲ့ Next.js Dashboard application တစ်ခုကို Developer ရဲ့ local machine ကနေ Production အထိ ဘယ်လိုပို့ဆောင်သလဲဆိုတာ နားလည်အောင် လေ့လာပါမယ်။

အခုအဆင့်မှာ Code ရေးခြင်း၊ Configuration ပြောင်းခြင်း၊ Git branch ဖန်တီးခြင်း မလုပ်သေးပါဘူး။

### 1\. Goal — ဒီသင်ခန်းစာရဲ့ ရည်မှန်းချက်

သင်ခန်းစာပြီးသွားတဲ့အခါ အောက်ပါအချက်တွေကို ကိုယ်တိုင်ရှင်းပြနိုင်ရပါမယ်။

* Local development ကနေ Production အထိ code ဘယ်လိုသွားသလဲ။

* Git, GitHub, GitHub Actions, Vercel, Neon နဲ့ Playwright တို့ရဲ့ တာဝန်တွေ ဘာတွေကွာသလဲ။

* CI နဲ့ Deployment က ဘာကြောင့် မတူသလဲ။

* Application တစ်ခု deploy ဖြစ်သွားရုံနဲ့ အလုပ်လုပ်ကြောင်း အတည်ပြုနိုင်ပြီလား။

### 2\. Why — CI/CD ကို ဘာကြောင့်လိုအပ်တာလဲ။

ဥပမာ ကိုယ့် Dashboard မှာ Customers page ကို ပြင်ဆင်လိုက်တယ်လို့ ယူဆကြည့်ပါ။

Local မှာ အားလုံးအဆင်ပြေနိုင်တယ်။ ဒါပေမဲ့ အခြား environment တစ်ခုမှာ—

* Dependency installation ပျက်နိုင်တယ်။

* TypeScript error ပေါ်လာနိုင်တယ်။

* Application build မအောင်မြင်နိုင်ဘူး။

* Customers page မှာ Navigation ပျက်နိုင်တယ်။

* Database connection မှားနေနိုင်တယ်။

Developer တစ်ယောက်က အရာအားလုံးကို အချိန်တိုင်း ကိုယ်တိုင်စစ်ဆေးနေရင် အချိန်ကုန်ပြီး Human Error ဖြစ်နိုင်ခြေရှိပါတယ်။

CI/CD ရဲ့ ရည်ရွယ်ချက်က Software Delivery ကို ပိုမိုစနစ်ကျ၊ ယုံကြည်စိတ်ချရပြီး ထပ်ခါတလဲလဲလုပ်ဆောင်နိုင်အောင် ကူညီပေးဖို့ပါ။

### 3\. Implementation — Application Delivery Lifecycle

ဒီ Project ရဲ့ အခြေခံ Delivery Lifecycle ကို အောက်ပါအတိုင်း စဉ်းစားနိုင်ပါတယ်။

### From Local Development to Production

* Develop

    Local machine မှာ Next.js application ကို ပြင်ဆင်တယ်။

* Version

    Git နဲ့ changes တွေကို commit လုပ်ပြီး short-lived feature branch မှာ ထိန်းသိမ်းတယ်။

* Integrate

    GitHub ကို push လုပ်ပြီး `master` ကို target ထားတဲ့ Pull Request ဖွင့်တယ်။

* Validate

    GitHub Actions က automated checks တွေ run လုပ်တယ်။

* Package

    Deploy လုပ်ဖို့ လိုအပ်တဲ့ application output ကို ထုတ်ပေးတယ်။ ဒါဟာ pipeline မှာ သီးခြားထည့်သွင်းရမယ့်အရာဖြစ်ပြီး လက်ရှိ project workflow မှာ `next build` မပါသေးပါ။

* Deploy

    Vercel က Preview သို့မဟုတ် Production environment မှာ application ကို deploy လုပ်တယ်။

* Verify

    Playwright သို့မဟုတ် Browser နဲ့ user မြင်ရမယ့် application behavior ကို စစ်ဆေးတယ်။

* Observe & Recover

    Logs, reports နဲ့ error evidence တွေကို စစ်ဆေးပြီး လိုအပ်ရင် recovery သို့မဟုတ် rollback လုပ်တယ်။

သတိပြုရမှာက အထက်ပါအဆင့်တွေဟာ Conceptual Lifecycle ဖြစ်ပါတယ်။ Project တိုင်းမှာ အဆင့်အားလုံးကို အစကတည်းက automate လုပ်ဖို့ မလိုပါဘူး။

### 3.1 ဒီ Project မှာ Tool တစ်ခုချင်းစီရဲ့ တာဝန်

| Technology     | အဓိကတာဝန်                                              |
| -------------- | ------------------------------------------------------ |
| Next.js        | Application ကို တည်ဆောက်ပေးတဲ့ Framework               |
| Git            | Source code history နဲ့ version တွေကို ထိန်းသိမ်းခြင်း |
| GitHub         | Remote repository, Pull Requests နဲ့ collaboration     |
| GitHub Actions | Automated workflow နဲ့ CI checks                       |
| Vercel         | Application deployment                                 |
| Neon           | PostgreSQL database hosting                            |
| Playwright     | Browser-based E2E testing                              |

အရေးကြီးတဲ့ Concept: ဒီ Tools တွေဟာ တစ်ခုတည်းသော Pipeline Tool မဟုတ်ကြပါဘူး။ တစ်ခုချင်းစီမှာ သီးခြားတာဝန်ရှိပြီး တစ်ခုနဲ့တစ်ခု ပူးပေါင်းအလုပ်လုပ်ကြတာပါ။

### 3.2 Project ရဲ့ ရွေးချယ်ထားတဲ့ Workflow

သင်ရွေးချယ်ထားတဲ့ Short-lived Feature Branch + PR workflow ကို ကြည့်ပါ။

```mermaid
flowchart TD
    A["Local Next.js Development"]
    B["Git Feature Branch"]
    C["Commit and Push to GitHub"]
    D["Pull Request to master"]
    E["GitHub Actions CI"]
    F["Vercel Preview Deployment"]
    G["Review CI and Preview Evidence"]
    H["Merge into master"]
    I["GitHub Actions CI on master"]
    J["Vercel Production Deployment"]
    K["Browser Verification with Playwright"]
    N["Neon Database"]

    A --> B --> C --> D
    D --> E
    D --> F
    E --> G
    F --> G
    G --> H
    H --> I
    H --> J
    J --> K
    N -. "Application data connection" .-> J
    N -. "Application data connection" .-> F
```

ဒီ diagram မှာ အရေးကြီးတဲ့အချက်တစ်ခုရှိပါတယ်။

GitHub Actions CI နဲ့ Vercel Deployment တို့ဟာ သီးခြား Event တွေကို နားထောင်ပြီး အလုပ်လုပ်နိုင်ကြပါတယ်။

CI အောင်မြင်မှသာ Vercel Deployment စတင်ရမယ်လို့ မူလကတည်းက အလိုအလျောက် သတ်မှတ်ထားတာ မဟုတ်ပါဘူး။ အဲဒီလို dependency ရှိဖို့ သက်ဆိုင်ရာ configuration နဲ့ protection rules တွေလိုပါတယ်။

### 3.3 ဒီ Project ရဲ့ လက်ရှိအခြေအနေနဲ့ ချိတ်ဆက်ကြည့်မယ်

2026-11-15 ရက်နေ့က Read-only GitHub inspection မှတ်တမ်းအရ—

GitHub Actions — Observed CI baseline

Latest observed run: Passed

Commit: `1310159b64b927741d7a107606bfa283a7ab345c`

* `pnpm install --frozen-lockfile`

* `pnpm exec next typegen`

* `pnpm typecheck`

လက်ရှိမှတ်တမ်းအရ မပါဝင်သေးတာတွေ

* `next build`

* Playwright E2E tests

Vercel

`master` ကို Production branch အဖြစ် ချိတ်ဆက်ထားကြောင်း စစ်ဆေးတွေ့ရှိခဲ့ပါတယ်။

GitHub branch protection

`master` မှာ Required Status Checks enforcement မရှိခဲ့ပါဘူး။ ဆိုလိုတာက CI result ကို Merge မလုပ်ခင် အတင်းအကျပ်အောင်မြင်ရမယ်ဆိုတဲ့ Gate အဖြစ် မသတ်မှတ်ထားခဲ့ပါဘူး။

ဤအချက်များအားလုံးသည် 2026-11-15 ရက်နေ့ရှိ historical inspection evidence ဖြစ်ပြီး ယနေ့အချိန်ထိ ပြန်လည်စစ်ဆေးထားသော အခြေအနေဟု မဆိုလိုပါ။

ဒီနေရာမှာ အရေးကြီးတဲ့ Reasoning တစ်ခုကို တွေ့နိုင်ပါတယ်။

`pnpm typecheck` အောင်မြင်တယ်ဆိုတာ TypeScript စစ်ဆေးမှုအောင်မြင်တာပါ။ Customers page က Browser မှာ အမှန်တကယ် အလုပ်လုပ်နေတယ်ဆိုတဲ့ သက်သေတော့ မဟုတ်ပါဘူး။

ထို့အတူ Vercel Deployment Ready ဖြစ်တာနဲ့ User Flow အားလုံးအဆင်ပြေကြောင်းလည်း မသက်သေပြနိုင်ပါဘူး။

ဒါကြောင့် Playwright E2E နဲ့ Post-deployment Browser Verification တို့က သီးခြားအရေးပါလာတာပါ။

Neon အတွက်လည်း သတိပြုရန်: Vercel Preview ဖြစ်နေရုံနဲ့ Database က အလိုအလျောက် isolated ဖြစ်သွားတာ မဟုတ်ပါဘူး။ မှန်ကန်တဲ့ Neon branch ကို environment variable မှာ သီးခြားချိတ်ဆက်ထားဖို့ လိုပါတယ်။ Neon branch အသစ်တစ်ခုဟာ ဖန်တီးချိန်က Parent ရဲ့ data နဲ့ schema ကို အစပိုင်းမှာ အမွေဆက်ခံနိုင်ပါတယ်။

### 4\. CI, Continuous Delivery, Continuous Deployment တို့ရဲ့ ကွာခြားချက်

ဒီသုံးခုက Stage 5.1 မှာ အဓိကနားလည်ရမယ့် Concept ဖြစ်ပါတယ်။

| Concept                     | အဓိကမေးခွန်း                                                                    | အဓိကရလဒ်                     |
| --------------------------- | ------------------------------------------------------------------------------- | ---------------------------- |
| Continuous Integration (CI) | ဒီ Code Change က မှန်ကန်ပြီး Integrate လုပ်ဖို့ အသင့်ဖြစ်ပြီလား။                | Automated validation         |
| Continuous Delivery         | ဒီ Revision ကို Release လုပ်ဖို့ အချိန်မရွေး အသင့်ဖြစ်နေသလား။                   | Release-ready application    |
| Continuous Deployment       | Validation အောင်မြင်ပြီးတာနဲ့ Production ကို အလိုအလျောက် Release လုပ်နိုင်သလား။ | Automatic Production rollout |

### ဥပမာနဲ့ နားလည်ကြည့်မယ်

Continuous Integration

Developer က Feature Branch ကနေ Pull Request ဖွင့်တယ်။ GitHub Actions က TypeScript check နဲ့ အခြားသတ်မှတ်ထားတဲ့ automated checks တွေကို စစ်ဆေးတယ်။

အဓိကရည်ရွယ်ချက်က Error တွေကို စောစောတွေ့ဖို့ပါ။

Continuous Delivery

Automated validation အောင်မြင်ပြီး Application က Release လုပ်ဖို့ အသင့်ဖြစ်နေတယ်။ ဒါပေမဲ့ Production ကို တင်မလားဆိုတာ Human Approval သို့မဟုတ် Release Decision တစ်ခု လိုအပ်နိုင်ပါတယ်။

Continuous Deployment

Validation အောင်မြင်ပြီး သတ်မှတ်ထားတဲ့ Quality Gates တွေကို ဖြတ်သန်းနိုင်ရင် Production ကို Human Release Approval သီးခြားမလိုဘဲ အလိုအလျောက် Deploy လုပ်ပါတယ်။

ဒီနေရာမှာ ကိုယ့် Project အတွက် အရေးကြီးတဲ့ Insight တစ်ခုရှိပါတယ်။

`master` ကို Push လုပ်တဲ့အခါ Vercel က Production Deployment စတင်နိုင်တာတစ်ခုတည်းနဲ့ Project တစ်ခုလုံးဟာ စနစ်တကျ Continuous Deployment ဖြစ်နေပြီလို့ မဆုံးဖြတ်သင့်ပါဘူး။ CI အောင်မြင်မှုက Deployment ကို တကယ်တားဆီးနိုင်တဲ့ Quality Gate ဖြစ်နေသလားဆိုတာပါ ထည့်စဉ်းစားရပါတယ်။

### 5\. Action — ကိုယ်တိုင်စဉ်းစားကြည့်ပါ

ဒီနေ့အတွက် Terminal Command တစ်ခုမှ မလိုသေးပါဘူး။ Concept ကို နားလည်ခြင်းက အဓိကပါ။

စိတ်ကူးကြည့်ပါ။

Customers page ကို ပြင်ဆင်ပြီး Feature Branch တစ်ခုမှ Pull Request ဖွင့်လိုက်တယ်။ GitHub Actions မှာ `pnpm typecheck` အောင်မြင်သွားတယ်။

ဒီအခြေအနေမှာ—

မေးခွန်း: CI အောင်မြင်သွားပြီဆိုတာနဲ့ Customers page ကို Production မှာ အသုံးပြုသူတွေ အမှန်တကယ် အဆင်ပြေပြေ အသုံးပြုနိုင်ပြီလို့ ဘာကြောင့် မသတ်မှတ်နိုင်သေးတာလဲ။

ကိုယ့်နားလည်မှုနဲ့ မြန်မာလို ရှင်းပြပါ။ အဖြေမှန်အောင် စာကျက်စရာမလိုပါဘူး။ ကိုယ်ဘယ်အထိ နားလည်ထားပြီလဲဆိုတာ သိဖို့ပါ။

### 6\. Verification & Review

ကိုယ့်အဖြေကို ပြန်လည်သုံးသပ်ပြီး—

* CI က ဘာကို သက်သေပြသလဲ။

* Deployment က ဘာကို သက်သေပြသလဲ။

* Playwright Browser Verification က ဘာကို ထပ်မံသက်သေပြသလဲ။

ဆိုတာ ခွဲခြားပေးပါမယ်။

### 7\. Next Step

ဒီ Lesson ကို နားလည်ပြီးသွားရင် နောက်သင်ခန်းစာမှာ Git, GitHub, Feature Branch, Pull Request နဲ့ Integration Workflow တွေရဲ့ ဆက်စပ်ပုံကို ပိုပြီးနက်နက်ရှိုင်းရှိုင်း လေ့လာပါမယ်။

ကိုးကားထားတဲ့ Project Sources နဲ့ လက်ရှိအတည်ပြုထားတဲ့ handoff ကို [Stage 5 Canonical Notion Memory](https://app.notion.com/p/41997883198481608e1cf5bd5393157b?utm_source=chatgpt.com) မှာ ဆက်လက်ထိန်းသိမ်းထားပါတယ်။

---

အလွန်ကောင်းပါတယ်။ မင်းရဲ့အဖြေက မှန်ကန်ပါတယ်။ အထူးသဖြင့် CI ရဲ့ အောင်မြင်မှုနဲ့ Application ရဲ့ Runtime Behavior အောင်မြင်မှုကို သီးခြားခွဲခြားစဉ်းစားနိုင်တာက ဒီသင်ခန်းစာရဲ့ အဓိက Learning Outcome ပါပဲ။

မင်းပြောခဲ့တဲ့ အချက်နှစ်ခုကို ခွဲကြည့်ရအောင်။

* TypeScript Validation: `pnpm typecheck` က TypeScript ရဲ့ type-related errors တွေကို စစ်ဆေးပေးတယ်။ ဒါပေမဲ့ Database တကယ်ချိတ်ဆက်နိုင်သလား၊ API response မှန်သလားဆိုတာ မစစ်ဆေးပေးပါဘူး။

* Runtime Behavior: Customers page ရဲ့ UI components တွေ၊ Data Fetching၊ Database connection နဲ့ User interactions တွေ အမှန်တကယ် အလုပ်လုပ်ဖို့ လိုအပ်တယ်။

ဒီအချက်ကြောင့် CI အောင်မြင်ခြင်းဟာ Application တစ်ခုလုံး အဆင်ပြေကြောင်း သက်သေမဟုတ်ဘူးဆိုတာ မင်းနားလည်သွားပါပြီ။

### နည်းနည်းပိုတိကျအောင် ဖြည့်စွက်မယ်

ဒီ Project ရဲ့ GitHub Actions workflow မှာ လက်ရှိမှတ်တမ်းအရ အောက်ပါအဆင့်တွေ ပါဝင်ပါတယ်။

* Dependency installation

* `pnpm exec next typegen`

* `pnpm typecheck`

ဒါပေမဲ့ `next build` နဲ့ Playwright E2E မပါသေးပါဘူး။

စစ်ဆေးမှုတစ်ခုချင်းစီက ဖြေရှင်းပေးတဲ့ မေးခွန်းတွေကို ကြည့်ပါ။

| Verification                 | ဘာကို စစ်ဆေးသလဲ                                                   |
| ---------------------------- | ----------------------------------------------------------------- |
| Typecheck                    | TypeScript types မှန်ကန်သလား                                      |
| Unit Tests                   | သီးခြား logic တွေ မှန်ကန်သလား                                     |
| Integration Tests            | Database, API စတဲ့ အစိတ်အပိုင်းတွေ အတူအလုပ်လုပ်သလား               |
| Production Build             | Deployable application output ထုတ်နိုင်သလား                       |
| Playwright E2E               | Browser မှာ User Flow အမှန်တကယ် အလုပ်လုပ်သလား                     |
| Post-deployment Verification | Deploy ပြီးတဲ့ Application က Target Environment မှာ အလုပ်လုပ်သလား |

အရေးကြီးတာက စစ်ဆေးမှုအားလုံး အောင်မြင်ရင်တောင် စမ်းသပ်ထားတဲ့ Scenario နဲ့ Environment အတွင်းမှာသာ ယုံကြည်စိတ်ချရတဲ့ Evidence ရတာပါ။ User အားလုံးအတွက် အမှားလုံးဝမရှိဘူးလို့ အာမမခံနိုင်ပါဘူး။

### Lesson 1 — Review Result

Learning Outcome Achieved

မင်းနားလည်သွားတဲ့ အဓိက Concept က—

Code correctness ≠ Application correctness ≠ Deployment correctness

ဒါဟာ CI/CD ကို နားလည်ဖို့ အရေးကြီးဆုံး Foundation တစ်ခုပါ။

### Next: Lesson 2 — Git & GitHub Delivery Workflow

နောက်တစ်ဆင့်မှာ Git, GitHub, Feature Branch, Pull Request တို့ရဲ့ တာဝန်နဲ့ ဆက်စပ်ပုံကို လေ့လာပြီး ဘာကြောင့် `master` ကို တိုက်ရိုက်မပြင်ဘဲ Short-lived Feature Branch + PR ကို ရွေးချယ်ထားသလဲဆိုတာ နားလည်အောင် ဆက်သွားပါမယ်။
