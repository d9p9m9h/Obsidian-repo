# 01 Next.js Course Translation and Learning Workspace

---

## You

[Attachment: _glossary.md]

MODE: TRANSLATE
CHAPTER: 01
TITLE: Getting Started
SOURCE: https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project
PART: 1/1
GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။

System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။
Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။

=== CONTENT START ===
# Getting Started

## Creating a new project

We recommend using [`pnpm`](https://pnpm.io/) as your package manager, as it's faster and more efficient than `npm` or `yarn`. If you don't have `pnpm` installed, you can install it globally by running:

Terminal

@@CODE_1@@

To create a Next.js app, open your terminal, [`cd`](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line#basic_built-in_terminal_commands) into the folder you'd like to keep your project, and run the following command:

Terminal

@@CODE_2@@

This command uses [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app), a Command Line Interface (CLI) tool that sets up a Next.js application for you. In the command above, you're also using the `--example` flag with the [starter example](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) for this course.

## Exploring the project

Unlike tutorials that have you write code from scratch, much of the code for this course is already written for you. This better reflects real-world development, where you'll likely be working with existing codebases.

Our goal is to help you focus on learning the main features of Next.js, without having to write _all_ the application code.

After installation, open the project in your code editor and navigate to `nextjs-dashboard`.

Terminal

@@CODE_3@@

Let's spend some time exploring the project.

### Folder structure

You'll notice that the project has the following folder structure:

@@IMG_1|alt=Folder structure of the dashboard project, showing the main folders and files: app, public, and config files.@@

- **`/app`**: Contains all the routes, components, and logic for your application, this is where you'll be mostly working from.
- **`/app/lib`**: Contains functions used in your application, such as reusable utility functions and data fetching functions.
- **`/app/ui`**: Contains all the UI components for your application, such as cards, tables, and forms. To save time, we've pre-styled these components for you.
- **`/public`**: Contains all the static assets for your application, such as images.
- **Config Files**: You'll also notice config files such as `next.config.ts` at the root of your application. Most of these files are created and pre-configured when you start a new project using `create-next-app`. You will not need to modify them in this course.

Feel free to explore these folders, and don't worry if you don't understand everything the code is doing yet.

### Placeholder data

When you're building user interfaces, it helps to have some placeholder data. If a database or API is not yet available, you can:

- Use placeholder data in JSON format or as JavaScript objects.
- Use a 3rd party service like [mockAPI](https://mockapi.io/).

For this project, we've provided some placeholder data in `app/lib/placeholder-data.ts`. Each JavaScript object in the file represents a table in your database. For example, for the invoices table:

/app/lib/placeholder-data.ts

@@CODE_4@@

In the chapter on [setting up your database](https://nextjs.org/learn/dashboard-app/setting-up-your-database), you'll use this data to _seed_ your database (populate it with some initial data).

### TypeScript

You may also notice most files have a `.ts` or `.tsx` suffix. This is because the project is written in TypeScript. We wanted to create a course that reflects the modern web landscape.

It's okay if you don't know TypeScript - we'll provide the TypeScript code snippets when required.

For now, take a look at the `/app/lib/definitions.ts` file. Here, we manually define the types that will be returned from the database. For example, the invoices table has the following types:

/app/lib/definitions.ts

@@CODE_5@@

By using TypeScript, you can ensure you don't accidentally pass the wrong data format to your components or database, like passing a `string` instead of a `number` to invoice `amount`.

> **If you're a TypeScript developer:**
> 
> - We're manually declaring the data types, but for better type-safety, we recommend [Prisma](https://www.prisma.io/) or [Drizzle](https://orm.drizzle.team/), which automatically generates types based on your database schema.
> - Next.js detects if your project uses TypeScript and automatically installs the necessary packages and configuration. Next.js also comes with a [TypeScript plugin](https://nextjs.org/docs/app/building-your-application/configuring/typescript#typescript-plugin) for your code editor, to help with auto-completion and type-safety.

## Running the development server

Run `pnpm i` to install the project's packages.

Terminal

@@CODE_6@@

Followed by `pnpm dev` to start the development server.

Terminal

@@CODE_7@@

`pnpm dev` starts your Next.js development server on port `3000`. Let's check to see if it's working.

Open [http://localhost:3000](http://localhost:3000/) on your browser. Your home page should look like this, which is intentionally unstyled:

@@IMG_2|alt=Unstyled page with the title 'Acme', a description, and login link.@@
=== CONTENT END ===

---
## Thoughts
**Analyzing the Prompt's Core**

I'm deep in the prompt now, thoroughly examining its components – instructions, glossary, and source material. My focus is understanding the nuances for accurate translation. I'm paying close attention to the context. I'm keen to translate accurately, keeping in mind the chapter and source.


**Reviewing Translation Guidelines**

I've just finished reviewing the translation guidelines, focusing on output format, exact correspondence, and untouched items. It's crucial I adhere strictly to Obsidian syntax. I'm taking special care to accurately translate every line, blockquote, and list item. I am paying close attention to the preservation of formatting like bold and italic. Code blocks, URLs, and placeholders are critical, and must remain untouched.


**Refining Heading Logic**

I'm now refining the heading logic, specifically for different levels and frontmatter handling. I've realized I need to check the heading levels present in the CONTENT and determine how to best format each heading. I'm focusing on the translation structure with `## မြန်မာခေါင်းစဉ် (English Heading)`, and also working out the proper `chapter:` value. The formatting is important, so I am taking careful note.


**Clarifying Number Formatting**

I'm now clarifying number formatting, and I see a potential issue regarding leading zeros. Specifically, I'm considering whether `<number>` from `CHAPTER: 01` should be rendered as "01" or "1". I am checking how it's handled in both YAML and Burmese. I am trying to determine if I need to preserve the leading zero, and if so, how.


**Resolving Number Ambiguity**

I'm now resolving the ambiguity with number formatting. The prompt uses `CHAPTER: 01`, and I've verified that `01` works. In YAML 1.2, it's fine, while YAML 1.1 could interpret it as octal. Ultimately, I'm leaning toward using "1" for the `chapter:` value as it's cleaner and functionally equivalent. I'm focusing on consistency.


**Interpreting Numeric Chapter**

I'm now interpreting the `<number>` placeholder in context. My thinking has shifted, now considering that `<number>` consistently represents the *numeric* chapter number. The use of all-caps `SOURCE` compared to `<number>` for the chapter value makes a clear distinction. I'm focusing on the numeric value. Therefore I'm concluding that `chapter: 1` is the correct interpretation.


**Confirming Natural Numbering**

I've confirmed my earlier intuition. Based on the source and Burmese language conventions, using '1' as the chapter number feels most natural and appropriate, as in `[အခန်း 1]`. Moreover, this choice cleanly avoids potential issues in YAML 1.1 with leading zeros.

I've also just noticed something important about the translation structure. The `# Getting Started` from CONTENT should not be duplicated as an H1, since the frontmatter already includes the title.


**Refining Title Translation**

I'm now refining the translation of "Getting Started" for the chapter title. I've considered options like "စတင်လေ့လာခြင်း", "စတင်ခြင်း", and "စတင်အသုံးပြုခြင်း", but I'm leaning toward "စတင်လေ့လာခြင်း" for its relevance as a learning chapter. I must avoid duplication, considering the frontmatter already has a title, and the existing content starts with `## Creating a new project`.


**Evaluating Title Nuances**

I'm now evaluating nuances for the chapter title translation. I'm focusing on "စတင်ခြင်း" and "စတင်လေ့လာခြင်း", weighing each for its suitability. I considered "စတင်အသုံးပြုခြင်း" but it doesn't fit the project creation context. "စတင်ခြင်း" offers a direct, literal match for "Getting Started," while "စတင်လေ့လာခြင်း" feels more natural for a learning chapter. I'm checking the tone of the glossary.


**Choosing the Ideal Title**

I'm now honing in on the ideal translation for "Getting Started." After extensive evaluation, I've eliminated "စတင်ပြင်ဆင်ခြင်း" and "စတင်အသုံးပြုခြင်း". I'm now weighing the merits of "စတင်ခြင်း" versus "စတင်လေ့လာခြင်း." Ultimately, considering common Burmese usage for standalone titles, I'm leaning toward "စတင်ခြင်း" for its conciseness.


**Examining Folder Terminology**

I'm now diving deep into "Folder," and my initial inclination to keep it English is challenged. The glossary note "Folder နဲ့ Directory အခြေနေပေါ် မူတည်ပြီး သုံး" suggests flexibility, and စာရေးပုံစံ #4's guidance to transliterate sounds opens a new door. I'm carefully reassessing.


**Reconciling Terminology Discrepancies**

I'm now carefully reconciling the apparent discrepancy regarding "Folder" terminology. The table and #4 present differing approaches, and I'm reviewing them meticulously. The glossary note "Folder နဲ့ Directory အခြေနေပေါ် မူတည်ပြီး သုံး" suggests context-dependent usage. The table favors English, while #4 opens the door to transliteration. I'm focusing on the context and intent of the glossary to make an informed decision.


**Translating Technical Terms**

I'm now focusing on terms like `Dashboard`, `Invoice`, `Styling`, and `Routing`. Per the updated instructions and glossary, "Dashboard", "Styling" and "Routing" remain in English. "Invoice" should be rendered as "ငွေတောင်းခံလွှာ (invoice)", following the MY+EN format. Now looking at the `File` entry, and I've concluded that "ဖိုင် (file)" is the appropriate translation for the first instance. I am focused on the guidelines.


**Prioritizing File and Folder**

I'm currently prioritizing the 'File' and 'Folder' translations based on updated information. After careful consideration of all guidelines, I've confirmed that the first instance of 'File' is to be rendered as "ဖိုင် (file)". Regarding 'Folder,' the table dictates keeping it English, so the correct choice is to render "Folder". I am paying close attention to the context.


**Prioritizing Glossary Consistency**

I'm now prioritizing consistency with the glossary table, particularly for terms like "Code," "Folder," "File," and "Project." My translation strategy aligns with the glossary's decisions. I am ensuring that the first instance of 'File' is translated to "ဖိုင် (file)," and subsequent instances are "ဖိုင်." Similarly, I'm following 'Code,' 'Folder,' and 'Project' usage rules, consistently applying them throughout.


**Interpreting Installation Terminology**

I'm now interpreting the nuances of "Install," "Package," "Terminal," and "Project". Given the "MY+EN" convention, "Install" will be rendered as "install လုပ်", per the glossary. "Package" and "Terminal" will be kept in English. "Project" also will be kept as `project`. I'm focused on applying the appropriate MY+EN to the appropriate terms.


**Confirming Terminology Consistency**

I'm now confirming consistency with term translations, focusing on `Link`, `Component`, `Data Fetching`, `TypeScript`, `Prisma`, `Drizzle`, `Dashboard`, `Invoice`, and `Styling`. `Link`, `Component`, `Data Fetching`, `TypeScript`, `Prisma`, `Drizzle`, and `Styling` all remain in English. Following the MY+EN rule, `Invoice` first renders as "ငွေတောင်းခံလွှာ (invoice)", with subsequent instances as "ငွေတောင်းခံလွှာ." I've updated my interpretation for "invoices table" to `ငွေတောင်းခံလွှာ (invoices) table` and `invoice amount` to `ငွေတောင်းခံလွှာ amount`. I'm paying close attention to these cases.


**Scanning for New Terms**

I'm now methodically scanning the entire source text, sentence by sentence, and list item by list item. My focus is two-fold: achieving an exact translation of every element and simultaneously identifying any new technical terms that aren't already listed in the glossary. I'm especially looking for any instances of names, identifiers, APIs, or product names, as those are to be kept as is. I'm focusing on consistency.



**Refining Initial Translation**

I'm now refining the initial translation, weighing "စတင်ခြင်း" against "စတင်လေ့လာခြင်း". My instinct, due to the project focus and language, is to choose the more concise "စတင်ခြင်း" for the title_my. I believe it best captures the essence of "Getting Started" without unnecessary additions, and it aligns well with the context of a learning chapter. I'm focusing on the clarity of the translated meaning.


**Translating Initial Section**

I'm now translating the first section, starting with "Creating a new project." I'm carefully translating each term, such as `pnpm`, which I'm keeping as is. Similarly, `package manager` will be kept in English. Following the guidelines, I'll render "install" as "install လုပ်," as per the glossary. My translation is progressing smoothly, adhering to all instructions.


**Translating Running and Packages**

I'm now carefully translating "running" and "packages." I'm choosing "run ပြီး" for "running," and for package I've chosen `global အနေနဲ့` or `global ဖြစ်အောင်`. I'm focusing on "package manager" and am keeping this in English. I'm focusing on "install လုပ်" and proper formatting for the command block. I'm considering best practices and standard Burmese style.


**Refining Installation Translation**

I'm now refining the translation of the installation instruction, specifically the phrase "run ပြီး global အနေနဲ့ install လုပ်နိုင်ပါတယ်။" I'm assessing various options. Using "အောက်ပါအတိုင်း run ပြီး" feels natural for a code block reference. I'm choosing "ဒီ command ကို run ပြီး" for clarity. I'm focusing on the translation's readability and precision.



**Translating Code Block Commands**

I'm now carefully translating code block commands. I'm choosing "ဒီ command ကို run ပြီး" for the first line. `Terminal` stays in English and `@@CODE_1@@` is rendered directly. I'm confirming `Next.js app`, `terminal`, `cd`, `folder`, and `project` all stay in English, as per instructions. "run" translates to "run ပါ".


**Evaluating Command Clarity**

I'm now carefully evaluating the translation of the `command` term and surrounding phrasing for optimal clarity and naturalness. I've decided that "ဒီ command ကို run ပါ" and "အောက်ပါ command ကို run ပါ:" are the best fit based on a careful analysis of the source text, guidelines, and natural language. I've rephrased for better readability, and I am avoiding unnecessary use of "သင်".


**Interpreting Personal Pronouns**

I'm interpreting the use of personal pronouns, especially "you" and "your." Following the style sample, I will often omit "you" where natural, or use "ကိုယ့်" and "သင်" when helpful. I've noted that, per the system instructions, I will keep "project" in English, even though the glossary refers to "ပရောဂျက်." In the example "open your terminal, `cd` into the folder you'd like to keep your project," I'll translate "terminal ကို ဖွင့်ပြီး project ကို သိမ်းထားချင်တဲ့ folder ထဲ".


**Refining Pronoun Usage**

I'm now refining the use of pronouns, especially with "သင်" and "ကိုယ့်" and "your" and "you". I'm choosing "ဒီ command ကို run ပါ" and "terminal ကို ဖွင့်ပြီး project ကို သိမ်းထားချင်တဲ့ folder ထဲ" for the initial lines. I'll translate "you" with "ကိုယ့်" in "your terminal", and keep "Terminal" in English. Next I'll directly render `@@CODE_2@@`. I'll also start translating the third paragraph.


**Interpreting New Technical Terms**

I'm interpreting some new technical terms. The `Command Line Interface (CLI)` will be kept as is, per instructions, and added to new terms. The `Next.js application` and `--example` flag will be rendered as is. However, I'm now carefully considering the translation of "starter example" within a link. According to the guidelines, I must translate the link text, which presents the challenge of rendering a description within a link. My immediate thought is to translate to `[စတင်အသုံးပြုရန် နမူနာ (starter example)]` and then evaluate in the full context.



**Evaluating Link Terminology**

I'm now focusing on the translation of the link for "starter example," and I've opted for a combined approach: `[စတင်ရန် နမူနာ (starter example)](...)` to ensure both clarity for the Burmese reader and direct reference to the original English term. I'm focusing on the clarity in the source code.



**Translating the New Section**

I'm now diving into the "Exploring the project" section, starting with its new heading. I've rendered it as `## Project ကို လေ့လာကြည့်ခြင်း (Exploring the project)`, following the established format. I'm carefully translating the first paragraph, and I've started the translation by rendering the first sentence as `"Code တွေကို အစကနေ စပြီး ရေးခိုင်းတတ်တဲ့ tutorial တွေနဲ့ မတူဘဲ"`. I've added `"codebase"` to new terms. I'm focusing on the clarity in the content.


**Evaluating Italics Preservation**

I'm now carefully evaluating the translation, specifically how to best render the italicized "all" in context. I've successfully translated the first paragraph. I'm choosing "*အားလုံး*" to render the italicized "all" in the new sentence. I've preserved the use of * to render this in the translation. The goal is to accurately translate and preserve the formatting.



**Refining Italic Preservation**

I'm now refining the preservation of italics, and am prioritizing clarity. I'm focusing on "all" and have rendered it as "*အားလုံး*" in the translated text to accurately preserve the italicized formatting. "Features" will be singular `feature`, and I'm translating "after installation" to `install လုပ်ပြီးတဲ့နောက်`. I'm now translating the third paragraph, with code editor, project, and `navigate to`.

\n\n
I'm translating the third paragraph, specifically focusing on "After installation, open the project in your code editor and navigate to `nextjs-dashboard`." I've decided to render this as "install လုပ်ပြီးတဲ့နောက်၊ ကိုယ့် code editor မှာ project ကို ဖွင့်ပြီး `nextjs-dashboard` ထဲကို ဝင်ပါ." I'm also now adding to new terms `codebase`.


**Refining Folder Translation**

I'm now refining the translation of the folder structure, ensuring adherence to the existing style. I've translated the heading to `### Folder ဖွဲ့စည်းပုံ (Folder structure)`. For the first paragraph, I'm using "Project ထဲမှာ အောက်ပါ folder ဖွဲ့စည်းပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်-" followed by a colon. I am focusing on formatting and consistency.


**Interpreting First File**

I'm now interpreting the first instance of "file" in the context of the image alt text.  It appears in `@@IMG_1|alt=...@@`.  I've confirmed that "file" hasn't appeared earlier in the document, and will translate "files" in `alt` as "ဖိုင်များ (files)". I'm paying close attention to this first occurrence.


**Revising File and Folder Terms**

I'm now revising "file" and "folder" translation, especially in the image alt text. My goal is consistency with previous choices. The first "file" in the alt text will render as "ဖိုင် (file)", adhering to the MY+EN rule, while subsequent occurrences are "ဖိုင်." I will verify the alt text. Then, I am going to translate the file system, taking care with formatting.


**Reconciling File and Folder Usage**

I'm now carefully reconciling "file" and "folder" usage. I'm focusing on the image `alt` text to address the first instance of 'file'. I've confirmed that the body text label for the related bullet, `Config Files`, can be rendered as `**Config ဖိုင်များ (Config Files)**`, thus properly translating "Files" as "ဖိုင်များ" to keep the rule. I'll translate "Folder ဖွဲ့စည်းပုံ" for the image, and then proceed with the remaining content.


**Revising Alt Text Translation**

I'm revisiting the translation of the image alt text, ensuring accuracy and consistency. I'm focusing on "ဖိုင် (file)" and "folder". My intention is to use the most clear and concise approach. I've re-examined the current translation, and will translate the first instance of file as "ဖိုင်" and then subsequent instances of `files` as "ဖိုင်များ". I'm maintaining the formatting.


**Refining Bullet Translation**

I'm now carefully translating the first bullet point under the "Folder structure" section. I've rendered it as "- **`/app`**: Application အတွက် route တွေ၊ component တွေနဲ့ logic တွေ အားလုံး ပါဝင်". I'm maintaining the original markdown formatting. I'm focusing on consistency in terminology for 'route', 'component', 'logic', and 'application'.


**Translating Application Structure**

I'm now translating the bullet points outlining the application structure. I'm prioritizing accuracy for terms like "utility function," and rendering `data fetching function` as `data fetching function တွေ`. For the third bullet, I'm choosing a concise translation of  "UI component" as "UI component တွေ" and am now focused on `components`.

\n\n
I'm translating the third bullet point, choosing `"cards, tables, and forms"` to render as `"cards တွေ၊ tables တွေနဲ့ forms တွေ"` and then will translate the fourth bullet. I'm paying close attention to these translations.


**Translating Section Details**

I'm now translating the fourth bullet, regarding static assets. I've rendered it as `- **`/public`**: Your application အတွက် static asset တွေ အားလုံး ပါဝင်ပါတယ်၊ ဥပမာ - ပုံတွေ။` I'm focusing on the clarity and proper Burmese rendering. I'm focusing on "static assets" and "images".


**Translating Static Assets**

I'm now methodically translating the fifth bullet, focusing on "Config Files." I've decided to render it as `- **Config ဖိုင်များ**: Your application အတွက် config ဖိုင်များ ဖြစ်ပါတယ်။` I've opted to render `Config ဖိုင်များ` to align with previous translation, since it's the first usage in visible text. I'll translate the second sentence.



**Refining Glossary Terminology**

I'm now carefully refining the translation of "File," "Files," and "Folder," based on their different contexts within the image alt text and bullet points. I'm focusing on consistency in the glossary. After careful evaluation, I've concluded that "ဖိုင် (file)" is the correct translation for the first instance of "file" in the alt text, with subsequent instances as "ဖိုင်." Similarly, I will use "folder" as is. The glossary is the guide.


**Finalizing Paragraph Structure**

I'm now finalizing the translation of the paragraph following the bullet points, ensuring flow and coherence. I've translated the paragraph and am reviewing the structure for consistency with the rest of the content. I'm focusing on ensuring accuracy and readability within the context of the overall translation.


**Evaluating Placeholder Data**

I'm now evaluating "Placeholder data", weighing translation options. Since it's not in the glossary, following the rules, I must consider it "သဘာဝကျတဲ့ မြန်မာစကား" translation. I'm choosing "ယာယီအစားထိုး data (placeholder data)" because it clearly conveys the temporary, substitute nature of the data. I've re-examined the section heading, and am now choosing `### ယာယီအစားထိုး Data များ (Placeholder data)` for that header.


**Evaluating Placeholder Nuances**

I'm now refining "Placeholder data" translation within the paragraph. Considering the context, I'm leaning towards "ယာယီအစားထိုး data (placeholder data)" for initial use, transitioning to "ယာယီအစားထိုး data" or "placeholder data" for later. I am now translating that paragraph.


**Refining Placeholder Usage**

I'm now refining "Placeholder data" usage throughout the section. Initially, I will include "(placeholder data)" for clarity, such as `"ယာယီအစားထိုး data (placeholder data)"`. Subsequently, I'll use "ယာယီအစားထိုး data" alone, for brevity, as I am doing now. The heading is consistent, and I am ensuring that the translation follows naturally. I am focusing on ensuring that the translation is readable.


**Refining Bullet Translations**

I'm now carefully translating the two bullets under "Placeholder data." For the first, I've chosen "- JSON format နဲ့ ဖြစ်ဖြစ်၊ JavaScript object တွေ အနေနဲ့ဖြစ်ဖြစ် ယာယီအစားထိုး data ကို သုံးပါ" to render `Use placeholder data in JSON format or as JavaScript objects.`. For the second, I've chosen "- [mockAPI](https://mockapi.io/) ကဲ့သို့သော တတိယပါတီ ဝန်ဆောင်မှုများကို အသုံးပြုပါ" for `Use a 3rd party service like [mockAPI](https://mockapi.io/)."`. I'm using "ယာယီအစားထိုး data" for the placeholder.


**Revising Placeholder Translations**

I'm now revising the translation for the "Placeholder Data" section. I'm focusing on "3rd party service". Considering common Myanmar tech usage, I've decided to keep it as "3rd party service" and adding to NEW-TERMS.  I'll translate "If a database or API is not yet available, you can:" and continue with the bullets. I'm choosing a concise phrase for the introductory sentence.


**Refining Sentence Flow**

I'm now refining sentence flow in the "Placeholder Data" section to ensure natural Burmese structure. I've restructured the introduction: "Database ဒါမှမဟုတ် API မရရှိနိုင်သေးဘူးဆိုရင် အောက်ပါအတိုင်း လုပ်ဆောင်နိုင်ပါတယ်:" and the bullets to match English parallelism: `- JSON format နဲ့ဖြစ်ဖြစ် JavaScript object တွေအနေနဲ့ဖြစ်ဖြစ် ယာယီအစားထိုး data ကို အသုံးပြုခြင်း။` and `- [mockAPI](https://mockapi.io/) လို 3rd party service တစ်ခုခုကို အသုံးပြုခြင်း။`. I'm focused on clarity.


**Translating Project Placeholder**

I'm now translating the next section, focusing on "For this project, we've provided some placeholder data in `app/lib/placeholder-data.ts`." I'm rendering it as "ဒီ project မှာ `app/lib/placeholder-data.ts` ဖိုင်ထဲမှာ ယာယီအစားထိုး data (placeholder data) တချို့ ထည့်သွင်းပေးထားပါတယ်။" I'm keeping terms like `JavaScript object`, and `database` in English and translating `table` in the next sentence.


**Translating Data Context**

I'm now carefully translating "For example, for the invoices table:". I've decided on `"ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) table အတွက်:"` for clarity, to match the existing glossary. I'll maintain `app/lib/placeholder-data.ts` and `@@CODE_4@@` as per the guidelines. Now, I am focused on the database section.


**Interpreting Seed Terminology**

I'm interpreting the new terms related to "seeding" a database. I'm focusing on preserving italics. I've decided to render `_seed_` as `*seed*`, and translate `(populate it with some initial data)` as `(ကနဦး data အချို့ ထည့်သွင်းဖို့)`. The link text `setting up your database` will be translated as `[database တည်ဆောက်ပြင်ဆင်ခြင်း](https://nextjs.org/learn/dashboard-app/setting-up-your-database)`. I'll also add `seed` to the list of NEW-TERMS.


**Interpreting Heading Redundancy**

I'm now carefully interpreting the heading rule, particularly with proper nouns like "TypeScript". The rule dictates `## မြန်မာခေါင်းစဉ် (English Heading)`, but with a heading like `TypeScript` where Burmese and English are identical, I'm opting to keep only `### TypeScript` to avoid redundancy, assuming the system instructions support this for cross-referencing. I'm focusing on simplicity and adhering to the intent of the instructions.


**Refining Language Choice**

I'm now refining the language choice and structure for the introductory section on TypeScript. I've decided to render `files` as `ဖိုင်တွေ`, and "suffix" as `နောက်ဆက် (suffix)`. The sentence will read, `"ဖိုင်တွေအများစုမှာ .ts ဒါမှမဟုတ် .tsx နောက်ဆက် (suffix) တွေနဲ့ ဆုံးတာကို တွေ့ပါလိမ့်မယ်။ ဒီ project ကို TypeScript နဲ့ ရေးထားတဲ့အတွက်ကြောင့်ပါ။ ခေတ်မီတဲ့ web ပုံစံကို ထင်ဟပ်တဲ့ သင်တန်းတစ်ခု ဖန်တီးချင်တာကြောင့်ပါ"`. I'll also add `TypeScript` and `suffix` to NEW-TERMS.


**Refining Code Block Flow**

I'm now refining the translation within code blocks, paying close attention to the flow and Burmese syntax. I'm focusing on "It's okay if you don't know TypeScript - we'll" and rendering it as "TypeScript မသိရင်လည်း အဆင်ပြေပါတယ်။ ကျွန်တော်တို့က..." I'll now also translate and render all the strings within the code block. I am focusing on formatting.


**Translating the Code Section**

I'm now focusing on the code section, translating the phrases within. I've chosen `"code snippet တွေ"` for `code snippets`. I'm translating the third paragraph, rendering "For now, take a look at the `/app/lib/definitions.ts` file. Here, we manually define the types that will be returned from the database. For example, the invoices table has the following types:" as "လောလောဆယ်မှာ `/app/lib/definitions.ts` ဖိုင်ကို ကြည့်ပါ။ ဒီမှာ ကျွန်တော်တို့က database ကနေ ပြန်လာမယ့် type တွေကို ကိုယ်တိုင် သတ်မှတ်ပါတယ်။ ဥပမာ - ငွေတောင်းခံလွှာ table မှာ အောက်ပါ type တွေ ရှိပါတယ်:"


**Translating Type Definitions**

I'm now translating the code section related to type definitions. The translation continues: "ဒီမှာ database ကနေ ပြန်လာမယ့် type တွေကို ကိုယ်တိုင် သတ်မှတ်ထားပါတယ်။ ဥပမာ - ငွေတောင်းခံလွှာ table မှာ အောက်ပါ type တွေ ရှိပါတယ်: `/app/lib/definitions.ts` (file path -> untouched) `@@CODE_5@@`. TypeScript ကို အသုံးပြုခြင်းအားဖြင့် ကိုယ့်ရဲ့ component တွေ ဒါမှမဟုတ် database ကို မှားယွင်းတဲ့ data format ပေးပို့မိတာမျိုးကို ရှောင်ရှားနိုင်ပါတယ်၊ ဥပမာအားဖြင့် `invoice amount` ကို `string` အစား `number` ပေးပို့မိတာမျိုး။" I am paying close attention to ensuring that all the formatting is rendered correctly.


**Translating Database Integration**

I'm now carefully translating a blockquote describing Prisma and Drizzle integration. I'll translate the first bullet as "TypeScript developer ဆိုရင် - Data type ပိုပြီးသေချာအောင် database schema ပေါ်မူတည်ပြီး type တွေ အလိုအလျောက်ထုတ်ပေးတဲ့ [Prisma](https://www.prisma.io/) ဒါမှမဟုတ် [Drizzle](https://orm.drizzle.team/) ကို အသုံးပြုတာက ပိုကောင်းပါတယ်။"


**Refining Bullet Point Translation**

I'm now carefully translating the bullet points about Prisma and Drizzle. I've finished the first bullet. I've rendered `"ကျွန်တော်တို့က data type တွေကို ကိုယ်တိုင် ကြေညာသတ်မှတ်ထားပေမယ့် ပိုကောင်းတဲ့ type-safety ရဖို့ database schema ပေါ်မူတည်ပြီး type တွေ အလိုအလျောက်ထုတ်ပေးတဲ့ [Prisma](https://www.prisma.io/) ဒါမှမဟုတ် [Drizzle](https://orm.drizzle.team/) ကို အသုံးပြုတာက ပိုကောင်းပါတယ်။"` I'm focused on the clarity in the translation. The goal is to accurately translate and preserve the formatting.


**Interpreting Prisma Usage**

I'm now interpreting the nuances in the Prisma and Drizzle integration section, focusing on proper rendering of terms. I have translated the first bullet, rendering it as: `TypeScript developer ဆိုရင် - Data type ပိုပြီးသေချာအောင် database schema ပေါ်မူတည်ပြီး type တွေ အလိုအလျောက်ထုတ်ပေးတဲ့ [Prisma](https://www.prisma.io/) ဒါမှမဟုတ် [Drizzle](https://orm.drizzle.team/) ကို အသုံးပြုတာက ပိုကောင်းပါတယ်။` I am paying attention to the terms and how to best render them.


**Translating Development Server**

I'm now translating the "Running the development server" section, rendering the heading as `## Development Server ကို Run ခြင်း (Running the development server)`. I've translated the initial instructions, rendering "Run `pnpm i` to install the project's packages" as "Project ရဲ့ package တွေကို install လုပ်ဖို့ `pnpm i` ကို run ပါ" and "`pnpm dev` starts your Next.js development server on port `3000`. Let's check to see if it's working" to "`pnpm dev` က Next.js development server ကို port `3000` ပေါ်မှာ စတင် run ပေးပါတယ်။ အလုပ်လုပ်မလုပ် စစ်ကြည့်ရအောင်" with code blocks. I'm focusing on "home page" and "browser" and on clarity.


**Refining New Term Handling**

I'm now methodically reviewing and incorporating the newly identified technical terms into a consolidated list, and updating the glossary. I am reviewing the new terms: `codebase`, `UI component`, `static assets`, `3rd party service`, `seed`, `suffix`, and `development server` and adding those to the list. I am also working on adding these to the list. I'm focusing on consistency in this process.


**Consolidating Terminology Reviews**

I'm now consolidating new and existing terminology. I've re-examined and confirmed several terms for glossary inclusion, adding `Command Line Interface (CLI)`. I'm updating terms in the glossary for clarity and precision, especially those used in code, and updating NEW-TERMS. I am ensuring that the translation will be as accurate as possible.


**Refining Section Summaries**

I'm now refining the section summaries, ensuring they accurately reflect my current understanding and the translated content. I'm prioritizing accuracy for key terms and concepts like `codebase`, `route`, `utility function`, `static asset`, `placeholder data`, and `seed`. I'm making sure that these have consistent and accurate MY+EN renderings. I'm re-assessing several terms.


**Refining Code Block Context**

I'm now refining the translation within the code block, specifically focusing on the new definitions and terminology. I'm taking care to accurately represent `database schema` and `port`, while adhering to the glossary entries. I am translating the last section of the text, "If you see a welcome screen, the development server is running correctly.".


**Refining the Translation**

I'm now refining the translation of the introductory section. I am taking into account my checklist to make sure that the translation will be as accurate as possible. I am focusing on making sure to not forget any of the guidelines. I am paying very close attention to making sure that no markdown has been missed.


**Evaluating Section Completion**

I'm now evaluating the completion of the "Getting Started" chapter, ensuring all sections are translated and adhere to guidelines. I have focused on new sections, such as "Exploring the project", "Placeholder data", and all remaining parts of the section. I have reviewed all the terms, in the sections.

\n\n
I'm reviewing the final paragraph, and have completed "If you see a welcome screen, the development server is running correctly." as "Welcome screen ပေါ်လာရင် development server က အလုပ်လုပ်နေပါပြီ" I am satisfied that I have completed the translation of the introductory section. I am preparing to move to the next chapter.


**Finalizing Section Translation**

I'm now carefully reviewing the completed translation of the "Exploring the Project" section, confirming adherence to all guidelines and focusing on formatting, especially italics, code blocks, and the image alt text. I am also checking that "codebase" has been added to the glossary.

\n\n
I've reviewed the "Exploring the project" section, and all looks good. I am going to the next sections in the chapter.


**Finalizing Introduction Review**

I'm now carefully reviewing the completed introductory chapter ("Getting Started") to confirm overall consistency and adherence to all guidelines. The "Exploring the Project" section, which includes "Placeholder data" has been fully translated. All terms have been carefully checked. I am going to the next chapter.


**Verifying Section Completion**

I'm now methodically verifying the translations for complete coverage, including all code snippets and links. I am making sure the file paths are unchanged, and that I've translated all strings within the provided file. I am looking at all of the elements and ensuring nothing is missed.


**Verifying the Introductory Chapter**

I'm now methodically verifying the translations for complete coverage, including all code snippets and links. I am making sure the file paths are unchanged, and that I've translated all strings within the provided file. I am looking at all of the elements and ensuring nothing is missed. I have reviewed all the terms, and I'm ready to proceed to the next chapter.


**Confirming Final Checks**

I'm now performing final checks on the introductory chapter, verifying all elements are translated, formatting is correct, and all glossary rules are followed. I'm focusing on "file" and "invoice" usage, reviewing code blocks, URLs, image alt texts, and MY+EN format. I am making sure everything is correct.

## AI Studio

````markdown
---
chapter: 1
title: Getting Started
title_my: စတင်ခြင်း
source: https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project
type: translation
status: draft
---
[အခန်း 1](https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project)

# စတင်ခြင်း (Getting Started)

## Project အသစ်တစ်ခု ဖန်တီးခြင်း (Creating a new project)

`npm` ဒါမှမဟုတ် `yarn` ထက် ပိုမြန်ပြီး ပိုထိရောက်တာကြောင့် package manager အနေနဲ့ [`pnpm`](https://pnpm.io/) ကို သုံးဖို့ အကြံပြုပါတယ်။ `pnpm` ကို install မလုပ်ရသေးဘူးဆိုရင် အောက်ပါအတိုင်း run ပြီး global အနေနဲ့ install လုပ်နိုင်ပါတယ်:

Terminal

@@CODE_1@@

Next.js app တစ်ခု ဖန်တီးဖို့အတွက် terminal ကို ဖွင့်ပြီး ကိုယ့်ရဲ့ project ကို သိမ်းထားချင်တဲ့ folder ထဲ [`cd`](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line#basic_built-in_terminal_commands) နဲ့ ဝင်ပါ၊ ပြီးရင် အောက်ပါ command ကို run ပါ:

Terminal

@@CODE_2@@

ဒီ command က Next.js application တစ်ခုကို ပြင်ဆင်တည်ဆောက်ပေးတဲ့ Command Line Interface (CLI) tool တစ်ခုဖြစ်တဲ့ [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app) ကို အသုံးပြုထားတာပါ။ အပေါ်က command ထဲမှာ ဒီသင်ခန်းစာအတွက် [စတင်ရန် နမူနာ (starter example)](https://github.com/vercel/next-learn/tree/main/dashboard/starter-example) ကို သုံးဖို့ `--example` flag ကိုလည်း တွဲသုံးထားပါတယ်။

## Project ကို လေ့လာကြည့်ခြင်း (Exploring the project)

Code တွေကို အစကနေ စပြီး ရေးခိုင်းတတ်တဲ့ tutorial တွေနဲ့ မတူဘဲ ဒီသင်ခန်းစာထဲက code အများစုကိုတော့ ကြိုတင်ရေးသားပေးထားပြီးသား ဖြစ်ပါတယ်။ ဒါက ရှိပြီးသား codebase တွေနဲ့ တွဲဖက်အလုပ်လုပ်ရလေ့ရှိတဲ့ လက်တွေ့လုပ်ငန်းခွင်က development ပုံစံကို ပိုပြီး ထင်ဟပ်စေပါတယ်။

ကျွန်တော်တို့ရဲ့ ရည်ရွယ်ချက်က application code တွေ *အားလုံး* ကို လိုက်ရေးနေစရာ မလိုဘဲ Next.js ရဲ့ အဓိက feature တွေကို လေ့လာတဲ့အပေါ်မှာပဲ အာရုံစိုက်နိုင်အောင် ကူညီပေးဖို့ပါ။

Install လုပ်ပြီးတဲ့နောက် project ကို code editor ထဲမှာ ဖွင့်ပြီး `nextjs-dashboard` ထဲကို သွားပါ။

Terminal

@@CODE_3@@

Project ကို လေ့လာကြည့်ဖို့ အချိန်နည်းနည်း ပေးလိုက်ကြရအောင်။

### Folder ဖွဲ့စည်းပုံ (Folder structure)

Project ထဲမှာ အောက်ပါ folder ဖွဲ့စည်းပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်:

@@IMG_1|alt=အဓိက folder တွေနဲ့ ဖိုင် (file) တွေဖြစ်တဲ့ app၊ public နဲ့ config ဖိုင်တွေကို ပြသထားတဲ့ dashboard project ရဲ့ folder ဖွဲ့စည်းပုံ။@@

- **`/app`**: Application အတွက် route တွေ၊ component တွေနဲ့ logic တွေ အားလုံး ပါဝင်ပြီး အများဆုံး အလုပ်လုပ်ရမယ့် နေရာဖြစ်ပါတယ်။
- **`/app/lib`**: ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေလိုမျိုး application ထဲမှာ အသုံးပြုတဲ့ function တွေ ပါဝင်ပါတယ်။
- **`/app/ui`**: Card တွေ၊ table တွေနဲ့ form တွေလိုမျိုး application အတွက် UI component တွေ အားလုံး ပါဝင်ပါတယ်။ အချိန်ကုန်သက်သာအောင် ဒီ component တွေကို styling ကြိုတင်ထည့်သွင်းပေးထားပါတယ်။
- **`/public`**: ပုံတွေလိုမျိုး application အတွက် static asset တွေ အားလုံး ပါဝင်ပါတယ်။
- **Config ဖိုင်များ (Config Files)**: Application ရဲ့ root နေရာမှာ `next.config.ts` လို config ဖိုင်တွေကိုလည်း တွေ့ရပါလိမ့်မယ်။ ဒီဖိုင်အများစုက `create-next-app` ကို သုံးပြီး project အသစ်တစ်ခု စတင်တဲ့အခါ အလိုအလျောက် ဖန်တီးပြီး ကြိုတင် configure လုပ်ထားပေးတာ ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာမှာ ဒါတွေကို ပြင်ဆင်ဖို့ လိုအပ်မှာ မဟုတ်ပါဘူး။

ဒီ folder တွေကို စိတ်ကြိုက် ဝင်ရောက်လေ့လာကြည့်နိုင်ပါတယ်၊ code တွေ ဘာလုပ်နေသလဲဆိုတာ အားလုံး နားမလည်သေးရင်လည်း စိတ်မပူပါနဲ့။

### ယာယီအစားထိုး Data (Placeholder data)

User interface တွေကို တည်ဆောက်တဲ့အခါ ယာယီအစားထိုး data (placeholder data) အချို့ ရှိနေတာက အထောက်အကူ ဖြစ်စေပါတယ်။ Database ဒါမှမဟုတ် API မရရှိနိုင်သေးဘူးဆိုရင် အောက်ပါအတိုင်း လုပ်ဆောင်နိုင်ပါတယ်:

- JSON format နဲ့ဖြစ်ဖြစ် JavaScript object တွေအနေနဲ့ဖြစ်ဖြစ် ယာယီအစားထိုး data ကို အသုံးပြုခြင်း။
- [mockAPI](https://mockapi.io/) လို 3rd party service တစ်ခုခုကို အသုံးပြုခြင်း။

ဒီ project အတွက် `app/lib/placeholder-data.ts` ထဲမှာ ယာယီအစားထိုး data အချို့ကို ထည့်သွင်းပေးထားပါတယ်။ ဖိုင်ထဲက JavaScript object တစ်ခုချင်းစီက database ထဲက table တစ်ခုစီကို ကိုယ်စားပြုပါတယ်။ ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ (invoice) table အတွက်:

/app/lib/placeholder-data.ts

@@CODE_4@@

[Database တည်ဆောက်ပြင်ဆင်ခြင်း](https://nextjs.org/learn/dashboard-app/setting-up-your-database) အခန်းမှာတော့ database ကို *seed* လုပ်ဖို့ (ကနဦး data အချို့ ထည့်သွင်းဖို့) ဒီ data တွေကို အသုံးပြုရပါမယ်။

### TypeScript

ဖိုင်အများစုမှာ `.ts` ဒါမှမဟုတ် `.tsx` နောက်ဆက် (suffix) ပါတာကိုလည်း သတိထားမိမှာပါ။ ဒါက project ကို TypeScript နဲ့ ရေးသားထားလို့ ဖြစ်ပါတယ်။ ခေတ်သစ် web နယ်ပယ်အခြေအနေကို ထင်ဟပ်စေတဲ့ သင်ခန်းစာတစ်ခုကို ဖန်တီးချင်ခဲ့တာကြောင့်ပါ။

TypeScript ကို မသိသေးရင်လည်း ကိစ္စမရှိပါဘူး - လိုအပ်တဲ့အခါ TypeScript code snippet တွေကို ထည့်ပေးသွားမှာပါ။

လောလောဆယ် `/app/lib/definitions.ts` ဖိုင်ကို ကြည့်လိုက်ပါ။ ဒီနေရာမှာ database ကနေ ပြန်ပေးမယ့် type တွေကို ကိုယ်တိုင် သတ်မှတ်ထားပါတယ်။ ဥပမာအနေနဲ့ ငွေတောင်းခံလွှာ table မှာ အောက်ပါ type တွေ ရှိပါတယ်:

/app/lib/definitions.ts

@@CODE_5@@

TypeScript ကို အသုံးပြုခြင်းအားဖြင့် ငွေတောင်းခံလွှာ `amount` ထဲကို `number` အစား `string` မှားထည့်မိတာမျိုးလို component တွေ ဒါမှမဟုတ် database ဆီ မှားယွင်းတဲ့ data format မပို့မိစေဖို့ သေချာအောင် ထိန်းသိမ်းနိုင်ပါတယ်။

> **TypeScript developer တစ်ယောက်ဖြစ်တယ်ဆိုရင်:**
>
> - ကျွန်တော်တို့က data type တွေကို ကိုယ်တိုင် ကြေညာသတ်မှတ်ထားပေမယ့် ပိုကောင်းတဲ့ type-safety ရဖို့အတွက် database schema အပေါ် မူတည်ပြီး type တွေကို အလိုအလျောက် ထုတ်ပေးတဲ့ [Prisma](https://www.prisma.io/) ဒါမှမဟုတ် [Drizzle](https://orm.drizzle.team/) ကို သုံးဖို့ အကြံပြုပါတယ်။
> - Next.js က project မှာ TypeScript သုံးထားမထား အလိုအလျောက် စစ်ဆေးသိရှိပြီး လိုအပ်တဲ့ package တွေနဲ့ configuration ကို အလိုအလျောက် install လုပ်ပေးပါတယ်။ ဒါ့အပြင် auto-completion နဲ့ type-safety အတွက် ကူညီပေးဖို့ code editor အတွက် [TypeScript plugin](https://nextjs.org/docs/app/building-your-application/configuring/typescript#typescript-plugin) တစ်ခုလည်း Next.js နဲ့အတူ ပါဝင်လာပါတယ်။

## Development Server ကို Run ခြင်း (Running the development server)

Project ရဲ့ package တွေကို install လုပ်ဖို့ `pnpm i` ကို run ပါ။

Terminal

@@CODE_6@@

ပြီးရင် development server ကို စတင်ဖို့ `pnpm dev` ကို ဆက် run ပါ။

Terminal

@@CODE_7@@

`pnpm dev` က Next.js development server ကို port `3000` ပေါ်မှာ စတင် run ပေးပါတယ်။ အလုပ်လုပ်မလုပ် စစ်ကြည့်ရအောင်။

Browser မှာ [http://localhost:3000](http://localhost:3000/) ကို ဖွင့်ကြည့်ပါ။ Home page က အခုလို တမင် styling မထည့်ရသေးတဲ့ ပုံစံမျိုး ပေါ်နေသင့်ပါတယ်:

@@IMG_2|alt='Acme' ဆိုတဲ့ ခေါင်းစဉ်၊ ဖော်ပြချက်စာသားနဲ့ login link တို့ ပါဝင်တဲ့ styling မထည့်ရသေးတဲ့ page။@@

<!-- NEW-TERMS
- package manager | KEEP | package manager | Package များကို စီမံခန့်ခွဲသည့် tool (ဥပမာ npm, yarn, pnpm)
- Command Line Interface (CLI) | KEEP | Command Line Interface (CLI) | Terminal command ဖြင့် အသုံးပြုသည့် tool
- codebase | KEEP | codebase | Project တစ်ခုလုံး၏ source code အစုအဝေး
- route | KEEP | route | Application ၏ URL လမ်းကြောင်း
- utility function | KEEP | utility function | နေရာအများတွင် ပြန်လည်အသုံးပြုနိုင်သော အကူ function
- static asset | KEEP | static asset | ပုံများကဲ့သို့ မပြောင်းလဲဘဲ တိုက်ရိုက်သုံးသည့် ဖိုင်များ
- root | KEEP | root | Project folder structure ၏ အပေါ်ဆုံး ပင်မနေရာ
- placeholder data | MY+EN | ယာယီအစားထိုး data (placeholder data) | Database/API မရှိသေးမီ အစားထိုးသုံးသည့် နမူနာ data
- seed | KEEP | seed (seed လုပ်) | Database ထဲသို့ ကနဦး data ထည့်သွင်းခြင်း
- type-safety | KEEP | type-safety | Data type မှန်ကန်မှုကို စစ်ဆေးကာကွယ်ပေးနိုင်စွမ်း
- database schema | KEEP | database schema | Database ၏ table နှင့် data ဖွဲ့စည်းပုံ
- development server | KEEP | development server | Code ရေးသားစဉ် စက်ထဲ၌ စမ်းသပ် run သည့် server
- port | KEEP | port | Network/server ချိတ်ဆက်သည့် နံပါတ် (ဥပမာ 3000)
-->
````

---

## You

MODE: TEACH
CHAPTER: 01
SOURCE: https://nextjs.org/learn/dashboard-app/getting-started#creating-a-new-project
ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။

---
## Thoughts
**Analyzing Instructions Now**

I'm currently dissecting the instructions, particularly focusing on the crucial output formatting requirements for both modes. I'm noting the strict use of a single markdown fence, the exclusion of any extraneous text outside the fence, and the required adherence to Obsidian-compatible markdown. This is a very important constraint to understand. I have an acute sense that these constraints could be subtle to get perfect.


**Refining Output Structure**

I'm now deeply immersed in the nuances of the output format for the "TEACH" mode. The specifics are key! I'm carefully charting the placement of positioning comments and their relation to heading levels, especially handling duplicate heading names by appending incrementing hash tags. The instruction to omit any HTML tags, except comments, is also a consideration.


**Mapping Chapter 01 Content**

I'm currently focusing on Chapter 01, specifically identifying sections with substantial content for callouts. I've noted that `# Getting Started` doesn't warrant an `@INTRO` callout due to the lack of introductory text. However, `## Creating a new project` and `## Exploring the project` definitely require callouts based on their content. I've placed a marker for the latter.


**Evaluating Section Depth**

I'm now determining if a particular section requires a callout based on its "substantial content." I'm carefully analyzing the text following the "Terminal" header. My key focus is identifying if it introduces substantial new concepts or guides users through key code steps. I'm taking the above rule into account: I understand I need to assess whether the section provides explanations of concepts, code steps, or practical exercises.


**Assessing Callout Value**

I'm now carefully evaluating the potential educational value of a callout for the "Exploring the project" section. While initially appearing substantial (four paragraphs and a `cd` command), I'm reconsidering whether a `@EXPLORE` callout would offer genuine insights or feel contrived. I'm testing the concept with a draft bullet:  What are the core concepts being taught? What's the key "why" to teach? How would I introduce it?


**Focusing on Codebase Analysis**

I'm now zeroing in on the provided codebase, understanding its purpose as a pre-built foundation. I see its value in saving time, allowing me to focus on Next.js's core capabilities rather than CSS/UI or data fundamentals. The primary action is to install, open the project in the code editor, and explore the `nextjs-dashboard` folder. I'm especially interested in the four paragraphs under "Exploring the project" and their relevance to a `@EXPLORE` callout. I feel this approach is helpful as it mirrors real-world development.


**Re-evaluating Callout Placement**

I'm now wrestling with the "Exploring the project" section again. My previous assessment wavered, but I'm leaning toward including a callout. The text encourages project exploration and offers a terminal step, "Navigate to nextjs-dashboard," which constitutes valuable content. This section offers a good place to teach and introduce concepts. I'm focusing on crafting a concise and impactful callout to ensure it fits the educational goal. The key is now whether to include a question and an analogy.


**Confirming Concept Placement**

I'm now certain that the "Exploring the project" section requires a callout. The underlying concept, using an existing codebase and navigating the directory, warrants a clear explanation to prevent reader confusion. I'm focusing on crafting a concise callout that encapsulates this rationale. Also, for the `### Folder structure` section, a callout is essential and I'm planning to include a Mermaid flowchart diagram to illustrate the folder structure.


**Confirming Mermaid Diagram**

I'm now certain about using a Mermaid flowchart. The folder structure diagram, with its 6 nodes and chapter-derived labels (within double quotes), is a definite yes. I'll also add a callout for the Placeholder data section, since it explains JSON/JS objects, mockAPI, and the `/app/lib/placeholder-data.ts` file.


**Confirming TypeScript Inclusion**

I'm now fully committed to the inclusion of callouts for the TypeScript and development server sections. The TypeScript section clearly explains key concepts like `.ts/.tsx`, and the benefits of type-checking, Prisma/Drizzle. The "Running the development server" section merits a callout, as it thoroughly describes essential commands like `pnpm i` and `pnpm dev`. It also clarifies the purpose of the unstyled home page. The quiz check rules out the inclusion of any quiz callout in chapter 1.


**Confirming After Comments**

I'm now carefully examining the exact format for the `<!-- AFTER: ... -->` comments, cross-referencing this format against each English heading within Chapter 1. I've re-examined the placement of `<!-- AFTER: Exploring the project -->`, confirming its correct placement at the end of that section, before the next heading. This ensures its accurate inclusion in the output.


**Refining Callout Placement**

I'm now carefully reviewing and refining the callout placement within Chapter 1. The concept of an "existing codebase," and navigating the existing `nextjs-dashboard` directory, requires a callout. I'm focusing on ensuring its concise and impactful presentation. I'm aiming to introduce concepts in an accessible way, incorporating analogy or a "why" question. The existing section is perfect for this. I'm also ensuring that all existing comments will be included, like `<!-- AFTER: Exploring the project -->`, which should be placed after this section.


**Finalizing Burmese Translation**

I'm now putting the finishing touches on the Burmese translation, ensuring each translated heading aligns perfectly with its English counterpart. I've re-reviewed the callouts, including all existing comments (e.g., `<!-- AFTER: Exploring the project -->`) in the correct positions. I'm focusing on ensuring readability and accuracy in the final output. The main goal is to have the translations perfectly match the corresponding English sections.


**Verifying Content Alignment**

I'm now carefully aligning the Burmese translations with their corresponding English sections, paying close attention to the use of "သတိပြုရန်" and "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ". I've confirmed that these field types are only included if the section text accurately supports them. Specifically, I'm checking the presence of a hands-on action within the "Creating a new project" section which justifies a "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" inclusion.


**Confirming Section Inclusion**

I'm now certain about all sections requiring callouts. The updated criteria involve exploring a `/app` directory, and inspecting `next.config.ts`. The focus is on ensuring hands-on sections and explaining key concepts, with the aim to provide a solid, hands-on introduction. I am very confident now.


**Refining Translations Now**

I'm now carefully reviewing and revising the Burmese translations, paying particular attention to the "သတိပြုရန်" and "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" sections. I am verifying that these are accurately included only where the English text appropriately supports them, focusing on the quality of the translation and its adherence to the content.


**Prioritizing Content Specificity**

I'm now focusing on the critical rule: strict adherence to Chapter 1's content. I'm carefully reviewing all existing facts to ensure I'm not inadvertently introducing external information. I'm omitting any external data (including versions or implementation details) not explicitly within the chapter's scope, unless prefixed with `[ဖိုင်ပြင်ပ]`. I am focusing especially on the use of `pnpm` and its features. I'm ensuring everything I mention remains within these constraints.


**Verifying Codeplaceholders**

I'm now laser-focused on the `@@CODE_n@@` placeholders, ensuring I don't infer commands beyond what the prose explicitly states. I'm verifying the input text only references `pnpm`, `create-next-app`, and `--example`, `nextjs-dashboard`, `pnpm i`, `pnpm dev`, `amount`, `string`, `number`. My focus is on strict adherence to the provided facts, and avoiding unmentioned version details or code.


**Confirming Factual Precision**

I'm now completely satisfied with factual accuracy and adherence. I'm checking that references to code snippets are strictly what's found in Chapter 1. I'm confirming 100% fidelity with the facts, avoiding any hallucinations. I'm meticulously focusing on the use of `pnpm` and related commands only as described in the chapter. I'm verifying the placeholders ensure this.


**Crafting Callout 1 Now**

I'm now carefully crafting the content for callout 1, focusing on its `teaching` field. I'm making sure to start with a concise statement introducing the use of `pnpm` and `create-next-app` as core setup tools. The goal is to provide a brief, actionable overview for creating a new Next.js project.


**Refining Burmese Translation**

I'm now refining the Burmese translation. I'm focusing on ensuring accuracy and clarity while reflecting the original meaning of the English content. I'm making sure to match the original text as closely as possible, whilst keeping it readable. I am focusing on ensuring an effective translation.


**Translating Callout Content**

I'm now carefully translating the teaching field of callout 1 into Burmese. I'm focusing on accurately conveying the benefits of `pnpm` and the purpose of the `--example` flag in a clear and concise manner, maintaining accuracy and readability in the final output. The key is in effective translation.


**Translating Chapter Content**

I am now translating the content in Callout 1, focusing on conveying the information from the English sections into Burmese and also providing effective daily life analogies, ensuring accuracy and clarity. I am giving it special attention as the content is being translated.


**Translating Concepts Clearly**

I'm now carefully translating the concept of a pre-built codebase, which is analogous to ordering a house with a pre-existing structure instead of gathering all the materials and starting from the foundation. The key is clearly translating and conveying the function of `pnpm`.


**Translating Analogy Effectively**

I'm now focused on the effective translation of the analogy regarding the pre-built codebase, aiming for clarity in Burmese. I'm carefully translating the function of `pnpm` while maintaining accuracy and readability. The goal is to make sure it's easy to grasp.


**Refining Callout Question**

I'm now refining the question within the callout to ensure it aligns with the chapter's content without introducing external concepts. I'm carefully reviewing the wording to clarify the purpose of the `--example` flag in the context of the provided codebase. This will strengthen clarity.


**Refining Callout Translations**

I'm now meticulously refining the Burmese translation for callout 2, making sure that each field is accurately conveyed and culturally appropriate. I'm focusing on ensuring clarity, particularly for technical terms like "codebase" and "directory," translating "codebase" as `code အားလုံး` while keeping the context of the analogy clear. I'm also confirming the inclusion of the 'after' comment to ensure that the translation will be properly placed.


**Translating Codebase Exploration**

I'm now focused on the effective translation of the codebase exploration section. I'm carefully translating the concepts of using a pre-built codebase and navigating the project directory. The goal is clear Burmese with an effective analogy for an "existing structure". I am making sure the translation will be easy to grasp.


**Translating Analogies Concisely**

I am now translating the analogy explaining the pre-built codebase, emphasizing the efficiency of not writing all code from scratch. The aim is a clear and effective Burmese translation with an easy-to-understand analogy that translates well.


**Translating Concise Analogy**

I am now translating the analogy of a pre-built structure, linking it to the codebase's directory exploration. I'm focusing on providing an actionable Burmese translation for the initial `cd` command. I'm aiming for clarity in describing the process of navigating the directory.


**Refining Analogies in Burmese**

I'm translating the daily-life analogy in Chapter 1 to help readers understand the codebase. It's like checking which pots and pans are in the kitchen before starting to cook new dishes. The 'Note' section ensures new coders don't feel discouraged initially.


**Refining Question and Analogy**

I am now carefully refining the callout question, ensuring that it is clear and relevant within the Burmese translation. I'm making sure the analogy accurately conveys the benefits of a pre-built codebase in a relatable manner. The question should be easy to understand.


**Confirming Diagram Integration**

I'm now fully committed to integrating the Mermaid flowchart into callout 3, focusing on its accurate and concise translation into Burmese, reflecting the structure from Chapter 1. I'm carefully translating the English to ensure it's easy to grasp. The goal is to accurately translate and implement the `flowchart LR` for the folder structure and labels, ensuring they're properly represented in Burmese.


**Translating File Structure**

I am now translating the file structure concepts. I'm carefully translating how files are organized within the `nextjs-dashboard` project, especially the `/app` folder for core application code, `/public` for static assets, and the root for project configuration. I'm focusing on ensuring accuracy in the Burmese translation.


**Translating Section Concepts**

I'm now carefully translating the "Folder structure" section and its key concepts into Burmese. I'm focusing on accurately translating file organizations within the `nextjs-dashboard` project, especially the `/app` folder for core application code, and `/public` folder for static assets. I'm ensuring accuracy.


**Translating Content Now**

I'm now deeply involved in translating core concepts from the `/app/lib`, `/app/ui`, and `/public` directories, as well as config files into Burmese, focusing on accuracy and clarity for each file structure and function. I'm focusing on preserving their meaning.


**Translating Diagrams Now**

I'm now carefully translating and integrating the Mermaid flowchart, ensuring the Burmese translations accurately represent the folder structure and labels within the diagram, including the daily life analogy. I'm focusing on the diagram's accurate translation.



**Translating Directory Structures**

I'm now carefully translating and integrating analogies to explain how the file structure within the project relates to concepts from daily life, such as storage and organization. I'm focusing on ensuring this analogy is clear in Burmese. I'm also ensuring the translations match the underlying meaning of each file's usage.


**Refining Analogy Clarity**

I'm now clarifying the Burmese translation of the "kitchen pots" analogy for the folder structure. I'm making it easier to relate the `app` folder to everyday kitchen organization. I'm also preparing for the quiz, ensuring questions target core concepts.


**Translating Mock Data Concept**

I am now carefully translating the concept of placeholder data and its use with mock APIs, JSON, and JavaScript objects into Burmese, especially within the context of UI development. I'm focusing on making the concept clear and accessible to the reader.



**Translating Callout Content**

I am now carefully translating the content for the mock API callout, focusing on conveying the necessity of placeholder data for UI testing and database seeding in Burmese. I'm ensuring the translation remains accurate and easy to understand.


**Refining Burmese Translations**

I am now meticulously refining the Burmese translations for the mock API callout, ensuring that all concepts, including the data structures (`Array/Object`), the analogy with database tables, and the process of data seeding, are clearly and accurately conveyed.


**Refining Factual Accuracy**

I'm now meticulously reviewing the Burmese translations again, particularly focusing on the "mock API" and "placeholder data" sections, after making a key catch. I'm verifying all translations align with the provided facts and strictly avoid any inferred or hidden data, particularly concerning field names. I'm ensuring all is fully compliant.


**Refining Analogies Further**

I'm now refining the Burmese translations for analogies, ensuring they resonate with the target audience. The "mock API" translation needs improvement to connect it to daily life; hence, I will make the analogy more clearly relate the mock API with test dishes.


**Refining Quiz Relevance**

I'm now carefully crafting the quiz questions to target the core concepts from the chapter without introducing extraneous knowledge. I'm focusing on their relevance to the material, making sure each question assesses understanding of the "mock API," "placeholder data," TypeScript, and its features. I'm focusing on the quiz relevance.


**Refining Data Type Translations**

I am now translating the concepts around TypeScript and data type definitions, focusing on clear Burmese explanations for `.ts/.tsx` extensions and type safety, especially within `/app/lib/definitions.ts`. I am currently focusing on the concept of preventing incorrect data formats.


**Translating Type Safety**

I'm now translating the concept of TypeScript type safety in Burmese, explaining how it prevents errors in components or databases, especially from issues with incorrect data entry. I'm focusing on clearly conveying the benefits of early error detection and code editor support.



**Translating Type Safety**

I'm now clarifying the Burmese translation of TypeScript's type safety benefits, explaining how it prevents errors from incorrect data types like sending a `string` where a `number` is expected, also incorporating how Next.js automatically sets up TypeScript. I am focused on the concepts here.


**Refining Analogies Further**

I'm now deep in the process of refining the "kitchen pots" analogy for folder structure clarity, ensuring the Burmese translation provides an easily relatable concept. The existing "Note" will be translated and integrated as a way to engage with the concepts. I am focused on the translation of `ဖိုင်တည်ဆောက်ပုံ` to enhance clarity.


**Refining Code Snippets**

I'm now integrating the TypeScript code snippets as needed within the lesson, including the provided practice prompt. I'm also including the check question and answer.



**Refining Development Server Translation**

I'm now meticulously translating the "Running the development server" callout. I'm focusing on accurately translating commands like `pnpm i` and `pnpm dev` into Burmese, ensuring the explanation of the development server's function and the `localhost:3000` port is clear and concise. The goal is to provide a complete understanding of the topic.


**Refining Output Structure**

I'm now carefully translating the concept and also revising the daily life analogies, ensuring they resonate with the target audience. I've focused on creating a concise and accurate Burmese translation of the introductory section, and I am now refining the `teach` section, ensuring effective translation.


**Refining Server and Analogy**

I'm translating the development server commands, ensuring a clear analogy to daily life. I'm focusing on "pnpm i" installing packages like a kitchen setup, and "pnpm dev" running a server, akin to a chef starting a meal, using localhost:3000 as the serving location. The goal is to clarify the topic for the readers.


**Finalizing Analogies Now**

My current focus is crafting and refining daily-life analogies in Burmese to effectively explain the development server setup. I am incorporating the car analogy to explain commands like `pnpm i` as filling fuel and `pnpm dev` as starting the engine. I'm also ensuring the clarification regarding the unstyled home page is clear. I'm focused on clarity in the translation.


**Refining Analogies Integration**

I'm now integrating the final analogies. I'm focusing on ensuring clear and relatable Burmese translations for the "kitchen pots," "test dishes," and "car engine" analogies within Chapter 1. I'm ensuring they integrate the `Note` and quiz questions, creating an overall comprehensive learning experience.


**Refining Server and Analogy**

I am now meticulously refining the Burmese analogies to relate to server commands, ensuring clarity. I'm carefully connecting `pnpm i` to setting up a kitchen, while `pnpm dev` is the chef starting a meal, using localhost:3000 as the serving location.

**Verifying After Comment Placement**

I'm now cross-referencing all English headings in Chapter 1 with their corresponding `<!-- AFTER: ... -->` comment formats. I'm verifying the placement of each comment, especially `<!-- AFTER: Exploring the project -->`, confirming it is correctly placed at the end of its section, before the following heading.


**Refining Codeblock Placement**

I'm now making final adjustments, including integrating the Mermaid flowchart directly after the numbered list in the "ဘယ်လို အလုပ်လုပ်သလဲ" section within the Obsidian callout. Also, I'm checking the external rule, confirming all external information, such as the `pnpm` versions, is accurately flagged with the `[ဖိုင်ပြင်ပ]` prefix.


**Refining Analogies Integration**

I'm now integrating the final analogies, focusing on clear and relatable Burmese translations for "kitchen pots," "test dishes," and "car engine" within Chapter 1, and the correct placement of each. I am ensuring that I have everything correct.



**Finalizing Analogies Now**

I'm translating development server commands into Burmese with a kitchen analogy: `pnpm i` as setting up the kitchen and `pnpm dev` as the chef starting a meal served at localhost:3000.


**Refining Language Accuracy**

I'm now meticulously reviewing the Burmese translations for both accuracy and adherence to the original English text. I'm focusing on ensuring consistent terminology and a natural flow, with an emphasis on strict compliance with the provided content. My focus is on achieving a smooth and accessible final product.


**Verifying Format Compliance**

I am now thoroughly checking the output format, particularly ensuring all callouts strictly adhere to the `> ` prefix for each line, and using `> > ` for nested callouts. I'm checking for compliance with inline code formatting, emoji usage (only 📘 and 🧪), paragraph length and that each paragraph has sufficient content. Also I am verifying all analogies are from everyday life.



**Refining Data Alignment**

I'm now deep in the process of ensuring perfect alignment between the Burmese translations and the corresponding English sections. I'm paying particular attention to the use of "သတိပြုရန်" and "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ," confirming their inclusion only when the section's content fully supports them. My objective is to maintain a seamless and accurate final product.

## AI Studio

````markdown
<!-- AFTER: Creating a new project -->
> [!teaching] 📘 Project အသစ်တစ်ခု ဖန်တီးခြင်း
> **အဓိကအချက်:** ဒီအဆင့်မှာတော့ Next.js project အသစ်တစ်ခုကို စတင်တည်ဆောက်နိုင်ဖို့ package manager ဖြစ်တဲ့ `pnpm` ကို ပြင်ဆင်ပြီး `create-next-app` tool ကနေတစ်ဆင့် သင်ခန်းစာအတွက် အဆင်သင့်ပြုလုပ်ထားတဲ့ starter example project ကို ဆွဲယူဖန်တီးလိုက်တာ ဖြစ်ပါတယ်။ ဒီလိုလုပ်လိုက်တဲ့အတွက် လိုအပ်တဲ့ project ဖွဲ့စည်းပုံတွေကို ကိုယ်တိုင် အစကနေ တစ်ခုချင်း လိုက်တည်ဆောက်စရာ မလိုဘဲ တစ်ခါတည်း ရရှိသွားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Next.js application တစ်ခုကို စတင်ဖန်တီးတဲ့အခါ package တွေကို စီမံခန့်ခွဲပေးမယ့် package manager တစ်ခု မရှိမဖြစ် လိုအပ်ပါတယ်။ `pnpm` က `npm` ဒါမှမဟုတ် `yarn` တို့ထက် ပိုမြန်ပြီး ပိုထိရောက်တာကြောင့် project ထဲက package တွေကို install လုပ်တဲ့အခါ အချိန်ကုန်သက်သာပြီး ထိထိရောက်ရောက် လုပ်ဆောင်နိုင်ပါတယ်။ ဒါ့အပြင် `--example` flag နဲ့ starter example ကို တွဲသုံးပေးတာက ဒီသင်ခန်းစာမှာ လိုအပ်တဲ့ အခြေခံ code တွေကို အဆင်သင့် ရယူပြီး Next.js သဘောတရားတွေကို ချက်ချင်း စတင်လေ့လာနိုင်ဖို့ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. ပထမဆုံး `pnpm` ကို စက်ထဲမှာ install မလုပ်ရသေးဘူးဆိုရင် terminal ထဲမှာ global အနေနဲ့ install လုပ်တဲ့ command ကို အရင် run ရပါတယ်။ `[ဖိုင်ပြင်ပ]` Global အနေနဲ့ install လုပ်ထားတဲ့အတွက် စက်ထဲက ဘယ် folder ထဲကနေမဆို `pnpm` ကို ခေါ်သုံးနိုင်သွားပါတယ်။
> 2. ဒုတိယအဆင့်အနေနဲ့ terminal ကို ဖွင့်ပြီး ကိုယ့် project ကို သိမ်းထားချင်တဲ့ folder ထဲကို `cd` command သုံးပြီး ဝင်ရပါတယ်။
> 3. နောက်ဆုံးမှာ `create-next-app` CLI tool ကို `--example` flag နဲ့ တွဲခေါ်တဲ့ command ကို run လိုက်တဲ့အခါ အဲဒီ tool က သင်ခန်းစာရဲ့ starter example ကနေ Next.js application ကို ကိုယ့်စက်ထဲ အလိုအလျောက် တည်ဆောက်ပေးသွားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်အသစ်တစ်လုံး ဆောက်တဲ့အခါ အုတ်၊ သဲ၊ ဘိလပ်မြေတွေကို တစ်ခုချင်း ကိုယ်တိုင် လိုက်ရှာစုဆောင်းပြီး အုတ်မြစ်ကနေ ပြန်စမယ့်အစား အခြေခံအဆောက်အအုံနဲ့ အခန်းဖွဲ့စည်းပုံ ကြိုတင်ပြီးစီးနေတဲ့ အိမ်တစ်လုံးကို မှာယူလိုက်တာနဲ့ တူပါတယ်။ `pnpm` ကတော့ ဆောက်လုပ်ရေးပစ္စည်းတွေကို တခြားအဖွဲ့တွေထက် ပိုမြန်မြန်နဲ့ ထိထိရောက်ရောက် ပို့ဆောင်ပေးတဲ့ ပစ္စည်းပို့ဝန်ဆောင်မှုလိုမျိုး အလုပ်လုပ်ပေးတာပါ။
>
> **သတိပြုရန်:** `create-next-app` command ကို မ run ခင် terminal ထဲမှာ ကိုယ်တကယ် project သိမ်းထားချင်တဲ့ folder ထဲကို `cd` နဲ့ အရင်ရောက်နေဖို့ သတိထားပါ။ မဟုတ်ရင် မထင်မှတ်ထားတဲ့ တခြား folder ထဲမှာ project folder အသစ် သွားရောက်ဖန်တီးမိတတ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ကိုယ့်စက်ထဲမှာ `pnpm` မရှိသေးရင် အပေါ်က ပထမဆုံး terminal command ကို run ပြီး global အနေနဲ့ install လုပ်ပါ။ ပြီးရင် project ထားမယ့် folder ထဲကို `cd` နဲ့ ဝင်ပြီး ဒုတိယ command ကို run ကာ project အသစ်ကို ဖန်တီးကြည့်ပါ။
>
> > [!question]- ဒီသင်ခန်းစာမှာ `create-next-app` ကို run တဲ့အခါ `--example` flag ကို ဘာကြောင့် ထည့်သုံးရတာလဲ။
> > **အဖြေ:** ဒီသင်ခန်းစာအတွက် ကြိုတင်ပြင်ဆင်ထားတဲ့ starter example ကို အသုံးပြုပြီး Next.js application ကို တည်ဆောက်ပေးဖို့အတွက် `--example` flag ကို ထည့်သုံးရတာ ဖြစ်ပါတယ်။

<!-- AFTER: Exploring the project -->
> [!teaching] 📘 Project ကို လေ့လာကြည့်ခြင်း
> **အဓိကအချက်:** ဒီသင်ခန်းစာဟာ code အားလုံးကို အစကနေ ရေးခိုင်းတဲ့ tutorial ပုံစံမျိုး မဟုတ်ဘဲ code အများစုကို ကြိုတင်ရေးသားပေးထားတဲ့ codebase တစ်ခုပေါ်ကနေ စတင်သင်ယူရမှာ ဖြစ်ပါတယ်။ ဒါကြောင့် installation ပြီးတဲ့အခါ code editor ထဲမှာ project ကို ဖွင့်ပြီး `nextjs-dashboard` folder ထဲကို ဝင်ရောက်ကာ ရှိပြီးသား ဖိုင်တွေနဲ့ ဖွဲ့စည်းပုံကို အရင်ဆုံး လေ့လာကြည့်ရှုဖို့ လိုအပ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** လက်တွေ့လုပ်ငန်းခွင်က development မှာ developer တွေဟာ အရာအားလုံးကို အစကနေ စရေးရတာထက် ရှိပြီးသား codebase တွေထဲမှာ ဝင်ရောက်အလုပ်လုပ်ရလေ့ ရှိပါတယ်။ ဒါ့အပြင် application code တစ်ခုလုံးကို အစအဆုံး ရေးနေရမယ်ဆိုရင် အချိန်အများကြီး ကုန်သွားနိုင်တာမို့ အခုလို အခြေခံ code တွေ ကြိုပေးထားခြင်းအားဖြင့် Next.js ရဲ့ အဓိက feature တွေကို သင်ယူတဲ့အပေါ်မှာပဲ အပြည့်အဝ အာရုံစိုက်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `create-next-app` နဲ့ installation လုပ်ပြီးတဲ့နောက် ကိုယ်သုံးနေကျ code editor ကို ဖွင့်ပြီး ဖန်တီးလိုက်တဲ့ project ကို ဖွင့်ပါ။
> 2. Terminal ထဲမှာလည်း `nextjs-dashboard` folder ထဲကို ဝင်ရောက်တဲ့ command ကို run ပြီး အဲဒီ project directory ထဲမှာ အလုပ်လုပ်ဖို့ အသင့်ပြင်ထားပါ။
> 3. ပြီးတဲ့အခါ အထဲမှာ ပါဝင်တဲ့ folder တွေနဲ့ ဖိုင်တွေကို တစ်ချက် ဝင်ကြည့်ပြီး ဘယ်နေရာမှာ ဘာတွေရှိလဲဆိုတာ အကြမ်းဖျင်း ရင်းနှီးအောင် လုပ်ထားပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်အသစ်တစ်ခုမှာ စားဖိုမှူးအဖြစ် စတင်အလုပ်ဝင်ရသလိုပါပဲ။ မီးဖိုချောင်တစ်ခုလုံးကို ကိုယ်တိုင် အစကနေ တည်ဆောက်စရာ မလိုဘဲ အသင့်ပြင်ဆင်ထားပြီးသား မီးဖိုချောင်ထဲကို ဝင်ပြီး ဘယ်အိုးခွက်က ဘယ်စင်မှာရှိလဲ၊ ဘယ်ဟင်းချက်ပစ္စည်းက ဘယ်ဗီရိုထဲမှာလဲဆိုတာ အရင်လိုက်ကြည့်မှတ်သားပြီးမှ ဟင်းအသစ်တွေ စချက်ရတာနဲ့ တူပါတယ်။
>
> **သတိပြုရန်:** Project ကို စဖွင့်ကြည့်ချိန်မှာ ဖိုင်တွေထဲက code တွေ ဘာလုပ်နေသလဲဆိုတာ အားလုံး ချက်ချင်း နားမလည်သေးရင် စိတ်ပူစရာ မလိုပါဘူး။ သင်ခန်းစာတစ်လျှောက် ဆက်လေ့လာရင်းနဲ့ တဖြည်းဖြည်း နားလည်လာမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Terminal မှာ `nextjs-dashboard` folder ထဲကို ဝင်တဲ့ command ကို run ပြီး ကိုယ့် code editor ထဲမှာ project ကို ဖွင့်ကြည့်ပါ။
>
> > [!question]- ဒီသင်ခန်းစာမှာ code တွေအားလုံးကို အစကနေ မရေးခိုင်းဘဲ ဘာကြောင့် ကြိုတင်ရေးပေးထားတာလဲ။
> > **အဖြေ:** လက်တွေ့လုပ်ငန်းခွင်မှာ ရှိပြီးသား codebase တွေနဲ့ အလုပ်လုပ်ရတဲ့ ပုံစံကို ထင်ဟပ်စေဖို့နဲ့ application code အားလုံးကို လိုက်ရေးနေစရာ မလိုဘဲ Next.js ရဲ့ အဓိက feature တွေကို လေ့လာတဲ့အပေါ်မှာပဲ အာရုံစိုက်နိုင်စေဖို့ ဖြစ်ပါတယ်။

<!-- AFTER: Folder structure -->
> [!teaching] 📘 Folder ဖွဲ့စည်းပုံ
> **အဓိကအချက်:** `nextjs-dashboard` project ထဲမှာ ဖိုင်တွေကို တာဝန်အလိုက် သီးခြား folder တွေ ခွဲခြားစုစည်းထားပါတယ်။ Application ရဲ့ အဓိက code တွေကို `/app` folder ထဲမှာ ထားရှိပြီး ပုံတွေလို static asset တွေကို `/public` ထဲမှာ ထားကာ project တစ်ခုလုံးဆိုင်ရာ config ဖိုင်တွေကိုတော့ application ရဲ့ root နေရာမှာ ထားရှိပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Project တစ်ခု ကြီးမားလာတာနဲ့အမျှ route တွေ၊ UI component တွေ၊ data fetching function တွေနဲ့ ပုံတွေအားလုံးကို တစ်နေရာတည်းမှာ ရောထွေးထားမယ်ဆိုရင် code ရှာဖွေပြင်ဆင်ရတာ ခက်ခဲသွားပါလိမ့်မယ်။ အခုလို တာဝန်အလိုက် folder ခွဲခြားထားခြင်းအားဖြင့် UI ပြင်ချင်ရင် `/app/ui`၊ function ရှာချင်ရင် `/app/lib` ဆိုပြီး လိုအပ်တဲ့ ဖိုင်ကို ချက်ချင်း ရှာတွေ့နိုင်သလို စနစ်တကျလည်း ရှိစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. **`/app`**: Application အတွက် route တွေ၊ component တွေနဲ့ logic တွေအားလုံး စုစည်းထားတဲ့ အဓိက folder ဖြစ်ပြီး ဒီသင်ခန်းစာတစ်လျှောက် အများဆုံး ဝင်ရောက်အလုပ်လုပ်ရမယ့် နေရာပါ။
> 2. **`/app/lib`**: Application တစ်ခုလုံးမှာ ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေကို သိမ်းဆည်းထားပါတယ်။
> 3. **`/app/ui`**: Card တွေ၊ table တွေနဲ့ form တွေလို UI component တွေအားလုံးကို ထည့်ထားတဲ့ နေရာဖြစ်ပြီး အချိန်ကုန်သက်သာအောင် styling ကို ကြိုတင်ထည့်သွင်းပေးထားပြီးသား ဖြစ်ပါတယ်။
> 4. **`/public`**: ပုံတွေလိုမျိုး application အတွက် static asset တွေကို သိမ်းဆည်းထားပါတယ်။
> 5. **Config ဖိုင်များ**: `next.config.ts` လို config ဖိုင်တွေဟာ application ရဲ့ root နေရာမှာ ရှိနေပြီး `create-next-app` နဲ့ project စတင်ကတည်းက အလိုအလျောက် ဖန်တီးပြင်ဆင်ပေးထားတာ ဖြစ်ပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["nextjs-dashboard"] --> B["/app (Routes, Components, Logic)"]
>     B --> C["/app/lib (Utility & Data Fetching)"]
>     B --> D["/app/ui (UI Components)"]
>     A --> E["/public (Static Assets)"]
>     A --> F["Config Files (next.config.ts)"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုံးခန်းတစ်ခုထဲက စာရွက်စာတမ်း ဗီရိုတွေ စီထားပုံနဲ့ တူပါတယ်။ အလုပ်လုပ်တဲ့ စာရွက်စာတမ်းတွေကို အဓိကဗီရို (`/app`) ထဲမှာ ထည့်ပြီး အဲဒီထဲမှာမှ လုပ်ငန်းသုံး တွက်ချက်မှုဖိုင်တွဲ (`/app/lib`) နဲ့ ပုံစံဒီဇိုင်းဖိုင်တွဲ (`/app/ui`) ဆိုပြီး အံဆွဲခွဲထားပါတယ်။ ကုမ္ပဏီတံဆိပ်နဲ့ ဓာတ်ပုံတွေကိုတော့ ပစ္စည်းသိုလှောင်ခန်း (`/public`) ထဲမှာ ထားပြီး ရုံးစည်းမျဉ်းစာအုပ်တွေ (`next.config.ts`) ကိုတော့ အဝင်ဝ စားပွဲပေါ်မှာ တင်ထားသလိုမျိုးပါပဲ။
>
> **သတိပြုရန်:** Root နေရာမှာ တွေ့ရတဲ့ `next.config.ts` လို config ဖိုင်တွေကို ဒီသင်ခန်းစာထဲမှာ ကိုယ်တိုင် ဝင်ရောက်ပြင်ဆင်ဖို့ မလိုအပ်ပါဘူး။ အစကတည်းက ကြိုတင် configure လုပ်ပေးထားပြီးသား ဖြစ်တာကြောင့် မလိုအပ်ဘဲ မပြင်မိအောင် သတိထားပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Code editor ထဲက `/app/ui` နဲ့ `/app/lib` folder တွေကို ဖွင့်ပြီး အထဲမှာ ဘယ်လိုဖိုင်တွေ ကြိုတင်ထည့်ပေးထားလဲဆိုတာ တစ်ချက် လိုက်ကြည့်ပါ။
>
> > [!question]- Utility function တွေနဲ့ data fetching function တွေကို ဘယ် folder ထဲမှာ သိမ်းဆည်းထားသလဲ။
> > **အဖြေ:** Application ထဲမှာ ပြန်လည်အသုံးပြုနိုင်တဲ့ utility function တွေနဲ့ data fetching function တွေကို `/app/lib` folder ထဲမှာ သိမ်းဆည်းထားပါတယ်။

<!-- AFTER: Placeholder data -->
> [!teaching] 📘 ယာယီအစားထိုး Data
> **အဓိကအချက်:** User interface တွေကို တည်ဆောက်တဲ့အခါ database ဒါမှမဟုတ် API မရရှိနိုင်သေးတဲ့ အချိန်မှာ JSON format၊ JavaScript object တွေ ဒါမှမဟုတ် mockAPI လို 3rd party service တွေကနေ ယာယီအစားထိုး data တွေကို သုံးနိုင်ပါတယ်။ ဒီ project မှာတော့ `app/lib/placeholder-data.ts` ဖိုင်ထဲမှာ JavaScript object တွေအဖြစ် ယာယီအစားထိုး data တွေကို ကြိုတင်ထည့်သွင်းပေးထားပြီး အဲဒီ object တစ်ခုစီက database ထဲက table တစ်ခုစီကို ကိုယ်စားပြုပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** တကယ့် database မချိတ်ဆက်နိုင်သေးခင်မှာ UI component တွေကို ဖန်တီးစမ်းသပ်နိုင်ဖို့ ယာယီအစားထိုး data တွေ ရှိနေတာက အများကြီး အထောက်အကူ ဖြစ်စေပါတယ်။ ဒါ့အပြင် နောက်အခန်းဖြစ်တဲ့ database တည်ဆောက်ပြင်ဆင်တဲ့ အပိုင်းကို ရောက်တဲ့အခါ database ထဲကို ကနဦး data တွေ ထည့်သွင်း (seed) ဖို့အတွက်လည်း ဒီ data တွေကိုပဲ ပြန်အသုံးပြုရမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Database ဒါမှမဟုတ် API အဆင်သင့် မဖြစ်သေးချိန်မှာ JSON format၊ JavaScript object ဒါမှမဟုတ် mockAPI လို 3rd party service တစ်ခုခုကနေ ယာယီအစားထိုး data ကို ရယူသုံးစွဲနိုင်ပါတယ်။
> 2. ဒီ project ထဲက `app/lib/placeholder-data.ts` ဖိုင်မှာတော့ database ထဲက table တစ်ခုချင်းစီကို ကိုယ်စားပြုတဲ့ JavaScript object တွေ (ဥပမာ ငွေတောင်းခံလွှာ table အတွက် data တွေ) ကို ကြိုတင်ထည့်ပေးထားပါတယ်။
> 3. နောက်ပိုင်း database ချိတ်ဆက်ပြင်ဆင်တဲ့ အခန်းကို ရောက်တဲ့အခါ ဒီဖိုင်ထဲက data တွေကို ယူပြီး database ကို seed လုပ် (ကနဦး data ဖြည့်သွင်း) သွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင် မဖွင့်ခင် မီနူးစာအုပ် ဒီဇိုင်းဆွဲတဲ့အခါ တကယ့်ဟင်းပွဲတွေ မချက်ရသေးပေမယ့် စာအုပ်ထဲမှာ နေရာချကြည့်နိုင်ဖို့ စက္ကူပေါ်မှာ နမူနာ ဟင်းပွဲနာမည်တွေနဲ့ ဈေးနှုန်းအတုတွေ ကြိုရေးထည့်ပြီး စမ်းကြည့်တာနဲ့ တူပါတယ်။ နောက်တကယ် ဆိုင်ဖွင့်ဖို့ မီးဖိုချောင် အသင့်ဖြစ်တဲ့အခါကျမှ အဲဒီနမူနာစာရင်းအတိုင်း တကယ့်ပစ္စည်းအစစ်တွေ ဖြည့်သွင်းလိုက်တာမျိုးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Code editor ထဲမှာ `/app/lib/placeholder-data.ts` ဖိုင်ကို ဖွင့်ပြီး ငွေတောင်းခံလွှာ table နဲ့ တခြား table တွေအတွက် JavaScript object တွေကို ဘယ်လို ဖွဲ့စည်းထားသလဲဆိုတာ ဝင်ရောက်ကြည့်ရှုပါ။
>
> > [!question]- `app/lib/placeholder-data.ts` ထဲက ယာယီအစားထိုး data တွေကို database တည်ဆောက်ပြင်ဆင်တဲ့ အခန်းမှာ ဘယ်နေရာမှာ ပြန်အသုံးပြုမှာလဲ။
> > **အဖြေ:** Database ထဲကို ကနဦး data အချို့ ထည့်သွင်းဖို့ (seed လုပ်ဖို့) အတွက် ပြန်လည်အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။

<!-- AFTER: TypeScript -->
> [!teaching] 📘 TypeScript
> **အဓိကအချက်:** ဒီ project ထဲက ဖိုင်အများစုမှာ `.ts` ဒါမှမဟုတ် `.tsx` နောက်ဆက်တွေ ပါဝင်နေတာဟာ ခေတ်သစ် web နယ်ပယ်အခြေအနေနဲ့အညီ TypeScript ကို အသုံးပြုရေးသားထားလို့ ဖြစ်ပါတယ်။ `/app/lib/definitions.ts` ဖိုင်ထဲမှာ database ကနေ ပြန်လာမယ့် data တွေရဲ့ type တွေကို ကြိုတင်သတ်မှတ်ထားခြင်းအားဖြင့် မှားယွင်းတဲ့ data format တွေ မထည့်မိအောင် ကာကွယ်ပေးပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Type သတ်မှတ်ချက် မရှိဘူးဆိုရင် ဥပမာ ငွေတောင်းခံလွှာ `amount` နေရာမှာ `number` ထည့်ရမယ့်အစား `string` ကို မတော်တဆ မှားထည့်မိပြီး component တွေ ဒါမှမဟုတ် database မှာ ပြဿနာတက်နိုင်ပါတယ်။ TypeScript ကို သုံးခြင်းအားဖြင့် အဲဒီလို အမှားတွေကို ကြိုတင်ကာကွယ်နိုင်သလို code editor ထဲမှာ auto-completion နဲ့ type-safety အထောက်အပံ့တွေကိုပါ ရရှိနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/lib/definitions.ts` ဖိုင်ထဲမှာ ငွေတောင်းခံလွှာ table လိုမျိုး database table တွေကနေ ပြန်ပေးမယ့် data ရဲ့ type တွေကို ကိုယ်တိုင် သတ်မှတ်ပေးထားပါတယ်။
> 2. Component တွေ ဒါမှမဟုတ် database ဆီကို data ပို့တဲ့အခါ သတ်မှတ်ထားတဲ့ type နဲ့ မကိုက်ညီတဲ့ format မှားမပို့မိအောင် TypeScript က စစ်ဆေးထိန်းသိမ်းပေးပါတယ်။
> 3. Next.js က project မှာ TypeScript သုံးထားတာကို အလိုအလျောက် သိရှိပြီး လိုအပ်တဲ့ package တွေ၊ configuration တွေနဲ့ code editor အတွက် TypeScript plugin တစ်ခုကိုပါ အဆင်သင့် install လုပ်ပေးပါတယ်။
> 4. ပိုကောင်းတဲ့ type-safety လိုချင်တဲ့ TypeScript developer တွေအတွက်ဆိုရင် database schema အပေါ် မူတည်ပြီး type တွေကို အလိုအလျောက် ထုတ်ပေးတဲ့ Prisma ဒါမှမဟုတ် Drizzle တို့ကို သုံးဖို့ အကြံပြုထားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာတိုက်ကနေ ပါဆယ်ပို့တဲ့အခါ ပုံစံခွက်ထဲမှာ "ဖုန်းနံပါတ်" နေရာမှာ ဂဏန်းပဲ ရေးရမယ်၊ "အမည်" နေရာမှာ စာသားပဲ ရေးရမယ်လို့ စည်းကမ်းသတ်မှတ်ထားသလိုပါပဲ။ စာရေးသူက ဖုန်းနံပါတ်အကွက်ထဲ စာသားမှားရေးမိရင် ပို့ဆောင်ရေးကောင်တာက လက်မခံခင် ချက်ချင်း ထောက်ပြပေးတာကြောင့် ပစ္စည်းပို့တဲ့အခါ အမှားအယွင်း မဖြစ်တော့ပါဘူး။
>
> **သတိပြုရန်:** TypeScript ကို အရင်က မသိသေးရင်လည်း စိတ်ပူစရာ မလိုပါဘူး။ သင်ခန်းစာထဲမှာ လိုအပ်တဲ့အခါတိုင်း TypeScript code snippet တွေကို အသင့်ထည့်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/lib/definitions.ts` ဖိုင်ကို ဖွင့်ကြည့်ပြီး ငွေတောင်းခံလွှာ table အတွက် type တွေကို ဘယ်လို သတ်မှတ်ရေးသားထားသလဲဆိုတာ လေ့လာကြည့်ပါ။
>
> > [!question]- Project ထဲမှာ TypeScript ကို သုံးထားခြင်းက ဘယ်လိုအမှားမျိုးကို ကာကွယ်ပေးနိုင်သလဲ။
> > **အဖြေ:** Component တွေ ဒါမှမဟုတ် database ဆီကို ငွေတောင်းခံလွှာ `amount` ထဲ `number` အစား `string` မှားထည့်မိတာမျိုးလို မှားယွင်းတဲ့ data format တွေ မတော်တဆ မပို့မိစေဖို့ ကာကွယ်ပေးနိုင်ပါတယ်။

<!-- AFTER: Running the development server -->
> [!teaching] 📘 Development Server ကို Run ခြင်း
> **အဓိကအချက်:** Project ကို ဖန်တီးပြီးနောက် browser ပေါ်မှာ တကယ် run ကြည့်နိုင်ဖို့ `pnpm i` နဲ့ project ရဲ့ package တွေကို အရင် install လုပ်ပြီး `pnpm dev` နဲ့ Next.js development server ကို port `3000` ပေါ်မှာ စတင်ဖွင့်လှစ်ရပါတယ်။ အဲဒီနောက် browser မှာ `http://localhost:3000` ကို ဖွင့်လိုက်ရင် `'Acme'` ခေါင်းစဉ်၊ ဖော်ပြချက်စာသားနဲ့ login link ပါတဲ့ page ကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `create-next-app` နဲ့ project ကို စတင်ဖန်တီးလိုက်ပေမယ့် project အလုပ်လုပ်ဖို့ လိုအပ်တဲ့ package တွေကို စက်ထဲမှာ အရင် install လုပ်ပေးဖို့ လိုအပ်ပါတယ်။ အဲဒီနောက်မှ ကိုယ့်စက်ပေါ်မှာ စမ်းသပ်ကြည့်ရှုနိုင်မယ့် development server ကို ဖွင့်ထားမှ browser ကနေ application ရဲ့ လက်ရှိပုံစံကို ဝင်ကြည့်စစ်ဆေးနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. Terminal ထဲမှာ (`nextjs-dashboard` folder အတွင်း ရှိနေချိန်) `pnpm i` ကို run လိုက်တဲ့အခါ project အတွက် လိုအပ်တဲ့ package တွေအားလုံးကို install လုပ်ပေးပါတယ်။
> 2. Package တွေ install လုပ်ပြီးတာနဲ့ `pnpm dev` ကို ဆက် run လိုက်တဲ့အခါ Next.js development server က ကိုယ့်စက်ရဲ့ port `3000` ပေါ်မှာ စတင်အလုပ်လုပ်ပါတယ်။
> 3. Browser ကို ဖွင့်ပြီး `http://localhost:3000` လိပ်စာကို ဝင်ကြည့်လိုက်ရင် styling မထည့်ရသေးတဲ့ home page ကို မြင်တွေ့ရပြီး development server အလုပ်လုပ်နေကြောင်း အတည်ပြုနိုင်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကားအသစ်တစ်စီး ဝယ်လာပြီးနောက် စက်နှိုးမောင်းကြည့်ဖို့ ပြင်ဆင်တာနဲ့ တူပါတယ်။ ပထမဆုံး ကားထဲကို လိုအပ်တဲ့ လောင်စာဆီနဲ့ စက်ဆီတွေ (`pnpm i`) ဖြည့်ပေးရပြီး ပြီးမှ ကားသော့လှည့် စက်နှိုး (`pnpm dev`) လိုက်မှ ကားဒိုင်ခွက် (`http://localhost:3000`) ပေါ်မှာ မီးလင်းလာပြီး မောင်းလို့ရမရ စစ်ဆေးနိုင်တာ ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** `http://localhost:3000` ကို ဖွင့်ကြည့်တဲ့အခါ home page က ဘာ styling မှ မပါဘဲ ရိုးရိုးရှင်းရှင်း ပေါ်နေတာကို တွေ့ရပါလိမ့်မယ်။ ဒါဟာ error တက်နေတာ မဟုတ်ဘဲ တမင် styling မထည့်ရသေးတဲ့ ပုံစံအတိုင်း ထားရှိထားတာ ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** Terminal ထဲမှာ `pnpm i` ကို အရင် run ပါ၊ ပြီးရင် `pnpm dev` ကို run ပြီး browser မှာ `http://localhost:3000` ကို ဖွင့်ကြည့်ကာ `'Acme'` ခေါင်းစဉ်နဲ့ login link ပေါ်မပေါ် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- `http://localhost:3000` ကို ဖွင့်ကြည့်တဲ့အခါ home page မှာ ဘာကြောင့် styling မပါဘဲ ပေါ်နေတာလဲ။
> > **အဖြေ:** Error တက်နေတာ မဟုတ်ဘဲ တမင် styling မထည့်ရသေးတဲ့ ပုံစံအတိုင်း ထားရှိထားတာ ဖြစ်ပါတယ်။
````
