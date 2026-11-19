4m 35s ကြာ စဉ်းစားခဲ့သည်

### Playwright reference မှာ တွေ့ရတဲ့ Architecture

Playwright workspace ရဲ့ `Stage 5 Control Center` မှာ အဓိကအစိတ်အပိုင်း ၃ ခုကို သီးခြားထားပါတယ်။

* Human-in-the-Loop — AI က plan, prepare, inspect, review လုပ်တယ်။ Learner က ကိုယ်ပိုင် code, terminal commands နဲ့ Git workflow ကို ကိုင်တွယ်တယ်။ Material change မလုပ်ခင် exact approval လိုတယ်။

* Task Command Registry — `@PREPARE STEP`, `@REVIEW EVIDENCE`, `@DEBUG`, `@PROPOSE CHANGE` လို အလုပ်တစ်ခုချင်းစီအတွက် atomic commands ရှိတယ်။

* Composite Commands — `@START`, `@MIDDLE`, `@END STEP`, `@END CHAT` နဲ့ task တစ်ခုလုံးကို အဆင့်လိုက် ထိန်းချုပ်တယ်။

ဒီပုံစံကို Modern Frontend မှာလည်း အသုံးချနိုင်ပေမဲ့ Playwright ရဲ့ CI/CD approval flow ကို တိုက်ရိုက်ကူးမယ့်အစား သင်ယူမှု၊ assessment၊ code review/debugging၊ Notion checkpoint တွေအတွက် သင့်တော်အောင် ပြောင်းသုံးပါမယ်။

Notion ပြင်ဆင်ပြီး · Read-back verified

### 1\. Modern Frontend မှာ ပြင်ဆင်ပြီးတဲ့နေရာများ

A. [Start Here](https://app.notion.com/p/41d9788319848161b74ff6e24e76057c?utm_source=chatgpt.com)

Playwright reference ကို အခြေခံပြီး အောက်ပါအပိုင်းတွေ ထည့်ထားပါတယ်။

* Responsibility Split — Learner နဲ့ Assistant ဘယ်အလုပ်ကို ပိုင်ဆိုင်သလဲ။

* Seven-step Human-in-the-Loop Gate

* Work-mode Boundaries — Learning, Review/Debug, Research, Notion maintenance

* Atomic Task Commands

* Composite Commands

* Standard Step Record

* First Response in Every New Chat

B. [Learning Control Center](https://app.notion.com/p/41d978831984817aa54af662d224bb73?utm_source=chatgpt.com)

`Active Chat Handoff — ACTIVE / AUTHORITATIVE` ဆိုတဲ့ subsection အသစ် ထည့်ထားပါတယ်။ လက်ရှိ checkpoint, evidence limitations, exact next action, operating boundaries နဲ့ new-chat entry ကို အဲဒီမှာ ထိန်းထားပါတယ်။

### 2\. အသုံးပြုမယ့် Command များ

| Command   | လုပ်ဆောင်ချက်                                       |
| --------- | --------------------------------------------------- |
| @START    | Full audit ပြီး exact next action စတင်              |
| @MIDDLE   | လက်ရှိ step ကို ဆက်လုပ်                             |
| @END STEP | Step assessment နဲ့ meaningful progress မှတ်တမ်းတင် |
| @END CHAT | Active Chat Handoff ကို update လုပ်                 |

Supporting commands

`@AUDIT WORKSPACE` · `@PREPARE STEP` · `@INSPECT SOURCE` · `@INSPECT REPOSITORY` · `@REVIEW EVIDENCE` · `@DEBUG` · `@ASSESS` · `@PROPOSE CHANGE` · `@APPROVE CHANGE` · `@UPDATE NOTION` · `@HANDOFF`

### 3\. Chat အသစ်မှာ အသုံးပြုပုံ

အလွယ်ဆုံးက—

Chat အသစ်ဖွင့်ပြီး

### `@START`

ဒါမှမဟုတ်

`နောက်သင်ခန်းစာ ဆက်သွားမယ်`

Assistant က—

* Start Here နဲ့ Learning Control Center ကို စစ်မယ်။

* Project Sources သုံးခုကို ဖတ်မယ်။

* Current official lesson/docs ကို ပြန်စစ်မယ်။

* Checkpoint နဲ့ exact next action ကို အတည်ပြုမယ်။

* အရင်သင်ပြီးသားအရာတွေကို မထပ်ဘဲ ဆက်မယ်။

### 4\. အရေးကြီးတဲ့ Boundary များ

* Modern Frontend က Playwright workspace နဲ့ သီးခြားပဲ ဖြစ်ပါတယ်။ Playwright ကို Notion navigation link အဖြစ်လည်း မချိတ်ထားပါဘူး။

* `COURSE_MAP.md`, `LEARNING_PROTOCOL.md`, `SOURCE_DATA_MAP_v3.0.md` တို့ကို ChatGPT Project Sources မှာပဲ ဆက်ထားပါတယ်။

* Learner က implementation နဲ့ local commands ကို ပိုင်ဆိုင်နေဆဲဖြစ်ပါတယ်။

* Learning ပြီးဆုံးခြင်းက code changes လုပ်ခွင့်ရခြင်း မဟုတ်ပါဘူး။

* Notion ရဲ့ Active Handoff ကိုပဲ update လုပ်ပြီး duplicate handoff pages မဖန်တီးပါဘူး။

လက်ရှိ next learning action က Chapter 7 Section 2 — `Sequential Request Waterfalls vs Parallel Data Fetching` ဖြစ်ပါတယ်။

နောက် Chat အသစ်မှာ `@START` တစ်ခုတည်းနဲ့ စတင်နိုင်ပါပြီ။
