# Universal CI/CD Engineering Standard

**Version:** 0.3  
**အခြေအနေ:** Review ပြုလုပ်ရန် မူကြမ်း  
**သက်ဆိုင်သည့် နယ်ပယ်:** Full-Stack Web Application များနှင့် Service များ  
**ကနဦး Implementation Platform:** GitHub Free ပေါ်ရှိ GitHub Actions  
**Architecture ရည်မှန်းချက်:** Platform နဲ့ Technology Stack မရွေး အသုံးချနိုင်ခြင်း

---

## 1. ရည်ရွယ်ချက်နှင့် အကျုံးဝင်မှု

ဒီစာတမ်းမှာ Web Application များကို Build၊ Test၊ Package၊ Release၊ Deploy နဲ့ Operate လုပ်ရာတွင် လိုက်နာရမည့် ဘုံ Engineering Policy များကို သတ်မှတ်ထားတယ်။

သတ်မှတ်ထားတဲ့ စံနှုန်းဟာ Framework သို့မဟုတ် Runtime တစ်ခုခုအပေါ် မှီခိုမထားပါ။ React၊ Vue၊ Angular၊ Svelte၊ Next.js၊ Node.js၊ Python၊ Go၊ Java၊ PHP၊ .NET၊ PostgreSQL၊ MySQL၊ MongoDB၊ Container၊ Serverless Platform နဲ့ အခြား Technology များအတွက် လိုအပ်သလို ချိန်ညှိအသုံးပြုနိုင်တယ်။

ဒီစံနှုန်းက **ရရှိရမည့် ရလဒ် (Outcomes) နဲ့ လိုက်နာရမည့် ထိန်းချုပ်မှုများ (Controls)** ကို သတ်မှတ်တာဖြစ်ပြီး Shell Command တစ်ခုတည်းကို Project အားလုံးအတွက် မဖြစ်မနေ သတ်မှတ်တာ မဟုတ်ပါ။ Project-specific Adapter က အမှန်တကယ် အသုံးပြုမည့် Command နဲ့ Provider Configuration ကို သတ်မှတ်ပေးရမယ်။

### ဒီစံနှုန်း၏ အကျုံးမဝင်သည့်အရာများ

- Application Architecture သို့မဟုတ် Technology Stack တစ်မျိုးတည်းကို မဖြစ်မနေ သတ်မှတ်ခြင်း။
- Project အားလုံးကို Docker၊ Kubernetes၊ Monorepo သို့မဟုတ် Cloud Provider တစ်ခုခု အသုံးပြုရန် မဖြစ်မနေ တောင်းဆိုခြင်း။
- Risk နဲ့ သက်ဆိုင်မှုကို မစဉ်းစားဘဲ Test သို့မဟုတ် Security Scanner အားလုံးကို Project တိုင်းတွင် မဖြစ်မနေ အသုံးပြုစေခြင်း။
- ဒီ Workflow ကို အကောင်အထည်ဖော်လိုက်ရုံဖြင့် Formal Certification သို့မဟုတ် Compliance ရရှိပြီးဖြစ်သည်ဟု ဆိုခြင်း။

## 2. စံနှုန်းသတ်မှတ်ချက်ဆိုင်ရာ စကားလုံးများ

အောက်ပါ စကားလုံးများကို Requirement တစ်ခု၏ မဖြစ်မနေလိုက်နာရမှု အဆင့်ကို ဖော်ပြရန် အသုံးပြုထားတယ်။

- **MUST / MUST NOT:** ခြွင်းချက်ကို အကြောင်းပြချက်နှင့်တကွ မှတ်တမ်းတင်ပြီး ခွင့်ပြုထားခြင်း မရှိပါက စံနှုန်းနှင့် ကိုက်ညီသော Production Workflow တစ်ခုအတွက် မဖြစ်မနေ လိုက်နာရမည့် သတ်မှတ်ချက်။
- **SHOULD / SHOULD NOT:** အလေးအနက် အကြံပြုထားသော လုပ်ဆောင်ချက်။ မလိုက်နာပါက အကြောင်းပြချက်နဲ့ အကျိုးဆက် (Trade-off) ကို နားလည်ထားရမယ်။
- **MAY:** Project ရဲ့ လိုအပ်ချက်အလိုက် ရွေးချယ်အသုံးပြုနိုင်သော လုပ်ဆောင်ချက်။

## 3. ကိုးကားအသုံးပြုမည့် Architecture

```text
Source Control
    ↓
CI Orchestration
    ↓
Project Technology Adapter
    ↓
Quality Gates: Validate → Test → Scan → Build
    ↓
မပြောင်းလဲနိုင်သော၊ အမှတ်အသားသတ်မှတ်ထားသည့် Build Artifact
    ↓
Preview / Staging Validation
    ↓
Production Release နှင့် Deployment
    ↓
Health Check၊ Monitoring၊ Rollback / Recovery
```

### Architecture Layer များ

1. **Source Control:** Source Code၊ Workflow Definition၊ Configuration Template နဲ့ Migration Script များကို သိမ်းဆည်းထားမယ်။
2. **CI Orchestration:** Commit၊ Pull Request၊ Tag၊ Schedule သို့မဟုတ် ခွင့်ပြုထားသော Manual Trigger များအပေါ် မူတည်ပြီး Workflow ကို စတင်မယ်။
3. **Technology Adapter:** ဘုံ Pipeline Contract ကို Project တစ်ခုချင်းစီအတွက် သင့်တော်သော Command နဲ့ Toolchain ရွေးချယ်မှုအဖြစ် ပြောင်းလဲပေးမယ်။
4. **Quality Gates:** Source၊ Test၊ Dependency၊ Security နဲ့ Build Output များကို စစ်ဆေးမယ်။
5. **Artifact Management:** အောင်မြင်သော Build မှ ထွက်လာသည့် Artifact ကို သိမ်းဆည်းပြီး အမှတ်အသားသတ်မှတ်မယ်။
6. **Deployment Adapter:** စစ်ဆေးအတည်ပြုပြီးသော Artifact ကို သက်ဆိုင်ရာ Environment သို့ ပို့ဆောင်မယ်။
7. **Operations:** Service Health ကို စစ်ဆေးခြင်း၊ Failure များကို စောင့်ကြည့်ခြင်းနဲ့ Recovery လုပ်ဆောင်နိုင်ရန် ပံ့ပိုးခြင်းတို့ကို ဆောင်ရွက်မယ်။

Core Policy ကို ဖြစ်နိုင်သမျှ Provider-specific Implementation နဲ့ သီးခြားခွဲထားရမယ် (**MUST**)။ Provider တစ်ခုအတွက်သာ သီးသန့် Workflow အသုံးပြုနိုင်ပေမယ့် ၎င်း၏ တာဝန်နဲ့ ယူဆချက်များကို မှတ်တမ်းတင်ထားရမယ်။

## 4. Engineering အခြေခံမူများ

### 4.1 သေးငယ်ပြီး မကြာခဏ Integration လုပ်ခြင်း

- Team များသည် သေးငယ်သော ပြောင်းလဲမှုများကို Mainline Branch ထဲသို့ မကြာခဏ ပေါင်းစည်းသင့်တယ် (**SHOULD**)။
- သက်တမ်းရှည် Branch များနဲ့ ပြောင်းလဲမှုများစွာကို တစ်ပြိုင်နက် ပေါင်းစည်းခြင်းကို ရှောင်သင့်တယ် (**SHOULD**)။
- Mainline Branch သည် Build လုပ်နိုင်ပြီး Release လုပ်နိုင်သော အခြေအနေတွင် ရှိနေသင့်တယ် (**SHOULD**)။
- Mainline ပျက်နေပါက ပြန်လည်ပြင်ဆင်ခြင်း သို့မဟုတ် ပြဿနာဖြစ်စေသော Change ကို Revert လုပ်ခြင်းအထိ ဦးစားပေးဖြေရှင်းသင့်တယ် (**SHOULD**)။

ဒီအခြေခံမူဟာ DORA ၏ Continuous Integration နဲ့ Trunk-based Development လမ်းညွှန်ချက်များနှင့် ကိုက်ညီတယ်။

### 4.2 ပြန်လည်တည်ဆောက်နိုင်သော Build

- ပံ့ပိုးထားပါက Dependency Version များကို Ecosystem ၏ Lockfile သို့မဟုတ် အလားတူ Dependency Lock Mechanism ဖြင့် ထိန်းချုပ်ထားရမယ် (**MUST**)။
- Package Manager က ပံ့ပိုးပါက CI တွင် Deterministic သို့မဟုတ် Frozen Dependency Installation ကို အသုံးပြုရမယ် (**MUST**)။
- Runtime နဲ့ Toolchain Version များကို မတည်ငြိမ်သော `latest` Version ကို တိတ်တဆိတ် လိုက်မသုံးဘဲ တိတိကျကျ သတ်မှတ်ထားရမယ် (**MUST**)။
- Build Input နဲ့ Output များကို Commit SHA နဲ့ Artifact Digest အသုံးပြုပြီး ခြေရာခံနိုင်အောင် သတ်မှတ်ထားသင့်တယ် (**SHOULD**)။
- Cache က Build မြန်စေနိုင်ပေမယ့် Dependency သို့မဟုတ် Build Output များ၏ အတည်ပြုထားသော မူရင်းရင်းမြစ်အဖြစ် မသတ်မှတ်ရ (**MUST NOT**)။

### 4.3 တစ်ကြိမ် Build လုပ်ပြီး Artifact တစ်ခုတည်းကို Promote လုပ်ခြင်း

Platform က ပံ့ပိုးပါက Source Code မှ Environment တစ်ခုချင်းစီအတွက် ပြန်လည် Build မလုပ်ဘဲ Preview/Staging မှ Production သို့ စစ်ဆေးအတည်ပြုထားသော Artifact တစ်ခုတည်းကို Promote လုပ်သင့်တယ် (**SHOULD**)။ Environment အလိုက် ကွဲပြားသော Value များကို Application Binary အသစ်တစ်ခုစီထဲ ထည့်မည့်အစား Runtime Configuration ထဲမှာ ထားရမယ်။

### 4.4 Risk အလိုက် Control သတ်မှတ်ခြင်း

ပုံမှန် Change များအတွက် Pipeline က အချိန်တိုအတွင်း Feedback ပေးနိုင်ရမယ် (**MUST**)။ Application Risk နဲ့ သင့်တော်ပါက ကျယ်ပြန့်သော End-to-end Test၊ Performance Test သို့မဟုတ် Security Test အချို့ကို နောက်အဆင့်၊ သတ်မှတ်အချိန် သို့မဟုတ် Release မတိုင်မီမှ လုပ်ဆောင်နိုင်တယ် (**MAY**)။

မလုပ်ဆောင်ထားသော သို့မဟုတ် သက်ဆိုင်မှုမရှိသော Gate တစ်ခုရှိပါက အကြောင်းပြချက်ကို မှတ်တမ်းတင်ထားရမယ် (**MUST**)။ Pipeline အောင်မြင်နေသည်ဟု ပြရန် Security အတွက် အရေးကြီးသော Check များကို တိတ်တဆိတ် ကျော်လွှားခြင်း မပြုရ (**MUST NOT**)။

## 5. Source Control နှင့် Change Management

### 5.1 Mainline နှင့် Branch များ

- Project တစ်ခုချင်းစီသည် Mainline Branch တစ်ခုကို သတ်မှတ်ရမယ် (**MUST**)။ ဥပမာ `main` သို့မဟုတ် `master` ဖြစ်နိုင်တယ်။ Branch အမည်ကို Project အလိုက် သတ်မှတ်နိုင်ပြီး ဒီစံနှုန်းက Default အမည်တစ်ခုကို မယူဆထားပါ။
- Feature နဲ့ Fix Branch များကို သက်တမ်းတိုအဖြစ် ထားသင့်ပြီး `feat/*`၊ `fix/*`၊ `chore/*` သို့မဟုတ် `hotfix/*` ကဲ့သို့ နားလည်ရလွယ်သော အမည်များ အသုံးပြုသင့်တယ် (**SHOULD**)။
- Release Branch များကို Release အကြိမ်ရေ သို့မဟုတ် Maintenance လိုအပ်ချက်အရ တကယ်လိုအပ်မှသာ စတင်သင့်တယ် (**SHOULD**)။
- အများသုံး Branch များသို့ Force Push လုပ်ခြင်းကို ရှောင်သင့်တယ် (**SHOULD**)။ Release Tag တစ်ခုကို Publish လုပ်ပြီးနောက် ထို Tag ကို ရွှေ့ပြောင်းခြင်း မပြုရ (**MUST NOT**)။

### 5.2 Pull Request နှင့် Review

- ပူးပေါင်းလုပ်ဆောင်သော Project များတွင် Change များကို Pull Request မှတစ်ဆင့် Merge လုပ်သင့်တယ် (**SHOULD**)။
- Pull Request တစ်ခုတွင် ရည်ရွယ်ချက်၊ Change အကျဉ်းချုပ်၊ Test Evidence၊ Risk နဲ့ သက်ဆိုင်ပါက Migration/Deployment မှတ်ချက်များ ပါဝင်သင့်တယ် (**SHOULD**)။
- Risk မြင့်သော Change များကို သက်ဆိုင်ရာ ကျွမ်းကျင်သူတစ်ဦးက ထပ်မံ Review လုပ်သင့်တယ် (**SHOULD**)။
- Merge မလုပ်မီ Automated CI ရလဒ်များကို မြင်တွေ့နိုင်သင့်တယ် (**SHOULD**)။
- Workflow File၊ Deployment Configuration၊ Permission နဲ့ Secrets Handling ဆိုင်ရာ Change များကို ပိုမိုဂရုတစိုက် စစ်ဆေးသင့်တယ် (**SHOULD**)။

### 5.3 နည်းပညာအရ အတင်းအကျပ် သတ်မှတ်နိုင်မှုနှင့် Team Policy ကို ခွဲခြားခြင်း

စာဖြင့် ရေးသားထားသော စည်းမျဉ်းတစ်ခုသည် Repository Platform က နည်းပညာအရ အတင်းအကျပ် သတ်မှတ်ထားသော Control တစ်ခုနှင့် မတူညီပါ။ ဘယ် Control များကို Hosting Platform က Enforce လုပ်ထားပြီး ဘယ် Control များက Team Process အပေါ် မူတည်နေသည်ကို Project က မှတ်တမ်းတင်ထားရမယ် (**MUST**)။

**GitHub Free Plan ဆိုင်ရာ မှတ်ချက်:** GitHub ၏ လက်ရှိ Documentation အရ Free Plan တွင် Public Repository များအတွက် Protected Branch နဲ့ Ruleset များ ရရှိနိုင်သော်လည်း Private Repository များတွင် အဆိုပါ Protection များအတွက် Pro၊ Team သို့မဟုတ် Enterprise Plan လိုအပ်တယ်။ GitHub Actions Environment၊ Environment Secrets နဲ့ Deployment Protection Rule များသည်လည်း Public Repository များတွင် Free ဖြင့် ရရှိနိုင်ပြီး Private Repository များအတွက် Pro၊ Team သို့မဟုတ် Enterprise လိုအပ်တယ်။ ထို့ကြောင့် GitHub Free ကို အသုံးပြုသည့် Private Repository တွင် Required Status Check၊ Protected Branch သို့မဟုတ် GitHub Deployment Environment Approval များကို Platform က နည်းပညာအရ Enforce လုပ်ထားသည်ဟု ဒီစံနှုန်းက မဆိုရ (**MUST NOT**)။ ရနိုင်သော Provider-side Control များ၊ သီးခြားခွဲထားသော Deployment Credential/Workflow၊ ဂရုတစိုက် Manual Review ကို အသုံးပြုပါ။ Hard Enforcement မဖြစ်မနေလိုအပ်ပါက Plan ပြောင်းရန် စဉ်းစားပါ။

Plan Feature နဲ့ Quota များသည် အချိန်နှင့်အမျှ ပြောင်းလဲနိုင်တယ်။ Implementation မလုပ်မီ GitHub ၏ လက်ရှိ Plan Documentation ကို စစ်ဆေးပြီး ပုံမှန်ပြန်လည်သုံးသပ်ရမယ်။

## 6. Continuous Integration (CI) Policy

သက်ဆိုင်ရာ Change တိုင်းအတွက် CI ကို Run လုပ်သင့်တယ် (**SHOULD**)။ ၎င်းတွင် Pull Request နဲ့ Mainline Branch သို့ Commit များ ပါဝင်တယ်။ အရေးကြီးသော Test Coverage ကို မလျော့စေဘဲ မလိုအပ်သော ထပ်နေသည့် Run သို့မဟုတ် ကုန်ကျစရိတ်မြင့် Run များကို ရှောင်နိုင်ရန် Workflow Trigger များကို ရွေးချယ်ရမယ် (**MUST**)။

### 6.1 ပုံမှန် Quality-gate အစီအစဉ်

| Gate | မျှော်မှန်းရလဒ် | သက်ဆိုင်မှု |
|---|---|---|
| Source Validation | Formatting၊ Lint၊ Configuration နဲ့ Static Check များ အောင်မြင်ခြင်း | သက်ဆိုင်ရာ Tool ရှိသည့် Project များ |
| Type / Compile Check | Type Checking သို့မဟုတ် Compilation အောင်မြင်ခြင်း | Typed သို့မဟုတ် Compiled Stack များ |
| Unit Test | သီးခြားစမ်းသပ်ထားသော Business Logic အောင်မြင်ခြင်း | Application Logic အတွက် မျှော်မှန်းထားသည် |
| Integration Test | အရေးကြီးသော Service နဲ့ Data Interaction များ အောင်မြင်ခြင်း | Integration ရှိသည့် Project များ |
| Security နှင့် Dependency Check | လက်မခံထားသော Critical/High Risk Finding မရှိခြင်း၊ ခြွင်းချက်များ မှတ်တမ်းတင်ထားခြင်း | Project အားလုံး၊ Tool အသုံးပြုမှုအနက်အကျယ်ကို Risk အလိုက် သတ်မှတ်ရန် |
| Build / Package | Production Artifact ကို ဖန်တီးနိုင်ခြင်း | Deploy လုပ်မည့် Project အားလုံး |
| Acceptance / E2E Test | Run နေသော Application ပေါ်တွင် အရေးကြီးသော User Journey များ အလုပ်လုပ်ခြင်း | User-facing Application များအတွက် အနည်းဆုံး Focused Smoke Suite ရှိရမယ် |
| Artifact Verification | Artifact ကို အမှတ်အသားသတ်မှတ်နိုင်ခြင်း၊ ပြည့်စုံခြင်း၊ လိုအပ်သလို သိမ်းဆည်းထားခြင်း | Release Artifact အားလုံး |

Workflow ကို ရှင်းလင်းပြီး Isolation နဲ့ နားလည်လွယ်မှု မလျော့စေပါက Stage တစ်ခုချင်းစီကို သီးခြား Job မလုပ်ဘဲ ပေါင်းစပ်ထားနိုင်တယ် (**MAY**)။

### 6.2 Failure ဖြစ်သည့်အခါ လုပ်ဆောင်ရမည့်ပုံစံ

- မဖြစ်မနေ အောင်မြင်ရမည့် Gate တစ်ခု Fail ဖြစ်ပါက သက်ဆိုင်ရာ CI Run ကို Fail ဖြစ်စေရမယ် (**MUST**)။
- CI Output မှာ Failure အကြောင်းရင်းနဲ့ Developer များအတွက် အသုံးဝင်သော Log များကို ရရှိနိုင်ရမယ် (**MUST**)။
- မတည်ငြိမ်သော Test (Flaky Test) များကို စုံစမ်းဖြေရှင်းရမယ်။ ထပ်ခါထပ်ခါ Retry လုပ်ခြင်းဖြင့် မတည်ငြိမ်မှုကို ဖုံးကွယ်ခြင်း မပြုရ (**MUST NOT**)။
- Developer Feedback ပိုမြန်စေရန် အကျိုးရှိပါက Test Suite ကို မြန်ဆန်သော Feedback Check များနဲ့ Release ယုံကြည်စိတ်ချမှုအတွက် အချိန်ပိုယူရသော Check များအဖြစ် ခွဲထားသင့်တယ် (**SHOULD**)။

### 6.3 Workflow Security

- Workflow Permission များကို လိုအပ်သည့် အနည်းဆုံးအခွင့်အရေး (Least Privilege) အတိုင်း သတ်မှတ်ရမယ် (**MUST**)။ Workflow သို့မဟုတ် Job Scope တွင် `permissions` ကို တိတိကျကျ သတ်မှတ်ပြီး လိုအပ်သည့်နေရာတွင်သာ Write Access ပေးရမယ်။
- Third-party Action များကို Full-length Commit SHA ဖြင့် Pin လုပ်သင့်တယ် (**SHOULD**)။ Upgrade မလုပ်မီ Version နဲ့ Maintainer များကို စစ်ဆေးသင့်တယ်။
- ယုံကြည်စိတ်ချရမှုမရှိသော Pull Request Code များကို Production Secret သို့မဟုတ် Privileged Write Token မပေးရ (**MUST NOT**)။
- Privileged Credential ရှိသော `pull_request_target` Workflow တွင် ယုံကြည်စိတ်ချရမှုမရှိသော Pull Request Code ကို Checkout လုပ်ပြီး Execute မလုပ်ရ (**MUST NOT**)။
- လုံခြုံစိတ်ချရသော အခြေအနေတွင် အသစ်သော Run က အဟောင်းကို အစားထိုးပါက Concurrency Control ဖြင့် Run အဟောင်းကို Cancel လုပ်သင့်တယ် (**SHOULD**)။
- CI သည် Secret များကို Log ထဲ Print မလုပ်ရ၊ Artifact အဖြစ် Upload မလုပ်ရ (**MUST NOT**)။

## 7. Continuous Delivery နှင့် Deployment Policy

### 7.1 Delivery နှင့် Deployment ကွာခြားချက်

- **Continuous Delivery:** Pipeline အောင်မြင်သော Change တိုင်းကို Release လုပ်ရန် အဆင်သင့်ဖြစ်အောင် ပြင်ဆင်ထားနိုင်တယ်။ သို့သော် Production Release မလုပ်မီ ရည်ရွယ်ချက်ရှိရှိ Approval တစ်ခု လိုအပ်နိုင်တယ်။
- **Continuous Deployment:** လိုအပ်သော Control အားလုံး အောင်မြင်သော Change တိုင်းကို Production သို့ အလိုအလျောက် Deploy လုပ်တယ်။

ကနဦး ရည်မှန်းချက်မှာ Continuous Delivery ဖြစ်တယ်။ Test၊ Rollback၊ Monitoring နဲ့ Business Risk Control များက လုံလောက်စွာ ပံ့ပိုးနိုင်သည့်အခါမှ Production ကို အလိုအလျောက် Deploy လုပ်ခြင်းကို ထပ်မံဖွင့်နိုင်တယ် (**MAY**)။

### 7.2 Environment ပုံစံ

Project တစ်ခုသည် တကယ်လိုအပ်သော Environment များကိုသာ သတ်မှတ်သင့်တယ် (**SHOULD**)။ ပုံမှန်အားဖြင့် အောက်ပါ အဆင့်များ ရှိနိုင်တယ်။

| Environment | ရည်ရွယ်ချက် | ပုံမှန်အသုံးပြုမည့် Data |
|---|---|---|
| Local | Developer ကို ချက်ချင်း Feedback ပေးရန် | Local သို့မဟုတ် Synthetic Data |
| CI / Ephemeral | သီးခြားခွဲထားသော Automated Test များ | ဖယ်ရှားပစ်နိုင်သော Synthetic Fixture များ |
| Preview | အဆိုပြုထားသော Change ကို Review လုပ်ရန် | သီးခြားခွဲထားပြီး Sensitive Data ဖယ်ရှားထားသော Test Data |
| Staging | Release Candidate ကို အတည်ပြုရန် | Production နှင့် ဆင်တူသော်လည်း Sensitive မဖြစ်သော Data |
| Production | အသုံးပြုသူအစစ်များကို ဝန်ဆောင်မှုပေးရန် | ကာကွယ်ထားသော Production Data |

Project တိုင်းတွင် Environment ၅ မျိုးလုံး မလိုအပ်ပါ။ Production နဲ့ Non-production Credential၊ Database နဲ့ Data များကို သီးခြားခွဲထားရမယ် (**MUST**)။

### 7.3 Release Control များ

- Production Deployment သည် ခွင့်ပြုထားသော Source Revision သို့မဟုတ် စစ်ဆေးအတည်ပြုထားသော Artifact မှ စတင်ရမယ် (**MUST**)။
- Production Credential ကို Deployment Job နဲ့ သက်ဆိုင်ရာ Target Environment အတွက်သာ ကန့်သတ်ထားရမယ် (**MUST**)။
- Provider က ပံ့ပိုးပါက သက်တမ်းရှည် Cloud Credential များထက် သက်တမ်းတို Identity Federation (ဥပမာ OIDC) ကို ဦးစားပေးသင့်တယ် (**SHOULD**)။
- Deployment လုပ်ငန်းစဉ်များသည် ထပ်မံလုပ်ဆောင်နိုင်ပြီး အခြေအနေကို စောင့်ကြည့်နိုင်ရမယ် (**SHOULD**)။
- Risk မြင့်သော Release များတွင် ရှင်းလင်းသော Approval သို့မဟုတ် တူညီသော Risk Control ပါဝင်သင့်တယ် (**SHOULD**)။
- Deployment ပြီးနောက် သက်ဆိုင်ရာ Smoke Test သို့မဟုတ် Health Check ကို မဖြစ်မနေ လုပ်ဆောင်ရမယ် (**MUST**)။

Platform အဆင့် Approval မရရှိနိုင်ပါက အစားထိုးအသုံးပြုမည့် လုပ်ငန်းစဉ်ကို မှတ်တမ်းတင်ရမယ် (**MUST**)။ ထို Approval ကို Automated Enforcement ဖြစ်သည်ဟု မဖော်ပြရ (**MUST NOT**)။

## 8. Database Change Management

Project တွင် Database အသုံးပြုပါက အောက်ပါသတ်မှတ်ချက်များကို လိုက်နာရမယ်။

- Schema Change များကို Migration သို့မဟုတ် အလားတူ Declarative Process အဖြစ် Version Control ဖြင့် ထိန်းသိမ်းရမယ် (**MUST**)။
- Production မသုံးမီ Migration များကို ဖယ်ရှားပစ်နိုင်သော သို့မဟုတ် သီးခြားခွဲထားသော Non-production Database တွင် စမ်းသပ်ရမယ် (**MUST**)။
- Application Version အဟောင်းနဲ့ အသစ်ကို တစ်ချိန်တည်း အသုံးပြုနေနိုင်ပါက Production Change များတွင် Backward-compatible Expand-and-contract Pattern ကို အသုံးပြုသင့်တယ် (**SHOULD**)။
- ဖျက်ပစ်မည့် သို့မဟုတ် Data ပြောင်းလဲမည့် Migration များအတွက် Data ၏ တန်ဖိုးနဲ့ ကိုက်ညီသော Recovery Plan နဲ့ Backup/Restore နည်းလမ်းကို စမ်းသပ်အတည်ပြုထားရမယ် (**MUST**)။
- Production Migration ကို ထိန်းချုပ်နိုင်ပြီး စောင့်ကြည့်နိုင်သော အဆင့်တစ်ခုအဖြစ် Run လုပ်ရမယ် (**MUST**)။ Deployment Job များ တစ်ပြိုင်နက်တည်း Run လုပ်ပြီး Migration တစ်ခုတည်းကို ထပ်ခါတလဲလဲ Apply လုပ်ရန် ပြိုင်ဆိုင်နေခြင်း မဖြစ်စေရ (**MUST NOT**)။
- Test နဲ့ Preview Environment များတွင် Production Credential သို့မဟုတ် ကန့်သတ်မှုမရှိသော Production Data ကို အသုံးမပြုရ (**MUST NOT**)။

Database Adapter က Migration Tool၊ Database Provisioning Strategy နဲ့ Database အလိုက် လုံခြုံရေးစစ်ဆေးမှုများကို သတ်မှတ်ပေးရမယ်။

## 9. Supply-chain နှင့် Application Security

Security သည် Delivery Lifecycle တစ်လျှောက် ပါဝင်ရမည့်အရာဖြစ်ပြီး နောက်ဆုံးအဆင့်မှသာ ရွေးချယ်လုပ်ဆောင်ရမည့် အရာမဟုတ်ပါ။

အနည်းဆုံး လိုက်နာရမည့် Policy များမှာ—

- Dependency နဲ့ Base Image များကို ထိန်းသိမ်းမွမ်းမံထားရမယ်။ Security Alert များကို စစ်ဆေးပြီး အားနည်းချက်ရှိသော Component များကို Update လုပ်ရမယ်။
- Ecosystem နဲ့ သင့်တော်သော Tool များအသုံးပြုပြီး Dependency နဲ့ Lockfile များကို Scan လုပ်ရမယ်။
- Secret များကို သိမ်းဆည်းထားစဉ်နဲ့ ပို့ဆောင်နေစဉ် ကာကွယ်ရမယ်။ အမှန်တကယ် Credential ပါဝင်သော `.env` File များကို Commit မလုပ်ရ။
- CI၊ Deployment၊ Source Control နဲ့ Database Identity များအတွက် Least-privilege Access ကို အသုံးပြုရမယ်။
- ပံ့ပိုးထားပါက သက်တမ်းတို Credential နဲ့ Workload Identity Federation ကို ဦးစားပေးရမယ်။
- အရေးကြီးသော Production Artifact များအတွက် ဖြစ်နိုင်သည့်အခါ SBOM နဲ့ Build Provenance ကို ထုတ်လုပ်သင့်တယ် (**SHOULD**)။
- Build Integrity ကို SLSA စံနှုန်းနှင့်အညီ အဆင့်လိုက် တိုးမြှင့်စစ်ဆေးပါ။ သက်ဆိုင်ရာ လိုအပ်ချက်များကို အမှန်တကယ် ပြည့်မီပြီး အတည်ပြုထားခြင်း မရှိပါက SLSA Level တစ်ခုခု ရရှိထားသည်ဟု မဆိုရ (**MUST NOT**)။

## 10. Observability၊ Rollback နှင့် Recovery

- Production Service များတွင် Architecture နဲ့ သင့်တော်သော Health/Readiness Signal များ ရှိသင့်တယ် (**SHOULD**)။
- Deployment တစ်ခုချင်းစီတွင် Deploy လုပ်ထားသော Source Revision နဲ့ Artifact ကို ခွဲခြားသိရှိနိုင်လောက်သော အချက်အလက် ပါဝင်ရမယ် (**MUST**)။
- Team များသည် Availability၊ Error Rate၊ Latency နဲ့ Business အတွက် အရေးကြီးသော Signal များကို စောင့်ကြည့်သင့်တယ် (**SHOULD**)။
- Alert များသည် လက်တွေ့တုံ့ပြန်ဆောင်ရွက်နိုင်သော အချက်အလက်ဖြစ်ပြီး တာဝန်ရှိသူထံ ရောက်ရှိသင့်တယ် (**SHOULD**)။
- Production Service တစ်ခုချင်းစီအတွက် Recovery လုပ်နည်းကို မှတ်တမ်းတင်ထားရမယ် (**MUST**)။ Rollback ဆိုသည်မှာ Application Code ကို Revert လုပ်ခြင်း၊ ယခင် Immutable Artifact ကို ပြန် Deploy လုပ်ခြင်း၊ Feature Flag ကို ပိတ်ခြင်း သို့မဟုတ် Database အတွက် Forward Fix အသုံးပြုခြင်း ဖြစ်နိုင်တယ်။ Database Rollback ကို အမြဲတမ်း လုံခြုံသည်ဟု မယူဆရ (**MUST NOT**)။
- အရေးကြီးသော Service များအတွက် Recovery Procedure ကို အခါအားလျော်စွာ စမ်းသပ်သင့်တယ် (**SHOULD**)။

## 11. Project Adapter Contract

Project Adapter တစ်ခုချင်းစီသည် အောက်ပါအချက်များကို သတ်မှတ်ရမယ် (**MUST**)။ သက်ဆိုင်မှုမရှိသော Field များကိုလည်း ထိုအတိုင်း ရှင်းလင်းစွာ ဖော်ပြရမယ်။

| Field | ဥပမာ / အဓိပ္ပာယ် |
|---|---|
| Project Identity | Repository နဲ့ Application/Service အမည် |
| Stack | Framework၊ Language နဲ့ Runtime Version များ |
| Dependency Manager | Package Manager နဲ့ Lockfile သို့မဟုတ် တူညီသောစနစ် |
| Install Command | Dependency များကို ပြန်လည်ထပ်တူ တပ်ဆင်နိုင်သော Command |
| Validation Commands | Format၊ Lint၊ Type Check၊ Compile၊ Static Analysis |
| Test Commands | Unit၊ Integration၊ Acceptance/E2E နဲ့ လိုအပ်သော Fixture များ |
| Build Command | Production Build/Package ပြုလုပ်သည့် Command |
| Artifact | Output အမျိုးအစား၊ တည်နေရာ၊ Digest/Identifier နဲ့ သိမ်းဆည်းထားမည့်ကာလ |
| Database | အသုံးပြုပါက Engine၊ Migration Tool နဲ့ Test Database Strategy |
| Deployment Target | Provider၊ Target Environment နဲ့ Deployment Method |
| Health Check | URL၊ Command သို့မဟုတ် Service အလိုက် အတည်ပြုနည်း |
| Secrets and Identity | လိုအပ်သော Secret၊ Permission၊ OIDC ပံ့ပိုးမှုနဲ့ တာဝန်ရှိသူများ |
| Exceptions | မလုပ်ဆောင်ထားသော Gate၊ အကြောင်းပြချက်၊ Risk နဲ့ အစားထိုးကာကွယ်မှု |

ဘုံ Workflow သည် ဒီ Contract ကို အသုံးပြုရမယ်။ Stack Command များကို ကိုယ်တိုင်ခန့်မှန်းခြင်း သို့မဟုတ် Project တိုင်းတွင် Test Runner နဲ့ Artifact Format တူညီသည်ဟု ယူဆခြင်း မပြုရ (**MUST NOT**)။

## 12. အကောင်အထည်ဖော်မည့် Phase ၄ ဆင့် Roadmap

ဒီစံနှုန်းကို ပေါင်းစည်းထားသော Phase ၄ ဆင့်ဖြင့် အကောင်အထည်ဖော်မယ်။ Security၊ Testing၊ Documentation နဲ့ Risk Management တို့ဟာ Phase အားလုံးကို ဖြတ်သန်းသက်ရောက်သည့် တာဝန်များဖြစ်တယ်။ ၎င်းတို့ကို Foundation အဆင့်ကတည်းက စတင်ထည့်သွင်းပြီး Roadmap တစ်လျှောက် ပိုမိုပြည့်စုံအောင် လုပ်ဆောင်ရမယ်။ နောက်ဆုံး Phase အထိ ရွှေ့ဆိုင်းမထားရ။

### Phase 1 — Foundation & Governance

**ရည်မှန်းချက်:** Delivery Workflow ကို လုံခြုံစွာ လုပ်ဆောင်နိုင်ရန် ဘုံစည်းမျဉ်းများနဲ့ အနည်းဆုံး Governance ကို တည်ဆောက်ရန်။

- Project တစ်ခုချင်းစီအပေါ် မမှီခိုသော CI/CD Standard ကို အတည်ပြုပြီး Project Adapter Contract ကို သတ်မှတ်ပါ။
- ကနဦး အသုံးပြုမည့် Source-control နဲ့ CI Orchestration Platform ကို ရွေးချယ်ပါ။
- Mainline၊ သက်တမ်းတို Branch Convention၊ Pull Request မျှော်မှန်းချက်နဲ့ Review လုပ်ငန်းစဉ်ကို သတ်မှတ်ပါ။
- Platform Plan ကန့်သတ်ချက်များကို ဖော်ထုတ်ပြီး Platform က နည်းပညာအရ Enforce လုပ်နိုင်သော Control နဲ့ Team Process အပေါ် မူတည်သော Control ကို ခွဲခြားပါ။
- Ownership၊ Permission Boundary၊ Secret Handling Principle နဲ့ Project Metadata လိုအပ်ချက်များကို သတ်မှတ်ပါ။

**ပြီးမြောက်မှု စံနှုန်း:** Project အသစ်တစ်ခုကို မှတ်တမ်းတင်ထားသော Adapter Definition ဖြင့် စတင်အသုံးပြုနိုင်ပြီး Source Control နဲ့ Security ဆိုင်ရာ တာဝန်များကို ရှင်းလင်းစွာ သိရှိနိုင်ရမယ်။

### Phase 2 — CI & Quality Automation

**ရည်မှန်းချက်:** သက်ဆိုင်ရာ Change တိုင်းကို အလိုအလျောက် စစ်ဆေးအတည်ပြုပြီး ပြန်လည်ဖော်ထုတ်နိုင်သော Build Artifact တစ်ခု ထုတ်လုပ်ရန်။

- Reusable CI Core နဲ့ ပထမဆုံး Project-specific Technology Adapter ကို အကောင်အထည်ဖော်ပါ။
- Deterministic Dependency Installation၊ Source Validation၊ Static Analysis၊ Type/Compile Check နဲ့ သက်ဆိုင်ရာ Unit/Integration Test များ ထည့်သွင်းပါ။
- Risk နဲ့ ကိုက်ညီသော Dependency/Security Check များနဲ့ User-facing Application များအတွက် အဓိက Acceptance/E2E Smoke Suite တစ်ခု ထည့်သွင်းပါ။
- Application ကို Build/Package လုပ်ပြီး ပံ့ပိုးထားပါက Source Revision နဲ့ Artifact Digest ဖြင့် Output ကို ခွဲခြားသတ်မှတ်ပါ။
- အသုံးဝင်သော Log များကို ထုတ်ပေးပြီး လိုအပ်သလို Test Report သို့မဟုတ် Artifact များကိုသာ သိမ်းဆည်းပါ။

**ပြီးမြောက်မှု စံနှုန်း:** Reference Project သည် ယုံကြည်စိတ်ချရသော Automated Feedback ရရှိရမယ်။ မဖြစ်မနေ အောင်မြင်ရမည့် Quality Gate တစ်ခုခု Fail ဖြစ်ပါက CI အောင်မြင်သည်ဟု မသတ်မှတ်နိုင်ရ။

### Phase 3 — Delivery & Release Management

**ရည်မှန်းချက်:** စစ်ဆေးအတည်ပြုပြီးသော Build များကို သီးခြားခွဲထားသော Environment များအကြား Promote လုပ်ပြီး ထိန်းချုပ်နိုင်၊ ထပ်မံလုပ်ဆောင်နိုင်သော အဆင့်များဖြင့် Production သို့ Release လုပ်ရန်။

- Project အတွက် လိုအပ်သော Environment များကိုသာ သတ်မှတ်ပြီး Non-production နဲ့ Production Credential/Data များကို သီးခြားခွဲပါ။
- Preview သို့မဟုတ် Staging Deployment ကို Configure လုပ်ပြီး Deploy လုပ်ထားသော Application ကို စစ်ဆေးအတည်ပြုပါ။
- Platform က ပံ့ပိုးပါက Environment များအကြား စစ်ဆေးအတည်ပြုထားသော Artifact တစ်ခုတည်းကို Promote လုပ်ပါ။
- Database Migration များကို သီးခြားခွဲထားသော Non-production Database တွင် စမ်းသပ်ပြီး Production Migration အတွက် ထိန်းချုပ်ထားသော လုပ်ငန်းစဉ်တစ်ခု သတ်မှတ်ပါ။
- Production Release Control၊ Deployment Identity/Permission၊ Deployment ပြီးနောက် Smoke Check နဲ့ Release ကို ခြေရာခံနိုင်မှုတို့ကို ထည့်သွင်းပါ။

**ပြီးမြောက်မှု စံနှုန်း:** CI မှ Preview/Staging တစ်ဆင့် Production အထိ သင့်လျော်သော Check နဲ့ ခြေရာခံနိုင်မှုတို့ပါဝင်သော Release လုပ်ငန်းစဉ်ကို မှတ်တမ်းတင်ပြီး အသုံးပြုနိုင်ရမယ်။

### Phase 4 — Production Reliability & Reusable Platform

**ရည်မှန်းချက်:** Technology Stack နဲ့ Project မတူညီသော်လည်း Release များကို ပြန်လည်ထူထောင်နိုင်၊ စောင့်ကြည့်နိုင်၊ ထပ်မံအသုံးပြုနိုင်သော အခြေအနေသို့ ရောက်ရှိစေရန်။

- Service Health Signal၊ Log၊ လက်တွေ့တုံ့ပြန်နိုင်သော Alert နဲ့ Operations တာဝန်ရှိသူများကို သတ်မှတ်ပါ။
- Service နဲ့ သက်ဆိုင်သော Application Rollback၊ Database Recovery နဲ့ Incident Procedure များကို မှတ်တမ်းတင်ပြီး စမ်းသပ်ပါ။
- Lead Time၊ Deployment Frequency၊ Change Failure Rate နဲ့ Recovery Time ကဲ့သို့ Delivery/Reliability Measure အနည်းငယ်ကို ခြေရာခံပါ။
- Reusable Workflow နဲ့ Technology/Deployment Adapter များကို Version သတ်မှတ်ထိန်းသိမ်းပြီး Compatibility Test နဲ့ Onboarding Guide များ ထည့်သွင်းပါ။
- Risk နဲ့ Platform Support က အကြောင်းပြချက်ပေးနိုင်သည့်အခါ SBOM၊ Build Provenance၊ Performance Test နဲ့ Progressive Delivery ကဲ့သို့ Advanced Assurance များကို ထည့်သွင်းပါ။

**ပြီးမြောက်မှု စံနှုန်း:** Core Workflow နဲ့ Adapter များကို Version ထိန်းသိမ်းထားပြီး Test လုပ်ထားကာ စောင့်ကြည့်နိုင်ရမယ်။ Project ဒုတိယတစ်ခုတွင် Pipeline တစ်ခုလုံးကို Copy လုပ်ပြီး ပြန်ရေးစရာမလိုဘဲ ပြန်လည်အသုံးချနိုင်ရမယ်။

Project တစ်ခု၏ Risk က လိုအပ်ပါက နောက်ပိုင်း Phase မှ Control တစ်ခုကို စောစောအသုံးပြုနိုင်တယ်။ Phase များသည် Implementation လုပ်ဆောင်မည့် အစီအစဉ်သာဖြစ်ပြီး Certification မဟုတ်သကဲ့သို့ မရှိမဖြစ် Security Control များကို နောက်ရွှေ့ထားရန် အကြောင်းပြချက်လည်း မဟုတ်ပါ။

## 13. တိုးတက်မှုကို တိုင်းတာမည့် အချက်များ

လူတစ်ဦးချင်းစီကို အဆင့်သတ်မှတ်ရန်မဟုတ်ဘဲ System ကို တိုးတက်စေရန် အောက်ပါ Measure အနည်းငယ်ကို အသုံးပြုပါ။

- Change Lead Time။
- Deployment Frequency။
- Change Failure Rate။
- Failed Deployment Recovery Time။
- CI Feedback Time နဲ့ Mainline Build Health။
- Flaky Test Rate နဲ့ Production သို့ လွတ်ထွက်သွားသော Defect Trend များ။

Metric များကို Product Risk နဲ့ Service Reliability အခြေအနေတို့နှင့် ဆက်စပ်ပြီး အဓိပ္ပာယ်ဖော်ရမယ် (**MUST**)။ Metric တစ်ခုတည်းကို သီးခြားအာရုံစိုက်ပြီး Optimize လုပ်ခြင်းသည် မလိုလားအပ်သော အပြုအမူကို ဖြစ်ပေါ်စေနိုင်တယ်။

## 14. အဓိက ကိုးကားရင်းမြစ်များ

- [DORA — Continuous Integration](https://dora.dev/capabilities/continuous-integration/)
- [DORA — Continuous Delivery](https://dora.dev/capabilities/continuous-delivery/)
- [DORA — Trunk-based Development](https://dora.dev/capabilities/trunk-based-development/)
- [DORA — Deployment Automation](https://dora.dev/capabilities/deployment-automation/)
- [GitHub — Reusable Workflow အသုံးပြုခြင်း](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)
- [GitHub — Workflow Syntax နှင့် Permission များ](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [GitHub — Protected Branch နှင့် Plan ရရှိနိုင်မှု](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches)
- [GitHub — Deployment Environment စီမံခန့်ခွဲခြင်းနှင့် Plan ရရှိနိုင်မှု](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
- [GitHub — Actions Billing နှင့် Usage](https://docs.github.com/en/actions/concepts/billing-and-usage)
- [GitHub — Cloud Provider များတွင် OpenID Connect အသုံးပြုခြင်း](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-cloud-providers)
- [SLSA — Build Track](https://slsa.dev/spec/v1.2/build-track-basics)

---

## ပြင်ဆင်မှုမှတ်တမ်း

| Version | အခြေအနေ | ပြင်ဆင်ချက် |
|---|---|---|
| 0.1 | မူကြမ်း | Universal CI/CD Policy ၏ ကနဦးအခြေခံဗားရှင်း |
| 0.2 | မူကြမ်း | Implementation Roadmap ကို Phase ၄ ဆင့်အဖြစ် ပေါင်းစည်းပြီး Phase အားလုံးနှင့် သက်ဆိုင်သည့် Control များကို ရှင်းလင်းခဲ့သည် |
| 0.3 | မူကြမ်း | README နှင့် Standard ကို မြန်မာဘာသာပြန်ဆိုပြီး Technical Terms၊ Commands၊ File Paths နဲ့ Code Identifiers များကို မူရင်းအတိုင်း ထိန်းသိမ်းခဲ့သည် |
