### Stage 5.1 — Lesson 3

### GitHub Actions Fundamentals

Lesson 1 completedLesson 2 completedLesson 3 in progress

ဒီနေ့မှာ GitHub Actions ကို အခြေခံကနေ နားလည်အောင် လေ့လာပါမယ်။

အဓိကရည်ရွယ်ချက်က YAML syntax တွေကို အလွတ်ကျက်ဖို့မဟုတ်ပါဘူး။ GitHub Actions က ဘယ်အချိန်မှာ၊ ဘယ်နေရာမှာ၊ ဘယ်လိုအလုပ်လုပ်တယ်ဆိုတဲ့ Mental Model ကို နားလည်ဖို့ပါ။

### 1\. Goal — ဒီနေ့ ဘာတွေနားလည်ရမလဲ။

GitHub Actions မှာ အဓိက Concept ၅ ခုရှိပါတယ်။

* Workflow

* Event / Trigger

* Job

* Runner

* Step

ဒါတွေအပြင် Action, Artifact, Cache နဲ့ Secrets တို့ရဲ့ အခန်းကဏ္ဍကိုလည်း မိတ်ဆက်သွားပါမယ်။

### 2\. Why — GitHub Actions ဆိုတာ ဘာလဲ။

GitHub Actions ဟာ Repository ထဲမှာ ဖြစ်ပေါ်တဲ့ Event တွေကို တုံ့ပြန်ပြီး သတ်မှတ်ထားတဲ့ Automation တွေကို အလိုအလျောက် လုပ်ဆောင်ပေးတဲ့ Platform ဖြစ်ပါတယ်။

ဥပမာ—

မင်းက `feature/customers-search` ကနေ Pull Request တစ်ခုဖွင့်လိုက်တယ်။

GitHub Actions က အဲဒီ Event ကို သိရှိပြီး သတ်မှတ်ထားတဲ့ Workflow ကို စတင်လုပ်ဆောင်နိုင်ပါတယ်။

အဲဒီအခါ မင်းကိုယ်တိုင် Terminal ဖွင့်ပြီး TypeScript Check လုပ်ပေးနေစရာမလိုတော့ပါဘူး။

GitHub Actions က သတ်မှတ်ထားတဲ့ Environment မှာ အလုပ်ကို အလိုအလျောက် လုပ်ဆောင်ပေးမှာပါ။

### 3\. Implementation — Core Concepts

### 3.1 Workflow

Workflow

GitHub Actions ရဲ့ Automation Definition ဖြစ်ပါတယ်။

ဘာလုပ်ရမလဲ၊ ဘယ်အချိန်မှာလုပ်ရမလဲ၊ ဘယ်လိုလုပ်ရမလဲ ဆိုတာ သတ်မှတ်ပေးတယ်။

ပုံမှန်အားဖြင့် Workflow ဖိုင်တွေကို ဒီနေရာမှာ သိမ်းဆည်းပါတယ်။

```text
.github/
└── workflows/
    └── ci.yml
```

ဒီ Project မှာ `ci.yml` ဆိုတဲ့ Workflow ဖိုင်ကို အသုံးပြုထားခဲ့တယ်ဆိုတာ Historical GitHub inspection မှာ တွေ့ရှိခဲ့ပါတယ်။

Workflow တစ်ခုမှာ Trigger, Jobs, Permissions နဲ့ အခြား Configuration တွေ ပါဝင်နိုင်ပါတယ်။

### 3.2 Event / Trigger

Workflow ကို ဘယ်အချိန်မှာ စတင်စေမလဲဆိုတာ သတ်မှတ်ပေးပါတယ်။

ဥပမာ—

| Event             | အဓိပ္ပာယ်                                                |
| ----------------- | -------------------------------------------------------- |
| push              | Branch တစ်ခုဆီ Code Push လုပ်တဲ့အခါ                      |
| pull_request      | သတ်မှတ်ထားတဲ့ Target Branch ကို PR ဖွင့်/ပြောင်းလဲတဲ့အခါ |
| workflow_dispatch | လူကိုယ်တိုင် Workflow ကို စတင်တဲ့အခါ                     |
| schedule          | သတ်မှတ်ထားတဲ့ အချိန်ဇယားအတိုင်း                          |

ဥပမာ ကိုယ့် Project မှာ `master` ကို Target ထားတဲ့ Pull Request ဖွင့်လိုက်ရင် CI Workflow စတင်နိုင်ပါတယ်။

သတိပြုရန်။ `pull_request` မှာ Branch Filter က ဘာကိုဆိုလိုသလဲဆိုတာ နားလည်ဖို့ လိုပါတယ်။

`branches: [master]` ဆိုတာ PR ရဲ့ Target Branch ကို ဆိုလိုတာဖြစ်ပြီး Source Feature Branch ကိုသာ ဆိုလိုတာ မဟုတ်ပါဘူး။

### 3.3 Job

Job ဆိုတာ Runner တစ်ခုမှာ လုပ်ဆောင်မယ့် အလုပ်အစုအဝေးတစ်ခု ဖြစ်ပါတယ်။

ဥပမာ CI Workflow တစ်ခုမှာ—

* `quality-check` Job

* `e2e-test` Job

ဆိုပြီး အလုပ်တွေကို ခွဲထားနိုင်ပါတယ်။

Job တွေဟာ တစ်ခုနဲ့တစ်ခု လွတ်လပ်စွာ အပြိုင်လုပ်ဆောင်နိုင်သလို `needs` လို Dependency သတ်မှတ်ပြီး အစဉ်လိုက်လည်း လုပ်ဆောင်နိုင်ပါတယ်။

Parallel Jobs

Job A

Typecheck

Job B

Unit Tests

Sequential Jobs

Job A — Build

needs

Job B — E2E Tests

ဥပမာအတွက်သာ ဖြစ်ပြီး လက်ရှိ Project ရဲ့ Job Graph ကို မဆိုလိုပါ။

### 3.4 Runner

Runner ဆိုတာ Job တွေကို တကယ်အလုပ်လုပ်စေတဲ့ Machine Environment ဖြစ်ပါတယ်။

ဥပမာ `ubuntu-latest` လို့ သတ်မှတ်ထားရင် GitHub ရဲ့ Ubuntu-hosted Runner Environment ကို အသုံးပြုပါတယ်။

Runner ထဲမှာ—

* Operating System

* Node.js Runtime

* Package Manager

* Dependencies

* Command Execution Environment

စတာတွေ ရှိနိုင်ပါတယ်။

Local Machine နဲ့ CI Runner က မတူညီနိုင်ပါဘူး။

ဥပမာ Local Windows မှာ အောင်မြင်တဲ့ Test တစ်ခုဟာ CI ရဲ့ Ubuntu Environment မှာ Fail ဖြစ်နိုင်ပါတယ်။

အကြောင်းရင်းက OS, Environment Variables, Browser Dependencies, Filesystem နဲ့ Timing ကွာခြားမှုတွေကြောင့် ဖြစ်နိုင်ပါတယ်။

![GitHub Actions Tutorial - DEV Community](https://images.openai.com/static-rsc-4/Rs10Vh0KB54geG5bP8fGwBGZVHj_BI69nt4GkyjqdRLp7tFwXPAVTXIPV6w3MzABR5igYOc7My_n_ZzLqDygboPloN9ZcvrEf7EYZLLzuM0FPhgC1nQPV65nUrvE6ypQXn90AqjMPTf4dD9CdJbDeKKcOv-AOg2PfJwxqdNVbVHc_AqKypMSnOCtLXa-W1HB?purpose=fullsize)

### 3.5 Step

Job တစ်ခုအတွင်း လုပ်ဆောင်မယ့် အဆင့်တစ်ခုချင်းစီကို Step လို့ခေါ်ပါတယ်။

ဥပမာ—

```yaml
steps:
  - name: Checkout
    uses: actions/checkout@v4

  - name: Install dependencies
    run: pnpm install --frozen-lockfile

  - name: Type check
    run: pnpm typecheck
```

ဒီ YAML က သင်ခန်းစာအတွက် ရိုးရှင်းတဲ့ ဥပမာသာဖြစ်ပြီး လက်ရှိ Project ဖိုင်နဲ့ အတိအကျတူညီတယ်လို့ မဆိုလိုပါဘူး။

ဒီမှာ အရေးကြီးတဲ့ ကွာခြားချက် နှစ်ခုရှိပါတယ်။

| Property | အလုပ်                                                   |
| -------- | ------------------------------------------------------- |
| uses     | ရှိပြီးသား Action / Reusable Automation ကို အသုံးပြုတယ် |
| run      | Runner ထဲမှာ Shell Command ကို လုပ်ဆောင်တယ်             |

ဥပမာ `actions/checkout` က Repository Code ကို Runner ထဲ ယူလာပေးတဲ့ Action ဖြစ်ပါတယ်။

`pnpm typecheck` ကတော့ Runner မှာ အမှန်တကယ် run လုပ်မယ့် Command ဖြစ်ပါတယ်။

### 3.6 အားလုံးကို ချိတ်ဆက်ကြည့်ရအောင်

### GitHub Actions Execution Flow

Event

ဥပမာ: Pull Request

Workflow

Automation Definition (`ci.yml`)

Job

အလုပ်အစုအဝေး

Runner

Execution Environment

Steps

1

Checkout

Action

2

Install dependencies

Command

3

Type generation

Command

4

Type checking

Command

Success

Failure

ဒီနေရာမှာ အရေးကြီးတာတစ်ခုက Workflow ဟာ Job တစ်ခုထက်ပိုပြီး ပါဝင်နိုင်တယ်။ Job တစ်ခုမှာလည်း Step အများအပြား ပါဝင်နိုင်တယ်ဆိုတာပါ။

### 3.7 နောက်ထပ်သိထားသင့်တဲ့ Concepts

အခြေခံငါးခုကို နားလည်ပြီဆိုရင် နောက်ထပ် အောက်ပါစကားလုံးတွေကို မှတ်သားထားပါ။

| Concept     | အလုပ်                                                                            |
| ----------- | -------------------------------------------------------------------------------- |
| Action      | ပြန်လည်အသုံးပြုနိုင်တဲ့ Automation Logic                                         |
| Artifact    | Workflow က ထုတ်ပေးတဲ့ Report, Screenshot စတဲ့ File တွေကို သိမ်းဆည်း/မျှဝေခြင်း   |
| Cache       | Dependency သို့မဟုတ် အခြား Data တွေကို ပြန်အသုံးပြုပြီး အချိန်လျှော့ချခြင်း      |
| Secret      | Token, Credential စတဲ့ Sensitive Values တွေကို လုံခြုံစွာ ထည့်သွင်းအသုံးပြုခြင်း |
| Permissions | Workflow က ဘယ် Resource တွေကို ဘယ်အတိုင်းအတာအထိ အသုံးပြုခွင့်ရှိသလဲ သတ်မှတ်ခြင်း |
| Concurrency | Workflow Run တွေ ထပ်နေတဲ့အခါ ဘယ်လိုစီမံမလဲ သတ်မှတ်ခြင်း                          |

Cache ဟာ Dependency installation ကို အစားထိုးပေးတာ မဟုတ်ပါဘူး။ Performance အတွက်သာ အသုံးပြုတဲ့ Optimization ဖြစ်ပါတယ်။

Permissions နဲ့ Secrets က Security နဲ့ တိုက်ရိုက်သက်ဆိုင်တာကြောင့် လိုအပ်တာထက် ပိုမိုခွင့်ပြုခြင်း မလုပ်သင့်ပါဘူး။

Branch Protection နဲ့လည်း မရောထွေးပါနဲ့။ Workflow `permissions` က Workflow ရဲ့ Resource Access ကို ထိန်းချုပ်တာဖြစ်ပြီး Branch Protection က Repository ထဲက Merge Policy ကို ထိန်းချုပ်တာပါ။ မင်းရဲ့ Branch Protection လုပ်ဆောင်မယ့်အစီအစဉ်ကို နောင် Implementation အချိန်မှာ သီးခြားထောက်ပြပါမယ်။

### 4\. ကိုယ့် Project နဲ့ ချိတ်ဆက်ကြည့်မယ်

2026-11-15 ရက်နေ့ GitHub inspection မှတ်တမ်းအရ ကိုယ့် Project ရဲ့ Workflow မှာ အောက်ပါလုပ်ဆောင်မှုတွေ ပါဝင်ခဲ့ပါတယ်။

| Step | လုပ်ဆောင်ချက်                            |
| ---- | ---------------------------------------- |
| 1    | Checkout Repository                      |
| 2    | pnpm/setup@v1 ဖြင့် Node.js / pnpm Setup |
| 3    | pnpm install --frozen-lockfile           |
| 4    | pnpm exec next typegen                   |
| 5    | pnpm typecheck                           |

အဲဒီအချိန်က မှတ်တမ်းအရ—

* Trigger: `push` နဲ့ `pull_request` to `master`

* Workflow permissions: `contents: read`

* Concurrency cancellation: သတ်မှတ်ထားခဲ့တယ်။

* Playwright E2E: မပါသေးဘူး။

* `next build`: မပါသေးဘူး။

ဒီအချက်တွေက 2026-11-15 ရက်နေ့က historical inspection ဖြစ်ပြီး လက်ရှိ remote configuration ကို ဒီသင်ခန်းစာမှာ ပြန်စစ်ထားတာ မဟုတ်ပါဘူး။

ဒီနေရာမှာ ကျွန်တော်တို့ နောက်ပိုင်းမှာ စဉ်းစားရမယ့် မေးခွန်းတစ်ခုလည်း ရှိနေပါတယ်။

Playwright E2E ကို CI ထဲမှာ ထည့်သင့်သလား။

ဒါဟာ ယခုအချိန်မှာ ဆုံးဖြတ်ထားတဲ့ Implementation မဟုတ်သေးပါဘူး။ Test Environment, Database Isolation, CI Runtime Cost နဲ့ ရရှိမယ့် Confidence တို့ကို Stage 5.2 မှာ သေချာလေ့လာပြီးမှ ဆုံးဖြတ်ပါမယ်။

### 5\. Action — နားလည်မှု စစ်ဆေးကြည့်ရအောင်

Scenario တစ်ခု စဉ်းစားကြည့်ပါ။

မင်းရဲ့ Feature Branch က Pull Request တစ်ခု ဖွင့်လိုက်တဲ့အခါ GitHub Actions က CI Workflow ကို စတင်တယ်။

အဲဒီ Workflow ထဲမှာ `pnpm typecheck` ကို Run လုပ်ပေးတယ်။

ဒါပေမဲ့ `pnpm typecheck` Step မှာ Error တစ်ခု ဖြစ်သွားတယ်။

မေးခွန်း — ဒီအခြေအနေမှာ Workflow, Job, Runner, Step တို့ထဲက ဘယ်အရာက ဘယ်အခန်းကဏ္ဍနဲ့ ပါဝင်နေလဲ။

ကိုယ့်အဖြေကို ရွေးပါ။

Workflow က Command ကို Run လုပ်ပြီး Runner က အဖြေကို သိမ်းဆည်းတယ်။

Workflow က Automation ကို သတ်မှတ်တယ်၊ Job က အလုပ်အစုအဝေးကို သတ်မှတ်တယ်၊ Runner က အလုပ်လုပ်တယ်၊ Step က `pnpm typecheck` ကို Run လုပ်တယ်။

Runner က Workflow ကို ဖန်တီးပြီး Step က GitHub ကို Deploy လုပ်တယ်။

ဘာကြောင့် အဲဒီအဖြေကို ရွေးတာလဲ။

Submit Answer

### 6\. Verification & Review

မင်းရဲ့အဖြေကို စစ်ဆေးပြီး Workflow တစ်ခုရဲ့ Execution Flow ကို ကိုယ်တိုင်ရှင်းပြနိုင်မနိုင် သုံးသပ်ပေးပါမယ်။

### 7\. Next Step

ဒီ Lesson ပြီးသွားရင် Stage 5.1 ရဲ့ Fundamentals ကို ပြန်လည်သုံးသပ်ပြီး Stage 5.2 — GitHub Actions CI ကို စတင်လေ့လာပါမယ်။

အဲဒီအချိန်မှာ `ci.yml` ကို အမှန်တကယ်ဖတ်ရှု၊ Workflow Trigger, Job Graph, Runner, Steps, Permissions, Concurrency နဲ့ လိုအပ်မယ့် Checks တွေကို Project နဲ့ ကိုက်ညီအောင် ခွဲခြမ်းစိတ်ဖြာပါမယ်။

မှတ်ချက်: ယခု Lesson 3 ဟာ GitHub Actions ရဲ့ Foundation ကို မိတ်ဆက်ပေးတာဖြစ်ပြီး `ci.yml` ပြင်ဆင်ခြင်း၊ Branch Protection သတ်မှတ်ခြင်း၊ E2E CI ထည့်သွင်းခြင်းတို့အတွက် Implementation Approval မဟုတ်ပါဘူး။

---

အဖြေ B မှန်ကန်ပါတယ်။

ဒါပေမဲ့ မင်းရဲ့ရှင်းပြချက်ကို နည်းနည်းပိုနက်ရှိုင်းအောင် ဖြည့်စွက်ပေးချင်ပါတယ်။

### 1\. Answer Review

မင်းရွေးထားတဲ့ B ရဲ့ အဓိပ္ပာယ်က—

| Component | တာဝန်                                                      |
| --------- | ---------------------------------------------------------- |
| Workflow  | Automation တစ်ခုလုံးကို သတ်မှတ်တယ်                         |
| Job       | လုပ်ဆောင်ရမယ့် အလုပ်အစုအဝေးကို သတ်မှတ်တယ်                  |
| Runner    | Job ကို အမှန်တကယ် Execute လုပ်ပေးတယ်                       |
| Step      | Job အတွင်း လုပ်ဆောင်ရမယ့် Action သို့မဟုတ် Command ဖြစ်တယ် |

ဥပမာ—

```text
Workflow: CI Pipeline
  └── Job: Quality Check
        └── Runner: Ubuntu
              ├── Step 1: Checkout
              ├── Step 2: Install Dependencies
              └── Step 3: pnpm typecheck
```

ဒီမှာ `pnpm typecheck` Fail ဖြစ်သွားရင် အဲဒီ Step က Failed ဖြစ်ပြီး ပုံမှန်အားဖြင့် နောက်ဆက်တွဲ Step တွေကို Skip လုပ်ပါတယ်။ သို့သော် `if: always()` လို Condition တွေရှိရင် ဆက်လက်လုပ်ဆောင်နိုင်ပါတယ်။

### 2\. ပိုမိုနက်ရှိုင်းတဲ့ Reasoning

မင်းရဲ့ရှင်းပြချက်မှာ—

> ဒီဖြေက Workflow တစ်ခုရဲ့ ပုံမှန် Execution Flow ဖြစ်လို့။

ဒီအချက်ကို သဘောတူပါတယ်။

ဒါပေမဲ့ နောက်တစ်ဆင့်မှာ ရောက်ချင်တဲ့ Understanding က—

ဘယ်သူက ဘာကို တာဝန်ယူထားသလဲဆိုတာ ခွဲခြားသိနိုင်ခြင်း ဖြစ်ပါတယ်။

ဥပမာ Runner နဲ့ Step ကို မရောထွေးဖို့ပါ။

* Runner က အလုပ်လုပ်ပေးတဲ့ Environment ဖြစ်တယ်။

* Step က အဲဒီ Environment ထဲမှာ လုပ်ဆောင်တဲ့ Task ဖြစ်တယ်။

ဒီလို Responsibility Separation ကို နားလည်ထားရင် နောက်ပိုင်း CI Failure Debugging လုပ်တဲ့အခါ ပိုလွယ်လာပါလိမ့်မယ်။

### 3\. Lesson 3 Review Result

GitHub Actions Fundamentals

Completed

* Workflow

* Event / Trigger

* Job

* Runner

* Step

* Action, Artifact, Cache, Secrets

### 4\. Next Step — Stage 5.1 Review

Stage 5.1 ရဲ့ ပထမသုံးသင်ခန်းစာ ပြီးဆုံးပါပြီ။

* Lesson 1 — CI/CD Fundamentals

* Lesson 2 — Git & GitHub Delivery Workflow

* Lesson 3 — GitHub Actions Fundamentals

နောက်တစ်ဆင့်မှာ Stage 5.1 ရဲ့ Learning Outcomes တွေကို စုစည်းပြီး Stage 5.2 ကို မစတင်ခင် ဘာတွေသိထားပြီး ဘာတွေကို ဆက်လေ့လာဖို့လိုသေးလဲဆိုတာ စစ်ဆေးပါမယ်။

Implementation မစသေးပါဘူး။ Branch Protection အပါအဝင် Infrastructure Changes တွေကို သီးခြားဆွေးနွေးပြီး Approval ရယူပါမယ်။
