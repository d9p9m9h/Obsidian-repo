# 03 Next.js Course Translation and Learning Workspace

---

## You

[Attachment: _glossary.md]

MODE: TRANSLATE
CHAPTER: 03
TITLE: Optimizing Fonts and Images
SOURCE: https://nextjs.org/learn/dashboard-app/optimizing-fonts-images
PART: 1/1
GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။

System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။
Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။

=== CONTENT START ===
# Optimizing Fonts and Images

In the previous chapter, you learned how to style your Next.js application. Let's continue working on your home page by adding a custom font and a hero image.

In this chapter...

Here are the topics we'll cover

How to add custom fonts with `next/font`.

How to add images with `next/image`.

How fonts and images are optimized in Next.js.

## Why optimize fonts?

Fonts play a significant role in the design of a website, but using custom fonts in your project can affect performance if the font files need to be fetched and loaded.

[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) is a metric used by Google to evaluate the performance and user experience of a website. With fonts, layout shift happens when the browser initially renders text in a fallback or system font and then swaps it out for a custom font once it has loaded. This swap can cause the text size, spacing, or layout to change, shifting elements around it.

@@IMG_1|alt=Mock UI showing initial load of a page, followed by a layout shift as the custom font loads.@@

Next.js automatically optimizes fonts in the application when you use the `next/font` module. It downloads font files at build time and hosts them with your other static assets. This means when a user visits your application, there are no additional network requests for fonts which would impact performance.

### It’s time to take a quiz!

Test your knowledge and see what you’ve just learned.

How does Next.js optimize fonts?

A

It causes additional network requests which improve performance.

B

It disables all custom fonts.

C

It preloads all fonts at runtime.

D

It hosts font files with other static assets so that there are no additional network requests.

## Adding a primary font

Let's add a custom Google font to your application to see how this works.

In your `/app/ui` folder, create a new file called `fonts.ts`. You'll use this file to keep the fonts that will be used throughout your application.

Import the `Inter` font from the `next/font/google` module - this will be your primary font. Then, specify what [subset](https://fonts.google.com/knowledge/glossary/subsetting) you'd like to load. In this case, `'latin'`:

/app/ui/fonts.ts

@@CODE_1@@

Finally, add the font to the `<body>` element in `/app/layout.tsx`:

/app/layout.tsx

@@CODE_2@@

By adding `Inter` to the `<body>` element, the font will be applied throughout your application. Here, you're also adding the Tailwind [`antialiased`](https://tailwindcss.com/docs/font-smoothing) class which smooths out the font. It's not necessary to use this class, but it adds a nice touch.

Navigate to your browser, open dev tools and select the `body` element. You should see `Inter` and `Inter_Fallback` are now applied under styles.

## Practice: Adding a secondary font

You can also add fonts to specific elements of your application.

Now it's your turn! In your `fonts.ts` file, import a secondary font called `Lusitana` and pass it to the `<p>` element in your `/app/page.tsx` file. In addition to specifying a subset like you did before, you should also specify different font **weights**. For example, `400` (normal) and `700` (bold).

Once you're ready, expand the code snippet below to see the solution.
> **Hints:**
> 
> - If you're unsure what weight options to pass to a font, check the TypeScript errors in your code editor.
> - Visit the [Google Fonts](https://fonts.google.com/) website and search for `Lusitana` to see what options are available.
> - See the documentation for [adding multiple fonts](https://nextjs.org/docs/app/building-your-application/optimizing/fonts#using-multiple-fonts) and the [full list of options](https://nextjs.org/docs/app/api-reference/components/font#font-function-arguments).


**`[SOLUTION-START]`** 
/app/ui/fonts.ts
@@CODE_3@@
/app/page.tsx
@@CODE_4@@
**`[SOLUTION-END]`**

Finally, the `<AcmeLogo />` component also uses Lusitana. It was commented out to prevent errors, you can now uncomment it:

/app/page.tsx

@@CODE_5@@

Great, you've added two custom fonts to your application! Next, let's add a hero image to the home page.

## Why optimize images?

Next.js can serve **static assets**, like images, under the top-level [`/public`](https://nextjs.org/docs/app/building-your-application/optimizing/static-assets) folder. Files inside `/public` can be referenced in your application.

With regular HTML, you would add an image as follows:

@@CODE_6@@

However, this means you have to manually:

- Ensure your image is responsive on different screen sizes.
- Specify image sizes for different devices.
- Prevent layout shift as the images load.
- Lazy load images that are outside the user's viewport.

Image Optimization is a large topic in web development that could be considered a specialization in itself. Instead of manually implementing these optimizations, you can use the `next/image` component to automatically optimize your images.

## The `<Image>` component

The `<Image>` Component is an extension of the HTML `<img>` tag, and comes with automatic image optimization, such as:

- Preventing layout shift automatically when images are loading.
- Resizing images to avoid shipping large images to devices with a smaller viewport.
- Lazy loading images by default (images load as they enter the viewport).
- Serving images in modern formats, like [WebP](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#webp) and [AVIF](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#avif_image), when the browser supports it.

## Adding the desktop hero image

Let's use the `<Image>` component. If you look inside the `/public` folder, you'll see there are two images: `hero-desktop.png` and `hero-mobile.png`. These two images are completely different, and they'll be shown depending if the user's device is a desktop or mobile.

In your `/app/page.tsx` file, import the component from [`next/image`](https://nextjs.org/docs/api-reference/next/image). Then, add the image under the comment:

/app/page.tsx

@@CODE_7@@

Here, you're setting the `width` to `1000` and `height` to `760` pixels. It's good practice to set the `width` and `height` of your images to avoid layout shift, these should be an aspect ratio **identical** to the source image. These values are _not_ the size the image is rendered, but instead the size of the actual image file used to understand the aspect ratio.

You'll also notice the class `hidden` to remove the image from the DOM on mobile screens, and `md:block` to show the image on desktop screens.

This is what your home page should look like now:

@@IMG_2|alt=Styled home page with a custom font and hero image@@

## Practice: Adding the mobile hero image

Now it's your turn! Under the image you've just added, add another `<Image>` component for `hero-mobile.png`.

- The image should have a `width` of `560` and `height` of `620` pixels.
- It should be shown on mobile screens, and hidden on desktop - you can use dev tools to check if the desktop and mobile images are swapped correctly.

Once you're ready, expand the code snippet below to see the solution.
**`[SOLUTION-START]`** 
@@CODE_8@@
**`[SOLUTION-END]`**

Great! Your home page now has a custom font and hero images.

### It’s time to take a quiz!

Test your knowledge and see what you’ve just learned.

True or False: Images without dimensions and web fonts are common causes of layout shift.

A

True

B

False

## Recommended reading

There's a lot more to learn about these topics, including optimizing remote images and using local font files. If you'd like to dive deeper into fonts and images, see:

- [Image Optimization Docs](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Font Optimization Docs](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [Improving Web Performance with Images (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)
- [Web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
- [How Core Web Vitals Affect SEO](https://vercel.com/blog/how-core-web-vitals-affect-seo)
- [How Google handles JavaScript throughout the indexing process](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)
=== CONTENT END ===

---
## Thoughts
**Analyzing the Task Details**

I'm currently focused on dissecting the provided instructions and input details for the `TRANSLATE` mode. I've noted the specific chapter, title, and source URL, along with the implied "PART" context. My priority is understanding the scope and constraints of this translation task to ensure accurate and relevant output.


**Reviewing Translation Rules**

I've just reviewed the strict rules governing the TRANSLATE mode. I'm taking special note of the quadruple-backtick requirement and the Obsidian syntax restriction. I'm also ensuring a detailed understanding of what content should remain untouched, especially code blocks, URLs, and specific markers like `@@CODE_n@@`. The glossary is now in sight.


**Clarifying YAML and Chapter**

I'm now clarifying the YAML formatting for chapter numbers. I've confirmed that "chapter: <number>" uses "03" to match the input "CHAPTER: 03". I'm writing the YAML as `chapter: 03`, as a string. Also, I'm noting the need to translate only the alt text of images, leaving the `@@IMG_n|alt=` and trailing `@@` unchanged, and the heading format is defined.


**Verifying Myanmar Translation**

I'm now diving deeper into the Myanmar translation nuances, specifically regarding glossary terms. I'm verifying the "first occurrence" rule for glossary entries, differentiating between English and Myanmar terms, like "File" or "ဖိုင်." I'm also reviewing the quiz translation rules, remembering to exclude answers, and making sure the format for chapter headings is correct.


**Revising Glossary Focus**

I'm now revising my approach to glossary term translations, focusing on the Myanmar language specifically. The current goal is to ensure consistency and correctness. I'm focusing on the first occurrence rule and applying the English or Myanmar terms where needed. Now, I'm making sure to address cases such as "File," "Code," "Project," and "Button," and their translations. I've noted that `ကုဒ်၊ ပရောဂျက်၊ ခလုပ်` should be rendered. I need to make sure to follow the decision column strictly.


**Identifying Chapter Terminology**

I'm now focusing on Chapter 3's glossary and fixed phrases, specifically. I'm prioritizing the "အကျ လိုက်နာ" decision rules for term handling. I'm currently cross-referencing glossary terms with the chapter content line-by-line, and identifying new potential glossary terms. I'm translating fixed phrases, like "In this chapter..." to "ဒီအခန်းမှာ..." to prepare for the translation. "It's time to take a quiz!" will be translated later.


**Translating New Quiz Phrases**

I'm now integrating the recent quiz-related phrases. I'm taking the source text and translating it to reflect the provided examples. I've noted that `### Quiz လေး ဖြေကြည့်ရအောင်!` matches "It's time to take a quiz!" I'm using "လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ" for "Test your knowledge and see what you've just learned." "Practice:" becomes "လေ့ကျင့်ခန်း:", and I'll use "အရိပ်အမြွက် (Hint) များ:" for "Hints." "Once you're ready, expand the toggle below for the solution" translates to "အဆင်သင့်ဖြစ်ရင် အောက်က အဖြေကို ကြည့်ပါ".


**Refining Term Handling**

I'm now refining how I will handle specific terms, reviewing capitalization rules. I'm noting that "code snippet" will remain untranslated and that "Recommended reading" should translate to "ထပ်ဆင့်ဖတ်ရန်." I'm also reviewing capitalization of terms like "Folder" and other terms, like "Font."



**Prioritizing Terminology Decisions**

I'm now focusing on specific glossary term handling based on provided "Decision" rules. I'm prioritizing the rule to "KEEP English" for terms like "Project" and "Folder." I'm carefully reviewing the nuance of `MY+EN`, such as for "File" and "Import / Export," ensuring proper application of English within the Myanmar translation based on the "first occurrence" rule, so my output will be correct and consistent.



**Refining Term Decisions**

I'm now revising my decision logic for several terms, particularly those involving English and Myanmar. I've noted that for "Import," using "import လုပ်" is natural and avoids redundancy, and similar for "Link." The first occurrence of "File" will be "ဖိုင် (file)," and subsequent uses, "ဖိုင်." I've confirmed that "Component," "TypeScript," "TailwindCSS," "Tailwind," "browser," and "static asset" should be kept in English.


**Updating Term Glossaries**

I'm now focusing on a new round of terminology and how to translate it. I'm prioritizing the treatment of terms like "application," which seems natural in Myanmar. "Code" will be kept in English, but "fallback" and other new terms like "hero image" and "Cumulative Layout Shift" need to be reviewed. The approach for terms like "module" is also under evaluation, especially as seen in context, such as in "module ချိတ်ဆက်ရာတွင် သုံး."


**Examining Line-by-Line Translation**

I'm now diving into a detailed, line-by-line review of Chapter 3, with the goal of ensuring accuracy, tone, and register. I'm focusing specifically on translating "Optimizing Fonts and Images," keeping in mind existing glossary entries for "Font" and "Optimization". I'm making sure how "Images" should be handled is consistent, but I think "ပုံများ" or "ပုံ" are the choices. I'm evaluating the treatment of "hero image".


**Refining Image Terminology**

I'm now refining the handling of "Images" within the chapter. I've decided to translate "Optimizing Fonts and Images" to "Font နဲ့ ပုံ (image) တွေကို Optimize လုပ်ခြင်း", using "ပုံ" for general references. I will keep "<Image>" as "<Image>" and "Image Optimization" as "Image Optimization". I'm making sure these distinctions are clear and consistent throughout Chapter 3. I'll translate "ပုံများ" or "ပုံ" depending on the context.


**Finalizing Image Terminology**

I'm now finalizing the "Image" terminology within Chapter 3, and I've reviewed the glossary. I'll translate "Optimizing Fonts and Images" to "Font နဲ့ ပုံတွေကို Optimize လုပ်ခြင်း", using "ပုံ" for general references. I'm keeping "<Image>" as "<Image>" and "Image Optimization" as "Image Optimization". I'm remembering the register instructions for "ရင်းနှီးပြီး လေးစားဖွယ်" language, which I will incorporate. Based on the glossary, "static asset" stays English, as does "styling".


**Revising Conversational Tones**

I'm now revising my approach to the conversational tone, focusing on using "တွေ/နဲ့" where it sounds natural, except in fixed phrases like `လေ့လာမယ့် ခေါင်းစဉ်များ`, and I've started the chapter. The goal is to make the language more colloquial and readable. I'm focusing on consistency in this regard.

I've translated the title as `Font နဲ့ ပုံတွေကို Optimize လုပ်ခြင်း`, and the H1 as `# Font နဲ့ ပုံတွေကို Optimize လုပ်ခြင်း (Optimizing Fonts and Images)`. The introductory paragraph has been translated as: `ပြီးခဲ့တဲ့ အခန်းမှာ Next.js application ကို ဘယ်လို styling လုပ်ရမလဲဆိုတာ လေ့လာခဲ့ပြီးပါပြီ။ အခု custom font တစ်ခုနဲ့ hero image တစ်ပုံ ထပ်ထည့်ပြီး home page ကို ဆက်လက်ပြင်ဆင်ကြည့်ရအောင်။` I am translating the content line by line, maintaining accuracy.


**Refining Page Terminology**

I'm now refining the terminology related to "home page" and "hero image". I've decided to KEEP "home page" as it's standard web dev language. Similarly, I'll KEEP "hero image" since it's a UI term. I'll add "custom font" to the list as KEEP, or MY+EN in the NEW-TERMS section.

I am using `ဒီအခန်းမှာ...` for `In this chapter...` and `လေ့လာမယ့် ခေါင်းစဉ်များ` for `Here are the topics we'll cover`. Now I am translating: `How to add custom fonts with \`next/font\`.` to `` `next/font` နဲ့ custom font တွေ ဘယ်လို ထည့်မလဲ။ ``.


**Translating the Chapter Content**

I'm now focused on the chapter's content translation, ensuring each paragraph maintains its structure. The task is complex: I must preserve formatting from the original webpage, with non-bulleted paragraphs. So, I translated the "content start" paragraphs as `` `next/font` နဲ့ custom font တွေ ဘယ်လို ထည့်မလဲ။ ``, `` `next/image` နဲ့ ပုံတွေ ဘယ်လို ထည့်မလဲ။ ``, and `Next.js မှာ font တွေနဲ့ ပုံတွေကို ဘယ်လို optimize လုပ်သလဲ။`. I am also now translating `## Why optimize fonts?` to `## Font တွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize fonts?)` and the following paragraph.


**Prioritizing Myanmar Terminology**

I'm now prioritizing the translation of new terms related to font optimization, such as "ဒီဇိုင်း," for design, deciding that "ဒီဇိုင်း" is natural. I will use "စွမ်းဆောင်ရည် (performance)" for the first time appearance of the word "performance". I am also translating `font files` and working to ensure all decisions are consistent with the glossary.

I'm currently also considering the best way to integrate these terms seamlessly into the current chapter translation, and will make sure to follow the current style samples in the glossary.


**Integrating New Terminology**

I'm now integrating the translation of the new terms into the current chapter content, building on the Myanmar style. I've used "ဖိုင် / File" as the first use of the term, then "ဖိုင်" for subsequent uses, which I am applying to the translation. For "fetch and load" I used "fetch လုပ်ပြီး load လုပ်". I am aiming for a seamless integration.

Website တစ်ခုရဲ့ ဒီဇိုင်းပိုင်းမှာ font တွေက အရေးပါတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပါတယ်။ ဒါပေမယ့် ကိုယ့် project ထဲမှာ custom font တွေ သုံးတဲ့အခါ အဲဒီ font ဖိုင် (file) တွေကို fetch လုပ်ပြီး load တင်ပေးရတာမျိုး ရှိနေရင် စွမ်းဆောင်ရည် (performance) ကို ထိခိုက်နိုင်ပါတယ်။
[Cumulative Layout Shift](https://vercel.com/blog/how-to-improve-web-vitals) (CLS) က font တွေကြောင့် ဖြစ်တတ်တဲ့ ပြဿနာတစ်ခုပါ။ ဒါကြောင့် font တွေကို optimize လုပ်ဖို့က မဖြစ်မနေ လိုအပ်ပါတယ်။

**Analyzing Terminology and Phrases**

I'm now analyzing the terms within the provided paragraph, particularly focusing on how to maintain the correct terminology according to previous decisions, such as `browser`. I'm going to follow decisions related to the handling of specific English terms. My current thinking is on the correct usage of glossary terms, keeping in mind existing rules, like with `layout shift`, and the handling of the URL. I will translate it, and will maintain the link text as it is, as an exception.

I have translated: `[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) is a metric used by Google to evaluate the performance and user experience of a website. With fonts, layout shift happens when the browser initially renders text in a fallback or system font and then swaps it out for a custom font once it has loaded. This swap can cause the text size, spacing, or layout to change, shifting elements around it.`
as
`[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) သည် Google က website တစ်ခုရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ဖို့ အသုံးပြုတဲ့ တိုင်းတာချက် (metric) တစ်ခုပါ။ Font တွေမှာဆိုရင်တော့ browser က စာကို fallback (or) system font နဲ့ အရင်ပြသပြီး၊ custom font ကို load လုပ်ပြီးမှ ပြောင်းတဲ့အခါ layout shift ဖြစ်တတ်ပါတယ်။ ဒီလိုပြောင်းလဲမှုက စာလုံးအရွယ်အစား၊ အကွာအဝေး၊ ဒါမှမဟုတ် layout ကို ပြောင်းလဲစေပြီး၊ အရာဝတ္ထုတွေကို ရွေ့လျားစေနိုင်ပါတယ်။`


**Refining Sentence Construction**

I'm now focusing on refining the sentence construction for the second paragraph, aiming for clarity and flow. I'm incorporating new terms such as `render` and `fallback or system font` into the translated text, ensuring their correct application. Also, I'm working to make the translation sound natural, as if it were written in Myanmar.

I've translated: `[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) သည် Google က website တစ်ခုရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ဖို့ အသုံးပြုတဲ့ တိုင်းတာချက် (metric) တစ်ခုပါ။ Font တွေနဲ့ ပတ်သက်ရင် browser က စစချင်းမှာ စာသားတွေကို fallback font ဒါမှမဟုတ် system font နဲ့ အရင် render လုပ်ပြထားပြီး၊ custom font ကို load လုပ်ပြီးသွားမှ အစားထိုး ပြောင်းလဲလိုက်တဲ့အခါ layout shift ဖြစ်တတ်ပါတယ်။ ဒီလို ပြောင်းလဲမှုက စာလုံးအရွယ်အစား၊ အကွာအဝေး ဒါမှမဟုတ် layout ကို ပြောင်းလဲစေပြီး၊ အဲဒီဘေးပတ်လည်က element တွေ နေရာရွေ့သွားနိုင်ပါတယ်။`


**Refining Final Paragraph**

I'm now completing the final paragraph's translation and image alt text for this section, making sure they are consistent. I am going to make sure the alt tag is correctly translated as: `စာမျက်နှာ စတင် load လုပ်ချိန်နဲ့ နောက်ပိုင်း custom font ကို load လုပ်ပြီး layout shift ဖြစ်သွားပုံ UI ပုံစံပြထားသည်။` Now, I am refining the last paragraph:

`[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) သည် Google က website တစ်ခုရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ဖို့ အသုံးပြုတဲ့ တိုင်းတာချက် (metric) တစ်ခုပါ။ Font တွေမှာဆိုရင်တော့ browser က စာကို fallback font (or) system font နဲ့ အရင် render လုပ်ပြပြီး၊ custom font ကို load လုပ်ပြီးမှ အစားထိုး ပြောင်းလဲလိုက်တဲ့အခါ layout shift ဖြစ်တတ်ပါတယ်။ အဲဒီလို ပြောင်းလဲလိုက်တာကြောင့် စာလုံးအရွယ်အစား၊ အကွာအဝေး ဒါမှမဟုတ် layout တွေ ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားစေနိုင်ပါတယ်။`


**Finalizing Section Terminology**

I'm now concluding the section by translating the remaining content. I've translated paragraph 3 to: `` `next/font` module ကို သုံးတဲ့အခါ Next.js က application ထဲက font တွေကို အလိုအလျောက် optimize လုပ်ပေးပါတယ်။ Font ဖိုင်တွေကို build time မှာ download လုပ်ပြီး တခြား static asset တွေနဲ့အတူ host လုပ်ထားပါတယ်။ ဆိုလိုတာက user က application ကို အသုံးပြုတဲ့အခါ font တွေအတွက် သီးခြား network request တွေ ထပ်မရှိတော့တာကြောင့် စွမ်းဆောင်ရည်ကို သက်ရောက်မှုမရှိတော့ပါဘူး။ `` I've also verified all translations are in Myanmar.


**Finalizing Font Optimization**

I'm now completing the final quiz content. I've translated "How does Next.js optimize fonts?" to "Next.js က font တွေကို ဘယ်လို optimize လုပ်သလဲ?" I've also integrated the phrases, producing `# Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)` and `လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။ (Test your knowledge and see what you’ve just learned.)` I'm ensuring consistency with the established Myanmar style and terminology.


**Refining Quiz Translation**

I'm now translating the quiz and incorporating the provided options. I will translate the question to: `Next.js က font တွေကို ဘယ်လို optimize လုပ်သလဲ။` and, for the options: `A: စွမ်းဆောင်ရည်ကို ပိုကောင်းစေတဲ့ အပို network request တွေ ဖြစ်ပေါ်စေပါတယ်။` (It causes additional network requests which improve performance.) B: `Custom font တွေအားလုံးကို ပိတ်ပစ်လိုက်ပါတယ်။` (It disables all custom fonts.) C: `Runtime မှာ font တွေအားလုံးကို preload လုပ်ပေးပါတယ်။` (It preloads all fonts at runtime.) D: `အပို network request တွေ မရှိစေဖို့ font ဖိုင်တွေကို တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးပါတယ်။` (It hosts font files with other static assets so that there are no additional network requests.)


**Evaluating Font Translations**

I'm now evaluating the font translation. I've decided on "Primary font" and "Secondary font," as they are clear. I've translated: `Let's add a custom Google font to your application to see how this works` to `ဒါ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ မြင်ရအောင် application ထဲကို custom Google font တစ်ခု ထည့်ကြည့်ရအောင်။` I am checking the current translation.


**Refining New Terminology**

I'm now refining the handling of some newer terminology within the content. I've translated `primary font` to `primary font` and `secondary font` to `secondary font`, as they are widely used. I am translating the paragraphs:

I have translated `Let's add a custom Google font to your application to see how this works.` to `ဒါ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ မြင်ရအောင် application ထဲကို custom Google font တစ်ခု ထည့်ကြည့်ရအောင်။`.

I have translated the second paragraph as: `` `/app/ui` folder ထဲမှာ `fonts.ts` ဆိုတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ Application တစ်ခုလုံးမှာ သုံးမယ့် font တွေကို ဒီဖိုင်ထဲမှာ သိမ်းထားမှာ ဖြစ်ပါတယ်။ ``

I'm translating the third paragraph: `next/font/google` module ကနေ `Inter` font ကို import လုပ်ပါ - ဒါက ကိုယ့်ရဲ့ primary font ဖြစ်ပါလိမ့်မယ်။ ပြီးရင် ဘယ် [subset](https://fonts.google.com/knowledge/glossary/subsetting) ကို load လုပ်ချင်လဲ သတ်မှတ်ပါ။ ဒီကိစ္စမှာတော့ `'latin'` ဖြစ်ပါတယ်။`.


**Finalizing Content Translation**

I'm now completing the chapter's translation. I've focused on ensuring the code snippets remain untouched, the glossary is accurate, and the formatting is consistent. I've reviewed "primary font" and "secondary font". Now, the translation is done!

I have translated paragraph 4: `နောက်ဆုံးအနေနဲ့ `/app/layout.tsx` ထဲက `<body>` element မှာ အဲဒီ font ကို ထည့်ပေးပါ: ``

`/app/layout.tsx`
`@@CODE_2@@`

I'm translating the fifth paragraph: `<body>` element ထဲကို `Inter` ကို ထည့်လိုက်ခြင်းအားဖြင့် application တစ်လျှောက်လုံးမှာ အဲဒီ font ကို သုံးသွားမှာ ဖြစ်ပါတယ်။ ဒီမှာ Tailwind [\`antialiased\`](https://tailwindcss.com/docs/font-smoothing) class ကိုလည်း ထည့်သွင်းထားပါတယ်။ ဒါက font ကို smooth ဖြစ်စေပါတယ်။ ဒီ class ကို သုံးဖို့က မလိုအပ်ပေမယ့် လှပတဲ့ အသွင်အပြင်ကို ပေးစွမ်းနိုင်ပါတယ်။


**Finalizing Content Review**

I'm now completing my final review, focusing on consistency, register, and format. I've rechecked all translations against the source and glossary, ensuring all code blocks are untouched and formatting remains accurate. Everything is complete, and the chapter is ready for submission.

I have translated paragraph 6 as: Browser ကို သွားပြီး dev tools ကို ဖွင့်ကာ `body` element ကို ရွေးကြည့်ပါ။ Styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` တို့ သက်ရောက်နေတာကို တွေ့ရပါလိမ့်မယ်။


**Completing the Myanmar Translation**

I'm now completing the final part of chapter 3 and I've ensured all content is translated. I have double-checked the glossary terms and the translation is in accordance with the required register. I'm finalizing the translation now.

I have translated `Practice:` -> `လေ့ကျင့်ခန်း:` and created the heading `## လေ့ကျင့်ခန်း: Secondary font ထည့်သွင်းခြင်း (Practice: Adding a secondary font)`. I have translated the first paragraph: `Application ထဲက သတ်မှတ်ထားတဲ့ element တွေမှာလည်း font တွေကို သီးသန့် ထည့်သွင်းနိုင်ပါတယ်။` and the second paragraph as: `` အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့်

**Finalizing Quiz Integration**

I'm now fully integrating quiz phrases, double-checking for consistency. My focus is finalizing the Myanmar translation for the quiz questions and answers and verifying the register. The final output is ready now!

I have translated: `Once you're ready, expand the toggle below for the solution.` as: `အဆင်သင့်ဖြစ်ရင် အောက်က အဖြေကို ကြည့်ပါ` and ensured the code is untouched.


**Refining Myanmar Quiz**

I'm now revising the translation for the final quiz question and answer, prioritizing accuracy and a natural Myanmar flow. I'm taking the English instructions and translating them to the Myanmar language while checking against the English translation. My final output is ready now!

I have translated `အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။` for `Once you're ready, expand the code snippet below to see the solution.` and the instructions as required.


**Refining Quiz Completion**

I'm now completing the final translation adjustments for the quiz content, focusing on phrasing and format. I have rechecked fixed phrases, and the Myanmar is accurate and consistent with the required register and the glossary, so I'm ensuring everything is accurate.

The quiz content is complete.


**Finalizing the Chapter Translation**

I'm now putting the finishing touches on Chapter 3, ensuring everything aligns with the glossary and established Myanmar style. I've re-reviewed the final section and the quiz, making sure everything is translated accurately and consistently. I have translated the final content of the quiz.

I have translated `[စာရင်းအပြည့်အစုံ](https://nextjs.org/docs/app/api-reference/components/font#font-function-arguments) အတွက် documentation ကို ကြည့်ပါ။`

I have kept:
**`[SOLUTION-START]`** 
/app/ui/fonts.ts
@@CODE_3@@
/app/page.tsx
@@CODE_4@@
**`[SOLUTION-END]`**

I have translated: `နောက်ဆုံးအနေနဲ့ `<AcmeLogo />` component မှာလည်း Lusitana ကို သုံးထားပါတယ်။ Error မတက်အောင် comment ပိတ်ထားခဲ့တာဖြစ်လို့ အခု ပြန်ဖွင့် (uncomment လုပ်) ပေးလို့ ရပါပြီ:`
and kept the following: `/app/page.tsx`
`@@CODE_5@@`

I've translated: `ကောင်းပြီ၊ ကိုယ့်ရဲ့ application ထဲကို custom font နှစ်ခု ထည့်ပြီးသွားပြီ။ နောက်တစ်ခုအနေနဲ့ home page မှာ hero image တစ်ခု ထည့်ကြည့်ရအောင်။`


**Finalizing Image Optimization**

I'm now completing the image optimization section, and the translation for the final content of the chapter is in progress. I'm focusing on "static assets" and "top-level", and I'm ensuring everything is translated in a style fitting the glossary and register. I'm focusing on the first paragraph and heading.

I've translated: `Next.js က ပုံတွေလိုမျိုး **static asset** တွေကို အပေါ်ဆုံးအဆင့် [`/public`](https://nextjs.org/docs/app/building-your-application/optimizing/static-assets) folder အောက်ကနေ ထုတ်ပေး (serve) လုပ်နိုင်ပါတယ်။ /public ထဲက ဖိုင်တွေကို ကိုယ့် application ထဲမှာ ညွှန်းဆို အသုံးပြုနိုင်ပါတယ်။`


**Finalizing the Chapter**

I'm now completing Chapter 3, double-checking static assets. I'm focusing on responsiveness and ensuring consistency across all image handling. I translated the last paragraph as needed.


**Refining Myanmar Chapter Closure**

I'm now putting the finishing touches on chapter 3, and I'm ensuring everything is in the Myanmar language. I'm prioritizing accuracy and consistency. Now I'm focused on the translation of paragraph 4.

I have translated: `Image Optimization ဆိုတာ web development နယ်ပယ်မှာ သိပ်ကိုကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခုဖြစ်ပြီး၊ သီးသန့် specialization တစ်ခုလို့တောင် သတ်မှတ်လို့ရပါတယ်။ ဒီ optimization တွေကို ကိုယ်တိုင် manual လုပ်မယ့်အစား၊ \`next/image\` component ကို သုံးပြီး ပုံတွေကို အလိုအလျောက် optimize လုပ်လို့ရပါတယ်။`


**Refining Section Structure**

I'm now refining how the section with the image component will be structured. I've re-examined the English heading to ensure the Myanmar translation keeps the exact English wording in the parentheses. I'm noting the use of backticks within the input. I will translate: `## The <Image> component` (The `<Image>` component) as `` ## `<Image>` component (The `<Image>` component) ``. This is correct.


**Finalizing Component Terminology**

I'm now concluding the section on the `<Image>` component, ensuring consistency and accuracy across the board. I've focused on translating the list items, keeping the translation natural. I have translated the `The <Image> Component is an extension of the HTML <img> tag, and comes with automatic image optimization, such as:` to `<Image>` component က HTML `<img>` tag ကို ထပ်ဆင့်တိုးချဲ့ထားတာဖြစ်ပြီး အောက်ပါ အလိုအလျောက် image optimization လုပ်ဆောင်ချက်တွေ တစ်ပါတည်း ပါဝင်လာပါတယ်:`. The translation is now complete.


**Finalizing Hero Image Translation**

I'm now finalizing the "Adding the desktop hero image" section translation. I've translated the heading `## Adding the desktop hero image` (Adding the desktop hero image) and all paragraphs. The section is translated and complete.


**Finalizing Hero Image Translation**

I'm now concluding the section by translating the remaining paragraph and code, maintaining the overall structure. I'm focusing on consistency in terminology.

I've translated: `In your \`/app/page.tsx\` file, import the \`Image\` component from \`next/image\` and add the \`hero-desktop.png\` image.` as: `` `/app/page.tsx` ဖိုင်ထဲမှာ \`next/image\` ကနေ \`Image\` component ကို import လုပ်ပြီးတော့ \`hero-desktop.png\` ပုံကို ထည့်ပေးလိုက်ပါ။ ``
I have made sure the final output is in the Myanmar language.
I kept the following code:
`@@CODE_6@@`


**Finalizing Content Translation**

I'm now completing the final paragraph. I am focusing on translating the code example. I've rechecked to ensure accuracy in the last piece of the translation.
I've kept `@@CODE_7@@`. I am using *မဟုတ်ဘဲ* for _not_, it is appropriate.

I've translated Paragraph 3 as:
`` ဒီမှာ \`width\` ကို \`1000\` နဲ့ \`height\` ကို \`760\` pixels အဖြစ် သတ်မှတ်ပေးထားပါတယ်။ Layout shift မဖြစ်အောင် ပုံတွေရဲ့ \`width\` နဲ့ \`height\` ကို သတ်မှတ်ပေးတာက အလေ့အကျင့်ကောင်းတစ်ခုပါပဲ။ ပုံတွေရဲ့ အချိုးအစားက source image နဲ့ **တူညီ** ရပါမယ်။ ဒီတန်ဖိုးတွေက image ကို render လုပ်တဲ့ size *မဟုတ်ဘဲ* တကယ့် image file size ကို နားလည်ဖို့ သတ်မှတ်ပေးထားတာ ဖြစ်ပါတယ်။``


**Finalizing Paragraph Refinement**

I'm now refining the final paragraph and ensuring the translation is complete. I'm focusing on "mobile" and the word order. The focus is to maintain consistency, accuracy, and flow. The final part is complete.

I translated Paragraph 4 as:
`` မိုဘိုင်း (mobile) မှာ image ကို DOM ကနေ ဖယ်ရှားဖို့အတွက် class \`hidden\` ကို သုံးထားတာကို သတိထားမိမှာပါ။``
I have translated the last paragraph, the translation is complete. I have now completed Chapter 3.


**Finalizing Myanmar Chapter Completion**

I'm now putting the finishing touches on the chapter, confirming completeness and accuracy. I've re-reviewed all Myanmar translations, glossary adherence, and format consistency. All remaining sections and code blocks are thoroughly examined for final output. The translation of Chapter 3 is completed.


**Completing Chapter 3**

I'm now fully focused on translating the final piece for Chapter 3, including the remaining `hero-mobile.png` content. I'm focusing on ensuring accuracy, adhering strictly to the glossary, and delivering a consistent and high-quality translation that matches the prior sections. I am at the completion now.

I've translated: `` အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! ခုနက ထည့်လိုက်တဲ့ ပုံရဲ့ အောက်မှာ `<Image>` component တစ်ခု ထပ်ထည့်ပေးပါ။  ပုံမှာ `width` ကို `560` နဲ့ `height` ကို `620` pixels ရှိရပါမယ်။ Mobile screen တွေမှာ ပြသပြီး desktop မှာ ဖျောက်ထားရပါမယ် - desktop နဲ့ mobile ပုံတွေ အလုပ်လုပ်ပုံကို dev tools ကနေ စစ်ဆေးနိုင်ပါတယ်။ ``
I kept code `@@CODE_7@@`.

I translated:
* Paragraph 1 - `` အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! ခုနက ထည့်လိုက်တဲ့ ပုံရဲ့ အောက်မှာ `<Image>` component တစ်ခု ထပ်ထည့်ပေးပါ။``
* Paragraph 2 - `` ပုံမှာ `width` ကို `560` နဲ့ `height` ကို `620` pixels ရှိရပါမယ်။``
* Paragraph 3 - `` Mobile screen တွေမှာ ပြသပြီး desktop မှာ ဖျောက်ထားရပါမယ် - desktop နဲ့ mobile ပုံတွေ အလုပ်လုပ်ပုံကို dev tools ကနေ စစ်ဆေးနိုင်ပါတယ်။``

I've reviewed the final output and Chapter 3 is completed.


**Finalizing Chapter 3 Translations**

I've just finalized the translation of all content within Chapter 3. I've ensured consistency in Myanmar, adhered strictly to the glossary, and maintained proper formatting throughout. All code blocks and fixed phrases are untouched. The chapter is ready for review and submission.


**Refining Language Choices**

I'm now focusing on refining the Myanmar translation for accuracy. I've switched ` common causes` to `ဖြစ်လေ့ရှိတဲ့ အကြောင်းရင်းတွေ`. I have the heading now as `## ထပ်ဆင့်ဖတ်ရန် (Recommended reading)`.

**Refining Link Translations**

I'm now refining the link translations within the "Recommended Reading" section. I'll translate the link text, while ensuring I don't translate the URL, per the established rules, as `link` stays English, and the translations have a natural flow.

I've translated: `Remote image တွေကို optimize လုပ်တာနဲ့ local font ဖိုင်တွေကို အသုံးပြုတာအပါအဝင် ဒီခေါင်းစဉ်တွေနဲ့ ပတ်သက်ပြီး ထပ်လေ့လာစရာတွေ အများကြီး ရှိပါသေးတယ်။ Font တွေနဲ့ ပုံတွေအကြောင်း ပိုပြီး နက်နက်နဲနဲ လေ့လာချင်ရင် အောက်ပါ link တွေမှာ ကြည့်ရှုနိုင်ပါတယ်:`
`[How to Optimize Images on the Web](https://web.dev/optimize-images/)` -> `[Web ပေါ်မှာ ပုံတွေကို ဘယ်လို Optimize လုပ်မလဲ](https://web.dev/optimize-images/)`
`[Web Fundamentals: Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)` -> `[Web Fundamentals: Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)`
`[Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)` -> `[Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)`
`[Font Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)` -> `[Font Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)`
I have now finished translating the section.


**Refining Section Link Terminology**

I'm now refining the terminology within the "Recommended Reading" section's links. I'm focusing on balancing accurate translation of link text with the rule that I should not touch the URL. I'm considering translations of "Docs" and "Web Fundamentals," to convey the meaning in the most accessible way.

I've translated:
`[How to Optimize Images on the Web](https://web.dev/optimize-images/)` -> `[Web ပေါ်မှာ ပုံတွေကို ဘယ်လို Optimize လုပ်မလဲ](https://web.dev/optimize-images/)`
`[Web Fundamentals: Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)` -> `[Web Fundamentals: Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)`
`[Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)` -> `[Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)`
`[Font Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)` -> `[Font Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)`
I have finished translating this section.


**Integrating New Terminology**

I'm now integrating new terminology, specifically those outside the defined glossary, reviewing `NEW-TERMS` notes. I will handle terms like "application/optimizing/fonts" and translate them, ensuring consistency with existing Myanmar style. I am making sure the link text is translated, but the URL is kept as is.

<!-- NEW-TERMS ... -->
  [ပုံများဖြင့် Web စွမ်းဆောင်ရည် မြှင့်တင်ခြင်း (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)
  [Web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
  [Core Web Vitals က SEO အပေါ် ဘယ်လို သက်ရောက်မှု ရှိသလဲ (How Core Web Vitals Affect SEO)](https://vercel.com/blog/how-core-web-vitals-affect-seo)
  [Indexing လုပ်ငန်းစဉ်တစ်လျှောက် Google က JavaScript ကို ဘယ်လို ကိုင်တွယ်သလဲ (How Google handles JavaScript throughout the indexing process)](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)

**Translating Remaining Content**

I'm now methodically translating the remaining content, focusing on accuracy and a natural Myanmar flow. I'm prioritizing adherence to established glossary terms and styles. I have the "Recommended reading" section ready to go. I am making sure the output is consistent, and I will comment new terms.

I've translated:
`Remote image တွေကို optimize လုပ်တာနဲ့ local font ဖိုင်တွေကို အသုံးပြုတာအပါအဝင် ဒီခေါင်းစဉ်တွေနဲ့ ပတ်သက်ပြီး ထပ်လေ့လာစရာတွေ အများကြီး ရှိပါသေးတယ်။ Font တွေနဲ့ ပုံတွေအကြောင်း ပိုပြီး နက်နက်နဲနဲ လေ့လာချင်ရင် အောက်ပါ link တွေမှာ ကြည့်ရှုနိုင်ပါတယ်:`
I have translated:
`[ပုံများဖြင့် Web စွမ်းဆောင်ရည် မြှင့်တင်ခြင်း (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)`
`[Web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)`
`[Core Web Vitals က SEO အပေါ် ဘယ်လို သက်ရောက်မှု ရှိသလဲ (How Core Web Vitals Affect SEO)](https://vercel.com/blog/how-core-web-vitals-affect-seo)`
`[Indexing လုပ်ငန်းစဉ်တစ်လျှောက် Google က JavaScript ကို ဘယ်လို ကိုင်တွယ်သလဲ (How Google handles JavaScript throughout the indexing process)](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)`

<!-- NEW-TERMS
- custom font | KEEP | custom font | Google Fonts စတဲ့ စနစ်မူရင်းမဟုတ်သော font များ
- hero image | KEEP | hero image | စာမျက်နှာ၏ အဓိက မျက်နှာစာပုံ
- performance | MY+EN | စွမ်းဆောင်ရည် (performance) | Website/Application စွမ်းဆောင်ရည်
- Cumulative Layout Shift | KEEP | Cumulative Layout Shift | Google Core
-->


**Refining Glossary Translations**

I'm now integrating new terms, and following previous decisions from the glossary. I've translated "user experience" to "အသုံးပြုသူအတွေ့အကြုံ (user experience)," and "layout shift" as "layout shift." Terms like "fallback font," "system font," "build time," and "runtime" will be kept in English. I'm prioritizing clarity and consistency.



**Updating Terminology Approach**

I'm now clarifying how to handle certain terms not explicitly in the glossary. I'll treat "network request" as "network request," given its appearance in the style samples. I will make a careful review of all terms I've translated.

\n\nI'm now documenting and finalizing how to handle the new glossary terms, including `"viewport", "lazy load", "aspect ratio", "DOM", "WebP", "AVIF", and "metric"`. I have the terms `"viewport", "lazy load", "aspect ratio", "DOM"` as "KEEP". I will use  `"WebP", "AVIF"` as "KEEP". Also, I will use `"metric" ` as `MY+EN`, so I will use `"တိုင်းတာချက် (metric)"`.


**Verifying Chapter Terminology**

I'm now cross-referencing all Chapter 3 translations against the glossary for accurate term handling, including "File" according to the 'first occurrence' rule. I'm double-checking the MY+EN rule for "performance" and verifying that "link" remains in English. I'm focusing on ensuring consistency.


**Confirming Consistency Checklist**

I'm now cross-referencing all Chapter 3's occurrences of glossary terms, prioritizing the "first occurrence" rules and the handling of code snippets and images. I've re-verified that all `@@CODE_n@@` and `@@IMG_n|alt=...@@` tags are in the correct sequence. The translations of "performance", "user experience", and "metric" have been verified to confirm consistency.


**Finalizing Myanmar Translations**

I've just finished verifying all remaining elements in Chapter 3 for final translation and review. I've re-checked headings, code blocks, image tags, and glossary terms for accuracy and consistency. Now, I'm ready to proceed to the next step.


**Finalizing Burmese Translation**

I'm now completing the final checks for chapter formatting and style, including final heading translations and review of the frontmatter YAML. I'm confirming Burmese grammar and punctuation rules, ensuring the conversational tone is maintained throughout the chapter. My final checks will begin.


## AI Studio

````markdown
---
chapter: 03
title: Optimizing Fonts and Images
title_my: Font နဲ့ ပုံတွေကို Optimize လုပ်ခြင်း
source: https://nextjs.org/learn/dashboard-app/optimizing-fonts-images
type: translation
status: draft
---
[အခန်း 03](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images)

# Font နဲ့ ပုံတွေကို Optimize လုပ်ခြင်း (Optimizing Fonts and Images)

ပြီးခဲ့တဲ့ အခန်းမှာ Next.js application ကို ဘယ်လို styling လုပ်ရမလဲဆိုတာ လေ့လာခဲ့ပြီးပါပြီ။ အခု custom font တစ်ခုနဲ့ hero image တစ်ပုံ ထပ်ထည့်ပြီး home page ကို ဆက်လက်ပြင်ဆင်ကြည့်ရအောင်။

ဒီအခန်းမှာ...

လေ့လာမယ့် ခေါင်းစဉ်များ

`next/font` နဲ့ custom font တွေ ဘယ်လို ထည့်မလဲ။

`next/image` နဲ့ ပုံတွေ ဘယ်လို ထည့်မလဲ။

Next.js မှာ font တွေနဲ့ ပုံတွေကို ဘယ်လို optimize လုပ်သလဲ။

## Font တွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize fonts?)

Website တစ်ခုရဲ့ ဒီဇိုင်းပိုင်းမှာ font တွေက အရေးပါတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပါတယ်။ ဒါပေမယ့် ကိုယ့် project ထဲမှာ custom font တွေ သုံးတဲ့အခါ အဲဒီ font ဖိုင် (file) တွေကို fetch လုပ်ပြီး load တင်ပေးရတာမျိုး ရှိနေရင် စွမ်းဆောင်ရည် (performance) ကို ထိခိုက်နိုင်ပါတယ်။

[Cumulative Layout Shift](https://vercel.com/blog/how-core-web-vitals-affect-seo) ဆိုတာ website တစ်ခုရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ဖို့ Google က သုံးတဲ့ တိုင်းတာချက် (metric) တစ်ခု ဖြစ်ပါတယ်။ Font တွေနဲ့ ပတ်သက်ရင် browser က စစချင်းမှာ စာသားတွေကို fallback font ဒါမှမဟုတ် system font နဲ့ အရင် render လုပ်ပြထားပြီး၊ custom font ကို load လုပ်ပြီးသွားမှ အစားထိုး ပြောင်းလဲလိုက်တဲ့အခါ layout shift ဖြစ်တတ်ပါတယ်။ အဲဒီလို ပြောင်းလဲလိုက်တာကြောင့် စာလုံးအရွယ်အစား၊ အကွာအဝေး ဒါမှမဟုတ် layout တွေ ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားစေနိုင်ပါတယ်။

@@IMG_1|alt=စာမျက်နှာ စတင် load လုပ်ချိန်နဲ့ နောက်ပိုင်း custom font ကို load လုပ်ပြီးချိန်မှာ layout shift ဖြစ်သွားတာကို ပြထားတဲ့ နမူနာ UI ပုံ။@@

`next/font` module ကို သုံးတဲ့အခါ Next.js က application ထဲက font တွေကို အလိုအလျောက် optimize လုပ်ပေးပါတယ်။ Build time မှာပဲ font ဖိုင်တွေကို download ဆွဲထားပြီး တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးတာ ဖြစ်ပါတယ်။ ဆိုလိုတာက user တစ်ယောက် ကိုယ့် application ကို ဝင်ကြည့်တဲ့အခါ စွမ်းဆောင်ရည်ကို ထိခိုက်စေမယ့် font အတွက် အပို network request တွေ ထပ်ပို့စရာ မလိုတော့ပါဘူး။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Next.js က font တွေကို ဘယ်လို optimize လုပ်သလဲ။

A

စွမ်းဆောင်ရည်ကို ပိုကောင်းစေတဲ့ အပို network request တွေ ဖြစ်ပေါ်စေပါတယ်။

B

Custom font တွေအားလုံးကို ပိတ်ပစ်လိုက်ပါတယ်။

C

Runtime မှာ font တွေအားလုံးကို preload လုပ်ပေးပါတယ်။

D

အပို network request တွေ မရှိစေဖို့ font ဖိုင်တွေကို တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးပါတယ်။

## Primary font ထည့်သွင်းခြင်း (Adding a primary font)

ဒါ ဘယ်လို အလုပ်လုပ်သလဲဆိုတာ မြင်ရအောင် application ထဲကို custom Google font တစ်ခု ထည့်ကြည့်ရအောင်။

`/app/ui` folder ထဲမှာ `fonts.ts` ဆိုတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ Application တစ်ခုလုံးမှာ သုံးမယ့် font တွေကို ဒီဖိုင်ထဲမှာ သိမ်းထားမှာ ဖြစ်ပါတယ်။

`next/font/google` module ကနေ `Inter` font ကို import လုပ်ပါ - ဒါက ကိုယ့်ရဲ့ primary font ဖြစ်ပါလိမ့်မယ်။ ပြီးရင် ဘယ် [subset](https://fonts.google.com/knowledge/glossary/subsetting) ကို load လုပ်ချင်သလဲဆိုတာ သတ်မှတ်ပေးပါ။ ဒီနေရာမှာတော့ `'latin'` ကို သုံးပါမယ်:

/app/ui/fonts.ts

@@CODE_1@@

နောက်ဆုံးအနေနဲ့ `/app/layout.tsx` ထဲက `<body>` element မှာ အဲဒီ font ကို ထည့်ပေးပါ:

/app/layout.tsx

@@CODE_2@@

`<body>` element မှာ `Inter` ကို ထည့်လိုက်ခြင်းအားဖြင့် application တစ်ခုလုံးမှာ အဲဒီ font သက်ရောက်သွားမှာ ဖြစ်ပါတယ်။ ဒီနေရာမှာ font ကို ပိုချောမွေ့စေတဲ့ Tailwind ရဲ့ [`antialiased`](https://tailwindcss.com/docs/font-smoothing) class ကိုပါ ထည့်ပေးထားပါတယ်။ ဒီ class ကို မဖြစ်မနေ သုံးဖို့ မလိုပေမယ့် သုံးလိုက်ရင် ပိုပြီး သပ်ရပ်လှပစေပါတယ်။

Browser ကို သွားပြီး dev tools ကို ဖွင့်ကာ `body` element ကို ရွေးကြည့်ပါ။ Styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` တို့ သက်ရောက်နေတာကို တွေ့ရပါလိမ့်မယ်။

## လေ့ကျင့်ခန်း: Secondary font ထည့်သွင်းခြင်း (Practice: Adding a secondary font)

Application ထဲက သတ်မှတ်ထားတဲ့ element တွေမှာလည်း font တွေကို သီးသန့် ထည့်သွင်းနိုင်ပါတယ်။

အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! `fonts.ts` ဖိုင်ထဲမှာ `Lusitana` ဆိုတဲ့ secondary font ကို import လုပ်ပြီး `/app/page.tsx` ဖိုင်ထဲက `<p>` element မှာ ထည့်ပေးပါ။ အရင်တုန်းကလို subset သတ်မှတ်ပေးရမယ့်အပြင် font **weight** အမျိုးမျိုးကိုပါ ထပ်ပြီး သတ်မှတ်ပေးရပါမယ်။ ဥပမာ `400` (normal) နဲ့ `700` (bold) တို့လိုပေါ့။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။
> **အရိပ်အမြွက် (Hint) များ:**
> 
> - Font မှာ ဘယ် weight option တွေ ထည့်ပေးရမလဲ မသေချာရင် code editor ထဲက TypeScript error တွေကို စစ်ကြည့်ပါ။
> - ဘယ် option တွေ ရနိုင်သလဲဆိုတာ ကြည့်ဖို့ [Google Fonts](https://fonts.google.com/) website ကို သွားပြီး `Lusitana` ကို ရှာကြည့်ပါ။
> - [Font အများအပြား ထည့်သွင်းခြင်း](https://nextjs.org/docs/app/building-your-application/optimizing/fonts#using-multiple-fonts) နဲ့ [option စာရင်းအပြည့်အစုံ](https://nextjs.org/docs/app/api-reference/components/font#font-function-arguments) အတွက် documentation ကို ကြည့်ပါ။


**`[SOLUTION-START]`** 
/app/ui/fonts.ts
@@CODE_3@@
/app/page.tsx
@@CODE_4@@
**`[SOLUTION-END]`**

နောက်ဆုံးအနေနဲ့ `<AcmeLogo />` component မှာလည်း Lusitana ကို သုံးထားပါတယ်။ Error မတက်အောင် comment ပိတ်ထားခဲ့တာဖြစ်လို့ အခု ပြန်ဖွင့် (uncomment လုပ်) ပေးလို့ ရပါပြီ:

/app/page.tsx

@@CODE_5@@

ကောင်းပါပြီ၊ ကိုယ့် application ထဲကို custom font နှစ်မျိုး ထည့်ပြီးသွားပါပြီ! နောက်တစ်ဆင့်အနေနဲ့ home page မှာ hero image တစ်ပုံ ထပ်ထည့်ကြည့်ရအောင်။

## ပုံတွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။ (Why optimize images?)

Next.js က ပုံတွေလိုမျိုး **static asset** တွေကို အပေါ်ဆုံးအဆင့် [`/public`](https://nextjs.org/docs/app/building-your-application/optimizing/static-assets) folder အောက်ကနေ ထုတ်ပေး (serve လုပ်) နိုင်ပါတယ်။ `/public` ထဲက ဖိုင်တွေကို application ထဲမှာ ညွှန်းဆို အသုံးပြုလို့ ရပါတယ်။

သာမန် HTML နဲ့ဆိုရင် ပုံတစ်ပုံကို အောက်ပါအတိုင်း ထည့်ရမှာ ဖြစ်ပါတယ်:

@@CODE_6@@

ဒါပေမယ့် ဒီလိုလုပ်ခြင်းက အောက်ပါအချက်တွေကို ကိုယ်တိုင် (manual) လုပ်ဆောင်ရမယ်လို့ ဆိုလိုပါတယ်:

- မတူညီတဲ့ screen အရွယ်အစားတွေမှာ ပုံက responsive ဖြစ်အောင် သေချာစီမံရခြင်း။
- မတူညီတဲ့ device တွေအတွက် ပုံအရွယ်အစားတွေကို သတ်မှတ်ပေးရခြင်း။
- ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် ကာကွယ်ရခြင်း။
- User ရဲ့ viewport အပြင်ဘက်မှာ ရှိနေတဲ့ ပုံတွေကို lazy load လုပ်ပေးရခြင်း။

Image Optimization ဆိုတာ web development နယ်ပယ်မှာ သီးသန့် ကျွမ်းကျင်မှုတစ်ခုအဖြစ်တောင် သတ်မှတ်နိုင်လောက်အောင် ကျယ်ပြန့်တဲ့ ခေါင်းစဉ်တစ်ခုပါ။ ဒီ optimization တွေကို ကိုယ်တိုင် လိုက်လုပ်နေမယ့်အစား `next/image` component ကို သုံးပြီး ပုံတွေကို အလိုအလျောက် optimize လုပ်နိုင်ပါတယ်။

## `<Image>` component (The `<Image>` component)

`<Image>` component က HTML `<img>` tag ကို ထပ်ဆင့်တိုးချဲ့ထားတာဖြစ်ပြီး အောက်ပါ အလိုအလျောက် image optimization လုပ်ဆောင်ချက်တွေ တစ်ပါတည်း ပါဝင်လာပါတယ်:

- ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် အလိုအလျောက် ကာကွယ်ပေးခြင်း။
- Viewport သေးတဲ့ device တွေဆီ အရွယ်အစားကြီးတဲ့ ပုံတွေ မပို့မိစေဖို့ ပုံအရွယ်အစားကို ပြန်ညှိပေးခြင်း။
- Default အနေနဲ့ ပုံတွေကို lazy load လုပ်ပေးခြင်း (viewport ထဲ ဝင်လာမှသာ ပုံကို load လုပ်ခြင်း)။
- Browser က support ပေးတဲ့အခါ [WebP](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#webp) နဲ့ [AVIF](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types#avif_image) တို့လို ခေတ်မီ format တွေနဲ့ ပုံတွေကို ထုတ်ပေးခြင်း။

## Desktop hero image ထည့်သွင်းခြင်း (Adding the desktop hero image)

`<Image>` component ကို သုံးကြည့်ရအောင်။ `/public` folder ထဲကို ကြည့်လိုက်ရင် `hero-desktop.png` နဲ့ `hero-mobile.png` ဆိုပြီး ပုံနှစ်ပုံ ရှိနေတာကို တွေ့ရပါလိမ့်မယ်။ ဒီပုံနှစ်ပုံက လုံးဝမတူညီတဲ့ ပုံတွေဖြစ်ပြီး user ရဲ့ device က desktop လား mobile လားဆိုတာပေါ် မူတည်ပြီး ပြသပေးသွားမှာ ဖြစ်ပါတယ်။

`/app/page.tsx` ဖိုင်ထဲမှာ [`next/image`](https://nextjs.org/docs/api-reference/next/image) ကနေ component ကို import လုပ်ပါ။ ပြီးရင် comment အောက်မှာ ပုံကို ထည့်ပေးပါ:

/app/page.tsx

@@CODE_7@@

ဒီနေရာမှာ `width` ကို `1000` နဲ့ `height` ကို `760` pixels လို့ သတ်မှတ်ပေးထားပါတယ်။ Layout shift မဖြစ်အောင် ပုံတွေရဲ့ `width` နဲ့ `height` ကို သတ်မှတ်ပေးထားတာက ကောင်းတဲ့ အလေ့အကျင့်တစ်ခုဖြစ်ပြီး ဒီတန်ဖိုးတွေဟာ မူရင်းပုံရဲ့ aspect ratio နဲ့ **တစ်ထပ်တည်းတူညီ** နေသင့်ပါတယ်။ ဒီတန်ဖိုးတွေက ပုံကို render လုပ်ပြမယ့် အရွယ်အစား _မဟုတ်ဘဲ_ aspect ratio ကို သိရှိနိုင်ဖို့ အသုံးပြုတဲ့ တကယ့် ပုံဖိုင်အစစ်ရဲ့ အရွယ်အစားသာ ဖြစ်ပါတယ်။

Mobile screen တွေမှာ ပုံကို DOM ထဲကနေ ဖယ်ရှားဖို့ `hidden` class နဲ့ desktop screen တွေမှာ ပုံကို ပြသဖို့ `md:block` class တို့ကို သုံးထားတာကိုလည်း သတိထားမိပါလိမ့်မယ်။

အခုဆိုရင် home page က အောက်ပါပုံစံအတိုင်း မြင်ရမှာ ဖြစ်ပါတယ်:

@@IMG_2|alt=Custom font နဲ့ hero image ထည့်သွင်းပြီး style လုပ်ထားတဲ့ home page ပုံ။@@

## လေ့ကျင့်ခန်း: Mobile hero image ထည့်သွင်းခြင်း (Practice: Adding the mobile hero image)

အခု ကိုယ်တိုင် လုပ်ကြည့်ရမယ့် အလှည့်ပါ! ခုနက ထည့်လိုက်တဲ့ ပုံရဲ့ အောက်မှာ `hero-mobile.png` အတွက် နောက်ထပ် `<Image>` component တစ်ခု ထပ်ထည့်ပေးပါ။

- ပုံမှာ `width` ကို `560` နဲ့ `height` ကို `620` pixels ရှိရပါမယ်။
- Mobile screen တွေမှာ ပြသပြီး desktop မှာ ဖျောက်ထားရပါမယ် - desktop နဲ့ mobile ပုံတွေ မှန်မှန်ကန်ကန် ပြောင်းလဲပြသမှု ရှိမရှိ စစ်ဆေးဖို့ dev tools ကို သုံးကြည့်နိုင်ပါတယ်။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ချဲ့ကြည့်ပါ။
**`[SOLUTION-START]`** 
@@CODE_8@@
**`[SOLUTION-END]`**

ကောင်းလိုက်တာ! အခုဆိုရင် home page မှာ custom font နဲ့ hero image တွေ စုံစုံလင်လင် ရှိနေပါပြီ။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

မှန် သို့မဟုတ် မှား: အတိုင်းအတာ (dimensions) သတ်မှတ်မထားတဲ့ ပုံတွေနဲ့ web font တွေဟာ layout shift ဖြစ်လေ့ရှိတဲ့ အကြောင်းရင်းတွေထဲမှာ ပါဝင်ပါတယ်။

A

မှန်

B

မှား

## ထပ်ဆင့်ဖတ်ရန် (Recommended reading)

Remote image တွေကို optimize လုပ်တာနဲ့ local font ဖိုင်တွေကို အသုံးပြုတာအပါအဝင် ဒီခေါင်းစဉ်တွေနဲ့ ပတ်သက်ပြီး ထပ်လေ့လာစရာတွေ အများကြီး ရှိပါသေးတယ်။ Font တွေနဲ့ ပုံတွေအကြောင်း ပိုပြီး နက်နက်နဲနဲ လေ့လာချင်ရင် အောက်ပါ link တွေမှာ ကြည့်ရှုနိုင်ပါတယ်:

- [Image Optimization လမ်းညွှန် (Image Optimization Docs)](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Font Optimization လမ်းညွှန် (Font Optimization Docs)](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [ပုံများဖြင့် Web စွမ်းဆောင်ရည် မြှင့်တင်ခြင်း (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)
- [Web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
- [Core Web Vitals က SEO အပေါ် ဘယ်လို သက်ရောက်မှု ရှိသလဲ (How Core Web Vitals Affect SEO)](https://vercel.com/blog/how-core-web-vitals-affect-seo)
- [Indexing လုပ်ငန်းစဉ်တစ်လျှောက် Google က JavaScript ကို ဘယ်လို ကိုင်တွယ်သလဲ (How Google handles JavaScript throughout the indexing process)](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)

<!-- NEW-TERMS
- custom font | KEEP | custom font | စနစ်မူရင်းမဟုတ်သော Google Fonts ကဲ့သို့ font များ
- hero image | KEEP | hero image | စာမျက်နှာ၏ အဓိက မျက်နှာစာပုံ
- performance | MY+EN | စွမ်းဆောင်ရည် (performance) | Website/Application စွမ်းဆောင်ရည်
- Cumulative Layout Shift | KEEP | Cumulative Layout Shift | Google Core Web Vitals တိုင်းတာချက် နာမည်
- layout shift | KEEP | layout shift | Element များ မမျှော်လင့်ဘဲ နေရာရွေ့သွားခြင်း
- metric | MY+EN | တိုင်းတာချက် (metric) | စွမ်းဆောင်ရည် တိုင်းတာသည့် စံနှုန်း
- user experience | MY+EN | အသုံးပြုသူအတွေ့အကြုံ (user experience) | User ၏ အသုံးပြုရမှု အတွေ့အကြုံ
- fallback font | KEEP | fallback font | Custom font load မပြီးမီ အစားထိုးပြသည့် font
- system font | KEEP | system font | စက်/OS တွင် မူရင်းပါဝင်သည့် font
- build time | KEEP | build time | Application ကို build လုပ်ချိန်
- runtime | KEEP | runtime | Application ကို run နေချိန်
- network request | KEEP | network request | Server သို့ ပေးပို့သော network တောင်းဆိုမှု
- subset | KEEP | subset | Font တစ်ခုထဲမှ လိုအပ်သော စာလုံးအစုအဝေး (ဥပမာ latin)
- dev tools | KEEP | dev tools | Browser developer tools
- font weight | KEEP | font weight | စာလုံးအထူအပါး (ဥပမာ 400, 700)
- responsive | KEEP | responsive | Screen အရွယ်အစားအလိုက် လိုက်လျောညီထွေ ပြောင်းလဲနိုင်မှု
- viewport | KEEP | viewport | Browser တွင် လက်ရှိမြင်နေရသော မျက်နှာပြင်ဧရိယာ
- lazy load / lazy loading | KEEP | lazy load / lazy loading | Viewport ထဲ ဝင်လာမှ load လုပ်ခြင်း
- aspect ratio | KEEP | aspect ratio | ပုံ၏ အလျားနှင့် အနံ အချိုးအစား
- DOM | KEEP | DOM | Document Object Model
- WebP / AVIF | KEEP | WebP / AVIF | ခေတ်မီပုံ file format များ
-->
````

---

## You

MODE: TEACH
CHAPTER: 03
SOURCE: https://nextjs.org/learn/dashboard-app/optimizing-fonts-images
ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။

---
## Thoughts
**Analyzing Teach Mode**

I'm currently reviewing the rules for `MODE: TEACH`. I've just absorbed the initial input including the source URL. My focus now is on understanding all the associated rules, specifically for chapter 03, as defined by the provided data, and in the context of the linked resource.


**Clarifying Apostrophe Usage**

I'm now zeroing in on the correct character for apostrophes within the chapter content. The focus is ensuring consistent usage of the curly apostrophe (U+2019) across all quizzes and headings. This will directly affect the placement comments and the integrity of the rendered output. I'm checking the source to verify that all quizzes use the same curly apostrophe.

**Verifying Exact Matches**

I'm now cross-referencing the system prompt example with the translated markdown output, paying close attention to the quiz headings. My recent findings show the importance of exact string matching, specifically the inclusion of the curly apostrophe (’) in the parenthetical translations. I'm focusing on how `#n` is handled when the headings are identical. My next step will be to resolve how to format the first occurrence of identical headings.


**Interpreting `#n` Logic**

I've just confirmed the `#n` behavior: it indeed renders as `#1` for the first quiz and increments with each subsequent quiz. This makes sense. I've also pivoted to examining the `@INTRO` section, specifically the callout insertion point. After review, it appears the callout should be inserted between the H1 and the first H2. I am now looking at where to place callouts. The intro section between the H1 and first H2 is only two lines of text.


**Deciding Callout Placement**

I've determined `@INTRO` sections are transitions and will be skipped. Now I'm methodically inspecting each heading in Chapter 03. I've confirmed that "Why optimize fonts?" requires a teaching callout after it, with the comment `<!-- AFTER: Why optimize fonts? -->`. The following quiz needs a callout after it, and the next heading "Adding a primary font" also gets a teaching callout. I'll need to remember the order.


**Determining Callout Inclusion**

I'm now methodically reviewing additional headings within Chapter 03. I've confirmed that the "Practice: Adding a secondary font" practice exercise should have a teaching callout inserted after it, as indicated by the associated comment. I'm focusing now on the "Why optimize images?" and the "`<Image>` component" headings. I'll need to remember the order of these callouts for proper implementation.


**Confirming Callout Locations**

I'm now methodically reviewing additional headings, and I've confirmed more callout placements in Chapter 03. Specifically, "The `<Image>` component" requires a teaching callout after it, consistent with the instruction. I will also be adding one after "Adding the desktop hero image" and another one after "Practice: Adding the mobile hero image". I am remembering that the third quiz will also have an answer callout included.


**Verifying Callout Formatting**

I've just added the quiz callout based on the comment, and will continue reviewing the remaining callout requirements. I am confirming the skip on headings containing link lists. Now I am carefully reviewing the callout formatting, ensuring the content mirrors the given template, and the Markdown is rendered as expected. I need to make sure the translations are accurate and properly formatted.


**Validating Title Formats**

I'm now focusing on the specific format for the quiz titles within the Myanmar headings. I'm carefully reviewing each example to ensure the Markdown and the Myanmar translation match, including punctuation. I'm paying close attention to the rules for handling sections where a field doesn't apply; I am going to skip them.


**Analyzing Paragraph Structure**

I'm now examining the paragraph structure for the translated quiz answers, ensuring each of "Key Idea", "Why?", and "How?" sections are fleshed out with a minimum of a full paragraph. I'm focusing on providing in-depth explanations, not just one-line answers, especially in Myanmar. I am also making sure to adhere to the daily life analogies only rule.


**Refining Code Exclusion**

I'm now carefully re-evaluating the callout instructions, focusing on code snippets. I've realized the critical point: I should only use code that is explicitly stated in the chapter text. In the practice callouts, I must explain the approach, provide hints and conceptual steps, and never provide full code solutions. This code-exclusion rule is critical, I must focus on this.


**Excluding Code Details**

I'm now carefully revisiting the code examples, after identifying all the actual code in the content. I'm focusing on strictly adhering to the "no made-up code" policy. I'm building out full conceptual explanations, without adding any code, in the practice callouts, ensuring that only information found directly in the chapter prose is used.


**Confirming Code Content**

I am now meticulously verifying that I only use code snippets already present in the chapter text. I'm focusing on the "Adding the desktop hero image" and "Practice: Adding the mobile hero image" sections. I've re-read both sections to fully understand the code snippets already provided. I'm making sure my explanations in the practice callouts stay 100% true to the provided prose in the chapter.


**Constructing Flowchart**

I'm now designing a Mermaid diagram for the "Why optimize fonts?" callout, based solely on the chapter's content, and including alt text with double quotes. I'm focusing on creating a concise flowchart, ensuring all nodes have labels within double quotes, and remaining under eight nodes. I am paying very close attention to making sure I adhere to the content of the chapter and only use its prose.


**Constructing Flowchart Diagram**

I've crafted a Mermaid flowchart diagram depicting font optimization. It has exactly five nodes, and the labels are all in double quotes as instructed. The process is now perfectly clear, and rendered correctly. I've re-read paragraph 2 of "Why optimize fonts?" carefully, and my flowchart is 100% true to that provided prose. I've tested that the Mermaid chart renders correctly.


**Verifying Backtick Usage**

I've just confirmed that triple backticks are permissible within the outer quadruple-backtick fence, based on system instructions. My attention is now on potential issues with special characters within Mermaid diagram labels, particularly within double quotes. I will ensure labels remain clean and that any `/` or `()` characters are handled correctly.


**Refining Diagram Labels**

I'm now refining the Mermaid flowchart, ensuring the labels within double quotes are exceptionally clean to avoid parser issues. I've rephrased the node labels in the "Why optimize fonts?" diagram, and ensured that no parentheses or slashes are used. The priority is to guarantee correct rendering of the flowchart.

I am now ensuring the Myanmar translation adheres to the glossary.


**Translating Key Terms**

I'm now focusing on ensuring consistent Myanmar translations of key technical terms throughout the content, specifically referencing the glossary. I'm prioritizing accurate translations and maintaining a polite tone. I am ensuring that specific terms have the correct first usage designation, such as "စွမ်းဆောင်ရည် (performance)" at first instance and "စွမ်းဆောင်ရည်" thereafter.

I'm making sure to adhere to the translation and glossary requirements to maintain consistency and clarity in the translated output.


**Validating Grammar Usage**

I'm now carefully reviewing the grammar to validate the usage of appropriate punctuation: `၊` and `။`. I'm confirming the use of Arabic numerals, `0-9`, and actively avoiding the use of `-သည်` and `-၏`. Emoji usage is strictly limited to `📘` and `🧪` and the quiz callout has NO emoji. I'm carefully reviewing the title for the teaching callout.

I am meticulously drafting the teaching callout block, and verifying every field.

**Translating Explanation**

I'm now translating the "Why optimize fonts?" explanation into Myanmar. I'm focusing on clarity and conciseness, referencing the provided glossary and daily-life analogies. I am now making sure the translation maintains the same tone, and accurately conveys the meaning of each technical term, ensuring that all terms are understood by the reader.

I have just finished the Myanmar translation.


**Translating Flowchart**

I'm now translating the "Why optimize fonts?" flowchart labels into Myanmar, ensuring they are accurate and concise. I'm carefully maintaining the original meaning while adapting to the glossary terms and sentence structure, and ensuring all labels are within double quotes. The flowchart is critical to the understanding of the content.

I've just finished translating the flowchart.


**Translating Technical Terms**

I'm now translating the technical terms related to font optimization into Myanmar, including concepts like fallback fonts and build-time font downloads, drawing from the glossary and maintaining consistent phrasing. The goal is to accurately convey the technical details with clarity and precision for the reader.

I have just finished the translations.


**Translating Analogy**

I am now translating the daily life analogy from the "Why optimize fonts?" explanation into Myanmar, aiming for a relatable and clear comparison. The analogy uses the restaurant table setting and menu example to illustrate font optimization principles. I am ensuring that it maintains its effectiveness and clarity.

I've just finished the translation and am now ready to move forward.


**Refining Analogies**

I'm now refining the Myanmar translation of the restaurant analogy to be even more accessible. I'm focusing on ensuring the language flows naturally and the comparison of a prepared menu to font optimization is clear and accurate. I'm also now carefully reviewing the text to make sure the flow is complete, and that the text is easy to understand.


**Evaluating Question Relevance**

I'm now determining whether to include the provided "fallback font" question. My current focus is validating the direct relevance of this content. I'll need to consider this question's relevance for inclusion in the callout. My priority is ensuring this question has a clear, easily understandable translation.

I'm carefully reviewing and deciding the relevance.


**Formulating Quiz Answers**

I'm now carefully crafting the answer section for the quiz, ensuring the structure aligns with the instructions. I'm prioritizing accuracy in the Myanmar translation and concise explanations. The focus is to clearly convey why the correct answer is correct, and why others are wrong. I am avoiding made-up code.

I've just finished verifying the answer and options.


**Translating Font Integration**

I am now translating the explanation for adding a primary font into Myanmar, focusing on clarity and using the glossary terms. I have to make sure to cover how it integrates with the existing static assets to minimize network requests and optimize performance. I am prioritizing a clear explanation of font inclusion.

I've just finished the translation and will now move on.


**Translating Font Integration**

I'm now translating the explanation for adding a primary font into Myanmar. I'm prioritizing accuracy, referencing the glossary terms. The translated content needs to clearly convey how font integration works with static assets. The "Why?" section discusses the benefits of this approach. I am ensuring code maintainability is easily understood.


**Refining Quiz Explanations**

I'm now carefully reviewing and refining the "How?" answer within the quiz. I'm focusing on ensuring it's clear and concise in Myanmar, adhering to the provided structure. I'm prioritizing accuracy, clarity, and relevance, including using daily life examples to illustrate the concept.

I've just finished refining and the text is now clear.


**Translating Integration Steps**

I'm now translating the technical details on integrating the `Inter` font, detailing the import from `/google` module and subset configuration. I'm focusing on accurately translating the code snippets from the text and applying this to the `/app/layout.tsx` file. I am explaining that the use of the `antialiased` class in the `<body>` element is for improved rendering.


**Validating Code Explanations**

I'm now carefully reviewing my Myanmar translations and explanations, specifically the section on integrating the `Inter` font. I'm focusing on ensuring accuracy, using glossary terms and daily-life analogies. I am checking the code explanations, especially the use of Tailwind's `antialiased` class in the `<body>` element, to ensure proper clarity.



**Verifying Myanmar Translation**

I'm now methodically verifying the Myanmar translation. I've translated the explanation about smoother font rendering and fallback font integration, including the dev tools verification instructions. I'm focusing on accuracy and clarity, ensuring the terms are correct and the steps are easily understood by the reader.


**Translating Secondary Font**

I am now translating the teaching callout for adding a secondary font, ensuring the Myanmar translation uses clear and concise language. I'm focusing on providing hints and a conceptual approach for the practice exercise, without including any code solutions. I'm following instructions, and I'm using the 📘 emoji in the title.

I have just finished the translation and am now ready to move forward.


**Translating Practice Exercise**

I'm now translating the practice exercise details in the Myanmar language. The focus is on translating the instructions to add a secondary font, specifically the `Lusitana` font. I'll translate the practice exercise, and the rationale behind using a secondary font, referencing the glossary and maintaining clarity and consistency. The key is to be clear, concise, and accurate in my translation.



**Translating Code Hints**

I'm now translating the hints for the practice exercise on adding a secondary font to Myanmar. I'm focusing on guiding the user conceptually, as well as providing clear hints for the import process, ensuring the translation is clear and concise, without giving away code. I am following all instructions.

I've just finished the translation.


**Translating Exercise Hints**

I'm now translating the hints for the practice exercise on how to configure and use the `Lusitana` font. I am making sure to accurately render the steps needed to configure the weights. I am avoiding code solutions and focusing on clear conceptual guidance.



**Uncommenting Logo Component**

I'm now focusing on the `<AcmeLogo />` component, which had been commented out. I need to uncomment this section. I will be translating the daily-life analogy, which compares font optimization to having different pens and highlighting tools for a document, using various font weights.


**Refining Exercise Guidance**

I'm now carefully reviewing and refining the hints for the "Practice: Adding a secondary font" exercise, focusing on clear and accurate Myanmar translations. I am ensuring that the guidance remains conceptual, using daily life analogies without including explicit code solutions. I'm focusing on providing context.



**Translating Quiz Answers**

I'm now translating the quiz answer about the importance of specifying font weights, explaining why both the subset and font weights need specification when integrating the `Lusitana` font. I'll translate the explanation for the question and answer, and I'll confirm that the translation and explanation are correct, and complete. I am following all instructions.


**Optimizing Image Explanations**

I'm translating the section on optimizing images into Myanmar, focusing on the explanations. I'm prioritizing accuracy for key concepts like static assets and the `next/image` component. I am emphasizing the use of `next/image` to prevent layout shifts, ensuring that explanations are concise and easy to understand.


**Refining Image Optimization**

I'm now refining the Myanmar translation regarding image optimization. I am working on clarifying how `next/image` is crucial for preventing layout shifts and optimizing asset delivery. I'm focusing on ensuring accuracy, and easy comprehension. I am ensuring key concepts like static assets are clearly translated.


**Translating Image Assets**

I'm now translating the technical details regarding static image assets. I'm focusing on accurately translating concepts such as image placement within the `/public` folder and the use of the `<img>` tag and `next/image` to prevent layout shifts. I am making sure to convey how Next.js serves these as static assets.

I am finished with the translations and will move on.


**Clarifying Image Optimization**

I'm now translating the comparison between manual image optimization and using Next.js' `next/image` component to Myanmar, highlighting the benefits of automated optimization and lazy loading. I'll translate the daily life analogy, comparing manual image management to professional shipping services. This aims to communicate the component's advantages clearly.


**Translating Asset Comparisons**

I am now translating the explanation comparing manual image optimization to Next.js' `next/image` component into Myanmar. I've focused on using the provided daily life analogy, comparing manual shipping to a professional shipping service. I want to emphasize automated optimization and lazy loading. This helps illustrate component advantages clearly.


**Formulating Quiz Question**

I'm now carefully crafting the quiz question regarding manual image optimization and Next.js, translating the question to Myanmar. I'll include the four tasks a developer handles when using a standard HTML `<img>` tag. The translation must be accurate. I am ensuring that the question is clear and well-formed.

I have just completed the translation.


**Translating Image Benefits**

I'm now translating the benefits of the `<Image>` component into Myanmar, focusing on clarity and conciseness, referencing all optimizations. I'm prioritizing accuracy for key concepts. The aim is to convey how the component automates optimization processes and lazy loading. I'm focusing on providing key details.


**Translating Asset Details**

I'm now translating the technical details regarding the static asset and image optimizations. I'm focusing on ensuring accuracy in conveying how the `<Image>` component automates these optimizations. My objective is to clearly explain how this component optimizes and dynamically adjusts image sizes for efficient delivery.



**Refining Optimization Explanations**

I'm now refining the Myanmar translation explaining the optimization tasks the `<Image>` component handles, and I'm ensuring all 4 of the described tasks are clearly conveyed. I will focus on ensuring all translations are precise and adhere to all instructions. I'm focusing on providing details.


**Translating Daily Analogies**

I'm now translating the Myanmar daily-life analogy, which compares image optimization to a smart chef serving dishes, and ensuring clarity. I'm focusing on making sure it resonates with the reader, and the analogy and the explanation are easily understandable. I am prioritizing accuracy in translating the key concepts and maintaining a natural flow.


**Refining Analogies**

I'm now refining the Myanmar translation of the chef analogy and lazy loading features to make sure the concept is clear. I'm prioritizing relatable examples for the reader and ensuring accuracy and clarity for the technical details. I'm making sure all concepts are clear for the reader.



**Finalizing Asset Integration**

I am now translating the teaching callout for adding the desktop hero image. I'm prioritizing accuracy in the Myanmar translation and concise explanations. The focus is now on ensuring it clearly conveys how to include the image with the `<Image>` component, preventing layout shifts, and the correct attributes.

I am finished translating the callout.


**Refining Asset Constraints**

I'm now translating the technical details, specifically how to display the desktop hero image only on desktop screens using the `:block` modifier in the CSS class. This is intended to prevent layout shifts. I'm focusing on ensuring clear and accurate Myanmar translations. I will include the "Why?" question.

I am finished and will move on.


**Refining Code Explanations**

I'm translating the section describing the image dimensions and integration of the `<Image>` component, ensuring clarity in Myanmar. I'm focusing on the `width` and `height` attributes and how they align with the original image's aspect ratio. The translation's accuracy is my priority, and I will be using appropriate verbiage.


**Validating Code Explanations**

I'm now carefully reviewing and refining the "Practice: Adding the mobile hero image" and the "Why?" sections, to ensure clear Myanmar translations. My focus is on concise instructions and conceptual explanations, especially regarding responsive design and using CSS classes. I'm focusing on ensuring accuracy in the translated content.


**Refining Hero Image Translations**

I am now carefully refining the Myanmar translation relating to the desktop hero image, ensuring that the explanation maintains accuracy and clarity. I'm focusing on the `:block` modifier, emphasizing how the code works to render the image on desktops and hide it on mobile devices to prevent layout shifts. I'm making sure all the code is clear.

I am finished.


**Validating Code Details**

I'm now methodically verifying the Myanmar translations for `width` and `height`, and layout shift. I'm confirming accuracy in my explanation of why those values are critical to provide, and how they contribute to maintaining the correct aspect ratio and preventing layout shifts, even though they don't specify the render size.

---


**Refining Code Exclusion**

I am now focusing on refining the Myanmar translations for all callouts, adhering strictly to the code exclusion policy and focusing only on providing conceptual guidance and hints. I'm focusing on ensuring accuracy in my explanation of how the mobile image is configured with `<Image>` component, ensuring its clarity.


**Refining Mobile Integration**

I'm now carefully translating the steps for integrating the mobile hero image, focusing on accuracy in Myanmar. The key is to clearly explain how to prevent the desktop hero image from displaying on mobile. This involved ensuring that mobile users will not see the desktop hero image. Now I need to add a mobile hero image.


**Translating Component Instructions**

I'm now translating instructions for the new `<Image>` component, including setting width, height, and alt text. I'll cover the visibility change, using Tailwind classes to show on mobile and hide on desktop. My focus is on concise, accurate Myanmar translations for each step, and clear, mobile-first design.


**Refining Quiz Explanations**

I'm translating the quiz questions, focusing on clear Myanmar explanations that maintain accuracy. I'm carefully translating the content for clarity and accuracy. I'm focusing on ensuring accuracy in the translated content and also making sure the analogy is clear. The translation is complete.


**Refining Answer Translations**

I'm now carefully translating the quiz answers on image optimization, focusing on clear explanations and analogies in Myanmar. I'm prioritizing providing key concept details, and ensuring that the explanations are easy for the reader to understand. I am also checking the formatting of the text.


**Refining Component Integration**

I'm now integrating the mobile image by translating instructions into Myanmar. I've focused on using the `<Image>` tag with `hero-mobile.png`, testing its responsiveness via browser tools. Next, I'll translate the questions, focusing on the mobile screen class and the screen switch in Myanmar.


**Refining Code Exclusion**

I'm now methodically verifying the translations to confirm that code snippets are excluded, and only conceptual guidance is provided in Myanmar. I'm reviewing the recent translation for the quiz, and confirming the instructions and explanations include the code-exclusion policy. I am going to verify the quiz answers as well.


**Verifying Checklist Items**

I'm now carefully verifying the remaining checklist items, confirming the single markdown fence and the absence of repeated chapter text. I'm cross-referencing all `<!-- AFTER: ... -->` comments, specifically with Myanmar headings, ensuring accurate character-by-character matches. This involves meticulously checking curly apostrophes.


**Confirming Translation Accuracy**

I'm now methodically verifying the translations, ensuring headings and quiz titles are accurate, especially character-by-character matches of curly apostrophes. I've checked the matching of all callout placement comments, as well as skipping `@INTRO` and recommended readings. I've confirmed quiz title accuracy for all instances.


**Refining Key Explanations**

I'm now carefully reviewing and refining quiz answer paragraphs to meet the criteria for "Key Idea," "Why?," and "How?" sections, ensuring each is a full paragraph or a paragraph and numbered list in Myanmar. I'm focusing on providing in-depth explanations and verifying that they adhere to daily life analogies.



**Refining Final Verifications**

I'm now meticulously reviewing all translations, double-checking for any unintended instances of `-သည်` or `-၏`. My focus is on ensuring compliance with the grammar guidelines and verifying all checklist items are accurately met. I'm verifying the character-by-character matches of curly apostrophes, verifying markdown fences, and also all of the other requirements.

I have completed the review.


## AI Studio

````markdown
<!-- AFTER: Why optimize fonts? -->
> [!teaching] 📘 Font တွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။
> **အဓိကအချက်:** Website တစ်ခုရဲ့ ဒီဇိုင်းမှာ font တွေက အရေးကြီးတဲ့ အခန်းကဏ္ဍကနေ ပါဝင်ပေမယ့် custom font တွေကို network ကနေ fetch လုပ်ပြီး load တင်ရတဲ့အခါ စွမ်းဆောင်ရည် (performance) နဲ့ မြင်ကွင်းတည်ငြိမ်မှုကို ထိခိုက်စေနိုင်ပါတယ်။ Next.js ရဲ့ `next/font` module က build time မှာပဲ font ဖိုင် (file) တွေကို ကြိုတင် download ဆွဲပြီး တခြား static asset တွေနဲ့အတူ host လုပ်ပေးတာကြောင့် user ဝင်ကြည့်ချိန်မှာ font အတွက် အပို network request တွေ ထပ်လုပ်စရာ မလိုတော့ပါဘူး။
>
> **ဘာကြောင့်လိုသလဲ:** Font တွေကို optimize မလုပ်ထားရင် browser က စာမျက်နှာကို စတင်ပြသချိန်မှာ fallback font ဒါမှမဟုတ် system font နဲ့ အရင် render လုပ်ထားရပြီး custom font ကို load လုပ်ပြီးသွားမှ ချက်ချင်း အစားထိုးပြောင်းလဲပစ်ရပါတယ်။ အဲဒီလို ပြောင်းလဲလိုက်တဲ့အခါ စာလုံးအရွယ်အစား၊ အကွာအဝေးနဲ့ layout တွေ ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားတဲ့ layout shift ဖြစ်ပေါ်တတ်ပါတယ်။ ဒါဟာ Google က website ရဲ့ စွမ်းဆောင်ရည်နဲ့ အသုံးပြုသူအတွေ့အကြုံ (user experience) ကို အကဲဖြတ်ရာမှာ သုံးတဲ့ Cumulative Layout Shift တိုင်းတာချက် (metric) ကို ထိခိုက်စေနိုင်တာမို့ font optimization က မရှိမဖြစ် လိုအပ်တာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ပုံမှန်အခြေအနေမှာ layout shift ဖြစ်ပုံနဲ့ `next/font` က ဖြေရှင်းပုံကို အောက်ပါအဆင့်တွေအတိုင်း နှိုင်းယှဉ်ကြည့်နိုင်ပါတယ်။
> 1. ပုံမှန် custom font fetch လုပ်ရတဲ့အခါ browser က fallback ဒါမှမဟုတ် system font နဲ့ စာသားကို အရင် render လုပ်ပြထားပြီး custom font ရောက်လာချိန်မှ အစားထိုးလိုက်တာကြောင့် စာလုံးအရွယ်အစားနဲ့ layout တွေ ပြောင်းသွားပါတယ်။
> 2. `next/font` module ကို သုံးလိုက်တဲ့အခါမှာတော့ Next.js က application ကို build လုပ်တဲ့အချိန် (build time) မှာကတည်းက font ဖိုင်တွေကို download ဆွဲယူထားလိုက်ပါတယ်။
> 3. အဲဒီနောက် application ရဲ့ တခြား static asset တွေနဲ့အတူ တစ်နေရာတည်းမှာ host လုပ်ထားပေးတာကြောင့် user ဝင်ကြည့်ချိန်မှာ font အတွက် အပို network request ထပ်ပို့ဖို့ မလိုဘဲ စွမ်းဆောင်ရည် ထိခိုက်မှုနဲ့ layout shift ကို ရှောင်ရှားနိုင်ပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["စာမျက်နှာ စတင် render လုပ်"] --> B["Fallback သို့မဟုတ် System font ပြ"]
>     B --> C["Custom font ကို load လုပ်ပြီး"]
>     C --> D["Font အစားထိုး ပြောင်းလဲ"]
>     D --> E["စာလုံးနဲ့ Layout ပြောင်းပြီး နေရာရွေ့"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ခုမှာ မီနူးစာအုပ်ကို ကြိုတင်ပုံနှိပ်ပြင်ဆင်ထားတာနဲ့ တူပါတယ်။ ဧည့်သည်စားပွဲပေါ် ထိုင်ပြီးမှ မီနူးစာအုပ်အသစ်ကို အပြင်ဆိုင်ကနေ ပြေးဝယ်ပြီး လဲပေးနေရရင် စားပွဲပေါ်က ပန်းကန်တွေ နေရာရွှေ့ရ၊ စောင့်ရနဲ့ အဆင်မပြေ ဖြစ်တတ်ပါတယ်။ ဆိုင်မဖွင့်ခင်ကတည်းက မီနူးစာအုပ်ကို ဆိုင်ထဲမှာ အသင့်ပြင်သိမ်းထားလိုက်ရင်တော့ ဧည့်သည်ရောက်တာနဲ့ ချက်ချင်း ချပေးနိုင်သလိုမျိုးပါပဲ။
>
> **သတိပြုရန်:** Custom font တွေကို runtime မှာ network ကနေ သီးခြား fetch လုပ်နေရသရွေ့ စွမ်းဆောင်ရည်ကို ထိခိုက်စေနိုင်တာကို သတိထားရပါမယ်။ `next/font` module ကို သုံးမှသာ build time မှာ static asset အဖြစ် ထည့်သွင်းသိမ်းဆည်းပေးတာ ဖြစ်ပါတယ်။
>
> > [!question]- Browser က fallback font ကနေ custom font ကို ပြောင်းလိုက်တဲ့အခါ ဘာကြောင့် layout shift ဖြစ်ရတာလဲ။
> > **အဖြေ:** Fallback font နဲ့ custom font တို့ရဲ့ စာလုံးအရွယ်အစား၊ အကွာအဝေးတွေ မတူညီနိုင်တာကြောင့် browser က စာသားကို အစားထိုးပြောင်းလဲလိုက်တဲ့အခါ layout ပြောင်းသွားပြီး ဘေးပတ်လည်က element တွေ နေရာရွေ့သွားလို့ ဖြစ်ပါတယ်။

<!-- AFTER: It’s time to take a quiz! #1 -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** D — `next/font` module ကို သုံးတဲ့အခါ Next.js က build time မှာပဲ font ဖိုင်တွေကို download ဆွဲပြီး application ရဲ့ တခြား static asset တွေနဲ့အတူ host လုပ်ထားပေးပါတယ်။ ဒါကြောင့် user ဝင်ကြည့်ချိန်မှာ font အတွက် အပို network request တွေ ထပ်ပို့စရာ မလိုတော့ဘဲ စွမ်းဆောင်ရည် ထိခိုက်မှု မရှိအောင် ကာကွယ်ပေးနိုင်ပါတယ်။

<!-- AFTER: Adding a primary font -->
> [!teaching] 📘 Primary font ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Next.js application တစ်ခုလုံးမှာ အဓိကအသုံးပြုမယ့် primary font ကို ထည့်သွင်းဖို့အတွက် `/app/ui/fonts.ts` လို သီးသန့်ဖိုင်တစ်ခုထဲမှာ `next/font/google` ကနေ font ကို import လုပ်သတ်မှတ်ပြီး `/app/layout.tsx` ထဲက `<body>` element မှာ ချိတ်ဆက်ပေးရပါတယ်။ အဲဒီလို `<body>` မှာ ထည့်ပေးလိုက်ခြင်းအားဖြင့် application တစ်ခုလုံးအပေါ်မှာ အဲဒီ font အလိုအလျောက် သက်ရောက်သွားစေပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Application ထဲက စာမျက်နှာတိုင်း၊ component တိုင်းမှာ primary font ကို တစ်နေရာစီ လိုက်ထည့်နေမယ့်အစား `fonts.ts` ထဲမှာ စုစည်းသတ်မှတ်ထားပြီး `<body>` element တစ်ခုတည်းမှာ ထည့်ပေးလိုက်တာက code ကို သပ်ရပ်စေပြီး စီမံခန့်ခွဲရ ပိုလွယ်ကူစေပါတယ်။ ဒါ့အပြင် subset ကို `'latin'` လို တိတိကျကျ ရွေးချယ်သတ်မှတ်ပေးခြင်းအားဖြင့် လိုအပ်တဲ့ စာလုံးအစုအဝေးကိုပဲ load လုပ်နိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Primary font ထည့်သွင်းပုံ အဆင့်ဆင့်က အောက်ပါအတိုင်း ဖြစ်ပါတယ်။
> 1. `/app/ui` folder ထဲမှာ application တစ်ခုလုံးသုံးမယ့် font တွေကို စုစည်းသိမ်းဆည်းဖို့ `fonts.ts` ဖိုင်အသစ်ကို အရင်ဆုံး ဖန်တီးပါတယ်။
> 2. `next/font/google` module ကနေ `Inter` font ကို import လုပ်ပြီး ကိုယ် load လုပ်ချင်တဲ့ `'latin'` subset ကို သတ်မှတ်ပေးပါတယ်။
> 3. ပြီးရင် `/app/layout.tsx` ဖိုင်ထဲက `<body>` element မှာ `Inter` font နဲ့အတူ font ကို ပိုမိုချောမွေ့သပ်ရပ်စေတဲ့ Tailwind ရဲ့ `antialiased` class ကိုပါ ထည့်သွင်းအသုံးပြုပါတယ်။
> 4. နောက်ဆုံးမှာ browser dev tools ကို ဖွင့်ပြီး `body` element ကို ရွေးကြည့်လိုက်ရင် styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` တို့ သက်ရောက်နေတာကို တွေ့မြင်ရမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်အိမ်လုံးမှာ တူညီတဲ့ မီးအလင်းရောင်ရဖို့ အခန်းတိုင်းကို ဓာတ်မီးတစ်လက်စီ လိုက်ထွန်းမနေဘဲ အိမ်မကြီးရဲ့ ပင်မမီးခလုတ်ခုံကနေ မီးလုံးအမျိုးအစား တစ်ခါတည်း တပ်ဆင်ဖွင့်လိုက်တာနဲ့ တူပါတယ်။ `<body>` element မှာ `Inter` ကို ထည့်လိုက်တာဟာ စာမျက်နှာအားလုံးဆီ အလိုအလျောက် ရောက်ရှိသွားစေတဲ့ ပင်မခလုတ်နဲ့ အတူတူပါပဲ။
>
> **သတိပြုရန်:** Tailwind ရဲ့ `antialiased` class ဟာ မဖြစ်မနေ ထည့်ရမယ့် class တစ်ခု မဟုတ်ပေမယ့် font ကို ပိုချောမွေ့သပ်ရပ်စေဖို့ ထည့်သုံးပေးထားတာ ဖြစ်ပါတယ်။ ဒါ့အပြင် dev tools ထဲမှာ `Inter` တင်မကဘဲ `Inter_Fallback` ပါ တွဲတွေ့ရမှာဖြစ်ပြီး အဲဒါက Next.js က fallback font ကို စနစ်တကျ တွဲဖက်ပြင်ဆင်ပေးထားတာကြောင့် ဖြစ်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `Inter` font ကို `<body>` မှာ ထည့်ပြီးတဲ့အခါ browser ကို ဖွင့်ပြီး dev tools ထဲက `body` element ကို ရွေးကြည့်ပါ။ Styles အောက်မှာ `Inter` နဲ့ `Inter_Fallback` နှစ်ခုလုံး ဝင်နေပြီလားဆိုတာ ကိုယ်တိုင် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Inter font ကို /app/page.tsx အစား /app/layout.tsx ထဲက <body> element မှာ ဘာကြောင့် ထည့်ပေးရတာလဲ။
> > **အဖြေ:** `<body>` element မှာ ထည့်ပေးလိုက်ခြင်းအားဖြင့် စာမျက်နှာတစ်ခုတည်းမှာတင် မကဘဲ application တစ်ခုလုံးအပေါ်မှာ `Inter` font အလိုအလျောက် သက်ရောက်သွားစေဖို့ ဖြစ်ပါတယ်။

<!-- AFTER: Practice: Adding a secondary font -->
> [!teaching] 📘 လေ့ကျင့်ခန်း: Secondary font ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Application တစ်ခုလုံးအတွက် primary font ထားရှိသလိုမျိုး သတ်မှတ်ထားတဲ့ element တွေအတွက်ပဲ secondary font တွေကို ထပ်မံထည့်သွင်းနိုင်ပါတယ်။ ဒီလေ့ကျင့်ခန်းမှာ `Lusitana` font ကို subset အပြင် font weight တွေနဲ့ပါ သတ်မှတ်ပြီး `/app/page.tsx` ထဲက `<p>` element မှာ သီးသန့်အသုံးပြုကြည့်ရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Design တစ်ခုမှာ စာကိုယ်အတွက် primary font ကို သုံးပြီး တချို့စာပိုဒ်တွေ ဒါမှမဟုတ် component တွေမှာတော့ ထူးခြားပေါ်လွင်တဲ့ secondary font ကို တွဲဖက်အသုံးပြုရလေ့ ရှိပါတယ်။ Font တိုင်းမှာ ပါဝင်တဲ့ font weight (စာလုံးအထူအပါး) တွေ မတူညီတာကြောင့် ကိုယ်သုံးမယ့် weight တွေကိုပါ တိတိကျကျ ရွေးချယ်သတ်မှတ်ပေးဖို့ လိုအပ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ဒီလေ့ကျင့်ခန်းကို ဖြေရှင်းဖို့ အောက်ပါ ချဉ်းကပ်နည်းအဆင့်တွေအတိုင်း စဉ်းစားလုပ်ဆောင်ကြည့်ပါ။
> 1. ပထမဦးစွာ `/app/ui/fonts.ts` ဖိုင်ထဲမှာ `Inter` ကို import လုပ်ခဲ့တဲ့ ပုံစံအတိုင်း `Lusitana` font ကို ထပ်မံ import လုပ်ပြီး export ပေးဖို့ ပြင်ဆင်ပါ။
> 2. `Lusitana` ကို သတ်မှတ်တဲ့အခါ `'latin'` subset အပြင် font weight အမျိုးမျိုး (ဥပမာ normal အတွက် `400` နဲ့ bold အတွက် `700`) ကိုပါ ထည့်သွင်းပေးဖို့ မမေ့ပါနဲ့။
> 3. ဘယ် weight option တွေ ပေးရမလဲ မသေချာရင် code editor ထဲမှာ ပြနေတဲ့ TypeScript error ကို စစ်ကြည့်တာ ဒါမှမဟုတ် Google Fonts website မှာ `Lusitana` ကို ရှာပြီး ရနိုင်တဲ့ option တွေကို ကြည့်တာမျိုး လုပ်နိုင်ပါတယ်။
> 4. ပြီးရင် `/app/page.tsx` ထဲကို `Lusitana` ကို import လုပ်ပြီး `<p>` element မှာ ထည့်ပေးပါ။ နောက်ဆုံးအနေနဲ့ `Lusitana` ကို သုံးထားလို့ comment ပိတ်ထားခဲ့တဲ့ `<AcmeLogo />` component ကိုပါ uncomment ပြန်ဖွင့်ပေးဖို့ လိုပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာစီစာရိုက်လုပ်တဲ့အခါ စာပိုဒ်အားလုံးကို ရိုးရိုးခဲတံတစ်ချောင်းတည်းနဲ့ ရေးထားပြီး အရေးကြီးစာသားတချို့ကိုပဲ အထူအပါးရွေးလို့ရတဲ့ မင်တံအထူးတစ်ချောင်း ထပ်ဝယ်ပြီး ရေးခြယ်သလိုပါပဲ။ အဲဒီမင်တံမှာလည်း ခပ်ပါးပါး (`400`) နဲ့ ခပ်ထူထူ (`700`) ဆိုပြီး ကိုယ်သုံးမယ့် အရွယ်အစားကိုပဲ ရွေးယူသွားတဲ့ သဘော ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Font တိုင်းမှာ ရနိုင်တဲ့ weight option တွေ မတူညီကြပါဘူး။ `Lusitana` လို font မျိုးမှာ weight option မထည့်ပေးမိရင် TypeScript error တက်နိုင်သလို `<AcmeLogo />` component ကို uncomment ပြန်မဖွင့်မိရင်လည်း logo ပေါ်မလာဘဲ ကျန်နေနိုင်တာကို သတိပြုပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အဖြေ code ကို ချက်ချင်း ချဲ့မကြည့်သေးဘဲ `fonts.ts` ထဲမှာ `Lusitana` ကို `400` နဲ့ `700` weight တွေနဲ့ အရင်ထည့်ကြည့်ပါ။ Error တက်လာရင် editor ထဲက TypeScript error message ကို ဖတ်ပြီး ကိုယ်တိုင် ပြင်ဆင်ကြည့်ပြီးမှ `<p>` element နဲ့ `<AcmeLogo />` ကို စမ်းသပ်ပါ။
>
> > [!question]- Lusitana font ကို ထည့်သွင်းတဲ့အခါ subset အပြင် font weight တွေကိုပါ ဘာကြောင့် ထပ်ပြီး သတ်မှတ်ပေးရတာလဲ။
> > **အဖြေ:** ကိုယ်အသုံးပြုမယ့် `400` (normal) နဲ့ `700` (bold) လို စာလုံးအထူအပါးပုံစံတွေကို တိတိကျကျ load လုပ်နိုင်ဖို့နဲ့ TypeScript က လိုအပ်တဲ့ option တွေကို ပြည့်စုံအောင် သတ်မှတ်ပေးဖို့ ဖြစ်ပါတယ်။

<!-- AFTER: Why optimize images? -->
> [!teaching] 📘 ပုံတွေကို ဘာကြောင့် optimize လုပ်ရသလဲ။
> **အဓိကအချက်:** Next.js က အပေါ်ဆုံးအဆင့် `/public` folder အောက်မှာ ပုံတွေလို static asset တွေကို ထားရှိပြီး application ထဲကနေ ညွှန်းဆိုသုံးစွဲနိုင်အောင် ထုတ်ပေးနိုင်ပါတယ်။ ဒါပေမယ့် သာမန် HTML `<img>` tag ကိုပဲ သုံးမယ်ဆိုရင် ပုံတွေကို screen အမျိုးမျိုးနဲ့ ကိုက်ညီအောင် ညှိတာကနေ layout shift ကာကွယ်တာအထိ အကုန် ကိုယ်တိုင် manual လိုက်လုပ်နေရမှာဖြစ်လို့ `next/image` component ကို သုံးပြီး အလိုအလျောက် optimize လုပ်သင့်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Web development မှာ Image Optimization ဟာ သီးခြားကျွမ်းကျင်မှုတစ်ခုအဖြစ်တောင် သတ်မှတ်ရလောက်အောင် ကျယ်ပြန့်ပြီး အရေးကြီးတဲ့ အပိုင်းတစ်ခု ဖြစ်ပါတယ်။ ပုံတွေကို optimize မလုပ်ဘဲ HTML `<img>` နဲ့ ဒီအတိုင်း ထည့်လိုက်ရင် screen အရွယ်အစားအလိုက် ပုံအချိုးမညီတာ၊ mobile လို screen သေးတဲ့ device တွေဆီ ဖိုင်အရွယ်အစားကြီးတဲ့ ပုံတွေ ပို့မိတာ၊ ပုံ load တက်ချိန်မှာ layout shift ဖြစ်တာနဲ့ user မမြင်ရသေးတဲ့ viewport အပြင်ဘက်က ပုံတွေကိုပါ တစ်ပြိုင်တည်း load ဆွဲမိတာမျိုးတွေ ဖြစ်တတ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** ပုံတွေကို static asset အဖြစ် ထားရှိပုံနဲ့ optimize လုပ်ဖို့ လိုအပ်တဲ့ အချက်တွေကို အောက်ပါအတိုင်း နားလည်ထားနိုင်ပါတယ်။
> 1. Project ရဲ့ အပေါ်ဆုံးအဆင့် `/public` folder ထဲမှာ ပုံဖိုင်တွေကို ထည့်ထားလိုက်ရင် Next.js က application ထဲမှာ ညွှန်းဆိုသုံးနိုင်အောင် static asset တွေအဖြစ် ထုတ်ပေးပါတယ်။
> 2. သာမန် HTML `<img>` tag နဲ့ဆိုရင် screen အရွယ်အစားအမျိုးမျိုးမှာ responsive ဖြစ်အောင် စီမံတာ၊ device အလိုက် ပုံအရွယ်အစား သတ်မှတ်တာ၊ layout shift မဖြစ်အောင် ကာကွယ်တာနဲ့ user ရဲ့ viewport အပြင်ဘက်က ပုံတွေကို lazy load လုပ်တာတွေကို developer က ကိုယ်တိုင် manual လုပ်ဆောင်ရပါတယ်။
> 3. အဲဒီအစား `next/image` component ကို အသုံးပြုလိုက်ရင် အဲဒီ optimization လုပ်ငန်းစဉ်တွေကို ကိုယ်တိုင်ရေးနေစရာ မလိုဘဲ အလိုအလျောက် လုပ်ဆောင်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ကုန်ပစ္စည်းတွေကို ဖောက်သည်ဆီ ပို့ဆောင်ရာမှာ ကိုယ်တိုင် ထုပ်ပိုးခွဲခြမ်းပို့တာနဲ့ ပရော်ဖက်ရှင်နယ် ပို့ဆောင်ရေးဝန်ဆောင်မှုကို သုံးတာနဲ့ တူပါတယ်။ ကိုယ်တိုင်ပို့မယ်ဆိုရင် ဖောက်သည်အိမ်အကျယ်အဝန်းအလိုက် ဗူးအရွယ်ရွေးရ၊ လမ်းမှာ မကွဲအောင် ထုပ်ပိုးရ၊ လိုတဲ့အချိန်မှ ရောက်အောင် အချိန်ကိုက်ပို့ရနဲ့ အလုပ်များသလို `next/image` ကတော့ အဲဒီလုပ်ငန်းတွေအားလုံးကို အလိုအလျောက် တာဝန်ယူ စီမံပေးတဲ့ ပို့ဆောင်ရေးစနစ်လိုပါပဲ။
>
> **သတိပြုရန်:** `/public` folder ဟာ top-level မှာ ရှိရမှာဖြစ်ပြီး အဲဒီထဲက ဖိုင်တွေကို HTML `<img>` နဲ့ တိုက်ရိုက် ခေါ်သုံးလို့ ရနေပေမယ့် အဲဒီလိုသုံးရင် Next.js ရဲ့ အလိုအလျောက် image optimization အကျိုးကျေးဇူးတွေကို ရရှိမှာ မဟုတ်ပါဘူး။
>
> > [!question]- သာမန် HTML <img> tag ကို သုံးတဲ့အခါ developer ကိုယ်တိုင် manual လုပ်ပေးရတဲ့ image optimization အလုပ် ၄ ခုက ဘာတွေလဲ။
> > **အဖြေ:** (၁) Screen အရွယ်အစားအမျိုးမျိုးမှာ responsive ဖြစ်အောင် စီမံခြင်း၊ (၂) မတူညီတဲ့ device တွေအတွက် ပုံအရွယ်အစား သတ်မှတ်ပေးခြင်း၊ (၃) ပုံ load လုပ်ချိန် layout shift မဖြစ်အောင် ကာကွယ်ခြင်းနဲ့ (၄) Viewport အပြင်ဘက်က ပုံတွေကို lazy load လုပ်ပေးခြင်းတို့ ဖြစ်ပါတယ်။

<!-- AFTER: The `<Image>` component -->
> [!teaching] 📘 `<Image>` component
> **အဓိကအချက်:** `<Image>` component ဟာ သာမန် HTML `<img>` tag ကို အခြေခံပြီး ထပ်ဆင့်တိုးချဲ့ထားတဲ့ component တစ်ခု ဖြစ်ပါတယ်။ သူ့ထဲမှာ layout shift ကာကွယ်ခြင်း၊ device အလိုက် အရွယ်အစား ချိန်ညှိပေးခြင်း၊ default lazy loading နဲ့ ခေတ်မီပုံ format တွေ ပြောင်းလဲထုတ်ပေးခြင်း စတဲ့ အလိုအလျောက် image optimization တွေ တစ်ပါတည်း ပါဝင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Website တစ်ခုမှာ စာသားတွေထက် ပုံတွေက ဖိုင်အရွယ်အစား ပိုကြီးလေ့ရှိတာကြောင့် ပုံတွေကို စနစ်တကျ မကိုင်တွယ်နိုင်ရင် viewport သေးတဲ့ device တွေမှာ ဝန်ပိတာ၊ page load ကြာတာနဲ့ မြင်ကွင်းနေရာရွေ့သွားတာတွေ ဖြစ်ပေါ်တတ်ပါတယ်။ `<Image>` component ကို သုံးခြင်းအားဖြင့် ခေတ်မီ browser တွေရဲ့ စွမ်းဆောင်ရည်အားသာချက်တွေကို အသုံးချပြီး device တိုင်းဆီ သင့်တော်တဲ့ ပုံအရွယ်အစားနဲ့ format ကိုပဲ ထိထိရောက်ရောက် ပို့ပေးနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** `<Image>` component က အဓိက လုပ်ဆောင်ချက် ၄ မျိုးနဲ့ ပုံတွေကို အလိုအလျောက် optimize လုပ်ပေးပါတယ်။
> 1. ပုံတွေ load လုပ်နေချိန်မှာ layout shift မဖြစ်အောင် အလိုအလျောက် ကာကွယ်ပေးပါတယ်။
> 2. Viewport သေးငယ်တဲ့ device တွေဆီ အရွယ်အစားကြီးတဲ့ ပုံတွေ မပို့မိစေဖို့ ပုံအရွယ်အစားကို ပြန်ညှိပေးပါတယ်။
> 3. Default အနေနဲ့ lazy loading ပါဝင်ပြီး ပုံက viewport ထဲ ဝင်ရောက်လာတဲ့အချိန်မှသာ load လုပ်ပေးပါတယ်။
> 4. Browser က support ပေးတဲ့အခါ WebP နဲ့ AVIF တို့လို ခေတ်မီ format တွေနဲ့ ပုံတွေကို ထုတ်ပေးပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားပွဲပေါ် ဟင်းပွဲချပေးတဲ့ စမတ်ကျတဲ့ စားဖိုမှူးတစ်ယောက်နဲ့ တူပါတယ်။ ကလေးစားမယ့် ပန်းကန်ဆို အရွယ်သေးသေးပြင်ပေးပြီး လူကြီးပန်းကန်ဆို ပမာဏအလိုက် ထည့်ပေးသလို (resize)၊ ဧည့်သည် စားတော့မယ့် အချိန်ကျမှ ပူပူနွေးနွေး လာချပေးတာ (lazy loading) နဲ့ ဧည့်သည်ကြိုက်တဲ့ ခေတ်မီပန်းကန်လှလှနဲ့ တည်ခင်းပေးတာ (WebP/AVIF) တို့ကို အလိုအလျောက် လုပ်ပေးနေသလိုပါပဲ။
>
> **သတိပြုရန်:** `<Image>` component မှာ lazy loading က default အနေနဲ့ ပါဝင်ပြီးသားဖြစ်တာကြောင့် viewport အပြင်ဘက်က ပုံတွေအတွက် သီးခြား lazy load code တွေ ထပ်ရေးနေစရာ မလိုပါဘူး။ WebP နဲ့ AVIF ကိုလည်း browser က ထောက်ပံ့မှသာ အလိုအလျောက် ပြောင်းလဲထုတ်ပေးတာ ဖြစ်ပါတယ်။
>
> > [!question]- <Image> component မှာပါဝင်တဲ့ default lazy loading ဆိုတာ ဘယ်အချိန်မှာ ပုံကို load လုပ်ပေးတာလဲ။
> > **အဖြေ:** User ရဲ့ မျက်နှာပြင်မြင်ကွင်း (viewport) ထဲကို အဲဒီပုံ ဝင်ရောက်လာတဲ့အချိန်မှသာ load လုပ်ပေးတာ ဖြစ်ပါတယ်။

<!-- AFTER: Adding the desktop hero image -->
> [!teaching] 📘 Desktop hero image ထည့်သွင်းခြင်း
> **အဓိကအချက်:** `/public` folder ထဲက `hero-desktop.png` ကို `/app/page.tsx` မှာ `next/image` ကနေ `<Image>` component import လုပ်ပြီး ထည့်သွင်းအသုံးပြုရပါတယ်။ ဒီလိုထည့်ရာမှာ layout shift မဖြစ်အောင် မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio နဲ့ တစ်ထပ်တည်းတူညီတဲ့ `width` နဲ့ `height` ကို သတ်မှတ်ပေးရပြီး Tailwind class တွေဖြစ်တဲ့ `hidden` နဲ့ `md:block` ကို သုံးပြီး desktop screen မှာပဲ ပြသအောင် ထိန်းချုပ်ထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Desktop နဲ့ mobile screen တွေဟာ အချိုးအစားနဲ့ မြင်ကွင်းအကျယ် မတူညီကြတာကြောင့် ပုံတစ်ပုံတည်းကို နေရာတိုင်းမှာ ညှိပြတာထက် `hero-desktop.png` နဲ့ `hero-mobile.png` ဆိုပြီး လုံးဝမတူညီတဲ့ ပုံနှစ်ပုံခွဲပြတာက အသုံးပြုသူအတွေ့အကြုံကို ပိုကောင်းစေပါတယ်။ တစ်ချိန်တည်းမှာ `width` နဲ့ `height` ကို ထည့်ပေးထားမှသာ ပုံမပေါ်သေးခင်ကတည်းက aspect ratio ကို ကြိုသိပြီး layout shift မဖြစ်အောင် ကာကွယ်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Desktop hero image ကို ထည့်သွင်းရာမှာ အောက်ပါအချက်တွေ ပေါင်းစပ်အလုပ်လုပ်ပါတယ်။
> 1. `/app/page.tsx` ထဲမှာ `next/image` ကနေ `<Image>` component ကို import လုပ်ပြီး သတ်မှတ်ထားတဲ့ comment အောက်မှာ `hero-desktop.png` ကို ထည့်သွင်းပေးပါတယ်။
> 2. `width` ကို `1000` နဲ့ `height` ကို `760` pixels လို့ သတ်မှတ်ပေးထားပြီး အဲဒီတန်ဖိုးတွေဟာ မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio နဲ့ တစ်ထပ်တည်း ကိုက်ညီနေစေဖို့ ဖြစ်ပါတယ်။
> 3. Mobile screen တွေမှာ ပုံကို DOM ထဲကနေ ဖယ်ရှားဖျောက်ထားဖို့ `hidden` class ကို သုံးထားပြီး desktop screen တွေမှာ ပြသဖို့ `md:block` class ကို တွဲဖက်အသုံးပြုထားပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** နံရံပေါ်မှာ ပန်းချီကားချိတ်ဖို့ ကြိုတင်နေရာချန်ထားသလိုပါပဲ။ ပန်းချီကားမရောက်ခင်ကတည်းက နံရံပေါ်မှာ `1000` နဲ့ `760` အချိုးအစားရှိတဲ့ ဘောင်နေရာကို ကြိုတိုင်းပြီး ချန်ထားလိုက်တာကြောင့် တကယ်ပန်းချီကား လာချိတ်တဲ့အခါ ဘေးက တခြားပစ္စည်းတွေ ရွှေ့ပေးစရာ မလိုတော့ပါဘူး။ ပြီးတော့ ဧည့်ခန်းကျယ် (desktop) ထဲမှာပဲ အဲဒီကားကြီးကို ချိတ်ပြီး အခန်းကျဉ်း (mobile) ထဲမှာတော့ ဖြုတ်သိမ်းထားလိုက်တဲ့ သဘောပါ။
>
> **သတိပြုရန်:** `<Image>` မှာ ပေးရတဲ့ `width` (`1000`) နဲ့ `height` (`760`) တန်ဖိုးတွေဟာ screen ပေါ်မှာ တကယ် render လုပ်ပြမယ့် အရွယ်အစား **မဟုတ်ပါဘူး**။ အဲဒါတွေက မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio ကို သိရှိနိုင်ဖို့ အသုံးပြုတဲ့ တန်ဖိုးတွေသာ ဖြစ်ပါတယ်။
>
> > [!question]- <Image> component မှာ width ကို 1000 နဲ့ height ကို 760 လို့ ပေးလိုက်ရင် screen ပေါ်မှာ ပုံက အမြဲတမ်း 1000x760 pixels အတိုင်းပဲ ပေါ်နေမှာလား။
> > **အဖြေ:** မဟုတ်ပါဘူး။ အဲဒီတန်ဖိုးတွေက render လုပ်ပြမယ့် အရွယ်အစား မဟုတ်ဘဲ layout shift မဖြစ်အောင် မူရင်းပုံဖိုင်အစစ်ရဲ့ aspect ratio ကို သိရှိနိုင်ဖို့ ထည့်ပေးရတဲ့ တန်ဖိုးတွေသာ ဖြစ်ပါတယ်။

<!-- AFTER: Practice: Adding the mobile hero image -->
> [!teaching] 📘 လေ့ကျင့်ခန်း: Mobile hero image ထည့်သွင်းခြင်း
> **အဓိကအချက်:** Desktop အတွက် hero image ထည့်ပြီးတဲ့နောက်မှာတော့ mobile screen တွေမှာ သီးသန့်ပြသမယ့် `hero-mobile.png` အတွက် နောက်ထပ် `<Image>` component တစ်ခုကို ကိုယ်တိုင် ထပ်ထည့်ပေးရမှာ ဖြစ်ပါတယ်။ ဒီပုံကို mobile မှာ မြင်ရပြီး desktop မှာ ပျောက်နေအောင် responsive class တွေနဲ့ တွဲဖက်ထိန်းချုပ်ရပါမယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Desktop image ကို `hidden` နဲ့ mobile screen တွေမှာ ဖျောက်ထားတဲ့အတွက် mobile နဲ့ ဝင်ကြည့်တဲ့ user တွေမှာ hero image လုံးဝမမြင်ရဘဲ ဖြစ်နေပါလိမ့်မယ်။ ဒါကြောင့် mobile မြင်ကွင်းနဲ့ ကိုက်ညီတဲ့ `hero-mobile.png` ကို ထပ်ဖြည့်ပေးမှသာ desktop ရော mobile မှာပါ ပြည့်စုံတဲ့ home page ဒီဇိုင်းကို ပြသနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:** Mobile hero image ထည့်သွင်းဖို့ အောက်ပါ ချဉ်းကပ်နည်းအတိုင်း လုပ်ဆောင်ကြည့်ပါ။
> 1. ခုနက ထည့်လိုက်တဲ့ desktop hero image `<Image>` component ရဲ့ အောက်တည့်တည့်မှာ `hero-mobile.png` ကို ညွှန်းဆိုတဲ့ `<Image>` component အသစ်တစ်ခု ထပ်ထည့်ပါ။
> 2. ပေးထားတဲ့ အတိုင်းအတာအတိုင်း `width` ကို `560` နဲ့ `height` ကို `620` pixels လို့ သတ်မှတ်ပေးပြီး သင့်တော်တဲ့ `alt` text ကိုလည်း ထည့်ပေးပါ။
> 3. Visibility ပိုင်းအတွက်ကတော့ desktop image နဲ့ ပြောင်းပြန်ဖြစ်ရပါမယ် — mobile screen မှာ ပြသနေပြီး desktop ရောက်မှ ဖျောက်ထားနိုင်မယ့် Tailwind class တွေကို တွဲသုံးပေးပါ။
> 4. ထည့်ပြီးသွားရင် browser dev tools ကို သုံးပြီး mobile နဲ့ desktop screen အရွယ်အစား ပြောင်းကြည့်တဲ့အခါ ပုံနှစ်ခု မှန်မှန်ကန်ကန် ပြောင်းလဲပြသမှု ရှိမရှိ စစ်ဆေးကြည့်ပါ။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ဆိုင်ရှေ့က ဆိုင်းဘုတ်ကို လမ်းလျှောက်ဝင်လာသူတွေ ကြည့်ဖို့ မျက်နှာစာအသေးတစ်ခုနဲ့ အဝေးက ကားမောင်းလာသူတွေ ကြည့်ဖို့ ဆိုင်းဘုတ်အကြီးတစ်ခု ခွဲချိတ်ထားသလိုပါပဲ။ လမ်းလျှောက်ဝင်လာတဲ့အခါ (mobile) အနီးကပ်မြင်ရတဲ့ ဆိုင်းဘုတ်အသေးပဲ ပေါ်နေပြီး ကားလမ်းမပေါ်ရောက်တဲ့အခါ (desktop) ဆိုင်းဘုတ်အကြီးကိုပဲ ပြသပေးနေတဲ့ သဘော ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** Desktop image မှာ `hidden md:block` သုံးခဲ့သလို mobile image မှာလည်း breakpoint အတူတူကိုပဲ ပြောင်းပြန်သဘောနဲ့ သုံးမှသာ screen နှစ်ခုစလုံးမှာ ပုံနှစ်ပုံ တစ်ပြိုင်တည်း ထပ်ပေါ်နေတာ ဒါမှမဟုတ် နှစ်ပုံလုံး ပျောက်နေတာမျိုး မဖြစ်မှာပါ။ `[ဖိုင်ပြင်ပ]` Tailwind မှာ `block md:hidden` ကို သုံးခြင်းအားဖြင့် mobile မှာ ပြပြီး `md` (desktop) အရွယ်အစားကစလို့ ဖျောက်ပေးနိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** အဖြေ code ကို ချဲ့မကြည့်သေးဘဲ `hero-mobile.png` အတွက် `<Image>` tag ကို ကိုယ်တိုင် အရင်ရေးထည့်ကြည့်ပါ။ ပြီးရင် browser dev tools ကို ဖွင့်ပြီး screen width ကို ကျဉ်းလိုက် ချဲ့လိုက်လုပ်ကာ desktop ပုံနဲ့ mobile ပုံ မှန်မှန်ကန်ကန် ပြောင်းလဲသွားတာကို ကိုယ်တိုင် စမ်းသပ်စစ်ဆေးကြည့်ပါ။
>
> > [!question]- Desktop image မှာ hidden md:block သုံးထားရင် mobile image ကို mobile မှာပဲ ပြပြီး desktop မှာ ဖျောက်ဖို့ ဘယ်လို class မျိုး တွဲသုံးသင့်သလဲ။
> > **အဖြေ:** `[ဖိုင်ပြင်ပ]` Mobile screen မှာ ပြသပြီး medium (desktop) screen အရွယ်အစားကစလို့ ဖျောက်ထားပေးတဲ့ `block md:hidden` class ကို သုံးသင့်ပါတယ်။

<!-- AFTER: It’s time to take a quiz! #2 -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** A (မှန်) — ဒီအခန်းထဲမှာ လေ့လာခဲ့တဲ့အတိုင်း အတိုင်းအတာ (`width` နဲ့ `height`) သတ်မှတ်မထားတဲ့ ပုံတွေ load လုပ်ချိန်နဲ့ web font တွေကို browser က fallback font ကနေ အစားထိုးပြောင်းလဲချိန်တွေဟာ layout shift ဖြစ်ပေါ်ရတဲ့ အဖြစ်များတဲ့ အကြောင်းရင်းတွေ ဖြစ်ပါတယ်။
````
