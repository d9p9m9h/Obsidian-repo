# Burmese Technical Translation Style Guide

## 1. Voice & Grammar

- **Tone**: Senior developer mentoring cleanly (`...ပါတယ်`, `...မယ်`, `...ပါ`). Avoid literary `-သည်/-၏`.
- **Digits**: Always use ASCII `0-9` (`1, 2, 3`, NOT `၁, ၂, ၃`).
- **Pronouns**: Drop `"you"`, render `"your X"` as `"ကိုယ့် X"`, and `"let's / we"` as `"...ကြည့်ကြရအောင်"` / `"...ကြပါမယ်"`.
- **Spacing**: Put normal spaces around inline code `` `fetch` ကို `` and English terms (`SEO အတွက်`). Avoid `\u00a0`.

## 2. Glossary Format (`MY` / `EN` / `VERB`)

- **`MY`**: Always `my(en)` on **every** occurrence.
  - Correct: `စွမ်းဆောင်ရည်(performance) ကောင်းဖို့ layout shift ကို လျှော့ချရပါမယ်။ စွမ်းဆောင်ရည်(performance) တိုင်းတာချက်(metric) တွေကို DevTools မှာ ကြည့်ပါ။`
  - Wrong: `စွမ်းဆောင်ရည်(performance) ကောင်းဖို့ ... စွမ်းဆောင်ရည် တိုင်းတာချက်တွေကို ...`
- **`EN`**: Keep English only, no Burmese translation, no brackets.
- **`VERB`**: Keep English root + Burmese helper (`install လုပ်`, `run ပေး`, `deploy လုပ်`, `index လုပ်`).

## 3. Tech Section Guidelines

Add `> [!tip] Tech Section` sparingly (1–3 per chapter) only when it brings a **new technical perspective** missing from the chapter text.

- **Allowed angles**: Under-the-hood mechanics, browser/crawler/runtime internals, edge cases & failure modes, engineering trade-offs.
- **Forbidden**:
  - Real-life analogies (`လက်တွေ့ဘဝ`, `နေ့စဉ်ဘဝ`, `real-life`, `real-world`, cooking/traffic/warehouse metaphors).
  - Paraphrasing the chapter paragraph right above it.
  - Unrelated framework references (e.g. `Laravel`).

## 4. Two-Pass Option for Large Chapters

If a chapter exceeds ~12,000 characters:

1. Run `npm run prompt -- --course <slug> --chapter <id> --mode translate --placeholders --max-chars 10000`
2. Translate parts -> `npm run finalize` (auto-merges parts & restores `@@CODE_n@@` / `@@IMG_n@@` byte-for-byte).
3. Run `/add-tech-section` in Copilot Chat (or `--mode teach`) so translation fidelity and Tech Section depth never compete for output tokens.
