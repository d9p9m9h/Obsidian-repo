# Universal CI/CD Engineering Standard

**အခြေအနေ:** မူကြမ်း v0.3 — မြန်မာဘာသာပြန်၊ Phase ၄ ဆင့် Roadmap  
**ရည်ရွယ်ချက်:** Full-Stack Web Application များအတွက် Technology Stack မရွေး ပြန်လည်အသုံးချနိုင်သော CI/CD စံနှုန်း

## ရည်မှန်းချက်

Frontend Framework၊ Backend Runtime၊ Database၊ Source Control Platform၊ CI Provider နဲ့ Deployment Target မတူညီတဲ့ Project တွေမှာ တူညီတဲ့ Delivery လုပ်ငန်းစဉ်ကို လိုအပ်သလို ချိန်ညှိအသုံးပြုနိုင်ရန် သတ်မှတ်ပေးမယ်။

ဒီစံနှုန်းက **Project တစ်ခုချင်းစီမှာ ဘယ်ရလဒ်တွေ ရရှိရမလဲ** ဆိုတာကို သတ်မှတ်တယ်။ Project-specific Adapter တွေကတော့ **အဲဒီရလဒ်တွေကို ဘယ်လိုရရှိအောင် လုပ်မလဲ** ဆိုတာကို သတ်မှတ်ပေးတယ်။

## စာရွက်စာတမ်းများ

- [`docs/CI_CD_STANDARD.md`](docs/CI_CD_STANDARD.md) — Architecture၊ Engineering Policy၊ Quality Gate၊ Security၊ Delivery၊ Operations နဲ့ အသုံးချရေးစံနှုန်းများ။

## အဓိက Lifecycle

```text
Code သို့မဟုတ် Configuration ပြောင်းလဲမှု
  → Version Control နှင့် Code Review
  → Continuous Integration (CI)
  → စစ်ဆေးအတည်ပြုပြီး Build Artifact ထုတ်လုပ်ခြင်း
  → Preview / Staging တွင် စမ်းသပ်အတည်ပြုခြင်း
  → ထိန်းချုပ်ထားသော Production Release
  → Health Check နှင့် Monitoring
  → လိုအပ်ပါက Rollback သို့မဟုတ် Recovery
```

## ဒီဇိုင်းအခြေခံမူများ

1. **Technology-agnostic Core:** စံနှုန်းကို Framework၊ Language၊ Database သို့မဟုတ် Hosting Provider တစ်ခုတည်းအပေါ် မှီခိုမထားရ။
2. **ရှင်းလင်းသော Project Adapter:** Project တစ်ခုချင်းစီက Runtime၊ Package Manager၊ Commands၊ Tests၊ Artifact အမျိုးအစား၊ Database လိုအပ်ချက်နဲ့ Deployment Target ကို သတ်မှတ်ရမယ်။
3. **အလိုအလျောက်စစ်ဆေးနိုင်ပြီး ရလဒ်ရှင်းလင်းသော Quality Gate:** Check တစ်ခုစီမှာ ရည်ရွယ်ချက်ရှင်းလင်းရမယ်၊ ရလဒ်ကို နားလည်နိုင်ရမယ်၊ Failure ဖြစ်ရင် ပြင်ဆင်နိုင်မယ့် အချက်အလက်ပါရမယ်။
4. **တစ်ကြိမ် Build လုပ်ပြီး Artifact တစ်ခုတည်းကို Environment များအကြား Promote လုပ်ခြင်း:** Platform က ပံ့ပိုးပါက Environment တစ်ခုချင်းစီအတွက် Binary သို့မဟုတ် Bundle အသစ်တွေ သီးခြားပြန်မတည်ဆောက်ရ။
5. **မူလအခြေအနေကတည်းက လုံခြုံမှုရှိစေခြင်း:** Least Privilege၊ Secret Protection၊ ယုံကြည်စိတ်ချရမှုမရှိသော Pull Request Code များကို သီးခြားခွဲထားခြင်းနဲ့ သက်တမ်းတို Identity Federation ကို ဦးစားပေးရမယ်။
6. **အဆင့်လိုက် လက်ခံအသုံးချခြင်း:** မြန်ဆန်ပြီး ယုံကြည်စိတ်ချရတဲ့ Check တွေနဲ့ စတင်ကာ Application ရဲ့ အရွယ်အစားနဲ့ Risk အလိုက် ပိုမိုကုန်ကျတဲ့ Testing နဲ့ Control တွေကို တိုးချဲ့ရမယ်။
7. **Enforcement အခြေအနေကို မှန်ကန်စွာ ဖော်ပြခြင်း:** Team က လိုက်နာရန် သတ်မှတ်ထားတဲ့ စည်းမျဉ်းနဲ့ ရွေးချယ်ထားတဲ့ Platform က နည်းပညာအရ အတင်းအကျပ် သတ်မှတ်နိုင်တဲ့ Control ကို ခွဲခြားဖော်ပြရမယ်။

## ကနဦး Platform ဆိုင်ရာ ယူဆချက်များ

GitHub Actions ကို ပထမဆုံး Implementation Platform အဖြစ် အသုံးပြုမယ်။ ဒါဟာ Architecture တစ်ခုလုံးကို GitHub Actions အပေါ် အမြဲတမ်း မှီခိုစေလိုတာ မဟုတ်ပါ။ ကနဦး Account က GitHub Free ဖြစ်တယ်။ GitHub Feature ရရှိနိုင်မှုဟာ Repository ရဲ့ Visibility ပေါ် မူတည်တယ်။ Free Plan မှာ Public Repository အတွက် ရနိုင်တဲ့ Governance နဲ့ Deployment Environment Feature အချို့ကို Private Repository မှာ အသုံးပြုဖို့ Paid Plan လိုအပ်နိုင်တယ်။ Platform-specific Control များကို အကောင်အထည်မဖော်ခင် လက်ရှိ Plan Entitlement ကို အတည်ပြုရမယ်။

## Project အသစ်တစ်ခုတွင် အသုံးချခြင်း

1. ဒီစံနှုန်းကို ဖတ်ရှုပါ။
2. Project ရဲ့ Technology Adapter နဲ့ Deployment Adapter ကို သတ်မှတ်ပါ။
3. ရှိပြီးသား Commands တွေကို Common Quality-gate Contract နဲ့ ချိတ်ဆက်ပါ။
4. Project နဲ့ သက်ဆိုင်တဲ့ Check တွေကို ဖွင့်ပါ။
5. မလုပ်ဆောင်ထားတဲ့ Gate ရှိပါက အကြောင်းရင်းနဲ့ အစားထိုးကာကွယ်မှု (Compensating Control) ကို မှတ်တမ်းတင်ပါ။
6. Production Deployment မဖွင့်ခင် Workflow တစ်ခုလုံးကို စမ်းသပ်အတည်ပြုပါ။

## Implementation Roadmap

ဒီစံနှုန်းကို ပေါင်းစည်းထားတဲ့ Phase ၄ ဆင့်ဖြင့် အကောင်အထည်ဖော်မယ်။

1. **Phase 1 — Foundation & Governance:** စံနှုန်းအတည်ပြုခြင်း၊ Project Adapter သတ်မှတ်ခြင်း၊ Source-control Policy၊ တာဝန်ရှိသူများ၊ Permission နဲ့ Plan Limitation များကို သတ်မှတ်ခြင်း။
2. **Phase 2 — CI & Quality Automation:** Reusable CI Core၊ Technology Adapter၊ Testing၊ Security Check၊ ပြန်လည်တည်ဆောက်နိုင်သော Build နဲ့ Artifact Identity တို့ကို အကောင်အထည်ဖော်ခြင်း။
3. **Phase 3 — Delivery & Release Management:** သီးခြားခွဲထားသော Environment များ၊ Preview/Staging Validation၊ Database Migration Control နဲ့ Production Release ကို တည်ဆောက်ခြင်း။
4. **Phase 4 — Production Reliability & Reusable Platform:** Monitoring၊ Rollback/Recovery၊ Delivery Metrics နဲ့ Version ထိန်းသိမ်းထားသော Reusable Workflow/Adapter များကို တည်ဆောက်ခြင်း။

Security၊ Testing၊ Documentation နဲ့ Risk Management တို့သည် Phase တစ်ခုတည်းမှာသာ လုပ်ဆောင်ရမည့်အရာများ မဟုတ်ပါ။ Phase ၄ ဆင့်လုံးတွင် ဆက်တိုက်ထည့်သွင်းရမည့် တာဝန်များဖြစ်သည်။

## Scope ကန့်သတ်ချက်

ဒီ Repository ထဲမှာ မျှဝေသုံးစွဲမည့် စံနှုန်းနဲ့ Documentation များကို ထည့်သွင်းထားမယ်။ အကောင်အထည်ဖော်နိုင်သော Workflow၊ Provider Configuration နဲ့ Technology Adapter များကို ၎င်းတို့၏ အပြုအမူကို သတ်မှတ်ပြီး စမ်းသပ်အတည်ပြုနိုင်မှသာ ထည့်သွင်းရမယ်။ Project-specific Configuration မရှိဘဲ YAML Workflow တစ်ခုတည်းက Technology Stack အားလုံးကို မှန်ကန်စွာ Build၊ Test နဲ့ Deploy လုပ်ပေးနိုင်တယ်လို့ ဒီစံနှုန်းက အာမမခံပါ။
