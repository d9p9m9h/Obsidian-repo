### 8. Checkpoint — Phase 1, Step 1.2 စစ်ဆေးချက်

ပေးပို့ထားတဲ့ `verify.ps1` code နဲ့ terminal output ကို စစ်ဆေးကြည့်ရာမှာ အောက်ပါအတိုင်း အတည်ပြုနိုင်ပါတယ် —

**Practical Verification (`Inspected`, `Executed`, `Passed` for Step 1.2):**

- `verify.ps1` code ကို စစ်ဆေးကြည့်တဲ့အခါ `param(...)` block, `[string]` & `[switch]` type constraints, default fallback logic နဲ့ `if ($ShowDetail)` block တို့ မှန်ကန်စွာ ပါဝင်ပါတယ်။ (`-ShowDetail` နာမည်ပြောင်းထားတာနဲ့ `-ForegroundColor` ထည့်စမ်းထားတာလည်း code တစ်လျှောက် ညီညွတ်ပြီး ကောင်းမွန်ပါတယ်။)
    
- Test ၃ မျိုးလုံး (parameter မပါ, `-ShowDetail`, `-ProjectRoot 'C:\Temp' -ShowDetail`) မျှော်လင့်ထားတဲ့အတိုင်း `True` / `False` နဲ့ `C:\Temp\package.json` တို့ မှန်ကန်စွာ ထွက်လာပါတယ်။
    

**အရေးကြီးသော Mentor သတိပြုချက် (`. scripts\verify.ps1` vs `.\scripts\verify.ps1`):**

Terminal output မှာ User ရိုက် run ထားတဲ့ command ဟာ **`. scripts\verify.ps1`** (`.` နဲ့ `scripts` ကြားမှာ **space** ခြားထားတာ) ဖြစ်နေတာကို သတိထားမိပါတယ်။ PowerShell မှာ ဒီနှစ်ခုက အလုပ်လုပ်ပုံ လုံးဝ ကွာခြားပါတယ် —

- **`.\scripts\verify.ps1`** (`.` နောက်မှာ `\` တန်းကပ်ရေးခြင်း — **Normal Execution**) — Script ကို သီးခြား **child scope** ထဲမှာ run တာ ဖြစ်ပါတယ်။ Script ပြီးသွားတာနဲ့ script ထဲက variables တွေ ပျောက်သွားပြီး terminal session ထဲ မကျန်ခဲ့ပါဘူး။
    
- **`. scripts\verify.ps1`** (`.` နဲ့ path ကြား **space** ခြားရေးခြင်း — **Dot-Sourcing**) — Script ကို လက်ရှိ terminal ရဲ့ **current scope** ထဲမှာ တိုက်ရိုက် run လိုက်တာ ဖြစ်ပါတယ်။ ဒါကြောင့် script ထဲမှာ ဖန်တီးခဲ့တဲ့ `$ProjectRoot`, `$PackageJsonPath`, `$PackageJsonExists`, `$ScriptDir` စတဲ့ variables တွေအကုန်လုံး User ရဲ့ terminal session ထဲမှာ ဆက်ကျန်နေခဲ့ပါတယ်။ (Reusable function ဖိုင်တွေကို import လုပ်ချင်တဲ့အခါမှ dot-sourcing ကို ရည်ရွယ်ချက်ရှိရှိ သုံးလေ့ရှိပြီး၊ ပုံမှန် script run ရင်တော့ variable မရောထွေးအောင် **`.\scripts\verify.ps1`** ကိုပဲ သုံးသင့်ပါတယ်။)
    

**Conceptual Understanding & Evidence Scope:**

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

- စာသားတွေက terminal screen ပေါ်မှာသာ ပေါ်လာပြီး **pipeline ထဲ (သို့) variable ထဲ ဖမ်းယူလို့ မရပါဘူး**။
    
- `$result = .\scripts\verify.ps1` လို့ သိမ်းကြည့်ရင် `$result` ဟာ ဗလာ (`$null`) ဖြစ်နေပါလိမ့်မယ်။
    

ဒါကြောင့် PowerShell မှာ **လူဖတ်ဖို့ ပြတဲ့ message** နဲ့ **program / pipeline က ဆက်သုံးမယ့် data object** ကို သီးခြားခွဲထားတတ်ဖို့ အလွန်အရေးကြီးပါတယ်။

---

### 3. Concept (အခြေခံ သဘောတရားများ)

#### (က) PowerShell Streams (ဒေတာ စီးဆင်းရာ လမ်းကြောင်းများ)

PowerShell မှာ output တွေ အကုန်လုံး တစ်လမ်းတည်းကနေ ထွက်တာ မဟုတ်ဘဲ သီးခြား "မြစ်ကြောင်း (Streams)" တွေ ခွဲထားပါတယ် —

**1. Stream 1 — Success / Output Stream (Pipeline Stream):**

- PowerShell script သို့မဟုတ် function က **return ပြန်ပေးတဲ့ တကယ့် data / objects** တွေ စီးဆင်းတဲ့ အဓိကလမ်းကြောင်း ဖြစ်ပါတယ်။
    
- Variable ထဲ ထည့်သိမ်းတာ (`$res = ...`)၊ pipe (`|`) နဲ့ နောက် command ဆီ ပို့တာတွေအားလုံးက **Stream 1** ထဲက objects တွေကိုပဲ လက်ခံရယူပါတယ်။
    
- `Write-Output $obj` (သို့မဟုတ် variable ထဲ မသိမ်းဘဲ `$obj` လို့ ဒီအတိုင်း ရေးချခြင်း) ဟာ Stream 1 ထဲကို data ပို့ပေးပါတယ်။
    

**2. Stream 6 — Information Stream (`Write-Host`):**

- `Write-Host` ဟာ terminal screen ပေါ်မှာ လူဖတ်ဖို့ စာသားနဲ့ `-ForegroundColor` အရောင်တွေ ပြသပေးတဲ့ command ပါ။
    
- အဓိကအချက်က **`Write-Host` ဟာ Stream 1 (Pipeline) ထဲ လုံးဝ မဝင်ပါဘူး**။ ဒါကြောင့် variable နဲ့ ဖမ်းယူတဲ့အခါ `Write-Host` စာသားတွေ ပါမလာဘဲ screen ပေါ်မှာပဲ ပေါ်နေမှာ ဖြစ်ပါတယ်။ _(ဒါကြောင့် `-ForegroundColor` ဟာ `Write-Host` မှာပဲ ရှိပြီး `Write-Output` မှာ မရှိတာ ဖြစ်ပါတယ်။)_
    

#### (ခ) `[PSCustomObject]` ဖြင့် Structured Data ပြန်ပို့ခြင်း

PowerShell ရဲ့ အားသာချက်က text strings တွေအစား properties တွေပါတဲ့ object ပြန်ပေးနိုင်ခြင်းပါ —

```powershell
$result = [PSCustomObject]@{
    ProjectRoot       = $ProjectRoot
    PackageJsonExists = $PackageJsonExists
}
Write-Output $result
```

- `[PSCustomObject]@{ Key = Value }` ဆိုတာ PowerShell မှာ ကိုယ်လိုချင်တဲ့ property names နဲ့ values တွေ ပါဝင်တဲ့ custom object တစ်ခု ဖန်တီးတဲ့ syntax ဖြစ်ပါတယ်။

ဒီ object ကို Stream 1 ထဲ ပို့လိုက်တဲ့အခါ —

- Direct run ရင် terminal မှာ table/list ပုံစံ လှလှပပ ပြပေးမယ်။
    
- Variable ထဲ သိမ်းရင် `$check.PackageJsonExists` ဆိုပြီး `[bool]` (`True`/`False`) အစစ်အတိုင်း ဆက်စစ်လို့ ရမယ်။
    
- `| ConvertTo-Json` သို့မဟုတ် `| Select-Object` နဲ့ pipe ဆက်သုံးလို့ ရပါမယ်။
    

#### (ဂ) Stream 1 မရောထွေးစေရေး (Keeping Output Clean)

Script တစ်ခုက Stream 1 ထဲကို `[PSCustomObject]` ပဲ ပြန်ပို့ချင်တယ်ဆိုရင် အလယ်မှာ မလိုအပ်တဲ့ string တွေ၊ cmdlet return values တွေကို Stream 1 ထဲ မတော်တဆ မထွက်သွားအောင် သတိထားရပါတယ်။ Progress messages တွေကို `Write-Host` နဲ့ ပြပြီး၊ နောက်ဆုံး structured result ကိုပဲ `Write-Output` နဲ့ ပြန်ပို့တာဟာ PowerShell script architecture ရဲ့ စံနှုန်းကောင်းတစ်ခု ဖြစ်ပါတယ်။

---

### 4. Implementation

`scripts\verify.ps1` ကို progress display (`Write-Host`) နဲ့ returned object (`Write-Output` + `[PSCustomObject]`) ခွဲခြားသုံးနိုင်အောင် အောက်ပါအတိုင်း ပြင်ဆင်ပါမယ် _(လောလောဆယ် **မ run သေးဘဲ** Code Walkthrough နဲ့ Reasoning Check ကို အရင်လုပ်ပါမယ်)_ —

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

**1. User-facing Progress (`Write-Host`, Lines 13–22):**

- `Inspecting project root: ...` နဲ့ `-ShowDetail` ပါရင် ပြမယ့် `Script directory`, `Current directory` တို့ကို `Write-Host` (Stream 6) နဲ့ပဲ ထုတ်ထားပါတယ်။
    
- ဘာကြောင့်လဲ? ဒီစာသားတွေက terminal မှာ ကြည့်နေတဲ့ လူအတွက် အခြေအနေပြ message တွေသာ ဖြစ်ပြီး downstream pipeline (ဥပမာ JSON ပြောင်းခြင်း သို့မဟုတ် variable ထဲ သိမ်းခြင်း) ထဲ ရောမဝင်စေချင်လို့ ဖြစ်ပါတယ်။ _(အရင်ကလို `Write-Host` နဲ့ အကုန်ထုတ်ပြီး ထပ်တူညီတဲ့ object ကိုပါ ပြန်ပို့ရင် terminal မှာ အချက်အလက်တွေ နှစ်ခါထပ် မြင်နေရမှာမို့ မထပ်အောင် ခွဲထုတ်ထားတာပါ။)_
    

**2. Structured Result Object (`[PSCustomObject]`, Lines 24–29):**

- စစ်ဆေးမှုရလဒ် ၄ ခု (`ProjectRoot`, `PackageJsonPath`, `PackageJsonExists`, `ShowDetail`) ကို `[PSCustomObject]` တစ်ခုတည်းအဖြစ် စုစည်းလိုက်ပါတယ်။
    
- `ShowDetail = $ShowDetail.IsPresent` — `[switch]` parameter ရဲ့ `.IsPresent` property ကို ယူသုံးထားတာက `[switch]` object အစား ရိုးရှင်းတဲ့ `[bool]` (`True` / `False`) တန်ဖိုးအစစ်ကို object ထဲ ထည့်ချင်လို့ ဖြစ်ပါတယ် (JSON ပြောင်းတဲ့အခါမှာလည်း `"ShowDetail": true` လို့ သန့်သန့်ရှင်းရှင်း ထွက်စေပါတယ်)။
    

**3. `Write-Output $Result` (Line 31):**

- `$Result` object ကို PowerShell ရဲ့ **Stream 1 (Success Output Stream)** ထဲ ပို့ပေးပါတယ်။
    
- _(မှတ်ချက် — PowerShell မှာ `Write-Output $Result` အစား `$Result` လို့ ချည်း ရေးထားရင်လည်း Stream 1 ထဲ တူတူပဲ ထွက်ပါတယ်။ ဒီသင်ခန်းစာမှာတော့ `Write-Host` နဲ့ ကွာခြားချက်ကို မြင်သာအောင် `Write-Output` ကို ထင်ထင်ရှားရှား ရေးပြထားတာ ဖြစ်ပါတယ်။)_
    

---

### 6. Reasoning Check (မ run ခင် နားလည်မှု စစ်ဆေးခြင်း)

Code ကို မ run ခင် အောက်ပါ မေးခွန်း ၂ ခုကို ဖြေကြည့်ပေးပါ —

**1. Variable Capture ခန့်မှန်းချက်:**

တကယ်လို့ ကျွန်တော်တို့က terminal မှာ `$check = .\scripts\verify.ps1` ဆိုပြီး script ရလဒ်ကို variable ထဲ ဖမ်းသိမ်း run လိုက်မယ်ဆိုရင် —

- Screen ပေါ်မှာ `Inspecting project root: ...` ဆိုတဲ့ `Write-Host` စာသား ပေါ်လာမလား၊ မပေါ်ဘူးလား?
    
- `$check` variable ထဲမှာတော့ ဘာတွေ ပါသွားမယ်လို့ ထင်ပါသလဲ (`Write-Host` စာသားတွေ ပါသွားမလား၊ `$Result` object ပဲ ပါသွားမလား)? ဘာကြောင့်လဲ?
    

**2. Pipeline Design Reasoning:**

တကယ်လို့ `Write-Output $Result` မထည့်ဘဲ အရင် Step 1.2 တုန်းကလို `Write-Host` တွေချည်း သုံးထားတဲ့ script ကို `.\scripts\verify.ps1 | ConvertTo-Json` လို့ pipe ဆက် run လိုက်မယ်ဆိုရင် `ConvertTo-Json` က ဘာရရှိမယ်လို့ ထင်ပါသလဲ?

_(ဒီမေးခွန်း ၂ ခုကို အရင်ဖြေကြည့်ပေးပါ။ နားလည်မှု စစ်ဆေးပြီးတာနဲ့ လက်တွေ့ run စမ်းသပ်ရမယ့် **Action** အဆင့်ကို ဆက်ပေးပါမယ်။)_

---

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