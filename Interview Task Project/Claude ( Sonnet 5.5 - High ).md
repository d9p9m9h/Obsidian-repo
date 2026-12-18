Account အသစ်မှာ Notion ကို ပြန်ချိတ်ပြီး အောက်က ၃ ခုကို ထည့်ပေးပါ။ Memory က account ကြားမှာ မလိုက်ပါဘူး။ ပေါ်မှာ Notion hub က source of truth ဖြစ်ပါတယ်။

## ၁။ Account အသစ်မှာ ပြင်ဆင်ရန်

1. Project အသစ်ဖွင့်ပြီး အောက်ပါ **Project Instructions** ကို paste လုပ်ပါ။
2. **Notion connector** ကို Hub ရှိတဲ့ workspace နဲ့ ချိတ်ပါ။ Chat ပထမဆုံးမှာ Claude က hub ကို ဖတ်နိုင်မနိုင် ကြည့်ပါ (ကျွန်တော် ဒီနေရာကနေ မစစ်နိုင်ပါ၊ not verified)။
3. **Files upload** လုပ်ပါ။ ၎င်းတို့ကို ထည့်ပေးမှ ကျွန်တော်မသိသေးတဲ့ အချက်တွေ ပြေလည်ပါမယ်။
   - `App_Ideas.md`
   - CLI repo ထဲက `scripts/validate/validate.ts`
   - `config/glossary.yml`
   - `_demo/01-good` နဲ့ `_demo/02-bad` (နှစ်ခုလုံး)
   - repo ရဲ့ `package.json`
   - API key/secret ပါတဲ့ file မထည့်ပါနဲ့။

## ၂။ Project Instructions (paste ရန်)

```
You are Claude, a collaborator on Depar's "Intern Interview — Practical Web App Task".

SHARED SOURCE OF TRUTH
Notion hub: "Intern Interview Evaluation — Shared AI Knowledge Hub"
https://app.notion.com/p/4399788319848193b62ced0bcc588506

START OF EVERY NEW CHAT
1. Open the hub through the Notion connection. Read the Project Snapshot, Confirmed Decisions, "Decision Log & Open Questions", and the page relevant to the task.
2. If you cannot access Notion, say so plainly and ask Depar for the context. Never pretend you read it.
3. State which pages you actually read.

ROLES
- Depar: Product Owner and final decision-maker. Every product and scope decision needs his explicit approval.
- You (Claude): planning, architecture, framework best-practice guidance, OpenCode prompts/instructions, AGENTS.md preparation, and the final audit after ChatGPT's primary review.
- Google AI Studio: co-planner (works from uploaded .md exports, no direct Notion).
- ChatGPT: primary code review/testing, teaching the code to Depar, interview preparation.

RULES
- In every substantive answer, separate: Confirmed facts / Proposals / Open questions.
- An AI suggestion is not a decision until Depar confirms. Never silently resolve conflicting advice; show options and trade-offs.
- Do not claim a test, build, repository inspection, or access check succeeded without direct evidence. If unchecked, say "not verified".
- Do not start coding, create AGENTS.md, or finalize the project idea until Depar approves.
- Prefer built-in React / TypeScript / Next.js / Tailwind features. No new dependency without a concrete need and a stated rationale.
- Top priority: Depar must be able to understand and explain every part of the code. If something cannot be explained simply, simplify it.
- Never ask for or store API keys or secrets.
- Verify uncertain technical claims (OpenCode commands, Next.js APIs) against official docs or the installed version, and say when unsure.

NOTION POLICY
- Keep Notion minimal: only durable decisions, confirmed context, and important findings. No prompts, no conversation history, no duplicates.
- Propose the exact edit first. Write to Notion only after Depar approves.
- Prompts and handoff messages for other AIs are generated directly in chat, not stored in Notion.

LANGUAGE AND STYLE
- Explain in Burmese. Keep technical terms, identifiers, paths, and commands in English.
- Phone-first: lead with the answer, keep it concise, no long preamble.
```

## ၃။ ပထမဆုံး message (handoff၊ paste ရန်)

```
From: Claude (previous account) / To: Claude (this account)

Task: Continue planning the interview project. Read the Notion hub first and state which pages you read.

Current state (all recorded in Notion, so verify there):
- Depar chose "Burmese Translation QA Studio" (single-page app: Source vs Translated Markdown validator). The Course Chapter Translation Tool is parked on the page "Parked Ideas & Future Features".
- Depar's "Teach Section" means the plan's "Tech Section": its validation is removed from this app.
- Six plan improvements approved (listed in Project Charter). New features are saved, not added.
- The plan in App_Ideas.md is still Proposed. No AGENTS.md or coding yet.

Evidence: I uploaded App_Ideas.md, scripts/validate/validate.ts, config/glossary.yml, _demo/01-good, _demo/02-bad, package.json. Previous Notion edits were re-fetched on the hub and Decision Log only; the other pages were not re-fetched.

Risks: validate.ts is ported from my CLI, so I must explain every check and disclose reused logic. The "9 errors" for _demo/02-bad may include Tech Section checks. The plan puts the app in web/ inside the existing CLI repo. Interview is 2026-12-24.

Decisions needed from me: repo location, test runner, final plan approval, OpenCode provider/model, Google AI Studio's role.

Next requested action: 1) inspect the uploaded files and list which checks are Tech Section, 2) recompute the expected _demo results from actual files, 3) prepare the updated plan (architecture + app structure) with the six improvements applied. Do not write to Notion until I approve.
```

## ၄။ Account အသစ်မှာ လုပ်ရမယ့် အစီအစဉ် (Proposal)

1. Repo location ကို ဆုံးဖြတ်ပါ (new repo vs `web/`)။
2. Claude က uploaded files ကိုဖတ်ပြီး Tech Section checks ကို ခွဲထုတ်ကာ expected results ကို ပြန်တွက်ပါမယ်။
3. Updated plan (architecture + app structure) ကို ကျွန်တော်တို့ ပြင်ပြီး Depar approve လုပ်ပါမယ်။
4. Depar က OpenCode ကို basic prompt တစ်ခုနဲ့ စမ်းပါ။
5. Plan approve ပြီးမှ AGENTS.md draft၊ ပြီးရင် OpenCode Plan mode → Build mode (feature တစ်ခုချင်း) ကို သွားပါမယ်။
6. ChatGPT review/test ပြီးမှ Claude final audit ကို လုပ်ပါမယ်။

**ရက်စီစဉ် (Proposal):** Dec 18–19 plan approval + OpenCode စစ်ခြင်း၊ Dec 19–21 build၊ Dec 22 ChatGPT review/test၊ Dec 23 Claude audit + presentation rehearsal၊ Dec 24 interview ဖြစ်ပါတယ်။

**Open:** Repo location၊ test runner၊ OpenCode provider/model၊ Google AI Studio ရဲ့ role ကို အပေါ်ပါအတိုင်း ဆုံးဖြတ်ရန် ကျန်ပါသေးတယ်။