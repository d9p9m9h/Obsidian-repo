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