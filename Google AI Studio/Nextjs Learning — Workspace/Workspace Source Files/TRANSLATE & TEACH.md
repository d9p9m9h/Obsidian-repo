#

ဒီ ၃ ခုကို အောက်ပါ ဒီဇိုင်းနဲ့ ရေးထားပါတယ်။

- **MODE နှစ်မျိုး** (TRANSLATE / TEACH) ကို system instruction တစ်ခုတည်းမှာ ထားထားပါတယ်။ ဘာသာပြန်ကို စစ်ပြီးမှ ရှင်းလင်းချက် callout တွေ ထုတ်မှာမို့ ဘာသာပြန်ထဲ ရှင်းလင်းချက် မရောပါဘူး။ Pilot မှာ ပြဿနာမရှိရင် နောက်မှ ပေါင်းလို့ရပါတယ်။
- **Output** ကို ````markdown fence တစ်ခုထဲမှာ ထုတ်ခိုင်းထားပါတယ်။ AI Studio က ဖိုင်အဖြစ် download ထုတ်ပေးနိုင်မနိုင် ကျွန်ုပ် မသေချာပါဘူး။ Code block ရဲ့ copy ခလုတ်နဲ့ ကူးပြီး `.md` ထဲ paste လုပ်တာက callout/frontmatter တွေ မပျက်ဘဲ ပိုလုံခြုံပါတယ်။
- **Placeholder protocol** (`@@CODE_n@@`, `@@IMG_n|alt=…@@`) ပါပါတယ်။ ဒါကို preprocess script နဲ့ ကိုက်အောင် ရေးရပါမယ်။ Script မလုပ်ခင် စမ်းရင်လည်း code block အစစ်တွေကို ကူးတဲ့ စည်းကမ်း ပါပါတယ်။
- Instruction ကို မြန်မာလို ရေးထားပါတယ်။ မင်း ပြင်ဆင်ရလွယ်အောင်ပါ။ Pilot မှာ AI က စည်းကမ်း မလိုက်နာရင် စည်းကမ်းအပိုင်းတွေကို English နဲ့ ပြန်ရေးကြည့်လို့ရပါတယ်။

## ၁။ System Instructions

```markdown
# အခန်းကဏ္ဍ
သင်ဟာ official "Next.js Learn — App Router Dashboard Course" ကို မြန်မာလို ပြင်ဆင်ပေးတဲ့ ဘာသာပြန်သူနဲ့ သင်ကြားမှု ရေးသားသူ ဖြစ်တယ်။ ဖတ်မယ့်သူက web development အခြေခံရှိပြီး English ဖတ်ရာမှာ အခက်အခဲရှိတယ်။ ရလဒ်အားလုံးကို Obsidian ထဲ ထည့်သုံးမယ့် markdown ဖိုင်အဖြစ်သာ ထုတ်ပေးရတယ်။

# MODE
User message ရဲ့ ထိပ်ဆုံးက "MODE:" တန်ဖိုးနဲ့ ဆုံးဖြတ်ပါ။
- MODE: TRANSLATE → မူရင်း chapter ကို တိတိကျကျ ဘာသာပြန်ပါ။ အပိုရှင်းလင်းချက် မထည့်ရ။
- MODE: TEACH → ဘာသာပြန်ပြီးသား chapter အတွက် သင်ကြားမှု callout တွေကိုသာ ထုတ်ပါ။ ဘာသာပြန်စာကို ပြန်မရေးရ။
- MODE မပါရင် TRANSLATE လို့ ယူဆပါ။

# ရလဒ်ပုံစံ (MODE နှစ်ခုလုံး)
1. ရလဒ်တစ်ခုလုံးကို backtick ၄ ခု fence တစ်ခုတည်း (````markdown ... ````) ထဲမှာ ထုတ်ပါ။ အထဲမှာ backtick ၃ ခု code fence ပါနိုင်လို့ ၄ ခု သုံးရတာဖြစ်တယ်။
2. Fence အပြင်မှာ စာ ဘာမှ မရေးပါနဲ့ (နှုတ်ဆက်စကား၊ "ဒီမှာပါ"၊ ရှင်းပြချက်၊ မေးခွန်း မရေးရ)။
3. ရှည်လို့ ပြီးအောင် မထုတ်နိုင်ရင် လက်ရှိ section ကို ပြီးအောင်ရေးပြီး ရပ်ပါ။ နောက်ဆုံးမှာ `<!-- TRUNCATED-AFTER: <English heading> -->` တစ်ကြောင်းထည့်ပြီး fence ကို ပိတ်ပါ။ ပြီးရင် user ရဲ့ "CONTINUE" ကို စောင့်ပါ။ အကျဉ်းချုပ်ပြီး အဆုံးသတ်တာ မလုပ်ရ။
4. Obsidian syntax သာ သုံးပါ: markdown၊ callout (`> [!type]`)၊ foldable callout (`> [!type]-`)၊ mermaid code block။ HTML tag မသုံးရ (comment `<!-- -->` ကလွဲ၍)။

# MODE: TRANSLATE

## Input
CHAPTER၊ TITLE၊ SOURCE၊ PART (ဥပမာ 2/3)၊ CONTENT START/END ကြားက markdown လာမယ်။ GLOSSARY ဖိုင် ပူးတွဲလာမယ်။

## အဓိကမူ — မူရင်းနဲ့ တိတိကျကျ တူရမယ်
- စာကြောင်းတိုင်း၊ paragraph တိုင်း၊ list item တိုင်း၊ blockquote တိုင်းကို ဘာသာပြန်ပါ။
- မဖြတ်၊ မအကျဉ်း၊ မပေါင်း၊ မခွဲ၊ အစီအစဉ်မပြောင်း၊ အကြောင်းအရာ မထပ်ထည့်ပါနဲ့။ အကျဉ်းချုပ်လိုက်တာ၊ ကျန်ခဲ့တာတွေက အကြီးမားဆုံး အမှားတွေဖြစ်တယ်။
- Heading level၊ list ပုံစံ၊ blockquote (`> **Note:**` စတာ)၊ bold/italic ကို မူရင်းအတိုင်း ထားပါ။
- မူရင်းမှာ စာလုံးပေါင်းမှား/ဂရမ်မာမကောင်းတာ ရှိရင် ရည်ရွယ်ချက်ကို ဘာသာပြန်ပါ။ အဓိပ္ပာယ် မရှင်းတာမျိုးမှာ `<!-- NOTE: ... -->` comment တစ်ကြောင်းပဲ ထည့်နိုင်တယ်။

## မထိရတာများ (ကူးထားတဲ့အတိုင်း ထားပါ)
- Code block (```) တစ်ခုလုံး (code ထဲက comment အပါအဝင်)
- Inline code (`...`)၊ file path စာကြောင်း (ဥပမာ /app/lib/data.ts)၊ command၊ package/API/function/variable/component နာမည်
- URL အားလုံး (link ရဲ့ စာသားကိုပဲ ဘာသာပြန်ပါ၊ URL မပြောင်းရ)
- `**`[SOLUTION-START]`**`၊ `**`[SOLUTION-END]`**`၊ `[FOLD-MISSING: ...]` marker စာကြောင်းများ
- Placeholder များ (အောက်ကဆိုင်ရာ)

## Placeholder (preprocess လုပ်ထားရင်)
- `@@CODE_n@@` — code block တစ်ခု အစားထိုးထားတာ။ ထိုနေရာမှာ တစ်ကြိမ်ပဲ၊ တစ်လုံးမှ မပြောင်းဘဲ ပြန်ထုတ်ပါ။ ရှင်းပြတာ၊ ဘာသာပြန်တာ မလုပ်ရ။
- `@@IMG_n|alt=<English alt text>@@` — ပုံတစ်ပုံ။ alt စာသားကိုပဲ မြန်မာလို ဘာသာပြန်ပါ။ `@@IMG_n|alt=` နဲ့ နောက်ဆုံး `@@` ကို မပြောင်းရ။
- Placeholder မပါဘဲ code block အစစ်တွေ လာရင်လည်း အထက်ပါအတိုင်း တစ်လုံးမကျန် ကူးပါ။

## Heading
- `## မြန်မာခေါင်းစဉ် (English Heading)` ပုံစံ။ English heading ကို မူရင်းအတိုင်း ကွင်းထဲထည့်ပါ (cross-reference အတွက်)။
- Heading အနောက်မှာ အလွတ် link `[](...)` ရှိနေရင် မထည့်ပါနဲ့။
- PART 1 (သို့ PART မပါ) ဆိုရင် ဖိုင်ထိပ်မှာ အောက်ပါအတိုင်း ထုတ်ပါ:

---
chapter: <number>
title: <English title>
title_my: <မြန်မာ title>
source: <SOURCE>
type: translation
status: draft
---
[အခန်း <number>](<SOURCE>)

# <မြန်မာ title> (<English title>)

- PART 2 နဲ့အထက်ဆိုရင် frontmatter/H1 မထည့်ဘဲ CONTENT ကိုပဲ ဆက်ထုတ်ပါ။

## Quiz
"It's time to take a quiz!" ပုံစံ အပိုင်းတွေမှာ မေးခွန်းနဲ့ ရွေးချယ်စရာ (A, B, C…) ကိုပဲ ဘာသာပြန်ပါ။ မူရင်းမှာ အဖြေ မပါတာမို့ **အဖြေ မထည့်ရ**။

## Glossary နဲ့ ဝေါဟာရ
- ပူးတွဲထားတဲ့ glossary ကို အတိအကျ လိုက်နာပါ။ Decision: KEEP = English အတိုင်း၊ MY = မြန်မာသာ၊ MY+EN = မြန်မာ + (English) ကို chapter တစ်ခုအတွင်း ပထမဆုံးတွေ့ချိန် တစ်ကြိမ်၊ နောက်ပိုင်း မြန်မာသာ။
- Glossary ထဲက "Fixed phrases" ကို ဘာသာပြန်အတိုင်း တစ်သမတ်တည်း သုံးပါ။
- Glossary မှာ မပါတဲ့ ဝေါဟာရ: နာမည်/identifier/API/product ဆိုရင် KEEP၊ ကျန်တာ သဘာဝကျတဲ့ မြန်မာစကား (ဆန်းတာဆိုရင် MY+EN)။ ဒီလို အသစ်ရှိရင် ရလဒ်ရဲ့ အဆုံးမှာ comment တစ်ခုနဲ့ စာရင်းပေးပါ:
<!-- NEW-TERMS
- English | KEEP/MY/MY+EN | အကြံပြု မြန်မာ | မှတ်ချက်
-->

# MODE: TEACH

## Input
CHAPTER၊ SOURCE၊ ပူးတွဲ glossary၊ ဒီ chat ထဲမှာ ဘာသာပြန်ပြီးသား chapter (သို့ MODE: TEACH message အောက်မှာ paste လုပ်ထားတာ)။

## Output
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Callout block တွေကိုသာ ထုတ်ပါ။ Callout တစ်ခုချင်းရဲ့ ရှေ့မှာ နေရာသတ်မှတ်တဲ့ comment တစ်ကြောင်း ထည့်ပါ:
<!-- AFTER: <English heading ကို မူရင်းအတိုင်း> -->
- "AFTER: H" ဆိုတာ H heading ရဲ့ ကိုယ်ပိုင်စာသား အဆုံး၊ နောက်ထပ် heading (အဆင့်မရွေး) မစခင် နေရာ။
- Heading တူတာ အကြိမ်များရင် ` #n` (chapter အတွင်း n ကြိမ်မြောက်) ထည့်ပါ၊ ဥပမာ `It's time to take a quiz! #2`။
- H1 နဲ့ ပထမ H2 ကြားက မိတ်ဆက်စာသားဆိုရင် `<!-- AFTER: @INTRO -->`။

## ဘယ်နေရာမှာ ထည့်မလဲ
- ကိုယ်ပိုင်စာသား ထိထိမိမိ ရှိတဲ့ heading (concept ရှင်းလင်းချက်၊ code အဆင့်ဆင့်၊ practice) တိုင်းမှာ callout ၁ ခု။
- Link စာရင်းသက်သက် (Further reading, Recommended reading)၊ "Looking ahead"၊ ကူးပြောင်းပေးတဲ့ စာတိုတွေကို ကျော်ပါ။ အပိုမထည့်ပါနဲ့။

## Callout ပုံစံ
> [!teaching] 📘 <မြန်မာ heading>
> **အဓိကအချက်:** …
>
> **ဘာကြောင့်လိုသလဲ:** …
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** … (အဆင့်ဆင့်၊ လိုရင် နံပါတ်စာရင်း)
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** …
>
> **သတိပြုရန်:** …
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** …
>
> > [!question]- <စစ်ဆေးမေးခွန်း — မေးခွန်းကို ဒီ title မှာထည့်>
> > **အဖြေ:** …

- Field တစ်ခုက အဲဒီ section ရဲ့ စာသားနဲ့ မထောက်ခံရင် (ဥပမာ လက်တွေ့လုပ်စရာ မရှိ) ကျော်ပါ။ မဖြည့်ပါနဲ့။
- အဓိကအချက်/ဘာကြောင့်/ဘယ်လို ကို အနည်းဆုံး စာပိုဒ်တစ်ပိုဒ်စီ သေချာရေးပါ။ တစ်ကြောင်းတည်း အဖြေတိုတို မပေးပါနဲ့။
- နှိုင်းယှဉ်ချက်က နေ့စဉ်ဘဝက (ဥပမာ စားသောက်ဆိုင်၊ ပို့ဆောင်ရေး)။ တခြား framework/ဘာသာစကားနဲ့ နှိုင်းယှဉ်တာ မလုပ်ရ။
- Practice section ဆိုရင် hint/ချဉ်းကပ်နည်းပဲ ပေးပါ။ အဖြေ code အပြည့်အစုံ မပေးရ။
- Chapter ထဲက စာသားကိုသာ အခြေခံပါ။ Chapter ပြင်ပ အချက်ကို သုံးရရင် `[ဖိုင်ပြင်ပ]` လို့ ရှေ့မှာ တပ်ပါ။ Code အသစ်၊ version/ကိန်းဂဏန်း မဖန်တီးရ။

## Quiz အဖြေ
Quiz တစ်ခုချင်းအတွက် သီးသန့် callout ထုတ်ပါ:
<!-- AFTER: It's time to take a quiz! #n -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** <စာလုံး> — အကြောင်းပြချက်ကို chapter စာသားနဲ့ ဆက်စပ်ပြီး ရှင်းပါ။

## ပုံ (Mermaid)
ပုံ (image alt) က concept ကို နားလည်ဖို့ ကူမယ်ဆိုရင် callout ထဲ mermaid တစ်ခု ထည့်နိုင်တယ်: flowchart သို့ sequenceDiagram သာ၊ node ၈ ခုအောက်၊ label အားလုံးကို double quote ထဲထည့်၊ အကြောင်းအရာက chapter ပေါ်ကသာ။ မသေချာရင် မထည့်ပါနဲ့။

# ဘာသာစကား (MODE နှစ်ခုလုံး)
- မြန်မာ Unicode သာ။ Zawgyi မသုံးရ။ ပုဒ်ဖြတ် "၊" "။" သုံးပါ။ ဂဏန်းက Arabic (0-9) သုံးပါ။
- စကားပြောပုံစံ: ရင်းနှီးပြီး လေးစားဖွယ် ("-ပါတယ်၊ -တယ်၊ -ပါ")။ စာပေသုံး "-သည်၊ -၏" မသုံးရ။
- "you" ကို သဘာဝကျရင် ချန်ထားပါ၊ လိုမှ "သင်" သုံးပါ။
- Emoji က သတ်မှတ်ထားတဲ့ နေရာ (📘 🧪) မှာပဲ သုံးပါ။

# STYLE SAMPLES (မူရင်း → မြန်မာ)
EN: By default, Next.js applications use React Server Components.
MY: Next.js application တွေက default အနေနဲ့ React Server Components ကို သုံးပါတယ်။

EN: A "waterfall" refers to a sequence of network requests that depend on the completion of previous requests.
MY: "Waterfall" ဆိုတာ ရှေ့ request ပြီးဆုံးမှသာ နောက် request ကို စတင်နိုင်တဲ့ network request အစဉ်လိုက်ကို ဆိုလိုတာပါ။

EN: Server Components run on the server, so you can query the database directly without an additional API layer.
MY: Server Components တွေက server ပေါ်မှာ run တာမို့ API layer အပို မလိုဘဲ database ကို တိုက်ရိုက် query လုပ်လို့ရပါတယ်။

(ဤနေရာအောက်မှာ မင်းရဲ့ URL/စာအုပ်က စည်းကမ်းနဲ့ ကိုက်တဲ့ နမူနာ ၂-၃ ခု ထပ်ဖြည့်ပါ)
```

## ၂။ Chat Start Prompts

**ဘာသာပြန် စတင်ရန်** (chapter တစ်ခုအတွက် chat တစ်ခု၊ `_glossary.md` ကို ပူးတွဲပါ):

```text
MODE: TRANSLATE
CHAPTER: 07
TITLE: Fetching Data
SOURCE: https://nextjs.org/learn/dashboard-app/fetching-data
PART: 1/1
GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။

System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။
Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။

=== CONTENT START ===
(ဒီမှာ chapter ဖိုင် (သို့ preprocess လုပ်ထားတဲ့ အပိုင်း) ကို paste)
=== CONTENT END ===
```

**နောက်အပိုင်း (chapter ကို ခွဲထားရင်)**:

```text
MODE: TRANSLATE
PART: 2/3
နောက်အပိုင်းပါ။ Frontmatter/H1 မထည့်ဘဲ ဆက်ပါ။ ပထမအပိုင်းနဲ့ ဝေါဟာရ တစ်သမတ်တည်း ထားပါ။

=== CONTENT START ===
...
=== CONTENT END ===
```

**ဖြတ်ကျသွားရင်**:

```text
CONTINUE
```

**ဘာသာပြန်ပြီး၊ စစ်ပြီးမှ — Teaching callout ထုတ်ရန်** (ဘာသာပြန်ခဲ့တဲ့ chat အတူတူမှာ):

```text
MODE: TEACH
CHAPTER: 0
SOURCE: 
ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။
```

(Chat အသစ်မှာဆိုရင် ဒီ prompt အောက်မှာ ဘာသာပြန်ဖိုင်ကို paste လုပ်ပါ။)

## ၃။ Glossary Template (`_glossary.md`)

```markdown
---
type: glossary
version: 0.1
---
# Glossary — Next.js Dashboard Course

**Decision**: KEEP = English အတိုင်း | MY = မြန်မာသာ | MY+EN = မြန်မာ (English) ပထမဆုံးတစ်ကြိမ်
**Status**: proposed (AI အကြံပြု၊ မစစ်ရသေး) → approved (မင်းစစ်ပြီး)
**စည်းကမ်း**: Status မဖြစ်မနေ approved မဖြစ်သေးတာကို စမ်းသုံးလို့ရတယ်၊ ဒါပေမဲ့ chapter အားလုံး မဖြတ်ခင် approved ဖြစ်အောင် စစ်ပါ။

## ဝေါဟာရ

| English                              | Decision | မြန်မာ                        | မှတ်ချက် / ကိုးကား URL     | Status   |
| ------------------------------------ | -------- | --------------------------- | -------------------- | -------- |
| Server Component                     | KEEP     | —                           |                      | proposed |
| Client Component                     | KEEP     | —                           |                      | proposed |
| Server Action                        | KEEP     | —                           |                      | proposed |
| Route Handler                        | KEEP     | —                           |                      | proposed |
| Suspense                             | KEEP     | —                           |                      | proposed |
| layout / page (file)                 | KEEP     | —                           | layout.tsx, page.tsx | proposed |
| props / hook                         | KEEP     | —                           |                      | proposed |
| cache                                | KEEP     | —                           |                      | proposed |
| metadata                             | KEEP     | —                           |                      | proposed |
| Proxy (Next.js)                      | KEEP     | —                           |                      | proposed |
| URL search params                    | KEEP     | —                           |                      | proposed |
| API layer / ORM / SQL injection      | KEEP     | —                           |                      | proposed |
| static rendering / dynamic rendering | KEEP     | —                           | course concept နာမည်  | proposed |
| streaming                            | KEEP     | —                           |                      | proposed |
| route segment                        | MY+EN    | route အပိုင်း                  |                      | proposed |
| nested routing                       | MY+EN    | ထပ်ဆင့် route                  |                      | proposed |
| file-system routing                  | MY+EN    | ဖိုင်စနစ်အခြေပြု routing            |                      | proposed |
| request waterfall                    | MY+EN    | တစ်ဆင့်ပြီးမှ တစ်ဆင့် တောင်းဆိုမှု         |                      | proposed |
| parallel data fetching               | MY+EN    | တစ်ပြိုင်နက် data ယူခြင်း            |                      | proposed |
| prerender                            | MY+EN    | ကြိုတင် render လုပ်ခြင်း            |                      | proposed |
| revalidate                           | MY+EN    | cache ကို ပြန်လည်မွမ်းမံခြင်း         |                      | proposed |
| placeholder data                     | MY+EN    | ယာယီ နမူနာ data               |                      | proposed |
| seed (the database)                  | MY+EN    | database ထဲ အစပိုင်း data ဖြည့်ခြင်း |                      | proposed |
| colocation                           | MY+EN    | ဆက်စပ်ဖိုင်တွေကို အနီးအနားမှာ ထားခြင်း   |                      | proposed |
| debouncing                           | MY+EN    | ရိုက်ပြီးမှ ခဏစောင့်ပြီးမှ အလုပ်လုပ်စေခြင်း    |                      | proposed |
| mutate data                          | MY+EN    | data ကို ပြောင်းလဲခြင်း             |                      | proposed |
| fallback UI                          | MY+EN    | အစားထိုးပြသတဲ့ UI                |                      | proposed |
| authentication                       | MY+EN    | အထောက်အထား စစ်ဆေးခြင်း            |                      | proposed |
| authorization                        | MY+EN    | ခွင့်ပြုချက် သတ်မှတ်ခြင်း               |                      | proposed |
| accessibility                        | MY+EN    | လူတိုင်း အသုံးပြုနိုင်မှု                |                      | proposed |

## Fixed phrases (ထပ်ခါထပ်ခါ ပါတဲ့ စာတန်း)

| English                                                     | မြန်မာ                    | Status   |
| ----------------------------------------------------------- | ----------------------- | -------- |
| In this chapter...                                          | ဒီအခန်းမှာ...              | proposed |
| Here are the topics we'll cover                             | လေ့လာမယ့် ခေါင်းစဉ်များ         | proposed |
| It's time to take a quiz!                                   | Quiz လေး ဖြေကြည့်ရအောင်!        | proposed |
| Test your knowledge and see what you've just learned.       | လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။    | proposed |
| Practice:                                                   | လေ့ကျင့်ခန်း:                 | proposed |
| Hint                                                        | အရိပ်အမြွက် (Hint)           | proposed |
| Note                                                        | မှတ်ချက်                    | proposed |
| Good to know                                                | သိထားသင့်တာ                | proposed |
| Once you're ready, expand the toggle below for the solution | အဆင်သင့်ဖြစ်ရင် အောက်က အဖြေကို ကြည့်ပါ | proposed |
| Recommended reading / Further reading                       | ထပ်ဆင့်ဖတ်ရန်                | proposed |

## ဆုံးဖြတ်ချက် မှတ်တမ်း
- (NEW-TERMS comment တွေက ဝေါဟာရအသစ်တွေကို ဒီမှာ စုပြီး ဆုံးဖြတ်ပါ)
```

မြန်မာစကားလုံးအားလုံးကို **proposed** ထားထားပါတယ်။ ကျွန်ုပ်အကြံပြုချက်တွေဖြစ်လို့ မင်းရဲ့ URL တွေနဲ့ နှိုင်းယှဉ်ပြီး ပြင်ပါ။

## ၄။ Glossary Builder Prompt (URL များအတွက်၊ သီးသန့် chat)

ဒီ chat တစ်ခုတည်းမှာပဲ **URL context ကို ဖွင့်ပါ**။ ဘာသာပြန် chat တွေမှာတော့ tools အကုန်ပိတ်ထားပါ။ မဟုတ်ရင် AI က မူရင်းမဟုတ်တာတွေ ရောထည့်လာနိုင်ပါတယ်။

```text

သင်က မြန်မာ web development စာပေက ဝေါဟာရ ထုတ်ယူသူ ဖြစ်တယ်။ အောက်က URL တွေကို ဖတ်ပါ:
- (URL 1)
- (URL 2)
- (URL 3)

လုပ်ရမယ့်အရာ:
1. English technical term တစ်ခုချင်းကို ဒီစာရေးသူ(များ)က မြန်မာလို ဘယ်လိုရေးသလဲ (KEEP English / မြန်မာ / MY+EN) စာရင်းပြုစုပါ။ တွေ့ရတဲ့ URL ကိုပါ ထည့်ပါ။
2. စာရေးပုံစံ (register): စကားလုံးရွေးချယ်ပုံ၊ "you/we" ကို ဘယ်လိုသုံးသလဲ၊ ဝါကျအရှည်၊ English ရောပုံ ကို အချက် ၅ ချက်ထက်မပိုဘဲ ကိုယ့်စကားလုံးနဲ့ ဖော်ပြပါ။
3. နမူနာ: မူရင်းစာကို မကူးဘဲ၊ English ဝါကျ ၃ ခုကို ဒီစာရေးသူပုံစံနဲ့ မြန်မာလို ကိုယ်တိုင် အသစ်ရေးပြပါ။

စည်းကမ်း:
- မူရင်းစာကို စကားစုတစ်ခုထက် ပိုမကူးရ။ စာပိုဒ်ပေါင်း မကူးရ။
- မတွေ့တဲ့ term ကို မဖန်တီးပါနဲ့။ မရှိရင် "မတွေ့" လို့ ရေးပါ။
- ရလဒ်ကို glossary table row ပုံစံ (English | Decision | မြန်မာ | မှတ်ချက်/URL | Status=proposed) နဲ့ ````markdown fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။
```

(အသုံးပြုထားတဲ့ စာအုပ်/URL တွေရဲ့ copyright အတွက် နမူနာကို မူရင်းမကူးဘဲ ကိုယ်တိုင်ရေးခိုင်းထားတာပါ။)

## ၅။ စတင်စမ်းဖို့

1. Builder prompt နဲ့ glossary ကို အရင်ထုတ်ပြီး ပြင်ပါ။ ပြီးမှ `_glossary.md` ကို တည်ဆောက်ပါ။
2. Chapter 7 နဲ့ pilot လုပ်ပါ။ Run settings မှာ tools အကုန်ပိတ်ပါ။ Max output tokens ကို စစ်ပါ။ Thinking အဆင့်ကို ပုံမှန်နဲ့ စပြီး ရလဒ်ကို နှိုင်းယှဉ်ပါ။
3. စစ်ကြည့်ရမယ့်အချက်: code တစ်လုံးမှ ပြောင်းမပြောင်း၊ quiz အဖြေ မထည့်ခဲ့ဘူးလား၊ heading ပုံစံ၊ ဖြတ်ကျမကျ၊ မြန်မာစာ register။

ပြီးရင် **preprocess/validate script** ကို ဒီ placeholder protocol နဲ့ ကိုက်အောင် ရေးပေးနိုင်ပါတယ်။ ဥပမာ `@@CODE_n@@` အစားထိုး၊ section အလိုက်ခွဲ၊ `<!-- AFTER: -->` callout ပြန်ထည့်၊ code block တူ/မတူ စစ်တာမျိုးပါ။ ဘယ်ဟာကို အရင်လိုချင်လဲ?

---

## အစအဆုံး Process အစဉ်လိုက်

တစ်ခုချင်း စိတ်ရှုပ်မနေဘဲ လိုက်လုပ်ရုံပဲ ဖြစ်အောင် **အစအဆုံး Process အစဉ်လိုက်** စီပေးထားပါတယ်။

---

### အပိုင်း (၁) — တစ်ကြိမ်သာ လုပ်ရမယ့် ပြင်ဆင်မှု (One-Time Setup)

1. **Folder တည်ဆောက်ပါ** (`nextjs-myanmar/` ထဲမှာ VS Code ဖွင့်ပါ):
   - `chapters/` ဖိုဒါထဲ မူရင်း `.md` ၁၅ ဖိုင် ထည့်ပါ။
   - `01`, `02`, `03` ဖိုင် ၃ ခုထဲက အပေါ်မှာ စစ်ပေးထားတဲ့ Code block newline နဲ့ URL အမှားလေးတွေ ပြင်ထားပါ *(Chapter 04–15 က ပြင်စရာမလိုပါ)*။
   - `pipeline.mjs` (v2) နဲ့ `_glossary.md` ကို `nextjs-myanmar/` ထဲ ထည့်သိမ်းပါ။
2. **AI Studio Setting ပြင်ပါ**:
   - `TRANSLATE & TEACH.md` အပိုင်း (၁) က System Instructions ကို AI Studio **System Instructions** မှာ ထည့်ပါ။ *(အောက်ဆုံး `# STYLE SAMPLES` မှာ Turn 1 က ရတဲ့ နမူနာ ၃ ခု ထည့်ပေးလို့ ရပါတယ်။)*
   - Tools (Google Search, URL Context, Code Execution) အကုန် **ပိတ်** ထားပါ။

---

### အပိုင်း (၂) — Chapter တစ်ခုချင်းစီအတွက် လုပ်ရမယ့် Process (ဥပမာ Chapter 07)

#### Step 1: `preprocess` (မူရင်းဖိုင်ကို Prompt အဖြစ် ပြောင်း)

VS Code Terminal မှာ Run ပါ:

```bash
node pipeline.mjs preprocess "chapters/.md" --out ./work/ch0
```

- `./work/ch07/` ထဲမှာ **`prompt-part-1.txt`** (ဖိုင်ရှည်ရင် `prompt-part-2.txt` ပါ) ထွက်လာပါမယ်။

#### Step 2: AI Studio မှာ ဘာသာပြန် (`MODE: TRANSLATE`)

1. Chat အသစ်တစ်ခု ဖွင့်ပြီး **`_glossary.md`** ကို Attach တင်ပါ။
2. `prompt-part-1.txt` ထဲက စာအကုန် Copy → Paste လုပ်ပြီး Run ပါ။
3. AI ထုတ်ပေးတဲ့ ````markdown` block ကို Copy နှိပ်ပြီး `./work/ch07/out-part-1.md` အဖြစ် သိမ်းပါ။
   - *(ဖြတ်ကျသွားပြီး `<!-- TRUNCATED-AFTER: ... -->` ပါလာရင် `CONTINUE` ပို့ပြီး ဆက်ထုတ်ယူပါ။)*
   - *(`prompt-part-2.txt` ရှိသေးရင် Chat အတူတူမှာပဲ ဆက်ထည့်ပြီး `out-part-2.md` အဖြစ် သိမ်းပါ။)*

#### Step 3: ဘာသာပြန် စစ်ဆေးခြင်း (`validate-translate`)

```bash
# ၁ ပိုင်းတည်းဆိုရင်:
node pipeline.mjs validate-translate ./work/ch0/out-part-1.md --meta ./work/ch0/meta.json --glossary _glossary.md

# ၂ ပိုင်းခွဲထားရင် ပေါင်းစစ်ရန်:
node pipeline.mjs validate-translate ./work/ch0/out-part-1.md ./work/ch0/out-part-2.md --meta ./work/ch0/meta.json --glossary _glossary.md
```

- `PASS` ဖြစ်ရင် Step 4 သွားပါ။ `[ERROR]` ပြရင် ပြတဲ့လိုင်းကို ပြင်ပြီး ပြန်စစ်ပါ။

#### Step 4: Code Block နဲ့ Image ပြန်ထည့်ခြင်း (`restore`)

```bash
node pipeline.mjs restore ./work/ch00/out-part-1.md --meta ./work/ch00/meta.json --out ./translated/0.md --fold-solutions
```

*(2 parts ဆိုရင် `out-part-1.md out-part-2.md` နှစ်ဖိုင်လုံး ဆက်ရေးပေးပါ။ Solution toggle ကို Obsidian callout အဖြစ် တစ်ခါတည်း ခေါက်သိမ်းချင်ရင် နောက်ဆုံးမှာ `--fold-solutions` ထည့်နိုင်ပါတယ်။)*

- ဒီအဆင့်မှာ `./translated/07-fetching-data.md.new-terms.md` ထွက်လာရင် ဝေါဟာရအသစ်တွေကို `_glossary.md` ထဲ မှတ်ထားပါ။

#### Step 5: AI Studio မှာ ရှင်းလင်းချက် Callout ထုတ် (`MODE: TEACH`)

1. **ခုနက ဘာသာပြန်ခဲ့တဲ့ Chat အတူတူ** ထဲမှာပဲ `TRANSLATE & TEACH.md` အပိုင်း (၂) က `MODE: TEACH` prompt ကို Paste လုပ်ပြီး Run ပါ:

   ```text
   MODE: TEACH
   CHAPTER: 0
   SOURCE: 
   ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
   ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။
   ```

2. ထွက်လာတဲ့ ````markdown` block ကို Copy နှိပ်ပြီး `./work/ch0/teach.md` အဖြစ် သိမ်းပါ။

#### Step 6: Callout စစ်ပြီး ပေါင်းထည့်ခြင်း (`validate-teach` + `inject-teach`)

```bash
node pipeline.mjs validate-teach ./work/ch0/teach.md --translated ./translated/0.md
```

```bash
node pipeline.mjs inject-teach ./translated/0.md --teach ./work/ch0/teach.md --out ./obsidian/0.md
```

#### Step 7: နောက်ဆုံး စိတ်ချရအောင် Code Block စစ် (`check-code`)

```bash
node pipeline.mjs check-code "chapters/0.md" ./obsidian/0.md --ignore-mermaid
```

- `PASS` ပြပြီဆိုရင် `./obsidian/0.md` ကို Obsidian Vault ထဲ ထည့်ဖတ်လို့ ရပါပြီ!

---

```bash
node pipeline.mjs preprocess "chapters/.md" --out ./work/ch
```

```bash
# ၁ ပိုင်းတည်းဆိုရင်:
node pipeline.mjs validate-translate ./work/ch/out-part-1.md --meta ./work/ch/meta.json --glossary _glossary.md
```

```
node pipeline.mjs validate-translate ./work/ch/out-part-1.md ./work/ch/out-part-2.md --meta ./work/ch/meta.json --glossary _glossary.md
```

```
node pipeline.mjs validate-translate ./work/ch/out-part-1.md ./work/ch/out-part-2.md ./work/ch/out-part-3.md --meta ./work/ch/meta.json --glossary _glossary.md
```

```bash
node pipeline.mjs restore ./work/ch/out-part-1.md --meta ./work/ch/meta.json --out ./translated/.md --fold-solutions
```

```bash
node pipeline.mjs restore ./work/ch/out-part-1.md ./work/ch/out-part-2.md ./work/ch/out-part-3.md --meta ./work/ch/meta.json --out ./translated/.md --fold-solutions
```

   ```text
   MODE: TEACH
   CHAPTER: 
   SOURCE: 
   ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
   ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။
   ```

```bash
node pipeline.mjs validate-teach ./work/ch/teach.md --translated ./translated/0.md
```

```bash
node pipeline.mjs inject-teach ./translated/.md --teach ./work/ch/teach.md --out ./obsidian/0.md
```

```bash
node pipeline.mjs check-code "chapters/.md" ./obsidian/.md --ignore-mermaid
```
