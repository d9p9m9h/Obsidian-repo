မှန်ပါတယ်။ Step 1 ရဲ့ Checkpoint အောင်မြင်ပါတယ် —

* **Verified:** `scripts/verify.ps1` ကို project root (`C:\__d9p__\nextjs-dashboard-learning`) ကနေရော `scripts\` directory ထဲကနေပါ **executed** လုပ်ပြီး output နဲ့ အတည်ပြုပြီးပါပြီ။ `$PWD` ပြောင်းသွားပေမယ့် `$PSScriptRoot` နဲ့ `package.json Path` တို့ မပြောင်းလဲဘဲ မှန်ကန်စွာ ထွက်လာတာကို သင်ကိုယ်တိုင် ရှင်းပြနိုင်ခဲ့ပါတယ်။

---

## Phase 1 — Step 2: `param` Block & Basic Data Types

### Goal
`scripts/verify.ps1` ထဲမှာ `param(...)` block ထည့်သွင်းပြီး terminal ကနေ arguments တွေ ပေး၍ run တတ်ဖို့နဲ့ PowerShell ရဲ့ အခြေခံ data types (`[string]`, `[int]`, `[bool]`, `[switch]`) အလုပ်လုပ်ပုံကို နားလည်ဖို့ ဖြစ်ပါတယ်။

### Why
Script တစ်ခုကို အသုံးပြုတဲ့အခါ run ချင်တဲ့ option ပြောင်းတိုင်း script ဖိုင်ကို ဖွင့်ပြင်နေစရာ မလိုပါဘူး။ `param(...)` ကို သုံးပြီး command line ကနေ parameters တွေ လက်ခံနိုင်သလို၊ type constraint (`[string]`, `[int]` စသဖြင့်) ထည့်ထားခြင်းအားဖြင့် မှားယွင်းတဲ့ data type တွေ ဝင်မလာအောင် Script မစခင်ကတည်းက PowerShell က အလိုအလျောက် စစ်ပေးနိုင်ပါတယ်။

### Concept
1. **`param(...)` Block:**
   * Script ဖိုင်ရဲ့ ထိပ်ဆုံး (comments တွေပြီးရင် ပထမဆုံး executable statement) မှာ ထားရပါတယ်။
   * Parameter တစ်ခုစီကို comma (`,`) နဲ့ ခြားပြီး default value လည်း ပေးထားနိုင်ပါတယ်။
2. **Basic Data Types:**
   * `[string]` — စာသား (ဥပမာ `'typecheck'`)။
   * `[int]` — ကိန်းပြည့် (ဥပမာ `1`, `3`)။ စာသားမှားထည့်ရင် PowerShell က parameter binding error ပြပြီး ရပ်ပေးပါတယ်။
   * `[bool]` — `$true` သို့မဟုတ် `$false`။ (ဥပမာ `Test-Path` command က ဖိုင်ရှိ/မရှိကို `[bool]` တန်ဖိုးနဲ့ ပြန်ပေးပါတယ်။)
   * `[switch]` — Flag parameter (ဥပမာ `-ShowPaths`) ဖြစ်ပါတယ်။ Command မှာ မထည့်ရင် `$false`၊ `-ShowPaths` လို့ ထည့်လိုက်ရင် `$true` ဖြစ်သွားပါတယ် (value ထပ်ရေးစရာ မလိုပါဘူး)။ Type အနေနဲ့ `SwitchParameter` ဖြစ်ပါတယ်။
3. **String Interpolation ထဲက `$(...)` (Subexpression):**
   * Double-quoted string `"..."` ထဲမှာ `$var` ရဲ့ value ကို တိုက်ရိုက်ထည့်လို့ရပေမယ့်၊ `$var.GetType().Name` လို method/property ခေါ်ချင်တဲ့အခါ `$($var.GetType().Name)` လို့ `$(...)` နဲ့ အုပ်ပေးရပါတယ်။ မအုပ်ရင် PowerShell က `.GetType().Name` ကို ရိုးရိုးစာသားလို့ပဲ မြင်သွားပါတယ်။

### Implementation
`scripts/verify.ps1` ကို အောက်ပါ code နဲ့ update လုပ်ကြည့်ပါ —

```powershell
param(
    [string]$CheckName = 'typecheck',
    [int]$MaxSteps = 1,
    [switch]$ShowPaths
)

$ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'
$HasPackageJson = Test-Path -Path $PackageJsonPath

Write-Host "CheckName      : $CheckName ($($CheckName.GetType().Name))"
Write-Host "MaxSteps       : $MaxSteps ($($MaxSteps.GetType().Name))"
Write-Host "ShowPaths      : $ShowPaths ($($ShowPaths.GetType().Name))"
Write-Host "HasPackageJson : $HasPackageJson ($($HasPackageJson.GetType().Name))"

if ($ShowPaths) {
    Write-Host "Script Folder  : $PSScriptRoot"
    Write-Host "Project Root   : $ProjectRoot"
    Write-Host "package.json   : $PackageJsonPath"
}
```

### Action
၁။ `scripts\verify.ps1` ဖိုင်ကို အပေါ်က code နဲ့ အစားထိုး သိမ်းဆည်းပါ။ (Local script file ပြင်ဆင်ခြင်း ဖြစ်ပါတယ်)

၂။ Project root (`C:\__d9p__\nextjs-dashboard-learning`) ကနေ အောက်ပါ read-only commands ၃ ခုကို အစဉ်လိုက် run ကြည့်ပါ —

**(က) Default parameters နဲ့ run ခြင်း:**
```powershell
pwsh -NoProfile -File .\scripts\verify.ps1
```

**(ခ) Parameters တွေ ထည့်ပြီး run ခြင်း:**
```powershell
pwsh -NoProfile -File .\scripts\verify.ps1 -CheckName build -MaxSteps 3 -ShowPaths
```

**(ဂ) `[int]` validation အလုပ်လုပ်ပုံကို စမ်းသပ်ခြင်း (error ထွက်လာပါလိမ့်မယ်):**
```powershell
pwsh -NoProfile -File .\scripts\verify.ps1 -MaxSteps abc
```

### Checkpoint
Command ၃ ခုစလုံးရဲ့ output တွေကို paste လုပ်ပေးပါ။ (ဂ) မှာ `MaxSteps` ကို `abc` ပေးလိုက်တဲ့အခါ script ထဲက `Write-Host` တွေ အလုပ်လုပ်သွားသလား၊ ဒါမှမဟုတ် မစခင်ကတည်းက ရပ်သွားသလား ဆိုတာပါ တစ်ချက်ပြောပြပေးပါ။