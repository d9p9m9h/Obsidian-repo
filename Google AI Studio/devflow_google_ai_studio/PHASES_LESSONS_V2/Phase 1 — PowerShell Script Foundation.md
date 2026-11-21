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

### Thoughts 

**Initiating PowerShell Learning**

I'm starting from scratch with Phase 1, focusing on building a solid PowerShell scripting foundation. The user's confirmation to begin at the very basics is very helpful, as I want to grasp every detail to create comprehensive scripts. My focus will be on understanding the fundamentals first.


**Refining Scope Definition**

I'm now zeroing in on defining the precise scope for this initial learning phase. I'm taking another look at the system instructions and context rules, aiming to clarify the fundamentals I need to address first. My aim is to be completely in line with the learning mode, PowerShell version, and to avoid any premature assumptions about project specifics or user permissions. I'm focusing on defining the essential building blocks for PowerShell scripting.


**Clarifying Setup Details**

I'm now determining if I can immediately begin teaching Step 1.1 or if it's more prudent to first request permission for a read-only environment discovery check. This check will determine the PowerShell edition/version, current directory, and existence of a "scripts/" folder or ".ps1" files. I want to make sure I know the precise environment I'm working with to avoid assumptions about the user's specific PowerShell version and working directory. This will inform the initial steps.


**Prioritizing Initial Steps**

I'm now determining the most effective starting point for Phase 1. Should I immediately present a small concept lesson or first request read-only environment information? Reviewing Section 4 and Section 6 of the instructions suggests the latter is preferable. I've realized that before any teaching, I need to know the PowerShell edition, version, working directory, and existing scripts.


**Confirming Next Steps**

I've decided to move forward with a "Phase 1 Kickoff & Environment Discovery" as Step 1.0. I'll request to run a read-only command to check the current PowerShell version and project folder setup, obtaining only the necessary output. This approach aligns with the user's specific instruction about seeking permission before accessing local files, Windows PowerShell, Git, or GitHub. I'll be sure to explain why this environmental check is important.


**Refining Command Selection**

I'm now zeroing in on the best read-only PowerShell command. My goal is to find one that is both clean, safe, and works consistently across Windows PowerShell 5.1 and PowerShell 7+. I've been experimenting to verify what the cleanest command is. I'm focusing on `$PSVersionTable` as it offers a small, clean table with no compatibility issues.


**Selecting Essential Commands**

I've refined the set of read-only PowerShell commands to gather crucial environment information. Specifically, I'll be checking the PowerShell version and edition using `$PSVersionTable`, to provide a quick overview of the current execution policy, using `Get-ExecutionPolicy -List`, and the current working directory, with `(Get-Location).Path`. Also, I'm verifying the existence of the `package.json` file and a `scripts` directory using `Test-Path` on both. This selection prioritizes immediate, essential setup details.


**Verifying Contextual Details**

I'm now determining how to confirm if the user's PowerShell session is within the Next.js project folder. I realize I need to include a `Test-Path` check for the `package.json` file. This lets me determine if the user is in the project root, regardless of the current working directory, using only PowerShell built-in commands. This aligns with keeping things simple in Phase 1 and avoiding external dependencies. I will explain the command block before requesting execution.


**Structuring Phase 1**

I'm now outlining the structure of the initial response. It will begin with an overview of Phase 1, detailing its scope, objectives, and the skills that will be gained. I plan to introduce the core concepts covered in Phase 1: creating and running `.ps1` scripts, `$PSScriptRoot`, `param`, variables, basic data types, and more. I also plan to describe the read-only environment check before getting to our first script!


**Explaining Importance of Environment**

I'm now focusing on explaining *why* we're checking the environment before writing any scripts. I need to clearly articulate the differences between Windows PowerShell 5.1 and PowerShell 7+, focusing on how their distinct features, especially newer operators (like the ternary operator or pipeline chain operators) can impact script compatibility and execution. I'll explain that we need to be aware of the PowerShell edition, to avoid errors, and to make sure that the scripts are not limited in what they are able to execute.


**Articulating PowerShell Safety**

I'm now detailing why we are checking the execution policy. I need to explain clearly to the user about PowerShell's execution policy, a crucial safety feature to prevent accidental script execution, and its importance in running `.ps1` files, especially in Windows. I'll explain how a default `Restricted` policy can cause errors and how knowing it upfront is essential for the initial script execution.


**Analyzing Project Environment**

I'm now detailing how knowing the current directory and project layout helps with path creation later. Understanding the current working directory, and confirming the existence of a `package.json` file and a "scripts" folder is important before writing any scripts! I need to ensure I'm in the project root to script file creation with the correct paths.


**Expanding Command Detail**

I'm now expanding on the PowerShell command details for environment checks, and I've added some additional commands! I want to share the exact, copyable commands with thorough explanations to aid understanding. I've added `Get-ChildItem scripts -Name` when the `scripts` folder is present, so I can see what's inside. I'm verifying the compatibility of each command in both Windows PowerShell 5.1 and PowerShell 7+, including on Linux/macOS. I'm making sure that the script runs gracefully when run in non-Windows operating systems.


**Verifying Path Management**

I'm now integrating checks for the current working directory, and the presence of `package.json` and a `scripts` folder, to refine how I can ensure the user is in the Next.js project directory. I'm focusing on simplicity and avoiding external dependencies. I've re-reviewed the commands, adding a suggestion to run the PowerShell terminal in the project directory. I'll explain `Test-Path` briefly to clarify its role in checking for file and directory existence. I plan to provide clear instructions.


**Refining Output Details**

I'm now detailing how I can handle the output from environment checks and confirm the user's project location, even if their current directory isn't the project root. I'll provide an example, as well as a suggestion to run from the project root. I'll ensure I can redact sensitive details like usernames from the output, if necessary, while maintaining script integrity. This setup will prepare me to teach Step 1.


---

```JSON
{
    "model": "models/gemini-4-hydrogen",
    "temperature": 1,
    "topK": 64,
    "topP": 0.95,
    "endTokens": [],
    "tokenLimits": 131072,
    "responseMimeType": "text/plain",
    "safetyCatFilters": [
        {
            "category": "HARM_CATEGORY_HARASSMENT",
            "threshold": "OFF"
        },
        {
            "category": "HARM_CATEGORY_HATE_SPEECH",
            "threshold": "OFF"
        },
        {
            "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            "threshold": "OFF"
        },
        {
            "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
            "threshold": "OFF"
        }
    ],
    "enableCodeExecution": true,
    "enableFunctionCalling": false,
    "functionDeclarations": [],
    "enableSearchAsATool": true,
    "googleSearch": [],
    "enableBrowseAsATool": true,
    "responseModalities": []
}
```