### Stage 1 · Step 1 — Install Playwright

စတင်ရန် အသင့်ဖြစ်ပြီ

လုပ်ဆောင်ရမယ့်နေရာ

VS Code Terminal မှာ လက်ရှိ Next.js project root ကို ဖွင့်ထားပါ။

```powershell
C:\__d9p__\nextjs-dashboard-learning
```

၁။ Playwright ကို Install လုပ်ပါ။

```powershell
pnpm add -D @playwright/test
```

ဒီ command က အောက်ပါဖိုင်နှစ်ခုကို ပြင်ဆင်ပါလိမ့်မယ်။

* `package.json` — `@playwright/test` ကို `devDependencies` ထဲ ထည့်မယ်။

* `pnpm-lock.yaml` — Dependency lockfile ကို update လုပ်မယ်။

၂။ Installation ကို Verify လုပ်ပါ။

Installation အောင်မြင်ရင် အောက်ပါ command နှစ်ခုကို အသုံးပြုပါ။

```powershell
pnpm exec playwright --version
```

```powershell
pnpm list @playwright/test --depth 0
```

မျှော်လင့်ထားတဲ့ရလဒ်

Playwright version နဲ့ `@playwright/test` package ကို project ထဲမှာ တွေ့ရပါမယ်။

ဒီအဆင့်မှာ ရပ်ထားပါ။ Browser (Chromium) ကို မထည့်သွင်းသေးပါနဲ့။

Command တွေ run ပြီးရလာတဲ့ Terminal Output ကို ပြန်ပို့ပေးပါ။ အဲဒီရလဒ်ကို စစ်ဆေးပြီးမှ နောက်တစ်ဆင့်ဖြစ်တဲ့ Chromium Installation ကို ဆက်လုပ်ကြမယ်။

---
### Stage 1 · Step 2 — Install Chromium

Playwright package install လုပ်တာနဲ့ Browser binary ပါ တစ်ခါတည်း install ဖြစ်တာ မဟုတ်ပါဘူး။ Playwright က Browser version ကို သီးခြား download လုပ်ဖို့ လိုပါတယ်။ Playwright +1

အခု Chromium တစ်ခုတည်း ပဲ install လုပ်ပါမယ်။ ပထမဆုံး E2E tests တွေအတွက် လုံလောက်ပါတယ်။

၁။ Chromium Install လုပ်ပါ။

```powershell
pnpm exec playwright install chromium
```

၂။ Installation ကို Verify လုပ်ပါ။

```powershell
pnpm exec playwright install --list
```

မျှော်လင့်ထားတဲ့ရလဒ်က Installed browsers စာရင်းထဲမှာ Chromium ပါဝင်နေဖို့ ဖြစ်ပါတယ်။

Browser binaries တွေကို ပုံမှန်အားဖြင့် Windows မှာ `%USERPROFILE%\AppData\Local\ms-playwright` ထဲ သိမ်းဆည်းပါတယ်။ Playwright

ဒီအဆင့်မှာ `playwright.config.ts` နဲ့ test files တွေ မဖန်တီးသေးပါဘူး။

Chromium Installation ပြီးရင် Terminal Output ကို ပို့ပေးပါ။ အဲဒီနောက် Project configuration ကို စတင်တည်ဆောက်ပါမယ်။

---
Worked for 53s

PASS

Stage 1 · Step 2 — Chromium Installation အောင်မြင်ပါပြီ

Terminal Output အရ လိုအပ်တဲ့ Browser files တွေ download လုပ်ပြီးပါပြီ။

| Component          | Version / Status |
| ------------------ | ---------------- |
| Playwright         | 1.65.0           |
| Chrome for Testing | 158.0.8127.18    |
| Chromium Browser   |                  |
| Headless Shell     |                  |
| FFmpeg             |                  |

`chromium-1208` အဟောင်းနဲ့ မလိုတော့တဲ့ browser files တွေကို ဖယ်ရှားတာက ပုံမှန်ဖြစ်စဉ်ပါ။ Playwright က မိမိ version နဲ့ ကိုက်ညီတဲ့ browser revision ကို အသုံးပြုပါတယ်။

`install --list` မှာလည်း Chromium installation လမ်းကြောင်းတွေကို ပြန်လည်အတည်ပြုနိုင်ပါတယ်။

ဆက်ပြီး Stage 1 · Step 3 — Playwright Configuration ကို တည်ဆောက်ပါမယ်။

ဒီအဆင့်မှာ Playwright ကို Next.js development server နဲ့ ချိတ်ဆက်ပေးမယ်။ Test တွေ run တဲ့အခါ server ကို အလိုအလျောက် စတင်စေပြီး Chromium ကို အသုံးပြုစေပါမယ်။ Playwright ရဲ့ `webServer` နဲ့ `baseURL` က ဒီလို workflow အတွက် ရည်ရွယ်ထားတာပါ။ Playwright +1

### ၁။ `playwright.config.ts` ဖိုင်ဖန်တီးပါ

Project root မှာ ဖိုင်အသစ်ဖန်တီးပါ။

တည်နေရာ — `nextjs-dashboard-learning/playwright.config.ts`

အောက်ပါ code ကို ထည့်ပါ။

```typescript

import { defineConfig } from '@playwright/test';

export default defineConfig({
  // E2E test files location
  testDir: './tests',

  // Keep tests sequential while the project is small
  fullyParallel: false,

  // Generate an HTML report
  reporter: 'html',

  // Save screenshots, traces, and other test artifacts
  outputDir: './test-results',

  use: {
    // Local Next.js development server
    baseURL: 'http://127.0.0.1:3000',

    // Use Chromium only for now
    browserName: 'chromium',

    // Capture evidence when a test fails
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  // Start Next.js automatically before running E2E tests
  webServer: {
    command: 'pnpm dev',
    url: 'http://127.0.0.1:3000/dashboard/customers',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
```

ဘာကြောင့် ဒီလိုသတ်မှတ်ထားတာလဲ?

* `testDir` — E2E test files တွေကို `tests/` ထဲမှာ ထားမယ်။

* `baseURL` — Test ထဲမှာ full URL အစား `/dashboard/customers` လို့ ရေးနိုင်မယ်။

* `browserName` — လောလောဆယ် Chromium တစ်ခုတည်း အသုံးပြုမယ်။

* `screenshot` နဲ့ `trace` — Test fail ဖြစ်တဲ့အခါ debugging အတွက် evidence သိမ်းမယ်။

* `webServer` — `pnpm dev` ကို အလိုအလျောက် run မယ်။

* `reuseExistingServer` — Local မှာ Next.js server ဖွင့်ထားပြီးသားဆိုရင် ပြန်အသုံးပြုမယ်။ CI မှာတော့ server အသစ်ကို စတင်မယ်။

### ၂။ `.gitignore` ကို ပြင်ဆင်ပါ

Playwright က ထုတ်ပေးမယ့် test artifacts တွေကို Git ထဲ မတင်မိစေဖို့ `.gitignore` ရဲ့ အောက်ဆုံးမှာ ထည့်ပါ။

```gitignore
# Playwright
/test-results/
/playwright-report/
```

### ၃။ အခုအဆင့်မှာ ရပ်ပါ

`playwright.config.ts` နဲ့ `.gitignore` ကို ပြင်ဆင်ပြီးတဲ့အခါ ဒီနှစ်ခုကို ပို့ပေးပါ။

* `playwright.config.ts` ရဲ့ contents

* `.gitignore` ရဲ့ နောက်ဆုံးပိုင်း

အဲဒါတွေကို စစ်ဆေးပြီးမှ configuration မှန်ကန်မှုကို Verify လုပ်ပါမယ်။

မှတ်ချက်: GitHub Actions, Vercel နဲ့ Neon configuration တွေကို ဒီအဆင့်မှာ မပြောင်းပါဘူး။
