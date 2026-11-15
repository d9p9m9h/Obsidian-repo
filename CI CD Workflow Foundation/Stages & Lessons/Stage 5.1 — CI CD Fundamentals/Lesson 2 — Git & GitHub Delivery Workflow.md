### Stage 5.1 — Lesson 2

### Git & GitHub: From Feature Branch to Pull Request

Lesson 1 completedLesson 2 in progress

ဒီနေ့မှာ ကိုယ့် Project ရဲ့ Git workflow ကို နားလည်အောင် လေ့လာပါမယ်။

အဓိကနားလည်ရမှာက Git က Code Changes တွေကို ဘယ်လိုထိန်းသိမ်းသလဲ၊ GitHub က အဲဒီ Changes တွေကို ဘယ်လိုပူးပေါင်းစီမံသလဲ၊ Pull Request က Production ကို ဘယ်လိုကာကွယ်ပေးနိုင်သလဲ ဆိုတာပါ။

### 1\. Goal — သင်ခန်းစာရဲ့ ရည်မှန်းချက်

ဒီသင်ခန်းစာပြီးရင် အောက်ပါအချက်တွေကို ကိုယ်တိုင်ရှင်းပြနိုင်ရပါမယ်။

* Git နဲ့ GitHub တို့ရဲ့ ကွာခြားချက်။

* Branch, Commit, Push, Pull Request, Merge တို့ရဲ့ အခန်းကဏ္ဍ။

* `master` ကို တိုက်ရိုက်မပြင်ဘဲ Feature Branch အသုံးပြုရတဲ့အကြောင်း။

* Pull Request က CI/CD နဲ့ ဘယ်လိုချိတ်ဆက်သလဲ။

### 2\. Why — Git Workflow ကို ဘာကြောင့် စနစ်တကျထားဖို့ လိုအပ်တာလဲ။

ကိုယ့် Next.js Dashboard မှာ Customers page ကို Feature အသစ်တစ်ခု ထည့်မယ်လို့ စဉ်းစားကြည့်ပါ။

တိုက်ရိုက် `master` မှာ ပြင်ဆင်ပြီး Push လုပ်လိုက်ရင် အဲဒီ Changes တွေဟာ Production Deployment ကို စတင်စေနိုင်ပါတယ်။

ပြင်ဆင်ထားတဲ့ Code မှာ Error ပါနေရင် Production မှာ ပြဿနာဖြစ်နိုင်ပါတယ်။

ဒါကြောင့် အရင်ဆုံး သီးခြား Branch တစ်ခုမှာ အလုပ်လုပ်ပြီး CI နဲ့ စစ်ဆေး၊ ပြန်လည်သုံးသပ်ပြီးမှ `master` ထဲ ပေါင်းထည့်တဲ့ workflow ကို အသုံးပြုတာပါ။

### 3\. Implementation — Git နဲ့ GitHub ရဲ့ အလုပ်လုပ်ပုံ

### 3.1 Git vs GitHub

Git

Version Control System

* Track changes

* Create branches

* Commit changes

* Merge changes

GitHub

Remote Repository & Collaboration Platform

* Host repository

* Pull Requests

* Code review

* Actions workflows

နားလည်လွယ်အောင်ပြောရရင်—

* Git က ကိုယ့် Computer ပေါ်မှာ Code History ကို စီမံပေးတယ်။

* GitHub က အဲဒီ Code History တွေကို Remote Repository မှာ သိမ်းဆည်းပြီး Collaboration လုပ်နိုင်အောင် ပံ့ပိုးပေးတယ်။

GitHub ဟာ Git ကို အစားထိုးတဲ့အရာ မဟုတ်ပါဘူး။ Git ကို အသုံးပြုပြီး တည်ဆောက်ထားတဲ့ Platform ဖြစ်ပါတယ်။

### 3.2 အရေးကြီးတဲ့ Git Terminology

| Term              | အဓိပ္ပာယ်                                                                           |
| ----------------- | ----------------------------------------------------------------------------------- |
| Working Tree      | လက်ရှိပြင်ဆင်နေတဲ့ Project files                                                    |
| Branch            | သီးခြား Code Development လမ်းကြောင်း                                                |
| Commit            | Git History ထဲ မှတ်တမ်းတင်ထားတဲ့ Change Snapshot                                    |
| Push              | Local commit တွေကို Remote repository ဆီ ပို့ခြင်း                                  |
| Pull Request (PR) | Branch တစ်ခုရဲ့ Changes တွေကို အခြား Branch ထဲ ပေါင်းထည့်ဖို့ Review တောင်းဆိုခြင်း |
| Merge             | Branch နှစ်ခုရဲ့ Changes တွေကို ပေါင်းစည်းခြင်း                                     |

ဥပမာ

Customers page မှာ Search feature ထည့်ဖို့ဆိုပါစို့။

`feature/customers-search` ဆိုတဲ့ Branch တစ်ခု ဖန်တီးပြီး အဲဒီ Branch မှာသာ အလုပ်လုပ်နိုင်ပါတယ်။

Commit တစ်ခုချင်းစီက ကိုယ်လုပ်ဆောင်ခဲ့တဲ့ Changes တွေကို Git History မှာ မှတ်တမ်းတင်ပေးပါတယ်။

Push လုပ်တဲ့အခါ GitHub ဆီ ရောက်သွားပြီး Pull Request ဖွင့်နိုင်လာပါတယ်။

ဒီ Branch Name ဟာ သင်ခန်းစာအတွက် ဥပမာသာ ဖြစ်ပါတယ်။ အခု တကယ်ဖန်တီးတာ မဟုတ်ပါဘူး။

### 3.3 Pull Request Workflow

### Selected Project Workflow

`master`

Production Branch

Existing production baseline

Create a short-lived branch

Feature Branch `feature/customers-search`

* Develop the feature

* Create commits

* Push to GitHub

Open Pull Request targeting `master`

GitHub Actions

Automated CI checks

Vercel

Preview deployment, when configured

Review & Verification

Inspect code, CI results and relevant Preview evidence

Merge into `master`

Production integration

Production Deployment

Vercel deploys the revision associated with `master`

Conceptual flow based on the selected workflow. CI and Preview are separate integrations, not necessarily a single sequential pipeline.

### 3.4 ဘာကြောင့် Short-lived Feature Branch + PR ကို ရွေးချယ်ထားတာလဲ။

ဒီနေရာမှာ Project-specific ဆုံးဖြတ်ချက်တွေ အရေးကြီးပါတယ်။

အချက် (1) — Production ကို တိုက်ရိုက်မထိစေဖို့

`master` က Production Branch ဖြစ်ပါတယ်။ Feature Branch မှာ ပြင်ဆင်ခြင်းအားဖြင့် Production အတွက် မရည်ရွယ်သေးတဲ့ Changes တွေကို သီးခြားထားနိုင်ပါတယ်။

အချက် (2) — CI ကို PR အချိန်မှာ အသုံးချနိုင်ဖို့

PR ဖွင့်တဲ့အခါ GitHub Actions က သတ်မှတ်ထားတဲ့ workflow ကို စတင်နိုင်ပါတယ်။ Merge မလုပ်ခင် CI ရဲ့ Evidence ကို ကြည့်နိုင်ပါတယ်။

အချက် (3) — Vercel Preview ကို သင်ယူနိုင်ဖို့

Feature Branch အတွက် Preview Deployment ရရှိနိုင်တဲ့ workflow က Production မတင်ခင် Browser နဲ့ စမ်းသပ်ဖို့ အခွင့်အရေးပေးပါတယ်။

အချက် (4) — မလိုအပ်တဲ့ Complexity ကို ရှောင်ဖို့

Long-lived `development` branch တစ်ခု ထပ်မထားပါဘူး။ လိုအပ်တဲ့ Feature အတွက်သာ Branch အသစ်တစ်ခုဖန်တီးပြီး အလုပ်ပြီးရင် ဖယ်ရှားပါတယ်။

### 3.5 ဒီ Project မှာ သတိထားရမယ့် အရေးကြီးတဲ့အချက်

2026-11-15 ရက်နေ့က Read-only inspection အရ—

* `master` ဟာ Production Branch ဖြစ်တယ်။

* GitHub Actions က `master` ပေါ် Push နဲ့ `master` ကို target ထားတဲ့ Pull Request တွေမှာ run တယ်။

* Branch protection နဲ့ Required Status Checks enforcement မရှိခဲ့ဘူး။

ဒါကြောင့် PR ဖွင့်ထားရုံနဲ့ CI အောင်မြင်မှ Merge လုပ်လို့ရမယ်လို့ အလိုအလျောက် အာမမခံနိုင်ပါဘူး။

Pull Request နဲ့ Branch Protection က မတူပါဘူး။

PR က Review နဲ့ Integration workflow ဖြစ်ပါတယ်။ Branch Protection က Merge လုပ်ခွင့်အတွက် စည်းမျဉ်းတွေ သတ်မှတ်နိုင်တဲ့ GitHub feature ဖြစ်ပါတယ်။

Branch Protection ပြင်ဆင်ခြင်းဟာ သီးခြား Infrastructure Change ဖြစ်ပြီး အခုအချိန်မှာ အတည်ပြုထားခြင်း မရှိပါဘူး။

### 4\. Action — ကိုယ်တိုင်စဉ်းစားကြည့်ပါ

ဒီတစ်ခေါက် မေးခွန်းတစ်ခုကိုပဲ ဖြေကြည့်ပါ။

Scenario

Customers Search Feature ကို ပြင်ဆင်ပြီး `feature/customers-search` ကနေ GitHub ကို Push လုပ်လိုက်တယ်။

GitHub Actions CI လည်း အောင်မြင်တယ်။

ဒါပေမဲ့ အဲဒီ Branch ကို `master` ထဲ မပေါင်းရသေးဘူး။

မေးခွန်း — ဒီအခြေအနေမှာ Customers Search Feature က Production မှာ အသုံးပြုသူတွေအတွက် ရရှိနေပြီလား။ ဘာကြောင့်လဲ။

ကိုယ့်အဖြေကို ရွေးပါ။

ရရှိနေပြီ။ CI အောင်မြင်သွားပြီမို့ပါ။

မရရှိသေးဘူး။ Feature Branch မှာပဲ ရှိနေသေးလို့ပါ။

မသေချာသေးဘူး။

ဘာကြောင့်လဲ။

Submit my answer

### 5–7. Verification → Review → Next Step

မင်းအဖြေကို ပြန်လည်သုံးသပ်ပြီး Git, GitHub, Branch, PR တို့ရဲ့ ဆက်စပ်မှုကို မှန်ကန်စွာ နားလည်သွားပြီဆိုရင် နောက် Lesson မှာ GitHub Actions ရဲ့ Workflow, Trigger, Job, Runner နဲ့ Step တွေဆီ ဆက်သွားပါမယ်။

အဲဒီအချိန်မှာ ကိုယ့် Project ရဲ့ `ci.yml` ကို ဘယ်လိုစဉ်းစားပြီး ဖတ်ရှုရမလဲဆိုတာပါ ဆက်စပ်သင်ယူပါမယ်။

လက်ရှိမှာတော့ Learning သာဖြစ်ပြီး Branch ဖန်တီးခြင်း၊ Commit, Push, PR ဖွင့်ခြင်းတို့ မလုပ်သေးပါဘူး။
