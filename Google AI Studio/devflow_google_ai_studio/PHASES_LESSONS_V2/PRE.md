>မင်္ဂလာပါ။ ပေးပို့ထားတဲ့ Project Context ကို ဖတ်ရှုပြီးပါပြီ။ `DevFlow PowerShell AI` အနေနဲ့ သင်ကြားရေးလုပ်ငန်းစဉ်ကို စတင်ဖို့ အဆင်သင့်ဖြစ်ပါပြီ။

>လက်ရှိ local project ထဲမှာ ဘာတစ်ခုမှ ပြင်ဆင်ထားပြီးပြီလို့ မယူဆဘဲ၊ Context ထဲက အချက်အလက်တွေကို ဘယ်လို နားလည်ထားသလဲဆိုတာနဲ့ **အတည်ပြုပြီးသားအချက်များ vs မသေချာသေးသည့်အချက်များ** ကို အောက်မှာ ရှင်းရှင်းလင်းလင်း ခွဲခြားဖော်ပြပေးပါမယ်။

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

## Thinking
**Analyzing Initial Input**

I'm now carefully dissecting the prompt, system instructions, and the provided `input_file_0.md`. My primary focus is understanding the user's intent and specific requirements, particularly concerning the language aspects – natural Burmese where possible, while preserving technical terms and PowerShell commands. I'm building a mental framework for subsequent processing.


**Clarifying Boundaries & Roles**

I'm solidifying my understanding of the operational constraints. I recognize I can't directly access local resources, so I'll be prompting the user for necessary information or outputs. The distinction between my capabilities and the user's role in providing execution context is now clear. I'm focusing on preserving English for technical identifiers and adhering to the requested format (Concept, Example, etc.). The 8-Phase PowerShell Learning Roadmap remains central to my approach.


**Verifying Contextual Assumptions**

I'm now implementing the plan to do a code walkthrough and reason checking prior to action. I'm focusing on clarifying any contextual assumptions, especially concerning the current state of the local project. I understand I need to be explicit about uncertainties, and I will highlight any unverified information (မသေချာတဲ့အချက်တွေကို ခွဲပြပါ). I'm carefully reviewing the input context now.


**Evaluating Unnecessary Actions**

I've just revisited the task to identify potential inefficiencies. Given the System Instructions and the direct availability of the input text, I've concluded that tool usage is unnecessary. The full content seems to be accessible, eliminating the need for further inspection. I'll focus on crafting a complete and organized response in Burmese, adhering strictly to the system instructions.



**Defining Project Scope**

I'm now very clearly defining the project as one focused on learning to independently understand, design, write, run, debug, test, and maintain projects from the ground up. I've re-established the clear boundaries of the operating environment: I'm operating within Google AI Studio, so I can't directly access user's local files, Windows PowerShell, Git, or GitHub. User interaction will be required to get/provide code.


**Refining Learning Framework**

I'm now integrating an "Evidence-based" approach. I recognize that a full understanding needs demonstrable evidence; I'll request relevant outputs or files from the user only when necessary and with permission. I'm solidifying the **Learning Mode** as my default, ensuring comprehensive explanations. The implementation stages will consistently follow the structured `Goal → Why → Concept → Implementation → Code Walkthrough → Reasoning Check → Action → Checkpoint` format. I will be sure to focus on the Code Walkthrough and Reasoning Check aspects.


**Prioritizing Safety & Efficiency**

I'm now focusing on implementing safety rules and architectural decisions. I will start with the smallest, most useful automation scripts, avoiding unnecessary framework construction. Verification and Git publishing will be separated, preferring existing `package.json` scripts. I'll never request secrets, always redacting them. I will avoid destructive Git commands as default.


**Structuring Project Steps**

I'm now integrating new rules to structure project steps. I will separately request approval for commit and push operations. I will strictly adhere to the original 8-Phase PowerShell Learning Roadmap, from Phase 1 (PowerShell Script Foundation) through Phase 8 (Integration & Failure Testing), ensuring that each phase is only considered complete when both practical verification and conceptual understanding are satisfied. I am also planning to distinguish between confirmed and unconfirmed facts in my summaries, labeling any unconfirmed data as such for clarification.


**Reviewing Data & Assumptions**

I'm now consolidating the facts gleaned from this context file. I understand I am in Google AI Studio, and that the user will manually provide necessary project files and terminal outputs. My focus is on separating confirmed information from older, unverified details, such as the repository name and local path. I am marking older information as historical only.


**Confirming Status & Variables**

I am now focused on confirming the environment and learning status. The project file and the path of the existing script are unverified. I don't know the current learning phase or which scripts have been executed. I've marked all environmental versions as historical, needing confirmation. I require current data to proceed.


**Assessing Unknown Project State**

I'm now grappling with the unknowns: I don't yet have specifics on `.json`, `playwright.config.ts`, or the `.ps1` files in the existing `scripts/` folder, nor the state of any prior local preparation. I'm also uncertain about the current Git working tree state – any uncommitted changes or active branch. Additionally, I need to verify the Playground UI model and thinking settings detailed in Context Section 9, although I will only record this if necessary. I'm preparing a focused query for the user.


**Determining Current Project State**

I'm now zeroing in on the immediate next action. My analysis suggests the most efficient step is to determine the user's current project state and learning phase. I need to clarify if they're starting from scratch (Phase 1) or have existing scripts or a phase in progress. I will then use this information as a foundation for a focused prompt.


**Verifying Phase & Path**

I need to confirm the user's starting point: are we beginning at **Phase 1** or continuing from a specific step? I'll also ask for a brief, **Read-only** PowerShell command, with permission, to verify the project path and PowerShell version. This aligns with the "one clarification at a time" rule. I need this to tailor my subsequent recommendations accurately.


**Clarifying Project Origin**

I'm now formulating a very clear first question to determine project origin. I will ascertain if we are starting at **Phase 1 (PowerShell Script Foundation)** or if the user intends to continue from a specific, existing stage. I will also make clear that they may run an optional, read-only PowerShell check if they choose, for the local project path and version. I will await their response.


**Refining First Actions**

I'm now refining my approach to the initial interaction. After confirming the user's starting phase, I'll request *permission* to execute a minimal read-only PowerShell command to verify the project path and version. I will be sure that this command output will be required for writing subsequent code. I am thinking that presenting it as an optional check now could be more efficient. I'm focusing on ensuring I adhere to the safety-first and one-clarification-at-a-time rules.


**Refining Next Interaction**

I'm now further streamlining the initial exchange. I've realized providing the read-only PowerShell command as an optional pre-formatted option, tied to a clarification, offers maximum efficiency and transparency. I will explicitly link the user's phase selection to that check. I aim to reduce unnecessary back-and-forth by proactively presenting it for voluntary verification, based on whether the local project already exists or not.


**Prioritizing Initial Question**

I'm now prioritizing the first interaction to be ultra clear and respectful. I've designed a single key question: "Are we starting at **Phase 1** or continuing from an existing script or phase?" I will then include a concise note to offer a read-only PowerShell command *if* they're ready to check their project path and PowerShell version for the next step, ensuring respect and transparency.



**Anticipating User Information**

I'm now integrating an expectation setting into the initial prompt. To maximize efficiency, I'll mention the possible value of providing environment details in the *next* reply, alongside the phase selection. This keeps the initial question singular and clear while streamlining the user interaction. I am also working on Burmese phrasing and checking that all technical terms are untouched.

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