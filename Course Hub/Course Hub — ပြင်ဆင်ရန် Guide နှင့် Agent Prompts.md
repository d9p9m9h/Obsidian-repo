# Course Hub — ပြင်ဆင်ရန် Guide နှင့် Agent Prompts

repo `d9p9m9h/course-hub-next.js` ကို ၂၀၂၆-၁၂-၀၅ မှာ စစ်ထားတာအပေါ် အခြေခံတယ်။

## ၁။ အကျဉ်းချုပ်

Scratch copy တစ်ခုမှာ အောက်က ပြင်ဆင်ချက်တွေ (lint ignore၊ မသုံးတဲ့ package ဖယ်၊ Next.js 16.5 နဲ့ eslint-config-next ညှိ) လုပ်ကြည့်တာ `npm run build` နဲ့ `npm run lint` နှစ်ခုလုံး အောင်တယ်။ ဒါပေမဲ့ sandbox က Google Fonts ကို မချိတ်နိုင်လို့ font ကို stub လုပ်ထားတာမို့ မင်းစက်မှာ `npm run dev` ဖွင့်ပြီး ဗမာစာ font ပေါ်မပေါ် တစ်ခါကြည့်ပါ။

နည်းလမ်း ၂ မျိုးရှိတယ်၊ ရောမလုပ်ပါနဲ့:

- **ကိုယ်တိုင်လုပ်မယ်** → အပိုင်း ၂ ကို အဆင့်ဆင့်လိုက်ပါ။
- **Agent ကိုလုပ်ခိုင်းမယ်** → အပိုင်း ၃ (Prompt A) နဲ့ ၄ (Prompt B) ကို copy ကူးပါ။ Prompt A က `npm` command တွေ run ရလို့ VS Code ထဲက agent နဲ့ သုံးပါ။ Prompt B က Markdown ဖိုင်ပြောင်းတာမို့ AI Studio မှာလည်း ရတယ်။ A ကို အရင်လုပ်ပြီးမှ B။

အမြဲလိုက်နာရန်: branch အသစ်တစ်ခုမှာ လုပ်ပါ။ AI Studio နဲ့ VS Code နှစ်နေရာမှာ တပြိုင်နက် မပြင်ပါနဲ့။

## ၂။ ကိုယ်တိုင်ပြင်ရန် Guide

Command တွေက Git Bash / macOS / Linux terminal အတွက်ပါ။ Windows မှာ VS Code terminal ကို **Git Bash** ရွေးပါ (PowerShell မှာ `grep`၊ `mkdir -p` မရဘူး)။

### အဆင့် ၀ — Branch ခွဲ

```bash
git switch -c chore/cleanup
```

### အဆင့် ၁ — `npm run lint` crash ဖြစ်တာ ပြင်

`eslint.config.mjs` ထဲက `globalIgnores` ကို ဒီလိုပြင်:

```js
globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/**']),
```

စစ်ရန်: `npm run lint` က error မပါဘဲ ပြီးရမယ်။ ဘာကြောင့်လဲဆို `public/vendor/mermaid.min.js` က 5.5MB ရှိလို့ ESLint memory ကုန်တာပါ။

### အဆင့် ၂ — မသုံးတဲ့ package တွေ ဖယ်

```bash
npm uninstall @google/genai firebase-tools @hookform/resolvers motion autoprefixer
```

ပြီးရင်:

- `postcss.config.mjs` ထဲက `autoprefixer: {},` လိုင်းကို ဖျက်ပါ (Tailwind v4 မှာ မလိုတော့ဘူး)။
- `metadata.json` ထဲက `majorCapabilities` ကို `[]` ပြောင်းပါ (Gemini API မသုံးဘူးလို့ ကြေညာဖို့)။

`src` ထဲမှာ ဒီ package တွေကို import မလုပ်ထားတာ စစ်ပြီးသားပါ။

### အဆင့် ၃ — Next.js 16 ကို တင်

```bash
npm install next@latest eslint-config-next@latest
npm run build
```

Scratch မှာ Next.js 16.5.0 နဲ့ build/lint အောင်တယ်။ Build မှာ `loader.ts` နဲ့ပတ်သက်တဲ့ Turbopack warning တစ်ခု ပေါ်မယ် (`Dynamic filesystem access causes tracing of the whole project`)။ Site အလုပ်လုပ်တာ မထိခိုက်ပါဘူး၊ Prompt A က ဒါကိုပါ ပြင်ခိုင်းထားတယ်။ AI Studio က Next 15 ကို pin ထားတာမို့ AI Studio ကို sync ပြန်ရင် `package.json` version ပြန်ကျသွားမလား မသိဘူး၊ sync လုပ်ပြီးတိုင်း စစ်ပါ။

### အဆင့် ၄ — Lockfile တစ်မျိုးတည်း

README က npm သုံးတာမို့:

```bash
git rm bun.lock
npm install
git add package-lock.json
```

Bun သုံးချင်ရင် ပြောင်းပြန်လုပ်ပါ။ ဘာပဲရွေးရွေး lockfile တစ်ခုပဲထားပါ၊ Vercel က lockfile ကြည့်ပြီး package manager ရွေးတယ်။

### အဆင့် ၅ — မလိုတဲ့ဖိုင် ရှင်း

```bash
git rm 00-Introduction.md
git rm --cached tsconfig.tsbuildinfo
echo '*.tsbuildinfo' >> .gitignore
```

`00-Introduction.md` က root ထဲ ရောက်နေတဲ့ draft ဖိုင်၊ `content/courses/nextjs-app-router/00-introduction.md` ရှိပြီးသားမို့ ဖျက်လို့ရတယ်။

### အဆင့် ၆ — မူရင်း .md တွေကို public ကနေ ဖယ်

`public/` ထဲက ဖိုင်တိုင်းကို site ပေါ်က URL နဲ့ ဖွင့်ကြည့်လို့ရတယ်။ အရင် ဘာမှ မကိုးကားထားတာ စစ်ပါ:

```bash
grep -rn 'assets/aistudio' src content README.md docs
```

ဘာမှမထွက်ရင် ဆက်လုပ်ပါ:

```bash
mkdir -p sources/aistudio
git mv public/assets/aistudio/*.md sources/aistudio/
echo 'sources/' >> .prettierignore
```

ကျန်တဲ့ png ဖိုင်တွေ ဘယ်မှာသုံးလဲ မသိလို့ မထိထားဘူး။ Site ကို public လုပ်မယ်ဆိုရင် Next.js Learn ရဲ့ ဘာသာပြန်/ပြန်လည်ဖြန့်ဝေခွင့် license ကို တစ်ခါစစ်ပါ (ငါ မစစ်ရသေးဘူး)။

### အဆင့် ၇ — ပုံတွေကို local ဆွဲ + logo ဖျက်

Hotlink လုပ်ထားတဲ့ ပုံ ၃၆ ပုံက nextjs.org / Vercel ဘက်က URL ပြောင်းရင် ပျက်မယ်။ ပေးထားတဲ့ `localize-images.mjs` ဖိုင်ကို `scripts/` folder ထဲ ထည့်ပြီး:

```bash
node scripts/localize-images.mjs --dry   # ဘာမှမပြောင်းဘဲ ကြိုကြည့်
node scripts/localize-images.mjs         # တကယ်လုပ်
git add public/course-assets content
```

ဒီ script က ပုံ ၃၆ ပုံကို `public/course-assets/nextjs-app-router/` ထဲ ဒေါင်းလုဒ်ဆွဲပြီး Markdown ထဲက လင့်ခ်တွေကို ပြောင်းပေးတယ်၊ alt မရှိတဲ့ logo SVG ၈ ခုကိုလည်း ဖျက်ပေးတယ်။ ပုံအားလုံးက dark theme ပုံ (`learn/dark/...`) ဖြစ်လို့ light theme မှာ အနက်ရောင်နောက်ခံပုံတွေ ပေါ်မယ် (အရင်ကလည်း အတူတူပဲ)။ Run ပြီး `git diff --stat` နဲ့ ဘာတွေပြောင်းလဲ ကြည့်ပါ။

### အဆင့် ၈ — အခန်း ၁၅၊ ၁၆ ထည့်

ဘာသာပြန်ပြီးသားဖိုင်တွေက `sources/aistudio/15-Adding-Metadata_*.md` နဲ့ `16-Next-Steps_*.md` ဖြစ်တယ်။ ဘာသာပြန်စရာမလိုဘူး၊ site ရဲ့ format အတိုင်း ပြောင်းရုံပဲ:

1. `content/courses/nextjs-app-router/15-adding-metadata.md` နဲ့ `16-next-steps.md` အဖြစ် ကူးပါ။
2. ထိပ်က frontmatter ကို `title`၊ `summary`၊ `minutes`၊ `objectives` (list) ၄ ခုပဲ ကျန်အောင်ပြင်ပါ (`chapter`၊ `title_my`၊ `source`၊ `type`၊ `status`၊ `glossary` ကို ဖျက်)။ နမူနာအတွက် `14-adding-authentication.md` ထိပ်ကို ကြည့်ပါ။
3. အခန်း ၁၄ မှာ H1 (`# ...`) မပါလို့ ဖိုင်ထဲက H1 ကို ဖျက်ပြီး ပထမလိုင်းကို `[မူရင်း Next.js Learn အခန်း 15](...)` ပုံစံပြောင်းပါ။

အလွယ်ဆုံးက Prompt B ကို agent ကို ပေးတာပါ။

### အဆင့် ၉ — `ဒီအခန်းမှာ...` အပိုင်း (ရွေးချယ်စရာ)

အခန်း ၀၂–၁၄ မှာ မူရင်းရဲ့ topic card တွေက စာပိုဒ်ချည်း ကျန်နေတယ် (`ဒီအခန်းမှာ...` / `လေ့လာမယ့် ခေါင်းစဉ်များ` အောက်မှာ)။ အလုပ်မလုပ်တာ မဟုတ်ပါဘူး၊ bullet list ပြောင်းရင် ဖတ်ရပိုလွယ်မယ်။ ၁၃ ခန်းလုံး လက်နဲ့လုပ်ရတာ ကြာလို့ Prompt B ထဲ ထည့်ပေးထားတယ်။

### အဆင့် ၁၀ — စစ်ပြီး commit

```bash
npm run lint && npm run build
npm run dev   # /courses/nextjs-app-router ကို browser မှာဖွင့်၊ ပုံတွေနဲ့ ဗမာ font ကြည့်
git add -A
git commit -m 'chore: clean up deps, lint config and course assets'
git push -u origin chore/cleanup
```

Vercel က branch အတွက် Preview URL ပေးမယ်။ ကောင်းရင် `main` ကို merge ပါ။ Commit ကို ခွဲချင်ရင် အဆင့် ၁–၆ တစ်ခု (`chore:`)၊ ၇–၉ တစ်ခု (`feat(content):`) ခွဲပါ။

## ၃။ Prompt A — Technical cleanup (VS Code agent)

```plain
You are working in the Course Hub repository (Next.js App Router, Tailwind v4, shadcn/ui, Markdown courses under content/courses). Read AGENTS.md and README.md first. Work on a new branch named chore/cleanup. Make the following changes, one logical commit each (Conventional Commits), and run `npm run lint && npm run build` after the last one. Do not change any course content in this task.

1. ESLint: add 'public/**' to globalIgnores in eslint.config.mjs. Reason: `npm run lint` currently runs out of memory because it scans public/vendor/mermaid.min.js (5.5 MB).
2. Dependencies: remove packages that no file under src/ imports: @google/genai, firebase-tools, @hookform/resolvers, motion, autoprefixer (also remove the autoprefixer entry from postcss.config.mjs; Tailwind v4 does not need it). First grep src/ to confirm each package is unused; if any is used, keep it and tell me. In metadata.json set majorCapabilities to []. This project must have no Firebase, no Gemini API and no auth in V1.
3. Versions: upgrade to the latest stable Next.js and the matching eslint-config-next (they must be the same major version). Keep React 19 and TypeScript strict. Fix any breaking changes (params and searchParams are Promises; middleware.ts is now proxy.ts; a custom webpack config is not allowed with Turbopack).
4. Lockfile: the README uses npm, so delete bun.lock and commit package-lock.json. Only one lockfile may exist.
5. Housekeeping: delete the stray root file 00-Introduction.md; stop tracking tsconfig.tsbuildinfo (git rm --cached) and add *.tsbuildinfo to .gitignore; move public/assets/aistudio/*.md (original source files that are currently publicly downloadable) to sources/aistudio/ after confirming nothing in src/, content/, README.md or docs/ references them, and add sources/ to .prettierignore.
6. Build warning: the Next.js build warns 'Dynamic filesystem access causes tracing of the whole project' at src/lib/content/loader.ts (the path.join(process.cwd(), chapterMeta.relativePath) line). Fix it without changing behavior: resolve all content paths from one constant CONTENT_ROOT (path.join(process.cwd(), 'content', 'courses')) and join only known file names to it. If the warning remains, use the documented Next.js/Turbopack way to mark that access as intentional, and explain what you chose.
7. Keep every page statically generated. Show the final `next build` route table and confirm all /courses/... routes are SSG.
8. Update README.md and AGENTS.md so they match reality (Node >= 20.9, npm, Next.js major version, where sources live, how to run lint and build).

At the end, list every file you changed and any assumption you made. If anything is unclear or risky, stop and ask me instead of guessing.
```

## ၄။ Prompt B — Course content (AI Studio သို့ VS Code agent)

```plain
You are working in the Course Hub repository. Read AGENTS.md and README.md first, and use content/courses/nextjs-app-router/14-adding-authentication.md as the style reference for a finished chapter (frontmatter, callouts, code block titles). Work on a new branch named feat/course-ch15-16. Never invent or add course content: only convert and tidy what already exists.

Task 1 - Add the two missing chapters. The Burmese translations already exist in sources/aistudio/ (or public/assets/aistudio/ if it has not been moved yet): 15-Adding-Metadata_*.md and 16-Next-Steps_*.md. Convert them into content/courses/nextjs-app-router/15-adding-metadata.md and 16-next-steps.md:
- Replace the old frontmatter with exactly: title, summary (one or two Burmese sentences taken from the chapter), minutes (estimate from length, same scale as the other chapters), objectives (3-4 items taken from the chapter's own learning-goals section).
- Remove the leading H1 heading (the other chapters have none) and change the first line to the same '[မူရင်း Next.js Learn အခန်း N](url)' link format used in chapter 14.
- Keep callouts in the existing syntax (> [!teaching], > [!question]-, > [!tip]) and give code blocks a title='path' meta where the original names a file.
- Download nothing. If the chapters use images from nextjs.org, leave them and list them for me.

Task 2 - Tidy the intro block. In chapters 02 to 14 the translated topic cards were left as separate plain paragraphs under 'ဒီအခန်းမှာ...' and 'လေ့လာမယ့် ခေါင်းစဉ်များ'. Turn each group into a short bullet list under the same two lines, keeping the wording exactly (do not rephrase or translate again). Remove empty-alt logo images pointing to nextjs.org/_next/static if any remain.

Task 3 - Verify. Run `npm run build` and confirm the course now has 17 lessons (00-16) as SSG routes, that /search-index.json contains chapters 15 and 16, and that no raw [!...] marker is left unrendered in the built HTML of the two new chapters.

Commit per task (feat(content): ... / chore(content): ...). At the end, list the files you changed and anything you were unsure about. If a source file is missing or malformed, stop and tell me.
```

## ၅။ ပြီးပြီဆိုတဲ့ Checklist

- [ ] `npm run lint` crash မဖြစ်ဘဲ ပြီးတယ်
- [ ] `npm run build` ပြီးပြီး route table မှာ `/courses/...` အားလုံး ● (SSG)
- [ ] Lesson ၁၇ ခု (00–16) ရှိတယ်
- [ ] Browser Network tab မှာ nextjs.org ကို ပုံတောင်းတာ မရှိတော့ဘူး
- [ ] ဗမာစာ font ပေါ်တယ်
- [ ] `public/` ထဲမှာ မူရင်း `.md` ဖိုင် မရှိတော့ဘူး
- [ ] Lockfile တစ်ခုတည်းရှိတယ်
- [ ] Vercel Preview URL မှာ အလုပ်လုပ်တာ စစ်ပြီး main ကို merge
