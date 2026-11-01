# React + TypeScript + Next.js Learning Workspace — Source Data Map

**Version:** 2.0  
**Last source verification:** 2026-10-31  
**Current focus:** Phase 3 — Official Next.js Dashboard App (setup gate in progress)

## 1. Purpose

ဤဖိုင်သည် လက်ရှိသင်ခန်းစာ၊ setup task နှင့် project လိုအပ်ချက်အလိုက် သက်ဆိုင်ရာ reference များကို ရွေးချယ်ရန် source index ဖြစ်သည်။ Curriculum သို့မဟုတ် learning progress ကိုယ်တိုင် မဟုတ်ပါ။

Source of truth အစီအစဉ်မှာ—

1. `COURSE_MAP.md` — phase နှင့် official course sequence ကို သတ်မှတ်သည်။
2. `LEARNING_PROTOCOL.md` — သင်ကြားပုံ၊ active learning နှင့် progress evidence ကို သတ်မှတ်သည်။
3. လက်ရှိ official Next.js / React / TypeScript documentation နှင့် course lesson — technical/course အကြောင်းအရာအတွက် အဓိက source ဖြစ်သည်။
4. ဤ `SOURCE_DATA_MAP.md` — သက်ဆိုင်ရာ source ကို ဘယ်အချိန်မှာ အသုံးပြုရမည်ကို ညွှန်ပြသည်။
5. Supplementary references — official course ကို အစားမထိုးဘဲ concept ရှင်းလင်းရန် သို့မဟုတ် လိုအပ်သော gap ဖြည့်ရန်သာ အသုံးပြုသည်။

## 2. Source-use rules

- Official course content နှင့် supplementary explanation ကို အမြဲသီးခြားဖော်ပြပါ။
- Dashboard App ကို `COURSE_MAP.md` ထဲရှိ Chapter 1–15 အစီအစဉ်အတိုင်း သင်ပါ။ Chapter 15 — Adding Metadata ကို default အနေနှင့် မကျော်ပါနှင့်။
- User က လက်ရှိ lesson ကို အတိအကျ မရောက်သေးပါက နောက်ပိုင်း chapter များမှ code ကို ကြိုတင်သင်ကြားခြင်း မလုပ်ပါနှင့်။ Setup လိုအပ်ချက်နှင့် version-sensitive facts ကိုသာ setup gate အတွက် ကြိုတင်စစ်ဆေးနိုင်သည်။
- Current course page သို့မဟုတ် API သည် ပြောင်းလဲနိုင်သောကြောင့် သက်ဆိုင်ရာ chapter မစမီ official source ကို ထပ်မံစစ်ပါ။
- Source link တစ်ခုကို ဖတ်မရလျှင် ဖတ်ပြီးသကဲ့သို့ မပြောပါနှင့်။ မရရှိနိုင်သော content အတွက် claim မပြုပါနှင့်။
- Source map ထဲရှိ source တစ်ခု ပါဝင်နေခြင်းသည် learner က အဲဒီ source ကို ဖတ်ပြီးပြီ၊ lesson ပြီးပြီ၊ သို့မဟုတ် concept ကို ကျွမ်းကျင်ပြီဟု မဆိုလိုပါ။
- GitHub remote သည် local working tree, local branch, uncommitted changes, VS Code state သို့မဟုတ် local command results များကို အတည်မပြုနိုင်ပါ။

## 3. Phase 3 — Official course primary sources

| ID | Source | Official / supplementary | When to use | Scope |
|---|---|---|---|---|
| P3-01 | [Next.js Dashboard App course](https://nextjs.org/learn/dashboard-app) | Official — primary curriculum | Phase 3 အားလုံး | Course overview, prerequisites, system requirements, main topics, chapter navigation နှင့် Chapter 1–15 sequence။ |
| P3-02 | [Getting Started](https://nextjs.org/learn/dashboard-app/getting-started) | Official — Chapter 1 | Setup gate နှင့် Chapter 1 | `pnpm`, official starter ကို `create-next-app` ဖြင့်ယူခြင်း၊ project structure, placeholder data နှင့် local development server။ |
| P3-03 | [Official Dashboard starter example](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) | Official — starter code | Local project create လုပ်ချိန်နှင့် code ရှင်းပြချိန် | Prepared dashboard codebase. Blank app အသစ်တစ်ခုနဲ့ အစားမထိုးပါနှင့်။ Starter file များကို လိုအပ်သည့် lesson အလိုက် ဖတ်ပါ။ |
| P3-04 | [Setting Up Your Database](https://nextjs.org/learn/dashboard-app/setting-up-your-database) | Official — Chapter 6 | Chapter 6 ရောက်မှ | GitHub/Vercel ချိတ်ဆက်မှု၊ Vercel Marketplace မှ PostgreSQL integration ရွေးချယ်မှု၊ database link နှင့် seed data။ Provider availability သည် account အချိန်အလိုက် ပြောင်းနိုင်သည်။ |
| P3-05 | [Adding Authentication](https://nextjs.org/learn/dashboard-app/adding-authentication) | Official — Chapter 14 | Chapter 14 ရောက်မှ | NextAuth.js, Credentials provider, authentication vs authorization, `proxy.ts`, Proxy matcher, login form နှင့် `useActionState`။ |
| P3-06 | [Adding Metadata](https://nextjs.org/learn/dashboard-app/adding-metadata) | Official — Chapter 15 | Chapter 15 ရောက်မှ | Metadata, title/description, Open Graph metadata/image နှင့် favicon။ Chapter 15 ကို default အနေနှင့် မကျော်ရ။ |

### Official course chapter sequence

`COURSE_MAP.md` သည် order အတွက် အဓိကဖြစ်သည်။ Course overview ကို course scope နှင့် lesson navigation စစ်ရန် အသုံးပြုပါ။

| Chapter | Official chapter | Main learning focus | Source handling |
|---:|---|---|---|
| 1 | Getting Started | Starter project, package manager, folder structure, dev server | P3-02, P3-03 |
| 2 | CSS Styling | Existing styles and Tailwind CSS project styling | P3-01 and current chapter page |
| 3 | Optimizing Fonts and Images | `next/font`, `next/image`, responsive assets | P3-01 and current chapter page |
| 4 | Creating Layouts and Pages | App Router folders, `page.tsx`, `layout.tsx`, nested routes | P3-01 and current chapter page |
| 5 | Navigating Between Pages | `Link`, route navigation, active navigation UI | P3-01 and current chapter page |
| 6 | Setting Up Your Database | Vercel Postgres integration and seed data | P3-04 |
| 7 | Fetching Data | Server-side data queries and async Server Components | P3-01 and current chapter page |
| 8 | Static and Dynamic Rendering | Rendering modes and their trade-offs | P3-01 and current chapter page |
| 9 | Streaming | `loading.tsx`, Suspense boundaries and streaming UI | P3-01 and current chapter page |
| 10 | Adding Search and Pagination | URL search parameters and pagination state | P3-01 and current chapter page |
| 11 | Mutating Data | Server Actions, validation, redirect and cache revalidation | P3-01 and current chapter page |
| 12 | Handling Errors | Route-level error UI, `error.tsx`, `notFound` and 404 handling | P3-01 and current chapter page |
| 13 | Improving Accessibility | Accessible forms, server-side validation and user feedback | P3-01 and current chapter page |
| 14 | Adding Authentication | NextAuth.js, Credentials, Proxy and protected routes | P3-05 |
| 15 | Adding Metadata | Metadata API, social sharing and favicon | P3-06 |

## 4. Phase 3 setup and architecture decisions

These are the learner-approved project decisions to follow unless the learner explicitly changes them. They are setup constraints, not extra course chapters.

| Topic | Agreed decision | Verification / caution |
|---|---|---|
| GitHub repository | Use `d9p9m9h/nextjs-dashboard-learning` for the learning progress and Dashboard App source. | As checked 2026-10-31: private repository, default branch `master`; remote contains `docs/LEARNING_PROGRESS.md`. Do not create a duplicate repository. Recheck branch and file state each session. |
| Canonical progress | `docs/LEARNING_PROGRESS.md` in the repository's current default branch. | Remote content does not prove local state. |
| Local folder | `nextjs-dashboard-learning` | Confirm the parent directory and whether the target folder already exists before creating it. |
| Starter | Official `vercel/next-learn` dashboard starter example. | Do not use a blank template instead. |
| Project root | Preserve root-level `app/`, `app/lib/`, `app/ui/`, `public/`, and config files. | Do not move the app to `src/app/`. |
| Package manager | `pnpm` | Keep `pnpm-lock.yaml`; do not mix npm/yarn lockfiles. |
| Node.js | Course technical minimum is Node.js `20.9` or later. Recommended baseline is Node.js `24.x` LTS. | On 2026-10-31, official Node release information showed `24.22.2` as the latest patch in the Node 24 LTS line (published 2026-10-28). Node 26.13.0 also entered LTS on 2026-10-28 and is the newest LTS major line; Node 20 is EOL. Keep Node 24.x as the learner-selected, established LTS baseline rather than implying it is the newest LTS line. Recheck at installation time. A minimum version is not the same as a recommendation. |
| Database | Follow Chapter 6 and the then-current Vercel Marketplace PostgreSQL integration. | Do not add Docker Postgres or Prisma ahead of the course. Do not create database credentials before the relevant chapter. |
| SQL client | Follow the course starter/course code, which uses the `postgres` package. | Do not replace it with an ORM unless the course or a later project requirement justifies it. |
| Authentication | Follow current Chapter 14 wording and implementation using NextAuth.js and Next.js Proxy / root `proxy.ts`. | Do not substitute stale `Middleware` terminology for this course implementation. Recheck current Proxy docs when Chapter 14 starts. |
| Secrets | Keep `.env` and local environment files out of Git. | Inspect the generated `.gitignore` and staged-file list before the first commit. Never share or commit secret values. |
| Additional libraries | Do not add state libraries or custom architecture before a demonstrated need. | Add tools only when the relevant course chapter or a real project constraint requires them. |

### Starter inspection notes (verified 2026-10-31)

- Official starter `package.json` currently specifies `next` and `react` using the `latest` tag, alongside course dependencies such as `postgres`, `next-auth`, `zod`, `tailwindcss`, and TypeScript. Exact installed versions should be read from the generated project and its lockfile, not assumed from this map.
- Official starter `.gitignore` includes dependency/build outputs and local environment files, including `.env` and `.env*.local`. Still inspect the actual generated `.gitignore` before committing; do not assume generated output is identical forever.
- Official starter `next.config.ts` is present at the project root.
- The Getting Started page recommends `pnpm` and demonstrates the starter with `create-next-app`. The learner-selected folder name is used in the setup command.

Recommended creation command after Node/npm/pnpm/Git have been checked and the destination folder is confirmed available:

```bash
npx create-next-app@latest nextjs-dashboard-learning --example "https://github.com/vercel/next-learn/tree/main/dashboard/starter-example" --use-pnpm
```

Do not run this command into an existing folder without first checking what is already there.

## 5. Phase 3 supplementary references

Supplementary material must clarify the official course or help with a real setup/debugging requirement. It must not silently change the course architecture or chapter order.

| ID | Source | When to consult | Why it is supplementary |
|---|---|---|---|
| S-01 | [Next.js Installation](https://nextjs.org/docs/app/getting-started/installation) | Setup, Node/package-manager questions, or installation failure | Current framework installation requirements and CLI guidance; the course lesson remains the primary project setup procedure. |
| S-02 | [Next.js TypeScript documentation](https://nextjs.org/docs/app/api-reference/config/typescript) | When reading `.ts` / `.tsx`, route types, generated types, or compiler behavior | Reference for framework-specific TypeScript integration; teach only the parts encountered in the starter. |
| S-03 | [VS Code TypeScript tutorial](https://code.visualstudio.com/docs/typescript/typescript-tutorial) | When configuring editor support, inspecting inferred types, Problems, or debugging | Editor workflow reference, not a separate TypeScript curriculum. |
| S-04 | [Node.js release status](https://nodejs.org/en/about/previous-releases) and [Node.js release blog](https://nodejs.org/en/blog/release) | Before selecting/updating the Node runtime | Official release status and current release line. Recheck instead of permanently pinning a version in this map. |
| S-05 | [Zod Basics](https://zod.dev/basics) | When a course mutation/form validation example uses Zod or a schema API detail needs clarification | Runtime schema validation reference. Do not expand into an unrelated Zod course. |
| S-06 | [React: Using TypeScript](https://react.dev/learn/typescript) | Only when a React/TSX typing concept from Phase 2 blocks current work | Supplementary review; Phase 2 assessment is already passed and should not be restarted. |
| S-07 | [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | When a specific TypeScript language feature encountered in the course needs a deeper explanation | Reference for language semantics, not a reason to front-load advanced type theory. |
| S-08 | [Next.js Proxy file convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) | Immediately before or during Chapter 14 | Current official details for root `proxy.ts`; verify against current version at lesson time. |

## 6. Topics to defer or retire as Phase 3 defaults

The following items appeared in the previous source map or earlier notes but must not override the learner's current course decisions.

| Previous guidance / term | Current handling |
|---|---|
| Chapter 14 described as Middleware | Use the current course's Next.js Proxy and `proxy.ts` terminology. Check current official docs when Chapter 14 begins. |
| Chapter 15 Metadata described as optional/bookmark only | Retired. Chapter 15 is part of the Course Map's 15-chapter Phase 3 sequence. |
| Local Docker PostgreSQL setup | Defer. Use the official Chapter 6 database route unless a concrete environment limitation requires an alternative and the learner approves it. |
| Prisma ORM setup/migrations | Do not add by default. The course starter/course flow uses the `postgres` SQL client. |
| Early database setup before Chapter 6 | Do not do this. Introduce database account, provider, and credentials when the course reaches Chapter 6. |
| Advanced Auth.js / NextAuth API exploration | Not part of the default lesson path. Use Chapter 14 first; consult external API docs only to resolve a concrete issue. |
| Meticulous network stubbing, deterministic rendering, companion assets, CI/CD and migration guides from the old map | Not part of the official Dashboard App course sequence. Do not add them to the app or curriculum unless the learner separately requests that testing workflow. |
| Old self-study notes or old phase labels that conflict with `COURSE_MAP.md` | They do not override the current Course Map or live official course. |

## 7. Phase 2 references retained for targeted review only

Phase 2 Assessment Gate passed on 2026-10-29. Do not repeat Phase 2 as a prerequisite to Phase 3. Use these references only if a real course task exposes a gap:

- `type` vs `interface`: TypeScript Handbook object types and React TypeScript guidance.
- Static event typing vs runtime safety: React TypeScript guidance plus the distinction between compile-time types and runtime validation.
- Union narrowing and basic generics: TypeScript Handbook, only when a current `.ts` / `.tsx` file requires it.
- Zod `safeParse()` and schema inference: Zod Basics, only when a form or server action requires it.

## 8. Reference verification log

Checked on **2026-10-31**:

- Dashboard App course overview and its published prerequisites/system requirements.
- Getting Started instructions, including `pnpm`, starter-example command, and root project structure.
- Official starter repository's `package.json`, `.gitignore`, and `next.config.ts`.
- Chapter 6 — Setting Up Your Database.
- Chapter 14 — Adding Authentication; current course describes NextAuth.js and Proxy and shows a root `proxy.ts`.
- Chapter 15 — Adding Metadata; includes metadata, Open Graph image and favicon content.
- Next.js Installation and TypeScript documentation.
- VS Code TypeScript tutorial.
- Node.js release status; Node.js 24.22.2 was the latest patch in the Node 24 LTS line, Node.js 26.13.0 had newly entered LTS, and Node.js 20 was EOL on 2026-10-31. The learner-selected setup baseline remains Node 24.x.

Not claimed as read in full: every individual Chapter 2–5 and Chapter 7–13 lesson page. Consult the live official chapter page when the learner reaches each chapter.

## 9. Progress integrity

This source map does not mark setup or lesson work completed. Record progress only in `docs/LEARNING_PROGRESS.md` after evidence is available from the learner's actual command output, code, explanation, GitHub state, or verification result. In particular:

- Do not infer OS/shell or installed tool versions.
- Do not infer local Git state from GitHub metadata.
- Do not infer local preview, typecheck, or build success from a pushed commit.
- Do not start Chapter 1 until the Phase 3 setup gate is verified.
