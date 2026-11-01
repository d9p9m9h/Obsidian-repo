# Current Workspace Context — verified snapshot (2026-11-01)

This is a point-in-time handoff. Re-check GitHub and relevant files before relying on any mutable value.

## Learning checkpoint

- Phase 2 — TypeScript Bridge assessment: PASSED.
- Phase 3 setup gate: PASSED.
- Phase 3 Chapters 1–3: COMPLETED.
- Active: Phase 3 — Chapter 4, Creating Layouts and Pages.
- Chapter 4 is **IN PROGRESS**, not complete.
- First nested-routing concept check: learner correctly explained that a normal module such as `chart.tsx` does not create a public route and that `page.tsx` is the special route UI file.

## Current Chapter 4 implementation evidence

- Learner created `app/dashboard/page.tsx` with `AcmeLogo`, a blue banner, and a styled `Dashboard` heading.
- Learner supplied a browser screenshot showing `http://localhost:3000/dashboard` rendering the Acme logo and Dashboard heading.
- Learner reported `pnpm typecheck` passed (`tsc --noEmit`).
- Learner reported `pnpm build` passed on Next.js 16.4.3; route summary included `○ /dashboard` as static.
- GitHub remote confirmed the route file exists and its content matches the learner-submitted code.
- This implementation is a valid supplementary exercise, but it is not the exact simple placeholder checkpoint used by the official Chapter 4 lesson. It must be reconciled with the official Chapter 4 target before Chapter 4 is marked complete.
- Next lesson task not yet completed: create `/dashboard/customers` and `/dashboard/invoices` pages, then the shared dashboard `layout.tsx`, then study colocation, partial rendering, and root layout responsibility.

## Project and GitHub facts last checked

- Repository: `d9p9m9h/nextjs-dashboard-learning` (private).
- Default branch: `master`; only `master` branch was listed in the latest check.
- Application implementation HEAD checked: `7d10f876887477e50dfeefc35b2c0a220a3cc7c0`.
- After progress-only governance notes, latest `master` HEAD became `faed3e3e3f10942a7924fd1da2a7ce5cfd50178f`.
- Latest verified progress-only commits include:
  - `f57ea13827bc93fb1c047e44aff85690b15cc63f` — record Chapter 4 dashboard route progress.
  - `8262dc4a39da288b9f8625dcd320ef24d5958279` — clarify the progress verification checkpoint.
  - `faed3e3e3f10942a7924fd1da2a7ce5cfd50178f` — record official Chapter 4 parity reconciliation.
- `docs/LEARNING_PROGRESS.md` is the current GitHub secondary record and its latest blob SHA at the last read-back was `b5ab6cff6a55403dbcdda5013e3e5f159e33cbbb`.
- A later agent must re-fetch branch HEAD and progress content before relying on these SHA values.

## Existing project architecture verified on GitHub

- Existing route files: `app/layout.tsx`, `app/page.tsx`, `app/dashboard/page.tsx`.
- No `app/dashboard/customers/page.tsx`, `app/dashboard/invoices/page.tsx`, or `app/dashboard/layout.tsx` existed at the last tree inspection.
- Root layout `app/layout.tsx` imports `./ui/global.css`, imports `inter`, and applies `${inter.className} antialiased` to the root `<body>` with `<html>` and `<body>` already present.
- `app/ui/dashboard/sidenav.tsx` default-exports `SideNav`.
- Existing dashboard UI components include `sidenav.tsx`, `nav-links.tsx`, `cards.tsx`, `revenue-card.tsx`, `revenue-chart.tsx`, and `latest-invoices.tsx`.
- `app/ui/dashboard/nav-links.tsx` currently uses `<a>` elements. Do not introduce Chapter 5 `Link`, `usePathname`, or active-link logic early.
- Existing `app/ui/customers/table.tsx` and invoice UI components already exist; reuse only when the relevant official lesson requires them.
- Preserve `app/page.tsx`, its logo, CSS Modules triangle, fonts, and desktop/mobile hero images.

## Version context last verified in the lockfile

- Next.js `16.4.3`
- React / React DOM `19.3.1`
- Tailwind CSS `3.4.17`
- TypeScript `5.7.3`
- Use `pnpm`; do not upgrade dependencies as part of governance work.

## Known non-blocking follow-ups from Chapter 3

- Development LCP warning for the desktop hero image; inspect against current Next.js 16 Image API only when relevant.
- Mobile hero image has generic alt text.
- `app/ui/fonts.ts` has an old comment mentioning Lora even though the export now uses Lusitana.
- Do not clean these up during governance refactor; no application changes are authorized by this handoff.

## Current governance task

Before resuming Chapter 4 exercises, design and implement a durable project-level governance system. Project Instructions and Project Sources in ChatGPT are intended to be the primary control plane. GitHub progress is secondary historical evidence. The agent may draft governance documents, but may not update ChatGPT Project Instructions or Project Sources directly.
