# Course Hub — Google AI Studio Build Pack

ကိုယ်ပိုင် Course စုစည်းရာ Site တစ်ခုကို Google AI Studio (Build mode) မှာ စတင်ဖန်တီးပြီး GitHub → VS Code → Vercel နဲ့ ဆက်လုပ်ဖို့ ပြင်ဆင်ထားတဲ့ အစုံအလင်။ အပိုင်း ၅ ပိုင်း: (၁) ဆုံးဖြတ်ချက်များ၊ (၂) Workflow၊ (၃) Instructions၊ (၄) ပထမဆုံး Prompt၊ (၅) Sources (Content format, နမူနာ Course, Course ရေးခိုင်းမယ့် Prompt, နောက်ပိုင်း Database အဆင့်)။

## ၁။ အရင်သိထားသင့်တဲ့ ဆုံးဖြတ်ချက် ၃ ချက်

မင်းရဲ့ စီစဉ်ချက်ကို အတည်ပြုရင်း Build mode ရဲ့ လက်ရှိ docs ကို စစ်ကြည့်ပြီး ညှိထားတာတွေပါ။

1. **Framework: React + Vite ကို စတင်သုံးမယ်၊ Next.js မဟုတ်သေးဘူး။** AI Studio Build mode ရဲ့ docs အရ web app ရဲ့ default frontend က React ဖြစ်ပြီး Node.js server runtime ပါတယ်။ Next.js ကို support လုပ်ကြောင်း အတည်မပြုနိုင်ခဲ့ဘူး။ ဒါကြောင့် Content ကို framework နဲ့မသက်ဆိုင်တဲ့ Markdown + JSON ဖိုင်တွေအဖြစ် သိမ်းမယ်။ နောက်ပိုင်း Next.js ပြောင်းချင်ရင် Content မပြောင်းရဘဲ UI ကိုပဲ VS Code ထဲက AI agent နဲ့ port လုပ်လို့ရမယ်။
2. **AI Studio ရဲ့ Server / Firebase ကို ပိတ်ထားမယ်။** Build mode က default အနေနဲ့ full-stack (Node server, Firebase Firestore/Auth) တည်ဆောက်လို့ရတယ်။ ဒါပေမဲ့ Vercel မှာ deploy မယ်ဆိုရင် static build ဖြစ်မှ ရိုးရှင်းတယ်။ ဒါကြောင့် Prompt ထဲမှာ "client-only static build" လို့ ပြတ်ပြတ်သားသား ရေးထားတယ်။
3. **Database က Version 1 မှာ မလိုသေးဘူး၊ ပြီးတော့ SQLite file ကို Vercel မှာ မသုံးရဘူး။** Course တွေက ပုံမှန် Content ဖြစ်လို့ Git ထဲမှာ ဖိုင်အဖြစ်သိမ်းတာ ပိုကောင်းတယ် (version history ရတယ်၊ Obsidian လို Markdown ပဲ)။ Progress ကို browser localStorage နဲ့ စမယ်။ Vercel ရဲ့ serverless environment မှာ filesystem က ယာယီသာဖြစ်လို့ SQLite ဖိုင်ထဲ ရေးထားတာ မသိမ်းထားနိုင်ဘူး။ Device အကုန်မှာ Progress ညှိချင်တဲ့အခါ **Neon (PostgreSQL)** ကို Phase 2 အနေနဲ့ ထည့်မယ် (အပိုင်း ၅ဃ)။ SQLite လို အတွေ့အကြုံ လိုချင်ရင် Turso ကလည်း ရွေးချယ်စရာပါ။

## ၂။ Workflow

**AI Studio ⇄ GitHub ⇄ VS Code → Vercel**

AI Studio ရဲ့ GitHub sync က two-way (AI Studio က repo ကို push လုပ်လို့ရသလို VS Code မှာ ပြင်ထားတာကိုလည်း AI Studio ထဲပြန် pull လုပ်လို့ရ) ဖြစ်တယ်။

**Model:** Gemini 4 Hydrogen ကို Build mode ရဲ့ model ရွေးကွက်မှာ ရွေးပါ။ Instructions နဲ့ Prompt တွေက model တစ်ခုတည်းကို မမှီခိုဘူး။ Output မကောင်းရင် Prompt တစ်ခုလုံးကို ပြန်မရေးဘဲ Page/Feature တစ်ခုချင်းစီကို ပြင်ခိုင်းပါ။

1. AI Studio Build mode မှာ အပိုင်း ၃ ရဲ့ Instructions နဲ့ အပိုင်း ၄ ရဲ့ Prompt ကို သုံးပြီး ပထမ version ထုတ်မယ်။ Preview မှာ စစ်မယ်။
2. Settings ထဲက GitHub tab မှာ `course-hub` ဆိုတဲ့ repo အသစ်တစ်ခုနဲ့ ချိတ်မယ်။ (Private repo နဲ့ စပါ။)
3. VS Code မှာ `git clone` လုပ်ပြီး `npm install` → `npm run dev`။
4. **အလုပ်လုပ်နည်းစည်းကမ်း:** Feature တစ်ခုစီကို branch (`feat/search`, `feat/quiz`) နဲ့လုပ်၊ Conventional Commits သုံးပြီး commit (`feat: add quiz block`)၊ `main` ကို အမြဲ deploy လုပ်လို့ရတဲ့ အခြေအနေထား။ AI Studio နဲ့ VS Code နှစ်နေရာလုံးမှာ တပြိုင်နက် မပြင်ပါနဲ့ (conflict ဖြစ်တတ်တယ်)။ တစ်နေရာမှာ ပြီးမှ sync လုပ်ပါ။
5. Vercel မှာ GitHub repo ကို Import လုပ်မယ်။ Framework Preset: **Vite**၊ Build Command: `npm run build`၊ Output Directory: `dist`။ `main` ကို push တိုင်း Production deploy၊ တခြား branch တွေက Preview URL ရတယ်။
6. **Course အသစ်ထည့်ပုံ:** `content/courses/<slug>/` folder အသစ်ဆောက်၊ ဖိုင်တွေထည့်၊ commit၊ push။ ၁ မိနစ်လောက်အတွင်း site မှာ ပေါ်လာမယ်။ Code ကို ထိစရာမလိုဘူး။

## ၃။ Instructions (AI Studio ကို အမြဲလိုက်နာခိုင်းမယ့် စည်းမျဉ်း)

Build mode မှာ System instructions ကွက်ရှိရင် အဲဒီထဲမှာ ထည့်ပါ။ မရှိရင် ပထမ Prompt ရဲ့ အစမှာ ထည့်ပါ။

Code ကို မင်းကိုယ်တိုင် ဖတ်လို့လွယ်အောင် အချက် ၈ မှာ ရေးထားပါတယ်: ရှင်းတဲ့ code နဲ့ "ဘာကြောင့်" ကို ရှင်းပြတဲ့ comment ပါမယ်၊ UI အားလုံးကို Tailwind + shadcn/ui နဲ့ပဲ ရေးမယ် (custom CSS မရှုပ်စေရန်)၊ `docs/CODE_TOUR.md` ဆိုတဲ့ လမ်းညွှန်ဖိုင်လည်း ထုတ်ပေးမယ်။ `components.json` ပါလို့ VS Code ထဲက `npx shadcn@latest add <component>` နဲ့ Component ထပ်ထည့်လို့ရမယ်။

```plain
You are a senior full-stack engineer building "Course Hub": a personal, self-paced learning site (in the style of Next.js Learn) that hosts many courses written as Markdown files.

Principles
1. Content is data. Courses live as plain files in /content/courses/<slug>/ (Markdown + JSON). Adding a course must never require changing application code.
2. Client-only static build. Do NOT add an Express/Node server, Firebase, Firestore, authentication, or any Gemini API call. The app must build to static files (npm run build -> dist) and deploy to Vercel.
3. Stack: React 18, TypeScript (strict), Vite, Tailwind CSS (current stable version supported by shadcn/ui), shadcn/ui with Radix primitives, lucide-react icons, @tailwindcss/typography, React Router. Markdown: react-markdown, remark-gfm, rehype-slug, and a syntax highlighter (shiki or rehype-highlight).
4. Load content at build time with import.meta.glob (raw strings). No runtime network fetching of content. Parse frontmatter with a browser-safe library (e.g. `front-matter`); do not use gray-matter (needs Node Buffer).
5. Put all persistence behind one small module, src/lib/storage.ts, exposing an interface (getProgress, setChapterComplete, getLastVisited, exportAll, importAll). Implement it with localStorage now so it can be swapped for an API/database later without touching UI code.
6. Accessibility: semantic HTML, keyboard navigation, visible focus, WCAG AA contrast, respect prefers-reduced-motion and prefers-color-scheme.
7. Mobile-first and responsive. Reading column about 65ch wide.
8. Readable code is a top priority because the owner will read and learn from it. Prefer simple, explicit code over clever tricks. Use descriptive names, one component per file with typed props, small single-purpose functions (keep files under about 120 lines), no `any`, and a short comment explaining WHY at every non-obvious decision. Styling rule: build ALL UI with Tailwind utility classes and shadcn/ui components (Button, Card, Badge, Input, Command, Tabs, Sheet, Progress, ScrollArea, Tooltip, DropdownMenu, Sonner). Do not write custom CSS files or inline style objects; the only CSS file is src/index.css with Tailwind directives and the shadcn theme variables (light and dark). Provide a cn() helper (clsx + tailwind-merge) in src/lib/utils.ts, keep shadcn components in src/components/ui/, and include components.json so more can be added with `npx shadcn@latest add <component>`. Also add ESLint + Prettier config and a clear folder structure.
9. Also generate: .gitignore, .env.example (empty is fine), and vercel.json with an SPA rewrite to /index.html, plus README.md (how to run, how to add a course) and docs/CODE_TOUR.md (a beginner-friendly tour: folder structure, data flow from content files to rendered page, and where to change theme colors, Markdown block types and storage).
10. If a content file is malformed, show a clear in-app error that names the file. Never invent course content.
11. When unsure, choose the simplest option and state the assumption briefly in your reply.
```

## ၄။ ပထမဆုံး Prompt

````plain
Build "Course Hub" following the instructions above.

CONTENT CONTRACT (the app must implement exactly this)
- Folder: content/courses/<course-slug>/
  - course.json  (fields: title, description, level [beginner|intermediate|advanced], estimatedHours, tags[], goal, project, prerequisites[], updatedAt, status [published|draft])
  - one Markdown file per chapter, ordered by numeric filename prefix, e.g. 01-getting-started.md, 02-routing.md
  - chapter frontmatter: title, summary, minutes, objectives[]
- Only status=published courses are shown.
- Custom Markdown blocks:
  1. Callouts using GitHub alert syntax: > [!NOTE], > [!TIP], > [!WARNING], > [!EXERCISE], > [!SOLUTION]. SOLUTION is collapsed by default with a "Show solution" toggle.
  2. Quiz: a fenced code block with language `quiz` containing JSON: {"question": string, "options": string[], "answer": number, "explanation": string}. Render it as an interactive multiple-choice card with instant feedback and the explanation. Remember the result in storage.
  3. Code blocks may have a title: ```tsx title="app/page.tsx". Show the title as a header bar with a Copy button.

PAGES
- /  Home: grid of course cards (title, description, level, tags, chapter count, estimated time, progress bar). Search box and tag filter.
- /courses/:slug  Course overview: goal, final project, prerequisites, chapter list with completion checkmarks, and a Start/Continue button that resumes at the last visited chapter.
- /courses/:slug/:chapter  Lesson page. Desktop: 3 columns (chapter sidebar | content | "On this page" table of contents with scroll-spy). Mobile: sidebar becomes a drawer. Bottom: Previous / Next buttons and a "Mark as complete" button.
- 404 page.

FEATURES
- Progress per chapter, last-visited chapter, and quiz results stored via src/lib/storage.ts.
- Settings menu with dark/light/system theme, plus Export progress / Import progress as a JSON file (backup).
- Command palette (Ctrl/Cmd+K) searching course titles, chapter titles and headings (use a small client-side search library such as MiniSearch).
- Reading-time estimate and a reading progress bar on lesson pages.
- Include the sample course from the SOURCES section so the app works on day one.

DESIGN
- Clean, calm documentation look similar to Next.js Learn: generous whitespace, strong typographic hierarchy, one accent color, subtle borders, no heavy gradients. Build every screen with shadcn/ui components and Tailwind utility classes only (see the instructions); no custom CSS.

DEFINITION OF DONE
- `npm run build` succeeds with zero TypeScript errors.
- Adding a new folder under content/courses with valid files makes a new course appear with no code change.
- README documents the content contract and the "add a course" steps, and docs/CODE_TOUR.md explains the folder structure, the content-to-page data flow, and where to change theme colors, Markdown blocks and storage.
- In your final reply, list the files you created and any assumptions you made.
````

## ၅။ Sources

### ၅က။ Content format အကျဉ်း

အပိုင်း ၄ ရဲ့ CONTENT CONTRACT ပါပဲ။ Obsidian ထဲက ရှိပြီးသား Note တွေကို ပြောင်းချင်ရင် Markdown ဖိုင်ကို ကူးထည့်ပြီး frontmatter ထည့်ပါ။ `[[wikilink]]` တွေကို ပုံမှန် Markdown link ပြောင်းဖို့လိုမယ် (Site က wikilink ကို မသိဘူး)။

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
  "status": "published"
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

ဒီ Prompt နဲ့ Course အသစ်ရေးခိုင်းရင် ထွက်လာတဲ့ ဖိုင်တွေကို `content/courses/` ထဲ တိုက်ရိုက်ထည့်လို့ရမယ်။

````plain
Create a self-paced course on: [TOPIC]
My current level: [LEVEL]. Time I can spend: [HOURS].
Goal: by the end I can build [FINAL PROJECT].

Process:
1. First, use web search to read the official documentation and 2-3 high-quality resources. Do not rely on memory for APIs or version-specific details.
2. Propose a syllabus of 6-10 chapters (what I learn, what I build, what I can do afterwards). Wait for my approval before writing.
3. Then write each chapter as a separate Markdown file in this exact format:
   - Filename like 01-name.md
   - Frontmatter: title, summary, minutes, objectives[]
   - Structure: a concrete problem to start; short explanation; working example; > [!EXERCISE] with a > [!SOLUTION]; a ```quiz block (JSON: question, options, answer, explanation) with 2-3 questions; a short summary linking to the next chapter.
   - Use fenced code blocks with title="filename" where relevant.
4. Also output course.json (title, description, level, estimatedHours, tags, goal, project, prerequisites, updatedAt, status: "draft").
5. End with a Sources list of the official pages you used. If you are not sure something is accurate, say so instead of guessing.

Output each file in its own code block labelled with its path.
````

Course တစ်ခုပြီးတိုင်း ပါတဲ့ code ကို တကယ် run ကြည့်ပြီးမှ `status` ကို `published` ပြောင်းပါ။

### ၅ဃ။ Phase 2: Database (လိုအပ်လာမှ)

Device အကုန်မှာ Progress ညှိချင်တဲ့အခါ၊ ဒါမှမဟုတ် Note တွေ သိမ်းချင်တဲ့အခါ AI Studio (ဒါမှမဟုတ် VS Code ထဲက AI agent) ကို ဒီလို ပြောပါ။

```plain
Add cross-device progress sync behind the existing src/lib/storage.ts interface.
- Database: PostgreSQL on Neon. Use @neondatabase/serverless with the pooled DATABASE_URL, and Drizzle ORM with migrations committed to the repo.
- Backend: Vercel Functions in /api (no separate server). Validate all input with zod.
- Tables: chapter_progress (course_slug, chapter_slug, completed_at), quiz_results (course_slug, chapter_slug, quiz_index, correct, answered_at), notes (course_slug, chapter_slug, body, updated_at).
- Auth: single-user personal site. Use a simple login restricted to my own account (for example GitHub OAuth allowing only my GitHub user id, or a long passphrase stored in an environment variable with an httpOnly session cookie).
- Keep localStorage as an offline cache and sync when logged in. Secrets only in environment variables; update .env.example.
- Do NOT use a local SQLite file (Vercel's filesystem is ephemeral).
```

Setup: Neon မှာ project ဖန်တီး → connection string ကို Vercel Environment Variables ထဲ `DATABASE_URL` အနေနဲ့ ထည့် → Migration run။ `.env` ဖိုင်ကို Git ထဲ ဘယ်တော့မှ မတင်ပါနဲ့။

### ၅င။ ကိုးကားရန်

- Google AI Studio Build mode docs: https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- Design ပုံစံ ကိုးကားရန်: https://nextjs.org/learn
- Vercel docs (Vite deploy, Environment Variables): https://vercel.com/docs
- Neon docs: https://neon.com/docs
- Drizzle ORM docs: https://orm.drizzle.team
