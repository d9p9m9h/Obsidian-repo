**ပြီးစီးသည့် ဖိုင် (Deliverable 1 of 2):** `markdown-syntax-guide.md`  
*(မှတ်ချက်: Document 2 ဖြစ်သည့် `diagram-syntax-guide.md` သည် အရွယ်အစား ကြီးမားပြီး D2 Beginner–Advanced အပြည့်အစုံ ပါဝင်မည် ဖြစ်သဖြင့် Output အပိုင်းပြတ်ခြင်း မရှိစေရန် Document 1 ကို ဦးစွာ အပြည့်အစုံ ပေးပို့ထားပါသည်။ `diagram-syntax-guide.md` ကို ဆက်လက် ထုတ်ပေးရန် "ဆက်လုပ်ပါ" ဟု ပြောကြားနိုင်ပါသည်။)*

---

# Markdown Syntax Guide — QA Studio လမ်းညွှန်

> **ဖိုင်အမည်:** `markdown-syntax-guide.md`  
> **ရည်ရွယ်ချက်:** Burmese Translation QA Studio အတွက် စံ Markdown (CommonMark 0.31.2) နှင့် GitHub Flavored Markdown (GFM 0.29-gfm / `remark-gfm`) အခြေခံ Syntax များကို အသေးစိတ် ရှင်းပြရန်  
> **သက်ဆိုင်သည့် အစိတ်အပိုင်း:** စံ Markdown နှင့် GFM သာ (D2 နှင့် Mermaid Diagram များအတွက် သီးသန့် `diagram-syntax-guide.md` ကို ဖတ်ရှုပါ)  
> **အခြေအနေ မှတ်ချက်:** လက်ရှိ QA Studio Repository (`d9p9m9h/qa-studio`) ၏ ဖိုင်အတွင်းပိုင်း အကြောင်းအရာများကို ဤလမ်းညွှန် ပြုစုစဉ်က တိုက်ရိုက် ဖတ်ရှုနိုင်ခြင်း မရှိသေးပါ။ ထို့ကြောင့် အက်ပ်၏ လက်ရှိ လုပ်ဆောင်ချက် ဖော်ပြချက်များသည် ပရောဂျက် သတ်မှတ်ချက် (Project Baseline) အပေါ် အခြေခံထားပါသည်။

---

## 1. Markdown မိတ်ဆက် (Introduction to Markdown)

**Markdown** ဆိုသည်မှာ ရိုးရှင်းသော စာသား (Plain Text) ဖြင့် ခေါင်းစဉ်များ၊ စာရင်းများ၊ လင့်ခ်များ၊ ဇယားများနှင့် Code Block များကို သတ်မှတ်ရေးသားနိုင်သည့် Markup Language တစ်ခုဖြစ်ပါသည်။ Microsoft Word ကဲ့သို့ အထူးဆော့ဖ်ဝဲ မလိုအပ်ဘဲ Text Editor တစ်ခုခုဖြင့် ဖွင့်ဖတ်နိုင်ပြီး Git Version Control တွင် အပြောင်းအလဲများကို နှိုင်းယှဉ်ကြည့်ရှုရန် အလွန်လွယ်ကူပါသည်။

QA Studio သည် မူရင်း Markdown (`Source Markdown`) နှင့် ဘာသာပြန်ထားသော Markdown (`Translated Markdown`) တို့ကို နှိုင်းယှဉ်ပြီး ဖွဲ့စည်းပုံဆိုင်ရာ ကွဲလွဲချက်များကို စစ်ဆေးပေးသည့် Web Application ဖြစ်ပါသည်။ ဘာသာပြန်သူများနှင့် QA စစ်ဆေးသူများသည် Markdown Syntax ကို မှန်ကန်စွာ ထိန်းသိမ်းရေးသားမှသာ မူရင်းနှင့် ဘာသာပြန် စာရွက်စာတမ်းတို့၏ ဖွဲ့စည်းပုံ တူညီနေမည်ဖြစ်ပါသည်။

### CommonMark၊ GFM နှင့် `remark-gfm` ကွာခြားချက်

Markdown တွင် စံသတ်မှတ်ချက် (Specification) အဆင့်ဆင့် ရှိပါသည်။ ဤလမ်းညွှန်တွင် အောက်ပါ အဆင့်သုံးခုကို ခွဲခြား ဖော်ပြထားပါသည်။

| စံသတ်မှတ်ချက် | ဗားရှင်း / အခြေအနေ | ပါဝင်သည့် အဓိက အင်္ဂါရပ်များ |
| --- | --- | --- |
| **CommonMark** | `0.31.2` (2024-01-28) | Headings, Paragraphs, Lists, Links, Images, Code Blocks, Blockquotes, Horizontal Rules |
| **GFM Spec** | `0.29-gfm` (2019-04-06) | CommonMark အခြေခံ (`0.29`) + Tables, Task Lists, Strikethrough, Extended Autolinks, `tagfilter` |
| **`remark-gfm`** | `4.0.1` (npm package) | GFM extensions + Footnotes (`[^1]`) + `singleTilde` strikethrough (ပုံမှန် `true`) |

> **အရေးကြီးသော ကွာခြားချက်:** **Footnotes (`[^1]`)** သည် တရားဝင် GFM Spec (`0.29-gfm`) ထဲတွင် မပါဝင်ပါ။ သို့သော် GitHub.com တွင် 2021-09-30 မှစ၍ ထောက်ပံ့ထားပြီး `remark-gfm` `4.0.1` တွင်လည်း ပါဝင်ပါသည်။ ထို့အပြင် တရားဝင် GFM Spec သည် `0.29` CommonMark အခြေခံကို သုံးထားသဖြင့် CommonMark `0.31.2` နှင့် အသေးစိတ် အချို့ ကွဲလွဲနိုင်ပါသည်။

### Diagram များအတွက် သီးသန့် လမ်းညွှန်

ဤလမ်းညွှန်တွင် D2 နှင့် Mermaid Diagram Syntax သင်ခန်းစာများ မပါဝင်ပါ။ Fenced Code Block ထဲတွင် `d2` သို့မဟုတ် `mermaid` ရေးသားနည်းကို လေ့လာလိုပါက သီးသန့် ပြုစုထားသည့် **`diagram-syntax-guide.md`** ကို ဖတ်ရှုပါ။ (လက်ရှိ QA Studio အက်ပ်တွင် D2 နှင့် Mermaid Diagram များကို ပုံဖော်ပြသခြင်း (`Rendering`) မလုပ်ဆောင်နိုင်သေးဘဲ စီမံကိန်းအဆင့် (`Planned`) အဖြစ်သာ ရှိပါသေးသည်။)

---

## 2. Markdown Source နှင့် Rendered Output ကွာခြားချက်

Markdown ဖြင့် ရေးသားထားသော မူရင်း စာသားကို **`Markdown Source`** ဟု ခေါ်ပြီး Browser သို့မဟုတ် Preview မျက်နှာပြင်တွင် မြင်ရသည့် ပုံစံကျပြီးသား ရလဒ်ကို **`Rendered Output`** ဟု ခေါ်ပါသည်။

QA Studio ကဲ့သို့ Markdown အခြေခံ အက်ပ်တစ်ခုတွင် အောက်ပါ အဆင့်လေးခုသည် သီးခြား တာဝန်များ ဖြစ်ကြပါသည်။ ၎င်းတို့ကို ရောထွေး နားမလည်မိရန် အရေးကြီးပါသည်။

1. **Language Syntax:** စာရေးသူက CommonMark / GFM စည်းမျဉ်းအတိုင်း `#`, `**`, `[]()` စသည်ဖြင့် ရေးသားခြင်း။
2. **Markdown Parsing (`Parser`):** `unified().use(remarkParse).use(remarkGfm)` ကဲ့သို့ Parser က စာသားကို **`AST` (Abstract Syntax Tree)** ခေါ် ဖွဲ့စည်းပုံ သစ်ပင်ပုံစံအဖြစ် ပြောင်းလဲခြင်း။ *(ပရောဂျက် Baseline အရ ဤစနစ်ကို အသုံးပြုထားပြီး `package.json` နှင့် Source ဖိုင်ကိုမူ တိုက်ရိုက် ဖတ်ရှု စစ်ဆေးနိုင်ခြင်း မရှိသေးပါ။)*
3. **Rendering နှင့် Sanitization (`Renderer` / `Sanitizer`):** AST ကို HTML အဖြစ် ပြောင်း၍ Preview ပြသခြင်း။ မလုံခြုံသော HTML/Script များကို **`rehype-sanitize`** ဖြင့် ဖယ်ရှားကာကွယ်ခြင်း။
4. **Structural Validation (ဖွဲ့စည်းပုံဆိုင်ရာ စစ်ဆေးခြင်း):** Source Markdown နှင့် Translated Markdown ၏ AST အချက်အလက်များ (Heading, Code Block, Link/Image URL) တူညီခြင်း ရှိမရှိ စစ်ဆေးခြင်း။

### Block Structure နှင့် Inline Structure

CommonMark `0.31.2` သည် စာရွက်စာတမ်းကို အဆင့်နှစ်ဆင့်ဖြင့် ဖတ်ရှု (Parse) ပါသည်။ ပထမအဆင့်တွင် **Block Structure** (Heading, Paragraph, List, Blockquote, Code Block) များကို ဦးစွာ ခွဲထုတ်ပြီး ဒုတိယအဆင့်တွင်မှ **Inline Structure** (Bold, Italic, Link, Inline Code) များကို ခွဲထုတ်ပါသည်။ ထို့ကြောင့် Block သင်္ကေတများသည် Inline သင်္ကေတများထက် အမြဲတမ်း ဦးစားပေးမှု ရှိပါသည်။

### စာကြောင်းဆင်းခြင်း (Soft Break နှင့် Hard Break)

Markdown တွင် `Enter` တစ်ချက် နှိပ်ရုံဖြင့် စာကြောင်း အသစ်သို့ ပြတ်ပြတ်သားသား မဆင်းတတ်ပါ။ Renderer အများစုတွင် `Enter` တစ်ချက်သည် **Soft Break** (ကွက်လပ် တစ်ခုကဲ့သို့ ဆက်ပြခြင်း) အဖြစ်သာ ပြသပါသည်။

**Hard Break** (စာကြောင်း အသစ်သို့ အတိအကျ ဆင်းခြင်း) လိုအပ်ပါက အောက်ပါ နည်းနှစ်နည်းအနက် တစ်နည်းကို သုံးပါ။

- စာကြောင်းအဆုံးတွင် Backslash (`\`) တစ်လုံး ထည့်ပါ။ *(မြင်သာသဖြင့် QA စစ်ဆေးရန် အသင့်တော်ဆုံး ဖြစ်ပါသည်။)*
- သို့မဟုတ် စာကြောင်းအဆုံးတွင် Space (` `) နှစ်ခု ထည့်ပါ။

**Markdown Source:**

```markdown
ပထမစာကြောင်း\
ဒုတိယစာကြောင်း

တတိယစာကြောင်း  
စတုတ္ထစာကြောင်း
```

**Rendered Output:**

ပထမစာကြောင်း\
ဒုတိယစာကြောင်း

တတိယစာကြောင်း  
စတုတ္ထစာကြောင်း

> **သတိပြုရန်:** စာပိုဒ် (Paragraph) အသစ် ခွဲလိုပါက Hard Break မသုံးဘဲ **Blank Line (စာကြောင်းလွတ် တစ်ကြောင်း)** ထား၍ ခွဲရေးပါ။ `remark-breaks` ကဲ့သို့ Soft Break ကို `<br>` ပြောင်းပေးသည့် Plugin သည် GFM သို့မဟုတ် `remark-gfm` ထဲတွင် မပါဝင်ပါ။

---

## 3. Heading များနှင့် စာပိုဒ်များ (Headings and Paragraphs)

**Heading** များသည် စာရွက်စာတမ်း၏ ခေါင်းစဉ် အဆင့်အတန်းကို သတ်မှတ်ပေးပါသည်။

### ATX Headings (အကြံပြုသည့် ပုံစံ)

စာကြောင်းအစတွင် `#` အရေအတွက် `1` ခုမှ `6` ခုအထိ ရေးပြီး **နောက်တွင် Space သို့မဟုတ် Tab မဖြစ်မနေ ထည့်ပါ**။ အဆုံးတွင် `#` အပိတ် ထည့်နိုင်သော်လည်း မလိုအပ်ပါ။

**Markdown Source:**

```markdown
# အဆင့် 1 ခေါင်းစဉ် (H1)

## အဆင့် 2 ခေါင်းစဉ် (H2)

### အဆင့် 3 ခေါင်းစဉ် (H3)

#### အဆင့် 4 ခေါင်းစဉ် (H4)

##### အဆင့် 5 ခေါင်းစဉ် (H5)

###### အဆင့် 6 ခေါင်းစဉ် (H6)

## အပိတ် သင်္ကေတ ပါသော ခေါင်းစဉ် ##
```

### Setext Headings (မိတ်ဆက်သာ)

CommonMark တွင် စာကြောင်းအောက်၌ `=` သို့မဟုတ် `-` လိုင်းတား၍ H1 (`=`) နှင့် H2 (`-`) ရေးနိုင်ပါသည်။

**Markdown Source:**

```markdown
ခေါင်းစဉ်ကြီး (H1)
=============

ခေါင်းစဉ်ငယ် (H2)
-------------
```

> **Translation QA အကြံပြုချက်:** QA လုပ်ငန်းစဉ်တွင် **ATX Headings (`#`, `##`, `###`)** ကိုသာ တသမတ်တည်း အသုံးပြုပါ။ Setext Heading သည် Horizontal Rule (`---`) နှင့် မှားယွင်းတတ်ပြီး H3 မှ H6 အထိလည်း မရေးနိုင်ပါ။

### Heading အဆင့်အတန်း စည်းမျဉ်း

- စာရွက်စာတမ်း တစ်ခုတွင် H1 (`#`) ကို ခေါင်းစဉ်ကြီး အဖြစ် တစ်ခုတည်း ထားပါ။
- အဆင့် မကျော်ပါနှင့် (`H2` မှ `H4` သို့ တိုက်ရိုက် မခုန်ဘဲ `H2` -> `H3` -> `H4` အစဉ်လိုက် ထားပါ)။
- မူရင်း Markdown နှင့် ဘာသာပြန် Markdown တွင် **Heading အရေအတွက်နှင့် Heading Level (`#` အရေအတွက်)** တူညီရန် QA Studio က စစ်ဆေးပါသည်။

### စာပိုဒ်များ (Paragraphs) နှင့် မြန်မာ Unicode ဖတ်ရှုနိုင်စွမ်း

စာပိုဒ်တစ်ခုနှင့် တစ်ခုကြားတွင် စာကြောင်းလွတ် တစ်ကြောင်း ထားပါ။ မြန်မာစာ ရေးသားရာတွင် **Unicode စံစနစ်** ကိုသာ အမြဲတမ်း အသုံးပြုပါ။ Zawgyi Font ဖြင့် ရေးသားထားသော စာသားများသည် ရှာဖွေမှု၊ Parsing နှင့် ဘာသာပြန် စစ်ဆေးမှုများတွင် အမှားအယွင်း ဖြစ်စေပါသည်။

---

## 4. Bold နှင့် Italic စာလုံးပုံစံများ (Bold and Italic Formatting)

စာသားကို အထူးပြု ဖော်ပြလိုပါက Asterisk (`*`) သို့မဟုတ် Underscore (`_`) ကို အသုံးပြုနိုင်ပါသည်။

| ပုံစံ | Syntax | ဥပမာ ရလဒ် |
| --- | --- | --- |
| Italic (စောင်း) | `*italic*` သို့မဟုတ် `_italic_` | *သတိပြုရန်* |
| Bold (ထူ) | `**bold**` သို့မဟုတ် `__bold__` | **အရေးကြီး** |
| Bold + Italic | `***bold and italic***` | ***အလွန်အရေးကြီး*** |

**Markdown Source:**

```markdown
ဤစာသားသည် **အထူးအရေးကြီး** ပြီး *သတိပြုရန်* လိုအပ်ပါသည်။

QA စစ်ဆေးချက်တွင် ***မဖြစ်မနေ စစ်ဆေးရမည်*** ဟု မှတ်သားပါ။
```

### မြန်မာစာနှင့် `*` / `_` အသုံးပြုမှု သတိပြုဖွယ် (Execution-Tested)

CommonMark `0.31.2` စည်းမျဉ်းအရ `_` သည် စာလုံးအတွင်း ဆက်စပ်ရေးသားမှု (Intraword Emphasis) ကို ခွင့်မပြုပါ။ ထို့ပြင် မြန်မာပုဒ်မ (`။`) နှင့် ကွင်းစကွင်းပိတ် `()` များသည် Punctuation အဖြစ် သတ်မှတ်ခံရသဖြင့် Space မခြားဘဲ ရေးပါက Bold/Italic မဖြစ်ဘဲ သင်္ကေတ အတိုင်း ပေါ်နေတတ်ပါသည်။

`markdown-it-py` (CommonMark mode) ဖြင့် တိုက်ရိုက် စမ်းသပ်စစ်ဆေးချက်အရ အောက်ပါ ရလဒ်များ ရရှိပါသည်။

| Markdown Source | ရလဒ် | အကြောင်းရင်း |
| --- | --- | --- |
| ``ဤစာသားသည် **အထူးအရေးကြီး** ပြီး`` | **မှန်ကန်** (`<strong>`) | Space ခြားထားသဖြင့် အလုပ်လုပ်သည် |
| ``ဤစာသားသည်**အထူးအရေးကြီး**ပြီး`` | **မှန်ကန်** (`<strong>`) | `*` သည် စာလုံးကပ်လျက် အလုပ်လုပ်သည် |
| ``ဤစာသားသည်__အထူးအရေးကြီး__ပြီး`` | **မမှန်ပါ** (`__` အတိုင်းပေါ်) | `_` သည် စာလုံးကပ်လျက် အလုပ်မလုပ်ပါ |
| ``**အရေးကြီး။**နောက်စာကြောင်း`` | **မမှန်ပါ** (`**` အတိုင်းပေါ်) | အပိတ် `**` ရှေ့တွင် ပုဒ်မ `။` ရှိပြီး နောက်တွင် Space မရှိ |
| ``**အရေးကြီး**။ နောက်စာကြောင်း`` | **မှန်ကန်** (`<strong>`) | ပုဒ်မ `။` ကို `**` အပြင်တွင် ထားပါ |
| ``ဒီ**(အရေးကြီး)**။`` | **မမှန်ပါ** (`**` အတိုင်းပေါ်) | အဖွင့် `**` နောက်တွင် `(` ကပ်နေပြီး ရှေ့တွင် Space မရှိ |
| ``** စာသား **`` | **မမှန်ပါ** (`**` အတိုင်းပေါ်) | Delimiter အတွင်းဘက်တွင် Space ထည့်မိထားသည် |

> **လက်တွေ့ အကြံပြုချက်:** မြန်မာ Markdown ဘာသာပြန်ရာတွင် `_` အစား **`*` နှင့် `**`** ကိုသာ အမြဲတမ်း သုံးပြီး၊ မြန်မာစာလုံးနှင့် ပုဒ်မများကြားတွင် **အဖွင့်/အပိတ် သင်္ကေတ အပြင်ဘက်၌ Space တစ်ချက် ခြားရေးခြင်း** က အလုံခြုံဆုံး ဖြစ်ပါသည်။

---

## 5. Strikethrough (ဖျက်ထားသော စာသားပုံစံ)

**Strikethrough** သည် GFM extension တစ်ခုဖြစ်ပြီး ဖျက်လိုက်သော သို့မဟုတ် အစားထိုးလိုက်သော စာသားကို မျဉ်းခြစ်၍ ဖော်ပြရာတွင် အသုံးပြုပါသည်။

**Markdown Source (အကြံပြုသည့် ပုံစံ — Double Tilde):**

```markdown
မူလ သတ်မှတ်ချက်: ~~ဗားရှင်း 1.0~~ ဗားရှင်း 2.0 ကို အသုံးပြုပါ။
```

**Rendered Output:**

မူလ သတ်မှတ်ချက်: ~~ဗားရှင်း 1.0~~ ဗားရှင်း 2.0 ကို အသုံးပြုပါ။

### Single Tilde (`~text~`) သတိပြုဖွယ်

- တရားဝင် **GFM Spec (`0.29-gfm`)** တွင် Single Tilde (`~text~`) ကို ခွင့်မပြုဘဲ Double Tilde (`~~text~~`) ကိုသာ သတ်မှတ်ထားပါသည်။
- သို့သော် GitHub.com နှင့် **`remark-gfm` (`4.0.1`)** တို့တွင် `singleTilde: true` ကို Default ထားသဖြင့် `~text~` လည်း အလုပ်လုပ်ပါသည်။
- QA Studio တွင် `singleTilde: false` ပြောင်းထားခြင်း ရှိမရှိ တိုက်ရိုက် Source ဖတ်ရှု စစ်ဆေးနိုင်ခြင်း မရှိသေးပါ။ ထို့ကြောင့် မည်သည့် Parser တွင်မဆို မှန်ကန်စေရန် **Double Tilde (`~~စာသား~~`) ကိုသာ အမြဲတမ်း အသုံးပြုပါ**။

---

## 6. Ordered နှင့် Unordered Lists

### Unordered Lists (အစဉ်မလိုက် စာရင်း)

`-`, `*` သို့မဟုတ် `+` ကို စာကြောင်းအစတွင် ရေးပြီး **နောက်တွင် Space တစ်ချက် မဖြစ်မနေ ထည့်ပါ**။ စာရွက်စာတမ်း တစ်ခုလုံးတွင် marker တစ်မျိုးတည်း (ဥပမာ `-`) ကိုသာ တသမတ်တည်း သုံးပါ။

**Markdown Source:**

```markdown
- မူရင်း Markdown ဖိုင်ကို ဖွင့်ပါ
- ဘာသာပြန် Markdown ဖိုင်ကို ထည့်ပါ
- Structural Validation ရလဒ်ကို စစ်ဆေးပါ
```

### Ordered Lists (အစဉ်လိုက် နံပါတ်စာရင်း)

နံပါတ် + `.` (သို့မဟုတ် `)`) + Space ဖြင့် ရေးပါသည်။ Browser က နံပါတ်များကို အလိုအလျောက် စီပေးပါသည်။ ပထမအချက်၏ နံပါတ်ကို `3.` ဟု စထားပါက `3, 4, 5...` ဟု ဆက်စီပေးပါသည်။

**Markdown Source:**

```markdown
1. Heading အရေအတွက် စစ်ဆေးပါ
2. Code Block များကို တိုက်ဆိုင်စစ်ဆေးပါ
3. Link နှင့် Image URL များကို စစ်ဆေးပါ

4. တတိယ အဆင့်မှ စတင်သည့် စာရင်း
5. စတုတ္ထ အဆင့်
```

> **မှတ်ချက်:** မြန်မာ ဂဏန်း (`၁.`) သည် Ordered List marker အဖြစ် အလုပ်မလုပ်ပါ။ Markdown syntax တွင် ASCII ဂဏန်း (`1.`, `2.`, `3.`) ကိုသာ အသုံးပြုပါ။

### Tight List နှင့် Loose List

စာရင်းအချက်များကြားတွင် စာကြောင်းလွတ် မရှိပါက **Tight List** (ကျစ်လျစ်သော စာရင်း) ဖြစ်ပြီး၊ စာကြောင်းလွတ် တစ်ကြောင်း ထည့်ပါက **Loose List** (အချက်တိုင်းကို `<p>` ဖြင့် ပတ်သည့် ကျယ်ပြန့်သော စာရင်း) ဖြစ်သွားပါသည်။ စာရွက်စာတမ်း တစ်ခုတည်းတွင် လိုအပ်မှသာ Loose List ကို အသုံးပြုပါ။

---

## 7. Nested Lists နှင့် Task Lists

### Nested Lists (အဆင့်ဆင့် ခွဲထားသော စာရင်းများ)

စာရင်းတစ်ခုအောက်တွင် စာရင်းခွဲ ထည့်လိုပါက **Parent item ၏ စာသား စတင်သည့် ကော်လံအတိုင်း Space ချန် (Indent လုပ်)** ရေးပါ။

- `- ` (စာလုံး 2 လုံး) အောက်တွင် စာရင်းခွဲ ထည့်လိုပါက **Space 2 ခု** (သို့မဟုတ် 4 ခု) ချန်ပါ။
- `1. ` (စာလုံး 3 လုံး) အောက်တွင် စာရင်းခွဲ ထည့်လိုပါက **Space 3 ခု** (သို့မဟုတ် 4 ခု) ချန်ပါ။ `1. ` အောက်တွင် Space 2 ခုသာ ချန်ပါက Nested List မဖြစ်ဘဲ စာရင်းသစ် ဖြစ်သွားတတ်ပါသည်။ *(Execution-verified: `markdown-it-py` CommonMark mode တွင် Space 2 ခုဖြင့် စမ်းသပ်ရာ `<ol>` ပိတ်ပြီး သီးခြား `<ul>` အဖြစ် ပြတ်သွားပါသည်။)*

**Markdown Source:**

```markdown
1. Structural Validation စစ်ဆေးချက်များ
   - Heading အရေအတွက်နှင့် Level များ
   - Code Block အရေအတွက်၊ Language နှင့် စာသားအတိအကျ
   - Link နှင့် Image URL များ
     - URL အရေအတွက်
     - URL တူညီမှုနှင့် အစီအစဉ်
2. စာသား အရည်အသွေး စစ်ဆေးခြင်း

   ဘာသာပြန် စာသားများကို နားလည်ရ လွယ်ကူစေရန် ပြန်လည် ဖတ်ရှုပါ။
```

### Task Lists (GFM အမှန်ခြစ် စာရင်း)

Task Lists သည် GFM extension တစ်ခုဖြစ်ပြီး QA Checklist များ ရေးသားရာတွင် အလွန်အသုံးဝင်ပါသည်။ List marker နောက်တွင် `[ ]` (မပြီးသေး) သို့မဟုတ် `[x]` / `[X]` (ပြီးစီးပြီ) ထည့်ပြီး **နောက်တွင် Space တစ်ချက် ထားပါ**။

**Markdown Source (Translation QA Checklist နမူနာ):**

```markdown
- [x] Heading အရေအတွက်နှင့် Level များ မူရင်းအတိုင်း ထားပြီးပြီ
- [x] Code Block များကို ဘာသာမပြန်ဘဲ မူရင်းအတိုင်း ထားပြီးပြီ
- [ ] Link နှင့် Image URL အားလုံးကို နောက်ဆုံးအကြိမ် စစ်ဆေးရန်
- [ ] မြန်မာ Unicode စာလုံးပေါင်းနှင့် ပုဒ်မများ ပြန်ဖတ်ရန်
```

> **Preview မှတ်ချက်:** Preview တွင် Task List checkbox များသည် ပုံမှန်အားဖြင့် နှိပ်ပြင်မရသော (`disabled`) checkbox များအဖြစ်သာ ပြသပါသည်။ `rehype-sanitize` တွင် `input` ကို `disabled` အခြေအနေဖြင့်သာ ခွင့်ပြုထားပါသည်။

---

## 8. Inline Code နှင့် Fenced Code Blocks

### Inline Code (စာကြောင်းတွင်း Code)

စာပိုဒ်အတွင်း package အမည်၊ ဖိုင်အမည် သို့မဟုတ် syntax token များကို ဖော်ပြလိုပါက Backtick (`` ` ``) တစ်စုံဖြင့် ပတ်ပါ။ စာသားထဲတွင် Backtick ကိုယ်တိုင် ပါဝင်နေပါက **Backtick နှစ်လုံး (```` `` ````)** ဖြင့် ပတ်ပါ။

**Markdown Source:**

```markdown
QA Studio တွင် `remark-gfm` နှင့် `rehype-sanitize` တို့ကို အသုံးပြုထားပါသည်။

Literal backtick ပြလိုပါက `` `unified()` `` ဟု ရေးသားနိုင်ပါသည်။
```

### Fenced Code Blocks

Code အပိုဒ်လိုက် ရေးလိုပါက အပေါ်နှင့် အောက်တွင် Backtick အနည်းဆုံး 3 လုံး (```` ``` ````) သို့မဟုတ် Tilde အနည်းဆုံး 3 လုံး (`~~~`) ဖြင့် ပိတ်ဖွင့်လုပ်ပါ။ အဖွင့်နှင့် အပိတ် သင်္ကေတ အမျိုးအစား တူညီရမည်ဖြစ်ပြီး **အပိတ်သည် အဖွင့်ထက် မတိုရပါ**။

အဖွင့် Backtick နောက်တွင် ကပ်လျက် ရေးသားသော ပထမဆုံး စကားလုံး (**Info String**) သည် Code Language Identifier (ဥပမာ `typescript`, `bash`, `json`, `markdown`) ဖြစ်ပါသည်။

**Markdown Source:**

````markdown
```typescript
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";

const processor = unified().use(remarkParse).use(remarkGfm);
```
````

### Code Block ထဲတွင် အခြား Code Block ပြသခြင်း

Markdown နမူနာကိုယ်တိုင် ပြသလိုပါက အပြင်ဘက် Fence တွင် Backtick **4 လုံး** (သို့မဟုတ် Tilde 3 လုံး `~~~`) သုံးပါ။

**Markdown Source:**

`````markdown
````markdown
```bash
pnpm dev
```
````
`````

### Indented Code Blocks (မတော်တဆ ဖြစ်တတ်သည့် ထောင်ချောက်)

CommonMark တွင် Blank Line နောက်၌ Space 4 ခု (သို့မဟုတ် Tab 1 ခု) ချန်၍ ရေးလိုက်သော စာကြောင်းကို **Indented Code Block** အဖြစ် အလိုအလျောက် သတ်မှတ်ပါသည်။ Language Identifier မသတ်မှတ်နိုင်သဖြင့် Fenced Code Block ကိုသာ သုံးပါ။ List မဟုတ်သော သာမန် စာပိုဒ်များတွင် Space 4 ခု မတော်တဆ မချန်မိစေရန် သတိပြုပါ။

### QA Studio Structural Validation နှင့် Diagram Code Blocks

ပရောဂျက် Baseline အရ QA Studio သည် Source နှင့် Translated Markdown ကြားရှိ အောက်ပါ Code Block အချက် သုံးခုကို တိုက်ဆိုင်စစ်ဆေးပါသည်။

- **Code Block အရေအတွက်** တူညီခြင်း ရှိမရှိ
- **Language Identifier** (ဥပမာ `typescript`, `bash`, `d2`, `mermaid`) တူညီခြင်း ရှိမရှိ
- **Code Block အတွင်းရှိ စာသား အတိအကျ (Exact Content)** တူညီခြင်း ရှိမရှိ

> **ဘာသာပြန်သူများ သတိပြုရန်:** Code Block အတွင်းရှိ စာသားနှင့် Language Identifier ကို ခွင့်ပြုချက် မရှိဘဲ **ဘာသာမပြန်ပါနှင့်၊ Space/Line Break မပြောင်းပါနှင့်**။  
> `d2` နှင့် `mermaid` language tag များပါသော Fenced Code Block များ၏ Syntax အသေးစိတ်ကို **`diagram-syntax-guide.md`** တွင် လေ့လာပါ။ QA Studio သည် ယင်း diagram code block များကို မူလ Code Block စည်းမျဉ်းအတိုင်း အကြမ်းစစ်ဆေးသော်လည်း **D2 / Mermaid syntax ကို အလိုအလျောက် နားလည်စစ်ဆေးခြင်း သို့မဟုတ် ပုံဖော်ပြသခြင်း (`Rendering`) လက်ရှိတွင် မရှိသေးပါ**။

---

## 9. Links နှင့် Reference-Style Links

### Inline Links

`[ပြသမည့် စာသား](URL "ရွေးချယ်စရာ Title")` ပုံစံဖြင့် ရေးပါသည်။

**Markdown Source:**

```markdown
[CommonMark တရားဝင် စံသတ်မှတ်ချက်](https://spec.commonmark.org/current/ "CommonMark 0.31.2") ကို ဖတ်ရှုပါ။
```

URL ထဲတွင် **Space သို့မဟုတ် ကွင်းစကွင်းပိတ် `()`** ပါဝင်နေပါက `<...>` ဖြင့် ပတ်ရေးပါ။

**Markdown Source:**

```markdown
[Markdown ရှင်းလင်းချက်](<https://en.wikipedia.org/wiki/Markdown_(markup_language)>)
[နမူနာ စာမျက်နှာ](<https://example.com/my page>)
```

### Reference-Style Links

URL ရှည်လျားသည့် စာရွက်စာတမ်းများတွင် ဖတ်ရလွယ်စေရန် URL ကို စာရွက်စာတမ်းအောက်ဆုံး၌ စုရေးနိုင်ပါသည်။ အောက်ပါ ပုံစံ 3 မျိုး ရှိပါသည်။

**Markdown Source:**

```markdown
- **Full Reference:** [CommonMark လမ်းညွှန်][cm]
- **Collapsed Reference:** [remark-gfm][]
- **Shortcut Reference:** [rehype-sanitize]

[cm]: https://spec.commonmark.org/current/ "CommonMark Specification"
[remark-gfm]: https://github.com/remarkjs/remark-gfm
[rehype-sanitize]: https://github.com/rehypejs/rehype-sanitize
```

- Reference label သည် အကြီးအသေး မခွဲပါ (**Case-insensitive** — `[GFM]` နှင့် `[gfm]` တူညီသည်)။
- Label တစ်ခုတည်းကို နှစ်ကြိမ် သတ်မှတ်မိပါက **ပထမဆုံး သတ်မှတ်ချက် (First Definition)** ကသာ အကျုံးဝင်ပါသည်။

### QA Studio Link စစ်ဆေးမှု မှတ်ချက်

Link များကို ဘာသာပြန်ရာတွင် **`[...]` ထဲရှိ စာသားကိုသာ ဘာသာပြန်ပြီး `(URL)` ကို မူရင်းအတိုင်း ထားပါ**။ QA Studio ၏ လက်ရှိ သတ်မှတ်ချက်အရ Source နှင့် Translated Markdown ကြားရှိ **Link URL အရေအတွက်၊ URL တူညီမှုနှင့် အစီအစဉ် (Ordering)** တို့ကို စစ်ဆေးပါသည်။

---

## 10. Images နှင့် Alt Text

ပုံထည့်ရန် Link syntax ရှေ့တွင် `!` ထည့်ပြီး `![Alt Text](Image URL "ရွေးချယ်စရာ Title")` ဟု ရေးပါ။ Reference-style image လည်း အသုံးပြုနိုင်ပါသည်။

**Markdown Source:**

```markdown
![QA Studio စစ်ဆေးမှု ရလဒ် မျက်နှာပြင်ပုံ](https://example.com/images/qa-result.png "QA Result Preview")

![QA Studio လမ်းညွှန် ပုံ][qa-diagram]

[qa-diagram]: https://example.com/images/qa-overview.png
```

### ကောင်းမွန်သော Alt Text ရေးသားနည်း

**Alt Text** သည် ပုံ မပေါ်လာသည့်အခါ သို့မဟုတ် Screen Reader အသုံးပြုသူများအတွက် ပုံ၏ အဓိပ္ပာယ်ကို ဖော်ပြပေးသည့် စာသား ဖြစ်ပါသည်။

- "image", "ပုံ" စသည့် အဓိပ္ပာယ် မပြည့်စုံသော စကားလုံးချည်း မရေးပါနှင့်။
- ပုံတွင် မည်သည့် အချက်အလက် ပြသထားသည်ကို တိုတိုရှင်းရှင်း ဖော်ပြပါ။
- ဘာသာပြန်ရာတွင် **Alt Text ကို မြန်မာဘာသာသို့ ဘာသာပြန်ပြီး Image URL ကို မူရင်းအတိုင်း ထိန်းသိမ်းပါ**။

QA Studio သည် Link များနည်းတူ **Image URL အရေအတွက်၊ URL တူညီမှုနှင့် အစီအစဉ်** ကို စစ်ဆေးပါသည်။

---

## 11. Blockquotes (ကိုးကားစာပိုဒ်များ)

စာကြောင်းအစတွင် `>` (နှင့် Space တစ်ချက်) ထည့်၍ ကိုးကားစာပိုဒ် သို့မဟုတ် သတိပေးချက် မှတ်စုများ ရေးနိုင်ပါသည်။

**Markdown Source:**

```markdown
> ဤစာပိုဒ်သည် ပထမ ကိုးကားစာပိုဒ် ဖြစ်ပါသည်။
>
> ဒုတိယ ကိုးကားစာပိုဒ် ဖြစ်ပါသည်။ စာပိုဒ်နှစ်ခုကြားတွင် `>` အလွတ်တစ်ကြောင်း ထားပါ။
>
> > အတွင်းပိုင်း Nested Blockquote ဖြစ်ပါသည်။
>
> စစ်ဆေးရန် အချက်များ:
>
> - Heading level ကို မပြောင်းပါနှင့်
> - Code block ကို မူရင်းအတိုင်း ထားပါ
```

> **မထောက်ပံ့သည့် အချက် သတိပေးချက်:** GitHub.com တွင် မြင်ရလေ့ရှိသော **GitHub Alerts (`> [!NOTE]`, `> [!WARNING]`)** များသည် CommonMark `0.31.2`, တရားဝင် GFM Spec (`0.29-gfm`) နှင့် `remark-gfm` (`4.0.1`) ထဲတွင် **မပါဝင်ပါ**။ ယင်းတို့ကို ရေးသားပါက ရိုးရိုး Blockquote စာသားအဖြစ်သာ ပေါ်ပါမည်။

---

## 12. Horizontal Rules / Thematic Breaks (ကန့်သတ်မျဉ်းများ)

အခန်းကဏ္ဍ သို့မဟုတ် အကြောင်းအရာ တစ်ခုနှင့် တစ်ခုကို မျဉ်းတား ခွဲခြားလိုပါက သီးသန့် စာကြောင်းတစ်ကြောင်းတွင် `-`, `*` သို့မဟုတ် `_` **အနည်းဆုံး 3 လုံး** (ရှေ့တွင် Space `0`–`3` ခု၊ အတွင်းတွင် ရွေးချယ်စရာ Space များ) ရေးသားပါ။

**Markdown Source:**

```markdown
---

***

___

- - -
```

> **အရေးကြီးသော ထောင်ချောက်:** `---` ကို စာသား၏ အောက်တည့်တည့်တွင် Blank Line မခြားဘဲ ရေးမိပါက **Horizontal Rule မဖြစ်ဘဲ Setext `<h2>` Heading ဖြစ်သွားပါမည်**။ `---` မတိုင်မီ အမြဲတမ်း စာကြောင်းလွတ် တစ်ကြောင်း ထားပါ။

---

## 13. GFM Tables နှင့် Alignment (ဇယားများနှင့် စာသားချိန်ညှိခြင်း)

**Tables** သည် GFM extension ဖြစ်ပြီး Pipe (`|`) နှင့် Hyphen (`-`) များကို အသုံးပြု၍ တည်ဆောက်ပါသည်။

### အခြေခံ ဇယားနှင့် စာသားချိန်ညှိခြင်း (Alignment)

ဒုတိယ စာကြောင်း (**Delimiter Row**) တွင် `:` ထည့်သည့် နေရာအလိုက် ကော်လံ Alignment ပြောင်းလဲပါသည်။

| Delimiter Syntax | Alignment အဓိပ္ပာယ် |
| --- | --- |
| `---` သို့မဟုတ် `:---` | ဘယ်ညှိ (Left) |
| `:---:` | အလယ်ညှိ (Center) |
| `---:` | ညာညှိ (Right) |

**Markdown Source:**

```markdown
| စစ်ဆေးမှု အမျိုးအစား | အခြေအနေ | အမှတ် |
| :--- | :---: | ---: |
| Heading အရေအတွက် | **မှန်ကန်** | 100 |
| Code Block Content | `စစ်ဆေးပြီး` | 95 |
| Pipe Escape (`\|`) | သတိပြုရန် | 90 |
```

**Rendered Output:**

| စစ်ဆေးမှု အမျိုးအစား | အခြေအနေ | အမှတ် |
| :--- | :---: | ---: |
| Heading အရေအတွက် | **မှန်ကန်** | 100 |
| Code Block Content | `စစ်ဆေးပြီး` | 95 |
| Pipe Escape (`\|`) | သတိပြုရန် | 90 |

### ဇယား ရေးသားရာတွင် သိထားရန် အချက်များ

- အပြင်ဘက် `|` များသည် ရွေးချယ်စရာ ဖြစ်သော်လည်း ဖတ်ရှုရန်နှင့် QA စစ်ဆေးရန် ထည့်ရေးခြင်းက ပိုကောင်းပါသည်။
- ကော်လံအတွင်း စာသားထဲ၌ `|` အစစ် ပြလိုပါက **`\|`** ဟု Escape လုပ်ပါ။
- Inline Code ထဲ၌ `|` အစစ် ပြလိုပါက ဇယားကော်လံ မကွဲစေရန် `\|` ဟု Escape လုပ်ပါ။ (`markdown-it-py` table mode တွင် `\|` ကို `|` အဖြစ် ပြသသော်လည်း `remark-gfm` runtime ဖြင့် မစမ်းသပ်ရသေးသဖြင့် အမှန်တကယ် Preview တွင် ပြန်စစ်ဆေးပါ။)
- **Block element များ (Heading, Multi-line List, Fenced Code Block)** ကို GFM Table Cell ထဲတွင် တိုက်ရိုက် မထည့်နိုင်ပါ။ Inline formatting (`**bold**`, `*italic*`, `` `code` ``, `[link](url)`) ကိုသာ အသုံးပြုပါ။

### မြန်မာ Unicode ဇယားနှင့် Mobile အသုံးပြုမှု သတိပြုချက်

- **`remark-gfm` Source Alignment ကန့်သတ်ချက်:** `remark-gfm` ဖြင့် Markdown ကို ပြန်လည် Serialize/Format လုပ်သည့်အခါ Default အနေဖြင့် UTF-16 `.length` ကို သုံးသဖြင့် မြန်မာစာကဲ့သို့ Combining Character များ ပါဝင်သော စာသားများ၏ Raw Source ဇယားမျဉ်းများ မျက်စိအမြင်တွင် မညီမညာ ဖြစ်နေတတ်ပါသည်။ *(သို့သော် Browser Rendered Output တွင် မှန်ကန်စွာ ပြသပါသည်။)*
- **Mobile မျက်နှာပြင်:** ဇယားတစ်ခုတွင် ကော်လံ **3 ခုမှ 4 ခုထက် မပိုအောင်** ရေးသားပါ။ ကော်လံများလွန်းပါက ဖုန်းမျက်နှာပြင်တွင် ဘေးသို့ ဆွဲဖတ်ရခက်ခဲပါသည်။

---

## 14. GFM Autolinks (အလိုအလျောက် လင့်ခ်များ)

### CommonMark Angle-Bracket Autolinks (အလုံခြုံဆုံး ပုံစံ)

URL သို့မဟုတ် Email ကို `<...>` ဖြင့် ပတ်ရေးခြင်းသည် CommonMark အခြေခံဖြစ်ပြီး မည်သည့် Markdown Parser တွင်မဆို တသမတ်တည်း အလုပ်လုပ်ပါသည်။

**Markdown Source:**

```markdown
တရားဝင် စာမျက်နှာ: <https://spec.commonmark.org/current/>
ဆက်သွယ်ရန် Email: <qa@example.com>
```

### GFM Extended Autolink Literals

GFM တွင် `<...>` မပါဘဲ `https://`, `http://`, `www.` သို့မဟုတ် Email လိပ်စာများကို တိုက်ရိုက် ရေးလိုက်ရုံဖြင့် လင့်ခ်အဖြစ် အလိုအလျောက် ပြောင်းပေးပါသည်။

**Markdown Source:**

```markdown
https://github.github.com/gfm/ သို့ ဝင်ရောက်ကြည့်ရှုပါ။
www.example.com နှင့် qa@example.com ကိုလည်း မှတ်သားပါ။
```

> **မြန်မာ ပုဒ်မနှင့် တွဲရေးခြင်း သတိပြုရန်:** မြန်မာစာကြောင်းအဆုံး၌ bare URL နောက်တွင် `။` သို့မဟုတ် `၊` ကပ်ရေးမိပါက အချို့ Parser များတွင် ပုဒ်မပါ URL ထဲ ဆွဲယူသွားနိုင်ပါသည်။ ထို့ကြောင့် မြန်မာစာကြောင်းထဲတွင် bare URL နောက်၌ **Space ခြားခြင်း သို့မဟုတ် `<https://...>` ဖြင့် ပတ်ရေးခြင်း** က ပို၍ စိတ်ချရပါသည်။

---

## 15. GFM Footnotes (အောက်ခြေမှတ်စုများ)

Footnotes သည် စာသားအတွင်း အသေးစိတ် ရှင်းလင်းချက် သို့မဟုတ် အကိုးအကားကို စာရွက်စာတမ်း အောက်ခြေတွင် သီးခြား ဖော်ပြရန် အသုံးပြုသည့် Syntax ဖြစ်ပါသည်။

**Markdown Source:**

```markdown
QA Studio Preview တွင် `rehype-sanitize` ကို အသုံးပြုထားပါသည်။[^1]
ဤအင်္ဂါရပ်သည် တရားဝင် GFM Spec (`0.29-gfm`) ထဲတွင် မပါဝင်ပါ။[^footnote-note]

[^1]: မလုံခြုံသော HTML tag နှင့် attribute များကို ဖယ်ရှားပေးသည့် plugin ဖြစ်ပါသည်။

[^footnote-note]: Footnotes ကို GitHub.com (2021-09-30) နှင့် `remark-gfm` (`4.0.1`) တွင် ထောက်ပံ့ထားပါသည်။

    အောက်ခြေမှတ်စု တစ်ခုတွင် စာပိုဒ် နှစ်ခု ရေးလိုပါက ဒုတိယ စာပိုဒ်ကို Space 4 ခု ချန်ရေးပါ။
```

### Compatibility နှင့် Sanitization သတိပြုချက်များ

1. **Spec ကွာခြားချက်:** Footnotes သည် တရားဝင် **GFM Spec `0.29-gfm`** ထဲတွင် **မပါဝင်ပါ**။ GitHub.com နှင့် **`remark-gfm` (`4.0.1`)** တို့တွင်သာ ထောက်ပံ့ထားပါသည်။
2. **Footnote ခေါင်းစဉ် ဘာသာစကား:** `remark-gfm` သည် Markdown ကို AST (`mdast`) အဖြစ်သာ Parse လုပ်ပြီး HTML Footnotes ခေါင်းစဉ် (ပုံမှန် အင်္ဂလိပ် "Footnotes") ကို `remark-rehype` တွင်မှ သတ်မှတ်ပါသည်။
3. **`rehype-sanitize` Anchor ပြဿနာ:** `rehype-sanitize` သည် DOM clobbering ကာကွယ်ရန် `id` နှင့် `name` attribute များရှေ့တွင် `user-content-` ထည့်တတ်သဖြင့်၊ သီးသန့် Schema/Config မပြင်ထားပါက Footnote link အသွားအပြန် ခုန်ရာတွင် မကိုက်ညီမှု (`#fn-1` နှင့် `id="user-content-fn-1"`) ဖြစ်နိုင်ပါသည်။ QA Studio ၏ လက်ရှိ `rehype-sanitize` configuration အသေးစိတ်ကို တိုက်ရိုက် Source စစ်ဆေးရန် လိုအပ်ပါသေးသည်။

---

## 16. အဖြစ်များသော Markdown အမှားများ (Common Markdown Mistakes)

ဘာသာပြန်သူများနှင့် Markdown အစပြုသူများ အဖြစ်များသော အမှားများနှင့် ပြင်ဆင်နည်းများကို အောက်တွင် စုစည်းထားပါသည်။

### 16.1 `#` သို့မဟုတ် List Marker နောက်တွင် Space မထားမိခြင်း

**မှားယွင်းသော ပုံစံ:**

```markdown
#ခေါင်းစဉ်
-ပထမအချက်
```

**မှန်ကန်သော ပုံစံ:**

```markdown
# ခေါင်းစဉ်

- ပထမအချက်
```

### 16.2 Code Fence မပိတ်မိခြင်း သို့မဟုတ် သင်္ကေတ မတူညီခြင်း

**မှားယွင်းသော ပုံစံ:**

````markdown
```bash
pnpm dev
~~~
````

**မှန်ကန်သော ပုံစံ:**

````markdown
```bash
pnpm dev
```
````

### 16.3 `---` ရှေ့တွင် Blank Line မထားမိခြင်း (Setext `<h2>` ဖြစ်သွားခြင်း)

**မှားယွင်းသော ပုံစံ:**

```markdown
နိဂုံး စာပိုဒ်တစ်ခု
---
```

**မှန်ကန်သော ပုံစံ:**

```markdown
နိဂုံး စာပိုဒ်တစ်ခု

---
```

### 16.4 Syntax Token၊ Language ID သို့မဟုတ် URL ကို ဘာသာပြန်မိခြင်း

**မှားယွင်းသော ပုံစံ:**

````markdown
```စာသား
မင်္ဂလာပါ
```

[စာရွက်စာတမ်း](https://example.com/မြန်မာလမ်းညွှန်)
````

**မှန်ကန်သော ပုံစံ (မူရင်း Language ID နှင့် URL ကို ထိန်းသိမ်း):**

````markdown
```text
မင်္ဂလာပါ
```

[စာရွက်စာတမ်း](https://example.com/guide)
````

### 16.5 Table Delimiter Row မကိုက်ညီခြင်း သို့မဟုတ် `|` မဖုံးကွယ်မိခြင်း

**မှားယွင်းသော ပုံစံ:**

```markdown
| ကော်လံ 1 | ကော်လံ 2 |
| --- |
| A | B |
```

**မှန်ကန်သော ပုံစံ:**

```markdown
| ကော်လံ 1 | ကော်လံ 2 |
| --- | --- |
| A | B |
```

### 16.6 Ordered List အောက်တွင် Indent မလုံလောက်ခြင်း

**မှားယွင်းသော ပုံစံ (Space 2 ခုဖြင့် Nested မဖြစ်ပါ):**

```markdown
1. ပထမအဆင့်
  - အဆင့်ခွဲ
```

**မှန်ကန်သော ပုံစံ (Space 3 ခုဖြင့် Nested ဖြစ်ပါသည်):**

```markdown
1. ပထမအဆင့်
   - အဆင့်ခွဲ
```

### 16.7 သာမန် စာပိုဒ်ရှေ့တွင် Space 4 ခု မတော်တဆ ထည့်မိခြင်း

**မှားယွင်းသော ပုံစံ (Indented Code Block ဖြစ်သွားသည်):**

```markdown
စာပိုဒ်တစ်ခု။

    ဤစာကြောင်းသည် Code Block ဖြစ်သွားပါမည်။
```

**မှန်ကန်သော ပုံစံ:**

```markdown
စာပိုဒ်တစ်ခု။

ဤစာကြောင်းသည် ပုံမှန် စာပိုဒ် ဖြစ်ပါသည်။
```

### 16.8 Raw HTML အပေါ် မှီခိုရေးသားခြင်းနှင့် Sanitization

CommonMark တွင် `<div style="color:red">...</div>` သို့မဟုတ် `<script>...</script>` ကဲ့သို့ Raw HTML များသည် Syntax အရ မှန်ကန်သော်လည်း မလုံခြုံပါ။ QA Studio Preview သည် **`rehype-sanitize`** ကို သုံးထားသဖြင့် မခွင့်ပြုထားသော HTML tag များ၊ inline `style` များ၊ event handler များ (`onclick` စသည်) နှင့် အန္တရာယ်ရှိသော URL scheme များ (`javascript:`) ကို ဖယ်ရှားပစ်ပါမည်။ ထို့ကြောင့် Raw HTML အစား စံ Markdown ကိုသာ အသုံးပြုပါ။

### 16.9 မြန်မာစာ Bold/Italic ပုဒ်မ နှင့် Zawgyi အမှား

- **မှား:** ``**အရေးကြီး။**နောက်စာကြောင်း`` → **မှန်:** ``**အရေးကြီး**။ နောက်စာကြောင်း``
- **မှား:** ``ဤစာသားသည်__အရေးကြီး__ပါ`` → **မှန်:** ``ဤစာသားသည် **အရေးကြီး** ပါ``
- **မှား:** Zawgyi Encoding → **မှန်:** မြန်မာ Unicode Encoding အမြဲ သုံးပါ။

---

## 17. QA Studio နှင့် လိုက်ဖက်ညီမှု (QA Studio Compatibility)

> **Source စစ်ဆေးမှု အကန့်အသတ်:** `https://github.com/d9p9m9h/qa-studio` Repository ၏ အပေါ်ယံ ဖိုင်ဖွဲ့စည်းပုံ (`app/`, `lib/validate/`, `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json` — HEAD commit `2d02c5d00cf32961b7ade8d8d10b5b64aea448e9`) ကိုသာ တွေ့မြင်ခဲ့ရပြီး အတွင်းပိုင်း ဖိုင်များကို တိုက်ရိုက် ဖတ်ရှုနိုင်ခြင်း မရှိခဲ့ပါ။ အောက်ပါ ဇယားသည် **ပရောဂျက် Baseline သတ်မှတ်ချက်** အပေါ် အခြေခံထားပါသည်။

| အမျိုးအစား / စွမ်းရည် | QA Studio အခြေအနေ | ရှင်းလင်းချက် |
| --- | --- | --- |
| **CommonMark နှင့် GFM Parsing** | လက်ရှိ သတ်မှတ်ချက် (`Baseline`) | `unified().use(remarkParse).use(remarkGfm)` ဖြင့် Parse လုပ်ပါသည်။ |
| **Preview နှင့် HTML Sanitization** | လက်ရှိ သတ်မှတ်ချက် (`Baseline`) | `@uiw/react-md-editor` / `@uiw/react-markdown-preview` တွင် `rehype-sanitize` ဖြင့် ကာကွယ်ထားပါသည်။ *(`@uiw/react-md-editor` သည် Default အနေဖြင့် sanitize မလုပ်သဖြင့် plugin ထည့်ထားမှ လုံခြုံပါသည်။)* |
| **Structural Validation (စစ်ဆေးပြီးသား 6 ချက်)** | လက်ရှိ သတ်မှတ်ချက် (`Baseline`) | Heading အရေအတွက်/Level၊ Code Block အရေအတွက်၊ Language Identifier၊ Exact Code Content၊ Link/Image URL အရေအတွက်၊ URL တူညီမှုနှင့် အစီအစဉ်တို့ကို စစ်ဆေးပါသည်။ |
| **Markdown စာသား အပြည့်အစုံ စစ်ဆေးခြင်း** | **မစစ်ဆေးပါ** | ဘာသာပြန် အဓိပ္ပာယ် မှန်မမှန်၊ ဇယားအတွင်း စာသား တိကျမှုနှင့် Markdown syntax အားလုံးကို အပြည့်အစုံ မစစ်ဆေးပါ။ |
| **D2 နှင့် Mermaid Diagram Rendering** | **စီမံကိန်းအဆင့် (`Planned`)** | လက်ရှိတွင် Diagram ပုံဖော်ပြသခြင်း မရှိသေးပါ။ `diagram-syntax-guide.md` ကို ဖတ်ရှုပါ။ |
| **D2 / Mermaid Syntax အလိုအလျောက် စစ်ဆေးခြင်း** | **မထောက်ပံ့ပါ** | Diagram source code များ၏ syntax မှန်မမှန်ကို အက်ပ်က မစစ်ဆေးပါ။ |
| **Raw HTML / JSX / MDX / YAML Frontmatter** | **မပါဝင် / ရှောင်ရှားရန်** | စံ GFM သို့မဟုတ် `remark-gfm` အစိတ်အပိုင်း မဟုတ်ပါ။ |
| **GitHub Alerts / Math / `@mentions` / Emoji Shortcodes** | **မထောက်ပံ့ပါ** | `remark-gfm` ထဲတွင် မပါဝင်သော သီးခြား Extension များ ဖြစ်ပါသည်။ |
| **`@uiw/react-md-editor` Comment Directives** | **ရှောင်ရှားရန်** | `<!--rehype:style=...-->` ကဲ့သို့ directive များသည် CommonMark / GFM မဟုတ်ပါ။ |

### မရှင်းလင်းသေးသော နည်းပညာပိုင်းဆိုင်ရာ အချက်များ (Unverified)

Repository ဖိုင်များကို တိုက်ရိုက် မဖတ်ရှုရသေးသဖြင့် အောက်ပါ အချက်များကို **အတည်မပြုရသေး (Unverified)** ဟု သတ်မှတ်ထားပါသည်။

- `unified`, `remark-parse`, `remark-gfm`, `rehype-sanitize`, `@uiw/react-md-editor` တို့၏ အတိအကျ ထည့်သွင်းထားသော Package ဗားရှင်းများ။
- `remark-gfm` တွင် `singleTilde: false` သို့မဟုတ် အခြား option များ သတ်မှတ်ထားခြင်း ရှိမရှိ။
- `rehype-sanitize` တွင် `defaultSchema` အတိုင်း သုံးထားသလား သို့မဟုတ် စိတ်ကြိုက် Schema ပြင်ထားသလား (`user-content-` prefix နှင့် Footnotes/Heading anchor လုပ်ဆောင်ပုံ)။
- `@uiw/react-markdown-preview` တွင် `rehype-sanitize` မတိုင်မီ `rehype-raw` အသုံးပြုထားခြင်း ရှိမရှိနှင့် `remark-rehype` ၏ Footnotes ခေါင်းစဉ် ပြင်ဆင်ထားခြင်း ရှိမရှိ။

> **လုံခြုံရေး မှတ်ချက်:** `rehype-sanitize` သည် HTML Preview ကိုသာ ကာကွယ်ပေးပါသည်။ အနာဂတ်တွင် D2 သို့မဟုတ် Mermaid Diagram SVG Rendering ထည့်သွင်းပါက ယင်း SVG Output များသည် `rehype-sanitize` ၏ ကာကွယ်မှုကို **အလိုအလျောက် မရရှိပါ**။ (အသေးစိတ်ကို `diagram-syntax-guide.md` တွင် ဖော်ပြထားပါသည်။)

---

## 18. အမြန်ကြည့် ဇယား (Quick Reference)

### CommonMark အခြေခံ Syntax

| အရာ | Syntax |
| --- | --- |
| Heading | `# H1`, `## H2`, `### H3` |
| Bold / Italic | `**bold**`, `*italic*`, `***both***` |
| Hard Break | စာကြောင်းအဆုံး `\` သို့မဟုတ် Space 2 ခု |
| Unordered List | `- အချက် 1` |
| Ordered List | `1. အချက် 1` |
| Inline Code | `` `code` `` (သို့မဟုတ် ```` `` `code` `` ````) |
| Fenced Code Block | ```` ```lang ```` ... ```` ``` ```` |
| Link | `[စာသား](https://example.com)` |
| Image | `![Alt text](https://example.com/a.png)` |
| Blockquote | `> ကိုးကားစာသား` |
| Horizontal Rule | Blank Line + `---` |

### GFM Extension Syntax (`remark-gfm`)

| အရာ | Syntax | မှတ်ချက် |
| --- | --- | --- |
| Strikethrough | `~~စာသား~~` | Double tilde သုံးပါ |
| Task List | `- [ ] လုပ်ရန်` / `- [x] ပြီးပြီ` | Disabled checkbox |
| Table | `\| H1 \| H2 \|` + `\| :--- \| ---: \|` | Alignment ရသည် |
| Autolink | `https://example.com` | `<...>` က ပိုစိတ်ချရ |
| Footnote | `[^1]` + `[^1]: မှတ်စု` | `0.29-gfm` spec ပြင်ပ |

### Backslash Escape လုပ်နိုင်သည့် အဓိက သင်္ကေတများ

Markdown သင်္ကေတကို ရိုးရိုး စာသားအဖြစ် ပြလိုပါက ရှေ့တွင် `\` ထည့်ပါ။  
ဥပမာ: `\*`, `\_`, `` \` ``, `\#`, `\[`, `\]`, `\(`, `\)`, `\|`, `\\`, `\~`, `\>`။

### ဘာသာပြန် တင်သွင်းမီ QA စစ်ဆေးချက် (Checklist)

- [ ] Heading အရေအတွက်နှင့် `#` Level များ မူရင်းအတိုင်း တူညီသည်။
- [ ] Code Block အရေအတွက်၊ Language ID နှင့် အတွင်းစာသား အတိအကျ မူရင်းအတိုင်း ရှိသည်။
- [ ] Link နှင့် Image URL အရေအတွက်၊ တူညီမှုနှင့် အစီအစဉ် မပြောင်းလဲပါ။
- [ ] Link text နှင့် Image Alt text များကို သဘာဝကျကျ မြန်မာဘာသာ ပြန်ထားသည်။
- [ ] မြန်မာ Unicode အသုံးပြုထားပြီး Zawgyi လုံးဝ မပါဝင်ပါ။
- [ ] `*` / `**` အဖွင့်အပိတ်များ ပုဒ်မ (`။`) နှင့် Space မှန်ကန်စွာ ခြားထားသည်။
- [ ] `---` မတိုင်မီ စာကြောင်းလွတ် ရှိပြီး Table ကော်လံများ ညီညွတ်သည်။
- [ ] Raw HTML, JSX, YAML Frontmatter နှင့် မထောက်ပံ့သော Alerts များ မသုံးထားပါ။

---

## 19. ကိုးကားချက်များနှင့် စစ်ဆေးမှုမှတ်တမ်း (References & Validation Notes)

### တရားဝင် ကိုးကားချက်များ

- **CommonMark Spec (`0.31.2`):** <https://spec.commonmark.org/current/>
- **GitHub Flavored Markdown Spec (`0.29-gfm`):** <https://github.github.com/gfm/>
- **`remark-gfm` (Official Repository):** <https://github.com/remarkjs/remark-gfm>
- **`micromark-extension-gfm-footnote` (Footnotes vs. GFM Spec):** <https://github.com/micromark/micromark-extension-gfm-footnote>
- **`rehype-sanitize` (Official Repository):** <https://github.com/rehypejs/rehype-sanitize>
- **`@uiw/react-md-editor` (Official Repository):** <https://github.com/uiwjs/react-md-editor>
- **QA Studio Repository:** <https://github.com/d9p9m9h/qa-studio>
- **ဆက်စပ် လမ်းညွှန်:** `diagram-syntax-guide.md` (D2 နှင့် Mermaid Flowcharts အတွက် သီးသန့် လမ်းညွှန်)

### နမူနာ စစ်ဆေးမှု မှတ်တမ်း (Validation Traceability)

- **Code Execution ဖြင့် စစ်ဆေးပြီး:** ဤစာရွက်စာတမ်းရှိ CommonMark အခြေခံ နမူနာများ (ATX/Setext Headings, Hard/Soft Breaks, Bold/Italic မြန်မာစာ Space/Underscore/Punctuation အခြေအနေများ, Lists, Nested Lists, Reference Links, Images, Blockquotes, Horizontal Rules, Angle-bracket Autolinks, Backslash Escapes နှင့် Common Mistakes) နှင့် GFM Table / Strikethrough (`~~` vs `~`) နမူနာများကို `markdown-it-py` `4.0.0` (`commonmark` mode + `table`, `strikethrough` rules) ဖြင့် စစ်ဆေးအတည်ပြုထားပါသည်။ *(မှတ်ချက်: ဤ Sandbox တွင် `remark-parse` နှင့် `remark-gfm` မရှိသဖြင့် `unified()` parser အတိအကျဖြင့် မစမ်းသပ်ရသေးပါ။)*
- **တရားဝင် Documentation နှင့် ကိုယ်တိုင် စစ်ဆေးပြီး:** Task Lists, Extended Autolinks နှင့် Footnotes နမူနာများကို `0.29-gfm` Spec, `remark-gfm` နှင့် `rehype-sanitize` တရားဝင် မှတ်တမ်းများနှင့် တိုက်ဆိုင် စစ်ဆေးထားပါသည်။ (ယင်း 3 ခုကို `remark-gfm` runtime ဖြင့် မလည်ပတ်ရသေးပါ။)
- **စာရွက်စာတမ်း ဖွဲ့စည်းပုံ QA:** ဤဖိုင်၏ Code Fence အဖွင့်အပိတ် ညီညွတ်မှု၊ Heading အဆင့်အတန်း၊ Table ကော်လံ အရေအတွက်နှင့် Unicode စစ်ဆေးချက်များကို Python script ဖြင့် စစ်ဆေးထားပါသည်။

---

### Audit နှင့် ပေးပို့မှု အခြေအနေ (QA Summary)

| စစ်ဆေးမှု | ရလဒ် | အသေးစိတ် |
| --- | --- | --- |
| **Deliverable 1 (`markdown-syntax-guide.md`)** | **ပြီးစီး** | လိုအပ်သည့် အခန်း 18 ခန်းလုံး + References ပါဝင်ပြီး (19 ခန်း) |
| **Code Fences & Structure (Python)** | **အောင်မြင်** | Fence အတွဲ `36` ခု (error `0`)၊ Heading `66` ခု (skip/duplicate `0`)၊ Table `8` ခု (max 3 columns, error `0`)၊ Accidental indented code blocks `0` |
| **Parser Verification (`markdown-it-py` 4.0.0)** | **တစ်စိတ်တစ်ပိုင်း အောင်မြင်** | CommonMark အခြေခံ + Table + Strikethrough စစ်ဆေးပြီး။ (`unified`/`remark-gfm` runtime မရှိသဖြင့် Task Lists, Extended Autolinks, Footnotes ကို spec နှင့် manual စစ်ဆေးထားပါသည်) |
| **မြန်မာဘာသာနှင့် Unicode Audit** | **အောင်မြင်** | မြန်မာ Unicode စစ်စစ် (`U+0000` `0`, Zawgyi patterns `0`)၊ Technical syntax/identifier များကို မူရင်းအတိုင်း ထိန်းသိမ်းထား |
| **QA Studio Source Accuracy** | **အကန့်အသတ် ဖော်ပြပြီး** | Internal repo files မဖတ်ရှုနိုင်သဖြင့် Project Baseline နှင့် Unverified အချက်များကို တိကျစွာ ခွဲခြားထား () |
| **Deliverable 2 (`diagram-syntax-guide.md`)** | **မပေးပို့ရသေး (Pending)** | D2 (75–80%) + Mermaid Flowcharts (20–25%) အပြည့်အစုံ ရေးသားရန် အဆင်သင့် ရှိပါသည် |

`diagram-syntax-guide.md` ကို ဆက်လက် ပြုစု ပေးပို့စေလိုပါက **"ဆက်လုပ်ပါ"** သို့မဟုတ် **`diagram-syntax-guide.md` ရေးပါ** ဟု အကြောင်းကြားပေးပါ။ *(D2 syntax အတွက် `layout: sequence` နှင့် `shape: sql-table` ပုံစံသစ်ကို legacy မှတ်ချက်နှင့်အတူ သုံးရမည်လား သို့မဟုတ် `v0.10.0` Playground လိုက်ဖက်ညီမှု အတိုင်း သီးသန့် ထားမည်လား ဆုံးဖြတ်ထားပါကလည်း တစ်ပါတည်း ဖော်ပြပေးနိုင်ပါသည်။)*