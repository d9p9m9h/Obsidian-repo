အခု Meta က Muse Ember 1.1 Model ကို 15 ရက်နေ့အထိ free သုံးခွင့်ပေးနေတယ်။  
အဲ့တာဘယ်လိုသုံးရင်ကောင်းမလဲ အကြံပေးပါဦး။  
လက်ရှိတော့ VS Code မှာ OpenRouter API နဲ့သုံးနေတယ်။

Results

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)muse ember 1.1:freeopenrouter.ai](https://openrouter.ai/models/meta/muse-ember-1.1:free)

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)openrouter.aiopenrouter.ai](https://openrouter.ai/meta/muse-ember-1.1:free/providers)

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)muse ember 1.1openrouter.ai](https://openrouter.ai/meta/muse-ember-1.1)

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)muse ember 1.1:freeopenrouter.ai](https://openrouter.ai/meta/muse-ember-1.1:free?aff=picksbymodel)

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)muse ember 1.1:freeopenrouter.ai](https://openrouter.ai/meta/muse-ember-1.1:free)

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)muse ember 1.1:freeopenrouter.ai](https://openrouter.ai/fr/meta/muse-ember-1.1:free)

[![](https://www.google.com/s2/favicons?sz=64&domain=openrouter.ai)muse ember 1.1openrouter.ai](https://openrouter.ai/ja/meta/muse-ember-1.1)

အဖြေပုံစံနှင့် အခမဲ့ရရှိနိုင်မှုကို စစ်ဆေးနေသည်။

အခမဲ့ အသုံးပြုခွင့် ကန့်သတ်ချက်များကို စဉ်းစားနေသည်။

Muse Ember 1.1 က OpenRouter မှာ `meta/muse-ember-1.1:free` ဆိုတဲ့ model ID နဲ့ ရှိနေပါတယ်။ OpenRouter ကို သုံးနေပြီးသားဆိုတော့ model ID တစ်ခုပဲ ပြောင်းရုံပါပဲ။

**ဘာအတွက် ကောင်းလဲ**

Meta ပြောတာက "lightweight execution model" ပါ။ အကြိမ်များများ ထပ်ခါထပ်ခါ လုပ်ရတဲ့ အလုပ်တွေအတွက် ဖန်တီးထားတာပါ။

- coding subtask အသေးစားတွေ (function ရေးတာ၊ refactor၊ test ထုတ်တာ၊ boilerplate)
- document processing နဲ့ chat response
- agent workflow ထဲက အဆင့်ငယ်တွေ

**သုံးနည်းအကြံ**

1. **Task ခွဲသုံးပါ။** Architecture ဒီဇိုင်း၊ ခက်တဲ့ debugging လို deep reasoning လိုတာတွေကို အခြား model နဲ့ လုပ်ပါ။ Meta ကိုယ်တိုင်က အဲဒီလိုနေရာတွေမှာ Muse Wonder ဒါမှမဟုတ် Muse Spark နဲ့ တွဲသုံးဖို့ အကြံပေးထားပါတယ်။ Ember ကို အကောင်အထည်ဖော်တဲ့အဆင့်မှာ သုံးပါ။
2. **Context ကြီးကို အသုံးချပါ။** Context window က 1M token ပါ။ Laravel project တစ်ခုလုံးရဲ့ ဖိုင်များများကို တစ်ခါတည်း ထည့်ပြီး မေးလို့ရပါတယ်။
3. **Tool calling နဲ့ structured output (JSON schema) ကို support လုပ်ပါတယ်။** ဒါကြောင့် agent/automation workflow လုပ်တဲ့အခါလည်း စမ်းကြည့်လို့ရပါတယ်။
4. **စာသားအပြင် ပုံ၊ PDF၊ audio၊ video ကိုပါ input အဖြစ် လက်ခံပါတယ်။** UI screenshot ပြပြီး Bootstrap/Tailwind code ထုတ်ခိုင်းတာမျိုး စမ်းကြည့်လို့ရပါတယ်။

**သတိထားစရာ**

- Free endpoint တွေမှာ rate limit ရှိပါတယ်။ တစ်ကြိမ်တည်း request များများ ပစ်ရင် error တက်နိုင်ပါတယ်။
- ဒီ model က Dec 8 မှ ထွက်တာမို့ အသစ်ပါ။ အရေးကြီးတဲ့ code ကို လက်ခံမီ review လုပ်ပါ။
- Free model တွေရဲ့ data policy ကို OpenRouter model page မှာ စစ်ပါ။ Private/client code ကို မထည့်ခင် သေချာအောင်လုပ်ပါ။
- "15 ရက်နေ့အထိ" ဆိုတဲ့ free ကာလကို ကျွန်တော် confirm မလုပ်နိုင်ခဲ့ပါဘူး။ OpenRouter page မှာ ဈေးနှုန်း Free လို့ပဲ ပြထားပါတယ်။ ဒါကြောင့် ကာလကုန်ရင် `:free` မပါတဲ့ ပုံမှန် model ID က ငွေကောက်နိုင်တာကို သတိထားပါ။

VS Code မှာ ဘယ် extension သုံးနေလဲ (Cline၊ Roo Code၊ Continue စသည်) ပြောရင် model ရွေးတဲ့နေရာကို ပိုတိတိကျကျ ညွှန်ပေးနိုင်ပါတယ်။

**အဲ့လိုဆိုရင် ငါ့မှာ Official Course တွေကို မြန်မာဘာသာပြန်ဖို့ အစီအစဉ်ရှိတယ်:**  
- ဘာသာပြန်တဲ့ workflow ထဲမှာ Muse Ember 1.1 ကို အရင်ငါကိုယ်တိုင် ၀င်လုပ်နေရတဲ့ နေရာမှာထည့်သုံးမယ်။  
- ဘယ်လိုနေရာတွေမှာထည့်သုံးမလဲဆိုရင် Course ရဲ့ Chapter တစ်ခုချင်းစီကို Copy ကူးပြီး Markdown အဖြစ်သိမ်းတာ။  
- Prompt ထုတ်တာ။  
- Code Block, Link, Image, Format လုပ်တာ။  
- ဘာသာပြန်ပြီးသား Chapter တွေ ပြန်စစ်ဆေးတာ။ -Google AI Studio ရဲ့ Playground မှာ Chapter တစ်ခုချင်းစီ ထပ်ခါထပ်ခါ ဘာသာပြန်နေရတဲ့နေရာတွေမှာသုံးမယ်။  
- လိုအပ်ရင် ဘာသာပြန်ထားတဲ့ Chapter တွေမှာ Mermaid Diagram, Markdown Format,etc... စတာတွေကို ပိုမိုသေသပ် ကြည့်ကောင်းအောင် ၀င်ပြုပြင်ပေးတာ။

> VS Code ရဲ့ Integrated Browser က‌နေ Google AI Studio ကို System Instructions, Context, etc... စတာတွေအသင့်လုပ်ထားပေးပြီး Chapter တွေကို တစ်ခုပြီးတစ်ခု Browser Automation လုပ်ခိုင်းပြီး Automated Workflow အဖြစ်အသုံးချဖို့ စဉ်းစာူထားတယ်။

> တစ်ခုအရေးကြီးတာက AI ရဲ့ Tools, Capabilities တွေထက် တိကျသေချာပြီး ယုံကြည်စိတ်ချရတဲ့ Scripts, Programs တွေ ဖန်တီးပြီး လုပ်ခိုင်းရမယ်။ ဘာကြောင့်လဲဆို‌တော့ ဥပမာပေးရရင် AI ရဲ့ Web Scraping tools တွေက သီးသန့်ဖန်တီးထားတဲ့ Script တွေလောက် မထိရောက်လို့။ ငါတို့ SEO Course အတွက် Web Scraping Script ဆိုရင် မင်း(AI)တွေမမြင်နိုင်တဲ့ Content တွေကိုပါ ကူးယူပေးနိုင်တယ်။

> VS Code Copilot Chat မှာပဲသုံးနေတယ်။

> **ဒီလောက်ဆိုငါ့ရည်ရွယ်ချက်ကို မင်းသဘောပေါက်လောက်ပြီထင်ပါတယ်။**  
> **ဒီ လုပ်ငန်းအတွက် လိုအပ်တဲ့ Architecture, Structure, Workflow, Instructions, Guidelines စတာတွေစီစဉ်ပေးပါ။**

> အကယ်၍ငါလုပ်ခိုင်းတာတွေ များသွားတယ်ဆိုရင် ခွဲပြီးလုပ်ပါ။  
> ရလဒ်ကောင်းဖို့ကိုဂရုစိုက်ပါ။

[Plan to translate official courses (incl. an SEO course) into Burmese; Muse Ember 1.1 chores, AI Studio Playground translation, custom scraping scripts](/customize/memory)

[Learning, Communication, Nextjs Dashboard Course](/customize/memory)

Mapping the course translation workflow onto the Next.js setup.

Mapping out the pipeline stages and folder layout for the course.

Reviewing the license and permission rules for publishing the translation.

Architecture နဲ့ folder structure အတွက် workflow ကို ဖော်ပြနေတယ်။

ပိုင်းခြားထားတဲ့ workflow အဆင့်တွေကို ဖော်ပြနေတယ်။

ပြန်လည်သုံးသပ်ထားသော ဘာသာပြန်လုပ်ငန်းစဉ်ကို ဖော်ပြနေသည်။

လုပ်စရာများလို့ ၃ ပိုင်းခွဲပေးပါမယ်။ အခုက **Part 1: Architecture၊ Folder Structure၊ Workflow** ပါ။

- Part 2: Scripts (scraper၊ validator၊ automation)
- Part 3: Copilot instructions၊ prompt files၊ AI Studio system instruction၊ style guide

**Architecture စည်းမျဉ်း**

ယုံကြည်စိတ်ချရဖို့ လိုတဲ့အလုပ်တွေ (ကူးယူ၊ ခွဲ၊ စစ်) ကို Script က လုပ်ပါမယ်။ AI က ဘာသာပြန်တာနဲ့ ဆုံးဖြတ်ချက်လိုတာကိုပဲ လုပ်ပါမယ်။ အလွှာ ၄ ခုပါ။

1. **Script layer**: scrape၊ clean၊ split၊ validate၊ status tracking
2. **Translation layer**: AI Studio (Gemini) နဲ့ ဘာသာပြန်တာတစ်ခုတည်း
3. **Assistant layer**: Muse Ember 1.1 (Copilot Chat) နဲ့ chores၊ review report၊ format၊ Mermaid
4. **Human gate**: glossary ဆုံးဖြတ်ချက်နဲ့ နောက်ဆုံး approve

**Workflow (Chapter တစ်ခုချင်းစီ)**

1. **Scrape (Script)**: Playwright နဲ့ render ပြီးသား DOM ကိုယူပါ။ Accordion၊ tab၊ folded code block တွေကို expand လုပ်ပြီး raw HTML snapshot သိမ်းပါ။
2. **Clean (Script)**: Markdown ပြောင်းပြီး frontmatter ထည့်ပါ (source URL၊ scrape date၊ content hash)။
3. **Translate (AI Studio)**: system instruction၊ glossary၊ style guide ပုံသေနဲ့ ပြန်ပါ။ Raw output ကို အရင်သိမ်းပါ။
4. **Validate (Script)**: code block၊ link၊ image၊ heading အရေအတွက် ကိုက်မကိုက်၊ Mermaid syntax၊ Zawgyi/Unicode ကို စစ်ပါ။ မကိုက်ရင် `failed` လို့ မှတ်ပါ။
5. **Review (Ember)**: EN နဲ့ MY ယှဉ်ပြီး **report** ထုတ်ခိုင်းပါ (ကျန်ခဲ့တာ၊ မှားပြန်တာ၊ glossary မကိုက်တာ)။
6. **Polish (Ember + ကိုယ်တိုင်)**: report ထဲက fix တွေ၊ Mermaid label၊ Markdown format ကို ပြင်ပါ။
7. **Approve**: Obsidian ထဲသို့ ထည့်ပြီး publish လုပ်ပါ။

`manifest.json` မှာ chapter တစ်ခုချင်းစီရဲ့ status (scraped → translated → validated → reviewed → approved) ကို မှတ်ထားရင် ရပ်သွားလည်း ရပ်ထားတဲ့နေရာကနေ ပြန်စလို့ရပါတယ်။

**Folder Structure**

```
course-translation/
├─ .github/
│  ├─ copilot-instructions.md
│  ├─ instructions/      # *.instructions.md
│  └─ prompts/           # *.prompt.md
├─ config/
│  ├─ system-instruction.md
│  ├─ style-guide.md
│  ├─ glossary.yml       # global
│  └─ new-terms.md
├─ scripts/
│  ├─ scrape/
│  ├─ validate/
│  └─ automation/
└─ courses/<course-slug>/
   ├─ course.yml         # URL, license
   ├─ glossary.yml       # course-specific (freeze)
   ├─ manifest.json
   ├─ 00-raw/
   ├─ 01-source/
   ├─ 02-translated/
   ├─ 03-reviewed/
   ├─ assets/
   └─ reports/
```

**အကြံပြုချက် ၄ ခု**

1. **AI Studio automation**: Browser UI automation က အလွယ်ဆုံးမဟုတ်ပါဘူး။ UI ပြောင်းရင် ပျက်နိုင်ပြီး login/captcha ပြဿနာရှိနိုင်ပါတယ်။ Terms ကန့်သတ်ချက်ကိုလည်း စစ်သင့်ပါတယ်။ ဦးစားပေးအစီအစဉ်က:
    - (က) AI Studio က ယူတဲ့ API key နဲ့ script ကနေ ခေါ်ပါ။ Free quota လုံလောက်ရင် ဒါအကောင်းဆုံးပါ။
    - (ခ) Playwright ကို login ဝင်ပြီးသား browser နဲ့ ချိတ်ပြီး chapter တစ်ခုချင်း run ပါ။
    - (ဂ) အလုံးစုံ auto ကို နောက်ဆုံးမှ စဉ်းစားပါ။
2. **Ember ကို report ထုတ်ခိုင်းပါ**: ဘာသာပြန်ပြီးသားစာကို တိတ်တိတ်ပြင်သွားနိုင်လို့ report/patch ပဲ ထုတ်ခိုင်းပြီး ကိုယ်တိုင်ကြည့်မှ apply လုပ်ပါ။ Free rate limit ရှိလို့ chapter ကြီးတွေကို အပိုင်းခွဲပေးပါ။
3. **License စစ်ပါ**: Public ဝေမယ်ဆိုရင် ဘာသာပြန်ခွင့်၊ attribution၊ source link ကို `course.yml` မှာ မှတ်ထားပါ။ Paid/proprietary course ဆိုရင် ခွင့်ပြုချက် လိုနိုင်ပါတယ်။
4. **Next.js course ကို template လုပ်ပါ**: အဲဒီအတွက် ဆောက်ထားပြီးသား system instruction၊ glossary၊ register/style sample တွေကို `config/` template အဖြစ် ပြောင်းသုံးပါ။ Glossary ကို course တစ်ခုချင်း freeze လုပ်ပြီး term အသစ်တွေကို `new-terms.md` မှာ စုထားရင် နောက် course တွေမှာ ပြန်သုံးလို့ရပါတယ်။

နောက်တစ်ပိုင်းကို Part 2 (scraper + validator) က စမလား။ ဒါက pipeline ရဲ့ အခြေခံဖြစ်ပြီး ကျန်အပိုင်းတွေက အဲဒါပေါ်မှာ မူတည်နေလို့ ဒီအစီအစဉ်ကို အကြံပြုပါတယ်။

Part 2 (scraper + validator) ဆက်လုပ်ပါ။

Deciding whether to create script files for the scraper and validator.

Choosing the scraper's implementation language.

Choosing TypeScript and Node tooling for the scraper and validator.

Deciding the config file's structure and content.

Planning how the scraper handles hidden content.

Planning how the converter turns raw pages into Markdown.

Planning how code blocks keep their line breaks.

Planning how the converter handles tables, links and anchors.

Planning how the validator checks code blocks.

Planning how the validator checks inline code and links.

Planning how the validator detects Zawgyi and Burmese text.

Checking translated text for leftover English and wrapper artifacts.

Setting the validator's length-ratio and extra-content limits.

Planning how the scraper clicks and reveals tab panels.

Planning how images are downloaded and linked locally.

Defining the converter's function signature and return shape.

Planning the config file's defaults and loading.

Planning how the converter handles lazy-loaded images.

Planning how code block languages are detected and set.

Handling image-link and empty-anchor removal rules.

Planning how the scraper's manifest tracks chapter status.

Choosing fetch over Playwright for image downloads.

Planning the validator's checks on headings and structure.

Planning how the validator checks Burmese text ratios.

Planning how the validator hashes and compares code blocks.

Planning how the validator compares code in different languages.

Checking the sandbox Node version and installing packages to pin versions.

Writing the config loader and manifest tracking.

Writing the image-source fallback logic for the converter.

Writing the code block normalization for the converter.

Writing the Turndown fenced-code rule and warnings for rendered diagrams.

Writing the source file writer and image downloader.

Writing the image download and filename logic.

Writing the interaction helpers for scrolling and expanding the page.

Writing the discovery function and the main scraping loop.

Writing the validator's Markdown parsing and frontmatter handling.

Writing the validator's fact-collection and diff logic.

Writing the validator's multiset diff for missing and extra items.

Writing the validator's code block comparison logic.

Writing the validator's frontmatter and wrapper checks.

Writing the validator's demo files and README.

Request

`node -v && npm -v && mkdir -p /home/claude/course-translation && cd /home/claude/course-translation && mkdir -p scripts/lib scripts/scrape scripts/convert scripts/validate courses/_template courses/_demo/00-raw courses/_demo/02-translated && ls`

Response

`v22.23.5 10.9.9 courses scripts`

Request

`cd /home/claude/course-translation && cat > package.json <<'EOF' { "name": "course-translation", "private": true, "type": "module", "engines": { "node": ">=20" }, "scripts": { "setup:browser": "playwright install chromium", "scrape": "tsx scripts/scrape/scrape.ts", "convert": "tsx scripts/convert/convert.ts", "validate": "tsx scripts/validate/validate.ts", "status": "tsx scripts/status.ts", "typecheck": "tsc --noEmit" } } EOF cat > tsconfig.json <<'EOF' { "compilerOptions": { "target": "ES2022", "module": "NodeNext", "moduleResolution": "NodeNext", "lib": ["ES2023", "DOM"], "strict": true, "esModuleInterop": true, "skipLibCheck": true, "noEmit": true, "types": ["node"] }, "include": ["scripts/**/*.ts"] } EOF cat > .gitignore <<'EOF' node_modules/ .auth/ courses/*/00-raw/ EOF export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install playwright jsdom turndown turndown-plugin-gfm unified remark-parse remark-gfm unist-util-visit yaml 2>&1 | tail -3 npm install -D typescript tsx @types/node @types/jsdom @types/turndown @types/mdast 2>&1 | tail -3 cat package.json`

Response

``npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3 npm notice To update run: npm install -g npm@12.2.3 npm notice run `npm fund` for details found 0 vulnerabilities { "name": "course-translation", "private": true, "type": "module", "engines": { "node": ">=20" }, "scripts": { "setup:browser": "playwright install chromium", "scrape": "tsx scripts/scrape/scrape.ts", "convert": "tsx scripts/convert/convert.ts", "validate": "tsx scripts/validate/validate.ts", "status": "tsx scripts/status.ts", "typecheck": "tsc --noEmit" }, "dependencies": { "jsdom": "^31.2.0", "playwright": "^1.66.0", "remark-gfm": "^4.0.1", "remark-parse": "^11.0.0", "turndown": "^7.2.5", "turndown-plugin-gfm": "^1.0.2", "unified": "^11.0.5", "unist-util-visit": "^5.2.0", "yaml": "^2.9.1" }, "devDependencies": { "@types/jsdom": "^30.0.0", "@types/mdast": "^4.0.4", "@types/node": "^26.6.12", "@types/turndown": "^5.0.6", "tsx": "^4.23.15", "typescript": "^7.0.2" } }``

Request

``cd /home/claude/course-translation/scripts/lib && cat > config.ts <<'EOF' import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { parse } from 'yaml'; export interface ChapterRef { id: string; url: string; } export interface CourseConfig { slug: string; title: string; license: string; chapters: ChapterRef[]; discover?: { url: string; linkSelector: string; include?: string }; selectors: { content: string; // main content container (single CSS selector) remove: string[]; // elements removed before conversion (added to the defaults) expand: string[]; // clicked inside content (accordions, tabs) reveal: string[]; // un-hidden inside the page before saving HTML }; validation: { codeBlocks: 'exact' | 'lenient'; // lenient ignores code comments (they may be translated) inlineCode: 'warn' | 'error' | 'off'; allowExtraContent: boolean; // true when the translation adds sections (e.g. teaching notes) minBlockRatio: number; // translated top-level blocks / source blocks, below = truncated minBurmeseRatio: number; // Myanmar letters / (Myanmar + Latin letters) in prose }; } const HERE = path.dirname(fileURLToPath(import.meta.url)); export const ROOT = path.resolve(HERE, '..', '..'); export function courseDirs(slug: string) { const root = path.join(ROOT, 'courses', slug); return { root, config: path.join(root, 'course.yml'), manifest: path.join(root, 'manifest.json'), raw: path.join(root, '00-raw'), source: path.join(root, '01-source'), translated: path.join(root, '02-translated'), reviewed: path.join(root, '03-reviewed'), assets: path.join(root, 'assets'), reports: path.join(root, 'reports'), }; } export function ensureDirs(slug: string): void { const d = courseDirs(slug); for (const dir of [d.raw, d.source, d.translated, d.reviewed, d.assets, d.reports]) { fs.mkdirSync(dir, { recursive: true }); } } const DEFAULT_REMOVE = [ 'script', 'style', 'noscript', 'button', 'form', 'a.anchor', 'a.hash-link', '.anchor-link', '.copy-button', ]; const DEFAULTS = { selectors: { content: 'main', remove: [] as string[], expand: ['button[aria-expanded="false"]', '[role="tab"]'], reveal: ['details', '[role="tabpanel"]'], }, validation: { codeBlocks: 'exact', inlineCode: 'warn', allowExtraContent: false, minBlockRatio: 0.85, minBurmeseRatio: 0.25, }, } as const; export function loadConfig(slug: string): CourseConfig { const dirs = courseDirs(slug); if (!fs.existsSync(dirs.config)) { throw new Error(`course.yml not found: ${dirs.config}\n -> copy courses/_template to courses/${slug} first`); } // eslint-disable-next-line @typescript-eslint/no-explicit-any const user: any = parse(fs.readFileSync(dirs.config, 'utf8')) ?? {}; const sel = user.selectors ?? {}; return { slug, title: user.title ?? slug, license: user.license ?? '', chapters: user.chapters ?? [], discover: user.discover, selectors: { content: sel.content ?? DEFAULTS.selectors.content, remove: [...DEFAULT_REMOVE, ...(sel.remove ?? [])], expand: sel.expand ?? [...DEFAULTS.selectors.expand], reveal: sel.reveal ?? [...DEFAULTS.selectors.reveal], }, validation: { ...DEFAULTS.validation, ...(user.validation ?? {}) }, }; } EOF cat > manifest.ts <<'EOF' import fs from 'node:fs'; import { courseDirs, type CourseConfig } from './config.js'; export type Status = | 'pending' | 'scraped' | 'converted' | 'translated' | 'validated' | 'failed' | 'reviewed' | 'approved'; export interface ChapterEntry { id: string; url: string; status: Status; title?: string; sourceHash?: string; sourceChanged?: boolean; // source page changed after translation started scrapedAt?: string; validatedAt?: string; errors?: number; warnings?: number; updatedAt: string; } export interface Manifest { course: string; chapters: ChapterEntry[]; } export function loadManifest(cfg: CourseConfig): Manifest { const file = courseDirs(cfg.slug).manifest; const m: Manifest = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { course: cfg.slug, chapters: [] }; for (const ch of cfg.chapters) { const existing = m.chapters.find((c) => c.id === ch.id); if (!existing) { m.chapters.push({ id: ch.id, url: ch.url, status: 'pending', updatedAt: new Date().toISOString() }); } else { existing.url = ch.url; } } // keep the order of course.yml const order = new Map(cfg.chapters.map((c, i) => [c.id, i])); m.chapters.sort((a, b) => (order.get(a.id) ?? 9999) - (order.get(b.id) ?? 9999)); return m; } export function saveManifest(cfg: CourseConfig, m: Manifest): void { fs.writeFileSync(courseDirs(cfg.slug).manifest, JSON.stringify(m, null, 2) + '\n'); } export function selectChapters(m: Manifest, only?: string[]): ChapterEntry[] { if (!only || only.length === 0) return m.chapters; const wanted = new Set(only); const found = m.chapters.filter((c) => wanted.has(c.id)); const missing = only.filter((id) => !found.some((c) => c.id === id)); if (missing.length) throw new Error(`Unknown chapter id(s): ${missing.join(', ')}`); return found; } EOF cat > turndown-plugin-gfm.d.ts <<'EOF' declare module 'turndown-plugin-gfm' { import type TurndownService from 'turndown'; export const gfm: TurndownService.Plugin; export const tables: TurndownService.Plugin; export const strikethrough: TurndownService.Plugin; export const taskListItems: TurndownService.Plugin; const plugin: { gfm: TurndownService.Plugin }; export default plugin; } EOF echo ok``

Response

`ok`

Request

``cd /home/claude/course-translation/scripts/lib && cat > hash.ts <<'EOF' import { createHash } from 'node:crypto'; export const sha256 = (s: string): string => 'sha256:' + createHash('sha256').update(s).digest('hex'); /** Hash of a markdown body. Used for both the source file and the stale-translation check. */ export const hashBody = (body: string): string => sha256(body.trim() + '\n'); EOF cat > convert.ts <<'EOF' import { JSDOM } from 'jsdom'; import TurndownService from 'turndown'; import gfmPkg from 'turndown-plugin-gfm'; const { gfm } = gfmPkg; export interface ConvertResult { markdown: string; title: string; images: string[]; // absolute image URLs found in the content warnings: string[]; } const LAZY_ATTRS = ['data-src', 'data-lazy-src', 'data-original']; function absolutize(value: string, base: string): string { try { return new URL(value, base).href; } catch { return value; } } /** next/image serves /_next/image?url=<original>&w=..; recover the original image URL. */ function unwrapNextImage(u: string): string { try { const url = new URL(u); const inner = url.searchParams.get('url'); if (url.pathname === '/_next/image' && inner) return new URL(inner, url.origin).href; } catch { /* keep u */ } return u; } function pickImageSrc(img: Element): string | null { let src = img.getAttribute('src') ?? ''; if (!src || src.startsWith('data:')) { for (const attr of LAZY_ATTRS) { const v = img.getAttribute(attr); if (v && !v.startsWith('data:')) { src = v; break; } } } if (!src || src.startsWith('data:')) { const srcset = img.getAttribute('srcset'); const last = srcset ?.split(',') .map((s) => s.trim().split(/\s+/)[0]) .filter(Boolean) .pop(); if (last) src = last; } return src && !src.startsWith('data:') ? src : null; } /** Flatten every <pre> into <pre><code class="language-x">plain text</code></pre>. */ function normalizeCodeBlocks(doc: Document): void { doc.querySelectorAll('pre').forEach((pre) => { pre.querySelectorAll('br').forEach((br) => br.replaceWith(doc.createTextNode('\n'))); // syntax highlighters that put each line in its own element without a newline const lines = pre.querySelectorAll('.line, .token-line'); if (lines.length > 1) { const newlines = (pre.textContent ?? '').split('\n').length - 1; if (newlines < lines.length - 1) { lines.forEach((l, i) => { if (i < lines.length - 1) l.append('\n'); }); } } let lang = ''; const candidates = [pre, pre.querySelector('code')].filter(Boolean) as Element[]; for (const el of candidates) { if (lang) break; const m = (el.getAttribute('class') ?? '').match(/(?:language|lang)-([\w+#.-]+)/); lang = m?.[1] ?? el.getAttribute('data-language') ?? el.getAttribute('data-lang') ?? ''; } if (!lang && pre.classList.contains('mermaid')) lang = 'mermaid'; const text = (pre.textContent ?? '').replace(/\n$/, ''); pre.textContent = ''; const code = doc.createElement('code'); code.textContent = text; if (lang) code.className = `language-${lang}`; pre.appendChild(code); }); } function handleMermaid(doc: Document, root: Element, warnings: string[]): void { root.querySelectorAll('.mermaid:not(pre)').forEach((el) => { if (el.querySelector('svg')) { warnings.push('Rendered Mermaid diagram (SVG) found - source is not recoverable from the rendered page.'); const p = doc.createElement('p'); p.textContent = '[DIAGRAM: rendered SVG, Mermaid source unavailable]'; el.replaceWith(p); } else { const pre = doc.createElement('pre'); const code = doc.createElement('code'); code.className = 'language-mermaid'; code.textContent = (el.textContent ?? '').trim(); pre.appendChild(code); el.replaceWith(pre); } }); } function buildTurndown(): TurndownService { const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', fence: '```', bulletListMarker: '-', emDelimiter: '*', hr: '---', linkStyle: 'inlined', }); td.use(gfm); td.addRule('iframeEmbed', { filter: 'iframe', replacement: (_content, node) => { const src = (node as HTMLElement).getAttribute('src'); return src ? `\n\n[Embedded content](${src})\n\n` : ''; }, }); // drop empty / "#" / "¶" anchor links, but keep links that wrap an image td.addRule('junkAnchors', { filter: (node) => { if (node.nodeName !== 'A') return false; if ((node as HTMLElement).querySelector('img')) return false; const t = (node.textContent ?? '').trim(); return t === '' || t === '#' || t === '¶'; }, replacement: () => '', }); return td; } const turndown = buildTurndown(); export function htmlToMarkdown( html: string, pageUrl: string, sel: { content: string; remove: string[] }, ): ConvertResult { const dom = new JSDOM(html, { url: pageUrl }); const doc = dom.window.document; const root = (doc.querySelector(sel.content) ?? doc.body) as HTMLElement; const warnings: string[] = []; if (!doc.querySelector(sel.content)) warnings.push(`content selector "${sel.content}" not found - used <body>`); const title = root.querySelector('h1')?.textContent?.trim() || doc.title.trim() || 'Untitled'; for (const s of sel.remove) root.querySelectorAll(s).forEach((e) => e.remove()); handleMermaid(doc, root, warnings); normalizeCodeBlocks(doc); root.querySelectorAll('a[href]').forEach((a) => { const href = a.getAttribute('href') ?? ''; if (!href || href.startsWith('#') || /^(javascript|mailto|tel):/i.test(href)) return; a.setAttribute('href', absolutize(href, pageUrl)); }); const images: string[] = []; root.querySelectorAll('img').forEach((img) => { const raw = pickImageSrc(img); if (!raw) { img.remove(); return; } const abs = unwrapNextImage(absolutize(raw, pageUrl)); img.setAttribute('src', abs); img.removeAttribute('srcset'); if (!images.includes(abs)) images.push(abs); }); const markdown = turndown.turndown(root.innerHTML).replace(/\u00a0/g, ' ').trim(); return { markdown, title, images, warnings }; } EOF cat > source.ts <<'EOF' import fs from 'node:fs'; import path from 'node:path'; import { stringify } from 'yaml'; import { courseDirs, type CourseConfig } from './config.js'; import { hashBody } from './hash.js'; /** Writes courses/<slug>/01-source/<id>.md with frontmatter. Returns the body hash. */ export function writeSourceFile( cfg: CourseConfig, id: string, url: string, title: string, markdown: string, ): string { const dirs = courseDirs(cfg.slug); const body = markdown.trim() + '\n'; const hash = hashBody(body); const fm = stringify({ id, title, source_url: url, scraped_at: new Date().toISOString(), source_hash: hash, }).trimEnd(); fs.mkdirSync(dirs.source, { recursive: true }); fs.writeFileSync(path.join(dirs.source, `${id}.md`), `---\n${fm}\n---\n\n${body}`); return hash; } EOF cat > images.ts <<'EOF' import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; const EXT: Record<string, string> = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/gif': '.gif', 'image/webp': '.webp', 'image/svg+xml': '.svg', 'image/avif': '.avif', }; /** * Downloads images into assetsDir and rewrites their URLs in the markdown to ../assets/<file>. * Failures keep the original remote URL, so nothing is lost. */ export async function downloadImages( urls: string[], markdown: string, assetsDir: string, log: (msg: string) => void, ): Promise<string> { fs.mkdirSync(assetsDir, { recursive: true }); let out = markdown; // longest first so that a URL that is a prefix of another one is not replaced twice for (const url of [...urls].sort((a, b) => b.length - a.length)) { try { const base = createHash('sha1').update(url).digest('hex').slice(0, 12); let file = fs.readdirSync(assetsDir).find((f) => f.startsWith(base + '.')); if (!file) { const res = await fetch(url, { signal: AbortSignal.timeout(30_000) }); if (!res.ok) throw new Error(`HTTP ${res.status}`); const type = (res.headers.get('content-type') ?? '').split(';')[0].trim(); const ext = EXT[type] ?? (path.extname(new URL(url).pathname) || '.bin'); file = base + ext; fs.writeFileSync(path.join(assetsDir, file), Buffer.from(await res.arrayBuffer())); } out = out.split(url).join(`../assets/${file}`); } catch (e) { log(` ! image skipped: ${url} (${(e as Error).message})`); } } return out; } EOF cat > pipeline.ts <<'EOF' import { courseDirs, type CourseConfig } from './config.js'; import { htmlToMarkdown } from './convert.js'; import { downloadImages } from './images.js'; import type { ChapterEntry } from './manifest.js'; import { writeSourceFile } from './source.js'; const ADVANCED = new Set(['translated', 'validated', 'failed', 'reviewed', 'approved']); /** raw HTML -> 01-source/<id>.md, and update the manifest entry (not saved here). */ export async function convertAndStore( cfg: CourseConfig, entry: ChapterEntry, html: string, opts: { images: boolean; log: (msg: string) => void }, ): Promise<void> { const dirs = courseDirs(cfg.slug); const conv = htmlToMarkdown(html, entry.url, cfg.selectors); let md = conv.markdown; if (opts.images && conv.images.length) md = await downloadImages(conv.images, md, dirs.assets, opts.log); const previousHash = entry.sourceHash; const hash = writeSourceFile(cfg, entry.id, entry.url, conv.title, md); const advanced = ADVANCED.has(entry.status); const changed = !!previousHash && previousHash !== hash; entry.title = conv.title; entry.sourceHash = hash; entry.status = advanced ? entry.status : 'converted'; entry.sourceChanged = advanced && changed ? true : undefined; entry.updatedAt = new Date().toISOString(); for (const w of conv.warnings) opts.log(` ! ${w}`); if (md.length < 300) opts.log(' ! very short output - wrong content selector, or login needed?'); if (entry.sourceChanged) opts.log(' ! source changed since this chapter was translated (sourceChanged=true)'); } EOF echo done``

Response

`done`

Request

``cd /home/claude/course-translation/scripts && cat > scrape/scrape.ts <<'EOF' /** * Scrape stage: open each chapter in a real browser (Playwright), expand hidden content, * save the rendered HTML to 00-raw/, then convert it to 01-source/<id>.md. * * npm run scrape -- --course my-course * npm run scrape -- --course my-course --chapter 01-intro --force --headed * npm run scrape -- --course my-course --discover (print chapter list, scrape nothing) */ import fs from 'node:fs'; import path from 'node:path'; import { parseArgs } from 'node:util'; import { chromium, type BrowserContext, type Page } from 'playwright'; import { courseDirs, ensureDirs, loadConfig, type CourseConfig } from '../lib/config.js'; import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js'; import { convertAndStore } from '../lib/pipeline.js'; const { values: args } = parseArgs({ options: { course: { type: 'string' }, chapter: { type: 'string', multiple: true }, force: { type: 'boolean', default: false }, headed: { type: 'boolean', default: false }, images: { type: 'boolean', default: false }, 'no-convert': { type: 'boolean', default: false }, 'storage-state': { type: 'string' }, delay: { type: 'string', default: '1500' }, discover: { type: 'boolean', default: false }, }, }); const log = (m: string) => console.log(m); const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms)); async function openPage(page: Page, url: string): Promise<void> { let lastError: unknown; for (let attempt = 1; attempt <= 3; attempt++) { try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 }); await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {}); return; } catch (e) { lastError = e; await sleep(2000 * attempt); } } throw lastError; } /** Scroll to the bottom so lazy-loaded images / sections are rendered. */ async function autoScroll(page: Page): Promise<void> { await page.evaluate(async () => { await new Promise<void>((resolve) => { let y = 0; let steps = 0; const timer = setInterval(() => { window.scrollBy(0, 600); y += 600; steps++; if (y >= document.body.scrollHeight || steps > 150) { clearInterval(timer); window.scrollTo(0, 0); resolve(); } }, 120); }); }); } /** Open accordions, click tabs, un-hide hidden panels - only inside the content container. */ async function expandAll(page: Page, cfg: CourseConfig): Promise<void> { const scope = page.locator(cfg.selectors.content).first(); for (const selector of cfg.selectors.expand) { const handles = await scope.locator(selector).elementHandles(); for (const h of handles) { try { await h.scrollIntoViewIfNeeded({ timeout: 1000 }); await h.click({ timeout: 1500 }); await page.waitForTimeout(120); } catch { /* detached / not clickable - ignore */ } } } await page.evaluate((reveal) => { document.querySelectorAll('details').forEach((d) => d.setAttribute('open', '')); for (const s of reveal) { document.querySelectorAll(s).forEach((el) => { el.removeAttribute('hidden'); el.removeAttribute('aria-hidden'); const h = el as HTMLElement; if (getComputedStyle(h).display === 'none') h.style.setProperty('display', 'block', 'important'); }); } }, cfg.selectors.reveal); } async function discover(cfg: CourseConfig, context: BrowserContext): Promise<void> { const d = cfg.discover; if (!d) throw new Error('course.yml has no "discover" block'); const page = await context.newPage(); await openPage(page, d.url); const hrefs = await page.$$eval(d.linkSelector, (as) => as.map((a) => (a as HTMLAnchorElement).href)); const include = d.include ? new RegExp(d.include) : null; const urls = [...new Set(hrefs.map((h) => h.split('#')[0]))].filter((u) => !include || include.test(u)); log('chapters:'); urls.forEach((u, i) => { const slug = new URL(u).pathname.split('/').filter(Boolean).pop() ?? `chapter-${i + 1}`; log(` - id: ${String(i + 1).padStart(2, '0')}-${slug}`); log(` url: ${u}`); }); log(`\n${urls.length} link(s). Paste into course.yml, check the order, then run scrape.`); } async function main(): Promise<void> { if (!args.course) throw new Error('--course <slug> is required'); const cfg = loadConfig(args.course); const dirs = courseDirs(cfg.slug); ensureDirs(cfg.slug); const browser = await chromium.launch({ headless: !args.headed }); const context = await browser.newContext({ storageState: args['storage-state'], viewport: { width: 1280, height: 900 }, }); try { if (args.discover) { await discover(cfg, context); return; } const manifest = loadManifest(cfg); const chapters = selectChapters(manifest, args.chapter); const delay = Number(args.delay); let done = 0; for (const entry of chapters) { const rawFile = path.join(dirs.raw, `${entry.id}.html`); if (fs.existsSync(rawFile) && !args.force) { log(`- ${entry.id}: raw HTML exists, skipped (use --force to re-scrape)`); continue; } log(`- ${entry.id}: ${entry.url}`); const page = await context.newPage(); try { await openPage(page, entry.url); await page .locator(cfg.selectors.content) .first() .waitFor({ timeout: 15_000 }) .catch(() => log(` ! content selector "${cfg.selectors.content}" not found on the page`)); await autoScroll(page); await expandAll(page, cfg); const html = await page.content(); fs.writeFileSync(rawFile, html); entry.status = entry.status === 'pending' ? 'scraped' : entry.status; entry.scrapedAt = new Date().toISOString(); if (!args['no-convert']) await convertAndStore(cfg, entry, html, { images: args.images, log }); done++; } catch (e) { log(` x failed: ${(e as Error).message}`); } finally { await page.close(); saveManifest(cfg, manifest); // saved after every chapter, so a crash never loses progress } await sleep(delay + Math.random() * 500); } log(`\nDone: ${done}/${chapters.length} chapter(s) scraped.`); } finally { await browser.close(); } } main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); }); EOF cat > convert/convert.ts <<'EOF' /** * Offline re-conversion: 00-raw/<id>.html -> 01-source/<id>.md (no browser needed). * Use it after changing selectors in course.yml. * * npm run convert -- --course my-course [--chapter 01-intro] [--images] */ import fs from 'node:fs'; import path from 'node:path'; import { parseArgs } from 'node:util'; import { courseDirs, ensureDirs, loadConfig } from '../lib/config.js'; import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js'; import { convertAndStore } from '../lib/pipeline.js'; const { values: args } = parseArgs({ options: { course: { type: 'string' }, chapter: { type: 'string', multiple: true }, images: { type: 'boolean', default: false }, }, }); async function main(): Promise<void> { if (!args.course) throw new Error('--course <slug> is required'); const cfg = loadConfig(args.course); const dirs = courseDirs(cfg.slug); ensureDirs(cfg.slug); const manifest = loadManifest(cfg); let done = 0; for (const entry of selectChapters(manifest, args.chapter)) { const rawFile = path.join(dirs.raw, `${entry.id}.html`); if (!fs.existsSync(rawFile)) { console.log(`- ${entry.id}: no raw HTML, skipped`); continue; } console.log(`- ${entry.id}`); await convertAndStore(cfg, entry, fs.readFileSync(rawFile, 'utf8'), { images: args.images, log: console.log, }); done++; } saveManifest(cfg, manifest); console.log(`\nConverted ${done} chapter(s) -> ${dirs.source}`); } main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); }); EOF cat > status.ts <<'EOF' /** npm run status -- --course my-course */ import { parseArgs } from 'node:util'; import { loadConfig } from './lib/config.js'; import { loadManifest } from './lib/manifest.js'; const { values: args } = parseArgs({ options: { course: { type: 'string' } } }); if (!args.course) { console.error('--course <slug> is required'); process.exit(1); } const cfg = loadConfig(args.course); const manifest = loadManifest(cfg); const counts: Record<string, number> = {}; const width = Math.max(...manifest.chapters.map((c) => c.id.length), 2); for (const c of manifest.chapters) { counts[c.status] = (counts[c.status] ?? 0) + 1; const extra = [ c.errors ? `${c.errors} error(s)` : '', c.warnings ? `${c.warnings} warning(s)` : '', c.sourceChanged ? 'SOURCE CHANGED' : '', ] .filter(Boolean) .join(', '); console.log(`${c.id.padEnd(width)} ${c.status.padEnd(10)} ${extra}`); } console.log('\n' + Object.entries(counts).map(([k, v]) => `${k}: ${v}`).join(' | ')); EOF echo ok``

Response

`ok`

Writing the validator next, then testing it on demo data

Request

``cd /home/claude/course-translation/scripts && cat > validate/validate.ts <<'EOF' /** * Validate stage: compare 01-source/<id>.md (English) with 02-translated/<id>.md (Burmese). * Structure must match; only the prose may change. * * npm run validate -- --course my-course [--chapter 01-intro] [--strict] * * Exit code 1 when any chapter has errors (--strict: warnings count as errors). */ import fs from 'node:fs'; import path from 'node:path'; import { parseArgs } from 'node:util'; import { unified } from 'unified'; import remarkParse from 'remark-parse'; import remarkGfm from 'remark-gfm'; import { visit } from 'unist-util-visit'; import { parse as parseYaml } from 'yaml'; import type { Root } from 'mdast'; import { courseDirs, ensureDirs, loadConfig, type CourseConfig } from '../lib/config.js'; import { hashBody } from '../lib/hash.js'; import { loadManifest, saveManifest, selectChapters } from '../lib/manifest.js'; type Level = 'error' | 'warn'; interface Issue { level: Level; code: string; message: string; } interface Facts { topLevelBlocks: number; headings: number[]; codeBlocks: { lang: string; value: string }[]; inlineCode: string[]; links: string[]; anchors: string[]; images: string[]; tables: { rows: number; cols: number }[]; lists: number; listItems: number; blockquotes: number; htmlNodes: number; thematicBreaks: number; prose: string; } // ---------- parsing ---------- function parseMarkdown(text: string) { const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/); let fm: Record<string, unknown> | null = null; let body = text; if (m) { try { fm = (parseYaml(m[1]) as Record<string, unknown>) ?? {}; } catch { fm = null; } body = text.slice(m[0].length); } const tree = unified().use(remarkParse).use(remarkGfm).parse(body) as Root; return { fm, body, tree }; } function collectFacts(tree: Root): Facts { const f: Facts = { topLevelBlocks: tree.children.length, headings: [], codeBlocks: [], inlineCode: [], links: [], anchors: [], images: [], tables: [], lists: 0, listItems: 0, blockquotes: 0, htmlNodes: 0, thematicBreaks: 0, prose: '', }; const prose: string[] = []; // eslint-disable-next-line @typescript-eslint/no-explicit-any visit(tree, (node: any) => { switch (node.type) { case 'heading': f.headings.push(node.depth); break; case 'code': f.codeBlocks.push({ lang: node.lang ?? '', value: node.value }); break; case 'inlineCode': f.inlineCode.push(node.value); break; case 'link': case 'definition': (String(node.url).startsWith('#') ? f.anchors : f.links).push(node.url); break; case 'image': f.images.push(node.url); break; case 'table': f.tables.push({ rows: node.children.length, cols: node.children[0]?.children.length ?? 0 }); break; case 'list': f.lists++; break; case 'listItem': f.listItems++; break; case 'blockquote': f.blockquotes++; break; case 'html': f.htmlNodes++; break; case 'thematicBreak': f.thematicBreaks++; break; case 'text': prose.push(node.value); break; } }); f.prose = prose.join('\n'); return f; } // ---------- helpers ---------- function diffMulti(a: string[], b: string[]) { const count = new Map<string, number>(); for (const x of a) count.set(x, (count.get(x) ?? 0) + 1); for (const x of b) count.set(x, (count.get(x) ?? 0) - 1); const missing: string[] = []; const extra: string[] = []; for (const [k, v] of count) { for (let i = 0; i < Math.abs(v); i++) (v > 0 ? missing : extra).push(k); } return { missing, extra }; } const preview = (s: string, n = 60) => { const one = s.replace(/\s+/g, ' ').trim(); return one.length > n ? one.slice(0, n) + '...' : one; }; const list = (items: string[], max = 4) => items.slice(0, max).map((i) => `"${preview(i)}"`).join(', ') + (items.length > max ? `, +${items.length - max} more` : ''); function firstDiff(a: string, b: string) { const al = a.split('\n'); const bl = b.split('\n'); for (let i = 0; i < Math.max(al.length, bl.length); i++) { if (al[i] !== bl[i]) return { line: i + 1, a: al[i] ?? '', b: bl[i] ?? '' }; } return null; } const HASH_COMMENT_LANGS = new Set([ 'bash', 'sh', 'shell', 'zsh', 'yaml', 'yml', 'python', 'py', 'ruby', 'rb', 'toml', 'dockerfile', 'env', 'ini', 'conf', 'powershell', 'ps1', 'makefile', 'r', ]); /** Remove comments so that translated comments do not count as code changes (lenient mode). */ function stripComments(lang: string, code: string): string { let c = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, ''); c = c.replace(/(^|\s)\/\/.*$/gm, '$1'); if (HASH_COMMENT_LANGS.has(lang.toLowerCase())) c = c.replace(/(^|\s)#.*$/gm, '$1'); return c .split('\n') .map((l) => l.trim()) .filter(Boolean) .join('\n'); } const mermaidType = (v: string) => (v.split('\n').map((l) => l.trim()).find((l) => l && !l.startsWith('%%')) ?? '').split(/\s+/)[0].toLowerCase(); // In Zawgyi, vowel sign E / medial ya / medial ra are typed BEFORE the consonant. // In Unicode they always follow a consonant, so one at the start of a word is a strong Zawgyi signal. const ZAWGYI_RE = /(^|[^\u1000-\u109F\u200B\u200C\u200D])[\u1031\u103B\u103C]/g; const AI_PREAMBLE = /^(sure|certainly|of course|okay|here is|here's|below is)\b/i; const AI_POSTAMBLE = /^(let me know|i hope this|feel free|hope this helps)/i; // ---------- the checks ---------- export interface ValidationResult { issues: Issue[]; stats: Record<string, number | string>; } export function validateChapter(cfg: CourseConfig, srcText: string, trText: string): ValidationResult { const issues: Issue[] = []; const add = (level: Level, code: string, message: string) => issues.push({ level, code, message }); const v = cfg.validation; const src = parseMarkdown(srcText); const tr = parseMarkdown(trText); const sf = collectFacts(src.tree); const tf = collectFacts(tr.tree); // 0. AI wrapper / chatter const first = tr.tree.children[0]; // eslint-disable-next-line @typescript-eslint/no-explicit-any const textOf = (n: any): string => (n?.children ?? []).map((c: any) => c.value ?? textOf(c)).join(''); if (tr.tree.children.length === 1 && first?.type === 'code' && /^(markdown|md)$/i.test(first.lang ?? '')) { add('error', 'WRAPPED_IN_FENCE', 'The whole translation is wrapped in a ```markdown fence. Remove the outer fence.'); return { issues, stats: { sourceBlocks: sf.topLevelBlocks, translatedBlocks: tf.topLevelBlocks } }; } if (first?.type === 'paragraph' && AI_PREAMBLE.test(textOf(first).trim())) { add('error', 'AI_PREAMBLE', `Translation starts with chatter: "${preview(textOf(first))}"`); } const last = tr.tree.children[tr.tree.children.length - 1]; if (last?.type === 'paragraph' && AI_POSTAMBLE.test(textOf(last).trim())) { add('warn', 'AI_POSTAMBLE', `Translation ends with chatter: "${preview(textOf(last))}"`); } // 1. frontmatter / stale translation const srcHash = hashBody(src.body); if (!tr.fm) { add('warn', 'FRONTMATTER_MISSING', 'No frontmatter in the translation (add it in the finalize step).'); } else if (tr.fm.source_hash && tr.fm.source_hash !== srcHash) { add('error', 'STALE_TRANSLATION', 'source_hash in the translation differs from the current source: the source page changed.'); } // 2. truncation / extra content const ratio = sf.topLevelBlocks ? tf.topLevelBlocks / sf.topLevelBlocks : 1; if (ratio < v.minBlockRatio) { add('error', 'TRUNCATED', `Only ${tf.topLevelBlocks} top-level blocks vs ${sf.topLevelBlocks} in the source (${Math.round(ratio * 100)}%). Output cut off or sections skipped?`); } else if (!v.allowExtraContent && ratio > 1.25) { add('warn', 'EXTRA_CONTENT', `${tf.topLevelBlocks} top-level blocks vs ${sf.topLevelBlocks} in the source. Content added? (set validation.allowExtraContent: true if intended)`); } // 3. headings if (sf.headings.length !== tf.headings.length) { add('error', 'HEADING_COUNT', `Headings: ${sf.headings.length} in source, ${tf.headings.length} in translation.`); } else { const i = sf.headings.findIndex((d, idx) => d !== tf.headings[idx]); if (i >= 0) add('error', 'HEADING_LEVEL', `Heading #${i + 1} changed level (H${sf.headings[i]} -> H${tf.headings[i]}).`); } // 4. code blocks const sc = sf.codeBlocks; const tc = tf.codeBlocks; const norm = (b: { lang: string; value: string }) => b.lang.toLowerCase() === 'mermaid' ? `mermaid:${mermaidType(b.value)}` : v.codeBlocks === 'lenient' ? stripComments(b.lang, b.value) : b.value; if (sc.length !== tc.length) { add('error', 'CODE_COUNT', `Code blocks: ${sc.length} in source, ${tc.length} in translation.`); const d = diffMulti(sc.map(norm), tc.map(norm)); if (d.missing.length) add('error', 'CODE_MISSING', `Missing/changed code block(s): ${list(d.missing)}`); if (d.extra.length) add('warn', 'CODE_EXTRA', `Unexpected code block(s): ${list(d.extra)}`); } else { sc.forEach((a, i) => { const b = tc[i]; if (a.lang.toLowerCase() !== b.lang.toLowerCase()) { add('error', 'CODE_LANG', `Code block #${i + 1}: language "${a.lang}" -> "${b.lang}".`); } if (a.lang.toLowerCase() === 'mermaid') { if (mermaidType(a.value) !== mermaidType(b.value)) { add('error', 'MERMAID_TYPE', `Mermaid block #${i + 1}: diagram type "${mermaidType(a.value)}" -> "${mermaidType(b.value)}".`); } } else if (norm(a) !== norm(b)) { const d = firstDiff(norm(a), norm(b)); add('error', 'CODE_CONTENT', `Code block #${i + 1} (${a.lang || 'text'}) changed${d ? ` at line ${d.line}: "${preview(d.a, 40)}" -> "${preview(d.b, 40)}"` : ''}.`); } }); } // 5. inline code if (v.inlineCode !== 'off') { const d = diffMulti(sf.inlineCode, tf.inlineCode); if (d.missing.length || d.extra.length) { add(v.inlineCode === 'error' ? 'error' : 'warn', 'INLINE_CODE', `Inline code differs. Missing: ${d.missing.length ? list(d.missing) : '-'}; unexpected: ${d.extra.length ? list(d.extra) : '-'}.`); } } // 6. links, images, anchors const ld = diffMulti(sf.links, tf.links); if (ld.missing.length || ld.extra.length) { add('error', 'LINKS', `Link URLs differ. Missing: ${ld.missing.length ? list(ld.missing) : '-'}; unexpected: ${ld.extra.length ? list(ld.extra) : '-'}.`); } const idf = diffMulti(sf.images, tf.images); if (idf.missing.length || idf.extra.length) { add('error', 'IMAGES', `Image URLs differ. Missing: ${idf.missing.length ? list(idf.missing) : '-'}; unexpected: ${idf.extra.length ? list(idf.extra) : '-'}.`); } if (sf.anchors.length) { add('warn', 'ANCHORS', `${sf.anchors.length} in-page anchor link(s) (${list(sf.anchors, 3)}). Check they still point to the translated headings.`); } // 7. other structure if (sf.tables.length !== tf.tables.length) { add('error', 'TABLE_COUNT', `Tables: ${sf.tables.length} in source, ${tf.tables.length} in translation.`); } else { sf.tables.forEach((t, i) => { const u = tf.tables[i]; if (t.rows !== u.rows || t.cols !== u.cols) { add('error', 'TABLE_SHAPE', `Table #${i + 1}: ${t.rows}x${t.cols} -> ${u.rows}x${u.cols}.`); } }); } const soft: [string, number, number][] = [ ['lists', sf.lists, tf.lists], ['list items', sf.listItems, tf.listItems], ['blockquotes', sf.blockquotes, tf.blockquotes], ['HTML nodes', sf.htmlNodes, tf.htmlNodes], ['horizontal rules', sf.thematicBreaks, tf.thematicBreaks], ]; for (const [name, a, b] of soft) { if (a !== b) add('warn', 'STRUCTURE', `${name}: ${a} in source, ${b} in translation.`); } // 8. Burmese quality const zawgyi = tf.prose.match(ZAWGYI_RE); if (zawgyi) { add('error', 'ZAWGYI', `Possible Zawgyi text (${zawgyi.length} suspicious sequence(s)). Output must be Myanmar Unicode.`); } const my = (tf.prose.match(/[\u1000-\u1021]/g) ?? []).length; const latin = (tf.prose.match(/[A-Za-z]/g) ?? []).length; const burmeseRatio = my + latin ? my / (my + latin) : 1; if (burmeseRatio < 0.05) { add('error', 'NOT_TRANSLATED', `Almost no Burmese in the prose (${Math.round(burmeseRatio * 100)}%).`); } else if (burmeseRatio < v.minBurmeseRatio) { add('warn', 'LOW_BURMESE', `Burmese is only ${Math.round(burmeseRatio * 100)}% of the prose letters (threshold ${Math.round(v.minBurmeseRatio * 100)}%). Parts left in English?`); } return { issues, stats: { sourceBlocks: sf.topLevelBlocks, translatedBlocks: tf.topLevelBlocks, codeBlocks: sc.length, links: sf.links.length, images: sf.images.length, burmeseRatio: Math.round(burmeseRatio * 100) / 100, }, }; } // ---------- CLI ---------- function main(): void { const { values: args } = parseArgs({ options: { course: { type: 'string' }, chapter: { type: 'string', multiple: true }, strict: { type: 'boolean', default: false }, }, }); if (!args.course) throw new Error('--course <slug> is required'); const cfg = loadConfig(args.course); const dirs = courseDirs(cfg.slug); ensureDirs(cfg.slug); const manifest = loadManifest(cfg); let failed = 0; let checked = 0; for (const entry of selectChapters(manifest, args.chapter)) { const srcFile = path.join(dirs.source, `${entry.id}.md`); const trFile = path.join(dirs.translated, `${entry.id}.md`); if (!fs.existsSync(trFile)) { console.log(`- ${entry.id}: not translated yet`); continue; } if (!fs.existsSync(srcFile)) { console.log(`x ${entry.id}: source file missing (run scrape/convert first)`); failed++; continue; } const { issues, stats } = validateChapter(cfg, fs.readFileSync(srcFile, 'utf8'), fs.readFileSync(trFile, 'utf8')); const errors = issues.filter((i) => i.level === 'error'); const warnings = issues.filter((i) => i.level === 'warn'); const bad = errors.length > 0 || (args.strict && warnings.length > 0); checked++; if (bad) failed++; console.log(`${bad ? 'x' : 'ok'} ${entry.id} (${errors.length} error(s), ${warnings.length} warning(s))`); for (const i of issues) console.log(` ${i.level === 'error' ? 'ERROR' : 'warn '} [${i.code}] ${i.message}`); fs.writeFileSync( path.join(dirs.reports, `${entry.id}.validation.json`), JSON.stringify({ id: entry.id, checkedAt: new Date().toISOString(), errors, warnings, stats }, null, 2) + '\n', ); entry.errors = errors.length; entry.warnings = warnings.length; entry.validatedAt = new Date().toISOString(); entry.updatedAt = entry.validatedAt; if (bad) entry.status = 'failed'; else if (['pending', 'scraped', 'converted', 'translated', 'failed', 'validated'].includes(entry.status)) { entry.status = 'validated'; } } saveManifest(cfg, manifest); console.log(`\nChecked ${checked} chapter(s), ${failed} failed.`); if (failed) process.exitCode = 1; } // run only when executed directly (the module also exports validateChapter) if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('validate.ts')) { try { main(); } catch (e) { console.error(e instanceof Error ? e.message : e); process.exit(1); } } EOF cd .. && npx tsc --noEmit 2>&1 | head -40``

Response

`exit code 0`

Request

`cd /home/claude/course-translation/courses && cat > _template/course.yml <<'EOF' # Copy this folder to courses/<your-course-slug>/ and edit. title: "Course title" license: "Check the course license / get permission before publishing a translation" # Option A: list the chapters yourself (order matters) chapters: - id: 01-intro # used as the file name everywhere: 01-source/01-intro.md ... url: https://example.com/course/intro - id: 02-setup url: https://example.com/course/setup # Option B: let the scraper find them, then paste the printed list above # npm run scrape -- --course <slug> --discover # discover: # url: https://example.com/course # linkSelector: "nav a[href*='/course/']" # include: "/course/[^/]+$" # optional regex filter selectors: content: "main" # ONE css selector for the lesson body remove: # added to the built-in list (script, style, button, form, anchors...) - "nav" - "footer" - ".sidebar" - ".cookie-banner" # expand: ['button[aria-expanded="false"]', '[role="tab"]'] # clicked inside content # reveal: ['details', '[role="tabpanel"]'] # un-hidden before saving validation: codeBlocks: exact # exact | lenient (lenient ignores comments inside code) inlineCode: warn # warn | error | off allowExtraContent: false # true if the translation adds sections (e.g. teaching notes) minBlockRatio: 0.85 # below this = output was probably cut off minBurmeseRatio: 0.25 # Myanmar letters / (Myanmar + Latin letters) in prose EOF cat > _demo/course.yml <<'EOF' title: "Demo course (offline test data)" license: "demo only" chapters: - id: 01-good url: https://example.com/demo/good - id: 02-bad url: https://example.com/demo/bad selectors: content: "main" remove: ["nav", "footer"] validation: codeBlocks: exact inlineCode: warn EOF cat > _demo/00-raw/01-good.html <<'EOF' <!doctype html> <html><head><title>Fetching Data | Demo</title></head> <body> <nav><a href="/">Home</a></nav> <main> <h1>Fetching Data <a class="anchor" href="#fetching-data">#</a></h1> <p>In this chapter you will use <code>fetch</code> inside a Server Component. Read the <a href="/docs/data">data docs</a> or jump to <a href="#summary">the summary</a>.</p> <img data-src="/_next/image?url=%2Fimages%2Fflow.png&w=1080&q=75" alt="Data flow" src="data:image/gif;base64,R0lGOD"> <h2>Example</h2> <pre class="shiki" data-language="tsx"><code><span class="line">export default async function Page() {</span> <span class="line"> // fetch the invoices</span> <span class="line"> const data = await fetch('https://api.example.com/invoices');</span> <span class="line"> return &lt;List items={await data.json()} /&gt;;</span> <span class="line">}</span></code></pre> <details><summary>Solution</summary> <pre class="language-bash"><code>npm run dev<br>npm run build</code></pre> </details> <div role="tablist"><button role="tab">npm</button><button role="tab">pnpm</button></div> <div role="tabpanel"><pre><code class="language-bash">npm install swr</code></pre></div> <div role="tabpanel" hidden><pre><code class="language-bash">pnpm add swr</code></pre></div> <table><thead><tr><th>Method</th><th>Use</th></tr></thead> <tbody><tr><td>GET</td><td>Read data</td></tr><tr><td>POST</td><td>Create data</td></tr></tbody></table> <blockquote><p>Tip: Server Components can be async.</p></blockquote> <pre class="mermaid">flowchart TD A[Request] --> B[Server Component] B --> C[Database]</pre> <iframe src="https://www.youtube.com/embed/abc123"></iframe> <h2 id="summary">Summary</h2> <ul><li>Fetch on the server.</li><li>Use <code>await</code>.</li></ul> </main> <footer>Footer text</footer> </body></html> EOF cat > _demo/00-raw/02-bad.html <<'EOF' <!doctype html> <html><head><title>Forms | Demo</title></head> <body> <main> <h1>Forms</h1> <p>Create a form with <code>action</code> and read the values in a Server Action. See the <a href="https://react.dev/reference">React reference</a>.</p> <h2>Step 1</h2> <pre><code class="language-ts">export async function create(formData: FormData) { const id = formData.get('id'); return id; }</code></pre> <h2>Step 2</h2> <p>Run the app and open the page.</p> <pre><code class="language-bash">npm run dev</code></pre> <img src="/images/form.png" alt="Form screenshot"> <h2>Step 3</h2> <p>Validate the input.</p> <h2>Summary</h2> <p>You built a form.</p> </main> </body></html> EOF echo ok`

Response

`ok`

Request

`cd /home/claude/course-translation && npm run convert -- --course _demo 2>&1 | tail -12 && echo ------- && cat courses/_demo/01-source/01-good.md && echo ------- && cat courses/_demo/01-source/02-bad.md`

Response

``> convert > tsx scripts/convert/convert.ts --course _demo - 01-good - 02-bad Converted 2 chapter(s) -> /home/claude/course-translation/courses/_demo/01-source ------- --- id: 01-good title: "Fetching Data #" source_url: https://example.com/demo/good scraped_at: 2026-12-11T09:49:35.727Z source_hash: sha256:087d9c30ffab1b5cc823843d376ac75a6d3cbdfdeb3b83caa43d28c07c6991ce --- # Fetching Data In this chapter you will use `fetch` inside a Server Component. Read the [data docs](https://example.com/docs/data) or jump to [the summary](#summary). ![Data flow](https://example.com/images/flow.png) ## Example ```tsx export default async function Page() { // fetch the invoices const data = await fetch('https://api.example.com/invoices'); return <List items={await data.json()} />; } ``` Solution ```bash npm run dev npm run build ``` ```bash npm install swr ``` ```bash pnpm add swr ``` | Method | Use | | --- | --- | | GET | Read data | | POST | Create data | > Tip: Server Components can be async. ```mermaid flowchart TD A[Request] --> B[Server Component] B --> C[Database] ``` [Embedded content](https://www.youtube.com/embed/abc123) ## Summary - Fetch on the server. - Use `await`. ------- --- id: 02-bad title: Forms source_url: https://example.com/demo/bad scraped_at: 2026-12-11T09:49:35.744Z source_hash: sha256:76920198cf7de00575feafe6cca6071ee65ee3792b16cbfce7f808eeb0b180b9 --- # Forms Create a form with `action` and read the values in a Server Action. See the [React reference](https://react.dev/reference). ## Step 1 ```ts export async function create(formData: FormData) { const id = formData.get('id'); return id; } ``` ## Step 2 Run the app and open the page. ```bash npm run dev ``` ![Form screenshot](https://example.com/images/form.png) ## Step 3 Validate the input. ## Summary You built a form.``

Request

``cd /home/claude/course-translation/scripts/lib && python3 - <<'EOF' import re p='convert.ts' s=open(p).read() # 1) tab labels helper + summary rule s=s.replace("""function buildTurndown(): TurndownService {""","""/** Put each tab's label (npm / pnpm / ...) above its panel, before the tab buttons are removed. */ function labelTabPanels(doc: Document, root: Element): void { root.querySelectorAll('[role="tablist"]').forEach((tablist) => { const tabs = [...tablist.querySelectorAll('[role="tab"]')]; const siblingPanels: Element[] = []; for (let n = tablist.nextElementSibling; n?.getAttribute('role') === 'tabpanel'; n = n.nextElementSibling) { siblingPanels.push(n); } tabs.forEach((tab, i) => { const label = (tab.textContent ?? '').trim(); const controls = tab.getAttribute('aria-controls'); const panel = (controls ? doc.getElementById(controls) : null) ?? siblingPanels[i]; if (!label || !panel) return; const p = doc.createElement('p'); const strong = doc.createElement('strong'); strong.textContent = label; p.appendChild(strong); panel.before(p); }); }); } function buildTurndown(): TurndownService {""") s=s.replace(""" td.addRule('iframeEmbed', {""",""" // <details><summary>Solution</summary> -> bold line, the folded content follows td.addRule('summaryLine', { filter: 'summary', replacement: (content) => `\\n\\n**${content.trim()}**\\n\\n`, }); td.addRule('iframeEmbed', {""") # 2) title after removal, tab labels before removal s=s.replace(""" const title = root.querySelector('h1')?.textContent?.trim() || doc.title.trim() || 'Untitled'; for (const s of sel.remove) root.querySelectorAll(s).forEach((e) => e.remove()); """,""" labelTabPanels(doc, root); for (const s of sel.remove) root.querySelectorAll(s).forEach((e) => e.remove()); const title = root.querySelector('h1')?.textContent?.trim() || doc.title.trim() || 'Untitled'; """) open(p,'w').write(s) EOF cd /home/claude/course-translation && npx tsc --noEmit && rm -rf courses/_demo/01-source courses/_demo/manifest.json && npm run convert -- --course _demo 2>&1 | tail -4 && sed -n 1,12p courses/_demo/01-source/01-good.md && grep -n -B1 -A3 "Solution\|\*\*npm\|\*\*pnpm" courses/_demo/01-source/01-good.md``

Response

``- 01-good - 02-bad Converted 2 chapter(s) -> /home/claude/course-translation/courses/_demo/01-source --- id: 01-good title: Fetching Data source_url: https://example.com/demo/good scraped_at: 2026-12-11T09:49:57.315Z source_hash: sha256:430501f35fa4e8755db26e7fa15d55d87e088c390d014d59799512f04392bf6e --- # Fetching Data In this chapter you will use `fetch` inside a Server Component. Read the [data docs](https://example.com/docs/data) or jump to [the summary](#summary). 24- 25:**Solution** 26- 27-```bash 28-npm run dev -- 31- 32:**npm** 33- 34-```bash 35-npm install swr -- 37- 38:**pnpm** 39- 40-```bash 41-pnpm add swr``

Request

``cd /home/claude/course-translation/courses/_demo && HASH=$(grep '^source_hash:' 01-source/01-good.md | cut -d' ' -f2) && cat > 02-translated/01-good.md <<EOF --- id: 01-good source_hash: $HASH --- # ဒေတာ ရယူခြင်း (Fetching Data) ဒီအခန်းမှာ Server Component ထဲက \`fetch\` ကို အသုံးပြုပုံကို လေ့လာမယ်။ [data docs](https://example.com/docs/data) ကို ဖတ်ပါ၊ ဒါမှမဟုတ် [အနှစ်ချုပ်](#summary) ကို တန်းသွားပါ။ ![Data flow](https://example.com/images/flow.png) ## ဥပမာ \`\`\`tsx export default async function Page() { // fetch the invoices const data = await fetch('https://api.example.com/invoices'); return <List items={await data.json()} />; } \`\`\` **အဖြေ** \`\`\`bash npm run dev npm run build \`\`\` **npm** \`\`\`bash npm install swr \`\`\` **pnpm** \`\`\`bash pnpm add swr \`\`\` | Method | Use | | --- | --- | | GET | ဒေတာ ဖတ်ရန် | | POST | ဒေတာ ဖန်တီးရန် | > အကြံပြုချက်: Server Component တွေဟာ async ဖြစ်နိုင်တယ်။ \`\`\`mermaid flowchart TD A[Request] --> B[Server Component] B --> C[Database] \`\`\` [Embedded content](https://www.youtube.com/embed/abc123) ## အနှစ်ချုပ် - ဒေတာကို server ပေါ်မှာ ရယူပါ။ - \`await\` ကို သုံးပါ။ EOF cat > 02-translated/02-bad.md <<'EOF' --- id: 02-bad source_hash: sha256:0000000000000000000000000000000000000000000000000000000000000000 --- Sure, here is the translation: # Form များ `action` နဲ့ form တစ်ခု ဖန်တီးပြီး Server Action ထဲမှာ တန်ဖိုးတွေကို ဖတ်ပါ။ [React reference](https://react.dev/docs) ကို ကြည့်ပါ။ ## အဆင့် ၁ ```ts export async function create(formData: FormData) { const id = formData.get('ID'); return id; } ``` ## အဆင့် ၂ ျမန္မာ app ကို run ပြီး စာမျက်နှာကို ဖွင့်ပါ။ ## Summary Form တစ်ခု ဖန်တီးပြီးပါပြီ။ EOF cd ../.. && npm run validate -- --course _demo 2>&1 | tail -30; echo "exit=$?"; npm run status -- --course _demo 2>&1 | tail -6``

Response

`> validate > tsx scripts/validate/validate.ts --course _demo ok 01-good (0 error(s), 1 warning(s)) warn [ANCHORS] 1 in-page anchor link(s) ("#summary"). Check they still point to the translated headings. x 02-bad (9 error(s), 1 warning(s)) ERROR [AI_PREAMBLE] Translation starts with chatter: "Sure, here is the translation:" ERROR [STALE_TRANSLATION] source_hash in the translation differs from the current source: the source page changed. ERROR [TRUNCATED] Only 9 top-level blocks vs 12 in the source (75%). Output cut off or sections skipped? ERROR [HEADING_COUNT] Headings: 5 in source, 4 in translation. ERROR [CODE_COUNT] Code blocks: 2 in source, 1 in translation. ERROR [CODE_MISSING] Missing/changed code block(s): "export async function create(formData: FormData) { const id ...", "npm run dev" warn [CODE_EXTRA] Unexpected code block(s): "export async function create(formData: FormData) { const id ..." ERROR [LINKS] Link URLs differ. Missing: "https://react.dev/reference"; unexpected: "https://react.dev/docs". ERROR [IMAGES] Image URLs differ. Missing: "https://example.com/images/form.png"; unexpected: -. ERROR [ZAWGYI] Possible Zawgyi text (1 suspicious sequence(s)). Output must be Myanmar Unicode. Checked 2 chapter(s), 1 failed. exit=0 > tsx scripts/status.ts --course _demo 01-good validated 1 warning(s) 02-bad failed 9 error(s), 1 warning(s) validated: 1 | failed: 1`

Request

``cd /home/claude/course-translation && npm run validate -- --course _demo >/dev/null 2>&1; echo "exit code with failures = $?"; cat > /tmp/t.ts <<'EOF' import { validateChapter } from '/home/claude/course-translation/scripts/validate/validate.ts'; import { loadConfig } from '/home/claude/course-translation/scripts/lib/config.ts'; const cfg = loadConfig('_demo'); const src = '# Title\n\nHello `x`.\n\n```js\n// say hi\nconsole.log("hi");\n```\n\nBye.\n'; const run = (name: string, tr: string, mode?: 'lenient') => { const c = mode ? { ...cfg, validation: { ...cfg.validation, codeBlocks: mode } } : cfg; const r = validateChapter(c, src, tr); console.log(`\n# ${name}`); r.issues.forEach(i => console.log(` ${i.level} ${i.code}: ${i.message.slice(0,110)}`)); if(!r.issues.length) console.log(' (no issues)'); }; run('wrapped', '```markdown\n# ခေါင်းစဉ်\n\nမင်္ဂလာပါ\n```\n'); run('translated comment, exact', '# ခေါင်းစဉ်\n\nမင်္ဂလာပါ `x` ပါ။\n\n```js\n// ဟိုင်းပြော\nconsole.log("hi");\n```\n\nနှုတ်ဆက်ပါတယ်။\n'); run('translated comment, lenient', '# ခေါင်းစဉ်\n\nမင်္ဂလာပါ `x` ပါ။\n\n```js\n// ဟိုင်းပြော\nconsole.log("hi");\n```\n\nနှုတ်ဆက်ပါတယ်။\n', 'lenient'); run('zawgyi E-first', '# ေခါင္းစဥ္\n\nေကာင္းပါတယ္ `x`\n\n```js\n// say hi\nconsole.log("hi");\n```\n\nေတြ႕ရတာ ၀မ္းသာပါတယ္။\n'); run('untranslated English', '# Title\n\nHello `x`.\n\n```js\n// say hi\nconsole.log("hi");\n```\n\nBye.\n'); EOF npx tsx /tmp/t.ts``

Response

`exit code with failures = 1 # wrapped error WRAPPED_IN_FENCE: The whole translation is wrapped in a ```markdown fence. Remove the outer fence. # translated comment, exact warn FRONTMATTER_MISSING: No frontmatter in the translation (add it in the finalize step). error CODE_CONTENT: Code block #1 (js) changed at line 1: "// say hi" -> "// ဟိုင်းပြော". # translated comment, lenient warn FRONTMATTER_MISSING: No frontmatter in the translation (add it in the finalize step). # zawgyi E-first warn FRONTMATTER_MISSING: No frontmatter in the translation (add it in the finalize step). error ZAWGYI: Possible Zawgyi text (3 suspicious sequence(s)). Output must be Myanmar Unicode. # untranslated English warn FRONTMATTER_MISSING: No frontmatter in the translation (add it in the finalize step). error NOT_TRANSLATED: Almost no Burmese in the prose (0%).`

Validator စစ်ဆေးပြီး README ရေး၊ ဖိုင်များ zip လုပ်နေ

Request

``cd /home/claude/course-translation && cat > README.md <<'EOF' # Course Translation Pipeline - Part 2 (Scraper + Validator) Node 20+ / TypeScript. Script တွေက ယုံကြည်စိတ်ချရတဲ့ အလုပ်တွေ (scrape, convert, validate, status tracking) ကို လုပ်ပါတယ်။ AI က ဘာသာပြန်တာကိုပဲ လုပ်ပါမယ် (Part 3)။ ## Setup ```bash npm install npm run setup:browser # Playwright Chromium (တစ်ခါပဲ) ``` ## Offline demo (browser မလိုပါ) ```bash npm run convert -- --course _demo # 00-raw/*.html -> 01-source/*.md npm run validate -- --course _demo # 01-good = ok, 02-bad = error ၉ ခု npm run status -- --course _demo ``` ## Course အသစ်စတာ 1. `courses/_template` ကို `courses/<slug>` အဖြစ် copy ကူးပါ။ 2. `course.yml` မှာ `chapters` (ဒါမှမဟုတ် `discover`), `selectors.content`, `selectors.remove` ကို ပြင်ပါ။ 3. Chapter တစ်ခုကို အရင်စမ်းပါ: ```bash npm run scrape -- --course <slug> --chapter 01-intro --headed ``` `01-source/01-intro.md` ကို ဖွင့်ကြည့်ပြီး code block, tab, folded content တွေ ပြည့်စုံမပြည့်စုံ စစ်ပါ။ မှားရင် `course.yml` ပြင်ပြီး browser မလိုဘဲ `npm run convert` နဲ့ ပြန်ထုတ်လို့ရပါတယ်။ 4. အဆင်ပြေမှ chapter အားလုံး run ပါ: `npm run scrape -- --course <slug> --images` ## Commands | Command | လုပ်ဆောင်ချက် | |---|---| | `scrape -- --course X` | browser နဲ့ ဖွင့်၊ hidden content expand၊ `00-raw` သိမ်း၊ `01-source` ထုတ် | | `scrape ... --discover` | chapter link စာရင်း ရှာပြီး print ထုတ် (course.yml ထဲ ကူးထည့်) | | `scrape ... --chapter ID --force` | chapter တစ်ခုချင်း ပြန်လုပ် | | `scrape ... --storage-state .auth/state.json` | login ဝင်ပြီးသား session သုံး | | `scrape ... --images` | ပုံတွေကို `assets/` ထဲ download လုပ်ပြီး link ပြင် | | `convert -- --course X` | raw HTML ကနေ offline ပြန်ထုတ် | | `validate -- --course X [--strict]` | `01-source` နဲ့ `02-translated` ကို နှိုင်းယှဉ်စစ် | | `status -- --course X` | chapter အခြေအနေ စာရင်း | ## Validator စစ်တာတွေ - **Error**: outer ```markdown fence၊ AI preamble၊ stale source_hash၊ truncation၊ heading အရေအတွက်/level၊ code block (count, language, content)၊ link/image URL၊ table shape၊ Mermaid diagram type၊ Zawgyi၊ Burmese မပါခြင်း - **Warning**: inline code ကွာခြင်း၊ in-page `#anchor` (heading ပြန်ထားရင် ပျက်နိုင်)၊ list/blockquote/HTML count၊ Burmese ratio နည်းခြင်း၊ extra content - Code comment တွေကို ဘာသာပြန်ခွင့်ပေးချင်ရင် `validation.codeBlocks: lenient` - Report တစ်ခုချင်းကို `courses/<slug>/reports/<id>.validation.json` မှာ သိမ်း (Part 3 မှာ Ember review ဒီ report ကို သုံးမယ်) ## Status flow `pending -> scraped -> converted -> translated -> validated | failed -> reviewed -> approved` `scrape/convert` က `converted` အထိ၊ `validate` က `validated/failed` ကို ပြောင်းပေးပါတယ်။ `translated`, `reviewed`, `approved` ကို Part 3 နဲ့ လက်နဲ့ သတ်မှတ်ပါ။ Source page ပြောင်းသွားရင် `sourceChanged: true` ပေါ်ပါမယ်။ ## ကန့်သတ်ချက်များ - Playwright scraper ကို sandbox မှာ browser မရလို့ live မစမ်းရသေးပါ။ Convert/validate ကိုပဲ စမ်းထားပါတယ်။ Chapter တစ်ခုနဲ့ အရင်စမ်းပါ။ - Tab panel ကို framework က inactive ဆိုရင် DOM ကထုတ်ထားတဲ့ ပုံစံ (unmount) မျိုးဆို ပါမလာနိုင်ပါ။ - Page ပေါ်မှာ render ပြီးသား Mermaid (SVG) ရဲ့ source ကို ပြန်မယူနိုင်ပါ။ Warning ပေးပါမယ်။ - Mermaid syntax အပြည့်အစုံစစ်ခြင်း (`mmdc`) မပါသေးပါ။ Diagram type နဲ့ အရေအတွက်ပဲ စစ်ပါတယ်။ - Login လိုတဲ့ course ဆိုရင် ကိုယ်ဝင်ခွင့်ရှိတဲ့ အကောင့်နဲ့၊ site ရဲ့ terms ကို လိုက်နာပြီးသာ သုံးပါ။ EOF # clean generated demo output so the user regenerates it rm -rf courses/_demo/01-source courses/_demo/manifest.json courses/_demo/reports courses/_demo/03-reviewed courses/_demo/assets # keep 00-raw demo html in zip (override .gitignore only affects git) cd .. && rm -f course-translation-part2.zip && zip -rq course-translation-part2.zip course-translation -x "course-translation/node_modules/*" && unzip -l course-translation-part2.zip | tail -30``

Response

`0 2026-12-11 09:48 course-translation/scripts/scrape/ 6479 2026-12-11 09:48 course-translation/scripts/scrape/scrape.ts 0 2026-12-11 09:49 course-translation/scripts/validate/ 15560 2026-12-11 09:49 course-translation/scripts/validate/validate.ts 0 2026-12-11 09:48 course-translation/scripts/lib/ 816 2026-12-11 09:48 course-translation/scripts/lib/source.ts 1555 2026-12-11 09:48 course-translation/scripts/lib/pipeline.ts 3336 2026-12-11 09:48 course-translation/scripts/lib/config.ts 1884 2026-12-11 09:48 course-translation/scripts/lib/manifest.ts 7061 2026-12-11 09:49 course-translation/scripts/lib/convert.ts 361 2026-12-11 09:48 course-translation/scripts/lib/turndown-plugin-gfm.d.ts 320 2026-12-11 09:48 course-translation/scripts/lib/hash.ts 1612 2026-12-11 09:48 course-translation/scripts/lib/images.ts 39 2026-12-11 09:47 course-translation/.gitignore 87662 2026-12-11 09:47 course-translation/package-lock.json 0 2026-12-11 09:47 course-translation/courses/ 0 2026-12-11 09:50 course-translation/courses/_demo/ 0 2026-12-11 09:50 course-translation/courses/_demo/02-translated/ 749 2026-12-11 09:50 course-translation/courses/_demo/02-translated/02-bad.md 1423 2026-12-11 09:50 course-translation/courses/_demo/02-translated/01-good.md 288 2026-12-11 09:49 course-translation/courses/_demo/course.yml 0 2026-12-11 09:49 course-translation/courses/_demo/00-raw/ 699 2026-12-11 09:49 course-translation/courses/_demo/00-raw/02-bad.html 1839 2026-12-11 09:49 course-translation/courses/_demo/00-raw/01-good.html 0 2026-12-11 09:49 course-translation/courses/_template/ 1540 2026-12-11 09:49 course-translation/courses/_template/course.yml 887 2026-12-11 09:47 course-translation/package.json 298 2026-12-11 09:47 course-translation/tsconfig.json --------- ------- 142078 34 files`

Checking whether regenerated files keep the same stored hash.

Testing a fresh extraction from the archive.

Request

`rm -rf /tmp/x && mkdir /tmp/x && cd /tmp/x && unzip -q /home/claude/course-translation-part2.zip && cd course-translation && PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci 2>&1 | tail -2 && npm run typecheck 2>&1 | tail -2 && npm run convert -- --course _demo 2>&1 | tail -2 && npm run validate -- --course _demo 2>&1 | grep -E "^(ok|x) |Checked"`

Response

`found 0 vulnerabilities > tsc --noEmit Converted 2 chapter(s) -> /tmp/x/course-translation/courses/_demo/01-source ok 01-good (0 error(s), 1 warning(s)) x 02-bad (9 error(s), 1 warning(s)) Checked 2 chapter(s), 1 failed.`

Presented 4 files

Part 2 ကို `course-translation-part2.zip` အဖြစ် ပြီးအောင်လုပ်ထားပါတယ်။ Scraper ကိုတော့ browser မရလို့ တကယ် run မကြည့်ရသေးပါဘူး။

**ထည့်ထားတာတွေ**

- `scrape`: Playwright နဲ့ page ကို render လုပ်ပြီး scroll၊ accordion/tab ကို expand လုပ်ကာ `00-raw` ထဲ HTML သိမ်းပြီး `01-source/*.md` ထုတ်ပေးပါတယ်။ ဒါကြောင့် AI tool တွေမမြင်နိုင်တဲ့ hidden content ကိုပါ ရပါတယ်။
- `convert`: raw HTML ကနေ browser မလိုဘဲ ပြန်ထုတ်ပေးပါတယ်။ `course.yml` selector ပြင်ရင် ဒါနဲ့ပဲ ပြန်ထုတ်လို့ရပါတယ်။
- `validate`: English source နဲ့ Burmese translation ကို structure နှိုင်းယှဉ်စစ်ပါတယ်။
- `status`: chapter တစ်ခုချင်းစီရဲ့ အခြေအနေကို ကြည့်ပါတယ်။

**Validator က ဘာတွေစစ်လဲ**

- code block (အရေအတွက်၊ language၊ content)၊ link၊ image URL၊ table shape၊ heading level
- ဘာသာပြန်ထွက်လာတာ ဖြတ်ပြတ်သွားတာ (truncation)
- AI preamble နဲ့ outer ` ```markdown ` fence
- Zawgyi အသုံးပြုထားခြင်း နဲ့ Burmese မပါတဲ့ စာတိုက်ရိုက်ကျန်ခဲ့ခြင်း
- Source page ပြောင်းသွားလို့ translation ဟောင်းဖြစ်နေခြင်း (`stale source_hash`)

**စမ်းထားတာ**

- Clean unzip ကနေ `npm ci`၊ typecheck နဲ့ offline demo ကို run ကြည့်ပါတယ်။ `_demo` ထဲမှာ `01-good` က pass ဖြစ်ပြီး `02-bad` က error ၉ ခု ပြပါတယ်။
- Zawgyi၊ untranslated၊ wrapped fence နဲ့ lenient code mode ကို edge case အနေနဲ့ စမ်းထားပါတယ်။
- `scrape.ts` ရဲ့ browser အပိုင်း (scroll၊ expand၊ discover) ကိုတော့ ဒီ sandbox မှာ Chromium မရလို့ live မစမ်းရသေးပါ။ ဖိုင်ထဲ ပါပေမယ့် အရင်ဆုံး chapter တစ်ခုတည်းနဲ့ စမ်းပါ။

bash

```bash
npm install && npm run setup:browser
npm run scrape -- --course <slug> --chapter 01-intro --headed
```

`01-source/01-intro.md` ကို ဖွင့်ကြည့်ပြီး code block၊ tab၊ folded content ပြည့်စုံမပြည့်စုံ စစ်ပါ။ မပြည့်စုံရင် `course.yml` ရဲ့ `selectors` ကိုပြင်ပြီး `npm run convert` နဲ့ ပြန်ထုတ်ပါ။ တခြား ကန့်သတ်ချက်တွေ (rendered Mermaid SVG source မယူနိုင်ခြင်း၊ `mmdc` syntax စစ်ခြင်း မပါသေးခြင်း) ကို README မှာ ရေးထားပါတယ်။

Part 3 မှာ Copilot instructions၊ prompt files (`/review-chapter` စတာတွေ)၊ AI Studio system instruction နဲ့ style guide ပါမယ်။ Part 3 စမယ့်အခါ scrape စမ်းတဲ့ရလဒ်ကို သိရရင် selector တွေကိုပါ ညှိပေးနိုင်ပါတယ်။

Files: course-translation-part2.zip, validate.ts, scrape.ts, README.md

Course translation part2

ZIP

Validate

Code·TS

Scrape

Code·TS

README

Document·MD

Part 3 ဆက်လုပ်ပေးပါ။ scrap ကိုစမ်း‌ဖို့က ဘယ်ကနေဘယ်လိုစရမှန်း မသိလို့ နောက်မှစမ်း‌ေတာ့မယ်။

> Next.js Course တုန်းက Instructions မှာ glossary ထဲမှာ MY လို့သတ်မှတ်ထားတဲ့ ဝေါဟာတွေကို ပထမအကြိမ် မှာပဲ `my(en)` ပုံစံဖော် ပြခိုင်းပြီး နောက်ပိုင်း မြန်မာလိုပဲ ပြခိုင်းတယ်။ အဲ့တာကို glossary ထဲမှာ MY လို့သတ်မှတ်ထားတဲ့ ဝေါဟာတွေကို အမြဲတမ်း `my(en)` ဖော်ပြစေချင်တယ် ဆိုပြီး ပြင်ချင်တယ်။

> Tech Section မှာ improvements & Change လုပ်ချင်တာရှိတယ်။ အဲ့တာတွေက Topic တစ်ခုကို ရှင်းပြတဲ့နေရာမှာ မူရင်း Chapter မှာပြောထားပြီးသား ရှု့ထောင့်နဲ့ မတူညီ ခြားနားတဲ့ ပုံစံကို ဖန်တီး အသုံးပြုစေချင်တယ်။ လက်တွေ့ဘ၀နှိုင်းယှဉ်ချက် ဆိုတဲ့ အပိုင်းကိုဖြုတ်မယ်။

**Translate လုပ်ဖို့ရည်ရွယ်ထားတဲ့ Courses နဲ့ Websites:**  
- [https://web.dev/learn](https://web.dev/learn)  
- [https://nextjs.org/learn/seo](https://nextjs.org/learn/seo)

Drafting the Copilot instructions, prompt files, and style guide.

Revising the glossary and tech-section rules.

Checking memory notes for the translation course rules.

Appending the new course-translation rules to the workflow file.

Planning the Copilot instructions and prompt files for Ember.

Adding a glossary check to the validator.

Writing the glossary check into the validator.

Writing the glossary check's demo terms and example translation.

Adding glossary-driven checks and system rules for the translation pipeline.

Defining the Tech Section rules and callout format.

Writing the validator rules for Tech Section callouts.

Writing the Copilot prompt files and wiring in the Tech Section checks.

Writing the review prompt file for chapter checks.

Writing the apply-fixes and finalize prompt files and the validator stage option.

Adding the prepare and finalize scripts for chapter prompts.

Writing the course instruction and glossary rules.

Writing the system instruction for the translation pipeline.

Writing the Tech Section angle rules and placement guidance.

Writing the glossary file and the validator's stage option.

Finalizing the stage option for the validator.

Defining the finalize stage's input and output rules.

Defining the stage option's pipeline behavior for the validator.

Setting the glossary check's error mode and demo files.

Writing the Tech Section checks into the validator.

[Plan to translate official courses (incl. an SEO course) into Burmese; Muse Ember 1.1 chores, AI Studio Playground translation, custom scraping scripts](/customize/memory)

Request

``cd /home/claude/course-translation && rm -rf courses/_demo/01-source courses/_demo/manifest.json courses/_demo/reports && mkdir -p config scripts/prepare scripts/finalize .github/instructions .github/prompts && python3 - <<'EOF' p='scripts/lib/config.ts' s=open(p).read() s=s.replace(""" minBurmeseRatio: number; // Myanmar letters / (Myanmar + Latin letters) in prose };""",""" minBurmeseRatio: number; // Myanmar letters / (Myanmar + Latin letters) in prose teachingCallout: string; // label of the teaching callout, e.g. "Tech Section" ('' = none) techSectionForbidden: string[]; // words that must not appear inside teaching callouts glossary: 'warn' | 'error' | 'off'; // MY terms must always be written as my(en) };""") s=s.replace(""" minBurmeseRatio: 0.25, }, } as const;""",""" minBurmeseRatio: 0.25, teachingCallout: '', techSectionForbidden: ['လက်တွေ့ဘဝ', 'နေ့စဉ်ဘဝ', 'real-life', 'real life', 'real-world', 'Laravel'], glossary: 'warn', }, } as const;""") s=s.replace(""" validation: { ...DEFAULTS.validation, ...(user.validation ?? {}) }, };""",""" validation: { ...DEFAULTS.validation, techSectionForbidden: [...DEFAULTS.validation.techSectionForbidden], ...(user.validation ?? {}), } as CourseConfig['validation'], };""") s=s.replace("""export function ensureDirs""","""export const CONFIG_DIR = path.join(ROOT, 'config'); export function ensureDirs""") open(p,'w').write(s) EOF cat > scripts/lib/glossary.ts <<'EOF' import fs from 'node:fs'; import path from 'node:path'; import { parse } from 'yaml'; import { CONFIG_DIR, courseDirs } from './config.js'; export interface GlossaryTerm { en: string; my?: string; // required when handling is MY handling: 'MY' | 'EN'; // MY = always write my(en); EN = keep English only note?: string; } export const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); function readTerms(file: string): GlossaryTerm[] { if (!fs.existsSync(file)) return []; // eslint-disable-next-line @typescript-eslint/no-explicit-any const data: any = parse(fs.readFileSync(file, 'utf8')) ?? {}; const out: GlossaryTerm[] = []; for (const t of data.terms ?? []) { const handling = String(t.handling ?? '').toUpperCase(); if (!t.en || (handling !== 'MY' && handling !== 'EN')) { throw new Error(`${file}: every term needs "en" and handling MY|EN (got ${JSON.stringify(t)})`); } if (handling === 'MY' && !t.my) throw new Error(`${file}: term "${t.en}" is MY but has no "my" value`); out.push({ en: String(t.en), my: t.my ? String(t.my) : undefined, handling, note: t.note }); } return out; } /** config/glossary.yml (global) + courses/<slug>/glossary.yml (course-specific, wins on the same "en"). */ export function loadGlossary(slug: string): GlossaryTerm[] { const merged = new Map<string, GlossaryTerm>(); for (const t of readTerms(path.join(CONFIG_DIR, 'glossary.yml'))) merged.set(t.en.toLowerCase(), t); for (const t of readTerms(path.join(courseDirs(slug).root, 'glossary.yml'))) merged.set(t.en.toLowerCase(), t); return [...merged.values()]; } /** Matches the English term (also simple plurals) as a whole word. */ export const termRegex = (en: string): RegExp => new RegExp(`(?<![A-Za-z])${escapeRe(en)}(?:s|es)?(?![A-Za-z])`, 'gi'); EOF cat > config/glossary.yml <<'EOF' # Global glossary (shared by every course). # Course-specific terms go to courses/<slug>/glossary.yml (same format, wins on the same "en"). # # handling: MY -> translate, and ALWAYS write it as my(en) on every occurrence # e.g. အထောက်အထားစိစစ်ခြင်း(Authentication) # handling: EN -> keep the English word only (no Burmese, no brackets) # # The entries below are EXAMPLES. Replace them with the glossary you already built for the Next.js course # (use the /convert-glossary prompt in Copilot Chat to convert it). terms: - en: Authentication my: အထောက်အထားစိစစ်ခြင်း handling: MY - en: Server Component handling: EN - en: Component handling: EN - en: Metadata handling: EN note: keep English, very common in SEO content EOF npx tsc --noEmit && echo typecheck-ok``

Response

`typecheck-ok`

Paused when your free usage ran out. Continue to pick up where Claude stopped.