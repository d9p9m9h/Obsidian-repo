# Git Workflow Automation Tutorial

**Reusable PowerShell + Git + pnpm Guide (Windows-first)**  
**Language:** မြန်မာ  
**Version:** 1.0  
**Last reviewed:** 2026-11-06

> ဒီ Guide ကို လက်ရှိ `nextjs-dashboard-learning` Project မှာ အလုပ်လုပ်အောင် စမ်းသပ်ထားတဲ့ Git Workflow Automation ကို အခြေခံပြီး ရေးထားပါတယ်။ အခြား Project တွေမှာ ပြန်တည်ဆောက်နိုင်ဖို့၊ Branch / Remote / Package Manager / Validation Commands တွေကို Customize လုပ်နိုင်ဖို့ ရည်ရွယ်ပါတယ်။

---

## Contents

1. [ဒီ Automation က ဘာလုပ်ပေးသလဲ](#1-ဒီ-automation-က-ဘာလုပ်ပေးသလဲ)
2. [ဘယ် Workflow Model ကို ရွေးရမလဲ](#2-ဘယ်-workflow-model-ကို-ရွေးရမလဲ)
3. [လိုအပ်ချက်များ](#3-လိုအပ်ချက်များ)
4. [အလုပ်လုပ်ပုံကို နားလည်ရန်](#4-အလုပ်လုပ်ပုံကို-နားလည်ရန်)
5. [Project တစ်ခုမှာ အစကနေ တည်ဆောက်ခြင်း](#5-project-တစ်ခုမှာ-အစကနေ-တည်ဆောက်ခြင်း)
6. [Reusable PowerShell Script](#6-reusable-powershell-script)
7. [Script ရဲ့ အရေးကြီးတဲ့ အစိတ်အပိုင်းများ](#7-script-ရဲ့-အရေးကြီးတဲ့-အစိတ်အပိုင်းများ)
8. [Workflow ကို Run ခြင်း](#8-workflow-ကို-run-ခြင်း)
9. [Project အလိုက် Customize လုပ်ခြင်း](#9-project-အလိုက်-customize-လုပ်ခြင်း)
10. [GitHub Actions CI ချိတ်ဆက်ခြင်း](#10-github-actions-ci-ချိတ်ဆက်ခြင်း)
11. [Security နှင့် Safety](#11-security-နှင့်-safety)
12. [စမ်းသပ်ခြင်းနှင့် Troubleshooting](#12-စမ်းသပ်ခြင်းနှင့်-troubleshooting)
13. [နောက်ပိုင်း တိုးချဲ့နိုင်သည့် အရာများ](#13-နောက်ပိုင်း-တိုးချဲ့နိုင်သည့်-အရာများ)
14. [အမြန် Checklist](#14-အမြန်-checklist)
15. [ယုံကြည်စိတ်ချရသော Official Sources](#15-ယုံကြည်စိတ်ချရသော-official-sources)

---

## 1. ဒီ Automation က ဘာလုပ်ပေးသလဲ

ဒီ Automation ရဲ့ ရည်ရွယ်ချက်က Developer တစ်ယောက် Local မှာ Code ပြင်ဆင်ပြီးနောက် မကြာခဏ လုပ်ရတဲ့ Git နဲ့ Quality Check Commands တွေကို အစဉ်လိုက် Run ပေးဖို့ ဖြစ်ပါတယ်။

လက်ရှိ Project မှာ အသုံးပြုနေတဲ့ Command က—

```powershell
pnpm run workflow -- "feat: add dashboard search"
```

ဒီ Command တစ်ခုက အောက်ပါအလုပ်တွေကို အစဉ်လိုက်လုပ်ပေးတယ်။

```text
Local changes
    │
    ▼
Check repository / branch / Git state
    │
    ▼
Fetch latest remote refs
    │
    ▼
Fast-forward local target branch
    │
    ▼
Generate framework types (if needed)
    │
    ▼
Type check / tests / lint / build
    │
    ▼
Check whitespace errors
    │
    ▼
Stage changes
    │
    ▼
Review staged file list and summary
    │
    ▼
Ask user to confirm
    │
    ▼
Commit
    │
    ▼
Push to remote branch
    │
    ▼
GitHub Actions CI runs independently
```

### အရေးကြီးသော ခွဲခြားချက်

ဒီ Local Automation ကို CI/CD တစ်ခုလုံးလို့ မခေါ်သင့်ပါ။

- **Local Workflow Automation:** ကိုယ့်ကွန်ပျူတာပေါ်မှာ Git Sync, Validation, Stage, Commit, Push ကို ကူညီလုပ်ပေးတယ်။
- **CI (Continuous Integration):** Push သို့မဟုတ် Pull Request ဖြစ်တဲ့အခါ GitHub Actions မှာ Tests / Type Check / Build စတာတွေကို ပြန်စစ်တယ်။
- **CD (Continuous Delivery / Deployment):** Build အောင်မြင်ပြီးနောက် Release သို့မဟုတ် Hosting ပေါ် Deploy လုပ်တဲ့ သီးခြားလုပ်ငန်းစဉ်ဖြစ်တယ်။ ဒီ Guide ရဲ့ နမူနာမှာ Auto Deployment မပါသေးပါ။

Local Validation အောင်မြင်တာက Remote CI အောင်မြင်မယ်လို့ အာမမခံပါ။ Runner OS၊ Environment Variables၊ Dependency Installation နဲ့ အခြား Environment ကွာခြားချက်တွေကြောင့် Remote CI က သီးခြား Fail ဖြစ်နိုင်ပါတယ်။

---

## 2. ဘယ် Workflow Model ကို ရွေးရမလဲ

Automation မရေးခင် Git Workflow ကို အရင်ဆုံး ဆုံးဖြတ်ပါ။ Script ကိုယ်တိုင်က Workflow Model ကို အစားမထိုးပါဘူး။

### Model A — Direct-to-main / Direct-to-master

```text
Edit code
   ↓
Run local workflow
   ↓
Validate
   ↓
Commit
   ↓
Push directly to main/master
   ↓
Remote CI
```

**သင့်တော်သည့်အခြေအနေများ**

- ကိုယ်တိုင်သာ အဓိကရေးသားနေသော Personal Project ဖြစ်တယ်။
- Shared branch ပေါ်မှာ တစ်ချိန်တည်း အများကြီး မလုပ်ကြဘူး။
- PR Review မလိုအပ်သေးဘူး။
- Commit မတင်ခင် Local Validation နဲ့ Confirmation ထည့်ထားတယ်။

**သတိပြုရန်**

- Team Project မှာ လူအများက `main` ကို တိုက်ရိုက် Push လုပ်ရင် အချင်းချင်း အလုပ်ထပ်နိုင်၊ မပြီးသေးတဲ့ Code ပါသွားနိုင်တယ်။
- GitHub မှာ Branch Protection / Rulesets မရနိုင်တဲ့ Plan ဖြစ်နေရင် Direct Push ကို Server-side မှာ ထိန်းချုပ်ဖို့ ခက်နိုင်တယ်။
- Local Script က User ရဲ့ Local Git ကိုသာ စစ်နိုင်တယ်။ တခြားသူက Remote ကို တစ်ချိန်တည်း Push လုပ်တာကို အပြည့်အဝ တားမပေးနိုင်ဘူး။

### Model B — Feature Branch + Pull Request

```text
Create feature branch
   ↓
Edit code
   ↓
Run local validation
   ↓
Commit & push feature branch
   ↓
Open Pull Request
   ↓
CI + Review
   ↓
Merge into main/master
```

**သင့်တော်သည့်အခြေအနေများ**

- Team / Collaboration Project ဖြစ်တယ်။
- Review လိုတယ်။
- `main` branch မှာ တည်ငြိမ်တဲ့ Code ကိုသာ ထားချင်တယ်။
- CI Status Check ကို Merge မလုပ်ခင် အတင်းအကျပ် လိုအပ်စေချင်တယ်။

ဒီ Guide မှာ လက်ရှိ Project ရဲ့ ရွေးချယ်မှုအတိုင်း **Direct-to-main/master Model** ကို အဓိကရှင်းပြထားပေမဲ့ Feature Branch Model အတွက် ပြောင်းရမည့်နေရာတွေကိုလည်း ထည့်ထားပါတယ်။

---

## 3. လိုအပ်ချက်များ

ဒီ Guide ရဲ့ နမူနာက Windows 11 + PowerShell ကို ဦးစားပေးထားပါတယ်။ PowerShell 7 ရှိတဲ့ macOS/Linux မှာလည်း အများစု ပြန်အသုံးပြုနိုင်ပေမဲ့ Path နဲ့ Command Availability ကို စစ်ရပါမယ်။

### 3.1 မဖြစ်မနေလိုအပ်သော Tools

| Tool | အလုပ် | စစ်ဆေးရန် |
|---|---|---|
| Git | Version Control | `git --version` |
| PowerShell 7+ | Automation Script Runtime | `pwsh --version` |
| Node.js | JavaScript Runtime | `node --version` |
| pnpm | Package Manager | `pnpm --version` |
| GitHub CLI (optional) | GitHub ကို Terminal မှ စီမံရန် | `gh --version` |

PowerShell Script ထဲမှာ `pwsh` ကို အသုံးပြုထားတဲ့အတွက် Windows PowerShell 5.1 (`powershell.exe`) မဟုတ်ဘဲ PowerShell 7+ (`pwsh.exe`) ကို အသုံးပြုရပါမယ်။

### 3.2 Project ကို အရင်ပြင်ဆင်ရန်

Project Root မှာ အောက်ပါအချက်တွေ ရှိဖို့လိုပါတယ်။

```text
project-root/
├── .git/
├── .gitignore
├── package.json
├── pnpm-lock.yaml       # pnpm အသုံးပြုလျှင်
└── ...
```

Git Repository မဖြစ်သေးလျှင်—

```powershell
git init
git add -A
git commit -m "chore: initial commit"
```

GitHub Remote မချိတ်ရသေးလျှင်—

```powershell
git remote add origin https://github.com/OWNER/REPOSITORY.git
git remote -v
```

`OWNER/REPOSITORY` ကို မိမိ Repository နဲ့ အစားထိုးရပါမယ်။ SSH Remote သုံးထားရင်လည်း အဆင်ပြေပါတယ်။

### 3.3 လက်ရှိ Project Environment ကို စစ်ဆေးခြင်း

```powershell
git --version
pwsh --version
node --version
pnpm --version
git remote -v
git branch --show-current
git status --short --branch
```

GitHub Remote မှာ Target Branch ရှိကြောင်းလည်း စစ်ပါ။

```powershell
git fetch origin --prune
git branch -r
```

---

## 4. အလုပ်လုပ်ပုံကို နားလည်ရန်

Automation Script ကို ကိုယ်တိုင်ပြင်ဆင်နိုင်ဖို့ အောက်ပါ Git Concepts တွေကို နားလည်ထားသင့်ပါတယ်။

### 4.1 `git fetch`

```powershell
git fetch origin --prune
```

Remote Repository ထဲက Commit / Branch Reference အသစ်တွေကို Local မှာ Update လုပ်ပေးတယ်။ သာမန်အားဖြင့် Working Files တွေကို မပြောင်းလဲဘဲ Remote-tracking References တွေကို Update လုပ်တယ်။ `--prune` က Remote မှာ မရှိတော့တဲ့ Remote-tracking Branch အဟောင်းတွေကို ဖယ်ရှားပေးတယ်။

### 4.2 `git pull --ff-only`

```powershell
git pull --ff-only origin master
```

`git pull` က Fetch ပြီးနောက် လက်ရှိ Branch ထဲကို Remote Changes ကို Integrate လုပ်တယ်။ `--ff-only` က Local နဲ့ Remote History တို့ Fast-forward လုပ်လို့ရတဲ့အခါမှသာ Update လုပ်စေပြီး Diverged ဖြစ်နေရင် ရပ်တယ်။ ဒီနည်းက Automation မှာ မမျှော်လင့်ထားတဲ့ Merge Commit သို့မဟုတ် Rebase မလုပ်မိအောင် ကူညီတယ်။

**သိထားရန်:** `git pull` ကိုယ်တိုင် Fetch လုပ်ပြီးသားဖြစ်တဲ့အတွက် Script မှာ `git fetch` ပြီး `git pull` လုပ်ရင် Fetch နှစ်ကြိမ် ဖြစ်နိုင်တယ်။ အဆင့်တစ်ခုချင်း ရှင်းလင်းစွာပြချင်လို့ ဒီပုံစံသုံးနိုင်တယ်။ Network Fetch တစ်ကြိမ်ပဲ လုပ်ချင်ရင် `git fetch --prune origin` ပြီးနောက် `git merge --ff-only origin/master` ကို အသုံးပြုနိုင်တယ်။

### 4.3 Working Tree, Index, Commit

```text
Working Tree  -- git add -->  Index / Staging Area  -- git commit -->  Commit
```

- **Working Tree:** ကိုယ်ပြင်ဆင်ထားတဲ့ Project Files တွေ။
- **Index / Staging Area:** နောက်ထပ် Commit ထဲ ထည့်မယ့် Changes တွေကို ရွေးထားတဲ့နေရာ။
- **Commit:** Staged Changes တွေကို Repository History ထဲ မှတ်တမ်းတင်ထားတာ။

### 4.4 `git add -A`

```powershell
git add -A
```

Tracked File အပြောင်းအလဲ၊ File အသစ်၊ File ဖျက်ခြင်း အားလုံးကို Staging Area ထဲ ထည့်တယ်။ `.gitignore` မှာ Ignore လုပ်ထားတဲ့ Files တွေကို ပုံမှန်အားဖြင့် ထည့်မပေးပါ။

**သတိ:** `git add -A` က Project တစ်ခုလုံးရဲ့ Changes အားလုံးကို Stage လုပ်တာဖြစ်လို့ မသက်ဆိုင်တဲ့ File တွေပါသွားနိုင်တယ်။ အခြားအလုပ်တွေကို ခွဲထားချင်ရင် `git add <path>` သို့မဟုတ် `git add -p` ကို စဉ်းစားပါ။

### 4.5 Staged Diff ကို စစ်ခြင်း

```powershell
git diff --cached --check
git diff --cached --stat
git diff --cached
```

- `--check`: Whitespace Error နဲ့ Conflict Marker သက်ဆိုင်ရာ ပြဿနာတွေကို စစ်တယ်။
- `--stat`: ဘယ် File မှာ ဘယ်လောက် ပြောင်းထားလဲ အကျဉ်းချုပ်ပြတယ်။
- `git diff --cached`: နောက် Commit ထဲ တကယ်ပါမယ့် Content ကို ပြတယ်။

`git diff` တစ်ခုတည်းက Working Tree နဲ့ Index ကြား ကွာခြားချက်ကို ပြတယ်။ `git diff --cached` က Index နဲ့ နောက်ဆုံး Commit ကြား ကွာခြားချက်ကို ပြတယ်။

### 4.6 Commit နဲ့ Push

```powershell
git commit -m "feat: add search"
git push origin master
```

- `git commit` က Local Repository History ထဲ မှတ်တမ်းတင်တယ်။
- `git push` က Local Commit တွေကို Remote Branch ဆီ ပို့တယ်။
- ပုံမှန် `git push` က Non-fast-forward Update ကို ခွင့်မပြုဘူး။ History မပျောက်စေရန် Force Push မလုပ်ဘဲ Remote ကို အရင် Fetch လုပ်ပြီး ပြဿနာကို စစ်ဆေးရမယ်။

---

## 5. Project တစ်ခုမှာ အစကနေ တည်ဆောက်ခြင်း

### Step 1 — `scripts` Folder တည်ဆောက်ပါ

Project Root မှာ—

```powershell
New-Item -ItemType Directory -Force -Path .\scripts
```

ပြီးရင်—

```text
project-root/
├── scripts/
│   └── workflow.ps1
├── package.json
└── ...
```

### Step 2 — `package.json` ထဲက Scripts ကို စစ်ပါ

Next.js + pnpm Project အတွက် ဥပမာ—

```json
{
  "private": true,
  "packageManager": "pnpm@12.16.1",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "typecheck": "tsc --noEmit"
  }
}
```

ရှိပြီးသား `package.json` ကို အစားထိုးမရေးပါနဲ့။ လိုအပ်တဲ့ Script Entry တွေကိုသာ ထည့်ပါ။

အထက်ပါဥပမာမှာ—

- `build`: Production Build ဖန်တီးတယ်။
- `typecheck`: TypeScript ကို Emit မလုပ်ဘဲ Type Error စစ်တယ်။
- `packageManager`: ဒီ Project မှာ အသုံးပြုမယ့် pnpm Version ကို ဖော်ပြတယ်။

Next.js ရဲ့ `next typegen` က Route / Page / Layout / Route Handler Types တွေကို Generate လုပ်ပေးတယ်။ Type Check မတိုင်ခင် Run ဖို့ သင့်တော်တယ်။

### Step 3 — `workflow` Script Entry ထည့်ပါ

`package.json` ရဲ့ `"scripts"` Object အောက်မှာ ထည့်ပါ။

```json
"workflow": "pwsh -NoProfile -ExecutionPolicy Bypass -File ./scripts/workflow.ps1"
```

**မှန်ကန်တဲ့နေရာက `scripts` Object အတွင်း ဖြစ်ပါတယ်။** Top-level မှာ `workflow` အဖြစ် မထည့်ရပါ။

ဥပမာ—

```json
{
  "private": true,
  "packageManager": "pnpm@12.16.1",
  "scripts": {
    "build": "next build",
    "typecheck": "tsc --noEmit",
    "workflow": "pwsh -NoProfile -ExecutionPolicy Bypass -File ./scripts/workflow.ps1"
  }
}
```

Project ရဲ့ မူလ Scripts တွေကို မဖျက်ဘဲ လိုအပ်တဲ့ Entry ကိုသာ ပေါင်းထည့်ပါ။

### Step 4 — JSON ကို စစ်ပါ

```powershell
Get-Content .\package.json -Raw | ConvertFrom-Json
pnpm run
```

`ConvertFrom-Json` Error မရှိရင် JSON Syntax မှန်ကန်တယ်။ `pnpm run` က ရရှိနိုင်တဲ့ Scripts တွေကို ပြတယ်။

---

## 6. Reusable PowerShell Script

အောက်ပါ Script က Direct-to-main/master Workflow အတွက် Reference Template ဖြစ်တယ်။ မိမိ Project အလိုက် Configuration နဲ့ Validation Steps ကို ပြောင်းသုံးနိုင်တယ်။

**အရင်ဆုံး သိထားရန်**

- `$RemoteName` နဲ့ `$TargetBranch` ကို မိမိ Repository အလိုက် ပြောင်းပါ။
- `$ValidationSteps` ကို မိမိ Framework / Project အလိုက် ပြင်ပါ။
- ဒီ Template မှာ Next.js Type Generation, Type Check, Build ကို ဥပမာအဖြစ် ထည့်ထားတယ်။
- ဒီ Template ကို အသုံးမပြုခင် `git status` နဲ့ Staged Diff ကို စစ်ပါ။

`./scripts/workflow.ps1` ထဲမှာ ထည့်ရန်—

```powershell
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [ValidatePattern('^(feat|fix|refactor|docs|test|chore): .+$')]
    [string]$CommitMessage
)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false

# Project configuration — customize these values
$RemoteName = 'origin'
$TargetBranch = 'master'

$ValidationSteps = @(
    @{
        Title = 'Generate Next.js types'
        Command = 'pnpm'
        Arguments = @('exec', 'next', 'typegen')
    },
    @{
        Title = 'TypeScript type check'
        Command = 'pnpm'
        Arguments = @('typecheck')
    },
    @{
        Title = 'Production build'
        Command = 'pnpm'
        Arguments = @('build')
    }
)

function Invoke-Step {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Title,
        [Parameter(Mandatory = $true)]
        [string]$Command,
        [string[]]$ArgumentList = @()
    )

    Write-Host "`n==> $Title" -ForegroundColor Cyan

    & $Command @ArgumentList
    $exitCode = $LASTEXITCODE

    if ($null -eq $exitCode -or $exitCode -ne 0) {
        throw "$Title failed. Exit code: $exitCode"
    }
}

try {
    if ($PSVersionTable.PSVersion.Major -lt 7) {
        throw 'PowerShell 7 or newer is required. Run this script with pwsh.'
    }

    # Verify required tools
    foreach ($toolName in @('git', 'pnpm')) {
        if (-not (Get-Command $toolName -ErrorAction SilentlyContinue)) {
            throw "Required command not found: $toolName"
        }
    }

    # Resolve repository root
    $repoRoot = & git rev-parse --show-toplevel
    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0 -or [string]::IsNullOrWhiteSpace($repoRoot)) {
        throw 'Not inside a Git repository.'
    }

    Set-Location -LiteralPath $repoRoot.Trim()

    # Require the configured branch
    $branchOutput = & git branch --show-current
    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0) {
        throw 'Unable to determine the current Git branch.'
    }

    $currentBranch = $branchOutput.Trim()

    if ($currentBranch -ne $TargetBranch) {
        throw "This workflow only runs on '$TargetBranch'. Current branch: '$currentBranch'."
    }

    # Verify remote exists
    & git remote get-url $RemoteName | Out-Null
    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0) {
        throw "Git remote '$RemoteName' is not configured."
    }

    # Stop if another Git operation is in progress
    $gitStates = @(
        'MERGE_HEAD',
        'rebase-merge',
        'rebase-apply',
        'CHERRY_PICK_HEAD',
        'REVERT_HEAD',
        'sequencer'
    )

    foreach ($state in $gitStates) {
        $statePath = & git rev-parse --git-path $state
        $exitCode = $LASTEXITCODE

        if ($exitCode -ne 0) {
            throw "Unable to inspect Git state: $state"
        }

        if (Test-Path -LiteralPath $statePath.Trim()) {
            throw "A Git operation is already in progress: $state"
        }
    }

    # Fetch remote references and prune deleted remote branches
    Invoke-Step 'Fetch remote references' 'git' @(
        'fetch', '--prune', $RemoteName
    )

    $remoteTrackingRef = "refs/remotes/$RemoteName/$TargetBranch"
    $remoteBranch = "$RemoteName/$TargetBranch"

    & git show-ref --verify --quiet $remoteTrackingRef
    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0) {
        throw "Remote branch '$remoteBranch' was not found. Check the remote and branch name."
    }

    # Fast-forward only; never create an automatic merge commit
    Invoke-Step 'Fast-forward local branch' 'git' @(
        'merge', '--ff-only', $remoteBranch
    )

    # Run project-specific validation commands
    foreach ($step in $ValidationSteps) {
        Invoke-Step -Title $step.Title `
            -Command $step.Command `
            -ArgumentList $step.Arguments
    }

    # Check tracked working-tree changes
    Invoke-Step 'Check working-tree whitespace' 'git' @(
        'diff', '--check'
    )

    # Stage all non-ignored project changes
    Invoke-Step 'Stage all changes' 'git' @('add', '-A')

    # Check exact staged content
    Invoke-Step 'Check staged whitespace' 'git' @(
        'diff', '--cached', '--check'
    )

    $stagedFiles = @(& git diff --cached --name-only)
    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0) {
        throw 'Unable to inspect staged files.'
    }

    # Basic filename-based secret checks (not a secret scanner)
    $blockedFiles = @(
        $stagedFiles | Where-Object {
            $_ -match '(^|/)\.env($|\.(?!example$))' -or
            $_ -match '(^|/)(id_rsa|id_ed25519|credentials\.json)$' -or
            $_ -match '\.(pem|p12|pfx|key)$'
        }
    )

    if ($blockedFiles.Count -gt 0) {
        Write-Host "`nPotentially sensitive files detected:" -ForegroundColor Red
        $blockedFiles | ForEach-Object { Write-Host " - $_" }
        throw 'Review potentially sensitive files before committing.'
    }

    # Compare remote and local commit history
    $counts = & git rev-list --left-right --count "$remoteBranch...HEAD"
    $exitCode = $LASTEXITCODE

    if ($exitCode -ne 0) {
        throw 'Unable to compare local and remote commit history.'
    }

    $parts = $counts.Trim() -split '\s+'

    if ($parts.Count -ne 2) {
        throw 'Unexpected output from git rev-list.'
    }

    # Left count = remote-only commits (behind)
    # Right count = local-only commits (ahead)
    $behind = [int]$parts[0]
    $ahead = [int]$parts[1]

    if ($behind -gt 0) {
        throw "Local branch is behind '$remoteBranch'. Sync again before pushing."
    }

    # No new staged changes: optionally push existing local commits
    if ($stagedFiles.Count -eq 0) {
        if ($ahead -gt 0) {
            $confirmation = Read-Host "`nThere are $ahead existing local commit(s). Push them to '$remoteBranch'? [y/N]"

            if ($confirmation -match '(?i)^(y|yes)$') {
                Invoke-Step 'Push existing local commits' 'git' @(
                    'push', $RemoteName, "HEAD:refs/heads/$TargetBranch"
                )

                Invoke-Step 'Final Git status' 'git' @(
                    'status', '--short', '--branch'
                )
            }
            else {
                Write-Host 'Push cancelled. Local commits remain unpushed.' -ForegroundColor Yellow
            }
        }
        else {
            Write-Host "`nNo changes to commit or push." -ForegroundColor Yellow
        }

        exit 0
    }

    # Show staged files and summary before confirmation
    Write-Host "`nFiles to be committed:" -ForegroundColor Green
    $stagedFiles | ForEach-Object { Write-Host " - $_" }

    Invoke-Step 'Staged change summary' 'git' @(
        'diff', '--cached', '--stat'
    )

    if ($ahead -gt 0) {
        Write-Host "`nNotice: $ahead existing local commit(s) will also be pushed." -ForegroundColor Yellow
    }

    $confirmation = Read-Host "`nCommit and push to '$remoteBranch'? [y/N]"

    if ($confirmation -notmatch '(?i)^(y|yes)$') {
        Write-Host 'Cancelled. Changes remain staged.' -ForegroundColor Yellow
        exit 0
    }

    # Commit and push
    Invoke-Step 'Create commit' 'git' @(
        'commit', '-m', $CommitMessage
    )

    Invoke-Step 'Push to remote branch' 'git' @(
        'push', $RemoteName, "HEAD:refs/heads/$TargetBranch"
    )

    Invoke-Step 'Final Git status' 'git' @(
        'status', '--short', '--branch'
    )

    Write-Host "`nWorkflow completed successfully." -ForegroundColor Green
}
catch {
    Write-Host "`nWorkflow stopped: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
```

> ဒီ Code ဟာ Reference Template ဖြစ်ပါတယ်။ Project-specific Build / Test Commands၊ Branch Model၊ Secret Policy နဲ့ Deployment Requirements တွေကို အလိုက်သင့် Customize လုပ်ရန် လိုအပ်နိုင်ပါတယ်။

---

## 7. Script ရဲ့ အရေးကြီးတဲ့ အစိတ်အပိုင်းများ

### 7.1 `param()` — Commit Message လက်ခံခြင်း

```powershell
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [ValidatePattern('^(feat|fix|refactor|docs|test|chore): .+$')]
    [string]$CommitMessage
)
```

- `Mandatory`: Commit Message မပေးဘဲ Script ကို Run ရင် Parameter မပြည့်စုံကြောင်း ပြမယ်။
- `Position = 0`: ပထမ Argument ကို `CommitMessage` အဖြစ် ဖတ်မယ်။
- `ValidatePattern`: Commit Message ကို သတ်မှတ်ထားတဲ့ Prefix နဲ့ စစ်တယ်။
- `[string]`: Text တစ်ခုအဖြစ် လက်ခံတယ်။

Regex ကို ပြောင်းချင်ရင်—

```powershell
[ValidatePattern('^(feat|fix|docs): .+$')]
```

လိုမျိုး မိမိ Team Convention နဲ့ ကိုက်ညီအောင် ပြင်နိုင်တယ်။

### 7.2 `$ErrorActionPreference` နဲ့ `$LASTEXITCODE`

```powershell
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
```

`$ErrorActionPreference = 'Stop'` က PowerShell Error တွေကို Script ရပ်စေဖို့ သတ်မှတ်ထားတယ်။ ဒါပေမဲ့ `git`, `pnpm`, `node` လို Native Executable တွေရဲ့ Non-zero Exit Code ကို `try/catch` က အမြဲတမ်း PowerShell Error အဖြစ် မဖမ်းပေးနိုင်ပါ။

ဒါကြောင့် Native Command တစ်ခု Run ပြီးတိုင်း `$LASTEXITCODE` ကို စစ်တယ်။ Exit Code `0` ကို ပုံမှန်အားဖြင့် အောင်မြင်မှုအဖြစ် သတ်မှတ်ပြီး `0` မဟုတ်ရင် ရပ်တယ်။

### 7.3 `Invoke-Step()` — ထပ်ခါတလဲလဲ Command စစ်ဆေးမှု

Command တိုင်းကို တူညီတဲ့ Function နဲ့ ခေါ်ခြင်းက Code ထပ်ရေးရမှု လျော့စေပြီး Error Handling ကို တစ်နေရာတည်းမှာ ထိန်းထားနိုင်တယ်။

```powershell
Invoke-Step 'Type check' 'pnpm' @('typecheck')
```

Function ရဲ့ Argument တွေက Display လုပ်မယ့် ခေါင်းစဉ်၊ Run မယ့် Executable နဲ့ အဲဒီ Executable ဆီ ပို့မယ့် Arguments တွေ ဖြစ်တယ်။

### 7.4 Branch Guard

```powershell
if ($currentBranch -ne $TargetBranch) {
    throw "This workflow only runs on '$TargetBranch'."
}
```

Automation က မျှော်လင့်ထားတဲ့ Branch မှာပဲ အလုပ်လုပ်စေဖို့ ကာကွယ်တယ်။ Target Branch ပြောင်းရင် Configuration တစ်နေရာတည်းမှာပဲ ပြင်နိုင်တယ်။

### 7.5 Git Operation Guard

Merge / Rebase / Cherry-pick / Revert လုပ်နေတဲ့အချိန်မှာ Automation က ထပ်မံ Git Operation မစတင်ဖို့ `.git` အတွင်း State Marker တွေကို စစ်တယ်။ ပြီးဆုံးမထားတဲ့ Git Operation တစ်ခုအပေါ် Automation ထပ်မလုပ်မိအောင် ကူညီတယ်။

### 7.6 Fast-forward Sync

Template မှာ—

```powershell
git fetch --prune origin
git merge --ff-only origin/master
```

သုံးထားတယ်။ Fetch က Remote Reference တွေကို Update လုပ်ပြီး `merge --ff-only` က Remote Commit တွေကို Local Branch မှာ Fast-forward လုပ်နိုင်မှ Update လုပ်တယ်။ Fetch နောက်တစ်ကြိမ် မလုပ်ဘဲ အဆင့်ခွဲထားနိုင်တယ်။

မိမိ Project ရဲ့ လက်ရှိ Branch က `main` ဆိုရင် `origin/master` ကို `origin/main` အဖြစ် ပြောင်းရမယ်။ Template မှာ `$TargetBranch` ကို အသုံးပြုထားတဲ့အတွက် Configuration ကိုသာ ပြင်ပါ။

### 7.7 Validation Array

```powershell
$ValidationSteps = @(
    @{
        Title = 'Type check'
        Command = 'pnpm'
        Arguments = @('typecheck')
    }
)
```

Validation Command အသစ်ထည့်ချင်ရင် `$ValidationSteps` အတွင်း ထပ်ထည့်နိုင်တယ်။ Script ရဲ့ အဓိက Logic ကို ပြန်ရေးစရာမလိုဘူး။

### 7.8 Secret Filename Check ရဲ့ ကန့်သတ်ချက်

ဒီ Script က `.env`, `.pem`, `id_rsa`, `credentials.json` စတဲ့ File Name Pattern တချို့ကိုသာ စစ်တယ်။ ဒါက **Secret Scanner မဟုတ်ပါ**။

- `config.ts` ထဲမှာ API Key ရေးထားတာကို မတွေ့နိုင်ဘူး။
- Filename မတူတဲ့ Credential File ကို မတွေ့နိုင်ဘူး။
- Dummy Secret နဲ့ Real Secret ကို ခွဲမသိနိုင်ဘူး။

Secret Scanner တစ်ခုကို ထပ်သုံးနိုင်သလို Commit မတင်ခင် Diff ကို ကိုယ်တိုင်စစ်ပါ။ Secret တစ်ခု Git History ထဲ ဝင်သွားပြီဆိုရင် နောက်ပိုင်း File ဖျက်ရုံနဲ့ မလုံလောက်နိုင်ဘူး။ Credential ကို Revoke / Rotate လုပ်ဖို့ လိုတတ်တယ်။

### 7.9 `Read-Host` Confirmation

`y` သို့မဟုတ် `yes` ပေးမှ Commit & Push လုပ်မယ်။ တခြားတစ်ခုခု ရိုက်လျှင် Cancel လုပ်တယ်။

ဒီလို Interactive Confirmation ပါတဲ့ Script က Developer ရဲ့ Local Terminal အတွက် ဖြစ်တယ်။ GitHub Actions CI Runner မှာ Interactive Human Input တောင်းလို့ မရနိုင်တဲ့အတွက် CI ထဲမှာ ဒီ Script ကို မသုံးသင့်ပါ။ CI မှာ Validation Commands တွေကို သီးခြား Run ရမယ်။

---

## 8. Workflow ကို Run ခြင်း

### 8.1 Commit Message ပေး၍ Run

```powershell
pnpm run workflow -- "feat: add dashboard search"
```

`pnpm run` နောက်မှာ Script Name ကို ပေးပြီး `--` နောက်မှာ Script ဆီ ပို့မယ့် Argument ကို ထည့်ထားတယ်။ `pnpm run` က Script Name နောက်က Arguments တွေကို Executed Script ဆီ ပို့ပေးတယ်။

### 8.2 အောင်မြင်ပါက မျှော်လင့်ရမည့် အခြေအနေ

```text
Fetch remote references       ✓
Fast-forward local branch     ✓
Generate types                ✓
Type check                   ✓
Production build              ✓
Git diff check                ✓
Stage changes                 ✓
Review staged files           ✓
User confirmation             ✓
Commit                       ✓
Push                         ✓
Final status                 clean
```

အောင်မြင်ပြီးနောက်—

```powershell
git status --short --branch
git log -1 --oneline --decorate
```

`## master...origin/master` (သို့) `## main...origin/main` လိုမျိုး ပြပြီး နောက်ဆုံး Commit က Local နဲ့ Remote မှာ တူနေရပါမယ်။

### 8.3 Confirmation မှာ `N` ပေးခဲ့ရင်

Script က Changes တွေကို Staging Area ထဲမှာပဲ ထားပြီး Commit / Push မလုပ်ဘူး။

အခြား Terminal Tab တစ်ခုမှာ—

```powershell
git status
git diff --cached --stat
git diff --cached
```

နဲ့ အပြည့်အစုံစစ်နိုင်တယ်။ Stage ကို ဖယ်ချင်ရင်—

```powershell
git restore --staged .
```

သတိပြုရန်: `git restore --staged .` က Staging Area ကို ပြန်ဖြုတ်တာဖြစ်ပြီး Working Tree ထဲက Code Changes ကို မဖျက်ပါ။

---

## 9. Project အလိုက် Customize လုပ်ခြင်း

Project တစ်ခုနဲ့တစ်ခု Framework၊ Package Manager၊ Branch Name၊ Quality Checks မတူကြပါဘူး။ အောက်ပါ Configuration တွေကို ပထမဆုံး စစ်ပြီးမှ Script ကို ပြောင်းပါ။

### 9.1 Target Branch ပြောင်းခြင်း

`master` အစား `main` သုံးတဲ့ Project ဆိုရင်—

```powershell
$TargetBranch = 'main'
```

Reference Template က Branch Name ကို ဒီ Variable တစ်ခုကနေ အသုံးပြုတဲ့အတွက် အခြား Code ထဲမှာ Hard-code လုပ်ထားစရာ မလိုပါ။

### 9.2 Remote Name ပြောင်းခြင်း

```powershell
$RemoteName = 'origin'
```

Remote Name စစ်ရန်—

```powershell
git remote -v
git remote
```

Remote ကို `upstream` လို့ ခေါ်ထားရင်—

```powershell
$RemoteName = 'upstream'
```

လို ပြောင်းနိုင်တယ်။

### 9.3 Next.js Project

```powershell
$ValidationSteps = @(
    @{
        Title = 'Generate Next.js route types'
        Command = 'pnpm'
        Arguments = @('exec', 'next', 'typegen')
    },
    @{
        Title = 'TypeScript type check'
        Command = 'pnpm'
        Arguments = @('typecheck')
    },
    @{
        Title = 'Lint'
        Command = 'pnpm'
        Arguments = @('lint')
    },
    @{
        Title = 'Unit tests'
        Command = 'pnpm'
        Arguments = @('test', '--run')
    },
    @{
        Title = 'Production build'
        Command = 'pnpm'
        Arguments = @('build')
    }
)
```

မှတ်ချက်: `lint`, `test` ဆိုတဲ့ `package.json` Scripts တွေ တကယ်ရှိမှသာ ထည့်ပါ။ Test Runner က Vitest ဖြစ်တယ်ဆိုရင် `--run` ကို အသုံးပြုနိုင်ပေမဲ့ Jest သို့မဟုတ် အခြား Test Runner ဆိုရင် သက်ဆိုင်ရာ CLI Option နဲ့ အစားထိုးပါ။

### 9.4 React + Vite Project

Next.js မဟုတ်တဲ့ Vite Project မှာ `next typegen` မလိုပါ။ ဥပမာ—

```powershell
$ValidationSteps = @(
    @{
        Title = 'TypeScript type check'
        Command = 'pnpm'
        Arguments = @('exec', 'tsc', '--noEmit')
    },
    @{
        Title = 'Lint'
        Command = 'pnpm'
        Arguments = @('lint')
    },
    @{
        Title = 'Tests'
        Command = 'pnpm'
        Arguments = @('test', '--run')
    },
    @{
        Title = 'Production build'
        Command = 'pnpm'
        Arguments = @('build')
    }
)
```

### 9.5 Laravel / PHP Project

Laravel Project မှာ Node Validation တစ်ခုတည်းနဲ့ မလုံလောက်နိုင်ပါ။ PHP / Composer / Laravel Checks တွေကို ထည့်ပါ။ ဥပမာ—

```powershell
$ValidationSteps = @(
    @{
        Title = 'Composer validation'
        Command = 'composer'
        Arguments = @('validate', '--strict')
    },
    @{
        Title = 'Laravel tests'
        Command = 'php'
        Arguments = @('artisan', 'test')
    },
    @{
        Title = 'Frontend production build'
        Command = 'pnpm'
        Arguments = @('build')
    }
)
```

ဒီဥပမာမှာ Composer, PHP, Node/pnpm ရှိရမယ်။ `composer validate --strict`, `php artisan test`, `pnpm build` တို့ဟာ ကိုယ့် Project မှာ အမှန်တကယ် လိုအပ်ပြီး အောင်မြင်ကြောင်း သီးခြားစမ်းထားပြီးမှ ထည့်ပါ။ Laravel App တစ်ခုချင်းစီမှာ Test / Build Setup မတူနိုင်ပါတယ်။

### 9.6 npm သို့မဟုတ် yarn သုံးတဲ့ Project

pnpm မသုံးဘူးဆိုရင် Script Launcher နဲ့ Validation Commands ကို ပြောင်းရမယ်။

ဥပမာ npm—

`package.json`:

```json
{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "vite build",
    "workflow": "pwsh -NoProfile -ExecutionPolicy Bypass -File ./scripts/workflow.ps1"
  }
}
```

PowerShell Script ထဲမှာ—

```powershell
$ValidationSteps = @(
    @{
        Title = 'Type check'
        Command = 'npm'
        Arguments = @('run', 'typecheck')
    },
    @{
        Title = 'Build'
        Command = 'npm'
        Arguments = @('run', 'build')
    }
)
```

`yarn` သုံးရင် `Command = 'yarn'` နဲ့ `Arguments = @('typecheck')` စတဲ့ပုံစံ အသုံးပြုနိုင်တယ်။ Lockfile ကိုလည်း Package Manager အလိုက် သုံးရပါမယ်။

### 9.7 Commit Type ပြောင်းခြင်း

လက်ရှိ Regex—

```powershell
[ValidatePattern('^(feat|fix|refactor|docs|test|chore): .+$')]
```

`perf:` သို့မဟုတ် `build:` ထည့်ချင်ရင်—

```powershell
[ValidatePattern('^(feat|fix|refactor|docs|test|chore|perf|build): .+$')]
```

Regex ထဲမှာ `|` က OR အဓိပ္ပာယ်ရှိတယ်။ `.+` က Prefix နောက်မှာ အနည်းဆုံး Character တစ်ခု ရှိရမယ်ဆိုတာကို ဆိုလိုတယ်။

### 9.8 Stage Strategy ပြောင်းခြင်း

လက်ရှိ—

```powershell
git add -A
```

က အားလုံးကို Stage လုပ်တယ်။ အချို့ Project တွေမှာ အရေးမကြီးတဲ့ Docs / Generated Files / Local Config တွေ မတော်တဆ ပါမလာစေချင်ရင်—

```powershell
git add src/ tests/ package.json pnpm-lock.yaml
```

လိုမျိုး Path အလိုက် ထည့်နိုင်တယ်။

ပိုမိုအသေးစိတ် ရွေးချယ်လိုရင် `git add -p` ကို ကိုယ်တိုင် အသုံးပြုနိုင်တယ်။ Interactive Staging ကို Automation Script ထဲ ထည့်မယ်ဆိုရင် PowerShell Process ရဲ့ User Interaction ပုံစံကို သီးခြားစမ်းသပ်ရပါမယ်။

---

## 10. GitHub Actions CI ချိတ်ဆက်ခြင်း

Local Automation က Commit / Push လုပ်ပြီးနောက် GitHub Actions က သီးခြား CI Run ပေးနိုင်ပါတယ်။ CI က User ရဲ့ PowerShell Script ကို မခေါ်သင့်ပါ။ Local Script မှာပါတဲ့ Interactive `Read-Host` ကို CI Runner က ဖြည့်မပေးနိုင်တဲ့အပြင် CI မှာ Commit / Push လုပ်ဖို့လည်း မရည်ရွယ်ထားပါ။

### 10.1 Workflow File ဖန်တီးပါ

```text
.github/
└── workflows/
    └── ci.yml
```

### 10.2 Next.js + pnpm နမူနာ

အောက်ပါ YAML က `master` Push ဖြစ်တဲ့အခါ CI Run မယ်။ PR Workflow ကိုလည်း ထည့်ထားတယ်။ မိမိ Branch Name နဲ့ Version တွေကို အစားထိုးပါ။

```yaml
name: CI

on:
  push:
    branches:
      - master
  pull_request:
    branches:
      - master

permissions:
  contents: read

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  quality:
    name: Type Check and Build
    runs-on: ubuntu-latest
    timeout-minutes: 15

    steps:
      - name: Checkout repository
        uses: actions/checkout@v7

      - name: Setup pnpm and Node.js
        uses: pnpm/setup@v3
        with:
          version: 12.16.1
          runtime: node@26.13.0
          cache: true
          install: false

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Generate Next.js types
        run: pnpm exec next typegen

      - name: Type Check
        run: pnpm typecheck

      - name: Production Build
        run: pnpm build
```

### 10.3 YAML Setting တွေ နားလည်ရန်

| Setting | အဓိပ္ပာယ် |
|---|---|
| `name` | Workflow အမည် |
| `on.push.branches` | ဘယ် Branch ကို Push လုပ်ရင် Run မလဲ |
| `on.pull_request.branches` | ဘယ် Base Branch ဆီ PR ဖွင့်ရင် Run မလဲ |
| `permissions.contents: read` | ဒီ Job အတွက် Repository Contents ကို Read လုပ်ခွင့်သာပေးတယ် |
| `concurrency` | Workflow တူ၊ Branch တူ Run တွေ ထပ်နေတဲ့အခါ စီမံတယ် |
| `runs-on` | ဘယ် Runner OS မှာ လုပ်မလဲ |
| `timeout-minutes` | Job အတွက် အများဆုံး Run Time |
| `checkout` | Repository Code ကို Runner ဆီ ယူလာတယ် |
| `pnpm/setup` | pnpm နဲ့ သတ်မှတ်ထားတဲ့ Runtime ကို Setup လုပ်တယ် |
| `--frozen-lockfile` | Lockfile ကို မပြောင်းဘဲ Dependencies ကို Install လုပ်တယ် |

`pnpm/setup@v3` က pnpm v11+ အတွက် ရည်ရွယ်ထားတယ်။ Project ရဲ့ `packageManager` Field ထဲက pnpm Version ကိုလည်း ဖတ်နိုင်တယ်။ `install: false` ထားပြီး နောက် Step မှာ `pnpm install --frozen-lockfile` ကို ကိုယ်တိုင် Run ထားတာက CI Installation ကို ရှင်းရှင်းလင်းလင်း ထိန်းချုပ်နိုင်စေတယ်။

**လက်ရှိ `nextjs-dashboard-learning` နဲ့ မတူတာကို သတိပြုပါ:** လက်ရှိ Repository ရဲ့ CI File မှာ `pnpm/setup@v1` ကို အသုံးပြုထားပြီး Run #6 အောင်မြင်ခဲ့တယ်။ ဒီ Guide ရဲ့ New Project နမူနာမှာ လက်ရှိ Official Action Documentation ကိုလိုက်ပြီး `pnpm/setup@v3` ကို အသုံးပြုထားတယ်။ Guide ကိုဖတ်ရုံနဲ့ လက်ရှိ Repository ရဲ့ CI ကို ချက်ချင်း ပြောင်းစရာမလိုပါ။ Action Version ပြောင်းမယ်ဆိုရင် အဲဒီ Version ရဲ့ Official Inputs / Release Notes ကို အရင်စစ်ပါ။

### 10.4 `concurrency` ရဲ့ အကျိုးသက်ရောက်မှု

```yaml
concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

ဒီပုံစံက Workflow Name နဲ့ Branch Ref ကို Group အဖြစ် သုံးတယ်။ Group တူ Run အသစ်တစ်ခု ဝင်လာရင် အရင် Run တစ်ခုကို Cancel လုပ်နိုင်တယ်။ CI Build လို Latest State ကိုသာ စစ်ချင်တဲ့အခါ အဆင်ပြေတယ်။ ဒါပေမဲ့ Deployment လို အလယ်တစ်ဝက်မှာ Cancel မဖြစ်သင့်တဲ့ Process တွေအတွက် ဒီ Setting ကို မစဉ်းစားဘဲ မကူးသုံးပါနဲ့။

### 10.5 Action Version Pinning

နမူနာမှာ `actions/checkout@v7` နဲ့ `pnpm/setup@v3` လို Version Tag သုံးထားတယ်။ ပိုမိုတင်းကျပ်တဲ့ Supply-chain Security အတွက် Full-length Commit SHA ကို Pin လုပ်နိုင်တယ်။ SHA ကို မိမိ အသုံးပြုမယ့် Official Action Repository ကရရှိကြောင်း အတည်ပြုပါ။

### 10.6 GitHub Actions Minutes

Private Repository တွေမှာ GitHub-hosted Runner အသုံးပြုမှုက Plan အလိုက် Included Minutes ကန့်သတ်ချက်ရှိနိုင်တယ်။ GitHub Free Personal Account အတွက် လက်ရှိ Documentation မှာ တစ်လ 2,000 Minutes ပါဝင်တယ်လို့ ဖော်ပြထားသော်လည်း Plan / Billing Rule တွေ ပြောင်းနိုင်တာကြောင့် အသုံးမပြုခင် Official Billing Page ကို ပြန်စစ်ပါ။

### 10.7 CI အောင်မြင်မှု စစ်ဆေးရန်

GitHub Repository → Actions → CI → နောက်ဆုံး Workflow Run ကို ဖွင့်ပါ။ အောက်ပါအဆင့်တွေ အောင်မြင်သင့်တယ်။

- Checkout repository
- Setup pnpm and Node.js
- Install dependencies
- Generate Next.js types
- Type Check
- Production Build

Local Build Pass ဖြစ်ပေမဲ့ CI Fail ဖြစ်ရင် Error Log ထဲက ပထမဆုံး အမှန်တကယ် Failure Step ကို ကြည့်ပါ။

---

## 11. Security နှင့် Safety

Automation က Git Commands တွေကို တစ်ဆက်တည်း Run ပေးတာကြောင့် Safety Guard တွေ ပါဝင်ဖို့ အရေးကြီးတယ်။

### 11.1 `.gitignore` ကို ပြင်ဆင်ပါ

`.env`, `.env.local`, `.env.production`, Private Key, Build Output, Dependencies စတဲ့ Local-only Files တွေကို မတော်တဆ Commit မဖြစ်စေရန် `.gitignore` ကို သက်ဆိုင်ရာ Project အလိုက် ထားပါ။

ဥပမာ—

```gitignore
node_modules/
.next/
.env
.env.*
!.env.example
*.pem
*.key
```

`!.env.example` က `.env.example` ကို Exception လုပ်ပေးတာဖြစ်တယ်။ ဒီ File ထဲမှာ Real Secret မပါဘဲ Placeholder ပဲ ရှိရမယ်။

`.gitignore` က Git ထဲ ရှိပြီးသား Tracked File ကို နောက်မှ အလိုအလျောက် မဖယ်ရှားပေးပါ။ Tracked ဖြစ်ပြီးသား File ကို Ignore လုပ်ချင်ရင် သီးခြား Index ထဲက ဖယ်ဖို့ လိုနိုင်တယ်။

### 11.2 `git add -A` ကို သတိထားပါ

Automation က Project တစ်ခုလုံးကို Stage လုပ်တာဖြစ်တဲ့အတွက်—

- မသက်ဆိုင်တဲ့ Changes တွေကို ရောမထားပါနဲ့။
- Environment File / API Key / Token မပါကြောင်း စစ်ပါ။
- `git diff --cached` နဲ့ Commit ထဲ ဝင်မယ့် Content ကို စစ်ပါ။
- Generated File တွေကို Track လုပ်သင့်မသင့် ဆုံးဖြတ်ပါ။

### 11.3 Force Push ကို မသုံးပါနှင့်

ဒီ Workflow မှာ—

```powershell
git push --force
```

ကို မထည့်ပါနှင့်။ Non-fast-forward Push Rejection ဖြစ်ရင် History ကို မပျောက်စေဘဲ Fetch / Compare / Reconcile လုပ်ရမယ်။

### 11.4 Local Validation နဲ့ Remote Protection မတူပါ

Local Script က ကိုယ့်စက်မှာသာ အလုပ်လုပ်တယ်။ တခြားသူ၊ အခြား Machine၊ GitHub Web UI ကနေ တိုက်ရိုက် Push လုပ်တာကို Local Script က မထိန်းချုပ်နိုင်ဘူး။

Server-side Protection အတွက် GitHub Rulesets သို့မဟုတ် Branch Protection လိုတယ်။ GitHub Free မှာ Rulesets ကို Public Repository တွေအတွက် အသုံးပြုနိုင်ပြီး Private Repository တွေမှာ Pro / Team / Enterprise Plan လိုတယ်။ Plan နဲ့ Feature Availability ကို Official Documentation မှာ ပြန်စစ်ပါ။

### 11.5 CI Permissions ကို လိုအပ်သလောက်သာ ပေးပါ

CI Job က Checkout, Install, Build လောက်ပဲ လုပ်မယ်ဆိုရင်—

```yaml
permissions:
  contents: read
```

လိုမျိုး လိုအပ်တဲ့ Permission သာ ထားပါ။ Deploy သို့မဟုတ် Release အတွက် `write` Permission တကယ်လိုမှသာ သီးခြား ထည့်ပါ။ Secrets တွေကို YAML ထဲ၊ Source Code ထဲ၊ Log ထဲ မထည့်ပါနဲ့။ GitHub Actions Secrets / Environment Secrets ကို အသုံးပြုပြီး မလိုအပ်တဲ့ Action တွေဆီ မပေးပါနဲ့။

### 11.6 Local Script ကို CI မှာ မ Run ပါနှင့်

ဒီ Script ထဲမှာ `Read-Host` နဲ့ Local Git Push ပါတယ်။ CI မှာ Human Confirmation တောင်းစရာမလိုသလို Runner ကနေ ကိုယ့် Local Git Push လုပ်ပေးဖို့လည်း မရည်ရွယ်ထားဘူး။ CI မှာ Validation Steps ကိုသာ ပြန်အသုံးပြုပါ။

---

## 12. စမ်းသပ်ခြင်းနှင့် Troubleshooting

### 12.1 PowerShell Syntax ကို အရင်စစ်ပါ

Script ကို အမှန်တကယ် Run မလုပ်ခင် PowerShell Parser နဲ့ Syntax စစ်နိုင်တယ်။

```powershell
$tokens = $null
$parseErrors = $null

[System.Management.Automation.Language.Parser]::ParseFile(
    (Resolve-Path .\scripts\workflow.ps1).Path,
    [ref]$tokens,
    [ref]$parseErrors
) | Out-Null

if ($parseErrors) {
    $parseErrors | Format-List
} else {
    Write-Host 'PowerShell Syntax: OK' -ForegroundColor Green
}
```

ဒီနည်းက Parser Error ရှိမရှိကိုသာ စစ်တယ်။ Git, pnpm, Build, Push အလုပ်လုပ်မလုပ်ကို မစမ်းသပ်ပေးဘူး။

### 12.2 JSON ကို စစ်ပါ

```powershell
Get-Content .\package.json -Raw | ConvertFrom-Json
pnpm run
```

### 12.3 ပထမဆုံး Run မလုပ်ခင်

```powershell
git status --short --branch
git diff --check
git diff -- package.json
git diff -- scripts/workflow.ps1
```

Project ထဲမှာ မသက်ဆိုင်တဲ့ Changes ရှိနေရင် အရင်ခွဲထားပါ။ Automation က `git add -A` သုံးတဲ့အတွက် Commit ထဲ မတော်တဆ ပါသွားနိုင်တယ်။

### 12.4 Error အဖြစ်များ

| Error / အခြေအနေ | အကြောင်းရင်း | လုပ်ဆောင်ရန် |
|---|---|---|
| `pwsh` not recognized | PowerShell 7 PATH ထဲ မရှိ | `pwsh --version` စစ်ပြီး PowerShell 7 ကို Install / PATH ပြင် |
| `pnpm` not recognized | pnpm မရှိ သို့မဟုတ် PATH မမှန် | `pnpm --version` စစ် |
| Workflow only runs on `master` | လက်ရှိ Branch က Target Branch မဟုတ် | Branch ပြောင်း သို့မဟုတ် `$TargetBranch` Customize |
| Remote branch not found | Remote Name / Branch Name မမှန် | `git remote -v`, `git branch -r` စစ် |
| `pnpm typecheck` not found | `package.json` မှာ Script မရှိ | `typecheck` Script ထည့် သို့မဟုတ် Command ပြောင်း |
| `next typegen` not found | Next.js မဟုတ်သော Project | Validation Array မှ Next.js Step ဖယ် |
| Build fails due env var | Local/CI Environment Variable မရှိ | လိုအပ်တဲ့ Environment ကို လုံခြုံစွာ ထည့် |
| Fast-forward only failure | Local / Remote History Diverged | `git status`, `git log --graph` နဲ့ စစ်; Force မလုပ် |
| Push rejected | Fetch ပြီးနောက် တခြားသူက Remote Push လုပ် | Fetch / Compare ပြန်လုပ်; မသေချာဘဲ Force မလုပ် |
| Sensitive filename detected | Block List နဲ့ ကိုက်ညီတဲ့ File Stage ဖြစ် | File Content စစ်; Secret ဖြစ်ရင် Stage မလုပ် |
| No changes to commit | Staged Change မရှိ | Commit မလို; အလုပ်ပြီးပြီလို့ သတ်မှတ် |
| `n==>` ပေါ်နေခြင်း | `Write-Host "n..."` လို့ ရေးထား | `Write-Host "`n..."` အဖြစ် ပြင် |
| Commit hook failed | Pre-commit Hook / Lint-Staged Fail | Hook ရဲ့ Error ကို ပြင်ပြီး ပြန် Run |

### 12.5 Diverged History ဖြစ်ရင်

Automation က `--ff-only` နဲ့ ရပ်တာက ရည်ရွယ်ချက်ရှိရှိပါ။ အဲဒါကို အတင်းကျော်ဖို့ `--force` မထည့်ပါနဲ့။

အခြေအနေကို အရင်ကြည့်ပါ—

```powershell
git status --short --branch
git fetch origin --prune
git log --oneline --graph --decorate --all -20
git rev-list --left-right --count origin/master...HEAD
```

`rev-list --left-right --count A...B` မှာ ပထမ Count က `A` ဘက်တစ်ဖက်တည်းမှာ ရှိတဲ့ Commit အရေအတွက်၊ ဒုတိယ Count က `B` ဘက်တစ်ဖက်တည်းမှာ ရှိတဲ့ Commit အရေအတွက် ဖြစ်တယ်။ ဒီ Template မှာ `A=origin/master`, `B=HEAD` လို့ ပေးထားတဲ့အတွက် ပထမ Count ကို Remote-only / Local-behind၊ ဒုတိယ Count ကို Local-only / Local-ahead အဖြစ် ဖတ်တယ်။

အခြေအနေကို နားလည်ပြီးမှ Merge / Rebase ကို ကိုယ်တိုင် ဆုံးဖြတ်ပါ။ အလိုအလျောက် History Rewrite မလုပ်ပါနဲ့။

### 12.6 Build မှာ Environment Variables လိုအပ်ရင်

Next.js `next typegen` က `next.config.*` ကို Load လုပ်နိုင်တဲ့အတွက် Config ထဲမှာ Environment Variable မဖြစ်မနေလိုအပ်ပါက Type Generation အဆင့်တင် Fail ဖြစ်နိုင်တယ်။ Local `.env.local` နဲ့ GitHub Actions Environment ကို သီးခြားစီ စီမံပါ။ Real Secret ကို Git ထဲ မထည့်ပါနဲ့။

### 12.7 Output မှာ Newline မမှန်ရင်

PowerShell မှာ `\n` (JavaScript/Python ပုံစံ) သို့မဟုတ် `"n...` ကို မသုံးပါနဲ့။ Backtick နောက်မှာ `n` ရေးရတယ်—

```powershell
Write-Host "`n==> Starting validation"
```

---

## 13. နောက်ပိုင်း တိုးချဲ့နိုင်သည့် အရာများ

လက်ရှိ Template ကို အခြေခံပြီး လိုအပ်လာမှ အောက်ပါ Feature တွေကို ထပ်ထည့်နိုင်တယ်။ အကုန်လုံးကို အစကတည်းက ထည့်ဖို့ မလိုပါ။

### 13.1 Dry Run Mode

Commit / Push မလုပ်ဘဲ ဘယ် Commands Run မယ်၊ ဘယ် File တွေ Stage ဖြစ်မယ်ဆိုတာသာ Preview လုပ်တဲ့ Mode။

### 13.2 Selective Staging

`git add -A` အစား Path ရွေးချယ်ခြင်း သို့မဟုတ် Patch အလိုက် Stage လုပ်ခြင်း။

### 13.3 Test / Lint / Formatting

Project ရဲ့ Quality Gates အလိုက် `test`, `lint`, `format:check` စတာတွေ ထည့်နိုင်တယ်။

### 13.4 Secret Scanning

Filename စစ်ဆေးတာအပြင် Gitleaks သို့မဟုတ် အဖွဲ့အစည်းက အတည်ပြုထားတဲ့ Secret Scanner ထည့်နိုင်တယ်။ Tool Version နဲ့ Config ကို Official Documentation နဲ့ စစ်ပြီးမှ Install လုပ်ပါ။

### 13.5 Cross-platform Workflow

PowerShell 7 ကို Windows / macOS / Linux မှာ သုံးနိုင်ပေမဲ့ Project တစ်ခုချင်းစီရဲ့ CLI၊ Path၊ Environment ကွာနိုင်တယ်။ Cross-platform အပြည့်အဝ လိုအပ်လာရင် PowerShell Script တစ်ခုတည်းကို OS သုံးမျိုးမှာ စမ်းပါ၊ သို့မဟုတ် Node.js/Python Script အဖြစ် ပြောင်းဖို့ စဉ်းစားပါ။

### 13.6 Release / Deployment

CI အောင်မြင်ရုံနဲ့ Production Deployment မလုပ်သေးပါ။ Deployment လိုအပ်လာရင် သီးခြား CD Workflow, Environment Protection, Deployment Secret, Rollback Procedure နဲ့ Approval Policy တွေကို စီစဉ်ပါ။

---

## 14. အမြန် Checklist

### New Project Setup

- [ ] Project မှာ Git Repository ရှိတယ်။
- [ ] Remote နဲ့ Target Branch ကို သိတယ်။
- [ ] `git`, `pwsh`, Package Manager ကို Run လို့ရတယ်။
- [ ] `.gitignore` ထဲမှာ Local / Secret / Generated Files များကို သတ်မှတ်ထားတယ်။
- [ ] `scripts/workflow.ps1` ဖန်တီးထားတယ်။
- [ ] `package.json` ထဲမှာ `workflow` ကို `scripts` အောက်မှာ ထည့်ထားတယ်။
- [ ] `$RemoteName` နဲ့ `$TargetBranch` မှန်တယ်။
- [ ] Validation Commands တွေ Project မှာ တကယ်ရှိတယ်။
- [ ] PowerShell Parser Check အောင်မြင်တယ်။
- [ ] JSON Parse အောင်မြင်တယ်။
- [ ] ပထမဆုံး Run မှာ Staged Diff ကို ပြန်စစ်ပြီးမှ Confirm လုပ်တယ်။
- [ ] Commit / Push အောင်မြင်ပြီး Remote CI ကို စစ်တယ်။

### Daily Use

```powershell
pnpm run workflow -- "feat: describe the change"
```

Run ပြီးနောက်—

```powershell
git status --short --branch
git log -1 --oneline --decorate
```

---

## 15. ယုံကြည်စိတ်ချရသော Official Sources

အောက်ပါ Sources တွေကို Tutorial ရေးသားရာမှာ အခြေခံအဖြစ် အသုံးပြုထားပါတယ်။ Version-sensitive ဖြစ်တဲ့ Action / Framework Docs တွေကို ပြန်လည်စစ်ဆေးပြီးမှ Copy လုပ်ပါ။

### Git — Official Documentation

- [Git Reference](https://git-scm.com/docs)
- [git-fetch](https://git-scm.com/docs/git-fetch)
- [git-pull](https://git-scm.com/docs/git-pull)
- [git-merge](https://git-scm.com/docs/git-merge)
- [git-add](https://git-scm.com/docs/git-add)
- [git-diff](https://git-scm.com/docs/git-diff)
- [git-status](https://git-scm.com/docs/git-status)
- [git-commit](https://git-scm.com/docs/git-commit)
- [git-push](https://git-scm.com/docs/git-push)
- [git-rev-list](https://git-scm.com/docs/git-rev-list)

### PowerShell — Microsoft Learn

- [PowerShell Documentation](https://learn.microsoft.com/powershell/)
- [about_Error_Handling](https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_error_handling)
- [about_Automatic_Variables](https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_automatic_variables)
- [about_Preference_Variables](https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_preference_variables)
- [Parser Class](https://learn.microsoft.com/dotnet/api/system.management.automation.language.parser)

### pnpm — Official Documentation

- [pnpm CLI](https://pnpm.io/cli)
- [pnpm run](https://pnpm.io/cli/run)
- [pnpm exec](https://pnpm.io/cli/exec)
- [pnpm/setup GitHub Action](https://github.com/pnpm/setup)

### Next.js — Official Documentation

- [Next.js CLI](https://nextjs.org/docs/app/api-reference/cli/next)

### GitHub — Official Documentation

- [Workflow Syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [Secure Use Reference](https://docs.github.com/en/actions/reference/security/secure-use)
- [Rulesets Overview](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Creating Repository Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)
- [GitHub Actions Billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

---

## Final Note

ဒီ Guide ကို Project အသစ်တိုင်းမှာ မျက်စိမှိတ် Copy/Paste မလုပ်ပါနဲ့။ ပထမဆုံး Git Model, Branch Name, Remote, Package Manager, Validation Commands, Secret Policy နဲ့ CI Environment ကို နားလည်ပြီးမှ Customize လုပ်ပါ။

အထူးသဖြင့် `git add -A`, Direct Push, `--ff-only`, CI Permissions နဲ့ Secret Handling တွေဟာ မိမိ Project ရဲ့ အခြေအနေအလိုက် စဉ်းစားပြီး ရွေးချယ်ရမယ့်အချက်တွေ ဖြစ်ပါတယ်။
