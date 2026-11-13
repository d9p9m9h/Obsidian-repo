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
