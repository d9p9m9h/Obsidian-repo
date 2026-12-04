# Course Hub — Google AI Studio Build Pack (Next.js version)

ကိုယ်ပိုင် Course စုစည်းရာ Site တစ်ခုကို Google AI Studio (Build mode) မှာ **Next.js (App Router)** နဲ့ စတင်ဖန်တီးပြီး GitHub → VS Code → Vercel နဲ့ ဆက်လုပ်ဖို့ ပြင်ဆင်ထားတဲ့ အစုံအလင်။ အရင် React + Vite version ကနေ ပြောင်းထားတာဖြစ်ပြီး Content format (Markdown + JSON) ကတော့ မပြောင်းဘူး။ အပိုင်း ၅ ပိုင်း: (၁) ဆုံးဖြတ်ချက်များ၊ (၂) Workflow၊ (၃) Instructions၊ (၄) ပထမဆုံး Prompt၊ (၅) Sources (Content format, နမူနာ Course, Course ရေးခိုင်းမယ့် Prompt, နောက်ပိုင်း Database အဆင့်)။

## ၁။ အရင်သိထားသင့်တဲ့ ဆုံးဖြတ်ချက် ၃ ချက်

1. **Framework: Next.js (App Router) ကို သုံးမယ်။** Google ရဲ့ AI Studio announcement အရ React၊ Angular အပြင် Next.js ကို out of the box support လုပ်ပြီး Settings panel မှာ framework ရွေးလို့ရတယ် (မင်းကိုယ်တိုင် အတည်ပြုထားတာနဲ့ ကိုက်ညီတယ်)။ Course Hub ရဲ့ design က Next.js Learn ပုံစံဖြစ်ပြီး Vercel နဲ့လည်း native ကိုက်လို့ ဒီအပြောင်းက သင့်တော်တယ်။ Content က framework နဲ့ မသက်ဆိုင်တဲ့ Markdown + JSON ဖိုင်တွေမို့ Content ကို ထိစရာမလိုဘူး။
2. **Static-first: Page အားလုံးကို build time မှာ ကြိုထုတ်မယ် (SSG)၊ Runtime server logic မသုံးဘူး။** Next.js မှာ server ပါပေမဲ့ V1 က runtime logic မလိုဘူး။ ဒါကြောင့် `generateStaticParams` နဲ့ Course/Lesson route အားလုံးကို ကြိုထုတ်ပြီး AI Studio ရဲ့ Firebase / Auth / Gemini API ကို ပိတ်ထားမယ်။ `output: 'export'` ကိုတော့ မသုံးဘူး၊ ဘာကြောင့်လဲဆို Phase 2 မှာ Route Handler (API) ထည့်တဲ့အခါ config ပြန်မပြောင်းရအောင်ပါ။ (GitHub Pages လို static host သီးသန့်သုံးမယ်ဆိုရင်တော့ `output: 'export'` ဖွင့်လို့ရတယ်၊ ဒါပေမဲ့ Phase 2 API မရတော့ဘူး။)
3. **Database က Version 1 မှာ မလိုသေးဘူး၊ ပြီးတော့ SQLite file ကို Vercel မှာ မသုံးရဘူး။** Course တွေက ပုံမှန် Content ဖြစ်လို့ Git ထဲမှာ ဖိုင်အဖြစ်သိမ်းတာ ပိုကောင်းတယ် (version history ရတယ်၊ Obsidian လို Markdown ပဲ)။ Progress ကို browser localStorage နဲ့ စမယ်။ Vercel ရဲ့ serverless environment မှာ filesystem က ယာယီသာဖြစ်လို့ SQLite ဖိုင်ထဲ ရေးထားတာ မသိမ်းထားနိုင်ဘူး။ Device အကုန်မှာ Progress ညှိချင်တဲ့အခါ **Neon (PostgreSQL)** ကို Phase 2 အနေနဲ့ ထည့်မယ် (အပိုင်း ၅ဃ)။ Next.js ဖြစ်သွားလို့ Phase 2 API ကို Vercel Functions သပ်သပ်မလိုတော့ဘဲ Next.js Route Handlers နဲ့ project တစ်ခုတည်းထဲမှာ ရေးလို့ရမယ်။ SQLite လို အတွေ့အကြုံ လိုချင်ရင် Turso ကလည်း ရွေးချယ်စရာပါ။

### Vite version နဲ့ ကွာခြားချက် (အကျဉ်း)

- **Content loading:** `import.meta.glob` အစား Server Component ထဲမှာ Node `fs` နဲ့ build time မှာ ဖတ်မယ်။ Node ပေါ်မှာ run တာမို့ `gray-matter` ကို သုံးလို့ရပြီ။ Frontmatter / `course.json` / quiz JSON ကို `zod` နဲ့ စစ်မယ်။
- **Routing:** React Router အစား App Router (`src/app/...`)။ Page တိုင်းက `generateStaticParams` နဲ့ ကြိုထုတ်ထားတယ်။
- **Server / Client ခွဲခြားမှု:** Component တွေက Server Component ဖြစ်တာ default၊ interactivity လိုတဲ့ အပိုင်းလေးတွေပဲ `"use client"`။ Code ဖတ်လေ့လာရာမှာ ဒီ ခွဲခြားမှုက အရေးကြီးတဲ့ သင်ခန်းစာဖြစ်လို့ CODE_TOUR မှာ ရှင်းပြခိုင်းထားတယ်။
- **Search:** Build time မှာ `/search-index.json` ကို static route အဖြစ်ထုတ်ပြီး Command palette ဖွင့်ချိန် ပထမဆုံးတစ်ခါပဲ fetch လုပ်မယ်။
- **Deploy:** `vercel.json` SPA rewrite မလိုတော့ဘူး။ Vercel က Next.js ကို auto-detect လုပ်တယ်။
- **Theme:** `next-themes` (shadcn/ui ရဲ့ အကြံပြု ပုံစံ)၊ Tailwind v4 (CSS-first config)။
- **ဗမာစာ Content:** `next/font` နဲ့ Noto Sans Myanmar၊ line-height ပိုကျယ်ကျယ်၊ `course.json` ထဲ `language` field (ရွေးချယ်စရာ) အသစ်ထည့်ထားတယ်။
- **AGENTS.md:** VS Code ထဲက AI agent တွေ (နောက်ပိုင်း feature ထပ်ထည့်ရင်) အတူတူ စည်းမျဉ်းလိုက်နာအောင် ဖိုင်တိုတစ်ခု ထုတ်ခိုင်းထားတယ်။

## ၂။ Workflow

**AI Studio ⇄ GitHub ⇄ VS Code → Vercel**

AI Studio ရဲ့ GitHub sync က two-way (AI Studio က repo ကို push လုပ်လို့ရသလို VS Code မှာ ပြင်ထားတာကိုလည်း AI Studio ထဲပြန် pull လုပ်လို့ရ) ဖြစ်တယ်။

**Model:** Gemini 4 Hydrogen ကို Build mode ရဲ့ model ရွေးကွက်မှာ ရွေးပါ။ Instructions နဲ့ Prompt တွေက model တစ်ခုတည်းကို မမှီခိုဘူး။ Output မကောင်းရင် Prompt တစ်ခုလုံးကို ပြန်မရေးဘဲ Page/Feature တစ်ခုချင်းစီကို ပြင်ခိုင်းပါ။

1. AI Studio Build mode ရဲ့ **Settings panel မှာ Framework ကို Next.js ရွေးပါ** (ပထမ Prompt မပို့ခင်၊ ပိုပြီးလုံခြုံအောင် Prompt ရဲ့ ပထမစာကြောင်းမှာလည်း Next.js လို့ ပါပြီးသား)။ ပြီးမှ အပိုင်း ၃ ရဲ့ Instructions နဲ့ အပိုင်း ၄ ရဲ့ Prompt ကို သုံးပြီး ပထမ version ထုတ်မယ်။ Preview မှာ စစ်မယ်။
2. Settings ထဲက GitHub tab မှာ `course-hub` ဆိုတဲ့ repo အသစ်တစ်ခုနဲ့ ချိတ်မယ်။ (Private repo နဲ့ စပါ။)
3. VS Code မှာ `git clone` လုပ်ပြီး `npm install` → `npm run dev`။ (Next.js ရဲ့ လက်ရှိ version က Node.js 20.9 နဲ့အထက် လိုတယ်၊ `node -v` နဲ့ အရင်စစ်ပါ။)
4. **အလုပ်လုပ်နည်းစည်းကမ်း:** Feature တစ်ခုစီကို branch (`feat/search`, `feat/quiz`) နဲ့လုပ်၊ Conventional Commits သုံးပြီး commit (`feat: add quiz block`)၊ `main` ကို အမြဲ deploy လုပ်လို့ရတဲ့ အခြေအနေထား။ `main` ကို merge မလုပ်ခင် `npm run build` ကို local မှာ တစ်ခါ run ပါ (build ကျရင် Vercel မှာလည်း ကျမယ်၊ Content ဖိုင် မှားနေရင်လည်း ဒီမှာ ဖမ်းမိမယ်)။ AI Studio နဲ့ VS Code နှစ်နေရာလုံးမှာ တပြိုင်နက် မပြင်ပါနဲ့ (conflict ဖြစ်တတ်တယ်)။ တစ်နေရာမှာ ပြီးမှ sync လုပ်ပါ။
5. Vercel မှာ GitHub repo ကို Import လုပ်မယ်။ Framework Preset: **Next.js** (auto-detect လုပ်ပေးတယ်)၊ Build Command နဲ့ Output Directory ကို default အတိုင်းထားပါ (override မလုပ်ပါနဲ့)၊ `vercel.json` မလိုဘူး။ `main` ကို push တိုင်း Production deploy၊ တခြား branch တွေက Preview URL ရတယ်။
6. **Course အသစ်ထည့်ပုံ:** `content/courses/<slug>/` folder အသစ်ဆောက်၊ ဖိုင်တွေထည့်၊ `npm run build` နဲ့ စစ်၊ commit၊ push။ ၁-၂ မိနစ်လောက်အတွင်း site မှာ ပေါ်လာမယ်။ Code ကို ထိစရာမလိုဘူး။ (Content က build time မှာ ဖတ်တာမို့ push လုပ်မှ deploy အသစ် ထွက်တာဖြစ်တယ်။ `npm run dev` မှာတော့ ဖိုင်သိမ်းပြီး refresh လုပ်ရုံနဲ့ တွေ့ရမယ်။)

## ၃။ Instructions (AI Studio ကို အမြဲလိုက်နာခိုင်းမယ့် စည်းမျဉ်း)

Build mode မှာ System instructions ကွက်ရှိရင် အဲဒီထဲမှာ ထည့်ပါ။ မရှိရင် ပထမ Prompt ရဲ့ အစမှာ ထည့်ပါ။

Code ကို မင်းကိုယ်တိုင် ဖတ်လို့လွယ်အောင် အချက် ၁၀ မှာ ရေးထားပါတယ်: ရှင်းတဲ့ code နဲ့ "ဘာကြောင့်" ကို ရှင်းပြတဲ့ comment ပါမယ်၊ UI အားလုံးကို Tailwind + shadcn/ui နဲ့ပဲ ရေးမယ် (custom CSS မရှုပ်စေရန်)၊ `docs/CODE_TOUR.md` ဆိုတဲ့ လမ်းညွှန်ဖိုင်လည်း ထုတ်ပေးမယ်။ `components.json` ပါလို့ VS Code ထဲက `npx shadcn@latest add <component>` နဲ့ Component ထပ်ထည့်လို့ရမယ်။

```plain
You are a senior full-stack engineer building "Course Hub": a personal, self-paced learning site (in the style of Next.js Learn) that hosts many courses written as Markdown files.

Principles
1. Content is data. Courses live as plain files in /content/courses/<slug>/ at the repository root (Markdown + JSON). Adding a course must never require changing application code.
2. Static-first Next.js. Use the latest stable Next.js with the App Router, React 19 and TypeScript (strict), in a src/ directory with the "@/*" import alias (Node.js 20.9+; set "engines" in package.json). Every course and lesson page must be generated at build time: use generateStaticParams together with `export const dynamicParams = false`, and never call request-time APIs (cookies(), headers(), searchParams, draftMode()) in pages or layouts. In current Next.js `params` is a Promise, so always await it. Do NOT add a custom Node/Express server, Firebase, Firestore, authentication, or any Gemini API call. Keep next.config.ts minimal and Vercel-compatible: no standalone/Docker/Cloud Run settings and no `output: "export"` (Route Handlers will be added in a later phase).
3. Stack: Tailwind CSS (current stable version supported by shadcn/ui, CSS-first config, no tailwind.config file), shadcn/ui with Radix primitives, lucide-react icons, @tailwindcss/typography, next-themes (dark mode), next/font. Markdown: react-markdown (rendered inside a Server Component), remark-gfm, rehype-slug, and server-side syntax highlighting with shiki (for example through rehype-pretty-code) so highlighting ships no client JavaScript. Frontmatter: gray-matter. Validation: zod. Search: MiniSearch.
4. Content layer: src/lib/content/ (every file starts with `import "server-only"`) reads files with Node fs at build time and exposes getAllCourses(), getCourse(slug), getChapter(courseSlug, chapterSlug) and getSearchDocuments(), memoized with React cache(). Validate course.json, chapter frontmatter and quiz JSON with zod. If a file is malformed, throw an Error whose message names the exact file path and the problem, so the build fails loudly instead of publishing broken content. Never invent course content.
5. Server vs client. Server Components by default. Add "use client" only to small leaf components that need state, effects or browser APIs (settings/theme menu, quiz card, copy button, solution toggle, table-of-contents scroll-spy, reading progress bar, command palette, mobile sidebar drawer, progress indicators, mark-complete button, home search/filter). Pass only plain serializable props from server to client components.
6. Search index: a static Route Handler at src/app/search-index.json/route.ts with `export const dynamic = "force-static"` returns the search documents (course titles, chapter titles, headings). The command palette fetches it lazily the first time it opens. This is the only runtime fetch in the app.
7. Put all persistence behind one small module, src/lib/storage/, exposing an interface (getProgress, setChapterComplete, getLastVisited, setLastVisited, saveQuizResult, exportAll, importAll, subscribe). Implement it with localStorage now (wrapped in try/catch because storage can be unavailable) so it can be swapped for an API/database later without touching UI code. Never read localStorage during render: expose it to components through a useSyncExternalStore-based hook with a server snapshot, so there are no hydration mismatches.
8. Accessibility: semantic HTML, keyboard navigation, visible focus, WCAG AA contrast, respect prefers-reduced-motion and prefers-color-scheme.
9. Mobile-first and responsive. Reading column about 65ch wide. Support Burmese content: load Noto Sans Myanmar with next/font next to the Latin font, use a generous line-height (about 1.8) for content marked lang="my", and set the lang attribute of the lesson article from the optional `language` field of course.json (default "en").
10. Readable code is a top priority because the owner will read and learn from it. Prefer simple, explicit code over clever tricks. Use descriptive names, one component per file with typed props, small single-purpose functions (keep files under about 120 lines), no `any`, and a short comment explaining WHY at every non-obvious decision (especially every place where you choose a Server vs Client component). Styling rule: build ALL UI with Tailwind utility classes and shadcn/ui components (Button, Card, Badge, Input, Command, Tabs, Sheet, Progress, ScrollArea, Tooltip, DropdownMenu, Collapsible, Alert, Sonner). Do not write custom CSS files or inline style objects; the only CSS file is src/app/globals.css with Tailwind directives and the shadcn theme variables (light and dark). Provide a cn() helper (clsx + tailwind-merge) in src/lib/utils.ts, keep shadcn components in src/components/ui/, and include components.json so more can be added with `npx shadcn@latest add <component>`.
11. Also generate: .gitignore, .env.example (empty is fine), ESLint (flat config with eslint-config-next) and Prettier (with prettier-plugin-tailwindcss) config, npm scripts "dev", "build", "start", "lint" (eslint .) and "format", README.md (how to run, how to add a course), AGENTS.md (at most 30 lines: the content contract and these principles, for AI coding agents), and docs/CODE_TOUR.md (a beginner-friendly tour: folder structure, data flow from content files to rendered page, which components are Server vs Client and why, and where to change theme colors, Markdown block types and storage). No vercel.json is needed.
12. When unsure, choose the simplest option and state the assumption briefly in your reply.
```

## ၄။ ပထမဆုံး Prompt

````plain
Build "Course Hub" with Next.js (App Router, selected as the framework in AI Studio settings), following the instructions above.

CONTENT CONTRACT (the app must implement exactly this)
- Folder: content/courses/<course-slug>/
  - course.json  (fields: title, description, level [beginner|intermediate|advanced], estimatedHours, tags[], goal, project, prerequisites[], updatedAt, status [published|draft], language [optional: "en" (default) | "my"])
  - one Markdown file per chapter, ordered by numeric filename prefix, e.g. 01-getting-started.md, 02-routing.md. The chapter slug is the filename without the numeric prefix and extension (getting-started). Duplicate slugs in one course are an error.
  - chapter frontmatter: title, summary, minutes, objectives[]
  - images (optional): stored in public/course-assets/<course-slug>/ and referenced in Markdown with an absolute path such as /course-assets/<course-slug>/diagram.png; render them with a plain lazy-loaded <img>.
- Only status=published courses are shown anywhere (pages, search, sitemap). Draft courses are not validated beyond course.json.
- Custom Markdown blocks (implement them as small, commented remark/rehype plugins plus React components in src/lib/markdown/ and src/components/markdown/):
  1. Callouts using GitHub alert syntax: > [!NOTE], > [!TIP], > [!WARNING], > [!EXERCISE], > [!SOLUTION]. (EXERCISE and SOLUTION are not built-in GitHub types, so write a small custom remark plugin.) SOLUTION is collapsed by default with a "Show solution" toggle.
  2. Quiz: a fenced code block with language `quiz` containing JSON: {"question": string, "options": string[], "answer": number, "explanation": string}. Validate it with zod (an invalid quiz shows an inline error naming the chapter file). Render it as an interactive multiple-choice card with instant feedback and the explanation. Identify each quiz by its index within the chapter and remember the result in storage.
  3. Code blocks may have a title: ```tsx title="app/page.tsx". Show the title as a header bar with a Copy button.

PAGES (App Router, all statically generated at build time)
- src/app/page.tsx  Home: grid of course cards (title, description, level, tags, chapter count, estimated time, progress bar). Search box and tag filter.
- src/app/courses/[slug]/page.tsx  Course overview: goal, final project, prerequisites, chapter list with completion checkmarks, and a Start/Continue button that resumes at the last visited chapter.
- src/app/courses/[slug]/[chapter]/page.tsx  Lesson page. Desktop: 3 columns (chapter sidebar | content | "On this page" table of contents with scroll-spy). Mobile: sidebar becomes a drawer (Sheet). Bottom: Previous / Next buttons and a "Mark as complete" button. Build the table of contents on the server from the Markdown headings, using github-slugger so the ids match rehype-slug.
- generateMetadata on every page (title and description from the content), so browser tabs and shared links show proper titles.
- src/app/not-found.tsx (404 page), src/app/error.tsx (shows the error message, which names the broken content file), src/app/search-index.json/route.ts (static).

FEATURES
- Progress per chapter, last-visited chapter, and quiz results stored via src/lib/storage/ (see the instructions: no localStorage reads during render).
- Settings menu with dark/light/system theme (next-themes), plus Export progress / Import progress as a JSON file (backup).
- Command palette (Ctrl/Cmd+K) searching course titles, chapter titles and headings, using MiniSearch over /search-index.json (fetched lazily on first open).
- Reading-time estimate and a reading progress bar on lesson pages.
- Include the sample course from the SOURCES section so the app works on day one.

DESIGN
- Clean, calm documentation look similar to Next.js Learn: generous whitespace, strong typographic hierarchy, one accent color, subtle borders, no heavy gradients. Build every screen with shadcn/ui components and Tailwind utility classes only (see the instructions); no custom CSS.

DEFINITION OF DONE
- `npm run build` succeeds with zero TypeScript and ESLint errors, and the build output shows every course and lesson route as statically generated.
- Adding a new folder under content/courses with valid files makes a new course appear with no code change (after a rebuild; instantly in `npm run dev`).
- A deliberately malformed content file makes the build fail with a message that names the file.
- README documents the content contract and the "add a course" steps, and docs/CODE_TOUR.md explains the folder structure, the content-to-page data flow, the Server vs Client split, and where to change theme colors, Markdown blocks and storage.
- In your final reply, list the files you created and any assumptions you made.
````

## ၅။ Sources

### ၅က။ Content format အကျဉ်း

အပိုင်း ၄ ရဲ့ CONTENT CONTRACT ပါပဲ။ Obsidian ထဲက ရှိပြီးသား Note တွေကို ပြောင်းချင်ရင် Markdown ဖိုင်ကို ကူးထည့်ပြီး frontmatter ထည့်ပါ။ `[[wikilink]]` တွေကို ပုံမှန် Markdown link ပြောင်းဖို့လိုမယ် (Site က wikilink ကို မသိဘူး)။ ဗမာလို ရေးတဲ့ Course ဆိုရင် `course.json` ထဲ `"language": "my"` ထည့်ပါ (Code၊ command၊ ဖိုင်နာမည်တွေကတော့ English အတိုင်းထားပါ)။

### ၅ခ။ နမူနာ Course (Prompt ထဲမှာ ထည့်ပေးရမယ့် ဖိုင်များ)

`content/courses/sample-git-basics/course.json`

```json
{
  "title": "Git Basics",
  "description": "Learn the everyday Git workflow by building a small project history.",
  "level": "beginner",
  "estimatedHours": 2,
  "tags": ["git", "tools"],
  "goal": "By the end you can create a repo, commit, branch, and push to GitHub.",
  "project": "A notes repo with a clean commit history.",
  "prerequisites": ["Comfortable using a terminal"],
  "updatedAt": "2026-12-04",
  "status": "published",
  "language": "en"
}
```

`content/courses/sample-git-basics/01-your-first-commit.md`

````markdown
---
title: Your first commit
summary: Create a repository and save your first snapshot.
minutes: 10
objectives:
  - Initialize a repository
  - Stage and commit a file
---

## Why commits matter

A commit is a saved snapshot you can return to at any time.

```bash title="terminal"
mkdir notes && cd notes
git init
echo "# My notes" > README.md
git add README.md
git commit -m "docs: add readme"
```

> [!TIP]
> Write commit messages in the imperative: "add readme", not "added readme".

> [!EXERCISE]
> Create a second file, stage it, and commit it with a clear message.

> [!SOLUTION]
> `echo "todo" > todo.md && git add todo.md && git commit -m "docs: add todo"`

```quiz
{
  "question": "Which command saves a snapshot of staged changes?",
  "options": ["git add", "git commit", "git push"],
  "answer": 1,
  "explanation": "git add stages changes; git commit records them as a snapshot."
}
```
````

### ၅ဂ။ Course ရေးခိုင်းမယ့် Prompt (Claude chat မှာ သုံးရန်)

ဒီ Prompt နဲ့ Course အသစ်ရေးခိုင်းရင် ထွက်လာတဲ့ ဖိုင်တွေကို `content/courses/` ထဲ တိုက်ရိုက်ထည့်လို့ရမယ်။ (Content format က framework မပြောင်းလို့ Vite version ကနေ ဘာမှ ပြောင်းစရာမလိုဘူး၊ ဗမာစာ course အတွက် `[LANGUAGE]` နဲ့ `language` field လေးပဲ ထပ်ထည့်ထားတယ်။)

````plain
Create a self-paced course on: [TOPIC]
My current level: [LEVEL]. Time I can spend: [HOURS].
Goal: by the end I can build [FINAL PROJECT].
Write the course text in: [LANGUAGE, e.g. Burmese or English]. Keep code, commands, file names and technical identifiers in English.

Process:
1. First, use web search to read the official documentation and 2-3 high-quality resources. Do not rely on memory for APIs or version-specific details.
2. Propose a syllabus of 6-10 chapters (what I learn, what I build, what I can do afterwards). Wait for my approval before writing.
3. Then write each chapter as a separate Markdown file in this exact format:
   - Filename like 01-name.md (lowercase English words separated by hyphens)
   - Frontmatter: title, summary, minutes, objectives[]
   - Structure: a concrete problem to start; short explanation; working example; > [!EXERCISE] with a > [!SOLUTION]; a ```quiz block (JSON: question, options, answer, explanation) with 2-3 questions; a short summary linking to the next chapter.
   - Use fenced code blocks with title="filename" where relevant.
   - Use normal Markdown links only (no [[wikilinks]]).
4. Also output course.json (title, description, level, estimatedHours, tags, goal, project, prerequisites, updatedAt, status: "draft", language: "en" or "my").
5. End with a Sources list of the official pages you used. If you are not sure something is accurate, say so instead of guessing.

Output each file in its own code block labelled with its path.
````

Course တစ်ခုပြီးတိုင်း ပါတဲ့ code ကို တကယ် run ကြည့်ပြီးမှ `status` ကို `published` ပြောင်းပါ။

### ၅ဃ။ Phase 2: Database (လိုအပ်လာမှ)

Device အကုန်မှာ Progress ညှိချင်တဲ့အခါ၊ ဒါမှမဟုတ် Note တွေ သိမ်းချင်တဲ့အခါ AI Studio (ဒါမှမဟုတ် VS Code ထဲက AI agent) ကို ဒီလို ပြောပါ။

```plain
Add cross-device progress sync behind the existing src/lib/storage/ interface.
- Database: PostgreSQL on Neon. Use @neondatabase/serverless with the pooled DATABASE_URL, and Drizzle ORM with migrations committed to the repo.
- Backend: Next.js Route Handlers under src/app/api (no separate server, no separate Vercel Functions folder). Validate all input with zod.
- Keep every course and lesson page statically generated: only /api routes may be dynamic, so never call cookies() or headers() in pages or layouts. Read the session only inside the route handlers (and, if needed, in proxy.ts, the Next.js 16 replacement for middleware.ts).
- Tables: chapter_progress (course_slug, chapter_slug, completed_at), quiz_results (course_slug, chapter_slug, quiz_index, correct, answered_at), notes (course_slug, chapter_slug, body, updated_at).
- Auth: single-user personal site. Use a simple login restricted to my own account (for example Auth.js with the GitHub provider allowing only my GitHub user id, or a long passphrase stored in an environment variable with an httpOnly session cookie).
- Keep localStorage as an offline cache and sync when logged in. Secrets only in environment variables; update .env.example.
- Do NOT use a local SQLite file (Vercel's filesystem is ephemeral).
```

Setup: Neon မှာ project ဖန်တီး (ဒါမှမဟုတ် Vercel Marketplace ကနေ Neon ချိတ်လို့ရတယ်) → connection string ကို Vercel Environment Variables ထဲ `DATABASE_URL` အနေနဲ့ ထည့် → Migration run။ `.env` ဖိုင်ကို Git ထဲ ဘယ်တော့မှ မတင်ပါနဲ့။

### ၅င။ ကိုးကားရန်

- Google AI Studio Build mode docs: https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- AI Studio ရဲ့ Next.js support ကြေညာချက်: https://blog.google/innovation-and-ai/technology/developers-tools/full-stack-vibe-coding-google-ai-studio/
- Design ပုံစံ ကိုးကားရန်: https://nextjs.org/learn
- Next.js docs (Static generation, Route Handlers, v16 upgrade guide): https://nextjs.org/docs
- shadcn/ui Next.js installation: https://ui.shadcn.com/docs/installation/next
- Vercel docs (Next.js deploy, Environment Variables): https://vercel.com/docs
- Neon docs: https://neon.com/docs
- Drizzle ORM docs: https://orm.drizzle.team
