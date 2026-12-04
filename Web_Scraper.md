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

ဟုတ်တယ်။ Code ကို ပြန်ပြင်ဖို့ လိုပါတယ်။

အရင်က ပေးခဲ့တဲ့ Code နှစ်ခုစလုံးက မင်းရဲ့ လိုအပ်ချက်နဲ့ မကိုက်သေးပါဘူး။

အခုလုပ်ရမယ့်အရာက -

* `scrape-course.mjs` ကို Single-Chapter Scraper အဖြစ် ပြောင်းမယ်။

* URL တစ်ခုထည့်ရင် အဲဒီ Page တစ်ခုတည်းကိုပဲ သိမ်းမယ်။

* Chapter navigation ကို လုံးဝ မလိုက်တော့ဘူး။

* Markdown, HTML, Screenshot နဲ့ Local Images တွေ သိမ်းမယ်။

အရင် Script ထဲက npm packages (`playwright`, `turndown`) တွေကို ပြန် install လုပ်စရာမလိုပါဘူး။

### အသုံးပြုမယ့် Code အသစ်

ဒီအောက်က Code နဲ့ `scrape-course.mjs` ကို အစားထိုးပါ။

`````javascript

import { chromium } from "playwright";
import TurndownService from "turndown";
import fs from "node:fs/promises";
import path from "node:path";

const TARGET_URL = process.argv[2];
const OUTPUT_ROOT = process.argv[3] ?? "archive";

if (!TARGET_URL) {
  throw new Error("Please provide a chapter URL.");
}

const td = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
});

// Preserve code blocks and language labels.
td.addRule("codeBlocks", {
  filter: (node) =>
    node.nodeName === "PRE" && node.querySelector("code"),
  replacement: (_content, node) => {
    const code = node.querySelector("code");
    const language = [...code.classList]
      .find((name) => name.startsWith("language-"))
      ?.replace("language-", "") ?? "";

    const value = code.textContent.replace(/\n$/, "");
    const fence = value.includes("```") ? "````" : "```";

    return `\n\n${fence}${language}\n${value}\n${fence}\n\n`;
  },
});

// Preserve solution sections.
td.addRule("details", {
  filter: "details",
  replacement: (_content, node) => {
    const summary =
      node.querySelector("summary")?.textContent.trim() ?? "";

    const clone = node.cloneNode(true);
    clone.querySelector("summary")?.remove();

    const body = td.turndown(clone.innerHTML).trim();

    if (/solution|answer/i.test(summary)) {
      return `\n\n**[SOLUTION-START]**\n\n${body}\n\n**[SOLUTION-END]**\n\n`;
    }

    return `\n\n**${summary}**\n\n${body}\n\n`;
  },
});

const browser = await chromium.launch();

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });

  const page = await context.newPage();

  // Open ONLY the supplied URL.
  await page.goto(TARGET_URL, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  await page.locator("h1").first().waitFor({
    state: "visible",
    timeout: 20000,
  });

  // Expand solutions and load lazy images.
  await page.evaluate(async () => {
    document.querySelectorAll("main details").forEach((d) => {
      d.open = true;
    });

    const main = document.querySelector("main") ?? document.body;

    const buttons = [...main.querySelectorAll("button, [role='button']")];

    buttons
      .filter((button) =>
        /^(show|view|reveal)\s+(solution|answer)/i.test(
          (button.innerText || button.getAttribute("aria-label") || "").trim()
        )
      )
      .forEach((button) => button.click());

    const height = document.documentElement.scrollHeight;

    for (let y = 0; y < height; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 150));
    }

    window.scrollTo(0, 0);

    await Promise.all(
      [...document.querySelectorAll("main img")].map((img) =>
        img.decode().catch(() => {})
      )
    );
  });

  await page.waitForTimeout(800);

  // Extract only the chapter's main content.
  const data = await page.evaluate(() => {
    const main = document.querySelector("main") ?? document.body;
    const clone = main.cloneNode(true);

    const originalImages = [...main.querySelectorAll("img")];
    const clonedImages = [...clone.querySelectorAll("img")];

    const imageUrls = [];

    clonedImages.forEach((img, index) => {
      const original = originalImages[index];
      const src = original.currentSrc || original.src;

      if (src && src.startsWith("http")) {
        img.setAttribute("src", src);
        img.removeAttribute("srcset");
        img.removeAttribute("sizes");
        imageUrls.push(src);
      }
    });

    clone.querySelectorAll("picture source").forEach((source) => {
      source.remove();
    });

    return {
      title:
        main.querySelector("h1")?.textContent.trim() ??
        document.title,
      html: clone.outerHTML,
      imageUrls: [...new Set(imageUrls)],
      stylesheets: [
        ...document.querySelectorAll('link[rel="stylesheet"]'),
      ].map((link) => link.href),
    };
  });

  const safeTitle = data.title
    .replace(/[\\/:*?"<>|]/g, "")
    .trim() || "Chapter";

  const chapterDir = path.resolve(OUTPUT_ROOT, safeTitle);
  const assetsDir = path.join(chapterDir, "assets");

  await fs.mkdir(assetsDir, { recursive: true });

  let html = data.html;

  // Download images and replace their URLs with local paths.
  for (let i = 0; i < data.imageUrls.length; i++) {
    const imageUrl = data.imageUrls[i];

    try {
      const response = await context.request.get(imageUrl, {
        timeout: 30000,
      });

      if (!response.ok()) {
        throw new Error(`HTTP ${response.status()}`);
      }

      const contentType =
        response.headers()["content-type"]?.split(";")[0] ?? "";

      const typeExtensions = {
        "image/jpeg": ".jpg",
        "image/png": ".png",
        "image/webp": ".webp",
        "image/svg+xml": ".svg",
        "image/gif": ".gif",
        "image/avif": ".avif",
      };

      const urlExtension = path.extname(
        new URL(imageUrl).pathname
      );

      const extension =
        typeExtensions[contentType] || urlExtension || ".img";

      const filename =
        `image-${String(i + 1).padStart(2, "0")}${extension}`;

      await fs.writeFile(
        path.join(assetsDir, filename),
        await response.body()
      );

      const localPath = `assets/${filename}`;
      html = html.replaceAll(imageUrl, localPath);

      console.log(`✔ Image saved: ${filename}`);
    } catch (error) {
      console.warn(`⚠ Image download failed: ${imageUrl}`);
      console.warn(error.message);
    }
  }

  // Convert chapter HTML to Markdown.
  const markdown = td
    .turndown(html)
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const markdownContent = [
    `Source: ${TARGET_URL}`,
    "",
    `# ${data.title}`,
    "",
    markdown,
    "",
  ].join("\n");

  await fs.writeFile(
    path.join(chapterDir, `${safeTitle}.md`),
    markdownContent,
    "utf8"
  );

  // Save extracted HTML and original stylesheet references.
  const escapeAttribute = (value) =>
    value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

  const styleLinks = data.stylesheets
    .map((url) =>
      `<link rel="stylesheet" href="${escapeAttribute(url)}">`
    )
    .join("\n");

  const htmlDocument = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${data.title}</title>
${styleLinks}
</head>
<body>
${html}
</body>
</html>`;

  await fs.writeFile(
    path.join(chapterDir, `${safeTitle}.html`),
    htmlDocument,
    "utf8"
  );

  // Save a visual reference of the rendered chapter.
  await page.screenshot({
    path: path.join(chapterDir, `${safeTitle}.png`),
    fullPage: true,
  });

  console.log("\n----------------------------");
  console.log("Chapter archived successfully!");
  console.log(`Title: ${data.title}`);
  console.log(`Output: ${chapterDir}`);
  console.log("----------------------------");

} finally {
  await browser.close();
}
`````

မှတ်ချက်: `.png` က မူရင်းမြင်ကွင်းကို ထိန်းသိမ်းပေးပြီး `.html` က DOM structure ကို သိမ်းပေးတာပါ။ CSS references တွေက မူရင်း website ကို ပြန်ချိတ်ထားတာဖြစ်လို့ HTML ကို offline မှာ pixel-perfect ပြန်ဖွင့်နိုင်မယ်လို့တော့ အာမမခံနိုင်ပါဘူး။ Markdown ထဲက code နဲ့ ပုံတွေကိုလည်း စမ်းသပ်ပြီး တိုက်စစ်ဖို့ လိုပါတယ်။

### အခု စမ်းသပ်ရန်

Code အစားထိုးပြီးရင် ဒီလို Run ပါ။

```powershell
node scrape-course.mjs "https://nextjs.org/learn/seo/introduction-to-seo" "../Course/chapters"
```

ဒီတစ်ခါ Chapter တစ်ခုတည်းပဲ သိမ်းမှာပါ။

အခု မင်းရဲ့ ပထမဆုံးလုပ်ရမယ့်အလုပ်က `scrape-course.mjs` ကို အပေါ်က Code နဲ့ အစားထိုးပြီး Save လုပ်တာပါ။ ပြီးရင် Run လုပ်ပြီး Output ကို အတူစစ်ကြမယ်။

