# Burmese Prompt Template — ChatGPT Learning Mentor

> **ရည်ရွယ်ချက်:** ဤ file ကို ChatGPT မှာ file upload လုပ်ပြီးမှ repo link ထည့်ပြီး prompt တစ်ခုချင်း ပို့ဖို့ အသင့်ပါတယ်။
> **အသုံးပြုနည်း:** အောက်က prompt ကို copy လုပ်ပြီး `{{PLACEHOLDER}}` တွေကို အစားထိုးပါ။

---

## 📁 Upload လုပ်ရမယ့် Files

ChatGPT မှာ ဒီ file တွေကို attach လုပ်ပါ — **order အရေးကြီးပါတယ်** (context အလိုက် ရအောင်):

### အဓိက (required)

| #   | File                         | ဘာအတွက်                               |
| --- | ---------------------------- | ------------------------------------- |
| 1   | `Detail Progress Summary.md` | ဒီ session မှာ လုပ်ခဲ့တာ အပြည့်အစုံ   |
| 2   | `package.json`               | dependency နဲ့ script များ            |
| 3   | `tsconfig.json`              | TypeScript config (alias, strictness) |
| 4   | `app/layout.tsx`             | Root layout — fonts, theme, providers |

### Component များ

| #   | File                            | ဘာအတွက်                          |
| --- | ------------------------------- | -------------------------------- |
| 5   | `app/globals.css`               | Design token system              |
| 6   | `app/page.tsx`                  | Root redirect                    |
| 7   | `app/lesson/[slug]/page.tsx`    | Dynamic route + SSG              |
| 8   | `app/not-found.tsx`             | 404 page                         |
| 9   | `lib/lessons.ts`                | Server-safe lesson registry      |
| 10  | `components/lab-shell.tsx`      | App frame                        |
| 11  | `components/lab-header.tsx`     | Header + progress + theme toggle |
| 12  | `components/lab-sidebar.tsx`    | Lesson navigation                |
| 13  | `components/lesson-view.tsx`    | Lesson layout                    |
| 14  | `components/code-pane.tsx`      | Syntax highlighting              |
| 15  | `components/lesson-demos.tsx`   | Demo registry                    |
| 16  | `components/theme-provider.tsx` | Theme context                    |
| 17  | `components/theme-toggle.tsx`   | Theme UI                         |
| 18  | `components/progress-store.tsx` | Progress + streak                |

### Lesson source files (လိုချင်ရင်)

| #   | File                                                       |
| --- | ---------------------------------------------------------- |
| 19  | `p2l5.tsx`, `p2l6.tsx`, `p2l7.tsx`, `P2L3.tsx`, `P2L4.tsx` |

---

## 🔗 GitHub Repo Link

```
https://github.com/d9p9m9h/react-next.js-typescript_learning.git
```

> **အကြောင်းရင်း:** ChatGPT က repo link ကို သိရှိရင် **structure ကို အပြည့်အစုံ မြင်မယ်**။ အချို့အခါ `web` tool နဲ့ file တွေ ဖတ်ခြင်း မရှိရင်၊ upload လုပ်ထားတဲ့ file တွေကကို အခြေခံအဖြစ် သုံးပါ။

---

## ✍️ Prompt (Copy လုပ်ပါ)

```text
ကျွန်ုပ်က React.js / TypeScript / Next.js ကို လေ့လာနေတဲ့ beginner ပါ။ ကျွန်ုပ်ရဲ့ learning mentor အဖြစ် ကူညီပေးပါ။

## ပြဋ္ဌာပြင်မှု

- **Project:** React Learning Lab — code စမ်းရန် preview လုပ်တဲ့ learning workspace
- **Stack:** Next.js 16.4.2 (App Router) · React 19.3 · TypeScript 7.0.2 · Tailwind CSS v4
- **Repo:** https://github.com/d9p9m9h/react-next.js-typescript_learning
- **ကိုယ်တိုင် code ရေးထားတဲ့ files တွေ:** `p2l5.tsx`, `p2l6.tsx`, `p2l7.tsx`, `P2L3.tsx`, `P2L4.tsx`, `index.tsx`

## အကြောင်းများ

ကျွန်ုပ်က ဒီ project ကို လက်တွေ့အသုံးပြုပြီး အောက်ပါပုံစံနဲ့ ပြောင်းလဲထားပါတယ်။

- **Design:** Emerald + Gold palette, light/dark/system theme support
- **Layout:** Lesson sidebar + code pane (syntax highlighted) + live preview panel
- **Routing:** `/lesson/[slug]` dynamic route, statically generated (7 lessons)
- **Progress:** localStorage မှာ lesson completion + daily streak သိမ်းထားပါတယ်

ပြောင်းလဲမှု အပြည့်အစုံကို ပိုးထားတဲ့ `Detail Progress Summary.md` ထဲမှာ အပြည့်အစုံ ရှိပါတယ် — အဲဒါကို ကိုယ်တိုင် ဖတ်ပြီး သိရှိပါ။

## ကျွန်ုပ် လိုချင်တာ

{{သင့်မေးချင်းကို ဒီနေရာမှာ ရေးပါ}}

## ဘယ်လို ပြောပေးပါ

ကျွန်ုပ်က beginner ဖြစ်လို့ —

1. **ရှင်းရှင်းလင်းလင်း** ရှင်းပြပါ — ရှုပ်ထွေးပါမထွက်စေပါ
2. **"ဘာကြောင့်" ဆိုတာ အမှန်တကယ် ရှင်းပြပါ** — ရုံးလေးပဲ ရေးပေးတာနဲ့ မလုံလောက်ပါ
3. **Code များကို comment လုပ်ပြီး ရှင်းပြပါ** — ဘယ်လိုင်းက ဘာလုပ်လဲ ဆိုတာ ပါ
4. **အမှားတွေ လုပ်ပြီး ပြန်ကြည့်ပါ** — ကျွန်ုပ် code ရေးပြီးမှ အမှားတွေ ဖမ်းပေးပါ
5. **နည်းလမ်းများ အများကြီး ပြသပါ** — အချို့က နည်းလမ်းရှိပါတယ်ဆိုရင် အဲဒါက ပိုကောင်းပါတယ်
6. **အင်္ဂလိပ် technical terms တွေကို မဖျက်ပါနှင့်** — ဒါကို ကျွန်ုပ် လေ့လာနေတာမို့
7. **Burmese အသုံးပြုပါ** — code comments နဲ့ explanation တွေကို

## ကျွန်ုပ် မလုပ်ချင်တာ

- **ESLint မထည့်ပါ** — စာအုပ်နဲ့ ဆက်လက်သွားပါမယ်
- **`p2l5.tsx` မှာ ရှိတဲ့ `type status = 'Depar' | 'Deparminhtet'` ကို မပြောင်းပါနှင့်** — ငါ့အမည်ပါ
- **`P2L4.tsx` ထဲက commented-out code တွေကို မဖွင့်ပါနှင့်** — ကျွန်ုပ် ကိုယ်တိုင် ဖွင့်ချင်တာ
- **Lesson file တွေကို bulk ပြောင်းပါနှင့်** — တစ်ခုချင်း အတိအကျ ရွေးချယ်ပြီး ပြင်ပါ

## မှတ်သားရန်

- Project မှာ **`npm run typecheck`** (tsc -b) က ရှိပါတယ် — ESLint အစား ဒါကို သုံးပါ
- `next lint` က Next.js 16 မှာ **ဖယ်ရှားပြီး** — `npx eslint .` သုံးရပါမယ်
- Lesson source code တွေက **ကိုယ်တိုင်** ရေးထားတာ — ကျွန်ုပ် လေ့လာနေတဲ့ lesson တွေပါ
```

---

## 🎯 Prompt အမျိုးအစားများ — အသုံးပြုနည်း

### ၁။ Code review လုပ်ချင်ရင်

```text
ကျွန်ုပ် ရေးထားတဲ့ code ကို review လုပ်ပေးပါ။

- **File:** `{{FILE_PATH}}`
- **အကြောင်း:** {{ဒီ file က ဘာလုပ်လဲ}}

ကျွန်ုပ် beginner ဖြစ်လို့ —
၁။ အမှားတွေ (bugs) ရှိရင် ရှာပြီး ပြင်ပေးပါ
၂။ ဘာကြောင့် အဲဒါတွေ error ဖြစ်လဲ ရှင်းပြပါ
၃။ "ဒီလို ရေးသားပုံစံ" ဆိုတာ အချို့လူတွေ အသုံးပြုပါတယ် — ဒါကို ရှင်းပြပါ
၄။ နားလည်လွယ်ရလွတ်အောင် ပြန်ရေးပေးပါ

ပြီးရင် ပြင်ဆင်တဲ့ code ကို အပြည့်အစုံ ပေးပါ — ကျွန်ုပ် ကိုယ်တိုင်ဖြည့်ရမယ်။
```

### ၂။ အမှားကို debug လုပ်ချင်ရင်

````text
ကျွန်ုပ်က ဒီ error ကို ခံနေရပါတယ်။ ကူညီပေးပါ — ဘာကြောင့် ဖြစ်လဲ ရှင်းပြပါ။

**Error message:**
```
{{ERROR_MESSAGE}}
```

**ဘယ်လိုင်းမှာ ဖြစ်လဲ:** {{FILE_PATH}}
**ဘယ်လို ဖြစ်လဲ:** {{STEPS}}

ကျွန်ုပ် beginner ဖြစ်လို့ —
၁။ အကြောင်းရင်းကို ရိုးရှင်းရှင်း ရှင်းပြပါ (technical terms မပျောက်ပါနှင့်)
၂။ ဖြေရှင်းလို့ရတဲ့ code ပေးပါ
၃။ ဒါကို ဘာလိုက် ကျမ်းမြေ့အောင် ပြန်ရှင်းပြပါ
၄။ နောက်တစ်ခါ ဒီလို error မဖြစ်အောင် ဘယ်လို သတိထားရမလဲ ဆိုတာ လမ်းညွှန်ပေးပါ
````

### ၃။ အသစ် feature ထည့်ချင်ရင်

```text
ဒီ project မှာ {{FEATURE_NAME}} ဆိုတဲ့ feature အသစ် ထည့်ချင်ပါတယ်။

**ဘာလုပ်ချင်လဲ:**
{{FEATURE_DESCRIPTION}}

**ကျွန်ုပ် မသိတဲ့အချက်တွေ:**
{{WHAT_YOU_DONT_KNOW}}

ကျွန်ုပ် beginner ဖြစ်လို့ —
၁။ ဘယ် file တွေ ပြောင်းဖို့လဲ ဆိုတာ အဆင့်လိုက် ရှင်းပြပါ
၂။ ဘယ်အတွက် အဲဒီ file တွေကို ပြောင်းရမလဲ ဆိုတာ ရှင်းပြပါ
၃။ code တွေကို comment လုပ်ပြီး ပေးပါ
၄။ ရန်လိုတဲ့ command တွေ (run/build/test) ပေးပါ
၅။ ဖြစ်နိုင်ခြင်းရှိတဲ့ edge case တွေ သတိပြုပေးပါ

တစ်ခါတလေမှ အပြည့်အစုံ code အပြည့်အစုံ မပေးပါနှင့် — အဆင့်လိုက် တစ်ဆင့်ချင်း ရှင်းပြပါ။
```

### ၄။ Concept အလင်းကူညီပေးရင်

```text
{{CONCEPT_NAME}} ဆိုတာ ကျွန်ုပ် မသိမှားပါ။

ကျွန်ုပ်က အဲဒီကို ဒီ project မှာ သုံးခဲ့ပါတယ် — `{{EXAMPLE_FILE}}` မှာ ကြည့်နိုင်ပါတယ်။

ကျွန်ုပ် beginner ဖြစ်လို့ —
၁။ ရိုးရှင်းသော ဥပမာနဲ့ ရှင်းပြပါ
၂။ ဘာကြောင့် ဒါကို သုံးရတာလဲ ရှင်းပြပါ
၃။ မသုံးရင် ဘာဖြစ်မလဲ ရှင်းပြပါ
၄။ ပိုနက်ရှုပ်ကူညီပါ — "ဒါက အဲဒီနေရာမှာ" ဆိုတဲ့ ဥပမာတွေ ပေးပါ
၅။ ကျွန်ုပ် နားလည်လွတ်အောင် စမ်းသပ်ချင်တဲ့ mini exercise တစ်ခု ပေးပါ
```

### ၅။ Plan review လုပ်ချင်ရင်

```text
ကျွန်ုပ် ဒီ feature ကို implement ချင်ပါတယ်။ အခင်မှာ plan တစ်ခု ရေးပြီး review ချင်ပါတယ်။

**ရည်ရွယ်ချက်:** {{FEATURE_GOAL}}
**ကန့်သတ်ချက်:** {{CONSTRAINTS}}

ကျွန်ုပ် beginner ဖြစ်လို့ —
၁။ အဆင့်လိုက် step-by-step plan ပေးပါ (ဘယ် file ကို ဘယ်လို ပြောင်းမလဲ)
၂။ ဘယ်အဆင့်မှာ ဘာတွေ မြင့်ဖို့/ကျမ်းဖို့ ရနိုင်လဲ ပြောပါ
၃။ အကျော်လဲနိုင်ခြောက်ပါတွေ ခန့်ဖြားပါ
၄။ plan ကို အတည်ပြုပြီးမှ ဘဲ code ရေးပါ — အဆင့်တစ်ခုချင်း တောင်းပါ
```

---

## ⚠️ အသုံးပြုရာမှာ သတိပြုရန်

| အချက်                          | ရှင်းပြချက်                                                                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Context window**             | File အားလုံး တစ်ခါတည်း upload မလုပ်ပါနှင့် — အကျော်နိုင်ပါတယ်။ လိုအပ်တဲ့အတိုင်း ထည့်ပါ                                                         |
| **Summary file**               | ပထမဆုံး prompt မှာ `Detail Progress Summary.md` ကို **တစ်ခါတည်း** ထည့်ပြီး နောက်တစ်ခါ ဆက်လက် session မှာ အဲဒီ context ကို ဆက်လက်သုံးနိုင်ပါတယ် |
| **Repo link ရဲ့ အကန့်သတ်ချက်** | GitHub link ကို ChatGPT က အမှန်တကယ် ဖွင့်နိုင်ပါတယ်။ မဖွင့်နိုင်ရင် ကျွန်ုပ် upload လုပ်ထားတဲ့ file တွေကို အခြေခံအဖြစ် သုံးပါ                  |
| **Code ပေးတဲ့ ပုံစံ**          | အများစုအတွက် **အပြည့်အစုံ code** ပေးပါ — ကျွန်ုပ် ကိုယ်တိုင်ဖြည့်ရမယ်ဆိုရင် "အဆင့်လိုက် တစ်ဆင့်ချင်း" ဆိုပြီး ပေးပါ                            |
| **Burmese စာလုံး**             | Comment တွေကို Burmese နဲ့ ရေးစေပါ — code ထဲက keyword တွေမှာ English သုံးပါ                                                                    |
| **ESLint**                     | မထည့်ချင်တာ ရှိလို့ prompt မှာ ပြောထားပါပြီး — မေးချင်ရင် "ESLint ထည့်ချင်ပါတယ်" လို့ ပြောပါ                                                   |

---

## 🎓 နည်းလမ်းအကျိုးပြုနည်း

### ကောင်းသော prompt တွေရဲ့ လက္ခဏာများ

| ✅ ကောင်းတာ                          | ❌ မကောင်းတာ                |
| ------------------------------------ | --------------------------- |
| "ဘာကြောင့် ဒါကို လုပ်တာလဲ ရှင်းပြပါ" | "ပြောပြပါ" (မရှင်းလင်း)     |
| "ကျွန်ုပ် beginner ပါ"               | (မပြော)                     |
| "အဆင့်လိုက် တစ်ခုချင်း ပေးပါ"        | "အပြည့်အစုံပေးပါ" (ကြီးမား) |
| ဖိုင် path တွေ ပေးထား                | (မပေး)                      |
| ဘာတွေ **မလုပ်**ရင် ရှင်းထား          | (မရှင်းထား)                 |

### ဥပမာ — ကောင်းသော prompt

```text
`components/progress-store.tsx` မှာ streak logic ကို ပြန်ကြည့်ပေးပါ။

ကျွန်ုပ်က မနက်ဖြန်လာတဲ့အခါ streak က 0 ပြန်သွားပါတယ်။ ရက်ကွေးတဲ့အခါမှာ 1 ပြန်ရမယ်။

ကျွန်ုပ် beginner ဖြစ်လို့ —
၁။ အခုရှိ code က ဘာကြောင့် ဒီလို အလုပ်လုပ်လဲ ရှင်းပြပါ
၂။ ပြင်ချက်ပေးတဲ့ code အပြည့်အစုံ ပေးပါ
၃။ အဲဒီ logic ကို date အတွက် ဘယ်လို API သုံးလဲ ဆိုတာ ရှင်းပြပါ
၄။ ဒါကို test လုပ်နည်း လမ်းညွှန်ပေးပါ
```

---

_End of template._
