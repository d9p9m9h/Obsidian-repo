# Workflow 

**Step 1: Preprocess**
```powershell
node pipeline.mjs preprocess "chapters/15 Adding Metadata.md" --out ./work/ch
```

**Step 2: AI Studio မှာ ဘာသာပြန် (`MODE: TRANSLATE`)**
- Chapter ၁ ခု = **Chat အသစ် ၁ ခု** (Tools အကုန်ပိတ်)၊ `_glossary.md` ကို Attach တင်ပါ။
- `prompt-part-1.txt` (Part 2, 3 ရှိရင် ဆက်တိုက်) Paste လုပ်ပြီး `out-part-1.md`, `out-part-2.md`, ... အဖြစ် သိမ်းပါ။

**Step 3: ဘာသာပြန် စစ်ဆေးခြင်း (`validate-translate`)**
```powershell
node pipeline.mjs validate-translate ./work/ch/out-part-1.md --meta ./work/ch/meta.json --glossary _glossary.md
```
*(Part ၁ ခုတည်းရှိတဲ့ Chapter ဆိုရင် `out-part-1.md` တစ်ဖိုင်တည်း ပေးပါ။)*

**Step 4: Code/Image ပြန်ထည့် + Frontmatter Stamp (`restore`)**
```powershell
node pipeline.mjs restore ./work/ch/out-part-1.md --meta ./work/ch/meta.json --out ./translated/15-Adding-Metadata.md --glossary _glossary.md --fold-solutions
```
- `--glossary _glossary.md`: Frontmatter ထဲမှာ `glossary: "_glossary@0.1"` လို့ Version မှတ်တမ်း ထည့်ပေးပါမယ်။
- `--fold-solutions`: Chapter ထဲမှာ Solution toggle (`[SOLUTION-START]`) ပါရင် Obsidian foldable callout (`> [!tip]-`) အဖြစ် တစ်ခါတည်း ခေါက်ပေးပါမယ် (မပါတဲ့ Chapter ဆိုရင်လည်း ဘာမှ မထိခိုက်ပါ)။
- **Glossary Update (အသစ်တိုးချင်ရင်)**: ထွက်လာတဲ့ `11-mutating-data.md.new-terms.md` ထဲက ကြိုက်တဲ့ bullet တွေကို `_glossary.md` အောက်ဆုံးမှာ ကူးထည့်ပြီး Run လိုက်ပါ:
  ```powershell
  node pipeline.mjs glossary-fix _glossary.md --write
  ```

**Step 5: AI Studio မှာ ရှင်းလင်းချက် Callout ထုတ် (`MODE: TEACH`)**
- ခုနက Chapter ဘာသာပြန်ခဲ့တဲ့ Chat အတူတူထဲမှာပဲ `MODE: TEACH` prompt ပို့ပြီး `./work/ch11/teach.md` အဖြစ် သိမ်းပါ။

```text
MODE: TEACH
CHAPTER: 14
SOURCE: https://nextjs.org/learn/dashboard-app/adding-authentication
ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။
```

**Step 6: Callout စစ်ပြီး Obsidian ဖိုင်ထုတ် (`validate-teach` + `inject-teach`)**
```powershell
node pipeline.mjs validate-teach ./work/ch/teach.md --translated ./translated/.md
```

```powershell
node pipeline.mjs inject-teach ./translated/.md --teach ./work/ch/teach.md --out ./obsidian/.md
```

**Step 7: နောက်ဆုံး Code Parity စစ်ဆေးခြင်း (`check-code`)**
```powershell
node pipeline.mjs check-code "chapters/.md" ./obsidian/.md --ignore-mermaid
```
- `PASS` ပြပြီဆိုရင် `./obsidian/11-mutating-data.md` ကို Obsidian Vault ထဲ ထည့်သုံးလို့ ရပါပြီ!
---
# Prompt 1

```text
MODE: TRANSLATE
CHAPTER: 15
TITLE: Adding Metadata
SOURCE: https://nextjs.org/learn/dashboard-app/adding-metadata
PART: 1/1
GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။

System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။
Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။

=== CONTENT START ===
# Adding Metadata

Metadata is crucial for SEO and shareability. In this chapter, we'll discuss how you can add metadata to your Next.js application.

In this chapter...

Here are the topics we'll cover

What metadata is.

Types of metadata.

How to add an Open Graph image using metadata.

@@IMG_1|alt=@@

How to add a favicon using metadata.

## What is metadata?

In web development, metadata provides additional details about a webpage. Metadata is not visible to the users visiting the page. Instead, it works behind the scenes, embedded within the page's HTML, usually within the `<head>` element. This hidden information is crucial for search engines and other systems that need to understand your webpage's content better.

## Why is metadata important?

Metadata plays a significant role in enhancing a webpage's SEO, making it more accessible and understandable for search engines and social media platforms. Proper metadata helps search engines effectively index webpages, improving their ranking in search results. Additionally, metadata like Open Graph improves the appearance of shared links on social media, making the content more appealing and informative for users.

## Types of metadata

There are various types of metadata, each serving a unique purpose. Some common types include:

**Title Metadata**: Responsible for the title of a webpage that is displayed on the browser tab. It's crucial for SEO as it helps search engines understand what the webpage is about.

@@CODE_1@@

**Description Metadata**: This metadata provides a brief overview of the webpage content and is often displayed in search engine results.

@@CODE_2@@

**Keyword Metadata**: This metadata includes the keywords related to the webpage content, helping search engines index the page.

@@CODE_3@@

**Open Graph Metadata**: This metadata enhances the way a webpage is represented when shared on social media platforms, providing information such as the title, description, and preview image.

@@CODE_4@@

**Favicon Metadata**: This metadata links the favicon (a small icon) to the webpage, displayed in the browser's address bar or tab.

@@CODE_5@@

## Adding metadata

Next.js has a Metadata API that can be used to define your application metadata. There are two ways you can add metadata to your application:

- **Config-based**: Export a [static `metadata` object](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadata-object) or a dynamic [`generateMetadata` function](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function) in a `layout.js` or `page.js` file.
- **File-based**: Next.js has a range of special files that are specifically used for metadata purposes:
    - `favicon.ico`, `apple-icon.jpg`, and `icon.jpg`: Utilized for favicons and icons
    - `opengraph-image.jpg` and `twitter-image.jpg`: Employed for social media images
    - `robots.txt`: Provides instructions for search engine crawling
    - `sitemap.xml`: Offers information about the website's structure

You have the flexibility to use these files for static metadata, or you can generate them programmatically within your project.

With both these options, Next.js will automatically generate the relevant `<head>` elements for your pages.

### Favicon and Open Graph image

In your `/public` folder, you'll notice you have two images: `favicon.ico` and `opengraph-image.jpg`.

Move these images to the root of your `/app` folder.

After doing this, Next.js will automatically identify and use these files as your favicon and OG image. You can verify this by checking the `<head>` element of your application in dev tools.

> **Good to know:** You can also create dynamic OG images using the [`ImageResponse`](https://nextjs.org/docs/app/api-reference/functions/image-response) constructor.

### Page title and descriptions

You can also include a [`metadata` object](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadata-fields) from any `layout.js` or `page.js` file to add additional page information like title and description. Any metadata in `layout.js` will be inherited by all pages that use it.

In your root layout, create a new `metadata` object with the following fields:

/app/layout.tsx

@@CODE_6@@

Next.js will automatically add the title and metadata to your application.

But what if you want to add a custom title for a specific page? You can do this by adding a `metadata` object to the page itself. Metadata in nested pages will override the metadata in the parent.

For example, in the `/dashboard/invoices` page, you can update the page title:

/app/dashboard/invoices/page.tsx

@@CODE_7@@

This works, but we are repeating the title of the application in every page. If something changes, like the company name, you'd have to update it on every page.

Instead, you can use the `title.template` field in the `metadata` object to define a template for your page titles. This template can include the page title, and any other information you want to include.

In your root layout, update the `metadata` object to include a template:

/app/layout.tsx

@@CODE_8@@

The `%s` in the template will be replaced with the specific page title.

Now, in your `/dashboard/invoices` page, you can add the page title:

/app/dashboard/invoices/page.tsx

@@CODE_9@@

Navigate to the `/dashboard/invoices` page and check the `<head>` element. You should see the page title is now `Invoices | Acme Dashboard`.

## Practice: Adding metadata

Now that you've learned about metadata, practice by adding titles to your other pages:

1. `/login` page.
2. `/dashboard/` page.
3. `/dashboard/customers` page.
4. `/dashboard/invoices/create` page.
5. `/dashboard/invoices/[id]/edit` page.

The Next.js Metadata API is powerful and flexible, giving you full control over your application's metadata. Here, we've shown you how to add some basic metadata, but you can add multiple fields, including `keywords`, `robots`, `canonical`, and more. Feel free to explore the [documentation](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), and add any additional metadata you want to your application.
=== CONTENT END ===
```
---
# Prompt 2

```text

```