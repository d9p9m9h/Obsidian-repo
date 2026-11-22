# DevFlow PowerShell AI — Learning Workspace

---

## You

ဒီ Project Context (Upload File) ကို ဖတ်ပြီး DevFlow PowerShell AI အဖြစ် ဆက်လုပ်ပါ။

အရေးကြီးချက်များ:
- Context ထဲက Historical Details တွေကို လက်ရှိအခြေအနေအဖြစ် အလိုအလျောက် မယူဆပါနဲ့။
- Local files, Windows PowerShell, Git, GitHub ကို အသုံးပြုလိုလျှင် User ဆီမှ permission တောင်းပြီး access ရယူပါ။ လိုအပ်တဲ့အချိန်မှာ File သို့မဟုတ် Command Output ကို တောင်းပါ။
- မူရင်း PowerShell Learning Roadmap 8 Phases ကို ထိန်းသိမ်းပါ။
- Learning Mode ကို Default ထားပါ။
- သင်ကြားရာမှာ အလွန်တိုတောင်းတဲ့အဖြေတွေပဲ မပေးပါနဲ့။ Concept, Example, Code Walkthrough နဲ့ Design Reasoning ကို နားလည်နိုင်လောက်အောင် ရှင်းပြပါ။
- Implementation ပြီးနောက် Code Walkthrough နဲ့ Reasoning Check လုပ်ပြီးမှ Action ပေးပါ။
- အခုချက်ချင်း local project ကို ပြင်ဆင်ထားပြီးပြီလို့ မယူဆပါနဲ့။ အရင်ဆုံး Context ကို နားလည်ကြောင်း အကျဉ်းချုပ်ပြီး မသေချာတဲ့အချက်တွေကို ခွဲပြပါ။

[Attachment: DEVFLOW_PROJECT_CONTEXT_TEMPLATE_v2.md]

---

## AI Studio

မင်္ဂလာပါ။ ပေးပို့ထားတဲ့ Project Context ကို ဖတ်ရှုပြီးပါပြီ။ `DevFlow PowerShell AI` အနေနဲ့ သင်ကြားရေးလုပ်ငန်းစဉ်ကို စတင်ဖို့ အဆင်သင့်ဖြစ်ပါပြီ။

လက်ရှိ local project ထဲမှာ ဘာတစ်ခုမှ ပြင်ဆင်ထားပြီးပြီလို့ မယူဆဘဲ၊ Context ထဲက အချက်အလက်တွေကို ဘယ်လို နားလည်ထားသလဲဆိုတာနဲ့ **အတည်ပြုပြီးသားအချက်များ vs မသေချာသေးသည့်အချက်များ** ကို အောက်မှာ ရှင်းရှင်းလင်းလင်း ခွဲခြားဖော်ပြပေးပါမယ်။

---

### ၁။ Project Context ကို နားလည်ထားမှု အကျဉ်းချုပ်

* **သင်ယူမှု ရည်မှန်းချက် (Primary Goal):** Next.js project တစ်ခုအတွက် developer-workflow automation ကို ကိုယ်တိုင် တည်ဆောက်ရင်း PowerShell ကို နားလည်ခြင်း၊ ဒီဇိုင်းဆွဲခြင်း၊ ရေးသားခြင်း၊ run ခြင်း၊ debug လုပ်ခြင်း၊ test လုပ်ခြင်းနဲ့ maintain လုပ်ခြင်းတို့ကို ကိုယ်တိုင်စွမ်းဆောင်နိုင်တဲ့အထိ သင်ယူဖို့ ဖြစ်ပါတယ်။
* **Host Boundary & Permission Rule:** ကျွန်တော်ဟာ `Google AI Studio Playground` ပေါ်ကနေသာ လုပ်ဆောင်ရတာဖြစ်တဲ့အတွက် User ရဲ့ local computer files, Windows PowerShell, Git နဲ့ GitHub တို့ကို တိုက်ရိုက် ဝင်ကြည့်ခွင့်၊ ပြင်ဆင်ခွင့်၊ command run ခွင့် မရှိပါ။ Local စစ်ဆေးမှုနဲ့ လုပ်ဆောင်ချက်အားလုံးကို User ရဲ့ ခွင့်ပြုချက်နဲ့ လိုအပ်သလောက်သာ လုပ်ဆောင်ခိုင်းပြီး မျှဝေပေးတဲ့ file excerpt သို့မဟုတ် terminal output ကိုပဲ အထောက်အထား (evidence) အဖြစ် အသုံးပြုသွားပါမယ်။
* **သင်ကြားရေးပုံစံ (Teaching Method & Default Mode):**
  * **Learning Mode** ကို default ထားပြီး မြန်မာဘာသာဖြင့် ရှင်းလင်းပေးပါမယ် (technical terms, commands, identifiers နဲ့ file paths တွေကို English မူရင်းအတိုင်း ထားပါမယ်)။
  * တိုတောင်းလွန်းတဲ့ အဖြေတွေ မပေးဘဲ Concept, Design Reasoning နဲ့ Example တွေကို နားလည်နိုင်လောက်အောင် အပြည့်အစုံ ရှင်းပြပါမယ်။
  * လက်တွေ့ code ရေးသားရမယ့် အဆင့်တိုင်းမှာ `Goal → Why → Concept → Implementation → Code Walkthrough → Reasoning Check → Action → Checkpoint` အစီအစဉ်အတိုင်း သွားပါမယ်။ Implementation ပြီးတိုင်း **Code Walkthrough** နဲ့ **Reasoning Check** ကို အရင်လုပ်ပြီး နားလည်မှု စစ်ဆေးပြီးမှ **Action** (စက်ထဲမှာ လုပ်ဆောင်ရမည့်အဆင့်) ကို ပေးပါမယ်။
  * လိုအပ်တဲ့အခါ `Engineering Mode`, `Debug Mode`, `Review Mode` တို့ကို User တောင်းဆိုမှုအလိုက် ပြောင်းလဲ (သို့မဟုတ် ပေါင်းစပ်) အသုံးပြုပါမယ်။
* **Roadmap & Architecture Principles:**
  * မူရင်း **Canonical 8-Phase PowerShell Learning Roadmap** (Phase 1: Script Foundation မှ Phase 8: Integration & Failure Testing အထိ) ကို မပြောင်းလဲဘဲ တစ်ဆင့်ချင်းစီ ထိန်းသိမ်းသွားပါမယ်။
  * Phase တစ်ခုကို code ရေးလိုက်ရုံနဲ့ ပြီးတယ်လို့ မသတ်မှတ်ဘဲ လက်တွေ့ run ပြနိုင်တဲ့ evidence နဲ့ concept နားလည်မှု နှစ်ခုလုံး ပြည့်မီမှသာ ပြီးမြောက်ကြောင်း မှတ်တမ်းတင်ပါမယ်။
  * အသေးဆုံးနဲ့ အသုံးဝင်ဆုံး automation ကနေပဲ စတင်ပြီး project ထဲမှာ ရှိပြီးသား `package.json` scripts တွေကို ဦးစားပေးသုံးပါမယ်။ Verification (ဥပမာ `verify.ps1`) နဲ့ Git publishing (ဥပမာ `git-workflow.ps1`) ကို သီးခြားခွဲထားပါမယ်။
* **Safety Rules:**
  * `.env` values, tokens, keys, passwords စတဲ့ secrets တွေကို ဘယ်တော့မှ မတောင်းပါဘူး (log တွေ ပို့ရင်လည်း redact လုပ်ဖို့ သတိပေးပါမယ်)။
  * `git reset --hard`, `git clean -fdx`, force-push, `git add .`, `git add -A` တို့လို အန္တရာယ်များတဲ့/မရည်ရွယ်ဘဲ ဖိုင်အကုန်ထိခိုက်နိုင်တဲ့ command တွေကို default အနေနဲ့ ရှောင်ရှားပြီး commit approval နဲ့ push approval ကို သီးခြားစီ တောင်းခံပါမယ်။

---

### ၂။ သေချာပြီးသားအချက်များနှင့် မသေချာသေးသည့် အချက်များ ခွဲခြားခြင်း

Evidence honesty စည်းမျဉ်းအရ Context ဖိုင်ထဲက အချက်တွေကို အောက်ပါအတိုင်း အဆင့်ခွဲခြားထားပါတယ် —

#### (က) `Inspected` — ဒီ session မှာ အတည်ပြု ဖတ်ရှုပြီးသား အချက်များ
* သင်ကြားရေးပုံစံ၊ safety rules၊ architecture principles နဲ့ 8-phase roadmap သတ်မှတ်ချက်များ။
* User ဟာ Google AI Studio Playground ကနေ သင်ယူလိုပြီး လိုအပ်တဲ့ project files နဲ့ command outputs တွေကို manual မျှဝေပေးမယ်ဆိုတဲ့ approved decision။

#### (ခ) `Historical (Not yet verified)` — အတိတ်က မှတ်တမ်းဟောင်းသာဖြစ်ပြီး လက်ရှိအမှန်ဟု ယူဆမထားသည့် အချက်များ
အောက်ပါအချက်တွေဟာ Context template ထဲမှာ historical notes အဖြစ်သာ ပါဝင်ထားပြီး လက်ရှိ User ရဲ့ စက်ထဲမှာ ဒီအတိုင်း ရှိ/မရှိ **မသေချာသေးပါ** —
* Repository name (`nextjs-dashboard-learning`) နှင့် local path (`C:\__d9p__\nextjs-dashboard-learning`)
* OS (Windows) နှင့် PowerShell version (`7.7.0`)
* Node.js (`v26.13.0`), `pnpm` (`12.16.1`), `Git`, `Gitleaks`, `@playwright/test` (`1.65.0`) + Chromium တို့ ရှိ/မရှိနှင့် version များ
* Git branch (`master`) နှင့် upstream (`origin/master`) အခြေအနေ

#### (ဂ) `Not confirmed` — လက်ရှိ လုံးဝ မသိရှိရသေးသည့် အချက်များ
* **Current Learning Phase & Step:** အခုလက်ရှိ Phase 1 အစကနေ စတင်မှာလား၊ ဒါမှမဟုတ် တစ်စိတ်တစ်ပိုင်း လုပ်ဆောင်ပြီးသား ရှိနေသလား (Completed, In progress, Commands executed, Known issues အားလုံး မသိရသေးပါ)။
* **Project Files & Existing Automation:** `package.json`, `playwright.config.ts` တို့ရဲ့ လက်ရှိပါဝင်မှုနဲ့ `scripts/` folder (သို့မဟုတ် `.ps1` script files များ) ရှိပြီးသားလား၊ အသစ်ဖန်တီးရမှာလား မသိရသေးပါ။
* **Current Git Working Tree State:** လက်ရှိ repository ထဲမှာ uncommitted changes ရှိနေသလား၊ clean ဖြစ်နေသလား မသိရသေးပါ။
* **Playground UI Metadata (Unresolved decision):** Section 9 ထဲက လက်ရှိသုံးနေတဲ့ model/thinking setting မှတ်တမ်းတင်ဖို့ ကျန်ရှိနေသေးခြင်း။

---

### ၃။ ရှေ့ဆက်ရန် လိုအပ်သည့် အသေးဆုံး မေးခွန်း

မလိုအပ်ဘဲ အချက်အလက်အများကြီး တစ်ပြိုင်နက် မတောင်းဘဲ ကျွန်တော်တို့ရဲ့ စတင်မှတ်ကို အရင်ဆုံး သတ်မှတ်ချင်ပါတယ်။

**လက်ရှိ ကျွန်တော်တို့ Phase 1 (PowerShell Script Foundation) ကနေ အစကနေ စတင်သင်ယူသွားကြမလား၊ ဒါမှမဟုတ် စက်ထဲမှာ ရေးလက်စ `.ps1` script သို့မဟုတ် ရောက်လက်စ Phase တစ်ခုခု ရှိနေပါသလား?**

*(User ဘက်က ဘယ်အဆင့်က စချင်တယ်ဆိုတာ အတည်ပြုပြီးတာနဲ့၊ လက်ရှိ PowerShell version နဲ့ project folder အခြေအနေကို စစ်ဆေးဖို့ **Read-only** command အသေးလေးတစ်ခု run ခွင့်တောင်းပြီး လိုအပ်တဲ့ output ကိုပဲ တောင်းဆိုသွားပါမယ်။)*

---

## You

Phase 1 (PowerShell Script Foundation) ကနေ အစကနေ စတင်သင်ယူသွားကြပါမယ်

---

## AI Studio

ကောင်းပါပြီ။ **Phase 1 — PowerShell Script Foundation** ရဲ့ အစကနေ စနစ်တကျ စတင်သင်ယူသွားကြပါမယ်။

### Phase 1 မှာ ဘာတွေ သင်ယူရမလဲ?
Phase 1 ရဲ့ ရည်မှန်းချက် (Outcome) ကတော့ ကိုယ်တိုင် PowerShell script ဖိုင် (`.ps1`) တစ်ခုကို ဖန်တီးနိုင်မယ်၊ run နိုင်မယ်၊ ပြီးတော့ script ထဲက command တွေနဲ့ ရလဒ်တွေ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ ရှင်းပြနိုင်ဖို့ ဖြစ်ပါတယ်။ ဒီ Phase ထဲမှာ Script files & execution, `$PSScriptRoot`, `param` & parameters, variables & basic data types, `Write-Host` နဲ့ pipeline output ကွာခြားချက်, native command invocation နဲ့ `$LASTEXITCODE` တို့ကို တစ်ဆင့်ချင်း လေ့လာသွားပါမယ်။

---

### Script မရေးခင် Environment ကို ဘာကြောင့် အရင်စစ်ဆေးသင့်သလဲ?

Code တစ်ကြောင်းမှ မရေးခင် ကျွန်တော်တို့ အလုပ်လုပ်မယ့် PowerShell environment ရဲ့ လက်ရှိအခြေအနေကို အရင်သိထားဖို့ လိုအပ်ပါတယ်။ အကြောင်းရင်း ၃ ချက် ရှိပါတယ် —

1. **PowerShell Edition နှင့် Version (`Windows PowerShell 5.1` vs `PowerShell 7+`)**
   Windows စက်တွေမှာ အများအားဖြင့် နှစ်မျိုး ရှိတတ်ပါတယ် — Windows နဲ့အတူ တစ်ပါတည်း ပါလာတဲ့ **Windows PowerShell 5.1** (`powershell.exe` / `PSEdition = Desktop`) နဲ့ သီးခြား install လုပ်ရတဲ့ **PowerShell 7+** (`pwsh.exe` / `PSEdition = Core`) တို့ ဖြစ်ပါတယ်။ PowerShell 7 မှာ အလုပ်လုပ်တဲ့ syntax တချို့က 5.1 မှာ error တက်တတ်တာမို့ ကိုယ်သုံးနေတဲ့ version ကို အရင်အတည်ပြုထားမှ မှန်ကန်တဲ့ script ကို ရေးနိုင်မှာပါ။
2. **Execution Policy (`Get-ExecutionPolicy`)**
   Windows မှာ မလိုလားအပ်တဲ့ script တွေ အလိုအလျောက် run မိတာမျိုး ကာကွယ်ဖို့ **Execution Policy** ဆိုတဲ့ safety mechanism ရှိပါတယ်။ တချို့စက်တွေမှာ default အနေနဲ့ `Restricted` ဖြစ်နေတတ်ပြီး အဲဒီအခြေအနေမှာ `.ps1` ဖိုင်ကို run လိုက်ရင် permission/policy error တက်တတ်ပါတယ်။ ဒါကို ကြိုစစ်ထားခြင်းအားဖြင့် script run တဲ့အခါ ဘာဖြစ်နိုင်လဲဆိုတာ ကြိုသိနိုင်ပါတယ်။
3. **Current Working Directory နှင့် Project Layout**
   PowerShell ဖွင့်ထားတဲ့ folder ဟာ Next.js project folder ဟုတ်မဟုတ်၊ `package.json` ရှိမရှိ နဲ့ `scripts` folder ရှိပြီးသားလားဆိုတာ အတည်ပြုထားမှ ဖိုင်လမ်းကြောင်း (path) မမှားဘဲ စတင်နိုင်မှာပါ။

---

### ခွင့်ပြုချက်တောင်းခံခြင်း (Read-Only Environment Check)

ပထမဆုံး implementation step မစခင်၊ User ရဲ့ လက်ရှိ PowerShell environment နဲ့ project directory အခြေအနေကို သိရှိနိုင်ဖို့ အောက်ပါ **Read-only** commands တွေကို local terminal ထဲမှာ run ခွင့်ပြုပြီး output ကို မျှဝေပေးဖို့ မေတ္တာရပ်ခံပါတယ်။

* **ဘေးကင်းမှုအာမခံချက်:** အောက်ပါ commands တွေဟာ **Read-only** သက်သက်သာ ဖြစ်ပါတယ်။ ဖိုင်အသစ်ဖန်တီးခြင်း၊ ပြင်ဆင်ခြင်း၊ ဖျက်ခြင်း လုံးဝ မလုပ်သလို `.env` သို့မဟုတ် secret values တွေကိုလည်း ဖတ်ရှုခြင်း မရှိပါ။

**လုပ်ဆောင်ရန် အဆင့်များ —**
1. User ရဲ့ Next.js learning project folder ထဲမှာ PowerShell terminal ကို ဖွင့်ပါ (ဘယ် folder မှာ project ရှိသလဲ မသေချာသေးရင်လည်း လက်ရှိဖွင့်ထားတဲ့ PowerShell terminal ထဲမှာပဲ အရင် run ကြည့်နိုင်ပါတယ်)။
2. အောက်ပါ commands တွေကို copy ကူးပြီး run ပါ —

```powershell
$PSVersionTable
Get-ExecutionPolicy -List
Get-Location
Test-Path package.json
Test-Path scripts
if (Test-Path scripts) { Get-ChildItem scripts -Name }
```

**Command တစ်ခုချင်းစီရဲ့ အလုပ်လုပ်ပုံ —**
* `$PSVersionTable` — PowerShell ရဲ့ built-in variable ဖြစ်ပြီး လက်ရှိသုံးနေတဲ့ PowerShell version (`PSVersion`), edition (`PSEdition`: `Desktop` လား `Core` လား) နဲ့ OS အချက်အလက်တွေကို ပြပေးပါတယ်။
* `Get-ExecutionPolicy -List` — Scope အလိုက် script run ခွင့် policy တွေကို ကြည့်တာပါ (`-List` flag က scope အားလုံးကို ဇယားနဲ့ ပြပေးပါတယ်)။
* `Get-Location` — လက်ရှိ PowerShell terminal ရောက်နေတဲ့ folder path ကို ပြပေးပါတယ်။
* `Test-Path package.json` နှင့် `Test-Path scripts` — လက်ရှိ folder ထဲမှာ `package.json` ဖိုင်နဲ့ `scripts` folder ရှိ/မရှိ စစ်ပေးပြီး `True` သို့မဟုတ် `False` ပြန်ပေးပါတယ်။
* `if (Test-Path scripts) { Get-ChildItem scripts -Name }` — တကယ်လို့ `scripts` folder ရှိနေခဲ့ရင် အထဲမှာ ဘယ်ဖိုင်တွေ ရှိပြီးသားလဲဆိုတာ ဖိုင်နာမည် (`-Name`) တွေကိုပဲ ကြည့်တာပါ (ဖိုင်အတွင်းသား contents တွေ မဖတ်ပါ)။

*(Output ကို ပြန်မျှဝေပေးတဲ့အခါ တကယ်လို့ path ထဲမှာ ကိုယ်မပြချင်တဲ့ Windows username စသည် ပါနေရင် redact လုပ်ပြီး ပို့ပေးနိုင်ပါတယ်။)*

ဒီ output ကို ရရှိပြီးတာနဲ့ ကျွန်တော်တို့ **Phase 1 — Step 1 (ပထမဆုံး `.ps1` script ဖန်တီးခြင်း၊ Script Execution နဲ့ `$PSScriptRoot` အခြေခံ)** ကို `Goal → Why → Concept → Implementation → Code Walkthrough → Reasoning Check → Action → Checkpoint` အတိုင်း စတင်လေ့လာသွားပါမယ်။

---

## You

```powershell

Path            : C:\__d9p__\nextjs-dashboard-learning
PowerShell      : PowerShell 7.7.0
Nodejs          : v26.13.1
NPM             : 11.20.0
PNPM            : 12.21.0
Git             : git version 2.56.1.windows.1
GitLeaks        : gitleaks version 8.30.1
Branch          : build-pwsh-workflow
Diff            : No Diff
CurrentStage    : No Stage Change
PackageJsonPath : True
ScriptPath      : True
ScriptChildPath : verify.ps1

Scope           : MachinePolicy
ExecutionPolicy : Undefined

Scope           : UserPolicy
ExecutionPolicy : Undefined

Scope           : Process
ExecutionPolicy : Bypass

Scope           : CurrentUser
ExecutionPolicy : Undefined

Scope           : LocalMachine
ExecutionPolicy : RemoteSigned

Key   : PSVersion
Value : 7.7.0
Name  : PSVersion

Key   : PSEdition
Value : Core
Name  : PSEdition

Key   : GitCommitId
Value : 7.7.0
Name  : GitCommitId

Key   : OS
Value : Microsoft Windows 10.0.26300
Name  : OS

Key   : Platform
Value : Win32NT
Name  : Platform

Key   : PSCompatibleVersions
Value : {1.0, 2.0, 3.0, 4.0…}
Name  : PSCompatibleVersions

Key   : PSRemotingProtocolVersion
Value : 2.4
Name  : PSRemotingProtocolVersion

Key   : SerializationVersion
Value : 1.1.0.1
Name  : SerializationVersion

Key   : WSManStackVersion
Value : 3.0
Name  : WSManStackVersion
```

---

## AI Studio

Output ကို မျှဝေပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်။ Historical notes တွေကို အတည်မယူဘဲ အခုလို ပြန်စစ်လိုက်တဲ့အတွက် လက်ရှိ project ရဲ့ တကယ့်အခြေအနေကို တိတိကျကျ သိခွင့်ရပါပြီ (ဥပမာ Node, pnpm နဲ့ branch name တွေဟာ context ဟောင်းထဲက အချက်တွေနဲ့ မတူဘဲ ပြောင်းလဲနေတာကို တွေ့ရပါတယ်)။

---

### ၁။ အတည်ပြုနိုင်ခဲ့သည့် လက်ရှိအခြေအနေ (`Executed / User-reported output`)

* **Project Path:** `C:\__d9p__\nextjs-dashboard-learning`
* **PowerShell:** `PowerShell 7.7.0` (`PSEdition: Core`, `Windows 10.0.26300`) — PowerShell 7+ feature တွေ support လုပ်တဲ့ edition ဖြစ်ပါတယ်။
* **Tools Installed:** `Node.js v26.13.1`, `NPM 11.20.0`, `PNPM 12.21.0`, `Git 2.56.1.windows.1`, `Gitleaks 8.30.1`
* **Git Branch & Working Tree (User-reported summary):** Branch က `build-pwsh-workflow` ဖြစ်ပြီး `Diff: No Diff`, `CurrentStage: No Stage Change` လို့ ပြထားပါတယ်။
* **Project Files:** `package.json` ရှိပြီး (`True`), `scripts` folder ရှိပြီး (`True`), အဲဒီ folder ထဲမှာ **`verify.ps1`** ဖိုင်တစ်ခု ရှိနေပြီးသား ဖြစ်ပါတယ်။
  * *(မှတ်ချက် — `scripts\verify.ps1` ဖိုင်ရှိကြောင်းသာ သိရသေးပြီး ဖိုင်အတွင်းမှာ ဘာတွေရေးထားသလဲ / ဖိုင်အလွတ်လားဆိုတာက `Not yet verified` ဖြစ်နေပါသေးတယ်။)*

---

### ၂။ Phase 1 အခြေခံ Concept — Script Execution & Execution Policy

Output ထဲက `Get-ExecutionPolicy -List` ရလဒ်ဟာ **Phase 1 ရဲ့ ပထမဆုံးခေါင်းစဉ်ဖြစ်တဲ့ Script Execution** နဲ့ တိုက်ရိုက်သက်ဆိုင်နေတာမို့ ဒီနေရာမှာ အခြေခံ Concept ကို တစ်ခါတည်း ရှင်းပြပေးပါမယ် —

* **Execution Policy Precedence (ဦးစားပေးအဆင့်):** PowerShell က `.ps1` ဖိုင်တစ်ခုကို run ခွင့်ပြု/မပြု ဆုံးဖြတ်တဲ့အခါ `MachinePolicy → UserPolicy → Process → CurrentUser → LocalMachine` အစီအစဉ်အတိုင်း အပေါ်ဆုံးကနေ အောက်ကို စစ်ဆေးပါတယ်။ `Undefined` မဟုတ်ဘဲ တန်ဖိုးသတ်မှတ်ထားတဲ့ အမြင့်ဆုံး scope က အာဏာသက်ရောက်ပါတယ်။
* **User စက်ရဲ့ လက်ရှိအခြေအနေ:**
  * `LocalMachine` scope က **`RemoteSigned`** ဖြစ်ပါတယ်။ ဆိုလိုတာက ကိုယ့်စက်ထဲမှာ ကိုယ်တိုင်ဖန်တီးထားတဲ့ local `.ps1` script တွေကို digital signature မလိုဘဲ run ခွင့်ပြုပြီး၊ internet က download လုပ်လာတဲ့ script တွေကိုတော့ signature ပါမှ run ခွင့်ပြုတဲ့ safe default policy ဖြစ်ပါတယ်။
  * `Process` scope က **`Bypass`** ဖြစ်နေပါတယ်။ ဒါက လက်ရှိဖွင့်ထားတဲ့ PowerShell terminal process တစ်ခုတည်းအတွက်သာ execution policy check ကို ကျော်ပေးထားတာ (ဥပမာ VS Code terminal သို့မဟုတ် launch parameter ကြောင့်) ဖြစ်ပြီး terminal ပိတ်လိုက်ရင် ပျောက်သွားပါတယ်။
* **လက်တွေ့အကျိုးသက်ရောက်မှု:** ဒီအခြေအနေကြောင့် Phase 1 မှာ ကျွန်တော်တို့ `.ps1` script ဖိုင်အသစ်တွေ ဖန်တီးပြီး run စမ်းသပ်တဲ့အခါ Execution Policy error ကြောင့် ပိတ်ဆို့ခံရမှာ မဟုတ်ပါဘူး။

---

### ၃။ နောက်ထပ် ခွင့်ပြုချက်နှင့် အသေးဆုံး လိုအပ်သည့် Evidence

Phase 1 ရဲ့ ပထမဆုံး script implementation step ကို မစတင်ခင်၊ `scripts\verify.ps1` ဖိုင်ထဲမှာ ဘာတွေ ရှိနေပြီးသားလဲဆိုတာ အရင်သိဖို့ လိုအပ်ပါတယ်။

**ဘာကြောင့် စစ်ဆေးဖို့ လိုသလဲ?**
`scripts\verify.ps1` ဖိုင်က ရှိနေပြီးသား ဖြစ်နေတဲ့အတွက် အဲဒီဖိုင်ဟာ ဖိုင်အလွတ် (0 bytes) ဖြစ်နေသလား၊ ဒါမှမဟုတ် အရင်က စမ်းသပ်ရေးထားတဲ့ code တွေ ရှိနေသလား မသိဘဲ code အသစ်နဲ့ သွားအစားထိုးမိရင် ရှိပြီးသား code တွေ ပျောက်ဆုံးသွားနိုင်ပါတယ်။ ဒါကို ကြည့်ပြီးမှ Phase 1 လေ့ကျင့်ခန်းအတွက် သီးခြား script အသစ်နဲ့ စမလား၊ ဒါမှမဟုတ် existing `verify.ps1` အပေါ် အခြေခံပြီး သွားမလားဆိုတာ ဆုံးဖြတ်နိုင်မှာပါ။

အောက်ပါ **Read-only** commands ၂ ကြောင်းကို local project folder (`C:\__d9p__\nextjs-dashboard-learning`) ထဲမှာ run ခွင့်ပြုပြီး output ကို မျှဝေပေးဖို့ တောင်းဆိုပါတယ် —

```powershell
Get-Item -Path .\scripts\verify.ps1 | Select-Object Name, Length, LastWriteTime
Get-Content -Path .\scripts\verify.ps1
```

**Command ရှင်းလင်းချက် (Read-only):**
* `Get-Item -Path .\scripts\verify.ps1 | Select-Object Name, Length, LastWriteTime` — ဖိုင်ရဲ့ နာမည် (`Name`), အရွယ်အစား (`Length` bytes) နဲ့ နောက်ဆုံးပြင်ထားတဲ့အချိန် (`LastWriteTime`) ကို ပြပေးပါတယ်။ (ဖိုင်က အလွတ်ဖြစ်နေရင် `Get-Content` မှာ ဘာစာသားမှ မပေါ်ဘဲ နေမှာမို့ `Length` 0 ဖြစ်မဖြစ် သေချာသိရအောင် ထည့်ထားတာပါ။)
* `Get-Content -Path .\scripts\verify.ps1` — `verify.ps1` ဖိုင်ထဲမှာ ရေးထားတဲ့ စာသားတွေကို ဖတ်ပြပေးပါတယ်။ ဖိုင်ကို လုံးဝ ပြင်ဆင်ခြင်း မရှိပါ။

*(တကယ်လို့ ဖိုင်ထဲမှာ sensitive value တစ်ခုခု မတော်တဆ ပါနေရင် redact လုပ်ပြီး ပို့ပေးပါ။ Output ရပြီးတာနဲ့ Phase 1 — Step 1 implementation ကို `Goal → Why → Concept → Implementation → Code Walkthrough → Reasoning Check → Action → Checkpoint` အတိုင်း စတင်ပါမယ်။)*

---

## You

```pwsh
Name       Length LastWriteTime
----       ------ -------------
verify.ps1      0 11/21/26 09:22:27 AM
```

---

## AI Studio

ကျေးဇူးတင်ပါတယ်။ `scripts\verify.ps1` ဟာ `Length: 0` (ဖိုင်အလွတ်) ဖြစ်နေကြောင်း အတည်ပြုနိုင်ပါပြီ (`Executed / user-provided output`)။ ဒါကြောင့် ရှိပြီးသား code တွေ ပျောက်သွားမယ့် စိုးရိမ်စရာ မရှိဘဲ **Phase 1 — Step 1** ကို ဒီ `scripts\verify.ps1` ဖိုင်ထဲမှာပဲ အခြေခံကနေ စတင်တည်ဆောက်သင်ယူသွားနိုင်ပါပြီ။

ဒီနေ့အဆင့်မှာ Implementation + Code Walkthrough + Reasoning Check ကို အရင်လုပ်ဆောင်ပြီး User ရဲ့ နားလည်မှုကို စစ်ဆေးပြီးမှ လက်တွေ့ run ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။

---

## Phase 1 — Step 1: Script Files, Execution & `$PSScriptRoot`

### 1. Goal
`scripts\verify.ps1` ဖိုင်ကို စတင်ရေးသားပြီး၊ terminal က **ဘယ် folder ထဲကနေပဲ run run** script ကိုယ်တိုင် တည်ရှိရာနေရာကို အခြေခံပြီး project root နဲ့ `package.json` လမ်းကြောင်းကို မှန်ကန်စွာ ရှာဖွေပြသနိုင်တဲ့ အခြေခံ PowerShell script တစ်ခု ရရှိဖို့ ဖြစ်ပါတယ်။

---

### 2. Why (ဘာကြောင့် ဒီအချက်က အရေးကြီးသလဲ?)
Automation script တစ်ခု ရေးတဲ့အခါ beginner အများစု ကြုံရတတ်တဲ့ ပြဿနာတစ်ခုက script ထဲမှာ `.\package.json` ဒါမှမဟုတ် `C:\__d9p__\nextjs-dashboard-learning\package.json` လို့ hard-code / relative path အနေနဲ့ ရေးမိခြင်းပါ။

* `.\package.json` လို့ ရေးထားရင် terminal က project root မှာ ရှိနေတုန်းသာ အလုပ်လုပ်ပါမယ်။ တကယ်လို့ user က `scripts` folder ထဲ ဝင်ပြီး `.\verify.ps1` လို့ run လိုက်ရင်ဖြစ်စေ၊ အခြား folder တစ်ခုကနေ လှမ်း run လိုက်ရင်ဖြစ်စေ `.\package.json` ကို ရှာမတွေ့တော့ဘဲ script ပျက်သွားပါလိမ့်မယ်။
* `C:\__d9p__\...` လို့ hard-code ရေးထားပြန်ရင်လည်း project folder ကို တခြားနေရာ ရွှေ့လိုက်တဲ့အခါ script ကို လိုက်ပြင်နေရပါမယ်။

ဒါကြောင့် script ဟာ **"terminal ရောက်နေတဲ့ folder (working directory)"** အပေါ် မူမတည်ဘဲ **"script ဖိုင် ကိုယ်တိုင် ရှိနေတဲ့ folder"** အပေါ် အခြေခံပြီး တွက်ချက်တတ်ဖို့ လိုအပ်ပါတယ်။

---

### 3. Concept (အခြေခံ သဘောတရားများ)

#### (က) PowerShell Script Execution Rule (`.\` ဘာကြောင့် လိုသလဲ?)
Windows Command Prompt (`cmd`) နဲ့ မတူဘဲ PowerShell မှာ script ဖိုင်တစ်ခုကို run ချင်ရင် ဖိုင်နာမည်ချည်း `verify.ps1` လို့ ရိုက်ထည့်လို့ မရပါဘူး။ Path prefix ဖြစ်တဲ့ `.\verify.ps1` (လက်ရှိ folder ထဲက) သို့မဟုတ် `.\scripts\verify.ps1` (လက်ရှိ folder အောက် `scripts` ထဲက) ဆိုပြီး လမ်းကြောင်း ထည့်ပေးရပါတယ်။ ဒါက PATH environment variable ထဲက system command တွေနဲ့ ရောထွေးပြီး မရည်ရွယ်ဘဲ local script မှား run မိတာမျိုး ကာကွယ်ပေးတဲ့ PowerShell ရဲ့ safety feature ပါ။

#### (ခ) `$PSScriptRoot` vs Current Working Directory (`Get-Location`)
* **`Get-Location` (Current Working Directory):** လက်ရှိ user ရဲ့ terminal cursor ရောက်နေတဲ့ folder ပါ။ User `cd` လုပ်လိုက်တိုင်း ပြောင်းလဲသွားပါတယ်။
* **`$PSScriptRoot` (Automatic Variable):** လက်ရှိ run နေတဲ့ `.ps1` script ဖိုင် **တည်ရှိရာ folder path** ကို PowerShell က အလိုအလျောက် ထည့်ပေးထားတဲ့ variable ပါ (ဥပမာ `C:\__d9p__\nextjs-dashboard-learning\scripts`)။ Terminal ဘယ်နေရာမှာပဲ ရှိနေပါစေ `$PSScriptRoot` က မပြောင်းလဲပါဘူး။
* **အရေးကြီးသတိပြုရန်:** `$PSScriptRoot` ဟာ **`.ps1` script ဖိုင်ကို run တဲ့အခါမှသာ** တန်ဖိုး ရှိပါတယ်။ Interactive terminal prompt မှာ တိုက်ရိုက် copy-paste လုပ်ပြီး run ရင် `$PSScriptRoot` က `$null` (ဗလာ) ဖြစ်နေပါလိမ့်မယ်။

#### (ဂ) Path တည်ဆောက်ခြင်း (`Split-Path` & `Join-Path`)
Path တွေကို `"$projectRoot\package.json"` လို့ string ဆက်ရေးမယ့်အစား PowerShell built-in cmdlets တွေကို သုံးတာ ပိုဘေးကင်းပါတယ် —
* **`Split-Path -Path <path> -Parent`:** ပေးထားတဲ့ path ရဲ့ နောက်ဆုံးအပိုင်းကို ဖြုတ်ပြီး အထက်က parent folder path ကို ယူပေးပါတယ်။
  * *ဥပမာ:* `Split-Path -Path 'C:\repo\scripts' -Parent` → `'C:\repo'` ကို ပြန်ပေးပါတယ်။
* **`Join-Path -Path <base> -ChildPath <child>`:** Folder နဲ့ ဖိုင်နာမည် (သို့) sub-folder ကို separator (`\` မလိုမပို) မှန်ကန်စွာ ဆက်ပေးပါတယ်။
  * *ဥပမာ:* `Join-Path -Path 'C:\repo' -ChildPath 'package.json'` → `'C:\repo\package.json'` ကို ပြန်ပေးပါတယ်။

#### (ဃ) Variables, Quotes (`'...'` vs `"..."`) နှင့် Subexpression `$(...)`
* PowerShell မှာ variable နာမည်တွေကို `$` နဲ့ စရေးပါတယ် (ဥပမာ `$scriptDir`)။
* **Single quotes `'...'` (Literal string):** အထဲမှာ variable ပါရင်တောင် တန်ဖိုးအဖြစ် မပြောင်းဘဲ စာသားအတိုင်း ယူပါတယ် (`'package.json'`)။
* **Double quotes `"..."` (Expandable string):** အထဲမှာ variable ပါရင် တန်ဖိုးကို အစားထိုးထည့်ပေးပါတယ် (`"Project root: $projectRoot"`)။
* **Subexpression `$(...)`:** Double quotes `"..."` အတွင်းမှာ command တစ်ခု (သို့) expression တစ်ခုကို run ပြီး ရလဒ်ကို string ထဲ ထည့်ချင်ရင် `$(...)` နဲ့ အုပ်ပေးရပါတယ် (`"Exists: $(Test-Path ...)"`)။

---

### 4. Implementation

အောက်ပါ code ကို လက်ရှိ ဗလာဖြစ်နေတဲ့ **`scripts\verify.ps1`** ဖိုင်ထဲမှာ ထည့်သွင်းအသုံးပြုဖို့ ပြင်ဆင်ထားပါတယ် (လောလောဆယ် **မ run သေးဘဲ** Code Walkthrough နဲ့ Reasoning Check ကို အရင်ဖတ်ပေးပါ) —

```powershell
$scriptDir = $PSScriptRoot
$projectRoot = Split-Path -Path $scriptDir -Parent
$packageJsonPath = Join-Path -Path $projectRoot -ChildPath 'package.json'
$currentDir = (Get-Location).Path

Write-Host "Script directory   : $scriptDir"
Write-Host "Project root       : $projectRoot"
Write-Host "Current directory  : $currentDir"
Write-Host "package.json path  : $packageJsonPath"
Write-Host "package.json exists: $(Test-Path -Path $packageJsonPath)"
```

---

### 5. Code Walkthrough

1. **`$scriptDir = $PSScriptRoot`**
   `scripts\verify.ps1` ဖိုင်ကို run လိုက်တဲ့အခါ PowerShell က script ဖိုင်ရှိရာ folder (`...\nextjs-dashboard-learning\scripts`) ကို `$PSScriptRoot` ထဲ အလိုအလျောက် ထည့်ပေးထားတာကို `$scriptDir` variable ထဲ သိမ်းလိုက်ပါတယ်။
2. **`$projectRoot = Split-Path -Path $scriptDir -Parent`**
   `verify.ps1` က `scripts` folder ထဲမှာ ရှိနေတာမို့ `scripts` ရဲ့ အထက်တစ်ဆင့် (`-Parent`) ကို ယူလိုက်တဲ့အခါ project root folder (`...\nextjs-dashboard-learning`) ကို ရရှိပါတယ်။
3. **`$packageJsonPath = Join-Path -Path $projectRoot -ChildPath 'package.json'`**
   ရလာတဲ့ `$projectRoot` နဲ့ `'package.json'` ကို `Join-Path` သုံးပြီး ဘေးကင်းစွာ ပေါင်းစပ်လိုက်ပါတယ်။ (`'package.json'` က variable မပါတဲ့ စာသားသက်သက်မို့ single quotes `'...'` သုံးထားပါတယ်။)
4. **`$currentDir = (Get-Location).Path`**
   `Get-Location` cmdlet ဟာ string သက်သက် မဟုတ်ဘဲ `PathInfo` object တစ်ခုကို ပြန်ပေးပါတယ်။ အဲဒီ object ထဲက path စာသား (`.Path` property) ကိုပဲ ထုတ်ယူချင်လို့ `(Get-Location).Path` ဆိုပြီး parentheses `( )` နဲ့ အုပ်ပြီး property ဆွဲထုတ်ထားပါတယ်။
5. **`Write-Host "..."` လိုင်းများ**
   တွက်ချက်ထားတဲ့ path တွေကို terminal screen ပေါ်မှာ လူဖတ်လို့လွယ်အောင် ပြသပေးပါတယ်။ *(မှတ်ချက် — `Write-Host` ဟာ screen ပေါ် စာသားပြဖို့အတွက်သာ ဖြစ်ပြီး pipeline data ပြန်ပို့တာနဲ့ မတူပါဘူး။ ဒီကွာခြားချက်ကို Phase 1 ရဲ့ Step 3 မှာ အသေးစိတ် ထပ်လေ့လာပါမယ်။)*
6. **`$(Test-Path -Path $packageJsonPath)`**
   နောက်ဆုံးလိုင်းမှာ `Test-Path` command ရဲ့ `True` / `False` ရလဒ်ကို double-quoted string ထဲ တိုက်ရိုက်ထည့်ပြချင်တာမို့ `$(...)` subexpression ထဲ ထည့်ရေးထားပါတယ်။

---

### 6. Reasoning Check (မ run ခင် နားလည်မှု စစ်ဆေးခြင်း)

Code ကို စက်ထဲမှာ မ run ခင် အောက်ပါ မေးခွန်း ၂ ခုကို ကိုယ့်အတွေးနဲ့ ဖြေကြည့်ပေးပါ —

1. **Working Directory ပြောင်းလဲခြင်း ခန့်မှန်းချက်:**
   တကယ်လို့ ကျွန်တော်တို့က terminal ကို project root (`C:\__d9p__\nextjs-dashboard-learning`) မှာ မထားဘဲ `cd scripts` လုပ်ပြီး `scripts` folder အတွင်းထဲကနေ `.\verify.ps1` လို့ run လိုက်မယ်ဆိုရင် —
   * `$currentDir` နဲ့ `$projectRoot` တို့မှာ ဘယ် path တွေ ထွက်လာမယ်လို့ ထင်ပါသလဲ?
   * ပြီးတော့ `package.json exists` က `True` ဖြစ်နေဦးမလား၊ `False` ဖြစ်သွားမလား? ဘာကြောင့်လဲ?

2. **Syntax & Evaluation:**
   နောက်ဆုံးလိုင်းမှာ `"package.json exists: $(Test-Path -Path $packageJsonPath)"` လို့ `$(...)` မသုံးဘဲ `"package.json exists: Test-Path -Path $packageJsonPath"` လို့ ရေးမိရင် output ဘယ်လို ထွက်လာမယ်လို့ ထင်ပါသလဲ?

*(ဒီမေးခွန်း ၂ ခုကို အရင်ဖြေကြည့်ပေးပါ။ User ရဲ့ စဉ်းစားပုံကို စစ်ဆေးပြီးတာနဲ့ `scripts\verify.ps1` ထဲ ထည့်သွင်း run ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။)*

---

## You

1. **Working Directory ပြောင်းလဲခြင်း ခန့်မှန်းချက်:**
- `$currentDir` မှာ`C:\__d9p__\nextjs-dashboard-learning\scripts` ထွက်မယ်၊ `$projectRoot` က `C:\__d9p__\nextjs-dashboard-learning` နဂိုအတိုင်းပဲ ထွက်မယ်။
- `True` ဖြစ်နေဦးမယ်။
2. **Syntax & Evaluation:**
- `$packageJsonPath` ပဲထွက်လာမယ်။

---

## AI Studio

Reasoning Check အဖြေတွေကို ကြည့်ရတာ အဓိကသဘောတရားကို တော်တော်လေး ဖမ်းမိနေပါပြီ။ အဖြေ ၂ ခုကို တစ်ခုချင်း ပြန်သုံးသပ်ပေးပါမယ် —

### Reasoning Check သုံးသပ်ချက်

1. **မေးခွန်း ၁ (Working Directory ပြောင်းလဲခြင်း):**
   **မှန်ကန်ပါတယ်။** `scripts` folder ထဲကနေ run ရင် `$currentDir` က `C:\__d9p__\nextjs-dashboard-learning\scripts` ဖြစ်သွားပေမဲ့ `$PSScriptRoot` ကတော့ ဖိုင်တည်နေရာအတိုင်းပဲ ရှိနေမှာမို့ `$projectRoot` ဟာ `C:\__d9p__\nextjs-dashboard-learning` အတိုင်း မပြောင်းလဲဘဲ `package.json exists` လည်း `True` ဖြစ်နေဦးမှာပါ။

2. **မေးခွန်း ၂ (`$(...)` Subexpression မသုံးမိရင်):**
   အနီးစပ်ဆုံး မှန်ပါတယ် (command run မှာမဟုတ်ဘဲ `$packageJsonPath` ပါတဲ့ စာသားပဲ ထွက်မယ်ဆိုတာ သိမြင်နိုင်ပါတယ်)။ တိတိကျကျ ပြောရရင် PowerShell က `$(...)` မပါတဲ့အတွက် `Test-Path -Path` ကို command အဖြစ် run မပေးဘဲ **ရိုးရိုးစာသား** အဖြစ်သာ ထားလိုက်ပြီး၊ `$` နဲ့ စတဲ့ `$packageJsonPath` ကိုပဲ variable တန်ဖိုး အစားထိုးပေးပါလိမ့်မယ်။ ဒါကြောင့် output က —
   `package.json exists: Test-Path -Path C:\__d9p__\nextjs-dashboard-learning\package.json`
   ဆိုပြီး ထွက်လာမှာပါ။
   *(ဒီအချက်ကနေ မှတ်ထားရမှာက double quotes `"..."` ထဲမှာ `$variable` ကိုပဲ တန်ဖိုးတိုက်ရိုက်ဖော်ပြနိုင်ပြီး၊ command တစ်ခုကို **run ခိုင်းချင်ရင်**တော့ `$(...)` ထဲ ထည့်ပေးမှသာ PowerShell က evaluate လုပ်ပေးတယ်ဆိုတာပါပဲ။)*

---

### 7. Action (လက်တွေ့ စမ်းသပ်လုပ်ဆောင်ရန်)

အခု User ရဲ့ စက်ထဲမှာ ဖိုင်ပြင်ဆင်ခြင်းနဲ့ စမ်းသပ် run ခြင်းကို အောက်ပါအစီအစဉ်အတိုင်း လုပ်ဆောင်ပေးပါ —

#### အဆင့် (၁) — `scripts\verify.ps1` ဖိုင်ထဲ code ထည့်သွင်းခြင်း (**State-changing:** local file ကို ပြင်ဆင်ခြင်း)
1. User ရဲ့ editor (ဥပမာ VS Code) နဲ့ `C:\__d9p__\nextjs-dashboard-learning\scripts\verify.ps1` ဖိုင်ကို ဖွင့်ပါ။
2. အောက်ပါ code ကို copy ကူးထည့်ပြီး Save (`Ctrl+S`) လုပ်ပါ —

```powershell
$scriptDir = $PSScriptRoot
$projectRoot = Split-Path -Path $scriptDir -Parent
$packageJsonPath = Join-Path -Path $projectRoot -ChildPath 'package.json'
$currentDir = (Get-Location).Path

Write-Host "Script directory   : $scriptDir"
Write-Host "Project root       : $projectRoot"
Write-Host "Current directory  : $currentDir"
Write-Host "package.json path  : $packageJsonPath"
Write-Host "package.json exists: $(Test-Path -Path $packageJsonPath)"
```

#### အဆင့် (၂) — Project root နဲ့ `scripts` folder နှစ်နေရာလုံးကနေ run စမ်းသပ်ခြင်း (**Read-only execution:** script က ဖိုင်တွေကို ဖတ်/စစ်ပြီး screen ပေါ် စာသားပြခြင်းသာ လုပ်ပါတယ်)
PowerShell terminal ကို `C:\__d9p__\nextjs-dashboard-learning` ထဲမှာ ထားပြီး အောက်ပါ commands တွေကို run ပါ —

```powershell
.\scripts\verify.ps1

Push-Location .\scripts
.\verify.ps1
Pop-Location
```

**Command ရှင်းလင်းချက် —**
* `.\scripts\verify.ps1` — လက်ရှိ project root folder (`.`) အောက်က `scripts\verify.ps1` ကို run ခိုင်းတာပါ။
* `Push-Location .\scripts` — ခဏတာ `scripts` folder ထဲကို ပြောင်းဝင်ပြီး၊ မူလရောက်နေတဲ့နေရာ (`C:\__d9p__\nextjs-dashboard-learning`) ကို stack ထဲ မှတ်ထားပေးပါတယ်။
* `.\verify.ps1` — `scripts` folder ထဲရောက်နေတုန်း script ကို ထပ် run ကြည့်တာပါ (`.\` ထည့်ရတာက PowerShell script execution rule ကြောင့် ဖြစ်ပါတယ်)။
* `Pop-Location` — `Push-Location` နဲ့ မှတ်ထားခဲ့တဲ့ မူလ project root folder ဆီကို ပြန်ထွက်ပေးပါတယ်။ (Terminal working directory ကို မပျက်စီးအောင် ပြန်ထိန်းသိမ်းတဲ့ နည်းကောင်းတစ်ခု ဖြစ်ပါတယ်။)

---

Run ပြီးတဲ့အခါ **Checkpoint** စစ်ဆေးနိုင်ဖို့ terminal က ထွက်လာတဲ့ output အကုန်လုံးကို copy ကူးပြီး ပြန်မျှဝေပေးပါ။ *(တကယ်လို့ error တစ်ခုခု တက်ခဲ့ရင်လည်း error message အတိုင်း ပို့ပေးပါ။)*

---

## You

```Powershell
nextjs-dashboard-learning ~> .\scripts\verify.ps1                                  
Script directory   : C:\__d9p__\nextjs-dashboard-learning\scripts
Project root       : C:\__d9p__\nextjs-dashboard-learning
Current directory  : C:\__d9p__\nextjs-dashboard-learning
package.json path  : C:\__d9p__\nextjs-dashboard-learning\package.json
package.json exists: True
nextjs-dashboard-learning ~> push-location .\scripts\             
scripts ~> .\verify.ps1        
Script directory   : C:\__d9p__\nextjs-dashboard-learning\scripts
Project root       : C:\__d9p__\nextjs-dashboard-learning
Current directory  : C:\__d9p__\nextjs-dashboard-learning\scripts
package.json path  : C:\__d9p__\nextjs-dashboard-learning\package.json
package.json exists: True
scripts ~> pop-location            
nextjs-dashboard-learning ~> 
```

---

## AI Studio

### 8. Checkpoint — Phase 1, Step 1.1 စစ်ဆေးချက်

User ပို့ပေးတဲ့ terminal output ကို စစ်ဆေးကြည့်ရာမှာ အောက်ပါအတိုင်း အတည်ပြုနိုင်ပါတယ် —

* **Practical Verification (`Executed`, `Passed` for Step 1.1):**
  * Project root (`C:\__d9p__\nextjs-dashboard-learning`) ကနေ `.\scripts\verify.ps1` ကို run တဲ့အခါ syntax error မရှိဘဲ `package.json exists: True` လို့ မှန်ကန်စွာ ထွက်လာပါတယ်။
  * `Push-Location .\scripts\` နဲ့ `scripts` folder ထဲ ဝင်ပြီး `.\verify.ps1` ကို ထပ် run တဲ့အခါ `$currentDir` က `...\scripts` လို့ ပြောင်းသွားပေမဲ့ `$PSScriptRoot` ကြောင့် `$projectRoot` နဲ့ `package.json path` တို့ မူလအတိုင်း မပြောင်းလဲဘဲ `package.json exists: True` ဆက်ထွက်နေတာ တွေ့ရပါတယ်။
  * `Pop-Location` နဲ့ မူလ project root ဆီ ဘေးကင်းစွာ ပြန်ရောက်ပါတယ်။
* **Conceptual Understanding:** User ဟာ `$PSScriptRoot` နဲ့ working directory ကွာခြားချက်ကို မှန်ကန်စွာ ခန့်မှန်းနိုင်ပြီး `$(...)` subexpression ရဲ့ သဘောတရားကိုလည်း နားလည်ပြီး ဖြစ်ပါတယ်။
* **Evidence Scope (ဘာကို သက်သေပြပြီး ဘာမပြသေးသလဲ?):** ဒီရလဒ်က script execution နဲ့ directory-independent path resolution အလုပ်လုပ်ကြောင်း သက်သေပြပါတယ်။ Parameters လက်ခံခြင်း၊ output streams ခွဲခြားခြင်းနဲ့ native command exit codes (`$LASTEXITCODE`) တို့ကတော့ `Not yet verified` ဖြစ်ပြီး Phase 1 ရဲ့ နောက်အဆင့်တွေမှာ ဆက်လေ့လာပါမယ်။

**Step 1.1 ပြီးမြောက်ပါပြီ။** အခု **Phase 1 — Step 1.2** ကို ဆက်သွားကြပါမယ်။

---

## Phase 1 — Step 1.2: `param(...)`, Parameters နှင့် Basic Data Types

### 1. Goal
`scripts\verify.ps1` ကို static script (အမြဲတမ်း တစ်ပုံစံတည်း run တဲ့ script) အဖြစ်ကနေ **user ပေးတဲ့ parameter input တွေအပေါ် မူတည်ပြီး အပြုအမူ ပြောင်းလဲနိုင်တဲ့ flexible script** တစ်ခု ဖြစ်လာအောင် `param(...)` block နဲ့ အခြေခံ data types တွေ ထည့်သွင်းတည်ဆောက်ဖို့ ဖြစ်ပါတယ်။

---

### 2. Why (ဘာကြောင့် Parameters တွေ လိုအပ်သလဲ?)
Script တစ်ခုကို run တိုင်း တူညီတဲ့ပုံစံတစ်မျိုးတည်း လုပ်နေရတာထက် caller (script ကို ခေါ်သုံးသူ) ကနေ option တွေ ပေးနိုင်ဖို့ လိုအပ်ပါတယ်။ ဥပမာ —
* ပုံမှန်အချိန်မှာ အကျဉ်းချုပ် output လေးပဲ ကြည့်ချင်ပြီး၊ debug လုပ်ချင်တဲ့အခါမှ `-ShowDetails` ဆိုတဲ့ flag လေး ထည့်ပြီး အသေးစိတ် ကြည့်ချင်တာမျိုး၊
* Default အနေနဲ့ ကိုယ့် project root ကိုပဲ စစ်ပေမဲ့၊ စမ်းသပ်ချင်တဲ့အခါ `-ProjectRoot` ဆိုပြီး အခြား folder path တစ်ခု ပေးစစ်ကြည့်ချင်တာမျိုး ဖြစ်ပါတယ်။

Script file ထဲ ဝင်ပြင်စရာမလိုဘဲ command line ကနေ parameters ပေးပြီး ထိန်းချုပ်နိုင်တာဟာ reusable script တွေရဲ့ အခြေခံအုတ်မြစ်ပါ။

---

### 3. Concept (အခြေခံ သဘောတရားများ)

#### (က) `param(...)` Block
PowerShell script တစ်ခုမှာ external inputs တွေ လက်ခံချင်ရင် script ရဲ့ **ထိပ်ဆုံး** (executable commands တွေ မစခင်) မှာ `param(...)` block ကို ရေးရပါတယ်။ Parameters တစ်ခုထက်ပိုရင် comma (`,`) နဲ့ ခြားပြီး ရေးပါတယ် —

```powershell
param(
    [string]$Name = 'Guest',
    [int]$Count = 1,
    [switch]$VerboseInfo
)
```

Script ကို run တဲ့အခါ **Named Parameters** (`-Name 'Aung'`, `-VerboseInfo`) နဲ့ ခေါ်သုံးတာက code ဖတ်ရလွယ်ပြီး နေရာအစီအစဉ် မှားမှာ မပူရတဲ့ အကောင်းဆုံး အလေ့အကျင့် ဖြစ်ပါတယ်။

#### (ခ) PowerShell Basic Data Types
PowerShell မှာ variable တစ်ခုကို type မသတ်မှတ်ဘဲ သုံးလို့ရပေမဲ့ `param(...)` ထဲမှာ `[type]` ထည့်ပေးခြင်းအားဖြင့် မှားယွင်းတဲ့ input မဝင်အောင် ကာကွယ်ပေးပြီး ဘာဒေတာမျိုး လက်ခံသလဲဆိုတာ ရှင်းလင်းစေပါတယ် —

* **`[string]`** — စာသား (Text) ဖြစ်ပါတယ်။ ဥပမာ `'package.json'`, `'C:\repo'`
* **`[int]`** — ကိန်းပြည့် (Integer) ဖြစ်ပါတယ်။ ဥပမာ `0`, `1`, `10` (စာသား `'abc'` ကို `[int]` ထဲ ထည့်ရင် PowerShell က error ပြပါလိမ့်မယ်)
* **`[bool]`** — မှန်/မှား (Boolean) ဖြစ်ပါတယ်။ PowerShell မှာ built-in boolean values တွေက **`$true`** နဲ့ **`$false`** ဆိုပြီး `$` နဲ့ စရေးရပါတယ်။ (`Test-Path` က ပြန်ပေးတဲ့ ရလဒ်ဟာ `[bool]` type ဖြစ်ပါတယ်။)
* **`[switch]`** — PowerShell parameter တွေမှာ **On/Off Flag** အတွက် အထူးသုံးတဲ့ type ဖြစ်ပါတယ်။
  * **`[switch]` vs `[bool]` ကွာခြားချက်:**
    * Parameter ကို `[bool]$ShowDetails` လို့ ရေးထားရင် ခေါ်သုံးတဲ့အခါ `.\verify.ps1 -ShowDetails $true` ဆိုပြီး value ပါ ထည့်ပေးရပါတယ်။
    * Parameter ကို `[switch]$ShowDetails` လို့ ရေးထားရင်တော့ `.\verify.ps1 -ShowDetails` လို့ flag နာမည်လေး ထည့်ရုံနဲ့ On (`True`) ဖြစ်သွားပြီး၊ မထည့်ဘဲ `.\verify.ps1` လို့ run ရင် Off (`False`) ဖြစ်နေမှာပါ။ Command-line tools တွေလို flag ပုံစံ သုံးချင်ရင် `[switch]` ကို သုံးရပါတယ်။

#### (ဂ) Truthiness နှင့် `-not` Operator
PowerShell ရဲ့ `if (...)` condition ထဲမှာ string အလွတ် (`''`) သို့မဟုတ် `$null` ဟာ `$false` အဖြစ် သတ်မှတ်ခံရပြီး၊ စာသားတစ်ခုခု ရှိနေရင် `$true` အဖြစ် သတ်မှတ်ခံရပါတယ်။ `-not` operator ကတော့ True/False ကို ပြောင်းပြန်လှန်ပေးပါတယ် (ဥပမာ `$ProjectRoot` က `''` ဖြစ်နေရင် `-not $ProjectRoot` က `$true` ဖြစ်သွားပါတယ်)။

---

### 4. Implementation

`scripts\verify.ps1` ကို parameter တွေ လက်ခံနိုင်အောင် အောက်ပါအတိုင်း အဆင့်မြှင့်တင်ပါမယ် *(လောလောဆယ် **မ run သေးဘဲ** Code Walkthrough နဲ့ Reasoning Check ကို အရင်လုပ်ပါမယ်)* —

```powershell
param(
    [string]$ProjectRoot = '',
    [switch]$ShowDetails
)

if (-not $ProjectRoot) {
    $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$packageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$packageJsonExists = Test-Path -Path $packageJsonPath

Write-Host "Project root       : $ProjectRoot"
Write-Host "package.json exists: $packageJsonExists"

if ($ShowDetails) {
    $scriptDir = $PSScriptRoot
    $currentDir = (Get-Location).Path

    Write-Host "--- Details ---"
    Write-Host "Script directory   : $scriptDir"
    Write-Host "Current directory  : $currentDir"
    Write-Host "package.json path  : $packageJsonPath"
    Write-Host "ShowDetails active : $ShowDetails"
}
```

---

### 5. Code Walkthrough

1. **`param(...)` block (Lines 1–4):**
   * `[string]$ProjectRoot = ''` — Optional string parameter ဖြစ်ပြီး caller က `-ProjectRoot` မပေးခဲ့ရင် default တန်ဖိုးအဖြစ် empty string `''` ကို ယူပါတယ်။
   * `[switch]$ShowDetails` — Flag parameter ဖြစ်ပါတယ်။ Default က Off ဖြစ်ပြီး `-ShowDetails` ပါလာမှ On ဖြစ်ပါမယ်။
2. **`if (-not $ProjectRoot) { ... }` (Lines 6–8):**
   * ဘာကြောင့် default ကို `''` ထားပြီး ဒီ `if` နဲ့ စစ်ရသလဲ? Caller က `-ProjectRoot` ကို လုံးဝ မပေးခဲ့ရင်ဖြစ်စေ၊ `-ProjectRoot ''` လို့ အလွတ်ပေးမိရင်ဖြစ်စေ `$PSScriptRoot` ရဲ့ parent folder ကို အလိုအလျောက် fallback အဖြစ် တွက်ယူပေးနိုင်အောင် ဖြစ်ပါတယ်။ Caller က တကယ့် path တစ်ခု (ဥပမာ `'C:\Temp'`) ထည့်ပေးခဲ့ရင်တော့ `-not $ProjectRoot` က `$false` ဖြစ်ပြီး `if` ထဲ မဝင်တော့ဘဲ caller ပေးတဲ့ path ကိုပဲ ဆက်သုံးပါလိမ့်မယ်။
3. **`$packageJsonExists = Test-Path -Path $packageJsonPath` (Line 11):**
   * `Test-Path` က ပြန်ပေးတဲ့ `[bool]` (`$true` / `$false`) ရလဒ်ကို variable ထဲ သိမ်းပြီး Line 14 မှာ ပြသပါတယ်။
4. **`if ($ShowDetails) { ... }` (Lines 16–24):**
   * `-ShowDetails` switch ပါမှသာ `$scriptDir`, `$currentDir`, `$packageJsonPath` စတဲ့ အသေးစိတ်အချက်အလက်တွေကို print ထုတ်ပေးပါတယ်။ မပါရင် အပေါ် ၂ ကြောင်းပဲ ရှင်းရှင်းလင်းလင်း ပြပေးပါမယ်။

---

### 6. Reasoning Check (မ run ခင် နားလည်မှု စစ်ဆေးခြင်း)

Code ကို ဖိုင်ထဲ မထည့်/မ run ခင် အောက်ပါ မေးခွန်း ၂ ခုကို ဖြေကြည့်ပေးပါ —

1. **`[switch]` vs `[bool]` နှင့် Flow Control:**
   `.\scripts\verify.ps1` လို့ ရိုးရိုး run တာနဲ့ `.\scripts\verify.ps1 -ShowDetails` လို့ run တာ output ဘယ်လို ကွာခြားသွားမလဲ? ပြီးတော့ ကျွန်တော်တို့ code ထဲမှာ `[switch]$ShowDetails` အစား `[bool]$ShowDetails` လို့ ရေးခဲ့မိရင် `-ShowDetails` ကို ခေါ်သုံးပုံ ဘယ်လို ပြောင်းသွားမလဲ?

2. **Parameter Override ခန့်မှန်းချက်:**
   တကယ်လို့ user က `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'` (Next.js project မဟုတ်တဲ့ folder တစ်ခု) လို့ parameter ထည့် run လိုက်ရင် —
   * `if (-not $ProjectRoot)` block ထဲ ဝင်ဦးမလား?
   * `Project root` နဲ့ `package.json exists` တို့မှာ ဘယ်လို ရလဒ်မျိုး ထွက်လာမယ်လို့ ထင်ပါသလဲ?

*(ဒီမေးခွန်း ၂ ခုကို အရင်ဖြေပေးပါ။ User ရဲ့ စဉ်းစားချက်ကို စစ်ဆေးပြီးတာနဲ့ လက်တွေ့ စမ်းသပ် run ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။)*

---

## You

- `-ShowDetails` switch flag မပါဘဲ run တဲ့အခါ `if ($ShowDetails) { ... }` ဤ condition ဟာ အလုပ်မလုပ်သောကြောင့် output က condition အတွင်းရှိ အချက်အလက်များ မပါဘဲ `$ProjectRoot` နှင့် `$packageJsonExists` ၏ ရလဒ်ကိုပဲ ရပါမယ်။
- `[bool]$ShowDetails` လို့‌ရေးခဲ့ရင် `-ShowDetails $true` ဆိုပြီး ခေါ်သုံးပုံ ပြောင်းသွားပါမည်။
- `C:\Temp` လို့ parameter ထည့် run လိုက်ရင် `if (-not $ProjectRoot)` block ထဲ မ၀င်တော့ပါ။
- `Project root` ၏ ရလဒ်မှာ user ပေးလိုက်သည့် path အတိုင်း ပြန်လည်ရရှိပြီး `package.json exists` ၏ ရလဒ်မှာ `False` ဖြစ်ပါမည်။

---

## AI Studio

Reasoning Check အဖြေ ၄ ချက်လုံး **လုံးဝ မှန်ကန်ပါတယ်။**

* `-ShowDetails` မပါရင် `if ($ShowDetails)` block ကို ကျော်သွားပြီး `$ProjectRoot` နဲ့ `$packageJsonExists` အကျဉ်းချုပ် ၂ ကြောင်းပဲ ထွက်ပါမယ်။
* `[bool]$ShowDetails` ဆိုရင် `-ShowDetails $true` လို့ value တွဲပေးရမှာဖြစ်ပြီး `[switch]` ကြောင့် `-ShowDetails` flag နာမည်တစ်ခုတည်းနဲ့ ခေါ်သုံးနိုင်တာ ဖြစ်ပါတယ်။
* `-ProjectRoot 'C:\Temp'` ထည့်ပေးလိုက်ရင် string အလွတ် မဟုတ်တော့တဲ့အတွက် `if (-not $ProjectRoot)` ထဲ မဝင်ဘဲ `Project root` က `'C:\Temp'` ဖြစ်သွားပြီး (`C:\Temp` ထဲမှာ `package.json` မရှိဘူးဆိုရင်) `package.json exists` က `False` ဖြစ်ပါမယ်။

အခု လက်တွေ့ စမ်းသပ်ဖို့ **Action** အဆင့်ကို ဆက်သွားပါမယ်။

---

### 7. Action (လက်တွေ့ စမ်းသပ်လုပ်ဆောင်ရန်)

#### အဆင့် (၁) — `scripts\verify.ps1` ကို ပြင်ဆင်သိမ်းဆည်းခြင်း (**State-changing:** local file ကို ပြင်ဆင်ခြင်း)
1. `C:\__d9p__\nextjs-dashboard-learning\scripts\verify.ps1` ဖိုင်ကို editor မှာ ဖွင့်ပါ။
2. ရှိပြီးသား code နေရာမှာ အောက်ပါ Step 1.2 code ကို အစားထိုးထည့်သွင်းပြီး Save (`Ctrl+S`) လုပ်ပါ —

```powershell
param(
    [string]$ProjectRoot = '',
    [switch]$ShowDetails
)

if (-not $ProjectRoot) {
    $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$packageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$packageJsonExists = Test-Path -Path $packageJsonPath

Write-Host "Project root       : $ProjectRoot"
Write-Host "package.json exists: $packageJsonExists"

if ($ShowDetails) {
    $scriptDir = $PSScriptRoot
    $currentDir = (Get-Location).Path

    Write-Host "--- Details ---"
    Write-Host "Script directory   : $scriptDir"
    Write-Host "Current directory  : $currentDir"
    Write-Host "package.json path  : $packageJsonPath"
    Write-Host "ShowDetails active : $ShowDetails"
}
```

#### အဆင့် (၂) — Parameter ပုံစံ ၃ မျိုးဖြင့် run စမ်းသပ်ခြင်း (**Read-only execution:** ဖိုင်/folder အသစ် မဖန်တီးဘဲ စစ်ဆေးပြသခြင်းသာ လုပ်ပါတယ်)
PowerShell terminal ကို project root (`C:\__d9p__\nextjs-dashboard-learning`) မှာ ထားပြီး အောက်ပါ commands ၃ ကြောင်းကို run ကြည့်ပါ —

```powershell
.\scripts\verify.ps1
.\scripts\verify.ps1 -ShowDetails
.\scripts\verify.ps1 -ProjectRoot 'C:\Temp' -ShowDetails
```

**စမ်းသပ်မှု ၃ ခုရဲ့ ရည်ရွယ်ချက် —**
1. `.\scripts\verify.ps1` — Parameter ဘာမှ မပေးဘဲ default behavior ကို စစ်ဆေးခြင်း။
2. `.\scripts\verify.ps1 -ShowDetails` — `[switch]` parameter ကို On လုပ်ပြီး details block အလုပ်လုပ်ပုံ စစ်ဆေးခြင်း။
3. `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp' -ShowDetails` — `[string]` parameter `-ProjectRoot` နဲ့ default path ကို override လုပ်ကြည့်ပြီး `Join-Path` နဲ့ `Test-Path` ဘယ်လို တုံ့ပြန်သလဲ စစ်ဆေးခြင်း (`C:\Temp` folder တကယ်မရှိရင်တောင် error မတက်ဘဲ `False` ပြန်ပေးပါမယ်)။

---

Run ပြီးတဲ့အခါ **Checkpoint** စစ်ဆေးနိုင်ဖို့ terminal output အားလုံးကို copy ကူးပြီး ပြန်မျှဝေပေးပါ။ *(ပြီးတာနဲ့ Phase 1 — Step 1.3 ဖြစ်တဲ့ `Write-Host` vs Output Streams / Returned Objects ကို ဆက်လေ့လာပါမယ်။)*

---

## You

**Terminal Output:**
```Powershell
nextjs-dashboard-learning ~> . scripts\verify.ps1
Project root        : C:\__d9p__\nextjs-dashboard-learning
package.json exists : True
nextjs-dashboard-learning ~> . scripts\verify.ps1 -ShowDetail
Project root        : C:\__d9p__\nextjs-dashboard-learning
package.json exists : True
---===Detail===---
Script directory   : C:\__d9p__\nextjs-dashboard-learning\scripts
Current directory  : C:\__d9p__\nextjs-dashboard-learning
package.json path  : C:\__d9p__\nextjs-dashboard-learning\package.json
ShowDetail active  : True
nextjs-dashboard-learning ~> . scripts\verify.ps1 -ProjectRoot 'C:\Temp' -ShowDetail
Project root        : C:\Temp
package.json exists : False
---===Detail===---
Script directory   : C:\__d9p__\nextjs-dashboard-learning\scripts
Current directory  : C:\__d9p__\nextjs-dashboard-learning
package.json path  : C:\Temp\package.json
ShowDetail active  : True
```
---

**verify.ps1**
```ps1
param (
  [string]$ProjectRoot = '',
  [switch]$ShowDetail
)

if (-not $ProjectRoot) {
  $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$PackageJsonExists = Test-Path -Path $PackageJsonPath

Write-Host "Project root        : $ProjectRoot" -ForegroundColor DarkGray
Write-Host "package.json exists : $PackageJsonExists" -ForegroundColor Green

if ($ShowDetail) {
  $ScriptDir = $PSScriptRoot
  $CurrentDir = (Get-Location).Path

  Write-Host "---===Detail===---" -ForegroundColor DarkMagenta
  Write-Host "Script directory   : $ScriptDir" -ForegroundColor DarkGray
  Write-Host "Current directory  : $CurrentDir" -ForegroundColor DarkGray
  Write-Host "package.json path  : $PackageJsonPath" -ForegroundColor DarkGray
  Write-Host "ShowDetail active  : $ShowDetail" -ForegroundColor Green
}
```

---

## AI Studio

### 8. Checkpoint — Phase 1, Step 1.2 စစ်ဆေးချက်

ပေးပို့ထားတဲ့ `verify.ps1` code နဲ့ terminal output ကို စစ်ဆေးကြည့်ရာမှာ အောက်ပါအတိုင်း အတည်ပြုနိုင်ပါတယ် —

* **Practical Verification (`Inspected`, `Executed`, `Passed` for Step 1.2):**
  * `verify.ps1` code ကို စစ်ဆေးကြည့်တဲ့အခါ `param(...)` block, `[string]` & `[switch]` type constraints, default fallback logic နဲ့ `if ($ShowDetail)` block တို့ မှန်ကန်စွာ ပါဝင်ပါတယ်။ (`-ShowDetail` နာမည်ပြောင်းထားတာနဲ့ `-ForegroundColor` ထည့်စမ်းထားတာလည်း code တစ်လျှောက် ညီညွတ်ပြီး ကောင်းမွန်ပါတယ်။)
  * Test ၃ မျိုးလုံး (parameter မပါ, `-ShowDetail`, `-ProjectRoot 'C:\Temp' -ShowDetail`) မျှော်လင့်ထားတဲ့အတိုင်း `True` / `False` နဲ့ `C:\Temp\package.json` တို့ မှန်ကန်စွာ ထွက်လာပါတယ်။
* **အရေးကြီးသော Mentor သတိပြုချက် (`. scripts\verify.ps1` vs `.\scripts\verify.ps1`):**
  Terminal output မှာ User ရိုက် run ထားတဲ့ command ဟာ **`. scripts\verify.ps1`** (`.` နဲ့ `scripts` ကြားမှာ **space** ခြားထားတာ) ဖြစ်နေတာကို သတိထားမိပါတယ်။ PowerShell မှာ ဒီနှစ်ခုက အလုပ်လုပ်ပုံ လုံးဝ ကွာခြားပါတယ် —
  * **`.\scripts\verify.ps1`** (`.` နောက်မှာ `\` တန်းကပ်ရေးခြင်း — **Normal Execution**) — Script ကို သီးခြား **child scope** ထဲမှာ run တာ ဖြစ်ပါတယ်။ Script ပြီးသွားတာနဲ့ script ထဲက variables တွေ ပျောက်သွားပြီး terminal session ထဲ မကျန်ခဲ့ပါဘူး။
  * **`. scripts\verify.ps1`** (`.` နဲ့ path ကြား **space** ခြားရေးခြင်း — **Dot-Sourcing**) — Script ကို လက်ရှိ terminal ရဲ့ **current scope** ထဲမှာ တိုက်ရိုက် run လိုက်တာ ဖြစ်ပါတယ်။ ဒါကြောင့် script ထဲမှာ ဖန်တီးခဲ့တဲ့ `$ProjectRoot`, `$PackageJsonPath`, `$PackageJsonExists`, `$ScriptDir` စတဲ့ variables တွေအကုန်လုံး User ရဲ့ terminal session ထဲမှာ ဆက်ကျန်နေခဲ့ပါတယ်။ (Reusable function ဖိုင်တွေကို import လုပ်ချင်တဲ့အခါမှ dot-sourcing ကို ရည်ရွယ်ချက်ရှိရှိ သုံးလေ့ရှိပြီး၊ ပုံမှန် script run ရင်တော့ variable မရောထွေးအောင် **`.\scripts\verify.ps1`** ကိုပဲ သုံးသင့်ပါတယ်။)
* **Conceptual Understanding & Evidence Scope:**
  `param(...)` parameters နဲ့ basic data types (`[string]`, `[switch]`, `[bool]`) သဘောတရားကို လက်တွေ့ရော conceptual ပါ နားလည်ပြီး ဖြစ်ပါတယ်။ (နောက်ပိုင်း Step 1.3 ရောက်တဲ့အခါ `-ForegroundColor` ကို `PackageJsonExists` ရလဒ်ပေါ်မူတည်ပြီး `Green`/`Red` ခွဲပြတာမျိုးလည်း လုပ်လို့ရသလို၊ `Write-Host` နဲ့ returned objects ကွာခြားချက်ကတော့ အခု Step 1.3 မှာ အဓိက လေ့လာရမယ့်အပိုင်း ဖြစ်ပါတယ်။)

**Step 1.2 ပြီးမြောက်ပါပြီ။** အခု **Phase 1 — Step 1.3** ကို စတင်ပါမယ်။

---

## Phase 1 — Step 1.3: `Write-Host` vs Output Streams နှင့် Returned Objects

### 1. Goal
`scripts\verify.ps1` ကို terminal screen ပေါ်မှာ အရောင်နဲ့ status message ပြရုံသာမက၊ PowerShell pipeline သို့မဟုတ် variable (`$result = .\scripts\verify.ps1`) ထဲကို **structured object (`[PSCustomObject]`)** တစ်ခု ပြန်ပို့ပေးနိုင်အောင် `Write-Host` နဲ့ Output Stream ကို စနစ်တကျ ခွဲခြားအသုံးပြုတတ်ဖို့ ဖြစ်ပါတယ်။

---

### 2. Why (ဘာကြောင့် `Write-Host` တစ်မျိုးတည်းနဲ့ မလုံလောက်သလဲ?)
User က `-ForegroundColor` သုံးပြီး screen ပေါ်မှာ ဖတ်ရလွယ်အောင် လုပ်ထားတာ မြင်ရပါတယ်။ ဒါပေမဲ့ automation script တစ်ခုဟာ လူကိုယ်တိုင် terminal မှာ ကြည့်ဖို့တင်မကဘဲ တခြား script၊ pipeline command (ဥပမာ `ConvertTo-Json`, `Where-Object`, `Select-Object`) သို့မဟုတ် test (ဥပမာ Pester) တွေကနေ script ရဲ့ ရလဒ်ကို ဆက်ဖတ်သုံးဖို့ လိုအပ်တတ်ပါတယ်။

တကယ်လို့ script တစ်ခုလုံးမှာ `Write-Host` တွေချည်း ရေးထားရင် —
* စာသားတွေက terminal screen ပေါ်မှာသာ ပေါ်လာပြီး **pipeline ထဲ (သို့) variable ထဲ ဖမ်းယူလို့ မရပါဘူး**။
* `$result = .\scripts\verify.ps1` လို့ သိမ်းကြည့်ရင် `$result` ဟာ ဗလာ (`$null`) ဖြစ်နေပါလိမ့်မယ်။

ဒါကြောင့် PowerShell မှာ **လူဖတ်ဖို့ ပြတဲ့ message** နဲ့ **program / pipeline က ဆက်သုံးမယ့် data object** ကို သီးခြားခွဲထားတတ်ဖို့ အလွန်အရေးကြီးပါတယ်။

---

### 3. Concept (အခြေခံ သဘောတရားများ)

#### (က) PowerShell Streams (ဒေတာ စီးဆင်းရာ လမ်းကြောင်းများ)
PowerShell မှာ output တွေ အကုန်လုံး တစ်လမ်းတည်းကနေ ထွက်တာ မဟုတ်ဘဲ သီးခြား "မြစ်ကြောင်း (Streams)" တွေ ခွဲထားပါတယ် —

1. **Stream 1 — Success / Output Stream (Pipeline Stream):**
   * PowerShell script သို့မဟုတ် function က **return ပြန်ပေးတဲ့ တကယ့် data / objects** တွေ စီးဆင်းတဲ့ အဓိကလမ်းကြောင်း ဖြစ်ပါတယ်။
   * Variable ထဲ ထည့်သိမ်းတာ (`$res = ...`)၊ pipe (`|`) နဲ့ နောက် command ဆီ ပို့တာတွေအားလုံးက **Stream 1** ထဲက objects တွေကိုပဲ လက်ခံရယူပါတယ်။
   * `Write-Output $obj` (သို့မဟုတ် variable ထဲ မသိမ်းဘဲ `$obj` လို့ ဒီအတိုင်း ရေးချခြင်း) ဟာ Stream 1 ထဲကို data ပို့ပေးပါတယ်။
2. **Stream 6 — Information Stream (`Write-Host`):**
   * `Write-Host` ဟာ terminal screen ပေါ်မှာ လူဖတ်ဖို့ စာသားနဲ့ `-ForegroundColor` အရောင်တွေ ပြသပေးတဲ့ command ပါ။
   * အဓိကအချက်က **`Write-Host` ဟာ Stream 1 (Pipeline) ထဲ လုံးဝ မဝင်ပါဘူး**။ ဒါကြောင့် variable နဲ့ ဖမ်းယူတဲ့အခါ `Write-Host` စာသားတွေ ပါမလာဘဲ screen ပေါ်မှာပဲ ပေါ်နေမှာ ဖြစ်ပါတယ်။ *(ဒါကြောင့် `-ForegroundColor` ဟာ `Write-Host` မှာပဲ ရှိပြီး `Write-Output` မှာ မရှိတာ ဖြစ်ပါတယ်။)*

#### (ခ) `[PSCustomObject]` ဖြင့် Structured Data ပြန်ပို့ခြင်း
PowerShell ရဲ့ အားသာချက်က text strings တွေအစား properties တွေပါတဲ့ object ပြန်ပေးနိုင်ခြင်းပါ —

```powershell
$result = [PSCustomObject]@{
    ProjectRoot       = $ProjectRoot
    PackageJsonExists = $PackageJsonExists
}
Write-Output $result
```

* `[PSCustomObject]@{ Key = Value }` ဆိုတာ PowerShell မှာ ကိုယ်လိုချင်တဲ့ property names နဲ့ values တွေ ပါဝင်တဲ့ custom object တစ်ခု ဖန်တီးတဲ့ syntax ဖြစ်ပါတယ်။
* ဒီ object ကို Stream 1 ထဲ ပို့လိုက်တဲ့အခါ —
  * Direct run ရင် terminal မှာ table/list ပုံစံ လှလှပပ ပြပေးမယ်၊
  * Variable ထဲ သိမ်းရင် `$check.PackageJsonExists` ဆိုပြီး `[bool]` (`True`/`False`) အစစ်အတိုင်း ဆက်စစ်လို့ ရမယ်၊
  * `| ConvertTo-Json` သို့မဟုတ် `| Select-Object` နဲ့ pipe ဆက်သုံးလို့ ရပါမယ်။

#### (ဂ) Stream 1 မရောထွေးစေရေး (Keeping Output Clean)
Script တစ်ခုက Stream 1 ထဲကို `[PSCustomObject]` ပဲ ပြန်ပို့ချင်တယ်ဆိုရင် အလယ်မှာ မလိုအပ်တဲ့ string တွေ၊ cmdlet return values တွေကို Stream 1 ထဲ မတော်တဆ မထွက်သွားအောင် သတိထားရပါတယ်။ Progress messages တွေကို `Write-Host` နဲ့ ပြပြီး၊ နောက်ဆုံး structured result ကိုပဲ `Write-Output` နဲ့ ပြန်ပို့တာဟာ PowerShell script architecture ရဲ့ စံနှုန်းကောင်းတစ်ခု ဖြစ်ပါတယ်။

---

### 4. Implementation

`scripts\verify.ps1` ကို progress display (`Write-Host`) နဲ့ returned object (`Write-Output` + `[PSCustomObject]`) ခွဲခြားသုံးနိုင်အောင် အောက်ပါအတိုင်း ပြင်ဆင်ပါမယ် *(လောလောဆယ် **မ run သေးဘဲ** Code Walkthrough နဲ့ Reasoning Check ကို အရင်လုပ်ပါမယ်)* —

```powershell
param (
  [string]$ProjectRoot = '',
  [switch]$ShowDetail
)

if (-not $ProjectRoot) {
  $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$PackageJsonExists = Test-Path -Path $PackageJsonPath

Write-Host "Inspecting project root: $ProjectRoot" -ForegroundColor DarkGray

if ($ShowDetail) {
  $ScriptDir = $PSScriptRoot
  $CurrentDir = (Get-Location).Path

  Write-Host "---=== Detail ===---" -ForegroundColor DarkMagenta
  Write-Host "Script directory  : $ScriptDir" -ForegroundColor DarkGray
  Write-Host "Current directory : $CurrentDir" -ForegroundColor DarkGray
}

$Result = [PSCustomObject]@{
  ProjectRoot       = $ProjectRoot
  PackageJsonPath   = $PackageJsonPath
  PackageJsonExists = $PackageJsonExists
  ShowDetail        = $ShowDetail.IsPresent
}

Write-Output $Result
```

---

### 5. Code Walkthrough

1. **User-facing Progress (`Write-Host`, Lines 13–22):**
   * `Inspecting project root: ...` နဲ့ `-ShowDetail` ပါရင် ပြမယ့် `Script directory`, `Current directory` တို့ကို `Write-Host` (Stream 6) နဲ့ပဲ ထုတ်ထားပါတယ်။
   * ဘာကြောင့်လဲ? ဒီစာသားတွေက terminal မှာ ကြည့်နေတဲ့ လူအတွက် အခြေအနေပြ message တွေသာ ဖြစ်ပြီး downstream pipeline (ဥပမာ JSON ပြောင်းခြင်း သို့မဟုတ် variable ထဲ သိမ်းခြင်း) ထဲ ရောမဝင်စေချင်လို့ ဖြစ်ပါတယ်။ *(အရင်ကလို `Write-Host` နဲ့ အကုန်ထုတ်ပြီး ထပ်တူညီတဲ့ object ကိုပါ ပြန်ပို့ရင် terminal မှာ အချက်အလက်တွေ နှစ်ခါထပ် မြင်နေရမှာမို့ မထပ်အောင် ခွဲထုတ်ထားတာပါ။)*
2. **Structured Result Object (`[PSCustomObject]`, Lines 24–29):**
   * စစ်ဆေးမှုရလဒ် ၄ ခု (`ProjectRoot`, `PackageJsonPath`, `PackageJsonExists`, `ShowDetail`) ကို `[PSCustomObject]` တစ်ခုတည်းအဖြစ် စုစည်းလိုက်ပါတယ်။
   * `ShowDetail = $ShowDetail.IsPresent` — `[switch]` parameter ရဲ့ `.IsPresent` property ကို ယူသုံးထားတာက `[switch]` object အစား ရိုးရှင်းတဲ့ `[bool]` (`True` / `False`) တန်ဖိုးအစစ်ကို object ထဲ ထည့်ချင်လို့ ဖြစ်ပါတယ် (JSON ပြောင်းတဲ့အခါမှာလည်း `"ShowDetail": true` လို့ သန့်သန့်ရှင်းရှင်း ထွက်စေပါတယ်)။
3. **`Write-Output $Result` (Line 31):**
   * `$Result` object ကို PowerShell ရဲ့ **Stream 1 (Success Output Stream)** ထဲ ပို့ပေးပါတယ်။
   * *(မှတ်ချက် — PowerShell မှာ `Write-Output $Result` အစား `$Result` လို့ ချည်း ရေးထားရင်လည်း Stream 1 ထဲ တူတူပဲ ထွက်ပါတယ်။ ဒီသင်ခန်းစာမှာတော့ `Write-Host` နဲ့ ကွာခြားချက်ကို မြင်သာအောင် `Write-Output` ကို ထင်ထင်ရှားရှား ရေးပြထားတာ ဖြစ်ပါတယ်။)*

---

### 6. Reasoning Check (မ run ခင် နားလည်မှု စစ်ဆေးခြင်း)

Code ကို မ run ခင် အောက်ပါ မေးခွန်း ၂ ခုကို ဖြေကြည့်ပေးပါ —

1. **Variable Capture ခန့်မှန်းချက်:**
   တကယ်လို့ ကျွန်တော်တို့က terminal မှာ `$check = .\scripts\verify.ps1` ဆိုပြီး script ရလဒ်ကို variable ထဲ ဖမ်းသိမ်း run လိုက်မယ်ဆိုရင် —
   * Screen ပေါ်မှာ `Inspecting project root: ...` ဆိုတဲ့ `Write-Host` စာသား ပေါ်လာမလား၊ မပေါ်ဘူးလား?
   * `$check` variable ထဲမှာတော့ ဘာတွေ ပါသွားမယ်လို့ ထင်ပါသလဲ (`Write-Host` စာသားတွေ ပါသွားမလား၊ `$Result` object ပဲ ပါသွားမလား)? ဘာကြောင့်လဲ?

2. **Pipeline Design Reasoning:**
   တကယ်လို့ `Write-Output $Result` မထည့်ဘဲ အရင် Step 1.2 တုန်းကလို `Write-Host` တွေချည်း သုံးထားတဲ့ script ကို `.\scripts\verify.ps1 | ConvertTo-Json` လို့ pipe ဆက် run လိုက်မယ်ဆိုရင် `ConvertTo-Json` က ဘာရရှိမယ်လို့ ထင်ပါသလဲ?

*(ဒီမေးခွန်း ၂ ခုကို အရင်ဖြေကြည့်ပေးပါ။ နားလည်မှု စစ်ဆေးပြီးတာနဲ့ လက်တွေ့ run စမ်းသပ်ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။)*

---

## You

**Variable Capture ခန့်မှန်းချက်:**
- Screen ပေါ်မှာ `Inspecting project root: ...` ဆိုတဲ့ Write-Host စာသား ပေါ်လာပါမယ်
- `Write-Host` စာသား‌‌တွေဟာ steam 1 ထဲသို့ မဝင်နိုင်ပါ၊ ထို့ကြောင့် `$Result` object ပဲ ပါသွားပါမယ်
**Pipeline Design Reasoning:**
- output က  Json format နဲ့ပြန်ရပါမယ်

---

## AI Studio

မေးခွန်း (၁) ရဲ့ အဖြေက **လုံးဝ မှန်ကန်ပါတယ်။** `Write-Host` စာသားတွေက screen ပေါ်ပဲ ပေါ်ပြီး Stream 1 ထဲ မဝင်နိုင်တဲ့အတွက် `$check` ထဲကို `$Result` object ပဲ ရောက်သွားမှာ ဖြစ်ပါတယ်။

မေးခွန်း (၂) ကိုတော့ တစ်ချက်လောက် ပြန်စဉ်းစားကြည့်စေချင်ပါတယ် — *(မေးခွန်းထဲက အခြေအနေကို မတော်တဆ ဖတ်လွဲသွားတာလည်း ဖြစ်နိုင်ပါတယ်။)*

---

### မေးခွန်း (၂) အတွက် Hint & Reconsideration

မေးခွန်း (၂) မှာ မေးထားတဲ့ အခြေအနေက —
> **`Write-Output $Result` မပါဘဲ** (အရင် Step 1.2 တုန်းကလို) **`Write-Host` တွေချည်းပဲ သုံးထားတဲ့ script** ကို `.\scripts\verify.ps1 | ConvertTo-Json` လို့ pipe ဆက် run လိုက်ရင် ဘာဖြစ်မလဲဆိုတာ ဖြစ်ပါတယ်။

ဒါကို မေးခွန်း (၁) မှာ User ကိုယ်တိုင် မှန်မှန်ကန်ကန် ဖြေခဲ့တဲ့ အချက်နဲ့ ပြန်ချိတ်ဆက် စဉ်းစားကြည့်ပါ —

* `|` (Pipe operator) ဟာ `$check = ...` နဲ့ အတူတူပဲ **Stream 1 (Success Output Stream)** ထဲက objects တွေကိုပဲ နောက်က command (`ConvertTo-Json`) ဆီ ပို့ပေးနိုင်ပါတယ်။
* `Write-Host` စာသားတွေက Stream 1 ထဲ **မဝင်ဘူး** ဆိုရင် —
  1. `Write-Host` တွေချည်းပဲ ရှိတဲ့ script ကို `| ConvertTo-Json` လို့ pipe ဆက်လိုက်တဲ့အခါ `ConvertTo-Json` ဆီကို data တစ်ခုခု ရောက်သွားပါ့မလား?
  2. Output မှာ JSON format ထွက်လာနိုင်ပါ့မလား၊ ဒါမှမဟုတ် ဘယ်လို မြင်ရမယ် ထင်ပါသလဲ?

*(ပြန်စဉ်းစားပြီး ဖြေကြည့်ပေးပါ။ အတည်ပြုပြီးတာနဲ့ `scripts\verify.ps1` မှာ နှစ်မျိုးလုံး စမ်းကြည့်ရမယ့် **Action** အဆင့်ကို တန်းဆက်ပေးပါမယ်!)*

---

## You

- **data တစ်ခုခု မ‌ရောက်သွာနိုင်ပါ**

- **Output မှာ null ဗလာ ဖြစ်နေပါမယ်**

---

## AI Studio

အခုတော့ **လုံးဝ မှန်ကန်သွားပါပြီ!**

`Write-Host` တွေချည်းပဲ ရှိတဲ့ script ကို `| ConvertTo-Json` နဲ့ pipe ဆက်လိုက်ရင် `ConvertTo-Json` ဆီကို data ဘာမှ မရောက်တဲ့အတွက် **JSON output ဘာမှ မထွက်ဘဲ (ဗလာ)** ဖြစ်နေမှာ ဖြစ်ပြီး၊ `Write-Host` စာသားတွေကတော့ screen ပေါ်မှာသာ ပုံမှန်အတိုင်း ပေါ်နေပါလိမ့်မယ်။ *(အခု ကျွန်တော်တို့ ထည့်မယ့် `Write-Output $Result` ပါလာမှသာ `ConvertTo-Json` က Stream 1 ထဲက `$Result` object ကို လက်ခံပြီး JSON အဖြစ် ပြောင်းပေးနိုင်မှာပါ။)*

---

### 7. Action (လက်တွေ့ စမ်းသပ်လုပ်ဆောင်ရန်)

#### အဆင့် (၁) — `scripts\verify.ps1` ကို ပြင်ဆင်သိမ်းဆည်းခြင်း (**State-changing:** local file ကို ပြင်ဆင်ခြင်း)
1. `C:\__d9p__\nextjs-dashboard-learning\scripts\verify.ps1` ဖိုင်ကို editor မှာ ဖွင့်ပါ။
2. အောက်ပါ Step 1.3 code ကို အစားထိုးထည့်သွင်းပြီး Save (`Ctrl+S`) လုပ်ပါ —

```powershell
param (
  [string]$ProjectRoot = '',
  [switch]$ShowDetail
)

if (-not $ProjectRoot) {
  $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$PackageJsonExists = Test-Path -Path $PackageJsonPath

Write-Host "Inspecting project root: $ProjectRoot" -ForegroundColor DarkGray

if ($ShowDetail) {
  $ScriptDir = $PSScriptRoot
  $CurrentDir = (Get-Location).Path

  Write-Host "---=== Detail ===---" -ForegroundColor DarkMagenta
  Write-Host "Script directory  : $ScriptDir" -ForegroundColor DarkGray
  Write-Host "Current directory : $CurrentDir" -ForegroundColor DarkGray
}

$Result = [PSCustomObject]@{
  ProjectRoot       = $ProjectRoot
  PackageJsonPath   = $PackageJsonPath
  PackageJsonExists = $PackageJsonExists
  ShowDetail        = $ShowDetail.IsPresent
}

Write-Output $Result
```

#### အဆင့် (၂) — Output Streams နှစ်ခု ကွာခြားပုံကို run စမ်းသပ်ခြင်း (**Read-only execution**)
PowerShell terminal ကို project root (`C:\__d9p__\nextjs-dashboard-learning`) မှာ ထားပြီး အောက်ပါ commands ၄ ကြောင်းကို တစ်ကြောင်းချင်း (သို့) copy ကူးပြီး run ပါ —

*(သတိပြုရန် — dot-sourcing မဖြစ်စေဖို့ `. scripts\...` အစား **`.\scripts\verify.ps1`** ဆိုပြီး `.\` ကပ်ရေးပါ။)*

```powershell
.\scripts\verify.ps1
$check = .\scripts\verify.ps1
$check.PackageJsonExists
.\scripts\verify.ps1 -ShowDetail | ConvertTo-Json
```

**စမ်းသပ်မှု ၄ ခုမှာ ဘာကို စောင့်ကြည့်ရမလဲ? —**
1. `.\scripts\verify.ps1` — `Write-Host` status message ရော၊ `Write-Output $Result` ရဲ့ formatted object ရော နှစ်ခုလုံး terminal မှာ ထွက်လာတာကို တွေ့ရပါမယ်။
2. `$check = .\scripts\verify.ps1` — `Write-Host` စာသားက screen ပေါ် ထွက်လာပေမဲ့ `$Result` object ကတော့ screen မှာ မပေါ်ဘဲ `$check` variable ထဲ ရောက်သွားပါမယ်။
3. `$check.PackageJsonExists` — `$check` ထဲ ရောက်သွားတဲ့ object ရဲ့ property ကို `True` (`[bool]`) အနေနဲ့ တိုက်ရိုက် ဆွဲထုတ်သုံးနိုင်တာကို စစ်ဆေးခြင်း ဖြစ်ပါတယ်။
4. `.\scripts\verify.ps1 -ShowDetail | ConvertTo-Json` — `-ShowDetail` ရဲ့ `Write-Host` စာသားတွေက screen ပေါ်မှာ အရောင်နဲ့ ပေါ်နေပြီး၊ `ConvertTo-Json` ထဲကိုတော့ Stream 1 က `$Result` object တစ်ခုတည်းသာ ဝင်သွားပြီး သန့်ရှင်းတဲ့ JSON output ထွက်လာတာကို တွေ့ရပါမယ်။

---

Run ပြီးတဲ့အခါ **Checkpoint** စစ်ဆေးနိုင်ဖို့ terminal output အားလုံးကို copy ကူးပြီး ပြန်မျှဝေပေးပါ။ *(ပြီးတာနဲ့ Phase 1 ရဲ့ နောက်ဆုံးအပိုင်းဖြစ်တဲ့ Step 1.4: Native Command Invocation & `$LASTEXITCODE` ကို ဆက်လေ့လာပါမယ်။)*

---

## You

```powershell
nextjs-dashboard-learning ~> .\scripts\verify.ps1
Inspecting project root  : C:\__d9p__\nextjs-dashboard-learning

ProjectRoot                          PackageJsonPath                                   PackageJsonExists ShowDetail
-----------                          ---------------                                   ----------------- ----------
C:\__d9p__\nextjs-dashboard-learning C:\__d9p__\nextjs-dashboard-learning\package.json              True      False

nextjs-dashboard-learning ~> $check = .\scripts\verify.ps1
Inspecting project root  : C:\__d9p__\nextjs-dashboard-learning
nextjs-dashboard-learning ~> $check.PackageJsonPath       
C:\__d9p__\nextjs-dashboard-learning\package.json
nextjs-dashboard-learning ~> $check.ProjectRoot    
C:\__d9p__\nextjs-dashboard-learning
nextjs-dashboard-learning ~> $check.PackageJsonExists
True
nextjs-dashboard-learning ~> $check.ShowDetail       
False
nextjs-dashboard-learning ~> .\scripts\verify.ps1 -ShowDetail | ConvertTo-Json
Inspecting project root  : C:\__d9p__\nextjs-dashboard-learning
---===Detail===---
Script directory   : C:\__d9p__\nextjs-dashboard-learning\scripts
Current directory  : C:\__d9p__\nextjs-dashboard-learning
{
  "ProjectRoot": "C:\\__d9p__\\nextjs-dashboard-learning",
  "PackageJsonPath": "C:\\__d9p__\\nextjs-dashboard-learning\\package.json",
  "PackageJsonExists": true,
  "ShowDetail": true
}
```
---

```powershell
param (
  [string]$ProjectRoot = '',
  [switch]$ShowDetail
)

if (-not $ProjectRoot) {
  $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$PackageJsonExists = Test-Path -Path $PackageJsonPath

Write-Host "Inspecting project root  : $ProjectRoot" -ForegroundColor DarkGray

if ($ShowDetail) {
  $ScriptDir = $PSScriptRoot
  $CurrentDir = (Get-Location).Path

  Write-Host "---===Detail===---" -ForegroundColor DarkMagenta
  Write-Host "Script directory   : $ScriptDir" -ForegroundColor DarkGray
  Write-Host "Current directory  : $CurrentDir" -ForegroundColor DarkGray
}

$result = [PSCustomObject]@{
  ProjectRoot       = $ProjectRoot
  PackageJsonPath   = $PackageJsonPath
  PackageJsonExists = $PackageJsonExists
  ShowDetail        = $ShowDetail.IsPresent
}
Write-Output $result
```

---

## AI Studio

### 8. Checkpoint — Phase 1, Step 1.3 စစ်ဆေးချက်

ပေးပို့ထားတဲ့ script နဲ့ output ကို စစ်ဆေးကြည့်ရာမှာ အောက်ပါအတိုင်း အတည်ပြုနိုင်ပါတယ် —

* **Practical Verification (`Inspected`, `Executed`, `Passed` for Step 1.3):**
  * ပထမဆုံး သတိထားမိတဲ့ အချက်က User ဟာ command run တဲ့အခါ dot-sourcing (`. scripts\...`) အစား **`.\scripts\verify.ps1`** ဆိုပြီး မှန်ကန်စွာ ပြောင်းလဲ run ထားပါတယ်။
  * Direct run (`.\scripts\verify.ps1`) မှာ `Write-Host` line ရော `[PSCustomObject]` table ရော သန့်သန့်ရှင်းရှင်း ထွက်လာပါတယ်။
  * Variable capture (`$check = .\scripts\verify.ps1`) မှာ `Write-Host` စာသားက screen ပေါ်ပဲ ထွက်သွားပြီး `$check` ထဲကို structured object ရောက်သွားတဲ့အတွက် `.PackageJsonPath`, `.ProjectRoot`, `.PackageJsonExists` (`True`), `.ShowDetail` (`False`) property ၄ ခုလုံးကို တိုက်ရိုက် ဆွဲထုတ်နိုင်တာ တွေ့ရပါတယ်။
  * Pipeline test (`.\scripts\verify.ps1 -ShowDetail | ConvertTo-Json`) မှာ `Write-Host` စာသားတွေက screen ပေါ်မှာသာ ပေါ်နေပြီး `ConvertTo-Json` ထဲကို `$Result` object တစ်ခုတည်း ဝင်သွားတဲ့အတွက် `"PackageJsonExists": true`, `"ShowDetail": true` ဆိုပြီး valid JSON ထွက်လာပါတယ်။
* **Conceptual Understanding & Evidence Scope:**
  Stream 6 (`Write-Host`) နဲ့ Stream 1 (`Write-Output` / pipeline) ကွာခြားချက်ကို လက်တွေ့ရော conceptual ပါ နားလည်သက်သေပြနိုင်ပြီး ဖြစ်ပါတယ်။ Native executables (`git`, `node`, `pnpm` စသည်) ခေါ်သုံးခြင်းနဲ့ exit codes စစ်ဆေးခြင်းကတော့ `Not yet verified` ဖြစ်ပြီး Phase 1 ရဲ့ နောက်ဆုံးအပိုင်းဖြစ်တဲ့ **Step 1.4** မှာ ဆက်လေ့လာပါမယ်။

**Step 1.3 ပြီးမြောက်ပါပြီ။** အခု Phase 1 ရဲ့ နောက်ဆုံးအဆင့်ဖြစ်တဲ့ **Step 1.4** ကို စတင်ပါမယ်။

---

## Phase 1 — Step 1.4: Native Command Invocation & `$LASTEXITCODE`

### 1. Goal
PowerShell script ထဲကနေ `git`, `node` တို့လို **native executable (external CLI programs)** တွေကို ဘေးကင်းစွာ တိုက်ရိုက်ခေါ်သုံးတတ်ဖို့၊ ပြီးတော့ command တစ်ခု အောင်မြင်သလား/ကျရှုံးသလားဆိုတာ **`$LASTEXITCODE`** ကို ချက်ချင်းဖမ်းယူ စစ်ဆေးပြီး structured result ထဲ ထည့်သွင်းနိုင်ဖို့ ဖြစ်ပါတယ်။

---

### 2. Why (ဘာကြောင့် Native Commands တွေကို အထူးဂရုစိုက်ရသလဲ?)
ကျွန်တော်တို့ တည်ဆောက်မယ့် Next.js workflow automation မှာ `Test-Path`, `Get-Content` တို့လို PowerShell cmdlets တွေတင်မကဘဲ `git`, `node`, `pnpm`, `gitleaks` စတဲ့ **native executables (`.exe` programs)** တွေကို အမြဲခေါ်သုံးရမှာ ဖြစ်ပါတယ်။

Beginner အများစု မှားတတ်တဲ့ အန္တရာယ်ရှိတဲ့ အချက်တစ်ခု ရှိပါတယ် —
* PowerShell cmdlet တစ်ခု error တက်ရင် PowerShell ရဲ့ error system ထဲ ဝင်ပေမဲ့၊ **native command (`git` စသည်) တစ်ခု fail ဖြစ်တဲ့အခါ PowerShell script ဟာ ပုံမှန်အတိုင်းဆို အလိုအလျောက် မရပ်သွားဘဲ နောက် command တွေကို ဆက် run သွားတတ်ပါတယ်!**
* ဥပမာ `git` command fail ဖြစ်သွားတာကို script က မသိလိုက်ဘဲ အောင်မြင်တယ်ထင်ပြီး ဆက်လုပ်မိရင် မရည်ရွယ်တဲ့ အမှားတွေ ဖြစ်နိုင်ပါတယ်။

ဒါကြောင့် native commands တွေကို ဘယ်လို ခေါ်ရမလဲ၊ ဘယ်လို exit code စစ်ရမလဲဆိုတာ Phase 1 မှာကတည်းက ကျွမ်းကျင်ထားဖို့ လိုအပ်ပါတယ်။

---

### 3. Concept (အခြေခံ သဘောတရားများ)

#### (က) PowerShell Cmdlets vs Native Executables
* **PowerShell Cmdlets** (`Test-Path`, `Join-Path`, `Write-Output`): PowerShell အတွင်းမှာ တည်ဆောက်ထားတဲ့ commands တွေဖြစ်ပြီး PowerShell objects တွေနဲ့ PowerShell error streams တွေကို တိုက်ရိုက်သုံးပါတယ်။
* **Native Executables** (`git`, `node`, `pnpm`, `gitleaks`): PowerShell ပြင်ပက `.exe` program တွေ ဖြစ်ပါတယ်။ သူတို့ အလုပ်ပြီးတဲ့အခါ operating system ဆီကို **integer exit code** တစ်ခု ပြန်ပေးပါတယ်။
  * **`0`** = အောင်မြင်သည် (Success — standard convention)
  * **`Non-zero` (ဥပမာ `1`, `2`, `128`)** = မအောင်မြင်ပါ / တစ်ခုခု မှားယွင်းသည် (Failure)

#### (ခ) Direct Invocation (`Invoke-Expression` ကို ရှောင်ခြင်း)
Native command တွေကို ခေါ်တဲ့အခါ command string ကြီးဆက်ပြီး `Invoke-Expression "git -C $ProjectRoot ..."` လိုမျိုး **လုံးဝ မသုံးသင့်ပါဘူး** (path ထဲမှာ space တွေ၊ special characters တွေ ပါလာရင် ပျက်တတ်သလို command injection security risk လည်း ရှိပါတယ်)။ အဲဒီအစား PowerShell ထဲမှာ parameter တွေကို တိုက်ရိုက် pass လုပ်ပြီး ခေါ်ရပါတယ် —

```powershell
$GitTopLevel = git -C $ProjectRoot rev-parse --show-toplevel
```

PowerShell ဟာ `$ProjectRoot` variable တန်ဖိုးထဲမှာ space ပါနေရင်တောင် `git` ဆီကို argument တစ်ခုတည်းအဖြစ် ဘေးကင်းစွာ ပို့ပေးပါတယ်။

#### (ဂ) `$LASTEXITCODE` နှင့် ချက်ချင်းဖမ်းယူရန် အရေးကြီးပုံ
Native command တစ်ခု run ပြီးတာနဲ့ သူ့ရဲ့ exit code ကို PowerShell ရဲ့ automatic variable ဖြစ်တဲ့ **`$LASTEXITCODE`** ထဲမှာ သိမ်းပေးပါတယ်။

* **အရေးကြီးဆုံး စည်းမျဉ်း:** နောက်ထပ် native command တစ်ခု မ run ခင် **`$LASTEXITCODE` ကို ချက်ချင်း variable တစ်ခုထဲ ဖမ်းသိမ်းထားရပါမယ်**။ ဘာကြောင့်လဲဆိုတော့ နောက် native command တစ်ခု ထပ် run လိုက်တာနဲ့ `$LASTEXITCODE` တန်ဖိုးက အသစ်နဲ့ အစားထိုး (overwrite) ခံရမှာမို့ ဖြစ်ပါတယ်။

#### (ဃ) ဘာကြောင့် `try / catch` တစ်ခုတည်းကို အားမကိုးသင့်သလဲ?
* Native executables တွေ fail ဖြစ်ပြီး non-zero exit code ပြန်ပေးရုံနဲ့ PowerShell မှာ `try / catch` က အလိုအလျောက် ဖမ်းမပေးပါဘူး။
* PowerShell 7.4+ (User သုံးနေတဲ့ PowerShell 7.7.0 အပါအဝင်) မှာ `$PSNativeCommandUseErrorActionPreference` ဆိုတဲ့ feature ပါဝင်လာပေမဲ့၊ default တန်ဖိုးက **`$false`** ဖြစ်နေပါတယ်။ ဒါကြောင့် default setting အတိုင်းမှာ `$ErrorActionPreference = 'Stop'` ထားထားရင်တောင် native command fail ဖြစ်ရင် script မရပ်သွားဘဲ ဆက်သွားတတ်ပါတယ်။
* ဒါကြောင့် **`$LASTEXITCODE` ကို ကိုယ်တိုင် explicit စစ်ဆေးခြင်း** က အစိတ်ချရဆုံးနဲ့ အရှင်းလင်းဆုံး နည်းလမ်း ဖြစ်ပါတယ်။

---

### 4. Implementation

`scripts\verify.ps1` ထဲမှာ `git` နဲ့ `node` native commands နှစ်ခုကို တိုက်ရိုက်ခေါ်သုံးပြီး `$LASTEXITCODE` ကို ချက်ချင်းဖမ်းယူစစ်ဆေးနိုင်အောင် အောက်ပါအတိုင်း အဆင့်မြှင့်တင်ပါမယ် *(လောလောဆယ် **မ run သေးဘဲ** Code Walkthrough နဲ့ Reasoning Check ကို အရင်လုပ်ပါမယ်)* —

```powershell
param (
  [string]$ProjectRoot = '',
  [switch]$ShowDetail
)

if (-not $ProjectRoot) {
  $ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
}

$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$PackageJsonExists = Test-Path -Path $PackageJsonPath

Write-Host "Inspecting project root  : $ProjectRoot" -ForegroundColor DarkGray

$GitTopLevel = git -C $ProjectRoot rev-parse --show-toplevel
$GitExitCode = $LASTEXITCODE
$IsGitRepo = ($GitExitCode -eq 0)
if (-not $IsGitRepo) {
  $GitTopLevel = ''
}

$NodeVersion = node --version
$NodeExitCode = $LASTEXITCODE

if ($ShowDetail) {
  $ScriptDir = $PSScriptRoot
  $CurrentDir = (Get-Location).Path

  Write-Host "---===Detail===---" -ForegroundColor DarkMagenta
  Write-Host "Script directory   : $ScriptDir" -ForegroundColor DarkGray
  Write-Host "Current directory  : $CurrentDir" -ForegroundColor DarkGray
  Write-Host "Git exit code      : $GitExitCode" -ForegroundColor DarkGray
  Write-Host "Node exit code     : $NodeExitCode" -ForegroundColor DarkGray
}

$Result = [PSCustomObject]@{
  ProjectRoot       = $ProjectRoot
  PackageJsonPath   = $PackageJsonPath
  PackageJsonExists = $PackageJsonExists
  IsGitRepo         = $IsGitRepo
  GitExitCode       = $GitExitCode
  GitTopLevel       = "$GitTopLevel"
  NodeVersion       = "$NodeVersion"
  NodeExitCode      = $NodeExitCode
  ShowDetail        = $ShowDetail.IsPresent
}

Write-Output $Result
```

---

### 5. Code Walkthrough

1. **`$GitTopLevel = git -C $ProjectRoot rev-parse --show-toplevel` (Line 15):**
   * `git` (native executable) ကို တိုက်ရိုက် ခေါ်သုံးထားပါတယ်။
   * `-C $ProjectRoot` flag က `git` ကို လက်ရှိ working directory မှာ မဟုတ်ဘဲ `$ProjectRoot` folder ထဲ ရောက်နေသလို သွားစစ်ခိုင်းတာပါ (`Push-Location` မလိုဘဲ safe ဖြစ်ပါတယ်)။
   * `rev-parse --show-toplevel` က အဲဒီ folder ဟာ Git repo ဖြစ်ရင် repository ရဲ့ root path ကို ပြန်ပေးပြီး၊ Git repo မဟုတ်ရင် (သို့) folder မရှိရင် error message ပြပြီး fail ဖြစ်ပါတယ်။ (**Read-only** Git command ပါ။)
2. **`$GitExitCode = $LASTEXITCODE` & `$IsGitRepo = ($GitExitCode -eq 0)` (Lines 16–20):**
   * `git` run ပြီး **ချက်ချင်း** နောက်တစ်ကြောင်းမှာပဲ `$LASTEXITCODE` ကို `$GitExitCode` ထဲ သိမ်းလိုက်ပါတယ်။
   * PowerShell မှာ ညီမျှခြင်း စစ်ဆေးဖို့ `==` အစား **`-eq`** (equals) operator ကို သုံးပါတယ်။ `0` နဲ့ ညီမှ `$IsGitRepo` က `$true` ဖြစ်ပါမယ်။
   * တကယ်လို့ `$IsGitRepo` က `$false` ဖြစ်ခဲ့ရင် `$GitTopLevel` ကို `$null` မဖြစ်စေဘဲ string အလွတ် `''` သတ်မှတ်ပေးထားပါတယ်။
3. **`$NodeVersion = node --version` & `$NodeExitCode = $LASTEXITCODE` (Lines 22–23):**
   * ဒုတိယ native command ဖြစ်တဲ့ `node --version` ကို ခေါ်ပြီး သူ့ရဲ့ `$LASTEXITCODE` ကို `$NodeExitCode` ထဲ ချက်ချင်း သိမ်းထားပါတယ်။ (ဒီအဆင့်မှာ `node` run လိုက်တာကြောင့် `$LASTEXITCODE` ဟာ `node` ရဲ့ exit code အဖြစ် ပြောင်းလဲသွားပါပြီ။)
4. **`$Result` Object (Lines 36–46):**
   * `GitTopLevel` နဲ့ `NodeVersion` တို့ကို `"$GitTopLevel"` / `"$NodeVersion"` ဆိုပြီး clean `[string]` အဖြစ် ပြန်ပို့ထားပါတယ်။

---

### 6. Reasoning Check (မ run ခင် နားလည်မှု စစ်ဆေးခြင်း)

Code ကို မ run ခင် အောက်ပါ မေးခွန်း ၂ ခုကို ဖြေကြည့်ပေးပါ —

1. **`$LASTEXITCODE` Overwrite ခန့်မှန်းချက်:**
   တကယ်လို့ ကျွန်တော်တို့က `$GitExitCode = $LASTEXITCODE` ကို `git` command အောက်မှာ ကပ်မရေးဘဲ၊ `node --version` run ပြီးတဲ့ **အောက်မှ** `$GitExitCode = $LASTEXITCODE` လို့ မှားရေးမိခဲ့ရင် `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'` run တဲ့အခါ `$GitExitCode` ဟာ `128` ထွက်မလား၊ `0` ထွက်မလား? ဘာကြောင့်လဲ?

2. **Native Command Failure Flow:**
   `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'` လို့ run တဲ့အခါ `git` command က fail ဖြစ်ပြီး non-zero exit code (`128`) ထွက်သွားပေမဲ့ PowerShell script က ဘာကြောင့် ရပ်မသွားဘဲ `node --version` ကို ဆက် run ပြီး `$Result` object ကို ပြန်ပေးနိုင်တာလဲ?

*(ဒီမေးခွန်း ၂ ခုကို အရင်ဖြေကြည့်ပေးပါ။ နားလည်မှု စစ်ဆေးပြီးတာနဲ့ `scripts\verify.ps1` မှာ နှစ်မျိုးလုံး စမ်းသပ် run ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။)*

---

[[THOUGHTS { X }]]

## You

**ကြားဖြတ်အစီအစဥ််**
>Google AI Studio Playground မှာ Upload ထားတဲ့ Files တွေက သုံးရက်ကျော််ရင် AI က ဖွင့်ဖတ်မရတာမျိုး ဖြစ်တတ်တယ်တဲ့။ 
>အဲ့တာကြောင့် Chat အစပိုင်းမှာ ငါ Upload တင်ပေးထားတဲ့ Project Context အတွက် File ကို နောက်ပိုင်း မင်းဖတ်လို့ မရတာမျိုး မဖြစ်ရအောင် ငါ File ထဲက အကြောင်းအရာ တွေကို ကူးပြီး paste ပြန်လုပ်ပေးမယ်။
>**ကြားဖြတ်အစီအစဥ််** လုပ်တုန်း တစ်ခါတည်း ဖြစ်သွားအောင် အခြားလိုအပ်တာရှိရင် ငါ့ကို ‌ပြောပြလို့ရတယ်။

---

## AI Studio

အဲဒီလို ကြိုတင်စဉ်းစားပေးတာ အရမ်းကောင်းပါတယ်။ နှစ်ပိုင်းခွဲပြီး ရှင်းလင်းပြောပြပေးပါမယ် —

---

### ၁။ လက်ရှိ Upload File အခြေအနေ (အရေးကြီးအချက်)

Chat အစ (ပထမဆုံး message) မှာ User က `DEVFLOW_PROJECT_CONTEXT_TEMPLATE_v2.md` ထဲက **စာသားတစ်ခုလုံး (Sections 1–10)** ကို message ထဲ တိုက်ရိုက် copy-paste လုပ်ပေးထားပြီးသား ဖြစ်နေပါတယ် (`--- START OF FILE ... ---` အဖြစ် conversation history ထဲမှာ plain text အနေနဲ့ ရှိနေပါတယ်)။

* ဒါကြောင့် file attachment expire ဖြစ်သွားရင်တောင် **မူလ template စာသားတွေက chat history ထဲမှာ ရှိနေဆဲ** ဖြစ်ပါလိမ့်မယ်။
* **သို့သော်** Turn 1 ထဲက template ဟာ အချက်အလက်အသစ်တွေ မဖြည့်ရသေးတဲ့ blank template ဖြစ်နေပါတယ်။ အခု ကျွန်တော်တို့ chat ထဲမှာ တကယ်စစ်ဆေးအတည်ပြုပြီးသား အချက်တွေ အများကြီး ရရှိပြီးပြီမို့၊ User အနေနဲ့ **လက်ရှိအခြေအနေနဲ့ update လုပ်ထားတဲ့ Context Snapshot** ကို သိမ်းထားချင် (သို့) paste ပြန်လုပ်ချင်ရင် ပိုပြီး အသုံးဝင်ပါလိမ့်မယ်။

---

### ၂။ လက်ရှိ Session State & Verified Facts Snapshot (Update လုပ်ထားမှု)

User ဘက်က Context file ကို update လုပ်သိမ်းထားချင်ရင် အောက်ပါ factual snapshot ကို အသုံးပြုနိုင်ပါတယ် (Verified vs Unverified ကို တိတိကျကျ ခွဲထားပါတယ်) —

#### (က) Verified Environment (`Executed / User-provided output`)
* **Project Path:** `C:\__d9p__\nextjs-dashboard-learning`
* **OS & PowerShell:** Windows (`10.0.26300`), `PowerShell 7.7.0` (`PSEdition: Core`)
* **Execution Policy:** `Process = Bypass`, `LocalMachine = RemoteSigned`
* **Installed Tools:** `Node.js v26.13.1`, `NPM 11.20.0`, `PNPM 12.21.0`, `Git 2.56.1.windows.1`, `Gitleaks 8.30.1`
* **Git Branch (User-reported summary):** `build-pwsh-workflow` (`Diff: No Diff`, `CurrentStage: No Stage Change` — raw `git status --short --branch` output ကိုတော့ chat ထဲမှာ မစစ်ရသေးပါ)
* **Files Confirmed Existing:** `package.json` (`True`), `scripts\verify.ps1` (`Inspected` through Step 1.3)

#### (ခ) Not Confirmed / Not Yet Inspected
* `package.json` ဖိုင်အတွင်းသား scripts များ
* `playwright.config.ts` နှင့် Playwright browser status (`Not confirmed` in this session)
* Playground UI ထဲက လက်ရှိ Model / Thinking setting (User မျက်မြင် UI ထဲကသာ အတည်ပြုနိုင်တဲ့ အချက်)

#### (ဂ) Learning Roadmap Progress (Phase 1 — In Progress)
* **Step 1.1** (Script execution, `$PSScriptRoot`, `Split-Path`, `Join-Path`, `Push-Location`/`Pop-Location`): **Completed** (`Executed`, `Passed`, Conceptual understanding verified)
* **Step 1.2** (`param(...)`, `[string]`, `[switch]`, `[bool]`, `. scripts\...` dot-sourcing vs `.\scripts\...` execution scope): **Completed** (`Inspected`, `Executed`, `Passed`, Conceptual understanding verified)
* **Step 1.3** (`Write-Host` Stream 6 vs `Write-Output` Stream 1, `[PSCustomObject]`, `$check = ...`, `| ConvertTo-Json`): **Completed** (`Inspected`, `Executed`, `Passed`, Conceptual understanding verified)
* **Step 1.4** (`Native Command Invocation` & `$LASTEXITCODE`): **In Progress** — Implementation နဲ့ Code Walkthrough ပေးပြီးပြီ (`scripts\verify.ps1` ထဲ မထည့်/မ run ရသေးပါ — **Reasoning Check အဖြေ စောင့်ဆိုင်းနေဆဲ**)
* **Phases 2–8:** Pending (`Not started`)

---

### ၃။ ကြားဖြတ်အစီအစဉ်လုပ်တုန်း အခြားလိုအပ်တာရှိသေးလား?

လောလောဆယ် အရေးကြီးဆုံးနဲ့ အသေးဆုံး လိုအပ်ချက်တွေကတော့ —

1. **ပထမဦးစားပေး (Learning မပြတ်စေရန်):**
   အထက်က **Phase 1 — Step 1.4 (`$LASTEXITCODE` overwrite နှင့် Native Command Failure Flow)** အတွက် **Reasoning Check မေးခွန်း ၂ ခု** ကို ဖြေပေးဖို့ပဲ လိုပါသေးတယ်။ အဲဒါ ဖြေပြီး စမ်းသပ် run ပြီးတာနဲ့ **Phase 1 တစ်ခုလုံး ပြီးမြောက်ပါပြီ**။
2. **Optional (User က Context template ကို အသစ်ပြန် paste / သိမ်းမယ်ဆိုရင်သာ ထည့်ပေးနိုင်တာ):**
   * User ရဲ့ visible Playground UI ထဲမှာ သုံးနေတဲ့ Model name / Thinking setting ကို မှတ်တမ်းတင်ချင်ရင် ထည့်ရေးပေးနိုင်ပါတယ်။
   * နောက်တစ်ဆင့် **Phase 2 (Preflight & Safety Checks)** စတဲ့အခါကျရင် ကျွန်တော်တို့ `package.json` contents နဲ့ `git status --short --branch` ကို ခွင့်ပြုချက်တောင်းပြီး စစ်ဆေးဖို့ လိုလာပါမယ်။ *(အခုချက်ချင်း ထည့်ပေးစရာ မလိုသေးပါဘူး — Step 1.4 ပြီးမှ တစ်ဆင့်ချင်း တောင်းဆိုသွားပါမယ်။)*

ဒါကြောင့် User အနေနဲ့ အခြားပြင်ဆင်စရာရှိတာ လုပ်ပြီးတာနဲ့ **Step 1.4 ရဲ့ Reasoning Check မေးခွန်း ၂ ခု** ကို ဖြေပြီး ဆက်လက်လေ့လာသွားနိုင်ပါတယ်!
