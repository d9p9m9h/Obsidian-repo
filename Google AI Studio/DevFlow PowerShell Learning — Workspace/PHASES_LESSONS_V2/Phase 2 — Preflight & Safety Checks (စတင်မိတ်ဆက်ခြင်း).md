### 8. Checkpoint — Phase 1, Step 1.4 စစ်ဆေးချက် & Phase 1 ပြီးမြောက်မှု

User ပို့ပေးတဲ့ script နဲ့ terminal output ၂ ခုလုံးကို စစ်ဆေးကြည့်ရာမှာ အောက်ပါအတိုင်း အတည်ပြုနိုင်ပါတယ် —

* **Practical Verification (`Inspected`, `Executed`, `Passed` for Step 1.4):**
  * Default run (`.\scripts\verify.ps1 -ShowDetail`): `GitExitCode` နဲ့ `NodeExitCode` နှစ်ခုလုံး `0` ရရှိပြီး `IsGitRepo: True`, `GitTopLvl: C:/__d9p__/nextjs-dashboard-learning`, `NodeVer: v26.13.1` တို့ မှန်ကန်စွာ ထွက်လာပါတယ်။
  * Failure path test (`.\scripts\verify.ps1 -ShowDetail -ProjectRoot 'C:\Temp'`): `git` က `fatal: cannot change to 'C:\Temp': No such file or directory` နဲ့ fail ဖြစ်ပေမဲ့ script မရပ်သွားဘဲ `GitExitCode: 128` (`IsGitRepo: False`, `GitTopLvl` ဗလာ) ကို မှန်ကန်စွာ ဖမ်းယူနိုင်ခဲ့ပါတယ်။ ပြီးတော့ `node --version` ဆက် run ပြီး `NodeVer: v26.13.1`, `NodeExitCode: 0` ပြန်ပေးနိုင်တာကို အတည်ပြုနိုင်ပါတယ်။
  * *(Code note — `GitTopLvl = $GitTopLvl` နဲ့ `NodeVer = $NodeVer` မှာ command နှစ်ခုလုံးက စာကြောင်းတစ်ကြောင်းတည်း ပြန်ပေးတဲ့ commands တွေမို့ `[string]` အနေနဲ့ သန့်သန့်ရှင်းရှင်း ထွက်လာပါတယ်။ နောက်ပိုင်း multi-line output ထွက်တဲ့ native commands တွေ ခေါ်သုံးတဲ့အခါကျရင် PowerShell က line အလိုက် array `[object[]]` ပြန်ပေးတတ်တာမို့ ဘယ်လို ကိုင်တွယ်မလဲဆိုတာ Phase 3 မှာ ဆက်လေ့လာပါမယ်။)*
* **Conceptual Understanding:**
  * `$LASTEXITCODE` ကို နောက် native command (`node --version`) က overwrite မလုပ်ခင် **ချက်ချင်း** ဖမ်းသိမ်းရတဲ့ အကြောင်းရင်းနဲ့ native command failure ဟာ PowerShell script ကို အလိုအလျောက် မရပ်တန့်စေဘူးဆိုတဲ့ သဘောတရားကို လက်တွေ့ရော conceptual ပါ နားလည်ပြီး ဖြစ်ပါတယ်။

---

### Phase 1 Status: **Completed** ✅

**Phase 1 — PowerShell Script Foundation** အောက်က Steps 1.1 မှ 1.4 အထိ (`.ps1` execution, `$PSScriptRoot`, `Split-Path`/`Join-Path`, `param(...)` & data types, `Write-Host` vs `Write-Output` streams, `[PSCustomObject]`, native command invocation & `$LASTEXITCODE`) အားလုံး လက်တွေ့အထောက်အထားနဲ့ နားလည်မှု နှစ်ခုလုံး ပြည့်မီစွာ ပြီးမြောက်ပါပြီ။

---

## Phase 2 — Preflight & Safety Checks (စတင်မိတ်ဆက်ခြင်း)

### Phase 2 မှာ ဘာတွေ တည်ဆောက်သင်ယူရမလဲ?
Phase 1 မှာ `verify.ps1` ဟာ အချက်အလက်တွေ စစ်ပြရုံသာ ရှိသေးပြီး၊ တကယ်လို့ path မှားနေရင်ဖြစ်စေ၊ လိုအပ်တဲ့ executable (`git`, `node`, `pnpm`, `gitleaks` စသည်) မရှိရင်ဖြစ်စေ **script ကို ဘေးကင်းစွာ ရပ်တန့်ပေးခြင်း (Fail safely)** မလုပ်သေးပါဘူး။

**Phase 2** ရဲ့ ရည်မှန်းချက် (Outcome) ကတော့ အလုပ်တကယ် မစတင်ခင် script ကိုယ်တိုင်က —
1. လိုအပ်တဲ့ executables (`git`, `node`, `pnpm` စသည်) စက်ထဲမှာ ရှိ/မရှိ (`Get-Command` ဖြင့်) စစ်ဆေးခြင်း၊
2. Project directory နဲ့ Git repository root ကိုက်ညီမှု ရှိ/မရှိ (`package.json` ရှိ/မရှိ၊ expected repo ဟုတ်/မဟုတ်) အတည်ပြုခြင်း၊
3. Git branch, detached HEAD နဲ့ uncommitted changes ရှိ/မရှိ ကြည့်ရှုခြင်း၊
4. Prerequisite တစ်ခုခု မပြည့်စုံရင် **ဘေးကင်းစွာ ရပ်တန့်ပြီး script exit code (non-zero)** ပြန်ပေးနိုင်ခြင်း တို့ကို တည်ဆောက်ဖို့ ဖြစ်ပါတယ်။

---

### Phase 2 အတွက် ခွင့်ပြုချက်နှင့် Baseline Evidence တောင်းခံခြင်း

User အစောပိုင်းက ပြောထားတဲ့အတိုင်း Phase 2 စတင်ချိန်မှာ `Not Confirmed` ဖြစ်နေသေးတဲ့ project အချက်အလက်အနည်းငယ်ကို မခန့်မှန်းဘဲ အတည်ပြုနိုင်ဖို့ အောက်ပါ **Read-only** commands ၃ ကြောင်း run ခွင့်ပြုပြီး output ကို မျှဝေပေးဖို့ မေတ္တာရပ်ခံပါတယ် —

```powershell
Get-Content -Path .\package.json
git status --short --branch
Test-Path -Path .\playwright.config.ts
```

**Command ရှင်းလင်းချက် (Read-only — မည်သည့်ဖိုင်နှင့် Git state ကိုမျှ မပြောင်းလဲပါ):**
* `Get-Content -Path .\package.json` — Project ထဲမှာ တကယ်ရှိနေတဲ့ scripts တွေ (ဥပမာ `lint`, `typecheck`, `build`, `test`) နဲ့ dependencies (`next`, `@playwright/test` စသည်) ကို အတည်ပြုနိုင်ဖို့ ဖြစ်ပါတယ်။ *(Secret တွေ မပါလေ့ရှိပေမဲ့ မမျှဝေချင်တာ တစ်ခုခု ပါနေရင် redact လုပ်နိုင်ပါတယ်။)*
* `git status --short --branch` — လက်ရှိ branch (`build-pwsh-workflow`), remote upstream tracking ရှိ/မရှိ နဲ့ uncommitted changes ရှိ/မရှိကို raw Git output အတိုင်း တိတိကျကျ သိနိုင်ဖို့ ဖြစ်ပါတယ်။
* `Test-Path -Path .\playwright.config.ts` — Playwright config ဖိုင် ရှိ/မရှိ (`True`/`False`) အတည်ပြုရုံသာ ဖြစ်ပါတယ်။

*(Optional — Context file ထဲက `Playground UI` ရဲ့ လက်ရှိ Model / Thinking setting ကို မှတ်တမ်းတင်ချင်ရင်လည်း တစ်ခါတည်း ထည့်ရေးပေးနိုင်ပါတယ်။)*

ဒီ output ကို ရရှိပြီးတာနဲ့ **Phase 2 — Step 2.1 (Required Executables စစ်ဆေးခြင်း — `Get-Command` နှင့် Prerequisite Guard)** ကို `Goal → Why → Concept → Implementation → Code Walkthrough → Reasoning Check` အတိုင်း စတင်ပါမယ်!