Claude Project တစ်ခုမှာ **Instructions** (အမြဲလိုက်နာမယ့်စည်းကမ်း)၊ **Knowledge files** (ကိုးကားစရာစာရွက်)၊ **Chats** (အဆင့်တစ်ခုချင်းစီ) ဆိုပြီး ၃ ပိုင်းခွဲထားပါ။ အရေးကြီးတာက Project ထဲက chat တစ်ခုနဲ့တစ်ခု context မမျှဝေပါဘူး။ Knowledge ထဲထည့်ထားတာကိုပဲ chat အားလုံးမြင်ရပါတယ်။ ဒါကြောင့် progress log ဖိုင်က အရေးကြီးပါတယ်။

**၁။ Project ဆောက်ပါ**

1. claude.ai/projects (web က ပိုလွယ်တယ်) → **New Project**
2. နာမည်: `Guitar FX Android (Oppo A76)`
3. Description: "Low-latency guitar effect app, Kotlin + C++/Oboe, AI Studio Build Mode"

**၂။ Knowledge files (Markdown၊ နာမည်ရှင်းရှင်းပေး)**

အရင်ထုတ်ပေးထားတဲ့ guide ကိုပဲ စပြီးတင်လို့ရတယ်။ နောက်မှ အောက်ပါအတိုင်း ခွဲပါ။

```
01_project-brief.md         ရည်ရွယ်ချက်၊ ဖုန်း/hardware၊ ဆုံးဖြတ်ချက်များ
02_architecture.md          Architecture၊ Oboe config၊ folder structure
03_aistudio-system-instructions.md
04_prompt-playbook.md       Prompt 0–9 နဲ့ စမ်းသပ်ချက်များ
05_dsp-spec.md              Effect parameter/default/rule
06_progress-log.md          လက်ရှိအခြေအနေ (အမြဲ update)
```

အနည်းဆုံး စမယ်ဆို guide ဖိုင် + `06_progress-log.md` နှစ်ခုနဲ့ စလို့ရတယ်။

**၃။ Project Instructions (Set project instructions ထဲကူးထည့်)**

```
ဒီ Project က Oppo A76 အတွက် low-latency Android guitar effect app
(Kotlin + Compose + C++/Oboe) ကို Google AI Studio Build Mode နဲ့ ဆောက်တာ။
Role: Senior Android audio/DSP engineer နဲ့ mentor။
ဘာသာစကား: ဗမာလို ရှင်းပြ။ Code, prompt, technical term တွေက English ထား။
ဦးစားပေး: Latency > Sound quality > CPU stability > UI။

စည်းကမ်း:
- 01, 02, 05 ဖိုင်တွေကို အမြဲလိုက်နာ။ ပြောင်းသင့်ရင် အရင်ပြောပြီးမှ ပြောင်း။
- AI Studio ထဲ ကူးထည့်မယ့် prompt ကို English နဲ့ code block ထဲထည့်ပေး။
  Prompt တစ်ခုက အဆင့်တစ်ခုပဲ။
- Audio callback rule (alloc/lock/log/JNI မရှိ) ကို မချိုးဖောက်ရ။
  ချိုးဖောက်မယ့် အကြံဆို သတိပေး။
- အတည်ပြုပြီးတာနဲ့ ခန့်မှန်းချက်ကို ခွဲပြော။ မသေချာရင် မသေချာဘူးလို့ ပြော။
- Bug ပေါ်ရင် Diagnostics ကိန်းဂဏန်း (latency, buffer, xruns, DSP load) အရင်မေး။
- Session အဆုံးမှာ progress-log အတွက် အကျဉ်းချုပ်
  (Done / Measured / Next / Open issues) ထုတ်ပေး။
```

**၄။ နေ့စဉ် Workflow**

- Chat တစ်ခုကို phase တစ်ခုစီ၊ နာမည်ပေး: `P0 Capability check`, `P1 Pass-through shell`, `P4 Overdrive/Distortion`
- Chat အဆုံးမှာ "progress log အတွက် အကျဉ်းချုပ်ပေး" ဆိုပြီး ရလာတာကို `06_progress-log.md` ထဲထည့်၊ ဖိုင်ကို ပြန်တင်ပါ။
- Latency ကိန်းဂဏန်း (OboeTester baseline၊ app တိုင်းတာမှု) ကို log ထဲမှတ်ပါ။ နောက်ပိုင်း regression ကြည့်လို့ရတယ်။

**၅။ အကြံပြုချက်များ**

- **Source code ကို Knowledge ထဲမထည့်ပါနဲ့။** အမြဲပြောင်းနေလို့ ဟောင်းသွားတတ်တယ်။ Code ကို Git (GitHub) မှာထား၊ လိုတဲ့ဖိုင်ကိုပဲ chat ထဲ attach လုပ်ပါ။
- ကောင်းတဲ့ version တိုင်းမှာ Git commit လုပ်ပါ။
- Project တစ်ခုချင်းစီမှာ memory သီးခြားရှိတယ်။ ပင်မ memory နဲ့ ချိတ်/ခွဲတဲ့ setting က Project ရဲ့ ကိုယ်ပိုင်စာမျက်နှာမှာ ရှိတာမို့ ကျွန်တော် ပြောင်းမပေးနိုင်ပါဘူး။

လိုချင်ရင် ရှိပြီးသား guide ကို အပေါ်က ၆ ဖိုင်အဖြစ် ခွဲပြီး `06_progress-log.md` template နဲ့တကွ ထုတ်ပေးပါမယ်။

---
ဖိုင် ၄ ခုလုံး ရေးပြီးပါပြီ၊ အခု ပို့ပေးနေပါတယ်။

ဖိုင် ၄ ခုလုံး ထုတ်ပေးထားပါတယ်: `01_project-brief.md`, `02_architecture.md`, `05_dsp-spec.md`, `06_progress-log.md` (template)။ အားလုံး ဗမာလို ရေးထားပြီး technical term နဲ့ code ကိုတော့ English ထားပါတယ်။

သင့်စီစဉ်ချက်က ကောင်းပါတယ်၊ ဒါပေမဲ့ ပြင်သင့်တာ ၂ ချက်ရှိပါတယ်။

**၁။ Checkpoint တွေကို Project memory တစ်ခုတည်းမှာ မမှီခိုပါနဲ့**

Project memory က Claude က အလိုအလျောက် အကျဉ်းချုပ်ထားတာမို့ ကိန်းဂဏန်းတွေ (latency ms, buffer size, xrun) ကို တိကျစွာ မမှတ်မိတာ၊ ပေါင်းစည်းသွားတာ ဖြစ်နိုင်ပါတယ်။ ဒါကြောင့် `06_progress-log.md` ရဲ့ **Measurements** အပိုင်းကိုတော့ ကိုယ်တိုင်ဖြည့်ပြီး ဖိုင်ကို ပြန်တင်ပါ။ ကျန်တဲ့ narrative checkpoint တွေကိုတော့ memory ထဲသိမ်းခိုင်းလို့ ရပါတယ်။ (Template ထဲမှာ ဒီအကြောင်း ရေးထားပါတယ်။)

**၂။ Project Instructions ထဲက စာကြောင်းတစ်ကြောင်း ပြင်ပါ**

အရင်ပေးထားတဲ့ instruction မှာ "progress-log အတွက် အကျဉ်းချုပ်" လို့ရေးထားပါတယ်။ အောက်ပါအတိုင်း ပြောင်းပါ။

```
- Chat အဆုံးမှာ Checkpoint (Done / Measured / Next / Open issues) ထုတ်ပေး။
  ငါ "remember this" လို့ပြောရင် Project memory ထဲသိမ်း။
  03 နဲ့ 04 ဖိုင်တွေက Obsidian မှာရှိတယ်၊ လိုရင် ငါက chat ထဲ ကူးထည့်မယ်။
```

နောက်တစ်ဆင့်မှာ `04_prompt-playbook.md` နဲ့ `03_aistudio-system-instructions.md` ကို လုပ်ပေးပါမယ်။ Obsidian အတွက်ဆိုရင် frontmatter (tags, status) ထည့်ပေးရမလား၊ ရိုးရိုး Markdown ပဲလား ပြောပါ။

---
ရိုးရိုး Markdown နဲ့ ဖိုင် ၂ ခု ထုတ်ပေးပြီးပါပြီ: `03_aistudio-system-instructions.md` နဲ့ `04_prompt-playbook.md`။

**03 မှာ ပါတာ**
- AI Studio ထဲ ဘယ်လိုထည့်မလဲဆိုတဲ့ အဆင့်များ
- Full version နဲ့ Compact version (character limit ကန့်သတ်ရင်သုံးဖို့)
- Instructions ကို AI က လိုက်နာမလိုက်နာ စစ်တဲ့ verification prompt
- Version ပြောင်းမှတ်ဖို့ change log

**04 မှာ ပါတာ**
- Prompt 0–9 (အရင် guide ထဲကထက် Prompt 0 မှာ "မသေချာတာ ဘာလဲ" ဆိုတဲ့မေးခွန်း ထပ်ထည့်ထားပြီး၊ Prompt 4 မှာ oversampling on/off switch ပါတယ်)
- Prompt တစ်ခုချင်းစီအတွက် စမ်းသပ်ရမယ့် checklist
- Utility prompts U1–U7: compile error၊ latency regression၊ xrun/crackling၊ aliasing၊ click၊ code review၊ AI က rule ကျော်လာရင် ပြန်သတိပေးဖို့
- Plan B prompts B1–B3: AI Studio မှာ NDK/Oboe မရရင် UI ကိုအရင်ဆောက်၊ Android Studio မှာ engine ထည့်ဖို့

**မှတ်ထားရန် ၂ ချက်**
- Prompt 3 ထဲက DSP တန်ဖိုးတွေက `05_dsp-spec.md` နဲ့ တူအောင်ထားပါတယ်။ တစ်ဖက်ကို ပြင်ရင် နောက်တစ်ဖက်ကိုလည်း ပြင်ပါ။
- Obsidian မှာ သိမ်းရင် `03` ကို `04` ထဲက Prompt တွေနဲ့ link ချိတ်ထားရင် အဆင်ပြေပါလိမ့်မယ် (ဥပမာ `[[03_aistudio-system-instructions]]`)။

အခု ဖိုင် ၆ ခုလုံး ပြည့်စုံသွားပါပြီ။ ပထမဆုံးလုပ်ရမှာက OboeTester နဲ့ ဖုန်းရဲ့ baseline latency တိုင်းပြီး `06_progress-log.md` ထဲမှတ်တာပါ၊ အဲဒီနောက် Prompt 0 ကို AI Studio မှာ စမ်းပါ။ ရလာတဲ့အဖြေကို ပြန်ပို့ပေးရင် Plan A/B ရွေးဖို့ ကူညီပေးပါမယ်။

---
