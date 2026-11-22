ပေးပို့ပေးတဲ့ `package.json`, `playwright.config.ts` နဲ့ environment အချက်အလက်တွေကို ဖတ်ရှုမှတ်သားပြီးပါပြီ။

* `package.json` (inspected) ထဲမှာ `typecheck`, `build`, `test:e2e`, `clean` စတဲ့ project scripts တွေကို တွေ့ရပါတယ် — ဒါတွေကို **Phase 5 (Project Verification Pipeline)** ရောက်တဲ့အခါ အသုံးချသွားပါမယ်။
* `"workflow"` script က `./scripts/workflow.ps1` ကို ညွှန်းထားတာကိုလည်း တွေ့ရပါတယ် (လောလောဆယ် `scripts/` folder ထဲမှာ ဘာမှမရှိသေးတဲ့အတွက် architecture rule အတိုင်း verification နဲ့ Git publishing ကို မရောထွေးဘဲ အရင်ဆုံး Phase 1 အခြေခံကို `scripts/verify.ps1` အသေးလေးနဲ့ စတင်သင်ယူကြပါမယ်)။

---

## Phase 1 — Step 1: Script File Execution & `$PSScriptRoot`

### Goal
`scripts/verify.ps1` ဖိုင်အသေးလေးတစ်ခုကို ဖန်တီး run ကြည့်ပြီး، script ကို ဘယ် directory ကနေပဲ run run script တည်နေရာ (`$PSScriptRoot`) နဲ့ project root path ကို တိတိကျကျ တွက်ထုတ်တတ်ဖို့ ဖြစ်ပါတယ်။

### Why
Terminal မှာ script တစ်ခုကို project root (`C:\__d9p__\nextjs-dashboard-learning`) ကနေ run ရင် အဆင်ပြေပေမယ့်၊ တခြား folder (ဥပမာ `scripts/` ထဲ) ကနေ run မိတဲ့အခါ relative path (`.`) တွေက လွဲသွားတတ်ပါတယ်။ Automation script တွေ ယုံကြည်စိတ်ချရဖို့အတွက် *command run တဲ့နေရာ* ထက် *script ဖိုင်တည်ရှိရာနေရာ* ကို အခြေခံပြီး path တွက်တတ်ဖို့ လိုအပ်ပါတယ်။

### Concept
1. **`pwsh -NoProfile -File ...`:** `.ps1` script ကို run တဲ့အခါ `-NoProfile` ထည့်သုံးခြင်းအားဖြင့် သင့်စက်ရဲ့ personal PowerShell profile settings တွေ မရောနှောဘဲ တသမတ်တည်း (clean environment နဲ့) run နိုင်ပါတယ်။ (`package.json` ထဲက `"workflow"` မှာလည်း `-NoProfile` သုံးထားတာကို တွေ့နိုင်ပါတယ်။)
2. **`$PWD` vs `$PSScriptRoot`:**
   * `$PWD` (Present Working Directory) — သင် terminal မှာ **လက်ရှိရောက်နေတဲ့ folder path** ဖြစ်ပါတယ်။ (`cd` လုပ်ရင် ပြောင်းသွားပါတယ်။)
   * `$PSScriptRoot` — PowerShell ရဲ့ automatic variable ဖြစ်ပြီး **လက်ရှိ run နေတဲ့ `.ps1` script ဖိုင် တည်ရှိရာ folder path** ကို အမြဲတမ်း ညွှန်ပြပါတယ်။
3. **Path Construction (`Split-Path` & `Join-Path`):**
   * `Split-Path -Path $PSScriptRoot -Parent` က `scripts/` folder ရဲ့ အပေါ်တစ်ဆင့်ဖြစ်တဲ့ project root folder ကို ရှာပေးပါတယ်။
   * `Join-Path` က Windows/Linux path separator (`\` / `/`) တွေကို စိတ်ပူစရာမလိုဘဲ path တွေကို ဘေးကင်းစွာ ဆက်ပေးပါတယ်။
4. **Variables & `Write-Host`:** PowerShell မှာ variable တွေကို `$` နဲ့ စရေးပါတယ် (ဥပမာ `$ProjectRoot`)။ Screen ပေါ်မှာ လူဖတ်ဖို့ status message ပြတဲ့အခါ `Write-Host` ကို သုံးနိုင်ပါတယ်။ (နောက် step မှာ `Write-Host` နဲ့ pipeline output/returned objects ဘာကွာလဲဆိုတာ ဆက်လေ့လာပါမယ်။)

### Implementation
`C:\__d9p__\nextjs-dashboard-learning\scripts\verify.ps1` ဖိုင်ကို ဖန်တီးပြီး အောက်ပါ code ကို ထည့်ပါ —

```powershell
$ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'

Write-Host "Current Directory (`$PWD)     : $PWD"
Write-Host "Script Folder (`$PSScriptRoot) : $PSScriptRoot"
Write-Host "Project Root                  : $ProjectRoot"
Write-Host "package.json Path             : $PackageJsonPath"
```

*(Note: `"..."` ထဲက ပထမ `` `$PWD `` မှာ backtick `` ` `` ခံထားတာက variable တန်ဖိုး မဖော်ဘဲ `$PWD` ဆိုတဲ့ စာသားအတိုင်း ပေါ်စေချင်လို့ ဖြစ်ပါတယ်။)*

### Action
၁။ `scripts\verify.ps1` ဖိုင်အသစ်ကို ဖန်တီးသိမ်းဆည်းပါ။ (ဖိုင်အသစ် ဖန်တီးခြင်း ဖြစ်ပါတယ်)

၂။ Project root (`C:\__d9p__\nextjs-dashboard-learning`) မှာ ရှိနေချိန် အောက်ပါ read-only command ကို run ပါ —

```powershell
pwsh -NoProfile -File .\scripts\verify.ps1
```

၃။ ပြီးရင် `scripts` folder ထဲ ခဏဝင်ပြီး ထပ် run ကြည့်ပါ (`Push-Location` နဲ့ `Pop-Location` က folder ခဏပြောင်းပြီး မူလနေရာ ပြန်ရောက်အောင် လုပ်ပေးပါတယ်) —

```powershell
Push-Location .\scripts
pwsh -NoProfile -File .\verify.ps1
Pop-Location
```

### Checkpoint
Run ပြီးတဲ့အခါ ထွက်လာတဲ့ terminal output နှစ်ခုစလုံးကို paste လုပ်ပေးပါ။ Output နှစ်ခုကြားမှာ `$PWD` နဲ့ `$PSScriptRoot` ဘယ်လိုကွာခြားသွားတာကို သတိထားမိလဲ တစ်ချက်ပြောပြပေးပါ။