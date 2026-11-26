Repo ကို clone လုပ်ပြီး `pipeline.mjs` ကို ကိုယ်တိုင် run ကြည့်ပါတယ်။ ဒါပေမဲ့ repo ထဲမှာ ဘာသာပြန်ပြီးတာ **Chapter 00–03 ပဲ** ရှိပါတယ်။ Chapter 04–16 ကို မစစ်နိုင်သေးပါဘူး။

## ၁။ လုပ်ငန်းစဉ်က ကောင်းပါတယ်

- **Code parity**: `check-code` နဲ့ မူရင်း → translated ကို Ch01 (7 block)၊ Ch02 (8)၊ Ch03 (8) စစ်တာ အားလုံး **PASS** ပါ။ Obsidian final ဖိုင်တွေကိုလည်း `--ignore-mermaid` နဲ့ PASS ပါ။
- **ဖွဲ့စည်းပုံ**: paragraph၊ heading၊ list၊ blockquote အရေအတွက် မူရင်းနဲ့ တူပါတယ်။ Link URL ပျောက်တာ မရှိပါဘူး။
- **Ch00 fix**: `detectTopChapterMeta` ပြင်ထားတာ ပါပြီ။ ပြန် run တာ PASS ပါ။
- **Quiz/Teach စည်းကမ်း**: quiz အဖြေတွေကို "AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်" လို့ တပ်ထားပါတယ်။ Chapter ပြင်ပ အချက်တွေကို `[ဖိုင်ပြင်ပ]` နဲ့ တပ်ထားပါတယ်။ Laravel နှိုင်းယှဉ်ချက် မပါပါဘူး။ Register လည်း ကောင်းပါတယ်။
- **Ch02 quiz အဖြေ**: ကျွန်ုပ်သိတာနဲ့ ကိုက်ပါတယ် (CSS snippet = black triangle၊ CSS Modules = locally scoped)။ `clsx` မေးခွန်းကိုတော့ starter code နဲ့ ကိုယ်တိုင်တိုက်စစ်ပါ။ ကျွန်ုပ် မစစ်နိုင်ပါဘူး။
- **Multi-part**: Ch11 (3 parts၊ code block 25 ခု) ကို identity translation နဲ့ restore စမ်းတာ PASS ပါ။ Ch10 (2 parts) လည်း ခွဲပုံ မှန်ပါတယ်။

## ၂။ ပြင်ရမယ့်အချက်များ (အရေးကြီးစဉ်)

### 1) `--fold-solutions` bug

Bug က ကျွန်ုပ်ကိုယ်တိုင် ပြန်ထုတ်လို့ရတာ ဖြစ်ပြီး `Code block #3 differs` error ပေါ်ပါတယ်။ အကြောင်းက fold လုပ်ပြီးမှ verify လုပ်တာမို့ code line တွေမှာ `>` prefix ပါနေလို့ပါ။ ဒါကြောင့် Ch03 final ဖိုင်မှာ `**[SOLUTION-START]**` marker ၄ ခု ပေါ်နေပြီး အဖြေတွေ ဖွင့်လျက်ပါ။ Try-first ပုံစံ မရသေးပါဘူး။

ပြင်ပုံ (ကျွန်ုပ် စမ်းပြီး Ch03 restore → inject-teach → check-code အားလုံး PASS၊ solution callout fold ဖြစ်၊ marker 0):

```js
// (က) "Command 4 & 5" ရှေ့မှာ function အသစ်ထည့်
function unquoteFolded(raw) {
  const lines = raw.split("\n");
  if (!lines.every((l) => l === ">" || l.startsWith("> "))) return raw;
  return lines.map((l) => (l === ">" ? "" : l.slice(2))).join("\n");
}

// (ခ) cmdRestore ထဲမှာ
.map((s) => s.raw);   →   .map((s) => unquoteFolded(s.raw));

// (ဂ) cmdCheckCode ထဲမှာ
let finalBlocks = splitSegmentsByCodeBlocks(finalText).filter((s) => s.type === "code");
→
let finalBlocks = splitSegmentsByCodeBlocks(finalText)
  .filter((s) => s.type === "code")
  .map((s) => ({ ...s, raw: unquoteFolded(s.raw) }));
```

ပြီးရင် Ch03 ကို `restore … --fold-solutions` နဲ့ ပြန်လုပ်ပါ။ Ch01-02 မှာ solution မပါလို့ မထိခိုက်ပါဘူး။

### 2) Glossary validator က လက်တွေ့မှာ ဘာမှ မစစ်ဘူး

Validator က `decision === "KEEP"` ကိုပဲ စစ်ပါတယ်။ ဒါပေမဲ့ glossary ထဲမှာ ၉၇ row အနက် ၇၇ row က `KEEP English` ဖြစ်လို့ အဲဒီ row တွေ အားလုံး ကျော်သွားပါတယ်။ ဆုံးဖြတ်ချက် မှတ်တမ်းထဲက "ဝေါဟာရ အသစ်များ" ကိုလည်း table row မဟုတ်ဘဲ bullet နဲ့ ရေးထားလို့ parser က လုံးဝ မဖတ်ပါဘူး။

`parseGlossary` ထဲက ဒီစာကြောင်းကို ပြင်ပါ။ ပြင်ပြီး Ch01-03 ကို ပြန်စစ်တာ warning 0 ပါ၊ ဒါကြောင့် ဖွင့်လည်း noise မဖြစ်ပါဘူး:

```js
decision: cols[1].toUpperCase().trim().split(/\s+/)[0],
```

ပြီးတော့ bullet စာရင်းကို table row အဖြစ် ပြောင်းပါ။

### 3) Glossary အကြောင်းအရာ

- Book ကထုတ်တာ အားလုံးကို `approved` လုပ်ထားပါတယ်။ စစ်ပြီးသား မဟုတ်ပါဘူး။
- ဒီ course နဲ့ မဆိုင်တာ ၂၅ row ခန့် ပါနေပါတယ် (Deno, Bun, NVM, semver, Expo, React Native, Fastify, Drizzle, Storybook, Zustand, TMDB, Postman, WebSocket…)။ ၂၈KB ရှိတဲ့ ဖိုင်ကို chapter chat တိုင်းမှာ attach လုပ်ရတာမို့ token ကုန်ပြီး ရောထွေးစေပါတယ်။
- Course ထဲက ဝေါဟာရတွေ ပျောက်နေပါတယ်: `route segment`၊ `request waterfall`၊ `static/dynamic rendering`၊ `prerender`၊ `Open Graph`၊ `loading skeleton`၊ `Zod` (hit 0)။
- မူဝါဒ မညီပါဘူး: `File` က MY+EN ("ဖိုင် / File") ဖြစ်ပြီး `Folder`, `Project`, `Code` က KEEP English ပါ။ `Install လုပ်`, `Run ပေး`, `Import လုပ်` က ကြိယာပုံစံ (VERB) ဖြစ်ပေမဲ့ MY+EN လို့ ထားထားပါတယ်။

### 4) ပုံများ

Restore လုပ်ပြီး ပုံတွေက `https://nextjs.org/_next/image?...learn/dark/...&w=3840` ဆိုတဲ့ hot-link ပါ။ **Dark-mode variant ပဲ** ဖြစ်ပြီး site ပြောင်းရင် ပျက်နိုင်ပါတယ်။ Obsidian light theme မှာလည်း မလှနိုင်ပါဘူး။ `attachments/` ထဲ download လုပ်ပြီး relative link သုံးတာ ပိုခိုင်ပါတယ်။ Pipeline မှာ `--download-images` step တစ်ခု ထည့်လို့ရပါတယ်။

### 5) အသေးစား

- Quiz option တွေကို English inline code အောက်မှာ မြန်မာစာကြောင်း ထပ်ထည့်တာ ကောင်းပါတယ်။ ဒါပေမဲ့ system instruction ထဲ မရေးထားလို့ Ch02 မှာ validator warning ၆ ခု တက်ပြီး ပြန် prompt လုပ်ရပါတယ်။ စည်းကမ်းကို instruction ထဲ ထည့်ပါ။
- `work/*/walkthrough.md` (၁၀၀-၁၅၀KB ရှိတဲ့ chat transcript) တွေကို commit လုပ်ထားပါတယ်။ `walkthrought.md` စာလုံးပေါင်းမှား၊ root မှာ အလွတ် `.md` ဖိုင်၊ `.gitignore` မှာ `.obsidian`/`.trash` ပဲ ပါပါတယ်။
- Folder နာမည်မှာ em dash နဲ့ space ပါလို့ PowerShell quoting အတွက် အဆင်မပြေပါဘူး။

## ၃။ Repo ကို private ပြန်လုပ်ပါ

Repo ကို ကျွန်ုပ် ဖတ်ပြီးပါပြီ။ Root မှာ အခြား ကိုယ်ရေးကိုယ်တာ note တွေ (Research Reports, Grok, DevFlow စသည်) ပါပြီး Vercel ရဲ့ course စာသားကို ကူးထားတာတွေလည်း ပါတယ်။ Public ဖြစ်နေရင် အဲဒါတွေ အားလုံး ပေါ်နေမှာမို့ **private ပြန်ထားပါ**။

## ၄။ နောက်တစ်ဆင့်

Patch ၂ ခု (fold + glossary parser) သုံးပြီး Ch03 ကို fold နဲ့ ပြန်ထုတ်ပါ။ ပြီးရင် glossary ကို ညှိပြီးမှ Ch04 ကို ဆက်ပါ။ `_glossary.md` ကို ဒီ course အတွက် ညှိထားတာ (irrelevant row ဖယ်၊ VERB ထည့်၊ ပျောက်တဲ့ term ဖြည့်၊ bullet → table၊ ၁၀ row spot-check စာရင်းနဲ့) ကျွန်ုပ် ရေးပေးရမလား?