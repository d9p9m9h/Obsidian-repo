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

# Previous Output

Reasoning Check အဖြေအားလုံး **ရာနှုန်းပြည့် မှန်ကန်ပါတယ်!**
* `-ShowDetails` ပါ/မပါအပေါ် မူတည်ပြီး output flow ပြောင်းလဲပုံ၊
* `[switch]` နဲ့ `[bool]` parameter ခေါ်သုံးပုံ ကွာခြားချက် (`-ShowDetails` vs `-ShowDetails $true`)၊
* `-ProjectRoot 'C:\Temp'` ထည့်ပေးလိုက်ရင် fallback `if (-not $ProjectRoot)` block ကို ကျော်သွားပြီး caller ပေးတဲ့ path ကိုပဲ စစ်ပေးမယ်ဆိုတာကို တိတိကျကျ နားလည်ထားပြီး ဖြစ်ပါတယ်။

---

### 7. Action (လက်တွေ့ စမ်းသပ်လုပ်ဆောင်ရန်)

အခု **Step 1.2** code ကို လက်တွေ့ထည့်သွင်းပြီး parameter ပုံစံ ၃ မျိုးလုံးနဲ့ စမ်းသပ် run ကြည့်ကြပါမယ်။

#### အဆင့် (၁) — `scripts\verify.ps1` ဖိုင်ကို ပြင်ဆင်သိမ်းဆည်းခြင်း (**State-changing:** local file ကို ပြင်ဆင်ခြင်း)
1. `C:\__d9p__\nextjs-dashboard-learning\scripts\verify.ps1` ဖိုင်ကို editor မှာ ဖွင့်ပါ။
2. အထဲက code ကို အောက်ပါ code အသစ်နဲ့ အစားထိုးပြီး Save (`Ctrl+S`) လုပ်ပါ —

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

#### အဆင့် (၂) — Parameter ပုံစံ ၃ မျိုးဖြင့် စမ်းသပ် run ခြင်း (**Read-only execution:** ဖိုင်စစ်ဆေးပြီး screen ပေါ် စာသားပြခြင်းသာ လုပ်ပါတယ်)
PowerShell terminal (`C:\__d9p__\nextjs-dashboard-learning`) ထဲမှာ အောက်ပါ command ၃ ကြောင်းကို run ပါ —

```powershell
.\scripts\verify.ps1
.\scripts\verify.ps1 -ShowDetails
.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'
```

**Command တစ်ခုချင်းစီရဲ့ ရည်ရွယ်ချက် —**
* `.\scripts\verify.ps1` — Parameter တစ်ခုမှ မပေးဘဲ default values တွေနဲ့ run ကြည့်ခြင်း (အကျဉ်းချုပ် ၂ ကြောင်းပဲ ထွက်ရပါမယ်)။
* `.\scripts\verify.ps1 -ShowDetails` — `[switch]` flag ထည့်ပြီး အသေးစိတ် details တွေ ထွက်/မထွက် စမ်းသပ်ခြင်း။
* `.\scripts\verify.ps1 -ProjectRoot 'C:\Temp'` — `[string]` parameter override စမ်းသပ်ခြင်း။ *(မှတ်ချက် — `C:\Temp` folder မရှိရင်လည်း `Test-Path` က error မတက်ဘဲ `False` လို့ ဘေးကင်းစွာ ပြန်ပေးပါလိမ့်မယ်။)*

---

Run ပြီးတဲ့အခါ **Checkpoint** စစ်ဆေးနိုင်ဖို့ terminal output အကုန်လုံးကို copy ကူးပြီး ပြန်မျှဝေပေးပါ။