6m 2s ကြာ စဉ်းစားခဲ့သည်

### Stage 5.2 — GitHub Actions CI

Notion ရဲ့ active handoff နဲ့ လက်ရှိ Project Sources ကို အခြေခံပြီး Stage 5.2 ကို စတင်ပါမယ်။

Stage 5.1 — Lessons 1–3 ကို ပြန်မသင်တော့ပါဘူး။ ဒီ Stage မှာ GitHub Actions ရဲ့ လက်ရှိ CI workflow ကို နားလည်ပြီးမှ လိုအပ်တဲ့ improvement တွေကို ဆုံးဖြတ်သွားပါမယ်။

ဒီနေ့ရဲ့ ပထမဆုံးသင်ခန်းစာ — `5.2-L1: Read the Existing CI Workflow`

ဒီအဆင့်မှာ YAML အသစ်ရေးမှာမဟုတ်ပါဘူး။ လက်ရှိ workflow က ဘာလုပ်နေသလဲဆိုတာကို အရင်ဖတ်ရှု၊ ခွဲခြမ်းစိတ်ဖြာမှာပါ။

### 1\. Goal — ဒီသင်ခန်းစာက ဘာရစေမှာလဲ။

လက်ရှိ Project ရဲ့ GitHub Actions workflow ကိုဖတ်ပြီး အောက်ပါအချက်တွေကို ကိုယ်တိုင်ရှင်းပြနိုင်ဖို့ပါ။

* ဘယ်အချိန်မှာ CI အလုပ်လုပ်သလဲ။

* ဘယ် runner ပေါ်မှာ အလုပ်လုပ်သလဲ။

* ဘယ်အဆင့်တွေကို ဘယ်အစီအစဉ်နဲ့ လုပ်သလဲ။

* Pipeline အောင်မြင်တယ်ဆိုတာ ဘာကို သက်သေပြသလဲ၊ ဘာကို မသက်သေပြနိုင်သေးသလဲ။

### 2\. Why — ဘာကြောင့် အရင်ဖတ်ဖို့လိုသလဲ။

ကျွန်တော်တို့ရဲ့ project မှာ GitHub Actions CI ရှိပြီးသားပါ။ ဒါကြောင့် workflow အသစ်တစ်ခု ဖန်တီးတာထက် လက်ရှိ workflow ရဲ့ ရည်ရွယ်ချက်နဲ့ အကန့်အသတ်တွေကို နားလည်ဖို့က ပိုအရေးကြီးပါတယ်။

လက်ရှိ CI ထဲမှာ Playwright E2E ထည့်ဖို့ လိုအပ်သလားဆိုတာကိုလည်း ဒီအခြေခံပေါ်မှာပဲ ဆုံးဖြတ်နိုင်ပါမယ်။

### 3\. Implementation — လက်ရှိ Workflow ကို ဖတ်ကြည့်ခြင်း

Read-only inspection

GitHub remote repository

Repository ရဲ့ `.github/workflows/` directory ကို စစ်ဆေးရာမှာ `ci.yml` တစ်ဖိုင်ကို တွေ့ရှိခဲ့ပါတယ်။

Source: [`.github/workflows/ci.yml`](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/master/.github/workflows/ci.yml?utm_source=chatgpt.com)

အဲဒီဖိုင်ရဲ့ လက်ရှိ workflow ကို အောက်ပါအတိုင်း ခွဲကြည့်နိုင်ပါတယ်။

A. Workflow identity နဲ့ triggers

```yaml
name: CI

on:
  push:
    branches:
      - master
  pull_request:
    branches:
      - master
```

| အပိုင်း      | အဓိပ္ပာယ်                                                 |
| ------------ | --------------------------------------------------------- |
| name: CI     | Workflow အမည်                                             |
| push         | master သို့ push လုပ်တဲ့အခါ run မယ်                       |
| pull_request | Target branch က master ဖြစ်တဲ့ Pull Request အတွက် run မယ် |

ဒီနေရာမှာ သတိထားရမှာက Feature Branch ပေါ်ကို push လုပ်ရုံနဲ့ ဒီ workflow က အလိုအလျောက် run မယ်လို့ မဆိုလိုပါဘူး။ ဒါပေမယ့် အဲဒီ branch ကနေ `master` ကို ဦးတည်တဲ့ Pull Request ဖွင့်တဲ့အခါ trigger ဖြစ်ပါတယ်။

B. Permissions နဲ့ concurrency

```yaml
permissions:
  contents: read

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

* `contents: read` — ဒီ workflow အတွက် `GITHUB_TOKEN` ရဲ့ repository content permission ကို read အဆင့်ပဲ ပေးထားပါတယ်။

* `concurrency.group` — Workflow နဲ့ Git ref ကို အခြေခံပြီး run group သတ်မှတ်ပါတယ်။

* `cancel-in-progress: true` — Group တူတဲ့ run အသစ်ရောက်လာရင် အရင် run ကို cancel လုပ်နိုင်ပါတယ်။

ရည်ရွယ်ချက်က မလိုအပ်တဲ့ overlapping CI runs တွေကို လျှော့ချဖို့ပါ။

C. Job configuration

```yaml
jobs:
  quality:
    name: Type Check
    runs-on: ubuntu-latest
    timeout-minutes: 15
```

| Setting       | အဓိပ္ပာယ်                               |
| ------------- | --------------------------------------- |
| quality       | Job ID                                  |
| Type Check    | GitHub Actions UI မှာ ပြသမယ့် Job name  |
| ubuntu-latest | Job အလုပ်လုပ်မယ့် runner                |
| 15            | Job အတွက် timeout သတ်မှတ်ချက် (minutes) |

ဒီ workflow မှာ `quality` ဆိုတဲ့ Job တစ်ခုတည်းရှိပါတယ်။

D. Steps — အမှန်တကယ်လုပ်ဆောင်မယ့် အဆင့်များ

* Checkout repository

    `actions/checkout@v7`

    GitHub repository ရဲ့ source code ကို runner ထဲသို့ checkout လုပ်တယ်။

* Setup pnpm and Node.js

    `pnpm/setup@v1`

    ```yaml
    version: 12.16.1
    runtime: node@26.13.0
    cache: true
    install: false
    ```

    သတ်မှတ်ထားတဲ့ pnpm နဲ့ Node.js runtime ကို setup လုပ်တယ်။ `install: false` ကြောင့် ဒီ step မှာ dependencies မတပ်ဆင်သေးပါဘူး။

* Install dependencies

    `pnpm install --frozen-lockfile`

    Lockfile နဲ့ကိုက်ညီတဲ့ dependencies တွေကို install လုပ်တယ်။

* Generate Next.js types

    `pnpm exec next typegen`

    Next.js TypeScript types တွေကို generate လုပ်တယ်။

* Type Check

    `pnpm typecheck`

    Project ရဲ့ TypeScript type checking ကို လုပ်တယ်။

EXPECTED EXECUTION ORDER

### All steps pass → Job succeeds

အဆင့်တစ်ခုခု fail ဖြစ်ရင် ပုံမှန်အားဖြင့် နောက်အဆင့်တွေကို ဆက်မလုပ်တော့ပါဘူး။

ဒီမှာ Job တစ်ခုထဲက Steps တွေကို အစဉ်လိုက်လုပ်တာဖြစ်ပါတယ်။ သီးခြား Jobs အများအပြားကို parallel လုပ်ထားတာ မဟုတ်ပါဘူး။

### 4\. Action — ကိုယ်တိုင်နားလည်မှု ပြန်စစ်ကြည့်ပါ

အခု သင့်အလှည့်ပါ။

အောက်ပါမေးခွန်း ၃ ခုကို ကိုယ့်စကားနဲ့ ပြန်ဖြေကြည့်ပါ။

မေးခွန်း ၁။ Developer တစ်ယောက်က Feature Branch ပေါ်မှာ code ပြောင်းပြီး `git push` လုပ်လိုက်တယ်။ ဒီ workflow က ချက်ချင်း run မလား။ ဘာကြောင့်လဲ။

မေးခွန်း ၂။ လက်ရှိ CI Job က ဘာတွေကို အစဉ်လိုက်လုပ်ဆောင်သလဲ။ အဆင့်တိုင်းရဲ့ ရည်ရွယ်ချက်ကို အတိုချုပ်ရှင်းပြပါ။

မေးခွန်း ၃။ လက်ရှိ CI အားလုံး Pass ဖြစ်တယ်ဆိုရင် Playwright E2E test လည်း Pass ဖြစ်တယ်လို့ ပြောနိုင်သလား။ ဘာကြောင့်လဲ။

### 5\. Verification — ဘယ်လိုအောင်မြင်မှုသတ်မှတ်မလဲ။

သင့်အဖြေမှာ—

* `push` နဲ့ `pull_request` trigger များကို မရောထွေးရပါဘူး။

* Job နဲ့ Step တွေရဲ့ ကွာခြားချက်ကို နားလည်ရပါမယ်။

* `typecheck` Pass ဖြစ်ခြင်းဟာ Browser E2E Pass ဖြစ်ခြင်းနဲ့ မတူကြောင်း သိရပါမယ်။

* YAML ထဲမှာ မရှိတဲ့အရာကို ရှိတယ်လို့ မခန့်မှန်းရပါဘူး။

ဒီအဆင့်မှာ test အသစ် run ဖို့၊ workflow ပြင်ဖို့ မလိုသေးပါဘူး။

### 6\. Review — လက်ရှိတွေ့ရှိချက်

ဒီနေ့ စစ်ဆေးခဲ့တဲ့ workflow အရ လက်ရှိ CI က dependency installation၊ Next.js type generation နဲ့ TypeScript type checking ကို လုပ်ဆောင်ပါတယ်။

`next build`, linting, Playwright E2E နဲ့ browser-based verification ကို ဒီ workflow ထဲမှာ မတွေ့ရပါဘူး။

ဒါဟာ အလိုအလျောက် ပြဿနာဖြစ်နေတယ်လို့ မဆိုလိုပါဘူး။ လက်ရှိ workflow ရဲ့ coverage နဲ့ ရည်ရွယ်ချက်ကို သိရှိထားဖို့ပါ။

### 7\. Next step

သင့်အဖြေကို ပြန်ပေးပါ။ ကျွန်တော်က အမှန်တကယ် workflow နဲ့ တိုက်စစ်ပြီး နားလည်မှုရှိ၊ မရှိ Review လုပ်ပေးပါမယ်။ ပြီးမှ `5.2-L1` ကို Complete သတ်မှတ်နိုင်မနိုင် ဆုံးဖြတ်ပြီး `5.2-L2` ကို ဆက်သွားပါမယ်။
