# **Task command registry**

- `@AUDIT NOTION` — perform a scoped, read-only Notion audit and report findings; do not write.

- `@START STAGE <ID>` — resume the named stage from its latest authoritative checkpoint and prerequisites.

- `@PREPARE STEP <ID>` — prepare one bounded step, including commands, expected output, evidence, and acceptance criteria.

- `@INSPECT REMOTE <SCOPE>` — inspect only the named remote scope; default to read-only.

- `@REVIEW EVIDENCE <ID>` — assess supplied or observed evidence against the named step's acceptance criteria.

- `@DEBUG <ID>` — diagnose the named failure using available evidence; do not make unapproved changes.

- `@PROPOSE CHANGE <ID>` — produce an exact change proposal, impact, risk, verification, rollback, and approval boundary.

- `@APPROVE CHANGE <EXACT SCOPE>` — authorize only the exact scope stated; ambiguous or broader changes remain unauthorized.

- `@UPDATE NOTION` — update the agreed canonical Notion record only within the explicitly approved scope, then verify it.

- `@HANDOFF` — prepare a current-state handoff with completed work, evidence, open issues, boundaries, and the exact next step
---
>ဒီ Learning Flow အတွက် အဓိက မှတ်ထားရမယ့်အချက်က Task Command ၁၀ ခုကို အစဉ်လိုက် အကုန်သုံးစရာမလိုပါဘူး။ Learning Flow က သင်ကြားမှုအစီအစဉ်ဖြစ်ပြီး Task Commands တွေက အလုပ်စတင်ခြင်း၊ လုပ်ဆောင်ချက်ပြင်ဆင်ခြင်း၊ Evidence စစ်ဆေးခြင်းနဲ့ မှတ်တမ်းတင်ခြင်းတို့ကို ထိန်းချုပ်ပေးတာပါ။

### 1\. Learning Flow နဲ့ Task Commands ချိတ်ဆက်ပုံ

**==START==**

စတင်ချိန် — Context နဲ့ Task ကို သတ်မှတ်ခြင်း

* `@AUDIT NOTION` — Stage 5 ရဲ့ နောက်ဆုံးအခြေအနေ၊ Approval၊ Open Issues နဲ့ Handoff ကို read-only စစ်ဆေးမယ်။

* `@START STAGE <ID>` — သတ်မှတ်ထားတဲ့ Stage ကို နောက်ဆုံး checkpoint နဲ့ prerequisites အတိုင်း စတင်မယ်။

* `@PREPARE STEP <ID>` — လုပ်မယ့် Step တစ်ခုကို Goal, Why, Implementation, Action, Verification စသဖြင့် ပြင်ဆင်မယ်။

**==MIDDLE==**

လုပ်ဆောင်ချိန် — Action, Verification နဲ့ Review

* `@INSPECT REMOTE <SCOPE>` — GitHub, Vercel, Neon စတဲ့ remote state ကို လိုအပ်မှ read-only စစ်ဆေးမယ်။

* `@REVIEW EVIDENCE <ID>` — သင်ပေးပို့ထားတဲ့ output, screenshot, workflow result စတဲ့ Evidence ကို Acceptance Criteria နဲ့တိုက်စစ်မယ်။

* `@DEBUG <ID>` — Verification မအောင်မြင်တာ၊ Error ရှိတာတွေကို Evidence အပေါ်အခြေခံပြီး ရှာဖွေမယ်။

* `@PROPOSE CHANGE <ID>` → `@APPROVE CHANGE <EXACT SCOPE>` — အမှန်တကယ် Project ပြောင်းလဲမှု လိုအပ်လာမှ Proposal ပြုလုပ်ပြီး သင့်ရဲ့သီးခြား Approval ကို စောင့်မယ်။

**==END==**

ပြီးဆုံးချိန် — Record နဲ့ Handoff

* `@UPDATE NOTION` — ရလဒ်၊ Evidence၊ ဆုံးဖြတ်ချက်နဲ့ နောက်အဆင့်ကို သက်ဆိုင်ရာ Canonical Notion မှာ မှတ်တမ်းတင်မယ်။

* `@HANDOFF` — Chat အသစ်ပြောင်းရန် သို့မဟုတ် Session ရပ်ရန် လိုအပ်တဲ့အခါ လက်ရှိအခြေအနေ၊ Evidence၊ ကျန်ရှိတာတွေနဲ့ Next Step ကို စုစည်းပေးမယ်။

အထက်ပါ Task Command တွေဟာ Stage 5 Control Center ရဲ့ Human-in-the-Loop protocol ထဲက Command Registry နဲ့ ကိုက်ညီပါတယ်။ အသေးစိတ်ကို [Stage 5 Control Center](https://app.notion.com/p/41997883198481608e1cf5bd5393157b?utm_source=chatgpt.com) မှာလည်း တွေ့နိုင်ပါတယ်။

### 2\. Learning Flow ရဲ့ အဆင့် ၇ ဆင့်မှာ ဘယ် Command သုံးမလဲ?

| Learning Flow  | အသုံးပြုမယ့် Command                      | အဓိကလုပ်ဆောင်ချက်                                        |
| -------------- | ----------------------------------------- | -------------------------------------------------------- |
| Goal           | @PREPARE STEP                             | ရောက်ရှိရမယ့်ရလဒ် သတ်မှတ်ခြင်း                           |
| Why            | @PREPARE STEP                             | ဘာကြောင့် လိုအပ်သလဲ ရှင်းပြခြင်း                         |
| Implementation | @PREPARE STEP                             | Concept, Architecture, Data Flow ရှင်းပြခြင်း            |
| Action         | User Action                               | သင်ကိုယ်တိုင် လုပ်ဆောင်ခြင်း                             |
| Verification   | @REVIEW EVIDENCE                          | အောင်မြင်မှုအတွက် Evidence စစ်ဆေးခြင်း                   |
| Review         | @REVIEW EVIDENCE / @DEBUG                 | ရလဒ်၊ အမှားနဲ့ Trade-offs သုံးသပ်ခြင်း                   |
| Next step      | @UPDATE NOTION / @PREPARE STEP / @HANDOFF | မှတ်တမ်းတင်ပြီး ဆက်သွားခြင်း သို့မဟုတ် Handoff လုပ်ခြင်း |

အရေးကြီးတဲ့ ခွဲခြားချက် ၃ ခုရှိပါတယ်။

* `@PREPARE STEP` က Learning Flow ရဲ့ ပထမပိုင်းကို စတင်ပေးတဲ့ အဓိက Command ဖြစ်ပါတယ်။ Goal, Why, Implementation အတွက် Command သုံးခု သီးခြားမလိုပါဘူး။

* `@REVIEW EVIDENCE` က Verification နဲ့ Review ကို ချိတ်ပေးပါတယ်။ Evidence မရသေးဘဲ အောင်မြင်တယ်လို့ မဆုံးဖြတ်ရပါဘူး။

* `Implementation` ဆိုတာ Learning Flow ထဲမှာ Concept နဲ့ လုပ်ဆောင်မယ့်နည်းလမ်းကို သင်ယူရှင်းပြတာလည်း ဖြစ်နိုင်ပါတယ်။ Code သို့မဟုတ် Configuration ကို တကယ်ပြောင်းလဲဖို့ အလိုအလျောက် ခွင့်ပြုထားတာ မဟုတ်ပါဘူး။

### 3\. လက်တွေ့အသုံးပြုမယ့် Command Sequence

ဥပမာ Stage တစ်ခုကို Chat အသစ်မှာ ဆက်လုပ်မယ်ဆိုရင်—

```text
@AUDIT NOTION

@START STAGE <STAGE_ID>

@PREPARE STEP <STEP_ID>
```

သင်က Action လုပ်ပြီး Evidence ပေးပို့ပြီးနောက်—

```text
@REVIEW EVIDENCE <STEP_ID>
```

အမှားတွေ့ရင်—

```text
@DEBUG <STEP_ID>
```

Step ပြီးဆုံးလို့ မှတ်တမ်းတင်မယ်ဆိုရင်—

```text
@UPDATE NOTION
```

Chat ဆက်မလုပ်တော့ဘဲ နောက်တစ်ခေါက် ဆက်ရန် ပြင်ဆင်မယ်ဆိုရင်—

```text
@HANDOFF
```

တကယ့် Project Change လိုအပ်လာမှသာ—

```text
@PROPOSE CHANGE <CHANGE_ID>

@APPROVE CHANGE <EXACT SCOPE>
```

ဒါကြောင့် ပုံမှန် Learning တစ်ခုအတွက် အဓိကသုံးရမယ့် Commands က `@PREPARE STEP` → `@REVIEW EVIDENCE` → `@UPDATE NOTION` ဖြစ်ပြီး၊ Chat/Stage စတင်ချိန်နဲ့ ဆုံးချိန်မှာသာ `@AUDIT NOTION`, `@START STAGE`, `@HANDOFF` တို့ကို သင့်တော်သလို အသုံးပြုပါမယ်။

### 4\. လက်ရှိအခြေအနေအတွက်

သင့်ရဲ့ Updated Project Sources ၅ ခု upload ပြီးကြောင်းကို ဒီ Chat ထဲမှာ User-confirmed အဖြစ် လက်ခံထားပါတယ်။ ဒါပေမဲ့ Stage 5 Notion ရဲ့ လက်ရှိဖတ်ရှုရရှိတဲ့စာသားထဲမှာ replacement upload pending ဆိုတဲ့ အဟောင်းမှတ်တမ်း ရှိနေသေးပါတယ်။ နောက်တစ်ဆင့် မစခင် `@AUDIT NOTION` နဲ့ အဲဒီအခြေအနေကို ဦးစွာ reconcile လုပ်ပြီး လိုအပ်ရင် `@UPDATE NOTION` နဲ့ မှတ်တမ်းပြင်ဆင်ဖို့ သင့်ခွင့်ပြုချက်ကို ဆောင်ရွက်ရပါမယ်။

Stage 5.2 ကို မစတင်ရသေးပါ။ ဒီအဖြေမှာလည်း Stage 5.2 ကို မစတင်ထားပါဘူး။

ကျွန်တော့်အကြံပြုချက်ကတော့ Learning Flow ကို သင်ယူမှုအတွက် အမြဲတမ်းတူညီတဲ့ ၇ ဆင့်အဖြစ်ထားပြီး Task Commands တွေကိုတော့ လိုအပ်တဲ့ Control Gate တွေမှာသာ သုံးသွားတာပါ။ ဒီလိုဆိုရင် သင်ယူမှုနဲ့ Project Execution ကို မရောထွေးစေဘဲ အဆင့်တိုင်းမှာ ဘာလုပ်နေတယ်၊ ဘာကိုစစ်ပြီးပြီ၊ နောက်ဘာဆက်လုပ်မယ်ဆိုတာ ရှင်းလင်းနေပါလိမ့်မယ်။

---
1m 48s ကြာ စဉ်းစားခဲ့သည်

[Stage 5 Control Center](https://app.notion.com/p/41997883198481608e1cf5bd5393157b?utm_source=chatgpt.com) ရဲ့ `Task command registry` ကို ပြင်ဆင်ပြီး Read-back နဲ့ အတည်ပြုပြီးပါပြီ။

### အတည်ပြုချက်အတိုင်း ပြင်ဆင်ထားသည်များ

1\. `@START` — Full Audit ကို ထိန်းသိမ်းထားသည်။

* `@AUDIT NOTION` ကို အပြည့်အစုံ အရင်လုပ်မယ်။

* ထို့နောက် `@START STAGE` နဲ့ `@PREPARE STEP` ကို ဆက်လုပ်မယ်။

* Context သက်သာစေရန် Full Audit ကို ကျော်ခြင်း၊ Lightweight Audit အဖြစ် လျှော့ချခြင်း မလုပ်ရပါ။

2\. `@MIDDLE` — Action / Review / Debug

Evidence ရရှိမှုနဲ့ အခြေအနေအပေါ်မူတည်ပြီး လုပ်ဆောင်မယ်။ Approval လိုအပ်တဲ့ Project Change တွေကို သီးခြား Approval မရဘဲ မလုပ်ရပါ။

3\. `@END` — Notion Record / Handoff

* `@END STEP` — Learning Progress နဲ့ Evidence ကို Canonical Notion မှာ Update လုပ်မယ်။

* `@END CHAT` — `@HANDOFF` ကို အသုံးပြုပြီး Section 7 ရှိ လက်ရှိ Active Handoff ကို Notion မှာပဲ အစားထိုးမယ်။

HANDOFF အသစ်အတွက် အတည်ပြုထားသော စည်းမျဉ်း

Notion Only

* Chat ထဲမှာ Handoff အကြောင်းအရာအပြည့်အစုံ ပြန်မပို့ရ။

* Notion ရှိ Active Handoff ကိုသာ အစားထိုးရမယ်။

* Page အသစ်ဖန်တီးခြင်း၊ Duplicate Handoff ထပ်တင်ခြင်း မလုပ်ရ။

* Chat မှာ Save / Verification အောင်မြင်မှုနဲ့ Notion Link ကိုသာ ပြန်ပေးရမယ်။

* မအောင်မြင်ပါက အောင်မြင်တယ်လို့ မပြောရ။

ထိန်းသိမ်းထားသည့်အချက်များ

လက်ရှိ Commands ၁၀ ခုကို မဖျက်ထားပါ။ Human-in-the-Loop၊ User Approval၊ Evidence Verification နဲ့ Project Implementation Guardrails တွေကိုလည်း ဆက်လက်ထိန်းသိမ်းထားပါတယ်။

မှတ်ချက် — လက်ရှိ Active Handoff အကြောင်းအရာကို ယခုချက်ချင်း အစားထိုးထားခြင်းမဟုတ်ပါ။ နောက်တစ်ကြိမ် `@END CHAT` သို့မဟုတ် `@HANDOFF` အသုံးပြုချိန်တွင် အတည်ပြုထားသည့်ပုံစံအတိုင်း အစားထိုးပါမယ်။

---

1m 38s ကြာ စဉ်းစားခဲ့သည်

မင်း ကြိုက်တဲ့အချိန်မှာ ကိုယ်တိုင် Implementation လုပ်နိုင်ပါတယ်။ ChatGPT က လုပ်ခိုင်းမှ လုပ်ရမယ်ဆိုတဲ့ စည်းမျဉ်း မရှိပါဘူး။

ဒီ Project ရဲ့ Governance မှာ အရေးကြီးတာက ဘယ်သူက Implementation ကို စတင်ဆုံးဖြတ်သလဲ၊ ဘယ်သူက ဘယ်အတိုင်းအတာအထိ လုပ်ပိုင်ခွင့်ရှိသလဲ ဆိုတာပါ။

### 1\. မင်းကိုယ်တိုင် Implementation လုပ်မယ်ဆိုရင်

မင်းက Project Owner ဖြစ်ပြီး local file edits, terminal commands, commits, pushes နဲ့ branch management တွေကို ကိုယ်တိုင်ပိုင်ဆိုင်ပါတယ်။

ဥပမာ -

* GitHub Actions CI ကို အခုစတင်တည်ဆောက်ချင်တယ်လို့ မင်းဆုံးဖြတ်တယ်။

* ကိုယ့် Local Repository မှာ `.github/workflows/ci.yml` ကို ကိုယ်တိုင်ပြင်ဆင်တယ်။

* သက်ဆိုင်ရာ Commands တွေ run ပြီး စစ်ဆေးတယ်။

* ပြီးရင် Code Diff, Test Output နဲ့ Error တွေကို ChatGPT ဆီ ပေးပြီး Review လုပ်ခိုင်းနိုင်တယ်။

* ChatGPT က မှန်ကန်မှု၊ Security, Risks နဲ့ လိုအပ်တဲ့ပြင်ဆင်မှုတွေကို စစ်ဆေးပေးမယ်။

ဒီလိုလုပ်ဖို့ ChatGPT ဆီက ကြိုတင်ခွင့်ပြုချက်တောင်းစရာ မလိုပါဘူး။

သတိထားရမယ့်အချက်က ကိုယ်တိုင်ပြီးအောင်လုပ်ပြီးမှ လာပြတာဟာ Approval မဟုတ်တော့ဘဲ Post-Implementation Review & Verification ဖြစ်ပါတယ်။

### 2\. ChatGPT ကို Implementation လုပ်ခိုင်းမယ်ဆိုရင်

ဒီအခြေအနေမှာတော့ အရင်ဆုံး မင်းရဲ့ Explicit Approval လိုပါတယ်။

လုပ်ငန်းစဉ်က ဒီလိုဖြစ်ပါတယ်။

* Learning & Inspection

    Concept နားလည်ခြင်း၊ လက်ရှိ Project ကို စစ်ဆေးခြင်း။

* Proposal

    ဘာပြောင်းမယ်၊ ဘာကြောင့်ပြောင်းမယ်၊ Risks နဲ့ Rollback Plan ကို ရှင်းပြခြင်း။

* Your Approval

    မင်းက သတ်မှတ်ထားတဲ့ Change Scope ကို အတည်ပြုခြင်း။

* Implementation

    အတည်ပြုထားတဲ့ Scope အတွင်းမှာပဲ လုပ်ဆောင်ခြင်း။

* Verification & Review

    Test, CI, Deployment Evidence စစ်ဆေးခြင်း။

* Notion Record

    ဆုံးဖြတ်ချက်၊ Implementation Status နဲ့ Evidence တွေ မှတ်တမ်းတင်ခြင်း။

ဥပမာ -

ChatGPT က `.github/workflows/ci.yml` ကို ပြင်မယ်ဆိုရင် ဘာတွေပြောင်းမယ်၊ ဘယ်လိုအလုပ်လုပ်မယ်၊ ဘာ Risks ရှိမယ်ဆိုတာ အရင်ရှင်းပြမယ်။ ပြီးမှ မင်းက အတည်ပြုပေးရမှာပါ။

ဒီနေရာမှာ Approval ပေးသူက ChatGPT မဟုတ်ပါဘူး။ မင်းကိုယ်တိုင်က Project Owner နဲ့ Final Approver ဖြစ်ပါတယ်။

### 3\. Stage 5.2 On hold ဖြစ်နေတာက Implementation ကိုပါ ပိတ်ထားတာလား။

မဟုတ်ပါဘူး။

လက်ရှိ Notion Stage 5 Control Center မှာ Stage 5.2 ကို `On hold — not started` လို့ မှတ်တမ်းတင်ထားပါတယ်။

အဲဒါရဲ့ အဓိပ္ပာယ်က -

* ChatGPT က Stage 5.2 သင်ခန်းစာတွေကို ကိုယ့်သဘောနဲ့ စမသင်ရဘူး။

* ChatGPT က Implementation ကို အလိုအလျောက် မစရဘူး။

* မင်းက Stage 5.2 ကို စတင်ချင်တဲ့အခါမှ သီးခြားပြန်စနိုင်တယ်။

ဒါပေမဲ့ မင်းကိုယ်တိုင် သီးခြား Implementation လုပ်ချင်တာကို တားမြစ်ထားတာ မဟုတ်ပါဘူး။

### 4\. ငါ့အကြံပြုချက်

မင်းအတွက် အောက်ပါပုံစံနှစ်မျိုးလုံးကို ဖွင့်ထားသင့်ပါတယ်။

| Workflow        | ဘယ်အချိန်သုံးမလဲ                                                                    |
| --------------- | ----------------------------------------------------------------------------------- |
| Learning-driven | သင်ခန်းစာအတိုင်း နားလည်ပြီး Proposal → Approval → Implementation လုပ်မယ်။           |
| Owner-driven    | မင်းလိုအပ်တဲ့အချိန် ကိုယ်တိုင် Implementation လုပ်ပြီး ChatGPT ဆီ Review တောင်းမယ်။ |

နှစ်မျိုးလုံးကို လက်ခံသင့်ပါတယ်။ Learning Roadmap ကို လိုက်နာတာကောင်းပေမယ့် မင်းရဲ့ လက်တွေ့ Project လိုအပ်ချက်တွေကြောင့် Implementation ကို ရပ်ထားဖို့ မလိုပါဘူး။

အဓိက မှတ်ထားရမယ့်အချက်က —

* ChatGPT က မင်းကို Implementation လုပ်ခိုင်းဖို့ အာဏာမရှိပါဘူး။

* မင်းက ကိုယ့် Project မှာ ကိုယ်တိုင်ဆုံးဖြတ်ပြီး အချိန်မရွေး အလုပ်လုပ်နိုင်ပါတယ်။

* ChatGPT ကိုယ်တိုင် Project Change လုပ်ပေးဖို့ တောင်းဆိုတဲ့အခါတော့ ကြိုတင်သတ်မှတ်ထားတဲ့ Scope အတွက် မင်းရဲ့ Approval လိုပါတယ်။

* Database writes, migrations, resets, production deployments လို အန္တရာယ်များတဲ့လုပ်ဆောင်ချက်တွေကိုတော့ သီးခြား Safety Approval နဲ့ စစ်ဆေးမှုတွေ မဖြစ်မနေ လိုအပ်ပါတယ်။

ဒီလိုထားရင် မင်းဟာ Tutorial ကို လိုက်လုပ်နေရတဲ့ Learner တစ်ယောက်သာ မဟုတ်တော့ဘဲ ကိုယ့် Project ရဲ့ ဆုံးဖြတ်ချက်အားလုံးကို ကိုင်တွယ်နိုင်တဲ့ Project Owner / Developer အဖြစ် တဖြည်းဖြည်း တိုးတက်လာမှာပါ။

---
