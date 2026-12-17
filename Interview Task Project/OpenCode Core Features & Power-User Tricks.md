OpenCode ကို အခုမှ စသုံးမှာဆိုတော့ **မဖြစ်မနေ သိသင့်တဲ့ Core Features တွေ** နဲ့ **သိထားရင် အလုပ်အရမ်းတွင်မယ့် ဘေးထွက် (Hidden/Pro) Features တွေ** ကို ရှင်းရှင်းလင်းလင်း ခွဲပြောပြပေးမယ်။

*(ကြိုသိထားရမှာက OpenCode TUI မှာ Default **Leader Key** က **`Ctrl+X`** ပါ။ ဆိုလိုတာက Shortcut တစ်ခုသုံးမယ်ဆိုရင် `Ctrl+X` ကို အရင်နှိပ်ပြီး လွှတ်လိုက်၊ ပြီးမှ နောက် Key (ဥပမာ `U`, `L`, `N`) ကို နှိပ်ရတာပါ။ ဘာမှ မမှတ်မိရင် **`Ctrl+P`** နှိပ်လိုက်တာနဲ့ Command Palette ပွင့်လာပြီး လုပ်လို့ရသမျှ အကုန်ရှာသုံးလို့ ရပါတယ်။)*

---

### ၁။ မဖြစ်မနေ သိထားရမယ့် Core Features များ

1. **Plan Mode vs Build Mode (`Tab` ခလုတ်)**
   * **`Build` Mode (Default):** File တွေ ပြင်ခွင့်၊ Shell command တွေ Run ခွင့် ရှိတဲ့ Mode ပါ။
   * **`Plan` Mode:** Code တွေကို လုံးဝ မပြင်သေးဘဲ Codebase ကို လေ့လာပြီး ဘယ်လိုတည်ဆောက်မလဲဆိုတဲ့ Plan ပဲ ဆွဲပေးပါတယ်။
   * **`Tab`** နှိပ်ပြီး အပြန်အလှန် ပြောင်းသုံးလို့ရတယ်။ Feature အသစ်တစ်ခု စတိုင်း `Plan` Mode နဲ့ အရင်တိုင်ပင်၊ ကျေနပ်မှ `Tab` နှိပ်ပြီး `Build` Mode နဲ့ ရေးခိုင်းတာ အကောင်းဆုံးပါ။

2. **Smart File Tagging (`@` + Line Number)**
   * Prompt ရိုက်တဲ့အခါ **`@`** ရိုက်လိုက်ရင် Project ထဲက ဖိုင်တွေကို Fuzzy Search နဲ့ ရွေးတွဲလို့ရတယ်။
   * **Pro Tip:** ဖိုင်တစ်ခုလုံး မဟုတ်ဘဲ Line number အတိအကျပါ ညွှန်းလို့ရတယ်။ ဥပမာ- `Explain @src/auth.ts#20-45` ဆိုပြီး ရေးရင် အဲဒီ Line ၂၀ ကနေ ၄၅ အတွင်းကိုပဲ ကွက်စစ်ပေးပါတယ်။

3. **Snapshot & Instant Rollback (`/undo` & `/redo`)**
   * AI က Code တွေ ပြင်ပေးလိုက်တာ မကြိုက်ဘူး ဒါမှမဟုတ် Bug တွေ တက်ကုန်ပြီဆိုရင် Git command တွေ ရိုက်နေစရာမလိုဘဲ **`/undo`** (သို့ `Ctrl+X` ပြီးရင် `U`) နှိပ်လိုက်ပါ။
   * OpenCode က အဆင့်တိုင်းမှာ Snapshot ယူထားပေးတာမို့ Code ဖိုင်တွေကို အရင်အတိုင်း ပြန်ပြောင်းပေးရုံတင်မကဘဲ မင်းရိုက်ခဲ့တဲ့ Prompt ကိုပါ စာရိုက်ကွက်ထဲ ပြန်ထည့်ပေးပါတယ်—အဲဒါကို နည်းနည်းပြင်ပြီး ပြန်ခိုင်းရုံပဲ။ မှားဖျက်မိရင် **`/redo`** (`Ctrl+X` ပြီးရင် `R`) နဲ့ ပြန်ယူလို့ရတယ်။

4. **`/init` နဲ့ `AGENTS.md`**
   * Project အသစ်စပြီး Structure လေးတွေ ရှိလာပြီဆိုရင် **`/init`** လို့ ရိုက်လိုက်ပါ။ သူက Project တစ်ခုလုံးကို Scan ဖတ်ပြီး `AGENTS.md` ဖိုင်ကို အလိုအလျောက် ဆောက်ပေးပါတယ်။ ပြီးမှ အဲဒီထဲမှာ မင်းရဲ့ Tech Stack စည်းကမ်းချက်တွေကို ထပ်ဖြည့်ရေးထားလို့ရတယ်။

---

### ၂။ အရမ်းအသုံးဝင်တဲ့ ဘေးထွက် Features များ (Hidden Gems)

1. **`/btw <မေးခွန်း>` (စကားလမ်းကြောင်း မပျက်စေဘဲ ဖြတ်မေးခြင်း)**
   * ဒါက မင်းရဲ့ Interview အတွက် **အသုံးဝင်ဆုံး Feature** ဖြစ်လိမ့်မယ်! AI နဲ့ Feature တစ်ခု ဆောက်နေတုန်း နားမလည်တာ တွေ့ရင် Context မရှုပ်သွားစေဘဲ ဘေးကနေ **`/btw ခုနက function မှာ ဘာလို့ useCallback မသုံးဘဲ ဒီအတိုင်းရေးတာလဲ`** ဆိုပြီး တန်းမေးလို့ရတယ်။

2. **Shell Mode (`!` Prefix)**
   * စာရိုက်ကွက် အလွတ်မှာ **`!`** နဲ့ စရိုက်လိုက်ရင် Terminal command တွေ တိုက်ရိုက် Run လို့ရတယ် (ဥပမာ `!git status` ဒါမှမဟုတ် `!npm run lint`)။ ထွက်လာတဲ့ Output ကိုပါ Session ထဲ တစ်ခါတည်း သိမ်းပေးထားလို့ Error တက်ရင် AI က တန်းမြင်ပြီး ဖြေရှင်းပေးနိုင်တယ်။

3. **Steering & Queuing (AI အလုပ်လုပ်နေတုန်း ဝင်ထိန်းခြင်း)**
   * AI က Code တွေ တောက်လျှောက် ရေးနေတုန်း လမ်းကြောင်းလွဲနေတာ မြင်ရင် ရပ်စောင့်မနေဘဲ ညွှန်ကြားချက်အသစ်ရိုက်ပြီး **`Enter`** နှိပ်လိုက်ရင် ချက်ချင်း လမ်းကြောင်းပြန်တည့် (Steer) ပေးပါတယ်။
   * အဲဒီအလုပ်ပြီးမှ နောက်တစ်ခု ဆက်လုပ်စေချင်ရင် **`Ctrl+X` ပြီးရင် `Enter`** နှိပ်ပြီး တန်းစီ (Queue) ထားလို့ရတယ်။

4. **Drag & Drop Images (ပုံတွေ ဆွဲထည့်ခိုင်းခြင်း)**
   * UI Screenshot တွေ၊ Error တက်နေတဲ့ Browser ပုံတွေ၊ Figma/Sketch ပုံတွေကို Terminal (သို့ Desktop app) ထဲ တိုက်ရိုက် Drag & Drop ဆွဲထည့်ပြီး *"ဒီ Design အတိုင်း လုပ်ပေး"*၊ *"ဒီ Error ရှင်းပေး"* လို့ ခိုင်းလို့ရတယ်။

5. **Tabs & Multi-session (`/new`, `/sessions`, `Ctrl+O`, `Ctrl+Tab`)**
   * Browser လိုပဲ Session တွေကို **Tab** တွေနဲ့ ဖွင့်ထားပြီး `Ctrl+Tab` / `Ctrl+Shift+Tab` နဲ့ ကူးလို့ရတယ်။
   * `Ctrl+O` နှိပ်ရင် Project အဟောင်းတွေ၊ Session အဟောင်းတွေကို မြန်မြန်ဆန်ဆန် ပြန်ဖွင့်လို့ရတယ်။

6. **Context Compression (`/compact`)**
   * Chat တစ်ခုတည်းမှာ စကားတွေ အရမ်းရှည်လာရင် AI က မေ့လာတာမျိုး ဖြစ်တတ်သလို Token လည်း ပိုကုန်တယ်။ အဲဒီအခါ **`/compact`** (သို့ `Ctrl+X` ပြီးရင် `C`) ရိုက်လိုက်ရင် အရှေ့မှာ ပြောခဲ့သမျှကို အနှစ်ချုပ်ပြီး Context ကို ရှင်းပေးတယ်။

7. **Subagents (`explore`, `general`, Custom Reviewer)**
   * OpenCode မှာ Background မှာ ခိုင်းလို့ရတဲ့ Built-in Subagent တွေ (ဥပမာ Code ရှာဖို့ `explore`) ပါပြီးသားပါ။
   * ပိုမိုက်တာက `.opencode/agents/reviewer.md` ဆိုတဲ့ ဖိုင်လေးတစ်ခု ဆောက်ပြီး *"Code မပြင်ဘဲ Framework rules နဲ့ ကိုက်/မကိုက်ပဲ စစ်ပေး"* ဆိုတဲ့ **Code Reviewer Subagent** တစ်ခု ဖန်တီးထားလို့ ရတယ်။

8. **Custom Slash Commands (`.opencode/commands/`)**
   * ကိုယ်ခဏခဏ ခိုင်းရမယ့် Prompt တွေကို `.opencode/commands/check.md` ဆိုပြီး သိမ်းထားလိုက်ရင် OpenCode ထဲမှာ `/check` လို့ ရိုက်တာနဲ့ အလိုအလျောက် အလုပ်လုပ်ပေးတယ်။

9. **External Editor (`/editor`) & Web Pairing (`opencode pair`)**
   * Prompt အရှည်ကြီးတွေ ရေးချင်ရင် **`/editor`** (`Ctrl+X` ပြီးရင် `E`) နဲ့ ကိုယ့် Editor (VS Code/Vim/Nano) ထဲ ဖွင့်ရေးလို့ရတယ်။
   * Terminal ထက် Browser UI နဲ့ သုံးချင်ရင် Terminal မှာ **`opencode pair`** လို့ Run ပြီး ပေါ်လာတဲ့ Link ကို Browser မှာ ဖွင့်သုံးလို့ရသလို၊ **OpenCode Desktop App** မှာဆိုရင် Built-in Browser ပါလို့ AI ကိုယ်တိုင် Webpage ကို ဖွင့်စစ်ခိုင်းလို့တောင် ရပါတယ်။

10. **Diff Viewer Review Marks**
    * OpenCode Desktop/Viewer ထဲမှာ AI ပြင်ထားတဲ့ Diff တွေကို စစ်တဲ့အခါ `n` / `p` နဲ့ File တွေကြား ကူးပြီး၊ ဖတ်ပြီးသား File ကို **`m`** နှိပ်ကာ Reviewed အဖြစ် ခေါက်သိမ်းထားလို့ရတယ်။

---

### 💡 ဒီ Interview Task အတွက် သုံးဝင်မယ့် ချက်လက် (Pro Workflow)

* **Feature ၁ ခု = Session ၁ ခု (`/new`) :** Feature တစ်ခု ပြီးသွားတိုင်း Git Commit လုပ်ပါ။ ပြီးရင် **`/new`** ရိုက်ပြီး Session အသစ်နဲ့ နောက် Feature ကို ဆက်လုပ်ပါ။ Chat အဟောင်းကြီးထဲမှာပဲ တစ် App လုံး ဆက်မရေးပါနဲ့—AI ကြောင်သွားတာ ကာကွယ်ပြီးသား ဖြစ်သလို Token လည်း အများကြီး သက်သာတယ်။
* **Rule Violation မဖြစ်အောင် `/review` Command လုပ်ထားပါ:** ကိုယ်သုံးတဲ့ Framework ရဲ့ Features တွေနဲ့ တကယ်ကိုက်/မကိုက် စစ်ခိုင်းဖို့ Custom command လေးတစ်ခု လုပ်ထားပြီး Feature တစ်ခုပြီးတိုင်း Run စစ်ပါ။
* **မသိတာမှန်သမျှ `/btw` နဲ့ ချက်ချင်းမေးပါ:** ၂၄ ရက်နေ့ကျ Code ရှင်းပြနိုင်ဖို့ Feature တစ်ခု ပြီးတိုင်း AI ကို `/btw` နဲ့ ကိုယ့်နားမလည်သေးတဲ့ အပိုင်းတွေ တန်းမေးပြီး မှတ်စုထုတ်ထားပါ။

အခု OpenCode ထဲမှာ `/connect` နဲ့ ဘယ် AI Model ချိတ်ထားပြီးပြီလဲ? ပြီးတော့ ဘယ် Tech Stack နဲ့ ဘာ App လေး ဆောက်မလဲ ဆုံးဖြတ်ရအောင်လား?

---

**အရင်တစ်ခေါက် မပြောရသေးတဲ့ OpenCode ရဲ့ နောက်ထပ် အသုံးဝင်တဲ့ Features တွေနဲ့ Power-user Tricks တွေကို ထပ်စုပေးလိုက်မယ်—**

---

### ၁။ IDE ချိတ်ဆက်မှု & Sharing Features

* **VS Code Extension Integration:**
  VS Code သုံးတဲ့သူဆိုရင် OpenCode VS Code Extension သွင်းထားလို့ရတယ်။
  * `Ctrl+Esc` (Mac မှာ `Cmd+Esc`) နှိပ်ရင် VS Code ထဲမှာတင် Split Terminal နဲ့ OpenCode တန်းပွင့်လာတယ်။
  * Code Editor ထဲမှာ Select မှတ်ထားတဲ့ Code အပိုင်းကို OpenCode က အလိုအလျောက် မြင်ရပြီး `Alt+Ctrl+K` (Mac မှာ `Cmd+Option+K`) နှိပ်လိုက်ရင် `@File#37-42` လိုမျိုး Prompt ထဲ တန်းထည့်ပေးတယ်။
* **`/share` & `/export` (Session မျှဝေခြင်း/သိမ်းခြင်း):**
  * **`/share`** (`Ctrl+X` ပြီးရင် `S`): လက်ရှိ AI နဲ့ ပြောထားတဲ့ Session ကို Shareable Web Link တစ်ခု ထုတ်ပေးတယ်။ *(Interviewer ကို ကိုယ် AI နဲ့ ဘယ်လိုတွဲလုပ်ခဲ့လဲ ပြချင်ရင် သုံးလို့ရတယ်—ဒါပေမယ့် API key လို Sensitive data တွေ မပါအောင်တော့ သတိထားပါ။)*
  * **`/export`** (`Ctrl+X` ပြီးရင် `X`): Chat တစ်ခုလုံးကို Markdown ဖိုင်အဖြစ် ထုတ်ပေးတယ်။ Terminal ကနေ `opencode session export <id> --sanitize` ဆိုရင်တော့ Sensitive အချက်အလက်တွေ ဖျောက်ပြီး JSON ထုတ်လို့ရတယ်။

---

### ၂။ AI ဉာဏ်ရည်နဲ့ Context ကို ပိုထိရောက်အောင် ထိန်းခြင်း

* **Model Variants & `/thinking` (နက်နက်နဲနဲ တွေးခိုင်းခြင်း):**
  * Model တစ်ခုတည်းမှာပဲ **Reasoning Effort Variant** ခွဲသုံးလို့ရတယ် (ဥပမာ `provider/model#high`)။ ခက်ခဲတဲ့ Bug ရှင်းတာ၊ Architecture ဆွဲတာမျိုးမှာ `#high` ထားသုံးတာ ပိုတိကျတယ်။
  * **`/thinking`**: Model က အဖြေမထုတ်ခင် ဘယ်လိုစဉ်းစားနေသလဲ ဆိုတဲ့ *Thinking/Reasoning block* တွေကို ဖွင့်ကြည့်/ပိတ်ထား လို့ရတယ်။
* **Built-in Web Fetch & Web Search (`webfetch`, `websearch`):**
  MCP ထပ်မချိတ်ဘဲနဲ့တောင် AI ကို *"ဒီ Library ရဲ့ Official Docs URL (`https://...`) ကို ဝင်ဖတ်ပြီး latest syntax အတိုင်း ရေးပေး"* လို့ ခိုင်းလို့ရတယ်။ (Framework ရဲ့ Feature အသစ်တွေ မှန်ကန်အောင် ရေးခိုင်းတဲ့နေရာမှာ အရမ်းအသုံးဝင်တယ်။)
* **External References (`opencode.jsonc`):**
  လက်ရှိ Project folder အပြင်ဘက်က Folder တွေ (ဥပမာ UI Design Docs, တခြား Repo) ဒါမှမဟုတ် GitHub Repository တစ်ခုလုံးကို `opencode.jsonc` ထဲက `"references"` မှာ ချိတ်ထားပြီး Context အဖြစ် ဖတ်ခိုင်းလို့ရတယ်။
* **Built-in Image Generation (`generate_image`):**
  Image model ပါ ချိတ်ထားမယ်ဆိုရင် *"assets/icon.png ထဲမှာ App icon လေးတစ်ခု ဆွဲထည့်ပေး"* လို့ တိုက်ရိုက်ခိုင်းလို့ရတယ်။

---

### ၃။ ဘေးကင်းရေး၊ Code သန့်ရှင်းရေး & Parallel Work (`opencode.jsonc` & Git)

* **Auto-Formatter (`"formatter": true`):**
  `opencode.jsonc` ထဲမှာ `"formatter": true` ဖွင့်ထားရင် AI က Code ဖိုင်တစ်ခု ပြင်ပြီးတိုင်း Prettier, ESLint, Black စတဲ့ Built-in formatters တွေနဲ့ အလိုအလျောက် Code format ညှိပေးတယ်။
* **Permissions Guardrails (AI ကို စည်းကမ်းတားခြင်း):**
  `opencode.jsonc` ထဲမှာ `allow`, `ask`, `deny` စည်းကမ်းတွေ သတ်မှတ်ထားလို့ရတယ်။ ဥပမာ- AI က `.env` ဖိုင်တွေ မဖတ်မိအောင် `deny` လုပ်ထားတာ၊ `git push` လို Shell command တွေ Run မယ်ဆိုရင် ကိုယ့်ကို အရင်မေး (`ask`) ဒါမှမဟုတ် ပိတ် (`deny`) ထားတာမျိုး လုပ်လို့ရတယ်။
* **Git Worktrees (Branch အသစ်ခွဲပြီး စမ်းသပ်ခြင်း):**
  `Ctrl+O` နှိပ် -> Project ပေါ်မှာ `Right Arrow` နှိပ် -> `Ctrl+N` နှိပ် (သို့ `Ctrl+Alt+O`) လိုက်ရင် **Git Worktree** အသစ်တစ်ခု ဆောက်ပေးတယ်။ လက်ရှိ Codebase ကို မထိခိုက်စေဘဲ Feature အသစ် ဒါမှမဟုတ် UI Design ၂ မျိုးကို သီးခြား Branch တွေပေါ်မှာ Parallel စမ်းကြည့်လို့ရတယ်။
* **Prompt Stash:**
  Prompt အရှည်ကြီး ရိုက်ထားပြီးမှ မပို့ခင် တခြားတစ်ခု အရင်စစ်ချင်ရင် ရိုက်ထားတဲ့စာကို `stash` နဲ့ ခဏသိမ်းထားပြီး နောက်မှ `pop` နဲ့ ပြန်ထုတ်သုံးလို့ရတယ်။ *(Keybind သတ်မှတ်ချင်ရင် `Ctrl+P` ကနေ Stash ရှာသုံးလို့ရတယ်။)*

---

### ၄။ CLI Power-User Commands & Automation

* **`opencode run` (Interactive TUI မဖွင့်ဘဲ တန်းခိုင်းခြင်း):**
  Terminal ထဲကနေ တစ်ချက်တည်း Run ချင်ရင် သုံးတယ်။
  * `opencode run -f src/api.ts "ဒီဖိုင်မှာ error handling စစ်ပေး"`
  * `opencode run --continue --fork "တခြားနည်းလမ်းနဲ့ စမ်းကြည့်မယ်"` (`--fork` က ပြီးခဲ့တဲ့ Session ကို မူရင်းအတိုင်းချန်ထားပြီး လမ်းကြောင်းအသစ်ခွဲ Run တာ)။
* **`opencode mini`:**
  Terminal Window သေးသေးလေးထဲမှာ ရှင်းရှင်းလင်းလင်း သုံးချင်ရင် Minimal UI နဲ့ ဖွင့်လို့ရတယ်။
* **Usage & Stats စစ်ခြင်း:**
  * Terminal မှာ **`opencode stats`** Run ပြီး Token usage နဲ့ stats တွေ စစ်လို့ရသလို၊ Model dialog ထဲမှာ **`Ctrl+U`** နှိပ်ပြီး Usage limit ကြည့်လို့ရတယ်။
  * Chat ထဲမှာ Tool log တွေ ရှုပ်နေရင် **`/details`** နဲ့ အတိုချုံး ဖျောက်ထားလို့ရပြီး **`/themes`** (`Ctrl+X` ပြီးရင် `T`) နဲ့ Color theme ပြောင်းလို့ရတယ်။
* **Skills & Plugins (`.opencode/skills/`, `.opencode/plugins/`):**
  * **Skills:** `.opencode/skills/<name>/SKILL.md` ထဲမှာ Task workflow တွေ ရေးထားရင် AI က လိုအပ်တဲ့အချိန်မှ ယူဖတ်တယ် (Claude Code ရဲ့ `.claude/skills` နဲ့လည်း တွဲသုံးလို့ရတယ်)။
  * **Plugins:** AI အလုပ်လုပ်နေတုန်း ကိုယ်က တခြားတစ်ခု လုပ်နေပြီး AI ပြီးသွားတဲ့အခါ Desktop Notification မြည်အောင် Plugin လေး ထည့်ထားတာမျိုး လုပ်လို့ရတယ်။

---

### 💡 အရေးကြီးဆုံး အကြံပြုချက် (ဒီနေ့အတွက်)
OpenCode features တွေက ဒီလောက်သိရင် Interview Task တစ်ခုလုံးကို Pro တစ်ယောက်လို မောင်းနှင်ဖို့ **လုံလောက်ကျော်လွန်နေပါပြီ**။ ဒီနေ့ ညကစပြီး Tool လေ့လာတာကို ခဏရပ်ပြီး **ဘယ် Real-world problem ကို ဘယ် Tech Stack နဲ့ ဆောက်မလဲ** ဆိုတာကို စတင်ဆုံးဖြတ်ဖို့ အချိန်တန်ပါပြီ!

မင်း Interview ဖြေခဲ့တဲ့ Role နဲ့ သုံးမယ့် Tech Stack ကို ပြောပြပေးပါလား? ငါတို့ Problem idea နဲ့ Project structure စဆွဲကြရအောင်။

---
