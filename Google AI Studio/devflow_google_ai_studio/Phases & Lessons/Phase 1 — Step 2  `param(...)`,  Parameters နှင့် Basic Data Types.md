မှန်ပါတယ်! သင့် explanation က တိကျပါတယ် — `Push-Location` နဲ့ directory ပြောင်းလိုက်တဲ့အခါ `$PWD` ပြောင်းသွားပေမယ့် `$PSScriptRoot` ကတော့ script ဖိုင်ရှိတဲ့ `scripts` folder ကိုပဲ အမြဲညွှန်ပြနေပြီး `$PackageJsonPath` ကို မှန်ကန်စွာ တွက်ပေးနိုင်တာကို output မှာ တွေ့ရပါတယ် (**Executed / Passed** ဖြစ်ပါတယ်)။

အခု Phase 1 ရဲ့ နောက်တစ်ဆင့်ကို ဆက်သွားပါမယ်။

---

## Phase 1 — Step 2: `param(...)`, Parameters နှင့် Basic Data Types

### Goal
`scripts/verify.ps1` ထဲမှာ `param(...)` block ထည့်ပြီး၊ script ကို run တဲ့အခါ argument/flag တွေ လက်ခံနိုင်အောင်နဲ့ PowerShell ရဲ့ basic data types (`[string]`, `[switch]`, `[int]`, `[bool]`) ကို နားလည်အသုံးချတတ်ဖို့ ဖြစ်ပါတယ်။

### Why
Script ထဲမှာ တန်ဖိုးတွေကို hard-code လုပ်ထားမယ့်အစား parameter တွေ ပေးလို့ရအောင် လုပ်ထားရင် script တစ်ခုတည်းကိုပဲ အခြေအနေအမျိုးမျိုး (ဥပမာ Quick check နဲ့ Full check) အတွက် ပြန်သုံးနိုင်ပါတယ်။ Data type တွေကို တိတိကျကျ သတ်မှတ်ထားခြင်းအားဖြင့် မမျှော်လင့်ထားတဲ့ input error တွေကိုလည်း ကာကွယ်နိုင်ပါတယ်။

### Concept
1. **`param(...)` Block:**
   * Script ဖိုင်ရဲ့ **အပေါ်ဆုံး** (executable code တွေရဲ့ အရှေ့) မှာ ထားရပါတယ်။
   * Default value ပေးထားရင် caller က argument မပေးတဲ့အခါ default အတိုင်း အလုပ်လုပ်ပါတယ် (ဥပမာ `[string]$Mode = 'Quick'`)။
2. **Basic Data Types:**
   * `[string]` — စာသား (Text) များအတွက် (ဥပမာ `'Quick'`, `'Full'`)။
   * `[int]` — ကိန်းပြည့် (Integer) များအတွက် (ဥပမာ timeout seconds `30`)။
   * `[bool]` — `$true` / `$false` တန်ဖိုးများအတွက်။
   * `[switch]` — CLI flag တွေအတွက် အထူးသင့်တော်တဲ့ parameter type ဖြစ်ပါတယ်။ `[bool]` သုံးရင် `-IncludeE2E $true` လို့ တန်ဖိုးထည့်ပေးရတတ်ပေမယ့် `[switch]` သုံးရင်တော့ `-IncludeE2E` လို့ flag တပ်လိုက်ရုံနဲ့ `$true` (`.IsPresent` = `True`) ဖြစ်သွားပြီး မထည့်ရင် `$false` ဖြစ်ပါတယ်။
3. **String Interpolation နှင့် `$()` (Subexpression):**
   * `"..."` ထဲမှာ `$Mode` လို ရိုးရိုး variable ကို တိုက်ရိုက်ထည့်လို့ရပေမယ့် `$Mode.GetType().Name` လို property/method ခေါ်ချင်ရင် `$($Mode.GetType().Name)` ဆိုပြီး `$()` နဲ့ အုပ်ပေးရပါတယ်။

### Implementation
`scripts\verify.ps1` ကို အောက်ပါအတိုင်း ပြင်ဆင်ကြည့်ပါ —

```powershell
param(
    [string]$Mode = 'Quick',
    [switch]$IncludeE2E
)

$ProjectRoot = Split-Path -Path $PSScriptRoot -Parent
$PackageJsonPath = Join-Path -Path $ProjectRoot -ChildPath 'package.json'

Write-Host "Mode         : $Mode (Type: $($Mode.GetType().Name))"
Write-Host "IncludeE2E   : $IncludeE2E (IsPresent: $($IncludeE2E.IsPresent), Type: $($IncludeE2E.GetType().Name))"
Write-Host "Project Root : $ProjectRoot"
Write-Host "package.json : $PackageJsonPath"
```

### Action
၁။ `scripts\verify.ps1` ကို အပေါ်က code အတိုင်း update လုပ်ပြီး သိမ်းပါ။ (Existing file ကို edit လုပ်ခြင်း ဖြစ်ပါတယ်)

၂။ Parameter မထည့်ဘဲ default values တွေနဲ့ run ကြည့်ပါ (read-only) —

```powershell
pwsh -NoProfile -File .\scripts\verify.ps1
```

၃။ Parameter တွေ ထည့်ပြီး run ကြည့်ပါ (read-only) —

```powershell
pwsh -NoProfile -File .\scripts\verify.ps1 -Mode Full -IncludeE2E
```

### Checkpoint
Run လိုက်လို့ ထွက်လာတဲ့ output နှစ်ခုစလုံးကို paste လုပ်ပေးပါ။ `-Mode` နဲ့ `-IncludeE2E` တို့ရဲ့ type နာမည်တွေနဲ့ default vs passed value ဘယ်လိုပြောင်းသွားလဲဆိုတာ ကြည့်ရအောင်ပါ။