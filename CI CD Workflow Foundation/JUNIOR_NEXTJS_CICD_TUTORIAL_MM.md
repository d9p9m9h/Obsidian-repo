# Junior Developer အတွက် Next.js CI/CD လက်တွေ့ Tutorial

**အသုံးပြုမည့် Stack:** React · TypeScript · Next.js · Git · GitHub · GitHub Actions · Vercel · Neon  
**Package Manager:** pnpm  
**Tutorial Version:** 1.0.0 — Final  
**နောက်ဆုံးစစ်ဆေးသည့်ရက်:** 2026-11-19  
**ရည်ရွယ်ထားသူ:** CI/CD ကို လက်တွေ့စတင်တည်ဆောက်လိုသော Junior Full-Stack Web Developer

> ဒီ Tutorial ကို 2026-11-19 ရက်နေ့တွင် ရရှိနိုင်သော Official Documentation နှင့် Stable Releases များကို အခြေခံပြီး ပြင်ဆင်ထားသည်။ နောက်ပိုင်းတွင် Tool Version များ ပြောင်းလဲနိုင်သောကြောင့် Version အသစ်တက်လာတိုင်း Release Notes နှင့် Compatibility ကို စစ်ဆေးပါ။

---

## ဒီ Tutorial မှာ ဘာတွေ တည်ဆောက်မလဲ?

ဒီ Tutorial အဆုံးတွင် ကိုယ့် Next.js Application အတွက် အောက်ပါ CI/CD Workflow တစ်ခု အလုပ်လုပ်နေပါမယ်။

```text
Local Development
      │
      ▼
Git Feature Branch
      │
      ▼
GitHub Pull Request
      │
      ├── GitHub Actions — CI
      │      ├── ESLint
      │      ├── TypeScript Type Check
      │      ├── Vitest Unit Tests
      │      ├── Dependency Audit
      │      ├── Next.js Production Build
      │      └── Playwright E2E Tests
      │
      ├── Vercel — Preview Deployment
      │      └── Neon — Isolated Preview Database Branch
      │
      ▼
Required Checks Passed + PR Review
      │
      ▼
Merge into main
      │
      ▼
Vercel — Production Deployment
      │
      ▼
Neon — Production Database
```
---
```mermaid
flowchart TD
    A["Local Development"] --> B["Git Feature Branch"]
    B --> C["GitHub Pull Request"]

    C --> CI["GitHub Actions — CI"]
    CI --> CI1["ESLint"]
    CI --> CI2["TypeScript Type Check"]
    CI --> CI3["Vitest Unit Tests"]
    CI --> CI4["Dependency Audit"]
    CI --> CI5["Next.js Production Build"]
    CI --> CI6["Playwright E2E Tests"]

    C --> PV["Vercel — Preview Deployment"]
    PV --> NDB["Neon — Isolated Preview Database Branch"]

    CI1 & CI2 & CI3 & CI4 & CI5 & CI6 --> G["Required Checks Passed + PR Review"]
    PV & NDB -. "Preview Ready" .-> G

    G --> M["Merge into main"]
    M --> PROD["Vercel — Production Deployment"]
    PROD --> PNDB["Neon — Production Database"]
```
---

### ဘယ် Tool က ဘာတာဝန်ယူမလဲ?

| Tool | တာဝန် |
|---|---|
| Git + GitHub | Source Control, Branches, Pull Requests, Code Review |
| GitHub Actions | CI — Lint, Type Check, Unit Tests, Build, E2E, Dependency Audit |
| Playwright | Browser အတွင်း User Flow များကို E2E စမ်းသပ်ခြင်း |
| Vitest | Function / Component များအတွက် Unit Tests |
| Vercel Git Integration | Preview နှင့် Production Deployment (CD) |
| Neon | PostgreSQL Database နှင့် Preview Database Branch များ |

**အရေးကြီးသော Design ဆုံးဖြတ်ချက်:** GitHub Actions က CI ကို ကိုင်တွယ်ပြီး Vercel Git Integration က CD ကို ကိုင်တွယ်ပါမယ်။ Vercel ကို GitHub Actions ကနေ ထပ်မံ Deploy မလုပ်ပါဘူး။ ဒီလိုခွဲထားခြင်းဖြင့် Duplicate Deployment နဲ့ မလိုအပ်တဲ့ Vercel Token စီမံမှုကို ရှောင်ရှားနိုင်ပါတယ်။

ဒီ Tutorial မှာ Production Branch ကို `main` လို့ သတ်မှတ်ထားပါတယ်။ ကိုယ့် Repository ရဲ့ Default Branch က `master` ဖြစ်နေရင် YAML နဲ့ Vercel Setting တွေထဲက `main` ကို `master` အဖြစ် တစ်သမတ်တည်း ပြောင်းသုံးပါ။ Branch ကို မဖြစ်မနေ Rename လုပ်စရာ မလိုပါ။


### 2026-11-19 ရက်နေ့အတွက် Version Baseline

| နည်းပညာ | ဒီ Tutorial အတွက် Reference Version |
|---|---|
| Node.js | `26.x` — Active LTS |
| pnpm | `12.22.0` — လက်ရှိ Stable Release |
| Next.js | `16.4.x` — လက်ရှိ Documentation မှာ ပြထားသော Stable Line |
| Playwright Test | `1.65.1` — လက်ရှိ Stable Release |
| Vitest | `5.1.x` — လက်ရှိ Maintained Stable Line |

ဒီ Version များကို 2026-11-19 ရက်နေ့အတွက် စစ်ဆေးထားပါတယ်။ `pnpm add -D ...` က Install လုပ်တဲ့အချိန်မှာ ရရှိနိုင်တဲ့ Stable Version ကို ရယူပြီး `pnpm-lock.yaml` က အတိအကျ Version ကို ထိန်းသိမ်းပေးပါတယ်။ ရှိပြီးသား Project တစ်ခုကို လုပ်နေပါက ဒီ Version များနဲ့ ကိုက်ညီမှု စစ်ဆေးပြီးမှ Upgrade လုပ်ပါ။ Tutorial ကို လိုက်လုပ်ရုံနဲ့ Framework အားလုံးကို အတင်း Upgrade မလုပ်ပါနှင့်။


---

# 1. မစတင်မီ — Repository ကို Public ပြောင်းရန် လုံခြုံရေးစစ်ဆေးခြင်း

### Goal

GitHub Free Plan မှာ Public Repository အတွက် ရနိုင်တဲ့ Branch Protection ကို အသုံးပြုနိုင်ရန် ပြင်ဆင်မယ်။ Repository ကို Public မပြောင်းခင် လက်ရှိ Code နဲ့ Git History ထဲမှာ မပေါက်ကြားသင့်တဲ့ အချက်အလက်တွေ မရှိကြောင်း စစ်ဆေးမယ်။

### Why

GitHub Free မှာ Branch Protection ကို Public Repository တွင် အသုံးပြုနိုင်ပါတယ်။ Private Repository အတွက်တော့ GitHub Pro သို့မဟုတ် အခြားသင့်လျော်တဲ့ Paid Plan လိုအပ်ပါတယ်။ Public ပြောင်းလိုက်သည်နှင့် Repository Code နဲ့ Commit History ကို လူတိုင်း ဖတ်ရှုနိုင်သွားတဲ့အတွက် `.env` ဖိုင်တစ်ခုတည်းကိုသာ ဖျက်ထားရုံနဲ့ မလုံလောက်ပါ။ ယခင် Commit များထဲမှာ ပါခဲ့တဲ့ Secret တွေကိုလည်း စစ်ဆေးရပါမယ်။

### Implementation + Action

1. Local Project ရဲ့ Root Directory မှာ Terminal ဖွင့်ပါ။
2. `.env`, `.env.local`, `.env.production` စတဲ့ Environment Files တွေ Git ထဲ Track လုပ်ထားခြင်း ရှိမရှိ စစ်ပါ။

```bash
git status --short
git ls-files | grep -E '(^|/)\.env($|\.)'
```

PowerShell သုံးနေပါက အောက်ပါ Command ကို သုံးနိုင်ပါတယ်။

```powershell
git status --short
git ls-files | Select-String '(^|/)\.env($|\.)'
```

3. `.gitignore` ထဲမှာ Local Environment Files နဲ့ Build/Test Output တွေ Ignore လုပ်ထားကြောင်း စစ်ပါ။ ရှိပြီးသား Rule တွေကို မဖျက်ဘဲ လိုအပ်တာကိုသာ ထည့်ပါ။

```gitignore
# Local environment files
.env*
!.env.example

# Vercel local metadata
.vercel

# Playwright output
/playwright-report/
/test-results/

# Test coverage
/coverage/
```

4. `.env.example` ကို အသုံးပြုပြီး Secret မပါသော Variable Names နဲ့ Placeholder များကိုသာ Document လုပ်ပါ။ ဥပမာ—

```dotenv
DATABASE_URL=""
DATABASE_URL_UNPOOLED=""
```

5. Git History ထဲက Secret တွေကို စစ်ဆေးပါ။ လက်ရှိ File မှာ မရှိတော့သော်လည်း အရင် Commit ထဲမှာ ရှိနေနိုင်ပါတယ်။ Gitleaks ကို Install လုပ်ထားပါက Repository Root မှာ အောက်ပါ Command ကို Run နိုင်ပါတယ်။

```bash
gitleaks git --redact --log-opts="--all"
```

6. Secret တစ်ခုခု တွေ့ပါက Public မပြောင်းခင် သက်ဆိုင်ရာ Provider မှာ အဲဒီ Key / Password ကို **Revoke သို့မဟုတ် Rotate အရင်လုပ်ပါ**။ Git History ထဲက ဖယ်ရှားရမည့်အခြေအနေဖြစ်ပါက History Rewrite လုပ်ရန် လိုနိုင်ပါတယ်။ History Rewrite ပြုလုပ်ခြင်းက Commit SHA များပြောင်းလဲစေသောကြောင့် သက်ဆိုင်ရာ Commit များကို သိမ်းဆည်းထားသူအားလုံးနှင့် ညှိနှိုင်းပါ။

7. Security Review ပြီးမှ GitHub Repository ကို ဖွင့်ပါ။ `Settings → General → Danger Zone → Change repository visibility` မှာ `Public` ကို ရွေးပြီး GitHub ရဲ့ Confirmation အဆင့်များကို လိုက်နာပါ။

8. Public ပြောင်းပြီးနောက် `Security` Tab ထဲက Secret Scanning ဆိုင်ရာ အခြေအနေကို စစ်ဆေးနိုင်ပါတယ်။ Secret Scanning က အထောက်အကူဖြစ်ပေမယ့် မတော်တဆ Secret မပေါက်ကြားစေရန် ကြိုတင်စစ်ဆေးခြင်းကို အစားမထိုးနိုင်ပါ။

**မလုပ်သင့်သောအရာများ**

- `DATABASE_URL`, API Token, Password ကို Git ထဲ Commit မလုပ်ပါနှင့်။
- GitHub Actions Log ထဲ Secret များကို `echo` မလုပ်ပါနှင့်။
- Secret တစ်ခု ပေါက်ကြားသွားပါက File ထဲက ဖျက်လိုက်ရုံဖြင့် လုံခြုံသွားပြီဟု မယူဆပါနှင့်။ အဲဒီ Secret ကို Rotate လုပ်ပါ။

---

# 2. Project Toolchain နှင့် Scripts ပြင်ဆင်ခြင်း

### Goal

Local Computer, GitHub Actions နဲ့ Vercel တို့မှာ Node.js / pnpm Version ကို တစ်သမတ်တည်း အသုံးပြုပြီး CI က ခေါ်မည့် Scripts များကို အဆင်သင့် ပြင်ဆင်မယ်။

### Why

Local မှာ အောင်မြင်ပြီး CI မှာ Fail ဖြစ်ရတဲ့ အကြောင်းရင်းတစ်ခုက Tool Version မတူခြင်း ဖြစ်တတ်ပါတယ်။ `.nvmrc`, `packageManager` နဲ့ `engines.node` တို့ကို သတ်မှတ်ထားရင် Environment များကြား ကွာခြားမှု လျော့နည်းစေပါတယ်။ `pnpm install --frozen-lockfile` က CI မှာ Lockfile နဲ့ `package.json` မကိုက်ညီရင် Install ကို ရပ်တန့်ပေးပါတယ်။

### Implementation + Action

ဒီ Tutorial ကို ရေးသားသည့် 2026-11-19 ရက်နေ့မှာ Node.js 26 သည် Active LTS ဖြစ်ပြီး Vercel ကလည်း `26.x` ကို Support လုပ်ထားပါတယ်။ pnpm ရဲ့ Stable Release ဥပမာကို `12.22.0` အဖြစ် သတ်မှတ်ထားပါတယ်။ Project က အခြား Version တစ်ခုကို မဖြစ်မနေ လိုအပ်နေလျှင် Compatibility ကို အရင်စစ်ပြီး Version အားလုံးကို တစ်သမတ်တည်း ပြောင်းပါ။

1. Project Root မှာ `.nvmrc` ဖိုင်ဖန်တီးပြီး အောက်ပါအတိုင်း ထည့်ပါ။

```text
26
```

2. `package.json` ကို ဖွင့်ပါ။ အောက်ပါ Field များကို ရှိပြီးသား JSON ထဲ ထည့်သွင်းပါ။ `package.json` တစ်ခုလုံးကို ဒီဥပမာနဲ့ အစားမထိုးပါနှင့်။

```json
{
  "packageManager": "pnpm@12.22.0",
  "engines": {
    "node": "26.x"
  },
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test:unit": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

`packageManager` နဲ့ `engines` ဟာ Root Level မှာ ရှိရမယ်။ Scripts တွေက `scripts` Object ထဲမှာ ရှိရပါမယ်။ အချို့ Script တွေ ရှိပြီးသားဖြစ်လျှင် ထပ်မထည့်ဘဲ လိုအပ်တဲ့ Command ကိုသာ ပြင်ပါ။

3. Local မှာ လက်ရှိ Version နဲ့ ကိုက်ညီကြောင်း စစ်ပါ။

```bash
node --version
pnpm --version
```

`pnpm --version` က `12.22.0` မဟုတ်ပါက Project ရဲ့ `packageManager` Field နဲ့ Local pnpm Version ကို တစ်ခုတည်းဖြစ်အောင် ပြင်ပါ။ Version ပြောင်းပြီးနောက် Lockfile ကို Update လုပ်ပါ။

4. Lockfile ကို Update / Verify လုပ်ပါ။

```bash
pnpm install
```

5. `pnpm-lock.yaml` ကို Git ထဲ Commit လုပ်ထားကြောင်း စစ်ပါ။ CI မှာ `pnpm install --frozen-lockfile` ကို သုံးမည်ဖြစ်သောကြောင့် Lockfile ကို Repository ထဲ မထည့်ထားပါက Workflow Fail ဖြစ်ပါမယ်။

6. လိုအပ်သော Development Dependencies များကို Install လုပ်ပါ။ ESLint Configuration ရှိပြီးသား Project ဆိုလျှင် ထပ်မံတပ်ဆင်စရာ မလိုပါ။

```bash
pnpm add -D eslint eslint-config-next
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom vite-tsconfig-paths
pnpm add -D @playwright/test
```

ဒီ Command တွေက လက်ရှိ Stable Version များကို ရယူပြီး `package.json` နဲ့ `pnpm-lock.yaml` ထဲ Version များကို Lock လုပ်ပေးပါမယ်။ အနာဂတ်မှာ Install ပြန်လုပ်တဲ့အခါ Lockfile က ထို Dependency Version များကို ထိန်းပေးပါမယ်။

---

# 3. ESLint နှင့် TypeScript Quality Checks ပြင်ဆင်ခြင်း

### Goal

Code Style / Common Mistakes များကို ESLint နဲ့ စစ်ဆေးပြီး TypeScript Error များကို CI ကနေ အလိုအလျောက် ဖမ်းမယ်။

### Why

Next.js 16 မှာ `next lint` Command ကို ဖယ်ရှားထားပြီး `next build` ကလည်း Lint ကို အလိုအလျောက် မလုပ်တော့ပါ။ ဒါကြောင့် ESLint CLI ကို သီးခြား Run လုပ်ဖို့ လိုပါတယ်။ TypeScript Compiler Check ကလည်း Type Error တွေကို Build မတိုင်မီ ရှာဖွေပေးနိုင်ပါတယ်။

### Implementation + Action

1. `eslint.config.mjs` မရှိသေးပါက အောက်ပါ Configuration ကို ဖန်တီးပါ။ ရှိပြီးသား Config ကို မဖျက်ဘဲ လိုအပ်သော Rule များကို ပေါင်းစပ်ပါ။

```javascript
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'next-env.d.ts',
  ]),
]);
```

2. `package.json` ရဲ့ `scripts` ထဲမှာ အောက်ပါ Command ရှိကြောင်း စစ်ပါ။

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit"
  }
}
```

3. Next.js Route Type Generation ကို Type Check မတိုင်မီ ပြုလုပ်ပါ။ Next.js `15.5+` မှာ `next typegen` ရရှိနိုင်ပြီး Next.js 16 Project များမှာ အသုံးပြုနိုင်ပါတယ်။

```bash
pnpm exec next typegen
pnpm typecheck
```

4. Local မှာ Quality Checks ကို Run ပါ။

```bash
pnpm lint
pnpm exec next typegen
pnpm typecheck
```

အမှားရှိပါက ပြင်ပြီး ထပ် Run ပါ။ ESLint Rule များကို မသိဘဲ ပိတ်ပစ်ခြင်းထက် Error ရဲ့ အကြောင်းရင်းကို နားလည်ပြီး ပြင်ဆင်ပါ။

> Project က Biome ကို ESLint အစား သုံးထားပါက Lint Command ကို `biome check` နဲ့ အစားထိုးနိုင်ပါတယ်။ ဒီ Tutorial ရဲ့ Main Example က ESLint ဖြစ်ပါတယ်။

---

# 4. Vitest ဖြင့် Unit Testing ထည့်သွင်းခြင်း

### Goal

Function နဲ့ React Client Component များကို Browser အပြည့်အစုံ မဖွင့်ဘဲ Unit Test လုပ်နိုင်ရန် Vitest နဲ့ React Testing Library ကို ပြင်ဆင်မယ်။

### Why

Unit Test က Logic တစ်ခုချင်းစီကို သီးခြားစစ်ဆေးပေးပါတယ်။ Browser တစ်ခုလုံးကို ဖွင့်ပြီး စမ်းသပ်ရတဲ့ Playwright ထက် ပုံမှန်အားဖြင့် ပိုမြန်ပါတယ်။ Next.js ရဲ့ `async` Server Components များကို Vitest က လက်ရှိမှာ အပြည့်အဝ မထောက်ပံ့သေးတဲ့အတွက် အဲဒီ User Flow များကို Playwright E2E နဲ့ စစ်ဆေးသင့်ပါတယ်။

### Implementation + Action

1. အပိုင်း 2 မှာ Dependency များ Install လုပ်ပြီးသား ဖြစ်ရပါမယ်။ Root Directory မှာ `vitest.config.ts` ဖန်တီးပါ။

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['tests/unit/**/*.{test,spec}.{ts,tsx}'],
    restoreMocks: true,
  },
});
```

2. `vitest.setup.ts` ဖန်တီးပါ။

```typescript
import '@testing-library/jest-dom/vitest';
```

3. အောက်ပါ Folder / File များ ဖန်တီးပါ။

```text
src/
└── components/
    └── Counter.tsx

tests/
└── unit/
    └── counter.test.tsx
```

4. `src/components/Counter.tsx` ထဲမှာ စမ်းသပ်ရန် ရိုးရှင်းတဲ့ Client Component ထည့်ပါ။

```tsx
'use client';

import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setCount((current) => current + 1)}
    >
      Count: {count}
    </button>
  );
}
```

5. `tests/unit/counter.test.tsx` ဖန်တီးပါ။

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { Counter } from '../../src/components/Counter';

test('increments the count when the user clicks the button', async () => {
  const user = userEvent.setup();

  render(<Counter />);

  await user.click(screen.getByRole('button', { name: 'Count: 0' }));

  expect(
    screen.getByRole('button', { name: 'Count: 1' }),
  ).toBeInTheDocument();
});
```

6. Unit Test ကို Local မှာ Run ပါ။

```bash
pnpm test:unit
```

Test အောင်မြင်ပါက `Counter` က Button Click ပြီးနောက် Count တိုးလာကြောင်း စစ်ဆေးနိုင်ခဲ့ပါပြီ။ ဒီဥပမာကို ကိုယ့် Project ရဲ့ Utility Functions, Form Validation, UI Components နဲ့ Business Logic များအတွက် တဖြည်းဖြည်း တိုးချဲ့ပါ။

---

# 5. Playwright ဖြင့် Browser E2E Testing ထည့်သွင်းခြင်း

### Goal

အသုံးပြုသူတစ်ယောက် Web App ကို တကယ်အသုံးပြုသလို Browser ဖွင့်ပြီး Page Load, Navigation နဲ့ User Interaction များကို Playwright ဖြင့် စမ်းသပ်မယ်။

### Why

Unit Test က Function သို့မဟုတ် Component တစ်ခုချင်းစီကို စစ်ဆေးပေးပေမယ့် App တစ်ခုလုံးရဲ့ User Flow ကို အတည်မပြုနိုင်ပါ။ Playwright E2E Test က Browser ထဲမှာ တကယ့် User Interaction ပုံစံအတိုင်း စမ်းသပ်နိုင်ပါတယ်။ ဒီ Tutorial မှာ Production Build ကို Start လုပ်ပြီး E2E စမ်းသပ်မယ်။ ဒါကြောင့် Development Server ပေါ်မှာသာ အလုပ်လုပ်နေတဲ့ အပြုအမူကို Production ပုံစံနဲ့ မှန်ကန်ကြောင်း စစ်နိုင်ပါတယ်။

### Implementation + Action

1. Playwright Config ဖန်တီးရန် Root မှာ `playwright.config.ts` ဖိုင်ဖန်တီးပါ။

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:3000',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: process.env.CI ? 'pnpm start' : 'pnpm dev',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
```

2. `tests/e2e/home.spec.ts` ဖိုင်ဖန်တီးပါ။

```typescript
import { expect, test } from '@playwright/test';

test('homepage responds successfully and shows its main heading', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
```

ဒီဥပမာမှာ ကိုယ့် Project ရဲ့ Homepage မှာ `h1` ရှိမယ်လို့ ယူဆထားပါတယ်။ မရှိပါက ကိုယ့် Page ရဲ့ တကယ့် Heading သို့မဟုတ် အဓိက User Interface ကို `getByRole`, `getByLabel`, `getByText` တို့ဖြင့် ရှာဖွေစစ်ဆေးပါ။ CSS Class တစ်ခုတည်းကို အခြေခံပြီး Test မရေးပါနှင့်။

3. `package.json` ထဲမှာ အောက်ပါ Script ရှိကြောင်း စစ်ပါ။

```json
{
  "scripts": {
    "test:e2e": "playwright test"
  }
}
```

4. Playwright Browser ကို Install လုပ်ပါ။ ဒီ Tutorial မှာ CI အချိန်နဲ့ Resource သက်သာစေရန် Chromium တစ်မျိုးတည်းကို အရင်သုံးပါမယ်။

```bash
pnpm exec playwright install chromium
```

5. Local မှာ E2E Test Run ပါ။

```bash
pnpm test:e2e
```

6. HTML Report ကို ဖွင့်စစ်ပါ။

```bash
pnpm exec playwright show-report
```

7. လက်တွေ့ Project မှာ အောက်ပါ User Flow များကို တဖြည်းဖြည်း Test Case ထပ်ထည့်ပါ။

- User Login / Logout
- Form Validation နှင့် Error Message
- Navigation နှင့် Protected Routes
- Data Create / Update / Delete
- Search, Filter, Pagination
- API Error ဖြစ်ချိန်မှာ UI ပြသပုံ

Test တစ်ခုနဲ့ တစ်ခု Data / Session များ မမျှဝေဘဲ Independent ဖြစ်အောင် ရေးပါ။ CI မှာ Worker ကို `1` သတ်မှတ်ထားခြင်းက Stability နဲ့ Reproducibility အတွက် ဖြစ်ပါတယ်။

---

# 6. GitHub Actions ဖြင့် CI Workflow တည်ဆောက်ခြင်း

### Goal

Pull Request တစ်ခုဖွင့်တိုင်း Code Quality, Unit Test, Dependency Audit နဲ့ Playwright E2E ကို အလိုအလျောက် စစ်ဆေးမယ့် GitHub Actions Workflow တစ်ခု တည်ဆောက်မယ်။

### Why

Developer ကိုယ်တိုင် Local မှာ Command တစ်ခုချင်း Run လုပ်ဖို့ မမေ့စေဘဲ Pull Request တိုင်းမှာ တူညီတဲ့ Quality Checks တွေ ပြုလုပ်ပေးနိုင်ပါတယ်။ ဒီ Tutorial မှာ Job နှစ်ခု ခွဲသုံးထားပါတယ်။ `Code Quality` က အရင်စစ်ပြီး အောင်မြင်မှ `Playwright E2E` Job ကို Run ပါမယ်။ E2E Job က Production Build ကို တည်ဆောက်ပြီး အဲဒီ Build ကိုပဲ Browser ကနေ စမ်းသပ်ပါမယ်။

### Implementation + Action

1. Project Root မှာ အောက်ပါ File ဖန်တီးပါ။

```text
.github/
└── workflows/
    └── ci.yml
```

2. `.github/workflows/ci.yml` ထဲမှာ အောက်ပါ Workflow ကို ထည့်ပါ။

```yaml
name: Next.js CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  code-quality:
    name: Code Quality
    runs-on: ubuntu-latest
    timeout-minutes: 15

    steps:
      - name: Checkout repository
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false

      - name: Set up Node.js and pnpm
        uses: pnpm/setup@v3.0.0
        with:
          cache: true
          install: false

      - name: Verify runtime versions
        run: |
          node --version
          pnpm --version

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run ESLint
        run: pnpm lint

      - name: Generate Next.js types
        run: pnpm exec next typegen

      - name: Check TypeScript
        run: pnpm typecheck

      - name: Run Vitest unit tests
        run: pnpm test:unit

      - name: Audit dependencies
        run: pnpm audit --audit-level high

  playwright-e2e:
    name: Playwright E2E
    needs: code-quality
    runs-on: ubuntu-latest
    timeout-minutes: 25

    steps:
      - name: Checkout repository
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false

      - name: Set up Node.js and pnpm
        uses: pnpm/setup@v3.0.0
        with:
          cache: true
          install: false

      - name: Verify runtime versions
        run: |
          node --version
          pnpm --version

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Install Playwright Chromium and system dependencies
        run: pnpm exec playwright install --with-deps chromium

      - name: Build Next.js application
        run: pnpm build

      - name: Run Playwright E2E tests
        run: pnpm test:e2e
        env:
          CI: true

      - name: Upload Playwright reports and traces
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: playwright-report
          path: |
            playwright-report/
            test-results/
          if-no-files-found: ignore
          retention-days: 7
```

3. ဒီ Workflow မှာ ဘာတွေဖြစ်နေသလဲဆိုတာ နားလည်ပါ။

| Job | Steps | ဘာကြောင့် လိုအပ်သလဲ? |
|---|---|---|
| `Code Quality` | Checkout, Node/pnpm Setup, Install | Source Code နဲ့ တူညီတဲ့ Toolchain ရယူရန် |
| `Code Quality` | ESLint, Type Check | Code Quality နဲ့ Type Error စစ်ရန် |
| `Code Quality` | Vitest | Unit Logic စစ်ရန် |
| `Code Quality` | `pnpm audit` | High/Critical Dependency Advisory စစ်ရန် |
| `Playwright E2E` | Install Browser Dependencies | CI Runner မှာ Chromium ပြင်ဆင်ရန် |
| `Playwright E2E` | Production Build | Production Mode အတွက် Build ပြုလုပ်ရန် |
| `Playwright E2E` | Playwright | Production Build ကို Browser နဲ့ စမ်းရန် |
| `Playwright E2E` | Upload Artifact | HTML Report နဲ့ Test Trace ကို ပြန်ကြည့်နိုင်ရန် |

4. `pnpm/setup@v3.0.0` က `packageManager` နဲ့ `.nvmrc` ကို ဖတ်ပြီး pnpm နဲ့ Node.js ကို ပြင်ဆင်ပေးပါတယ်။ `cache: true` က pnpm Store ကို Cache လုပ်ပေးပြီး `install: false` က Action ကိုယ်တိုင် Install မလုပ်စေဘဲ နောက် Step မှာ `pnpm install --frozen-lockfile` ကို ထင်ရှားစွာ Run နိုင်စေပါတယ်။

5. `actions/checkout` နဲ့ `actions/upload-artifact` ကို Full Commit SHA နဲ့ Pin လုပ်ထားပါတယ်။ `pnpm/setup@v3.0.0` ကတော့ Verified Signature ပါတဲ့ Immutable Release Tag ဖြစ်ပါတယ်။ ဒီလို Pin လုပ်ထားခြင်းက Action Version ကို မထင်မှတ်ဘဲ ပြောင်းလဲသွားခြင်းကို လျှော့ချပေးပါတယ်။

6. `permissions: contents: read` က Workflow ရဲ့ GitHub Token Permission ကို အနည်းဆုံးလိုအပ်ချက်အထိ ကန့်သတ်ထားတာပါ။ ဒီ Workflow မှာ Production Secret မလိုအပ်အောင် ရေးထားပါတယ်။ Public Pull Request များအတွက်လည်း Fork မှလာတဲ့ Code ကို Secret မပေးဘဲ စစ်ဆေးနိုင်ပါတယ်။

7. `pnpm audit --audit-level high` က High နဲ့ Critical Severity အဆင့် Vulnerability တွေ တွေ့ပါက Job ကို Fail ဖြစ်စေပါမယ်။ Advisory တစ်ခုကြောင့် Fail ဖြစ်လျှင် Dependency Version နဲ့ Fix ရှိမရှိ စစ်ပါ။ `pnpm audit --fix` ကို အကြောင်းရင်းမသိဘဲ အလိုအလျောက် မလုပ်ပါနှင့်။

8. `Playwright E2E` Job က `needs: code-quality` ပါတဲ့အတွက် Code Quality Job အောင်မြင်ပြီးမှ စတင်ပါမယ်။ Production Build နဲ့ E2E Test ကို Job တစ်ခုတည်းမှာ လုပ်ထားတာကြောင့် `.next` Build Output ကို Job တစ်ခုကနေ တစ်ခု Artifact အဖြစ် သယ်စရာ မလိုပါ။

9. Report တွေကို `playwright-report/` နဲ့ `test-results/` ထဲမှာ သိမ်းထားပြီး GitHub Actions Run ရဲ့ **Artifacts** အဖြစ် ၇ ရက်ထားပါမယ်။ Run တစ်ခုချင်းစီမှာ Report ကို Download လုပ်ပြီး Test Failure နဲ့ Trace ကို ပြန်စစ်နိုင်ပါတယ်။

10. Workflow ဖိုင်ကို Local မှာ Commit လုပ်ပြီး Feature Branch ကနေ Push လုပ်ပါ။

```bash
git switch -c chore/add-ci-pipeline
git add .
git commit -m "ci: add lint unit and e2e checks"
git push -u origin chore/add-ci-pipeline
```

11. GitHub မှာ Pull Request ဖွင့်ပါ။ **Actions** Tab ကို သွားပြီး `Next.js CI` Workflow ကို စစ်ဆေးပါ။ `Code Quality` နဲ့ `Playwright E2E` နှစ်ခုလုံး အစိမ်းရောင်ဖြစ်ပြီး အောင်မြင်ကြောင်း စစ်ပါ။

**Database လိုအပ်သော E2E Test များအတွက် သတိပြုရန်:** ဒီအခြေခံ Workflow က Local Production Build ကို စမ်းသပ်ပြီး Production Database Secret မသုံးပါ။ Homepage Smoke Test ကဲ့သို့ Database မလိုအပ်သော User Flow များဖြင့် စတင်ပါ။ နောက်ပိုင်း Test တွေက Database လိုအပ်လာပါက သီးခြား Test Database / Neon Branch နဲ့ Synthetic Data ကို သုံးပါ။ Production `DATABASE_URL` ကို Pull Request Workflow ထဲ မထည့်ပါနှင့်။ Fork မှလာတဲ့ Public PR တွေမှာ Repository Secret များကို GitHub က မပေးပါ။ ဒီကန့်သတ်ချက်ကို ကျော်ရန် `pull_request_target` ကို သုံးပြီး Untrusted Code ကို Secret ပေးခြင်း မပြုလုပ်ပါနှင့်။

---

# 7. GitHub Branch Protection ဖွင့်ခြင်း

### Goal

`main` Branch ကို တိုက်ရိုက် Push လုပ်ခြင်း၊ CI မအောင်ဘဲ Merge လုပ်ခြင်းတို့ကို တားဆီးမယ့် Branch Protection Rule တစ်ခု သတ်မှတ်မယ်။

### Why

GitHub Free မှာ Public Repository အတွက် Branch Protection ကို အသုံးပြုနိုင်ပါတယ်။ Required Status Checks ကို ရွေးထားရင် CI Job မအောင်မြင်သေးသရွေ့ Pull Request ကို Merge မလုပ်နိုင်တော့ပါ။ ဒီ Tutorial မှာ Solo Developer အဖြစ် အသုံးပြုမယ်လို့ ယူဆထားတဲ့အတွက် Required Approval တစ်ခု ထားခြင်း မပါဝင်ပါ။ ကိုယ့် PR ကို ကိုယ်တိုင် Approve လုပ်လို့ မရနိုင်တဲ့ အခြေအနေကို ရှောင်ရှားတာ ဖြစ်ပါတယ်။

### Implementation + Action

**အရေးကြီးသော အစီအစဉ်:** Branch Protection ကို မဖွင့်ခင် CI Workflow ကို Default Branch (`main`) ထဲ တစ်ကြိမ် အရင်ရောက်စေပြီး GitHub မှာ Status Check ပေါ်လာကြောင်း စစ်ရပါမယ်။ ဒါက ပထမဆုံးအကြိမ် Setup လုပ်ရာမှာသာ လိုတဲ့ Bootstrap အဆင့်ပါ။

1. အပိုင်း 6 က CI Workflow ပါတဲ့ Pull Request ကို CI အောင်မြင်ပြီးမှ Merge လုပ်ပါ။ ဒီ Bootstrap PR ကို Branch Protection မဖွင့်ရသေးခင် Merge လုပ်ရတာ ဖြစ်ပါတယ်။
2. Merge ပြီးနောက် GitHub Repository မှာ **Settings → Branches** ကို သွားပါ။
3. **Add branch protection rule** ကို နှိပ်ပါ။ (GitHub UI Version အလိုက် **Add classic branch protection rule** သို့မဟုတ် Ruleset ဖန်တီးရန် လမ်းကြောင်းကို ပြနိုင်ပါတယ်။ ဒီ Tutorial မှာ Classic Branch Protection Rule နဲ့ ရှင်းပြထားပါတယ်။)
4. Branch name pattern နေရာမှာ `main` ထည့်ပါ။
5. အောက်ပါ Option များကို ဖွင့်ပါ။

| Setting | ရွေးချယ်ရန် |
|---|---|
| Require a pull request before merging | ဖွင့်ရန် |
| Require approvals | Solo Developer အတွက် မဖွင့်သေးရန် |
| Require status checks to pass before merging | ဖွင့်ရန် |
| Require branches to be up to date before merging | စတင်ချိန်မှာ မဖွင့်သေးနိုင်; Team/PR အခြေအနေအလိုက် နောက်မှ ဖွင့်ရန် |
| Do not allow bypassing the above settings | ရနိုင်ပါက ဖွင့်ရန် |
| Allow force pushes | မဖွင့်ရန် |
| Allow deletions | မဖွင့်ရန် |

6. `Require status checks to pass before merging` ကို ဖွင့်ပြီး Search Box ထဲမှာ Workflow က ထုတ်ပေးထားတဲ့ Job Status Check နှစ်ခုကို ရွေးပါ။ UI မှာ `Next.js CI / Code Quality` နဲ့ `Next.js CI / Playwright E2E` လို Workflow Name / Job Name ပေါင်းပြီး ပြနိုင်ပါတယ်။ အဓိကက အောက်ပါ Job Name နှစ်ခုနဲ့ ကိုက်ညီတဲ့ Check နှစ်ခုကို ရွေးထားဖို့ပါ။

```text
Code Quality
Playwright E2E
```

GitHub မှာ ဒီ Status Check နှစ်ခု မပေါ်သေးပါက Workflow ကို Default Branch ပေါ် အောင်မြင်စွာ Run ထားကြောင်း၊ Job `name` များ တိတိကျကျ ကိုက်ညီကြောင်း ပြန်စစ်ပါ။

7. **Create / Save changes** ကို နှိပ်ပါ။
8. Feature Branch အသစ်တစ်ခု ဖန်တီးပြီး PR ဖွင့်ပါ။ CI နှစ်ခုစလုံး အောင်မြင်မှသာ Merge လုပ်နိုင်ကြောင်း စမ်းသပ်ပါ။
9. `main` ကို တိုက်ရိုက် Push မလုပ်နိုင်တော့ကြောင်းလည်း စမ်းသပ်နိုင်ပါတယ်။ ကိုယ့် Branch Protection ကို မဖယ်ရှားဘဲ ပုံမှန် Pull Request Workflow ကိုပဲ ဆက်သုံးပါ။

**Solo Developer အတွက် အကြံပြုချက်:** Required Approvals ကို မဖွင့်ထားသော်လည်း Pull Request ဖွင့်ခြင်းနဲ့ Required Checks အောင်မြင်ခြင်းတို့ကို မဖြစ်မနေ သတ်မှတ်နိုင်ပါတယ်။ Team အဖြစ် လုပ်ကိုင်လာပါက Approval Requirement ကို ထပ်တိုးပါ။

---

# 8. Vercel Git Integration ဖြင့် Automatic Deployment

### Goal

GitHub မှာ Branch တစ်ခု Push လုပ်တိုင်း Preview Deployment ရရှိပြီး `main` ထဲ Merge လုပ်လိုက်တဲ့အခါ Production Deployment အလိုအလျောက် ဖြစ်စေမယ်။

### Why

Vercel Git Integration က GitHub Repository ရဲ့ Branch နဲ့ Commit များကို စောင့်ကြည့်ပြီး Preview နဲ့ Production Deployment များကို အလိုအလျောက် လုပ်ပေးနိုင်ပါတယ်။ ဒီနည်းလမ်းကို သုံးတဲ့အတွက် GitHub Actions ထဲမှာ Vercel Token ထည့်ရန်၊ `vercel deploy` Command ထည့်ရန် မလိုအပ်ပါ။ CI နဲ့ CD ကို သီးခြားထားနိုင်ပါတယ်။

### Implementation + Action

1. [Vercel Dashboard](https://vercel.com/dashboard) ကို ဖွင့်ပါ။
2. **Add New → Project** ကို ရွေးပါ။
3. GitHub Account ကို Connect လုပ်ပြီး Tutorial အတွက် ပြင်ဆင်ထားတဲ့ Public Repository ကို Import လုပ်ပါ။
4. Framework Preset ကို `Next.js` အဖြစ် Detect လုပ်ထားကြောင်း စစ်ပါ။
5. Root Directory မှန်ကန်ကြောင်း စစ်ပါ။ Next.js App က Repository Root မှာ ရှိပါက ပုံမှန် Default Setting ကို ထားနိုင်ပါတယ်။
6. Project Settings ထဲက **Git → Production Branch** မှာ `main` ကို သတ်မှတ်ပါ။
7. Project Settings ထဲမှာ Node.js Version ကို `26.x` သတ်မှတ်ပါ။ `package.json` ထဲက `engines.node` ကလည်း `26.x` ဖြစ်သင့်ပါတယ်။
8. Database လိုအပ်ချက်ရှိပြီးပါက နောက်အပိုင်းက Neon Integration ကို အရင်လုပ်ပါ။ Build အချိန် Database လိုအပ်တဲ့ App ဆိုလျှင် Database Environment Variables မရှိဘဲ Production Deploy မလုပ်ပါနှင့်။
9. အောက်ပါ Workflow ကို စမ်းသပ်ပါ။

| လုပ်ဆောင်ချက် | Vercel ရလဒ် |
|---|---|
| `feat/...` Branch ကို Push | Preview Deployment |
| Pull Request ဖွင့် | Preview URL ကို PR ထဲ ပြသနိုင် |
| `main` ထဲ Merge | Production Deployment |

10. Pull Request ထဲက Vercel Preview URL ကို ဖွင့်ပြီး UI, Navigation, Form, Responsive Layout နဲ့ အရေးကြီး User Flow များကို ကိုယ်တိုင်စစ်ပါ။ GitHub Actions CI မအောင်မြင်ပါက Merge မလုပ်ပါနှင့်။

**သတိ:** Preview Deployment က CI အောင်မြင်မှသာ ဖန်တီးမယ်လို့ မယူဆပါနှင့်။ Vercel Git Integration က PR အတွက် Preview ကို သီးခြားစတင်နိုင်ပါတယ်။ Merge ကိုတော့ GitHub Branch Protection က Required CI Checks အောင်မြင်မှသာ ခွင့်ပြုပါမယ်။

---

# 9. Neon Database ကို Vercel နဲ့ ချိတ်ဆက်ခြင်း

### Goal

Development, Preview နဲ့ Production Environment များအတွက် သင့်တော်တဲ့ Neon PostgreSQL Database Connection ကို ရရှိစေပြီး Preview Deployment တစ်ခုချင်းစီအတွက် သီးခြား Database Branch ဖန်တီးစေမယ်။

### Why

Preview Environment တစ်ခုက Production Database ကို တိုက်ရိုက်သုံးနေပါက Test Data က Production Data ကို ထိခိုက်နိုင်ပါတယ်။ Neon Preview Branching က Preview Deployment တစ်ခုချင်းစီအတွက် သီးခြား Branch ပေးနိုင်ပြီး Vercel Environment Variables ကိုလည်း ချိတ်ဆက်ပေးနိုင်ပါတယ်။

ဒီ Tutorial မှာ ရှိပြီးသား Neon Account / Project ကို ဆက်သုံးလိုသူအတွက် **Neon-Managed Integration (Link Existing Neon Account)** ကို ရွေးချယ်ထားပါတယ်။ ဒီပုံစံမှာ Neon Account နဲ့ Database Project ကို Neon ဘက်မှာ ဆက်လက်စီမံနိုင်ပါတယ်။

### Implementation + Action

1. Neon Console ကို ဖွင့်ပါ။
2. ချိတ်ဆက်မယ့် Neon Project ထဲက **Integrations** ကို သွားပြီး Vercel အတွက် **Add** ကို နှိပ်ပါ။
3. **Install from Vercel Marketplace** ကို ရွေးပါ။
4. Vercel မှာ Neon Integration ကို Install လုပ်ပြီး **Link Existing Neon Account** ကို ရွေးပါ။
5. Vercel Account / Team နဲ့ ချိတ်ဆက်မယ့် Vercel Project ကို ရွေးပါ။
6. Production အတွက် Neon Branch, Database နဲ့ Role ကို ရွေးပါ။
7. Preview Branch များ အတွက် Neon Integration က သီးခြား Database Branch ဖန်တီးပေးနိုင်ကြောင်း စစ်ပါ။ Setup မှာ ရနိုင်ပါက Git Branch ပိတ်သိမ်း/ဖျက်သိမ်းပြီးနောက် Obsolete Neon Branch များကို အလိုအလျောက် ဖယ်ရှားနိုင်သော Option ကို ဖွင့်ထားပါ။
8. Vercel Project ရဲ့ **Settings → Environment Variables** ထဲမှာ Integration က Production / Development အတွက် ထည့်ပေးထားတဲ့ Variable များ ရှိကြောင်း စစ်ပါ။ Preview Deployment အတွက် Connection Variables များကို Deployment တစ်ခုချင်းစီမှာ Dynamic Injection လုပ်ပေးတာဖြစ်ပြီး ပုံမှန် Environment Variables List ထဲက တန်ဖိုးတစ်ခုတည်းကို မျှဝေသုံးတာ မဟုတ်ပါ။ အဓိက Variable များက—

| Variable | အသုံးပြုပုံ |
|---|---|
| `DATABASE_URL` | Pooled Connection — Application Runtime အတွက် သင့်တော် |
| `DATABASE_URL_UNPOOLED` | Direct Connection — Migration / Tooling အချို့အတွက် |

9. Application Code က `process.env.DATABASE_URL` ကို အသုံးပြုနေကြောင်း စစ်ပါ။ ORM သို့မဟုတ် Database Client က Direct Connection လိုအပ်ပါက `DATABASE_URL_UNPOOLED` ကို သင့် Tool ရဲ့ လမ်းညွှန်ချက်အတိုင်း အသုံးပြုပါ။
10. Local Development အတွက် Neon Connection String ကို `.env.local` ထဲမှာ ထည့်ပါ။ ဥပမာ—

```dotenv
DATABASE_URL="<YOUR_NEON_POOLED_CONNECTION_STRING>"
DATABASE_URL_UNPOOLED="<YOUR_NEON_DIRECT_CONNECTION_STRING>"
```

11. `.env.local` ကို Git ထဲ Commit မလုပ်ပါနှင့်။ `.gitignore` Rule က Ignore လုပ်ထားကြောင်း စစ်ပါ။ `NEXT_PUBLIC_DATABASE_URL` ကဲ့သို့ Public Prefix တပ်ပြီး Database Secret များကို Browser ဘက် မပို့ပါနှင့်။
12. Vercel မှာ Environment Variables အသစ် ထည့်ခြင်း/ပြင်ဆင်ခြင်း ပြုလုပ်ပြီးပါက အဲဒီ Variables ကို အသုံးပြုမည့် Deployment ကို ပြန် Build / Redeploy လုပ်ပါ။
13. Feature Branch အသစ်တစ်ခု Push လုပ်ပြီး Preview Deployment တစ်ခု ဖန်တီးပါ။ Neon Console ထဲမှာ သက်ဆိုင်ရာ Preview Branch ပေါ်လာကြောင်း စစ်ပါ။ Preview မှာ Test Data ထည့်ကြည့်ပြီး Production Database ကို မပြောင်းလဲကြောင်း စစ်ပါ။ Neon Preview Branch တစ်ခုစီမှာ ကိုယ်ပိုင် Compute ရှိနိုင်ပြီး Preview အများကြီး တစ်ပြိုင်နက် ဖန်တီးထားပါက Project ရဲ့ Active Compute Limit ကို ရောက်နိုင်ပါတယ်။ မလိုအပ်တော့တဲ့ Preview Branch များကို Cleanup လုပ်ပြီး Idle Compute များကို Scale-to-zero ဖြစ်စေပါ။

**Preview Data အတွက် အရေးကြီးသော လုံခြုံရေးသတိပေးချက်:** Neon Preview Branch များသည် Neon Project ရဲ့ Default Branch ကနေ အခြေခံကူးယူဖန်တီးနိုင်ပါတယ်။ ဒါကြောင့် Default Branch ထဲမှာ တကယ့် User Personal Data ရှိနေပါက Preview Branch မှာလည်း အဲဒီ Data ပါလာနိုင်ပါတယ်။ Preview အတွက် Synthetic / Masked Data ကို အသုံးပြုပါ။ Preview Database Branch ကို သီးခြားဖန်တီးထားတာဟာ Data ကို အလိုအလျောက် ဖျောက်ပေးထားတယ်လို့ မဆိုလိုပါ။

**Database Migration အတွက် မှတ်ချက်:** ဒီ Tutorial မှာ Prisma, Drizzle သို့မဟုတ် အခြား Migration Tool တစ်ခုကို မရွေးချယ်ထားပါ။ Schema Migration ကို Production Deployment နဲ့ အလိုအလျောက် ချိတ်ဆက်ဖို့ မကြိုးစားသေးပါနှင့်။ ကိုယ့် Project မှာ ORM / Migration Tool သတ်မှတ်ပြီးမှ Preview နဲ့ Production အတွက် Safe Migration Command ကို သီးခြားသတ်မှတ်ပါ။ Production Schema ကို အလိုအလျောက် ဖျက်ပစ်နိုင်တဲ့ `db push` သို့မဟုတ် Destructive Migration များကို မစစ်ဆေးဘဲ မ Run ပါနှင့်။

---

# 10. Dependabot ဖြင့် Dependency Update များ စီမံခြင်း

### Goal

GitHub Actions နဲ့ npm Ecosystem Dependency များအတွက် Version Update Pull Request များ အလိုအလျောက် ရရှိစေမယ်။

### Why

Dependency များကို အချိန်ကြာမြင့်စွာ မ Update ဘဲထားပါက Bug Fix, Compatibility Update နဲ့ Security Fix များ နောက်ကျနိုင်ပါတယ်။ Dependabot က Update PR များဖွင့်ပေးပြီး အဲဒီ PR တွေကို CI ဖြင့် ပြန်စစ်နိုင်ပါတယ်။

### Implementation + Action

1. `.github/dependabot.yml` ဖန်တီးပါ။

```yaml
version: 2
updates:
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"

  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
```

2. File ကို Commit လုပ်ပြီး Push လုပ်ပါ။

```bash
git add .github/dependabot.yml
git commit -m "chore: configure Dependabot updates"
git push
```

3. GitHub Repository ရဲ့ **Insights → Dependency Graph → Dependabot** အပိုင်းမှာ Update PR များ စီမံမှုကို စစ်ပါ။ Dependabot PR များမှာလည်း `Code Quality` နဲ့ `Playwright E2E` Required Checks အောင်မြင်မှသာ Merge လုပ်ပါ။

Dependabot က Version Update ကို အလိုအလျောက် တင်ပေးတာသာ ဖြစ်ပါတယ်။ Changelog နဲ့ Breaking Changes ကို ဖတ်ရှုပြီး CI အောင်မြင်ကြောင်း စစ်ပြီးမှ Merge လုပ်ပါ။

---

# 11. Workflow အပြည့်အစုံကို စမ်းသပ်ခြင်း

### Goal

Local Development ကနေ Production Deployment အထိ CI/CD လမ်းကြောင်းတစ်ခုလုံး အမှန်တကယ် အလုပ်လုပ်ကြောင်း စမ်းသပ်မယ်။

### Why

YAML ဖိုင်တစ်ခု ရေးပြီးသွားတာနဲ့ CI/CD အောင်မြင်ပြီလို့ မဆိုနိုင်ပါ။ Pull Request, Required Checks, Preview Deployment, Database Branch နဲ့ Production Deployment တို့ အမှန်တကယ် ချိတ်ဆက်အလုပ်လုပ်ကြောင်း စမ်းသပ်ဖို့ လိုပါတယ်။

### Implementation + Action

1. Feature Branch အသစ်ဖန်တီးပါ။

```bash
git switch main
git pull origin main
git switch -c feat/verify-cicd-workflow
```

2. UI သို့မဟုတ် Logic မှာ သေးငယ်တဲ့ ပြောင်းလဲမှုတစ်ခု ပြုလုပ်ပါ။ ထိုပြောင်းလဲမှုအတွက် လိုအပ်ပါက Vitest / Playwright Test တစ်ခု ထပ်ရေးပါ။
3. Local Quality Checks အားလုံး Run ပါ။

```bash
pnpm lint
pnpm exec next typegen
pnpm typecheck
pnpm test:unit
pnpm audit --audit-level high
pnpm build
pnpm test:e2e
```

4. အားလုံး အောင်မြင်မှ Commit / Push လုပ်ပါ။

```bash
git add .
git commit -m "test: verify CI CD workflow"
git push -u origin feat/verify-cicd-workflow
```

5. GitHub မှာ Pull Request ဖွင့်ပါ။ **Checks** Tab မှာ `Code Quality` နဲ့ `Playwright E2E` နှစ်ခု အောင်မြင်ကြောင်း စစ်ပါ။
6. Vercel Preview URL ကို ဖွင့်ပြီး UI နဲ့ User Flow များကို လက်တွေ့စစ်ပါ။ Neon Preview Branch ကိုလည်း သက်ဆိုင်ရာ Neon Project ထဲမှာ စစ်ပါ။
7. GitHub က CI အောင်မြင်ကြောင်း ပြပြီး Branch Protection က Merge ကို ခွင့်ပြုမှသာ PR ကို Merge လုပ်ပါ။
8. Merge ပြီးနောက် Vercel Production Deployment အောင်မြင်ကြောင်း စစ်ပါ။ Live Website ကို ဖွင့်ပြီး အရေးကြီး User Flow များ အလုပ်လုပ်ကြောင်း စစ်ပါ။
9. GitHub Actions Run ရဲ့ Artifacts ထဲက `playwright-report` ကို Download လုပ်ပြီး Test Result / Trace များကို ပြန်ကြည့်ပါ။

**E2E Database Test များ တိုးချဲ့လိုပါက:** CI မှာ Dedicated Test Database Branch နဲ့ Synthetic Data ကို သုံးပါ။ Preview Environment မှာ Neon Integration က ပေးတဲ့ သီးခြား Database ကို သုံးနိုင်ပါတယ်။ Production Database ကို Test မလုပ်ပါနှင့်။

---

# 12. ပြဿနာဖြေရှင်းခြင်း (Troubleshooting)

### Goal

CI/CD Run Fail ဖြစ်တဲ့အခါ Error ရဲ့ အကြောင်းရင်းကို သိရှိပြီး သင့်တော်တဲ့နေရာမှာ ပြင်ဆင်နိုင်မယ်။

### Why

CI Fail တိုင်း GitHub Actions ပြဿနာ မဟုတ်ပါ။ Local Code Error, Version မကိုက်ညီမှု, Lockfile, Test Selector, Environment Variable နဲ့ Database Configuration စတဲ့ အကြောင်းရင်းများကြောင့်လည်း Fail ဖြစ်နိုင်ပါတယ်။

### Implementation + Action

| Error / ပြဿနာ | စစ်ဆေးရန် / ဖြေရှင်းရန် |
|---|---|
| `ERR_PNPM_OUTDATED_LOCKFILE` | `package.json` နဲ့ `pnpm-lock.yaml` ကို Local မှာ `pnpm install` လုပ်ပြီး Lockfile ကို Commit လုပ်ပါ။ |
| `pnpm: command not found` | `pnpm/setup@v3.0.0`, `packageManager` နဲ့ `.nvmrc` ကို စစ်ပါ။ |
| `next typegen` မရှိ | Next.js Version ကို စစ်ပါ။ Next.js 15.5 မတိုင်မီ Version ဖြစ်ပါက Step ကို လိုအပ်သလို ဖယ်ပါ သို့မဟုတ် Upgrade လုပ်ပါ။ |
| ESLint Config Error | `eslint.config.mjs`, ESLint Version နဲ့ `eslint-config-next` Compatibility ကို စစ်ပါ။ |
| Vitest `window is not defined` | `vitest.config.ts` မှာ `environment: 'jsdom'` ရှိမရှိ စစ်ပါ။ |
| Playwright browser missing | `pnpm exec playwright install --with-deps chromium` ကို စစ်ပါ။ |
| Playwright page မဖွင့်နိုင် | CI မှာ `pnpm build` အောင်မြင်ပြီး `pnpm start` ကို WebServer က စတင်နိုင်မနိုင် စစ်ပါ။ |
| Playwright `h1` မတွေ့ | ကိုယ့် Homepage ရဲ့ တကယ့် Heading / Role ကို Test Selector နဲ့ ကိုက်ညီအောင် ပြင်ပါ။ |
| `DATABASE_URL` မရှိ | Vercel Project Environment Variables / Neon Integration နဲ့ Local `.env.local` ကို သီးခြားစစ်ပါ။ Secret ကို Git ထဲ မထည့်ပါနှင့်။ |
| Neon Integration က Environment Variable ထည့်မရ | Vercel မှာ ရှိပြီးသား `DATABASE_URL`, `PGHOST`, `PGUSER` စတဲ့ တူညီသော Variable များနဲ့ Conflict ဖြစ်မဖြစ် စစ်ပါ။ လိုအပ်ပါက အဟောင်းကို ပြင်ဆင်ပြီး Integration ကို ပြန်စစ်ပါ။ |
| CI Required Check မပေါ် | Workflow ကို Default Branch မှာ Run ထားကြောင်းနဲ့ Job `name` ကို စစ်ပါ။ Branch Protection မှာ ပြန်ရွေးပါ။ |
| Dependency Audit Fail | Advisory ကို စစ်ဆေးပြီး လိုအပ်သည့် Package ကို Safe Version သို့ Update လုပ်ကာ Lockfile Commit လုပ်ပါ။ |
| Neon Preview Branch မပေါ် | Vercel-Neon Integration Status, ချိတ်ထားသော Vercel Project, Selected Neon Project/Role နဲ့ Obsolete Branch Cleanup Setting ကို စစ်ပါ။ |

Error ဖြေရှင်းရာမှာ GitHub Actions Run ထဲက **Failed Step** ကို အရင်ဖွင့်ပြီး Error Message ကို ဖတ်ပါ။ Local မှာ အဲဒီ Command ကို Run ပြီး ပြန်စမ်းပါ။

---

# 13. Basic Rollback နားလည်ခြင်း

### Goal

Production Deployment မှာ ပြဿနာဖြစ်လာပါက ယခင်အလုပ်လုပ်နေတဲ့ Version ကို အမြန်ပြန်ရောက်စေနိုင်မယ့် အခြေခံနည်းလမ်းကို သိထားမယ်။

### Why

Deployment အသစ်တိုင်း အောင်မြင်မယ်လို့ အာမမခံနိုင်ပါ။ Rollback Plan ရှိထားခြင်းက Production ပြဿနာ ဖြစ်နေချိန်မှာ Downtime ကို လျှော့ချနိုင်ပါတယ်။ Vercel က Instant Rollback ကို ပံ့ပိုးပေးပေမယ့် Database Schema Change ကို အလိုအလျောက် နောက်ပြန်ပြောင်းပေးတာ မဟုတ်ပါ။

### Implementation + Action

1. Vercel Dashboard ထဲက Project ကို ဖွင့်ပါ။
2. **Deployments** ကို သွားပါ။
3. ယခင်က အောင်မြင်ခဲ့တဲ့ Production Deployment ကို ရှာပါ။
4. Deployment Menu ထဲမှာ ရရှိနိုင်တဲ့ **Promote to Production / Rollback** Action ကို ရွေးပါ။ UI Version နဲ့ Deployment State အလိုက် စကားလုံးကွာနိုင်ပါတယ်။
5. Rollback ပြီးပါက Live Domain ကို ဖွင့်ပြီး အရေးကြီး Page များနဲ့ User Flow များကို စမ်းသပ်ပါ။
6. နောက်ပိုင်းမှာ Bug Fix Branch ဖန်တီးပြီး PR ဖြင့် ပြင်ဆင်ချက်ကို ထည့်ပါ။

**Database သတိပေးချက်:** Application Code ကို Rollback လုပ်ခြင်းနဲ့ Database Schema ကို Rollback လုပ်ခြင်းက မတူပါ။ Production Database Migration ပြုလုပ်မယ်ဆိုပါက Backward-Compatible Migration နည်းလမ်းကို အသုံးပြုပါ။ Backup / Recovery Procedure မရှိဘဲ Destructive Migration မလုပ်ပါနှင့်။

---

# 14. Tutorial ပြီးဆုံးမှု စစ်ဆေးရန် Checklist

### Goal

ဒီ Tutorial ထဲက အဓိက CI/CD အစိတ်အပိုင်းအားလုံး အလုပ်လုပ်နေကြောင်း နောက်ဆုံးစစ်ဆေးမယ်။

### Why

အဆင့်တစ်ခုချင်းစီ ပြီးသွားသော်လည်း စနစ်တစ်ခုလုံး အောင်မြင်စွာ ချိတ်ဆက်ထားကြောင်း အတည်ပြုဖို့ Final Checklist လိုအပ်ပါတယ်။

### Implementation + Action

- [ ] Repository ကို Public ပြောင်းမီ Git History နဲ့ Secrets ကို စစ်ဆေးပြီးဖြစ်သည်။
- [ ] `.env*` Files များ Git ထဲ မပါဝင်ပါ။
- [ ] `.nvmrc` နဲ့ `package.json` ထဲမှာ Node.js `26.x` သတ်မှတ်ထားသည်။
- [ ] `packageManager` နဲ့ Lockfile က pnpm Version ကို တစ်သမတ်တည်း ထိန်းထားသည်။
- [ ] ESLint Local Check အောင်မြင်သည်။
- [ ] TypeScript Type Check အောင်မြင်သည်။
- [ ] Vitest Unit Tests အောင်မြင်သည်။
- [ ] Playwright E2E Tests အောင်မြင်သည်။
- [ ] `pnpm audit --audit-level high` အောင်မြင်သည်။
- [ ] Production Build အောင်မြင်သည်။
- [ ] GitHub Actions `Code Quality` Job အောင်မြင်သည်။
- [ ] GitHub Actions `Playwright E2E` Job အောင်မြင်သည်။
- [ ] Playwright Report / Trace Artifacts များ ရရှိသည်။
- [ ] `main` Branch ပေါ် Branch Protection Rule ဖွင့်ထားသည်။
- [ ] Required Status Checks အဖြစ် `Code Quality` နဲ့ `Playwright E2E` ရွေးထားသည်။
- [ ] Vercel Preview Deployment အောင်မြင်သည်။
- [ ] Neon Preview Database Branch ဖန်တီးထားကြောင်း စစ်ပြီးဖြစ်သည်။
- [ ] PR Merge ပြီးနောက် Vercel Production Deployment အောင်မြင်သည်။
- [ ] Rollback လုပ်နည်းကို သိရှိပြီးဖြစ်သည်။

Checklist အားလုံးပြီးပါက ဒီ Junior Next.js CI/CD Workflow ရဲ့ အခြေခံ Implementation ကို ပြီးမြောက်ပါပြီ။

---

## Official Documentation & References

ဒီ Tutorial ကို ပြင်ဆင်ရာမှာ အောက်ပါ Official Documentation / Release Sources များကို အခြေခံထားသည်။ Version နှင့် Setting များ ပြောင်းလဲနိုင်သောကြောင့် အနာဂတ်တွင် ပြန်အသုံးပြုမည်ဆိုပါက ဒီရင်းမြစ်များကို ပြန်လည်စစ်ဆေးပါ။

### GitHub

- [GitHub — Managing protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches)
- [GitHub Actions — Secure use](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)
- [GitHub — Dependabot version updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-version-updates)
- [actions/checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1)
- [actions/upload-artifact v7.0.2](https://github.com/actions/upload-artifact/releases/tag/v7.0.2)

### Node.js / pnpm

- [Node.js Release Schedule](https://github.com/nodejs/Release)
- [Vercel — Supported Node.js Versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- [pnpm — Releases](https://github.com/pnpm/pnpm/releases)
- [pnpm/setup v3.0.0](https://github.com/pnpm/setup/releases/tag/v3.0.0)
- [pnpm — Audit](https://pnpm.io/cli/audit)

### Next.js / Testing

- [Next.js — Installation and Linting](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js — ESLint](https://nextjs.org/docs/app/api-reference/config/eslint)
- [Next.js — Vitest](https://nextjs.org/docs/app/guides/testing/vitest)
- [Next.js — Testing Overview](https://nextjs.org/docs/app/guides/testing)
- [Playwright — Continuous Integration](https://playwright.dev/docs/ci)
- [Playwright — Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright — Web Server Configuration](https://playwright.dev/docs/test-webserver)

### Vercel / Neon

- [Vercel — Deploying Git Repositories](https://vercel.com/docs/git)
- [Neon — Neon-Managed Vercel Integration](https://neon.com/docs/guides/neon-managed-vercel-integration)

### Secret Scanning

- [Gitleaks — Scan Git Repositories for Secrets](https://github.com/gitleaks/gitleaks)

---

**Tutorial Version:** 1.0.0  
**Language:** မြန်မာဘာသာ (Technical Terms များကို English အတိုင်း ထိန်းသိမ်းထားသည်)  
**Learning Workflow:** Goal → Why → Implementation + Action
