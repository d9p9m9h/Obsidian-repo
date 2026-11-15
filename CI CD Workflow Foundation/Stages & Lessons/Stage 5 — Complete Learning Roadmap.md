အရင်ဆုံး Preflight ဆိုင်ရာ clarification နှစ်ခုကို ပြင်ဆင်မှတ်သားပါမယ်။  
  
* `.gitignore` — သင့် Project Workspace ထဲက private note file ကို Git ထဲ မပါစေဖို့ ရည်ရွယ်ချက်ရှိရှိ ignore လုပ်ထားတာဖြစ်ပါတယ်။ Blocker မဟုတ်ပါ။  
  
* `test:smoke` — အရင် script ကို `test:e2e` အဖြစ် rename လုပ်ထားတာဖြစ်ပါတယ်။ မဖြေရှင်းရသေးတဲ့ discrepancy မဟုတ်တော့ပါ။  
  
ဒါကြောင့် အဲဒီနှစ်ခုအတွက် configuration ပြင်ဆင်မှု မလိုအပ်ပါဘူး။  
  
### Stage 5 — Complete Learning Roadmap  
  
အရင်ဆုံး သင့်မေးခွန်းကို ဖြေပါမယ်။  
  
ဟုတ်ပါတယ်။ Stage 5 တစ်ခုလုံးရဲ့ Learning Roadmap, Learning Objectives, Teaching Style နဲ့ Learning Flow တွေကို Project Sources ၅ ခုထဲမှာ ရှိပြီးသားဖြစ်အောင် စနစ်တကျ ပြင်ဆင်ထားပါတယ်။  
  
အသစ်ပြန်တည်ဆောက်စရာ မလိုပါဘူး။ ကျွန်တော်တို့လုပ်ရမှာက ရှိပြီးသားသင်ခန်းစာအစီအစဉ်အတိုင်း တစ်ဆင့်ချင်း သင်ယူပြီး လက်တွေ့ project နဲ့ ချိတ်ဆက်သွားဖို့ပါ။  
  
### 1\. Stage 5 မှာ ဘာတွေသင်ယူမလဲ?  
  
Stage 5 မှာ Module ၆ ခု ရှိပါတယ်။  
  
### Stage 5.1  
  
CI/CD Fundamentals  
  
Foundation  
  
![CI/CD Tanpa Ribet: Implementasi Sederhana dengan GitHub Actions | by Noufal Aji Prasetyo | Feb, 2026 | Medium](https://images.openai.com/static-rsc-4/1DsPTJshmeFh35Un5q27X4aJbK0pvfNDiHzdpNz711mwsr-sUwpYk--AAvs4Qy4adxNIkQwXj67kwzaQep0udBqhbA7NQnulZoTyTnPv9UcgTMk6SPCj5Uig7NfU8i2b--w6wQBONTjGlSNDvh6TTbKWPyEXt0jKm1jxNWdIC1x0z_Y_XWvus3ypHNBH_7z8?purpose=fullsize)  
  
သင်ယူမယ့်အကြောင်းအရာများ -  
  
* Software Delivery Lifecycle  
  
* Git နှင့် GitHub ရဲ့ တာဝန်  
  
* Continuous Integration (CI)  
  
* Continuous Delivery  
  
* Continuous Deployment  
  
* CI/CD တစ်ခုလုံး ဘယ်လိုအလုပ်လုပ်သလဲ။  
  
* Local Development ကနေ Production အထိ ဘယ်လိုသွားသလဲ။  
  
Learning Outcome: CI, CD တို့ရဲ့ ကွာခြားချက်ကို နားလည်ပြီး ကိုယ့် project ရဲ့ delivery architecture ကို ကိုယ်တိုင်ရှင်းပြနိုင်မယ်။  
  
### Stage 5.2  
  
GitHub Actions CI  
  
![GitHub Actions Tutorial - DEV Community](https://images.openai.com/static-rsc-4/Rs10Vh0KB54geG5bP8fGwBGZVHj_BI69nt4GkyjqdRLp7tFwXPAVTXIPV6w3MzABR5igYOc7My_n_ZzLqDygboPloN9ZcvrEf7EYZLLzuM0FPhgC1nQPV65nUrvE6ypQXn90AqjMPTf4dD9CdJbDeKKcOv-AOg2PfJwxqdNVbVHc_AqKypMSnOCtLXa-W1HB?purpose=fullsize)  
  
သင်ယူမယ့်အကြောင်းအရာများ -  
  
* GitHub Actions ဆိုတာဘာလဲ။  
  
* Workflow, Event, Trigger, Job, Runner, Step  
  
* YAML workflow ဖတ်နည်း  
  
* Push နဲ့ Pull Request triggers  
  
* Dependencies installation  
  
* CI environment နှင့် local environment ကွာခြားချက်  
  
* Playwright E2E ကို CI ထဲမှာ ထည့်သင့်မသင့် ဆုံးဖြတ်ခြင်း  
  
Learning Outcome: ကိုယ့် `.github/workflows/ci.yml` ကို ဖတ်ပြီး workflow တစ်ခုလုံး ဘယ်လိုအလုပ်လုပ်သလဲဆိုတာ နားလည်နိုင်မယ်။  
  
### Stage 5.3  
  
Code Quality & Build Pipeline  
  
![GitHub Actions Tutorial - DEV Community](https://images.openai.com/static-rsc-4/XjftXDEEKtTOcaJhqy6rvA6o2nE_4vbMg4rvzqqT1vUn00PRkOaB6O0KpNQKBGinzqt99O9xv30j75C_pSoVLRTY48ZcOPSlYrhCbpCRbYX9pY8w7edvd6DWdHThz3_Hn0UgttmtJPAqeIaTChCQh7ZH_D5oKTL_7y0L2XnDi9NvW_bp3EXjtN7XCsg-F8AE?purpose=fullsize)  
  
သင်ယူမယ့်အကြောင်းအရာများ -  
  
* Linting  
  
* TypeScript Type Checking  
  
* Next.js Type Generation  
  
* Production Build  
  
* Unit / Integration / E2E testing  
  
* Quality gates  
  
* Build failures နဲ့ debugging  
  
Learning Outcome: Code quality နဲ့ build validation တို့ကို ဘယ်လိုခွဲခြားမလဲ၊ ဘယ် checks တွေက ကိုယ့် project အတွက် တန်ဖိုးရှိသလဲ ဆုံးဖြတ်နိုင်မယ်။  
  
### Stage 5.4  
  
Vercel CD & Preview Deployment  
  
![What does Vercel do?](https://images.openai.com/static-rsc-4/6XM5M85AxfmvXYo9lmOF0wj7CmtJ78QWWCqTUtDV1H-yacQjBAoP7_Cb1nKSPFXPTQaZbvNr1cDPuyrfE81bn4pJoAckzJvikcbk4NTRte0Vf4RsC8URJUMgSmynwmN5-pxEq6dI7Uju1yJZPkwaYXjIdNWX3IaR9hMzS8ISup1uDKrm7QdL-MLdSr1c4TSI?purpose=fullsize)  
  
သင်ယူမယ့်အကြောင်းအရာများ -  
  
* Continuous Deployment  
  
* Production Deployment  
  
* Preview Deployment  
  
* Git branch နဲ့ Deployment ဆက်စပ်ပုံ  
  
* Environment Variables  
  
* Deployment Protection  
  
* Preview နဲ့ Production environment ခွဲခြားခြင်း  
  
Learning Outcome: Vercel deployment lifecycle ကို နားလည်ပြီး Preview ကို Production မဖြစ်ခင် ဘယ်လိုအသုံးချနိုင်သလဲ သိရှိမယ်။  
  
### Stage 5.5  
  
Cross-browser Testing
![Achieve Stable Multi-Browser Testing with Playwright | by Leyana Dabare | Mar, 2026 | Medium](https://images.openai.com/static-rsc-4/UBxKPg4WLFQzy5BjpX2_ZPqwHeY9BqDmZSBVyHifFR96SUyDxgT51y3FyZ0UlF8juyoG41D4YYS2TPnzj8LkqJ_cDziIH5GPm_qUgoCiaMt8tMR7pil5akK59qiwg0hRsACJ0uixmRMraf8SpxgkxecG3y5fpOvefczFbqJ1l2K_nBoAg5hN5MBwAs6Kshov?purpose=fullsize)  
  
သင်ယူမယ့်အကြောင်းအရာများ -  
  
* Chromium  
  
* Firefox  
  
* WebKit  
  
* Browser Projects  
  
* Browser Matrix  
  
* Parallel testing  
  
* Cross-browser compatibility  
  
* Test execution time နဲ့ maintenance trade-offs  
  
Learning Outcome: ဘယ် Browser တွေကို စမ်းသပ်သင့်သလဲ၊ ဘယ်အချိန်မှာ ထပ်တိုးသင့်သလဲ ကိုယ်တိုင်ဆုံးဖြတ်နိုင်မယ်။  
  
### Stage 5.6  
  
Post-deployment Verification  
  
![Introducing The Next Phase Of Monitoring: Playwright Check Suites](https://images.openai.com/static-rsc-4/Kr68xnu5dvOM1xAYNys8xLQ3wykcUekrsmjXKYn1DGPKRm5noKEahwRQ8K5NVbKooxMuSrgFkGnVkazCXv7S7T3pBwOBiRTjVYB6dNGBK47APJ6u-byO1VmFB62Y7XVftcRHUXTLcqbceGl5mA-i1wiZ9t2ZD6ion6Bsf1x8XJp2ByZKWQ1HUudq-ih1a756?purpose=fullsize)  
  
သင်ယူမယ့်အကြောင်းအရာများ -  
  
* Deployment verification  
  
* Production URL verification  
  
* Browser smoke tests  
  
* Critical user flows  
  
* Console / Network error inspection  
  
* Deployment logs  
  
* Rollback fundamentals  
  
* Verification evidence  
  
Learning Outcome: Application တစ်ခု Deploy ပြီးနောက် အမှန်တကယ် အလုပ်လုပ်နေကြောင်း သက်သေပြနိုင်မယ်။  
  
ဒီ Module ၆ ခုကို အကုန်လုံး implementation လုပ်ဖို့ မလိုပါဘူး။ ဘယ်အရာတွေက လက်ရှိ project အတွက် တန်ဖိုးရှိသလဲဆိုတာကို သင်ယူပြီး ဆုံးဖြတ်ပါမယ်။  
  
### 2\. Stage 5 တစ်ခုလုံးရဲ့ Workflow  
  
ဒီနေရာမှာ Delivery Workflow နဲ့ Learning Workflow ကို ခွဲခြားနားလည်ဖို့ အရေးကြီးပါတယ်။  
  
A. Software Delivery Workflow  
  
ကျွန်တော်တို့ သင်ယူမယ့် application delivery architecture က ဒီလိုဖြစ်ပါတယ်။  
  
Local Development  
  
Next.js + React + TypeScript  
  
Git / GitHub  
  
Commit, Push, Pull Request  
  
GitHub Actions — CI  
  
Install → Typegen → Typecheck → Tests  
  
Preview  
  
Review & Browser Verification  
  
Production  
  
Release to users  
  
Playwright Browser Verification  
  
Test → Evidence → Diagnose → Verify  
  
Observe & Recover  
  
Logs, Reports, Rollback  
  
ဒီမှာ tool တစ်ခုချင်းစီရဲ့ တာဝန်ကိုလည်း ခွဲခြားသင်ယူပါမယ်။  
  
| Tool           | အဓိကတာဝန်                  |  
| -------------- | -------------------------- |  
| Git            | Version control            |  
| GitHub         | Repository & collaboration |  
| GitHub Actions | Automated CI               |  
| Vercel         | Deployment                 |  
| Neon           | Database environments      |  
| Playwright     | Browser verification       |  
  
B. Learning Workflow  
  
ဒါက သင်ခန်းစာတစ်ခုချင်းစီကို ကျွန်တော်တို့ ဘယ်လိုသင်ယူမလဲဆိုတဲ့ flow ဖြစ်ပါတယ်။  
  
### 3\. ကျွန်တော်တို့ရဲ့ Learning Flow  
  
Project Source `TEACHING_STYLE_AND_LEARNING_FLOW.md` ထဲမှာ အတိအကျ သတ်မှတ်ထားပြီးသားပါ။  
  
* Goal  
  
    ဒီသင်ခန်းစာက ဘာကိုရရှိစေမှာလဲ။  
  
* Why  
  
    ဘာကြောင့်လိုအပ်သလဲ။ လက်ရှိ project မှာ ဘာပြဿနာကို ဖြေရှင်းပေးမလဲ။  
  
* Implementation  
  
    Concept, Architecture, Data Flow, Design နဲ့ Code ကိုရှင်းပြမယ်။ Discussion-only ဖြစ်ရင် code မပြောင်းပါဘူး။  
  
* Action  
  
    သင်လုပ်ရမယ့် practical task တစ်ခုကို ပေးမယ်။  
  
* Verification  
  
    ဘယ်လိုစစ်ဆေးရမလဲ။ ဘယ် output က အောင်မြင်မှုကို သက်သေပြမလဲ။  
  
* Review  
  
    ရရှိလာတဲ့ result ကို သုံးသပ်ပြီး အမှား၊ trade-offs နဲ့ reasoning တွေကို ဆွေးနွေးမယ်။  
  
* Next step  
  
    လက်ရှိအဆင့်ကို နားလည်ပြီး စစ်ဆေးပြီးမှ နောက်တစ်ဆင့်တက်မယ်။  
  
ဒီ Learning Flow မှာ အရေးကြီးဆုံးက Tutorial ကို လိုက်ကူးတာ မဟုတ်ဘဲ ဘာကြောင့် ဒီလိုလုပ်ရသလဲဆိုတာ ကိုယ်တိုင်စဉ်းစားတတ်ဖို့ ဖြစ်ပါတယ်။  
  
ဥပမာ GitHub Actions workflow တစ်ခုကို သင်တဲ့အခါ YAML ကို ချက်ချင်းရေးခိုင်းမှာ မဟုတ်ပါဘူး။  
  
အရင်ဆုံး -  
  
* GitHub Actions က ဘာပြဿနာကို ဖြေရှင်းပေးသလဲ။  
  
* ဘယ်အချိန်မှာ Workflow trigger ဖြစ်သလဲ။  
  
* Runner က ဘာလုပ်ပေးသလဲ။  
  
* Next.js Type Generation ကို ဘာကြောင့် Typecheck မတိုင်ခင် လုပ်ရသလဲ။  
  
စသည်ဖြင့် စဉ်းစားနိုင်အောင် သင်ကြားပါမယ်။  
  
### 4\. Learning ပြီးရင် Implementation ဘယ်လိုလုပ်မလဲ?  
  
Learning နဲ့ Implementation ကို ရောမထားပါဘူး။  
  
သင်ခန်းစာတစ်ခုအတွက် အောက်ပါ process ကို အသုံးပြုပါမယ်။  
  
Learning  
  
Concept နားလည်ခြင်း၊ project ကို စစ်ဆေးခြင်း၊ approach ကို ဆုံးဖြတ်ခြင်း။  
  
Proposal

ဘာပြောင်းမလဲ၊ ဘာကြောင့်ပြောင်းမလဲ၊ risks ဘာတွေရှိသလဲ ရှင်းပြခြင်း။  
  
Your Approval  
  
Implementation အတွက် သီးခြားအတည်ပြုချက်ယူခြင်း။  
  
Small Implementation  
  
အတည်ပြုထားတဲ့ change တစ်ခုတည်းကို စတင်လုပ်ဆောင်ခြင်း။  
  
Verification & Review  
  
Test, CI, deployment evidence စစ်ဆေးခြင်း။  
  
Notion Memory  
  
ပြီးမြောက်မှု၊ ဆုံးဖြတ်ချက်နဲ့ evidence တွေ မှတ်တမ်းတင်ခြင်း။  
  
ဒီနည်းလမ်းကြောင့် Stage 5.1 မှာ CI/CD ကို သင်ယူရုံနဲ့ GitHub workflow ကို ချက်ချင်းပြောင်းမှာ မဟုတ်ပါဘူး။  
  
### 5\. Branch Strategy — ကျွန်တော့်အကြံပြုချက်  
  
ဒီအပိုင်းကို လက်ရှိ project ကို ပြန်စစ်ပြီး အကြံပေးချင်ပါတယ်။  
  
လက်ရှိအခြေအနေမှာ  
  
* GitHub `master` branch က unprotected ဖြစ်ပါတယ်။  
  
* Required status checks မသတ်မှတ်ထားပါဘူး။  
  
* GitHub Actions CI က `master` push နဲ့ `master` target PR တွေအတွက် run ပါတယ်။  
  
* CI က `next typegen` နဲ့ `typecheck` ကိုသာ လုပ်နေပြီး Playwright E2E နဲ့ production build မပါသေးပါဘူး။  
  
* Vercel ရဲ့ နောက်ဆုံး Production deployment က `master` commit `1310159...` နဲ့ ချိတ်ဆက်ပြီး `READY` ဖြစ်နေပါတယ်။  
  
ဒီတော့ master ကို တိုက်ရိုက် push လုပ်တာဟာ နည်းပညာအရ ပြဿနာမဟုတ်ပါဘူး။ ဒါပေမယ့် အန္တရာယ်ကတော့ ရှိပါတယ်။  
  
Vercel က configured Production branch ပေါ် commit push လုပ်တိုင်း Production deployment ဖန်တီးပေးတယ်လို့ ဖော်ပြထားပါတယ်။ vercel.com  
  
လက်ရှိ GitHub မှာ CI result ကို merge မလုပ်ခင် မဖြစ်မနေအောင်မြင်ရမယ်ဆိုတဲ့ protection မရှိပါဘူး။ GitHub ရဲ့ branch protection မှာ ဒီလို required checks နဲ့ PR requirements တွေ သတ်မှတ်နိုင်ပါတယ်။ GitHub Docs  
  
### ရွေးချယ်စရာနှစ်ခု  
  
A. Direct-to-master  
  
Simpler workflow  
  
Local → Commit → Push `master` → CI + Production Deployment  
  
အားသာချက်က ရိုးရှင်းပြီး branch အပိုမလိုပါဘူး။  
  
အားနည်းချက်က Push တစ်ကြိမ်ဟာ Production release ဖြစ်သွားနိုင်ပြီး Preview မှာ စမ်းသပ်ပြီးမှ Production တင်မယ့် ပုံမှန် flow ကို မရရှိပါဘူး။  
  
B. Short-lived Feature Branch + PR  
  
Recommended for Stage 5 learning  
  
Feature branch → Push → Preview + CI → PR Review → Merge `master` → Production  
  
အားသာချက်က Preview နဲ့ CI ကို Production မတင်မီ စမ်းသပ်နိုင်ပါတယ်။  
  
အားနည်းချက်က Git workflow အပိုအဆင့်တွေ ရှိလာပါတယ်။  
  
နောက်ထပ် သတိထားစရာက `CONTRIBUTING.md` က Feature Branch + PR workflow ကို သတ်မှတ်ထားပေမယ့် `scripts/workflow.ps1` က `master` ပေါ်ကနေ တိုက်ရိုက် commit/push လုပ်ဖို့ ရေးထားတာပါ။ ဒီနှစ်ခုက လက်ရှိ repository မှာ မကိုက်ညီပါဘူး။  
  
လက်ရှိမှာ ဘာမှ မပြင်ပါဘူး။ `scripts/workflow.ps1` ကိုလည်း မသုံးပါဘူး။  
  
ကျွန်တော့်အကြံပြုချက်ကတော့ long-lived branch အသစ်တွေ အများကြီး မထားဘဲ Stage 5 မှာ Preview/PR ကို လက်တွေ့လေ့လာဖို့ လိုအပ်တဲ့အခါမှ short-lived branch တစ်ခု သုံးဖို့ပါ။ ဒါက လက်ရှိ `CONTRIBUTING.md` နဲ့လည်း ကိုက်ညီပါတယ်။  
  
Master-only ကိုရွေးချယ်ရင်လည်း Stage 5 မှာ Preview deployment ကို သီအိုရီအရ လေ့လာပြီး hands-on Preview implementation ကို ချန်ထားနိုင်ပါတယ်။  
  
### 6\. လက်ရှိ Project ရဲ့ အဆင့်  
  
Preparation  
  
Project Sources ၅ ခု  
  
Confirmed  
  
Local Environment  
  
Reconciled  
  
Neon Test Target  
  
Confirmed  
  
Learning  
  
Stage 5.1  
  
Not Started  
  
Stage 5.2–5.6  
  
Planned  
  
Implementation  
  
Not Started / Not Approved  
  
Notion ရှိ Stage 5 Canonical Memory ကိုလည်း ယခု clarification, preflight findings, learning roadmap နဲ့ branch strategy analysis တွေ ထပ်မံဖြည့်သွင်းထားပါတယ်။  
  
[Stage 5 Canonical Notion Memory](https://app.notion.com/p/41997883198481608e1cf5bd5393157b?utm_source=chatgpt.com)  
  
### 7\. နောက်ဆုံး ဆုံးဖြတ်ရမယ့်အချက်  
  
Stage 5 တစ်ခုလုံးရဲ့ သင်ကြားပုံနဲ့ roadmap ကိုတော့ အသစ်အတည်ပြုစရာမလိုပါဘူး။ ရှိပြီးသား Project Sources အတိုင်း ဆက်သွားနိုင်ပါတယ်။  
  
Branch strategy တစ်ခုကိုတော့ အတည်ပြုချင်ပါတယ်။  
  
Stage 5 အတွက် ဘယ် workflow ကို ရွေးချယ်ချင်ပါသလဲ။  
  
Short-lived Feature Branch + PRPreview နဲ့ CI ကို လက်တွေ့သင်ယူနိုင်မယ်။ လိုအပ်ချိန်မှာသာ branch ဖန်တီးမယ်။  
  
Direct-to-masterBranch အပိုမသုံးဘဲ master ကိုသာ ဆက်လက်အသုံးပြုမယ်။ Production release risk ကို လက်ခံမယ်။  
  
ဒီ Workflow ကို ရွေးချယ်မယ်  
  
ဒီဆုံးဖြတ်ချက်ရပြီးရင် Stage 5.1 ကို ဘယ်လိုသင်ကြားမလဲဆိုတာ စနစ်တကျ စတင်နိုင်ပါပြီ။