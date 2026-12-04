အတိုချုပ်ပြောရရင် **ဟုတ်ကဲ့၊ copy-paste မလုပ်ဘဲ automate လုပ်လို့ရပါတယ်။** သို့သော် အရင်သိထားရမယ့် အချက်တစ်ခုရှိပါတယ်။

ရှာကြည့်တော့ Next.js Learn ရဲ့ course curriculum ကို open source မလုပ်ထားပါဘူး (GHOCP/next-learn repo က "course curriculum is currently not open sourced" လို့ ရေးထားပါတယ်)။ ဒါကြောင့် GitHub ကနေ markdown ကို clone လုပ်ပြီး ယူလို့ မရပါဘူး။ Site ကနေ တိုက်ရိုက် ဆွဲယူရပါမယ်။

## နည်းလမ်း ၃ ခု

### ၁။ Playwright scraper (အကြံပြု)

Browser ကို အမှန်တကယ် ဖွင့်ပြီး page ကို render လုပ်တာမို့ **fold/toggle ထားတဲ့ solution တွေကိုပါ ဖမ်းလို့ရပါတယ်**။ ရလဒ်ကို ကျွန်ုပ်တို့ pipeline က လိုအပ်တဲ့ `chapters/NN Title.md` ပုံစံအတိုင်း ထွက်ပါတယ်။

```bash
mkdir scraper && cd scraper && npm init -y && npm i playwright turndown && npx playwright install chromium
```

`scrape-course.mjs`:

```js
import { chromium } from "playwright";
import TurndownService from "turndown";
import fs from "node:fs";
import path from "node:path";

const COURSE_INDEX = process.argv[2];                 // e.g. https://nextjs.org/learn/seo
const OUT = process.argv[3] ?? "chapters";
const PREFIX = COURSE_INDEX.replace(/\/$/, "") + "/";
fs.mkdirSync(OUT, { recursive: true });

const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });

// ဗလာ anchor link (heading ဘေးက #) ကို ဖယ်
td.addRule("emptyAnchor", {
  filter: (n) => n.nodeName === "A" && !n.textContent.trim(),
  replacement: () => "",
});

// <details> → pipeline နဲ့ ကိုက်တဲ့ solution marker
td.addRule("details", {
  filter: "details",
  replacement: (_c, node) => {
    const summary = node.querySelector("summary")?.textContent.trim() ?? "";
    const clone = node.cloneNode(true);
    clone.querySelector("summary")?.remove();
    const body = td.turndown(clone.innerHTML).trim();
    if (/solution|answer/i.test(summary)) {
      return `\n\n**\`[SOLUTION-START]\`**\n\n${body}\n\n**\`[SOLUTION-END]\`**\n\n`;
    }
    return `\n\n**${summary}**\n\n${body}\n\n`;
  },
});

const browser = await chromium.launch();
const page = await browser.newPage();

await page.goto(COURSE_INDEX, { waitUntil: "networkidle" });
const urls = await page.$$eval(
  "a[href]",
  (as, prefix) => [...new Set(as.map((a) => a.href.split("#")[0]))]
    .filter((h) => h.startsWith(prefix) && h !== prefix.slice(0, -1) && h !== prefix),
  PREFIX
);
console.log(`Found ${urls.length} chapter links`);

for (let i = 0; i < urls.length; i++) {
  const url = urls[i];
  const nn = String(i).padStart(2, "0");
  await page.goto(url, { waitUntil: "networkidle" });

  const { title, html } = await page.evaluate(() => {
    document.querySelectorAll("details").forEach((d) => (d.open = true));
    const main = document.querySelector("main") ?? document.body;
    main.querySelectorAll("img").forEach((img) => img.setAttribute("src", img.src)); // absolute URL
    return { title: document.querySelector("h1")?.textContent.trim() ?? `Chapter ${i}`, html: main.innerHTML };
  });

  const md = td.turndown(html).replace(/\n{3,}/g, "\n\n").trim();
  const safeTitle = title.replace(/[\\/:*?"<>|]/g, "").trim();
  const file = path.join(OUT, `${nn} ${safeTitle}.md`);
  fs.writeFileSync(file, `[Chapter ${i}](${url})\n\n# ${title}\n\n${md}\n`, "utf8");
  console.log(`✔ ${file}`);
  await new Promise((r) => setTimeout(r, 1500)); // server ကို ဖိစီးမှု မဖြစ်အောင်
}
await browser.close();
```

သုံးပုံ:

```bash
node scrape-course.mjs https://nextjs.org/learn/seo ../Course/chapters
```

### ၂။ Obsidian Web Clipper (no-code)

Browser extension ဖြစ်ပြီး page တစ်ခုချင်းကို markdown အဖြစ် vault ထဲ တိုက်ရိုက် သိမ်းပေးပါတယ်။ Copy-paste လို format ပျက်တာ သက်သာပါတယ်။ ဒါပေမဲ့ page တစ်ခုချင်း လုပ်ရတာမို့ chapter အရေအတွက်များရင် နှေးပါတယ်။ Fold ထားတဲ့ solution ကို အရင် ဖွင့်ထားပြီးမှ clip လုပ်ပါ။

### ၃။ Jina Reader (အမြန်စမ်းကြည့်ရန်)

```bash
curl https://r.jina.ai/https://nextjs.org/learn/seo/introduction-to-seo > "00 Introduction.md"
```

URL ကို third-party service တစ်ခုကို ပို့ရတာမို့ privacy ထည့်စဉ်းစားပါ။ Fold solution တွေ ပါမပါ ဆိုတာကိုလည်း မသေချာပါဘူး။ Quick test အတွက်ပဲ သုံးပါ။

## မစခင် သတိထားရမယ့်အချက်များ

- **ပထမဆုံး ၂-၃ chapter ပဲ run ပြီး ရလဒ်ကို ကြည့်ပါ။** Next.js Learn ရဲ့ HTML structure ကို ကျွန်ုပ် တိုက်ရိုက် မစမ်းနိုင်သေးပါဘူး (sandbox က nextjs.org ကို ခွင့်မပြုပါ)။ `main` selector၊ solution toggle ပုံစံ၊ chapter link စီးရီးတို့ မကိုက်ရင် script ထဲ selector ကို ပြင်ရပါမယ်။ Browser DevTools နဲ့ ကြည့်ပြီး ပြင်ပါ။
- **Robots နဲ့ terms ကို အရင်စစ်ပါ။** `nextjs.org/robots.txt` နဲ့ သက်ဆိုင်ရာ license/terms ကို ဖတ်ပါ။ ဒီ scraper က personal study အတွက်ပဲ ဖြစ်ပြီး ဖြန့်ဝေဖို့ မဟုတ်ပါ။ ကျွန်ုပ်က အရင်က GitHub tree ကို robots ကြောင့် ဖတ်ခွင့်မရခဲ့တာ ဖြစ်ပါတယ်။ ဒီလို ပိတ်ထားတာကိုလည်း လေးစားရပါမယ်။
- **ရလဒ်ထဲက UI စာသား ပါလာနိုင်ပါတယ်** ("Was this helpful?", "Next Up" စတာ)။ ထွက်လာတဲ့ file ကို ကိုယ်တိုင် ဖြတ်ရပါမယ်။
- Scraper က `chapters/` ထဲ ဖိုင်ထုတ်ပြီးတာနဲ့ blueprint အတိုင်း `preprocess` → translate → restore စဉ်ကို ဆက်လုပ်လို့ရပါတယ်။

ဒါ့အပြင် ပြီးခဲ့တဲ့ Ch02 မှာ `inject-teach` က **Myanmar digits (၀-၉) ကို error** ပြတာ၊ Mermaid label quote မပါတာ ကျန်နေပါသေးတယ်။ Pipeline ပြင်ပြီးမှ ဒါကို ဖြေရှင်းပေးပါမယ်။

SEO course စတင်တဲ့အခါ scraper ရလဒ်ရဲ့ ပထမ chapter နှစ်ခုကို ပို့ပေးပါ၊ selector နဲ့ format ကို အတူ စစ်ပေးပါမယ်။

---
# FIXED & UPDATE (CHATGPT)

အခု Next.js ရဲ့ လက်ရှိ SEO Course ကို စစ်ကြည့်ပြီးပြီ။ ပြဿနာက Script ရဲ့ Chapter link ရှာဖွေတဲ့ logic နဲ့ Next.js Learn ရဲ့ navigation ပုံစံ မကိုက်တာ ဖြစ်နိုင်ခြေများပါတယ်။

အဓိကတွေ့ရှိချက်က Next.js SEO Course မှာ Chapter အားလုံးရဲ့ URL တွေကို Course Overview တစ်ခုတည်းမှာ စုမထားပါဘူး။

ဥပမာ -

* Course Overview → `Start Chapter 1`

* Chapter 1 → `Start Chapter 2`

* Chapter 2 → `Start Chapter 3`

ဒီပုံစံနဲ့ နောက် Chapter ကို တစ်ဆင့်ချင်း သွားရတာပါ။ Next.js +2

ဒါကြောင့် မူလ Script ရဲ့ ဒီအပိုင်းက အဓိကပြဿနာပါ။

```js
const PREFIX = COURSE_INDEX.replace(/\/$/, "") + "/";
```

ပြီးတော့...

```js
.filter((h) => h.startsWith(prefix))
```

Chapter 2 URL ကို `COURSE_INDEX` အဖြစ် ပေးလိုက်ရင် `PREFIX` က Chapter 2 ရဲ့ URL ကိုပဲ အခြေခံသွားပါတယ်။ ဒါပေမဲ့ Chapter 3 က Chapter 2 ရဲ့ URL အောက်မှာ မရှိဘဲ တူညီတဲ့ `/learn/seo/` အောက်က sibling URL ဖြစ်နေပါတယ်။

ဒါ့အပြင် Course Overview ကိုပဲ စစ်ရင်လည်း Chapter 1 link တစ်ခုသာ ရှာတွေ့နိုင်ပါတယ်။ အဲဒီအတွက် URL တွေကို တစ်ခါတည်းစုတဲ့နည်းအစား Chapter တစ်ခုပြီးတိုင်း `Start Chapter N` link ကို လိုက်သွားတဲ့နည်း ပြောင်းသင့်ပါတယ်။

### ပြင်ဆင်ထားတဲ့ Script

မူလ `scrape-course.mjs` ကို အောက်က Version နဲ့ အစားထိုးဖို့ အကြံပြုပါတယ်။ ဒီ Version က Chapter 1 ကနေစပြီး နောက် Chapter link ကို တစ်ခုချင်း လိုက်ရှာသွားပါလိမ့်မယ်။

```javascript

import { chromium } from "playwright";
import TurndownService from "turndown";
import fs from "node:fs";
import path from "node:path";

const COURSE_INDEX = process.argv[2];
const OUT = process.argv[3] ?? "chapters";

// ပထမဆုံး 3 Chapters ကိုပဲ စမ်းသပ်မယ်။
const MAX_CHAPTERS = 3;

if (!COURSE_INDEX) {
  throw new Error(
    "Please provide the course overview URL."
  );
}

const indexUrl = new URL(COURSE_INDEX);

// Course overview ရဲ့ URL prefix
const COURSE_PREFIX =
  `${indexUrl.origin}${indexUrl.pathname.replace(/\/+$/, "")}/`;

fs.mkdirSync(OUT, { recursive: true });

const td = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
});

td.addRule("emptyAnchor", {
  filter: (node) =>
    node.nodeName === "A" && !node.textContent.trim(),
  replacement: () => "",
});

td.addRule("details", {
  filter: "details",
  replacement: (_content, node) => {
    const summary =
      node.querySelector("summary")?.textContent.trim() ?? "";

    const clone = node.cloneNode(true);
    clone.querySelector("summary")?.remove();

    const body = td.turndown(clone.innerHTML).trim();

    if (/solution|answer/i.test(summary)) {
      return `

**\`[SOLUTION-START]\`**

${body}

**\`[SOLUTION-END]\`**

`;
    }

    return `

**${summary}**

${body}

`;
  },
});

const browser = await chromium.launch();

try {
  const page = await browser.newPage();

  // Course overview ကိုဖွင့်မယ်။
  await page.goto(COURSE_INDEX, {
    waitUntil: "domcontentloaded",
  });

  // Start Chapter 1 ကို ရှာမယ်။
  let currentUrl = await page.evaluate(() => {
    const links = [...document.querySelectorAll("a[href]")];

    const firstChapter = links.find((a) =>
      /^Start Chapter 1$/i.test(
        a.textContent.replace(/\s+/g, " ").trim()
      )
    );

    return firstChapter?.href ?? null;
  });

  if (!currentUrl || !currentUrl.startsWith(COURSE_PREFIX)) {
    throw new Error(
      "Start Chapter 1 link not found. Check the course overview URL."
    );
  }

  const visited = new Set();
  let count = 0;

  while (currentUrl && count < MAX_CHAPTERS) {
    if (visited.has(currentUrl)) {
      throw new Error("Duplicate chapter URL detected.");
    }

    visited.add(currentUrl);

    await page.goto(currentUrl, {
      waitUntil: "domcontentloaded",
    });

    await page.locator("main h1").waitFor({
      state: "visible",
      timeout: 15000,
    });

    const data = await page.evaluate(() => {
      const main = document.querySelector("main") ?? document.body;

      const title =
        main.querySelector("h1")?.textContent.trim() ??
        document.title;

      // Expand HTML details elements.
      main.querySelectorAll("details").forEach((d) => {
        d.open = true;
      });

      // Convert image paths to absolute URLs.
      main.querySelectorAll("img").forEach((img) => {
        img.setAttribute("src", img.src);
      });

      const text = main.innerText || main.textContent || "";

      const chapterMatch = text.match(
        /You've Completed Chapter\s+(\d+)/i
      );

      const nextLink = [...main.querySelectorAll("a[href]")]
        .find((a) =>
          /^Start Chapter\s+\d+$/i.test(
            a.textContent.replace(/\s+/g, " ").trim()
          )
        );

      return {
        title,
        html: main.innerHTML,
        chapterNumber: Number(chapterMatch?.[1] ?? 0),
        nextUrl: nextLink?.href ?? null,
      };
    });

    count++;

    const chapterNumber = data.chapterNumber || count;
    const nn = String(chapterNumber).padStart(2, "0");

    const safeTitle = data.title
      .replace(/[\\/:*?"<>|]/g, "")
      .trim();

    const md = td
      .turndown(data.html)
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    const file = path.join(
      OUT,
      `${nn} ${safeTitle}.md`
    );

    fs.writeFileSync(
      file,
      `[Chapter ${chapterNumber}](${currentUrl})\n\n# ${data.title}\n\n${md}\n`,
      "utf8"
    );

    console.log(`✔ Chapter ${chapterNumber}: ${data.title}`);
    console.log(`  Saved: ${file}`);

    // နောက် Chapter ကို ဆက်သွားမယ်။
    currentUrl =
      data.nextUrl && data.nextUrl.startsWith(COURSE_PREFIX)
        ? data.nextUrl
        : null;

    if (currentUrl && count < MAX_CHAPTERS) {
      await page.waitForTimeout(1500);
    }
  }

  console.log(`\nDone! Scraped ${count} chapters.`);
} finally {
  await browser.close();
}
```

### အခု လုပ်ရမယ့်အဆင့်

အဆင့် ၁ — Script ကို အစားထိုးပါ။

`MAX_CHAPTERS = 3` ကို အခုအချိန်မှာ မပြောင်းပါနဲ့။ ပထမဆုံး Chapter 3 ခုကိုပဲ စမ်းသပ်ကြည့်မယ်။

အဆင့် ၂ — Run ပါ။

PowerShell သို့မဟုတ် Terminal မှာ Course Overview URL ကိုပဲ ထည့်ပါ။

```bash
node scrape-course.mjs https://nextjs.org/learn/seo ../Course/chapters
```

<badge color="success">မျှော်မှန်းထားတဲ့ Output</badge>

```text
✔ Chapter 1: Why is SEO so important?
✔ Chapter 2: Search Systems
✔ Chapter 3: What are Web Crawlers?

Done! Scraped 3 chapters.
```

အဆင့် ၃ — ရလဒ်စစ်ပါ။

`chapters/` ထဲမှာ Markdown file ၃ ခု ထွက်လာသင့်ပါတယ်။ Chapter တစ်ခုချင်းစီမှာ Content အပြည့်အစုံပါမပါ၊ အထူးသဖြင့် Solution တွေ ပါမပါ စစ်ရပါမယ်။

> နောက်ထပ် သတိထားရမှာက `details` HTML element တွေကိုသာ ဒီ Script က အလိုအလျောက် expand လုပ်ထားတာပါ။ Next.js က Solution တွေကို အခြား React component နဲ့ render လုပ်ထားရင် သီးခြားစစ်ဆေးဖို့ လိုပါသေးတယ်။

အရင်ဆုံး ဒီ Version ကို Run ကြည့်ပါ။ Error ထပ်တက်ရင် Terminal မှာ ရလာတဲ့ Output အပြည့်အစုံနဲ့ သင်အသုံးပြုခဲ့တဲ့ command ကို ပို့ပေးပါ။ အဲဒီအပေါ်မူတည်ပြီး နောက်အဆင့်ကို ဆက်ပြင်ကြမယ်။
