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

  Write-Host "——————————|Detail|——————————" -ForegroundColor DarkMagenta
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
   တကယ်လို့ ကျွန်တော်တို့က `$GitExitCode = $LASTEXITCODE` ကို `git` command အောက်မှာ ကပ်မရေးဘဲ၊ `node --version` run ပြီးတဲ့ **အောက်မှ** `$GitExitCode = $LASTEXITCODE` လို့ မှားရေးမိခဲ့ရင် `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'` run တဲ့အခါ `$`128` ထွက်မလား၊ `0` ထွက်မလား? ဘာကြောင့်လဲ?

2. **Native Command Failure Flow:**
   `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'` လို့ run တဲ့အခါ `git` command က fail ဖြစ်ပြီး non-zero exit code (`128`) ထွက်သွားပေမဲ့ PowerShell script က ဘာကြောင့် ရပ်မသွားဘဲ `node --version` ကို ဆက် run ပြီး `$Result` object ကို ပြန်ပေးနိုင်တာလဲ?

*(ဒီမေးခွန်း ၂ ခုကို အရင်ဖြေကြည့်ပေးပါ။ နားလည်မှု စစ်ဆေးပြီးတာနဲ့ `scripts\verify.ps1` မှာ နှစ်မျိုးလုံး စမ်းသပ် run ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။)*

---
**မှန်ကန်ပါတယ်။** `node --version` က အောင်မြင်သွားတဲ့အတွက် `$LASTEXITCODE` ဟာ `0` ဖြစ်သွားပြီး `$GitExitCode` ထဲကို `128` အစား `0` မှားဝင်သွားမှာ ဖြစ်ပါတယ်။ ဒါကြောင့် native command တစ်ခု run ပြီးတိုင်း `$LASTEXITCODE` ကို **ချက်ချင်း** ဖမ်းသိမ်းထားရတာ ဖြစ်ပါတယ်။

အခု လက်တွေ့ စမ်းသပ်ကြည့်ဖို့ **Action** အဆင့်ကို ဆက်သွားပါမယ်။

---

### 7. Action (လက်တွေ့ စမ်းသပ်လုပ်ဆောင်ရန်)

#### အဆင့် (၁) — `scripts\verify.ps1` ကို ပြင်ဆင်သိမ်းဆည်းခြင်း (**State-changing:** local file ကို ပြင်ဆင်ခြင်း)
1. `C:\__d9p__\nextjs-dashboard-learning\scripts\verify.ps1` ဖိုင်ကို editor မှာ ဖွင့်ပါ။
2. အောက်ပါ Step 1.4 code ကို အစားထိုးထည့်သွင်းပြီး Save (`Ctrl+S`) လုပ်ပါ —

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

  Write-Host "——————————|Detail|——————————" -ForegroundColor DarkMagenta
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

#### အဆင့် (၂) — Success (`0`) နှင့် Failure (`non-zero`) နှစ်မျိုးလုံး စမ်းသပ်ခြင်း (**Read-only execution:** Git repo root နဲ့ Node version ကို ဖတ်စစ်ခြင်းသာ ဖြစ်ပြီး ဖိုင်/Git state ကို မပြောင်းလဲပါ)
PowerShell terminal ကို `C:\__d9p__\nextjs-dashboard-learning` မှာ ထားပြီး အောက်ပါ commands ၂ ကြောင်းကို run ပါ (`.\` ကပ်ရေးပါ) —

```powershell
.\scripts\verify.ps1 -ShowDetail
.\scripts\verify.ps1 -ProjectRoot 'C:\Temp' -ShowDetail
```

**ဘာကို စောင့်ကြည့်ရမလဲ? —**
1. ပထမ command (`-ShowDetail`):
   * `Git exit code : 0`, `Node exit code : 0` ဖြစ်ပြီး `$Result` object ထဲမှာ `IsGitRepo : True`, `GitTopLevel` path နဲ့ `NodeVersion` တို့ ပြည့်ပြည့်စုံစုံ ထွက်လာပါမယ်။ *(Properties ၅ ခုထက် ပိုများလာပြီမို့ PowerShell က ဇယားအစား vertical list ပုံစံ ပြပေးပါလိမ့်မယ်။)*
2. ဒုတိယ command (`-ProjectRoot 'C:\Temp' -ShowDetail`):
   * `git` ဘက်က `fatal: ...` error message တစ်ကြောင်း ထွက်လာပေမဲ့ script က **မရပ်သွားဘဲ** ဆက်အလုပ်လုပ်တာကို တွေ့ရပါမယ်။
   * `Git exit code` က `128` (`IsGitRepo : False`, `GitTopLevel` ဗလာ) ဖြစ်နေချိန်မှာပဲ `Node exit code` က `0` ဖြစ်ပြီး `NodeVersion` ထွက်လာတာကို အတည်ပြုနိုင်ပါလိမ့်မယ်။

---

Run ပြီးတဲ့အခါ **Step 1.4 Checkpoint** နဲ့ **Phase 1 ပြီးမြောက်မှု** ကို စစ်ဆေးနိုင်ဖို့ terminal output အားလုံးကို copy ကူးပြီး ပြန်မျှဝေပေးပါ။ *(ပြီးတာနဲ့ Phase 2: Preflight & Safety Checks ကို ဆက်သွားပါမယ်။)*