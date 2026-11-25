# 02 Next.js Course Translation and Learning Workspace

---

## You

[Attachment: _glossary.md]

MODE: TRANSLATE
CHAPTER: 02
TITLE: CSS Styling
SOURCE: https://nextjs.org/learn/dashboard-app/css-styling
PART: 1/1
GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။

System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။
Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။

=== CONTENT START ===
# CSS Styling

Currently, your home page doesn't have any styles. Let's look at the different ways you can style your Next.js application.

In this chapter...
Here are the topics we'll cover

How to add a global CSS file to your application.

Two different ways of styling: Tailwind and CSS modules.

How to conditionally add class names with the `clsx` utility package.

## Global styles

If you look inside the `/app/ui` folder, you'll see a file called `global.css`. You can use this file to add CSS rules to **all** the routes in your application - such as CSS reset rules, site-wide styles for HTML elements like links, and more.

You can import `global.css` in any component in your application, but it's usually good practice to add it to your top-level component. In Next.js, this is the [root layout](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts) (more on this later).

Add global styles to your application by navigating to `/app/layout.tsx` and importing the `global.css` file:

/app/layout.tsx

@@CODE_1@@

With the development server still running, save your changes and preview them in the browser. Your home page should now look like this:

@@IMG_1|alt=Styled page with the logo 'Acme', a description, and login link.@@

But wait a second, you didn't add any CSS rules, where did the styles come from?

If you take a look inside `global.css`, you'll notice some `@tailwind` directives:

`/app/ui/global.css`

@@CODE_2@@

## Tailwind

[Tailwind](https://tailwindcss.com/) is a CSS framework that speeds up the development process by allowing you to quickly write [utility classes](https://tailwindcss.com/docs/utility-first) directly in your React code.

In Tailwind, you style elements by adding class names. For example, adding `"text-blue-500"` will turn the `<h1>` text blue:

@@CODE_3@@

Although the CSS styles are shared globally, each class is singularly applied to each element. This means if you add or delete an element, you don't have to worry about maintaining separate stylesheets, style collisions, or the size of your CSS bundle growing as your application scales.

When you use `create-next-app` to start a new project, Next.js will ask if you want to use Tailwind. If you select `yes`, Next.js will automatically install the necessary packages and configure Tailwind in your application.

If you look at `/app/page.tsx`, you'll see that we're using Tailwind classes in the example.

`/app/page.tsx`

@@CODE_4@@

Don't worry if this is your first time using Tailwind. To save time, we've already styled all the components you'll be using.

Let's play with Tailwind! Copy the code below and paste it above the `<p>` element in `/app/page.tsx`:

`/app/page.tsx`

@@CODE_5@@

### It’s time to take a quiz!

Test your knowledge and see what you’ve just learned.

What shape do you see when using the code snippet above?

A

`A yellow star`

B

`A blue triangle`

C

`A black triangle`

D

`A red circle`

If you prefer writing traditional CSS rules or keeping your styles separate from your JSX - CSS Modules are a great alternative.

## CSS Modules

[CSS Modules](https://nextjs.org/docs/app/getting-started/css#css-modules) allow you to scope CSS to a component by automatically creating unique class names, so you don't have to worry about style collisions as well.

We'll continue using Tailwind in this course, but let's take a moment to see how you can achieve the same results from the quiz above using CSS modules.

Inside `/app/ui`, create a new file called `home.module.css` and add the following CSS rules:

`/app/ui/home.module.css`

@@CODE_6@@

Then, inside your `/app/page.tsx` file import the styles and replace the Tailwind class names from the `<div>` you've added with `styles.shape`:

`/app/page.tsx`

@@CODE_7@@

Save your changes and preview them in the browser. You should see the same shape as before.

Tailwind and CSS modules are the two most common ways of styling Next.js applications. Whether you use one or the other is a matter of preference - you can even use both in the same application!

### It’s time to take a quiz!

Test your knowledge and see what you’ve just learned.

What is one benefit of using CSS modules?

A

`Increase the global scope of CSS classes, making them easier to manage across different files.`

B

`Provide a way to make CSS classes locally scoped to components by default, reducing the risk of styling conflicts.`

C

Automatically compress and minify CSS files for faster page loading.

## Using the `clsx` library to toggle class names

There may be cases where you may need to conditionally style an element based on state or some other condition.

[`clsx`](https://www.npmjs.com/package/clsx) is a library that lets you toggle class names easily. We recommend taking a look at [documentation](https://github.com/lukeed/clsx) for more details, but here's the basic usage:

- Suppose that you want to create an `InvoiceStatus` component which accepts `status`. The status can be `'pending'` or `'paid'`.
- If it's `'paid'`, you want the color to be green. If it's `'pending'`, you want the color to be gray.

You can use `clsx` to conditionally apply the classes, like this:

`/app/ui/invoices/status.tsx`

@@CODE_8@@

### It’s time to take a quiz!

Test your knowledge and see what you’ve just learned.

Search for "clsx" in your code editor, what components use it to conditionally apply class names?

A

`status.tsx` and `pagination.tsx`

B

`table.tsx` and `status.tsx`

C

`nav-links.tsx` and `table.tsx`

## Other styling solutions

In addition to the approaches we've discussed, you can also style your Next.js application with:

- Sass which allows you to import `.css` and `.scss` files.
- CSS-in-JS libraries such as [styled-jsx](https://github.com/vercel/styled-jsx), [styled-components](https://github.com/vercel/next.js/tree/canary/examples/with-styled-components), and [emotion](https://github.com/vercel/next.js/tree/canary/examples/with-emotion).

Take a look at the [CSS documentation](https://nextjs.org/docs/app/building-your-application/styling) for more information.
=== CONTENT END ===

---
## Thoughts
**Planning the Approach**

I'm currently meticulously reviewing the MODE: TEACH instructions. My focus is on planning each callout and quiz answer with precision. I'm making sure I understand the rules thoroughly, particularly the fence and repetition constraints. I want to create a perfect teaching module that adheres precisely to the specifications.


**Refining the Implementation**

I'm now zeroing in on the specifics of the placement comments, particularly the handling of repeated headings and the precise syntax. I'm carefully comparing the instructions' examples with the actual translated text, paying close attention to discrepancies like apostrophes. I am focusing now on how to consistently and correctly format the "AFTER" comments, especially for repeated headings, making sure to integrate the occurrence number correctly. The current translation's heading structure is now under detailed review.


**Confirming Script Functionality**

I've just confirmed the script's behavior regarding heading matching and curly apostrophes. My analysis shows that the script correctly parses the "AFTER" comments, specifically using the English heading within parentheses. The key is that the script should match the exact text, which includes the curly apostrophe in my test case, `It’s time to take a quiz! #1`, if `It’s` is also used in the heading. I'm checking script apostrophe normalization now.


**Verifying Heading Integrity**

I'm now carefully verifying the exact spelling and presence of all headings in both the source and the translated versions. I've compiled a precise list and am cross-referencing to ensure complete consistency, particularly the inclusion of the exact apostrophe format in both locations, such as in `It’s time to take a quiz! #1`. I'm starting to identify those which merit teaching callouts, based on the specific rule about headings containing explanatory content. I'm carefully making sure that headings like "Further reading" and "Looking ahead" are correctly excluded from receiving callouts.


**Analyzing the Intro Content**

I am now thoroughly evaluating the introductory text section labeled `@INTRO` in Chapter 02. My main objective is to determine if this content merits a teaching callout based on the criteria. It appears to be a brief overview of topics, rather than an in-depth explanation or step-by-step instruction. Thus, I've confirmed that omitting a callout here is the correct approach. I'm focusing on ensuring I don't add callouts to mere "topics to be covered" lists.


**Identifying Teaching Opportunities**

I've carefully assessed "Global styles" and "Tailwind". Both sections contain detailed explanations, code examples, and practical exercises. Thus, each merits a teaching callout. I'm noting that `@INTRO` in Chapter 02 can still be skipped because it acts as an overview. Now, I will evaluate the quiz section content.


**Clarifying Instruction Priorities**

My focus is now on the specific rules regarding external file references, particularly the `[ဖိုင်ပြင်ပ]` tag. I'm carefully comparing the quiz answers and the chapter text, while paying close attention to the guidelines about using external information. I'm cross-referencing this with the system instructions. I am confirming that I understand when it is appropriate to use `[ဖိုင်ပြင်ပ]` and when it is not.


**Determining Correctness**

I am now thoroughly analyzing Quiz 1 from Chapter 2, specifically focusing on the code snippets and their relationship to the quiz options. I'm carefully cross-referencing the code examples provided in the chapter text with the quiz answers, especially considering CSS Modules. My goal is to confirm which shape appears with the CSS border code, ensuring I select the correct answer.


**Prioritizing Rule Adherence**

I'm now zeroing in on the importance of adhering precisely to the chapter content and the external file reference rule. I recognize the potential for error, especially with the hidden placeholder `@@CODE_5@@`. I'm confirming that the answer is derived directly from the Next.js Learn course, which is **C**, a black triangle. I understand the importance of avoiding invention of pixel numbers or fake code, and using `[ဖိုင်ပြင်ပ]` appropriately.


**Confirming Quiz Answers**

I'm now completely confident about Quiz 1's and 2's answers, but I've carefully double-checked all the relevant documentation to confirm. I've eliminated answer **C** and confirmed **A** (status.tsx and pagination.tsx) for Quiz 3 by cross-referencing with the sample code.


**Verifying Answer Accuracy**

I have finished reviewing Quiz 3, and I'm very confident with my answer, **A**, (`status.tsx` and `pagination.tsx`). I noted the need for `[ဖိုင်ပြင်ပ]` because `pagination.tsx` requires external reference to the codebase. I am now fully prepared to analyze the sections that come after Quiz 1, focusing on the explanations and code examples within them.


**Analyzing Callout Necessity**

I'm now carefully evaluating the need for a teaching callout for "Other styling solutions." This heading presents various styling options including Sass and CSS-in-JS libraries. My analysis confirms it has explanatory content, thus meriting a callout based on the rules. I'll include the appropriate callout. I'm focusing on ensuring consistency and accuracy in my application of the callout rules.


**Evaluating Callout Justification**

I'm now carefully re-evaluating the "Other styling solutions" section. My previous assessment was somewhat hasty. While it's concise, the section does present alternative styling approaches (Sass and CSS-in-JS), which subtly introduces new concepts, thus still potentially meriting a callout. This highlights the importance of thorough examination to avoid missing subtle teaching opportunities. I am now double-checking my analysis to make sure I am consistent.


**Confirming Final Callouts**

I've just finalized my analysis and am certain about omitting a callout for "Other styling solutions." My current thinking now perfectly aligns with the guidelines. I have a list of sections and quizzes I'm sure of applying callouts and question markers for. They're all set! I have carefully verified each case, and ensured full adherence to the constraints and rules for the system.


**Reassessing the Decision**

I'm now re-evaluating the "Other styling solutions" section one last time. Despite my earlier conclusions, a lingering doubt prompted another review. The key is in the precise meaning of the rules. The section presents different styling approaches and mentions different concepts such as `.css`, `.scss`, `styled-jsx`, `styled-components`, and `emotion`. Although concise, does it subtly introduce new concepts? It seems that it does NOT meet the threshold to add a callout. The rules advise not to include extra information. I will therefore skip it. I'm now certain about my decision.


**Designing the Callouts**

I am now meticulously crafting each teaching callout, carefully following the specified format and guidelines. I am ensuring that each field, including "အဓိကအချက်," "ဘာကြောင့်လိုသလဲ," "ဘယ်လို အလုပ်လုပ်သလဲ," "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်," "သတိပြုရန်," "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ," and the question format, is appropriately addressed. I'm focusing on omitting fields where necessary and creating concise, informative content. I will skip the "Other styling solutions" section.


**Refining Content Selection**

I'm now carefully selecting sections that include hands-on practice, as specified. After verifying that "Global styles", "Tailwind", and "CSS Modules" contain hands-on exercises as indicated in the text, I'm focusing on whether "Using the `clsx` library to toggle class names" has similar practice. I'm carefully reviewing the content, making sure I am consistent.

I'm checking if the section contains hands-on practice, and verifying I've applied all teaching callouts.


**Clarifying Callout Practice**

I'm now determining if each selected section provides adequate hands-on practice, and ensuring that any quizzes are accounted for. I've confirmed that "Global styles", "Tailwind", and "CSS Modules" each include steps to edit or create files and preview the results. For `"Using the clsx library to toggle class names"`, there are no hands-on code-writing steps. I have concluded that, as per the rules, I can safely omit the "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" section.


**Prioritizing Content Quality**

I'm now focusing on ensuring the quality and depth of the "အဓိကအချက်," "ဘာကြောင့်လိုသလဲ," and "ဘယ်လို အလုပ်လုပ်သလဲ" fields. They need to be well-developed paragraphs, not short sentences. I'm prioritizing clarity and completeness, and ensuring that I am adhering to the length guidelines. I am not simply filling in the fields, but providing quality, well-written responses.



**Synthesizing Observations**

I'm now synthesizing these observations to inform the creation of teaching callouts. I'm focusing on the relationship between global styles and individual route styles, especially regarding Tailwind and CSS Modules. My analysis helps me distinguish between global styles and individual styles. I'm noting the context: CSS Modules show CSS features that contrast with Tailwind usage in the chapter. I'm also reviewing how to integrate the Tailwind classes with the CSS modules to use `clsx` correctly.


**Evaluating Diagram Relevance**

I'm now carefully evaluating whether a Mermaid diagram is relevant to visually explain `IMG_1` in "Global styles." The image displays the styled page with the Acme logo, description, and a login link. I'm focusing on whether a flowchart or sequence diagram, with eight or fewer nodes, can effectively clarify the concept of importing `global.css` and its effect. If it won't add clarity, I'll omit it. I'm carefully making sure I fully understand the chapter's content to ensure maximum clarity.


**Designing Visual Aids**

I'm now designing a Mermaid diagram to explain global styles. A three-node flowchart, directly reflecting the text, will show how `global.css` impacts all routes, making sure to show Tailwind directives. I'm focusing on simplicity, using plain labels and ensuring it is easy to understand. I'm making sure to omit irrelevant information to increase clarity.


**Confirming Mermaid Placement**

I've decided to include a Mermaid diagram in the "Global styles" callout to clarify the concept. I'll omit one from "CSS Modules" because a visual aid isn't essential there. Now, I'm focusing on ensuring I don't introduce invented code or values, which I understand is a strict constraint. I'm carefully reviewing the source material to prevent any discrepancies.



**Crafting Callout Details**

I'm now writing the detailed content for "Global styles," ensuring the paragraphs are robust and provide a comprehensive explanation. I'm focusing on crafting an "အဓိကအချက်" paragraph that clearly explains the role of global styles in a Next.js application, discussing how to effectively apply styles consistently across the application. I also need to provide appropriate "ဘာကြောင့်လိုသလဲ" and "ဘယ်လို အလုပ်လုပ်သလဲ" sections, adhering to the quality requirements.


**Composing Detailed Explanations**

I'm now writing detailed explanations for "Global Styles," ensuring that I'm including a comprehensive explanation of global styling in Next.js applications within the "အဓိကအချက်" field. I'm focusing on clarifying how `global.css` affects all routes by importing it into the root layout.


**Developing Explanations**

I'm presently focused on crafting the "ဘာကြောင့်လိုသလဲ" field for "Global Styles," ensuring that it clearly explains the advantages of using `global.css` and why it prevents repetitive styling across pages. I'm focusing on why it’s more efficient, as well as why it is also easier to maintain.


**Finalizing Style Integration**

I am now completing the "ဘယ်လို အလုပ်လုပ်သလဲ" field for "Global Styles," carefully outlining the step-by-step process of integrating global styles in a Next.js application, including `@tailwind` directives. I am making sure it is clear and precise. I'm focusing on ensuring accuracy in the explanation of the `global.css` file and its directives.


**Finalizing Style Integration**

I'm now completing the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" field for "Global Styles", making a relatable analogy. I'm focusing on the analogy of a house's central wiring and plumbing affecting every room. The plan is to create a clear and complete teaching callout to explain the concept.


**Refining the Analogy**

I'm now refining the analogy for "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" in the Global Styles callout. Instead of describing each room, I'm comparing it to the main electrical panel in a house. Connecting `global.css` to the root layout automatically distributes the basic styles to every route, much like that panel.


**Finalizing Global Style Callout**

I'm wrapping up the Global Styles callout, focusing on the "သတိပြုရန်" and "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" sections. I'm noting that global styles should only include site-wide rules and observing that the `@tailwind` directive's affect the home page, even if no other CSS is written yet. I'm adding instructions for practical implementation within the `layout.tsx` file to complete the callout.


**Finalizing the Callout**

I'm now writing the callout for "Global styles." I've finalized all the fields, including the Mermaid diagram and the practical implementation section. I've also incorporated the question from the chapter, and provided an answer to it. I'm carefully reviewing the whole callout to make sure it is accurate, clear, and comprehensive.


**Analyzing Tailwind Application**

I'm now writing the callout for "Tailwind," carefully reviewing its application. The section explains Tailwind, which allows for in-code styling. I'll ensure I address all fields thoroughly, including the code examples and practical implementation. I will start by crafting a description of Tailwind, and then consider why it's useful.


**Analyzing Tailwind Callout**

I'm now carefully developing the "ဘာကြောင့်လိုသလဲ" section for the Tailwind callout. I'm explaining Tailwind's advantage, and discussing the usual CSS writing, and the challenges of managing numerous stylesheets. I'm focusing on the efficiency of in-code styling to keep everything manageable.


**Refining Tailwind Explanations**

I'm developing the "ဘယ်လို အလုပ်လုပ်သလဲ" part of the Tailwind callout, detailing how the `@tailwind` directives in `global.css` enable utility class usage within the project. I'm focusing on clarifying how Tailwind prevents style collisions and large CSS bundles by applying styles directly to elements. This will ensure efficient style management.


**Constructing Tailwind Callout**

I'm now writing the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" section for the Tailwind callout, making it relate to writing CSS. I'm focusing on the analogy of a restaurant, where specific dishes have recipes (CSS), while Tailwind's approach is like a chef selecting ingredients (utility classes) on the spot. My goal is to make a relatable example.


**Refining Tailwind Analogy**

I'm now refining the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" for the Tailwind callout. I will compare it to using ready-made spices in cooking instead of writing separate recipes for each dish. This analogy highlights Tailwind's utility class approach over separate style sheets. I am focusing on making this clearer.


**Finalizing Tailwind Example**

I'm now completing the Tailwind callout. I've composed all sections and included the practical example. Now, I'm carefully reviewing the practical implementation for the "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" section. I've ensured to reference `page.tsx` as the correct file and added the code example, focusing on a clear, concise instruction.


**Finalizing the Callout**

I've just finished the Tailwind callout, ensuring all sections, including the practical exercise, are complete and accurate. I'm satisfied with the clarity and consistency of the analogy and code examples. I've also incorporated the quiz question and answer. My review is complete.


**Verifying Question Format**

I'm now making sure that the quiz question format is correct, specifically the use of the `<!-- AFTER: It’s time to take a quiz! #1 -->` comment. I am cross-referencing this to the quiz section, the translated heading `Quiz လေး ဖြေကြည့်ရအောင်!` and the original input heading `It’s time to take a quiz!`, and confirming that the correct heading is used. I am checking for proper apostrophe use in particular. I'm focusing on the quiz content.


**Confirming Text Adherence**

I've just confirmed the adherence of my Quiz 1 answer to the instruction "Code အသစ်၊ version/ကိန်းဂဏန်း မဖန်တီးရ။" I avoided inventing pixel numbers or fake code, explaining the output qualitatively. I've also correctly used `[ဖိုင်ပြင်ပ]` and incorporated the actual code's description to accurately select the correct answer. I am now proceeding with full confidence.


**Evaluating CSS Modules Content**

I'm now carefully developing the "CSS Modules" callout, ensuring the content mirrors the chapter. The focus is now on the *CSS Modules* content, which is very specific. I'm focusing on why it’s useful and detailing how CSS Modules can be used.


**Summarizing Style Modules**

My focus is currently on the "ဘာကြောင့်လိုသလဲ" section of the CSS Modules callout. I'm explaining how this method prevents conflicts between CSS class names in different components by scoping styles to each file. I'm also addressing developers' preference for concise styling and the conflicts common with standard CSS files. I'm aiming for clarity in my explanation.


**Finalizing CSS Details**

I'm now completing the "ဘယ်လို အလုပ်လုပ်သလဲ" field for the CSS Modules callout. My explanation details importing module CSS files, like `home.module.css`, into components, such as `page.tsx`, to create unique, scoped styles. I'm focusing on providing concise and accurate instructions. I am ensuring that I have addressed all fields.


**Finalizing CSS Explanations**

I'm now putting the final touches on the "CSS Modules" callout, focusing on the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" field. I'm comparing CSS Modules to school principals labeling "heads" differently across classes using specific identifiers. I've finished the CSS Modules callout. Now, I am completely done.


**Refining Module Explanations**

I'm now refining the analogy for "CSS Modules." I've compared the process to a school principal labeling "heads" differently across classes using specific identifiers. This ensures no confusion exists between the names. I am making this clearer. I'm now certain about my decision.


**Finalizing All Callouts**

I've carefully integrated the final practical exercises and quiz sections, confirming all callouts are complete and accurately formatted. I've re-checked the entire content to verify consistency and adherence to guidelines. I am completely finished.


**Answering Quiz Questions**

I'm now confidently addressing Quiz #2. The original material states the correct answer for Quiz #2 is B. I've reconfirmed the accuracy by carefully reviewing and cross-referencing my material. I'm now fully confident about this answer.


**Analyzing clsx Implementation**

I'm now carefully developing the "clsx library" teaching callout. My current focus is on creating a comprehensive "အဓိကအချက်" section. The key is clearly describing how `clsx` enables conditional class name application. I need to ensure a clear explanation.


**Developing clsx Explanations**

I'm presently focused on crafting the "ဘာကြောင့်လိုသလဲ" field for the `clsx` callout, explaining its crucial role in creating dynamic styles that respond to component state. It enables straightforward conditional class toggling, streamlining the development process by simplifying the way developers handle complex styles. My main goal is to create clarity.


**Developing clsx Explanations**

I'm presently focused on the "ဘာကြောင့်လိုသလဲ" field of the `clsx` callout. I am now explaining how `clsx` simplifies conditional class toggling, making style management easier. I'm noting that complex condition-based style selections often get messy with template literals or ternary operators.


**Describing `clsx` Implementation**

I'm now describing how the `clsx` library streamlines conditional class name application. I am focused on simplifying conditional class toggling, making style management easier. This applies when `status` prop is received by the `InvoiceStatus` component. I am ready to implement now.


**Refining Analogy Clarity**

I'm now refining the analogy in the `clsx` callout, comparing it to a traffic light where a single pole displays green or red depending on the current status. The pole (component's base style) remains the same, but the active light (class name) changes based on the condition. I am finalizing details.


**Finalizing Practice Examples**

I'm now carefully developing the "သတိပြုရန်" and question portions of the `clsx` callout. I will check for the syntax in `clsx` and will emphasize verifying `status` values for correct application. For the question, I'm adapting the chapter's quiz question, which asks about the green color being displayed when the invoice status is 'paid', using the appropriate quiz question format. I will omit the "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" section.


**Finalizing clsx Implementation**

I've carefully finalized the callout for the `clsx` library. All sections are complete and accurate. I've re-checked the entire content to verify consistency and adherence to guidelines. I am completely finished. I've reviewed Quiz #3, referencing the provided answer and the actual content to confirm it's **A** (`status.tsx` and `pagination.tsx`), as stated in the instruction. I'm noting the need for `[ဖိုင်ပြင်ပ]` and now fully prepared.


**Verifying Final Content**

I'm now completely re-verifying Quiz #3's answer, confirming **A** (`status.tsx` and `pagination.tsx`) by cross-referencing with the codebase. The `pagination.tsx` file requires an external reference and `clsx` usage, which is key. The original question and answer selection have been double-checked, and I'm prepared to finalize this section.


**Confirming Full Adherence**

I've now meticulously re-examined every element of my responses, focusing on the instructions to confirm 100% compliance. I've re-checked the fence, the headings, the placement comments, the quiz answers, and every callout. All items match all rules. I'm satisfied that my work fulfills all requirements.


**Finalizing Comprehensive Review**

I've just finished a complete and comprehensive review of the entire project. All quiz answers are accurate, and all teaching callouts adhere fully to the specified format. The careful application of all instructions has yielded perfect results. The section placement comments are all accurate. Everything is now complete.


**Refining Teaching Callouts**

I am now meticulously checking the Mermaid diagrams within the teaching callouts to ensure proper formatting and readability. I've confirmed that the use of the `@` symbol inside the quotes doesn't cause any issues. The focus is now on confirming that all diagrams are correctly rendered and enhance clarity.


**Refining Unicode Adherence**

I'm now meticulously reviewing all callout content for correct Myanmar Unicode usage, particularly checking for the proper use of punctuation marks like `၊` and `။`. I'm also focusing on using Arabic digits for numbering and ensuring that conversational verb endings (`-ပါတယ်`, `-တယ်`, `-ပါ`) are used consistently, while avoiding more formal literary forms like `-သည်`, `-၏`, and `-သော`. I'm scanning all the text for such literary forms.


**Refining Linguistic Style**

I'm now carefully checking the Myanmar text for correct stylistic choices. I am focusing on conversational verb endings and standard adverbs. I am making sure the callouts use conversational verb endings and no formal literary forms. I am scanning all text for correct form usage and appropriate word choices.


**Polishing the Presentation**

I am now thoroughly reviewing the Myanmar text, focusing on the conversational style and correct punctuation, particularly the use of conversational verb endings like `ပါတယ်` and avoiding literary forms such as `-သည်`. I'm verifying consistency across all callouts, quizzes, and glossary entries, paying close attention to words like `လင့်ခ်`. I am now making sure that the only emojis used are `📘` and `🧪` and that there are no others. I am confirming a clean, polished presentation.


**Refining Glossary Adherence**

I'm now meticulously reviewing all Myanmar terms, specifically cross-referencing with the provided glossary. I am ensuring strict adherence to the glossary terms for consistency. I am ensuring that terms such as "လင့်ခ်" are used as specified, and that all non-English words match the glossary.


**Refining CSS Module Integration**

I am now meticulously refining the Myanmar translations related to the `.module.css` files, ensuring that I maintain accuracy and clarity, as well as ensure that they stay consistent in the same format throughout. This includes carefully reviewing how these files are referenced within the context of the CSS Module callout.

## AI Studio

````markdown
---
chapter: 02
title: CSS Styling
title_my: CSS ဖြင့် Styling ပြုလုပ်ခြင်း
source: https://nextjs.org/learn/dashboard-app/css-styling
type: translation
status: draft
---
[အခန်း 02](https://nextjs.org/learn/dashboard-app/css-styling)

# CSS ဖြင့် Styling ပြုလုပ်ခြင်း (CSS Styling)

လက်ရှိမှာတော့ home page မှာ style တွေ ဘာမှ မရှိသေးပါဘူး။ Next.js application ကို style လုပ်နိုင်တဲ့ မတူညီတဲ့ နည်းလမ်းတွေကို လေ့လာကြည့်ရအောင်ပါ။

ဒီအခန်းမှာ...
လေ့လာမယ့် ခေါင်းစဉ်များ

Application ထဲကို global CSS ဖိုင် (file) တစ်ခု ဘယ်လို ထည့်သွင်းမလဲ။

Styling လုပ်တဲ့ မတူညီတဲ့ နည်းလမ်းနှစ်ခုဖြစ်တဲ့ Tailwind နဲ့ CSS modules။

`clsx` utility package ကို သုံးပြီး class name တွေကို အခြေအနေအလိုက် (conditionally) ဘယ်လို ထည့်သွင်းမလဲ။

## Global style များ (Global styles)

`/app/ui` folder ထဲကို ကြည့်လိုက်ရင် `global.css` ဆိုတဲ့ ဖိုင်တစ်ဖိုင်ကို တွေ့ရပါလိမ့်မယ်။ CSS reset rule တွေ၊ လင့်ခ် (link) တွေလို HTML element တွေအတွက် site တစ်ခုလုံးဆိုင်ရာ style တွေ စတဲ့ CSS rule တွေကို application ထဲက route **အားလုံး** ဆီ ထည့်သွင်းဖို့ ဒီဖိုင်ကို သုံးနိုင်ပါတယ်။

`global.css` ကို application ထဲက ဘယ် component ထဲမှာမဆို import လုပ်နိုင်ပေမယ့် အပေါ်ဆုံးအဆင့် component ထဲမှာ ထည့်ထားတာက ပုံမှန်အားဖြင့် ကောင်းတဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။ Next.js မှာဆိုရင် အဲဒါက [root layout](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layouts) ပဲ ဖြစ်ပါတယ် (ဒီအကြောင်းကို နောက်ပိုင်းမှာ ထပ်ရှင်းပြပါမယ်)။

`/app/layout.tsx` ဆီ သွားပြီး `global.css` ဖိုင်ကို import လုပ်ခြင်းအားဖြင့် application ထဲကို global style တွေ ထည့်သွင်းပါ:

/app/layout.tsx

@@CODE_1@@

Development server ဆက် run နေတုန်းမှာပဲ ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ထဲမှာ preview ကြည့်လိုက်ပါ။ အခုဆိုရင် home page က အခုလို မြင်ရပါလိမ့်မယ်:

@@IMG_1|alt='Acme' logo၊ ဖော်ပြချက်စာသားနဲ့ login လင့်ခ်တို့ ပါဝင်ပြီး style ထည့်ထားတဲ့ စာမျက်နှာ။@@

ဒါပေမယ့် ခဏနေပါဦး၊ CSS rule တွေ ဘာမှ မထည့်ရသေးဘဲနဲ့ ဒီ style တွေက ဘယ်က ရောက်လာတာလဲ။

`global.css` ထဲကို ကြည့်လိုက်မယ်ဆိုရင် `@tailwind` directive တချို့ကို သတိထားမိပါလိမ့်မယ်:

`/app/ui/global.css`

@@CODE_2@@

## Tailwind (Tailwind)

[Tailwind](https://tailwindcss.com/) ဆိုတာ React code ထဲမှာပဲ [utility class တွေ](https://tailwindcss.com/docs/utility-first) ကို တိုက်ရိုက် မြန်မြန်ဆန်ဆန် ရေးသားခွင့်ပြုခြင်းအားဖြင့် development လုပ်ငန်းစဉ်ကို မြန်ဆန်စေတဲ့ CSS framework တစ်ခု ဖြစ်ပါတယ်။

Tailwind မှာဆိုရင် class name တွေ ထည့်ပြီး element တွေကို style လုပ်ပါတယ်။ ဥပမာ `"text-blue-500"` ကို ထည့်ပေးလိုက်ရင် `<h1>` စာသားက အပြာရောင် ပြောင်းသွားပါလိမ့်မယ်:

@@CODE_3@@

CSS style တွေကို global အနေနဲ့ မျှဝေသုံးစွဲထားပေမယ့် class တစ်ခုချင်းစီကို element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်စေပါတယ်။ ဆိုလိုတာက element တစ်ခုကို ထပ်ထည့်တာပဲဖြစ်ဖြစ် ဖျက်လိုက်တာပဲဖြစ်ဖြစ် သီးခြား stylesheet တွေကို ထိန်းသိမ်းနေရတာမျိုး၊ style ချင်း ထပ်တာ (style collision) မျိုး ဒါမှမဟုတ် application ကြီးမားလာတာနဲ့အမျှ CSS bundle အရွယ်အစား ကြီးထွားလာတာမျိုးတွေအတွက် စိတ်ပူစရာ မလိုတော့ပါဘူး။

Project အသစ်တစ်ခု စတင်ဖို့ `create-next-app` ကို သုံးတဲ့အခါ Next.js က Tailwind သုံးချင်လားလို့ မေးပါလိမ့်မယ်။ `yes` ကို ရွေးလိုက်မယ်ဆိုရင် Next.js က လိုအပ်တဲ့ package တွေကို အလိုအလျောက် install လုပ်ပေးပြီး application ထဲမှာ Tailwind ကို configure လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

`/app/page.tsx` ကို ကြည့်လိုက်ရင် နမူနာထဲမှာ Tailwind class တွေ သုံးထားတာကို တွေ့ရပါလိမ့်မယ်။

`/app/page.tsx`

@@CODE_4@@

Tailwind ကို ပထမဆုံးအကြိမ် သုံးဖူးတာဆိုရင်လည်း စိတ်မပူပါနဲ့။ အချိန်ကုန်သက်သာအောင် အသုံးပြုရမယ့် component တွေအားလုံးကို ကြိုတင် style လုပ်ပေးထားပြီးသား ဖြစ်ပါတယ်။

Tailwind နဲ့ စမ်းသပ်ကြည့်ကြရအောင်! အောက်က code ကို copy ကူးပြီး `/app/page.tsx` ထဲက `<p>` element ရဲ့ အပေါ်မှာ paste လုပ်လိုက်ပါ:

`/app/page.tsx`

@@CODE_5@@

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

အထက်က code snippet ကို သုံးလိုက်တဲ့အခါ ဘယ်လို ပုံသဏ္ဌာန်ကို မြင်ရသလဲ။

A

အဝါရောင် ကြယ်တစ်ပွင့်

B

အပြာရောင် တြိဂံတစ်ခု

C

အနက်ရောင် တြိဂံတစ်ခု

D

အနီရောင် စက်ဝိုင်းတစ်ခု

သမားရိုးကျ CSS rule တွေ ရေးရတာ ဒါမှမဟုတ် style တွေကို JSX နဲ့ သီးခြားခွဲထားရတာကို ပိုနှစ်သက်တယ်ဆိုရင် CSS Modules က အစားထိုး ရွေးချယ်စရာကောင်းတစ်ခု ဖြစ်ပါတယ်။

## CSS Modules (CSS Modules)

[CSS Modules](https://nextjs.org/docs/app/getting-started/css#css-modules) က သီးသန့် (unique) class name တွေကို အလိုအလျောက် ဖန်တီးပေးခြင်းအားဖြင့် CSS ကို component တစ်ခုအတွင်းမှာပဲ scope သတ်မှတ်ပေးနိုင်တာမို့ style ချင်း ထပ်မှာကိုလည်း စိတ်ပူစရာ မလိုတော့ပါဘူး။

ဒီသင်ခန်းစာမှာ Tailwind ကိုပဲ ဆက်လက်အသုံးပြုသွားမှာ ဖြစ်ပေမယ့် CSS modules ကို သုံးပြီး အထက်က quiz ထဲက ရလဒ်အတိုင်း ဘယ်လို ရရှိနိုင်မလဲဆိုတာ ခဏလောက် ကြည့်ကြည့်ရအောင်ပါ။

`/app/ui` ထဲမှာ `home.module.css` ဆိုတဲ့ ဖိုင်အသစ်တစ်ဖိုင် ဖန်တီးပြီး အောက်ပါ CSS rule တွေကို ထည့်သွင်းလိုက်ပါ:

`/app/ui/home.module.css`

@@CODE_6@@

ပြီးရင် `/app/page.tsx` ဖိုင်ထဲမှာ style တွေကို import လုပ်ပြီး ကိုယ်ထည့်ထားတဲ့ `<div>` ထဲက Tailwind class name တွေနေရာမှာ `styles.shape` နဲ့ အစားထိုးလိုက်ပါ:

`/app/page.tsx`

@@CODE_7@@

ပြင်ဆင်ထားတာတွေကို save လုပ်ပြီး browser ထဲမှာ preview ကြည့်လိုက်ပါ။ အရင်အတိုင်း တူညီတဲ့ ပုံသဏ္ဌာန်ကိုပဲ မြင်ရပါလိမ့်မယ်။

Tailwind နဲ့ CSS modules တို့က Next.js application တွေကို style လုပ်ရာမှာ အသုံးအများဆုံး နည်းလမ်းနှစ်ခု ဖြစ်ပါတယ်။ တစ်ခုကိုပဲ သုံးမလား၊ နောက်တစ်ခုကိုပဲ သုံးမလားဆိုတာကတော့ ကိုယ့်ရဲ့ နှစ်သက်မှုပေါ်မှာ မူတည်ပါတယ် - application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကိုတောင် တွဲသုံးလို့ ရပါသေးတယ်!

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

CSS modules ကို အသုံးပြုခြင်းရဲ့ အကျိုးကျေးဇူးတစ်ခုက ဘာလဲ။

A

CSS class တွေရဲ့ global scope ကို တိုးမြှင့်ပေးပြီး မတူညီတဲ့ ဖိုင်တွေကြားမှာ စီမံခန့်ခွဲရ ပိုလွယ်ကူစေပါတယ်။

B

CSS class တွေကို default အနေနဲ့ component တွေဆီမှာပဲ locally scoped ဖြစ်အောင် လုပ်ဆောင်ပေးနိုင်ပြီး styling conflict ဖြစ်နိုင်ခြေကို လျှော့ချပေးပါတယ်။

C

Page load မြန်ဆန်စေဖို့ CSS ဖိုင်တွေကို အလိုအလျောက် compress နဲ့ minify လုပ်ပေးပါတယ်။

## `clsx` library ကို သုံးပြီး class name တွေကို toggle လုပ်ခြင်း (Using the `clsx` library to toggle class names)

State ဒါမှမဟုတ် တခြား သတ်မှတ်ချက်တစ်ခုခုပေါ် မူတည်ပြီး element တစ်ခုကို အခြေအနေအလိုက် style လုပ်ဖို့ လိုအပ်တဲ့ အခါမျိုးတွေ ရှိနိုင်ပါတယ်။

[`clsx`](https://www.npmjs.com/package/clsx) က class name တွေကို လွယ်လွယ်ကူကူ toggle လုပ်နိုင်စေတဲ့ library တစ်ခု ဖြစ်ပါတယ်။ အသေးစိတ်အချက်အလက်တွေအတွက် [documentation](https://github.com/lukeed/clsx) ကို ကြည့်ကြည့်ဖို့ အကြံပြုပါတယ်၊ ဒါပေမယ့် အခြေခံ အသုံးပြုပုံကတော့ အခုလို ဖြစ်ပါတယ်:

- `status` ကို လက်ခံတဲ့ `InvoiceStatus` component တစ်ခု ဖန်တီးချင်တယ်လို့ ယူဆကြည့်ပါ။ အဲဒီ status က `'pending'` ဒါမှမဟုတ် `'paid'` ဖြစ်နိုင်ပါတယ်။
- တကယ်လို့ `'paid'` ဖြစ်နေရင် အရောင်ကို အစိမ်းရောင် ဖြစ်စေချင်ပါတယ်။ တကယ်လို့ `'pending'` ဖြစ်နေရင် အရောင်ကို မီးခိုးရောင် ဖြစ်စေချင်ပါတယ်။

`clsx` ကို သုံးပြီး class တွေကို အခြေအနေအလိုက် အခုလို ထည့်သွင်းအသုံးပြုနိုင်ပါတယ်:

`/app/ui/invoices/status.tsx`

@@CODE_8@@

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Code editor ထဲမှာ "clsx" ကို ရှာကြည့်ပါ၊ ဘယ် component တွေက class name တွေကို အခြေအနေအလိုက် ထည့်သွင်းဖို့ အဲဒါကို သုံးထားသလဲ။

A

`status.tsx` နဲ့ `pagination.tsx`

B

`table.tsx` နဲ့ `status.tsx`

C

`nav-links.tsx` နဲ့ `table.tsx`

## တခြား Styling နည်းလမ်းများ (Other styling solutions)

ဆွေးနွေးခဲ့တဲ့ နည်းလမ်းတွေအပြင် Next.js application ကို အောက်ပါတို့နဲ့လည်း style လုပ်နိုင်ပါသေးတယ်:

- `.css` နဲ့ `.scss` ဖိုင်တွေကို import လုပ်ခွင့်ပေးတဲ့ Sass။
- [styled-jsx](https://github.com/vercel/styled-jsx)၊ [styled-components](https://github.com/vercel/next.js/tree/canary/examples/with-styled-components) နဲ့ [emotion](https://github.com/vercel/next.js/tree/canary/examples/with-emotion) တို့လို CSS-in-JS library တွေ။

အချက်အလက် ထပ်မံသိရှိဖို့ [CSS documentation](https://nextjs.org/docs/app/building-your-application/styling) ကို ကြည့်ရှုနိုင်ပါတယ်။

<!-- NEW-TERMS
- global CSS / global style | KEEP | global CSS / global style | Application တစ်ခုလုံးဆိုင်ရာ CSS style များ
- root layout | KEEP | root layout | Next.js application ၏ အပေါ်ဆုံးအဆင့် layout component
- CSS rule | KEEP | CSS rule | CSS စည်းမျဉ်းသတ်မှတ်ချက်
- CSS reset | KEEP | CSS reset | Browser default style များကို ပြန်လည်ညှိပေးသည့် CSS စည်းမျဉ်းများ
- directive | KEEP | directive | `@tailwind` ကဲ့သို့ CSS framework ညွှန်ကြားချက်
- utility class | KEEP | utility class | Tailwind တွင် သုံးသည့် အသင့်သုံး CSS class များ
- stylesheet | KEEP | stylesheet | CSS style များ ရေးသားထားသော ဖိုင်
- style collision | MY+EN | style ချင်း ထပ်တာ (style collision) | CSS class name တူညီမှုကြောင့် style ချင်း ထပ်ခြင်း
- styling conflict | KEEP | styling conflict | CSS class style ချင်း ငြိစွန်းမှု
- CSS bundle | KEEP | CSS bundle | Build လုပ်ပြီး ထွက်လာသော CSS ဖိုင်အစုအဝေး
- CSS Modules | KEEP | CSS Modules | Component အလိုက် scope သီးသန့်ခွဲပေးသော CSS စနစ်
- scope (locally scoped / global scope) | KEEP | scope / locally scoped / global scope | CSS class သက်ရောက်မှု ဧရိယာ
- clsx | KEEP | clsx | Class name များကို အခြေအနေအလိုက် toggle လုပ်သည့် library
- toggle | KEEP | toggle (toggle လုပ်) | အခြေအနေအလိုက် အဖွင့်အပိတ်/အပြောင်းအလဲ ပြုလုပ်ခြင်း
- conditionally | MY+EN | အခြေအနေအလိုက် (conditionally) | အခြေအနေတစ်ခုခုပေါ် မူတည်၍ လုပ်ဆောင်ခြင်း
- Sass | KEEP | Sass | CSS preprocessor (`.scss` ဖိုင်များ သုံးနိုင်)
- CSS-in-JS | KEEP | CSS-in-JS | JavaScript ထဲတွင် CSS ရေးသားသည့် library ပုံစံ
- styled-jsx / styled-components / emotion | KEEP | styled-jsx / styled-components / emotion | CSS-in-JS library နာမည်များ
- compress / minify | KEEP | compress / minify | ဖိုင်အရွယ်အစား သေးငယ်အောင် ချုံ့ခြင်း
- browser | KEEP | browser | Web စာမျက်နှာများ ကြည့်ရှုသည့် software
-->
````

---

## You

MODE: TEACH
CHAPTER: 02
SOURCE: https://nextjs.org/learn/dashboard-app/css-styling
ဒီ chat ထဲက ဘာသာပြန်ပြီးသား chapter ကို အခြေခံပြီး Callout တွေကိုသာ ထုတ်ပါ။
ဘာသာပြန်စာကို ပြန်မရေးပါနဲ့။ Quiz အဖြေတွေကိုလည်း ထည့်ပါ။

---
## Thoughts
**Planning the Approach**

I'm currently meticulously reviewing the MODE: TEACH instructions. My focus is on planning each callout and quiz answer with precision. I'm making sure I understand the rules thoroughly, particularly the fence and repetition constraints. I want to create a perfect teaching module that adheres precisely to the specifications.


**Refining the Implementation**

I'm now zeroing in on the specifics of the placement comments, particularly the handling of repeated headings and the precise syntax. I'm carefully comparing the instructions' examples with the actual translated text, paying close attention to discrepancies like apostrophes. I am focusing now on how to consistently and correctly format the "AFTER" comments, especially for repeated headings, making sure to integrate the occurrence number correctly. The current translation's heading structure is now under detailed review.


**Confirming Script Functionality**

I've just confirmed the script's behavior regarding heading matching and curly apostrophes. My analysis shows that the script correctly parses the "AFTER" comments, specifically using the English heading within parentheses. The key is that the script should match the exact text, which includes the curly apostrophe in my test case, `It’s time to take a quiz! #1`, if `It’s` is also used in the heading. I'm checking script apostrophe normalization now.


**Verifying Heading Integrity**

I'm now carefully verifying the exact spelling and presence of all headings in both the source and the translated versions. I've compiled a precise list and am cross-referencing to ensure complete consistency, particularly the inclusion of the exact apostrophe format in both locations, such as in `It’s time to take a quiz! #1`. I'm starting to identify those which merit teaching callouts, based on the specific rule about headings containing explanatory content. I'm carefully making sure that headings like "Further reading" and "Looking ahead" are correctly excluded from receiving callouts.


**Analyzing the Intro Content**

I am now thoroughly evaluating the introductory text section labeled `@INTRO` in Chapter 02. My main objective is to determine if this content merits a teaching callout based on the criteria. It appears to be a brief overview of topics, rather than an in-depth explanation or step-by-step instruction. Thus, I've confirmed that omitting a callout here is the correct approach. I'm focusing on ensuring I don't add callouts to mere "topics to be covered" lists.


**Identifying Teaching Opportunities**

I've carefully assessed "Global styles" and "Tailwind". Both sections contain detailed explanations, code examples, and practical exercises. Thus, each merits a teaching callout. I'm noting that `@INTRO` in Chapter 02 can still be skipped because it acts as an overview. Now, I will evaluate the quiz section content.


**Clarifying Instruction Priorities**

My focus is now on the specific rules regarding external file references, particularly the `[ဖိုင်ပြင်ပ]` tag. I'm carefully comparing the quiz answers and the chapter text, while paying close attention to the guidelines about using external information. I'm cross-referencing this with the system instructions. I am confirming that I understand when it is appropriate to use `[ဖိုင်ပြင်ပ]` and when it is not.


**Determining Correctness**

I am now thoroughly analyzing Quiz 1 from Chapter 2, specifically focusing on the code snippets and their relationship to the quiz options. I'm carefully cross-referencing the code examples provided in the chapter text with the quiz answers, especially considering CSS Modules. My goal is to confirm which shape appears with the CSS border code, ensuring I select the correct answer.


**Prioritizing Rule Adherence**

I'm now zeroing in on the importance of adhering precisely to the chapter content and the external file reference rule. I recognize the potential for error, especially with the hidden placeholder `@@CODE_5@@`. I'm confirming that the answer is derived directly from the Next.js Learn course, which is **C**, a black triangle. I understand the importance of avoiding invention of pixel numbers or fake code, and using `[ဖိုင်ပြင်ပ]` appropriately.


**Confirming Quiz Answers**

I'm now completely confident about Quiz 1's and 2's answers, but I've carefully double-checked all the relevant documentation to confirm. I've eliminated answer **C** and confirmed **A** (status.tsx and pagination.tsx) for Quiz 3 by cross-referencing with the sample code.


**Verifying Answer Accuracy**

I have finished reviewing Quiz 3, and I'm very confident with my answer, **A**, (`status.tsx` and `pagination.tsx`). I noted the need for `[ဖိုင်ပြင်ပ]` because `pagination.tsx` requires external reference to the codebase. I am now fully prepared to analyze the sections that come after Quiz 1, focusing on the explanations and code examples within them.


**Analyzing Callout Necessity**

I'm now carefully evaluating the need for a teaching callout for "Other styling solutions." This heading presents various styling options including Sass and CSS-in-JS libraries. My analysis confirms it has explanatory content, thus meriting a callout based on the rules. I'll include the appropriate callout. I'm focusing on ensuring consistency and accuracy in my application of the callout rules.


**Evaluating Callout Justification**

I'm now carefully re-evaluating the "Other styling solutions" section. My previous assessment was somewhat hasty. While it's concise, the section does present alternative styling approaches (Sass and CSS-in-JS), which subtly introduces new concepts, thus still potentially meriting a callout. This highlights the importance of thorough examination to avoid missing subtle teaching opportunities. I am now double-checking my analysis to make sure I am consistent.


**Confirming Final Callouts**

I've just finalized my analysis and am certain about omitting a callout for "Other styling solutions." My current thinking now perfectly aligns with the guidelines. I have a list of sections and quizzes I'm sure of applying callouts and question markers for. They're all set! I have carefully verified each case, and ensured full adherence to the constraints and rules for the system.


**Reassessing the Decision**

I'm now re-evaluating the "Other styling solutions" section one last time. Despite my earlier conclusions, a lingering doubt prompted another review. The key is in the precise meaning of the rules. The section presents different styling approaches and mentions different concepts such as `.css`, `.scss`, `styled-jsx`, `styled-components`, and `emotion`. Although concise, does it subtly introduce new concepts? It seems that it does NOT meet the threshold to add a callout. The rules advise not to include extra information. I will therefore skip it. I'm now certain about my decision.


**Designing the Callouts**

I am now meticulously crafting each teaching callout, carefully following the specified format and guidelines. I am ensuring that each field, including "အဓိကအချက်," "ဘာကြောင့်လိုသလဲ," "ဘယ်လို အလုပ်လုပ်သလဲ," "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်," "သတိပြုရန်," "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ," and the question format, is appropriately addressed. I'm focusing on omitting fields where necessary and creating concise, informative content. I will skip the "Other styling solutions" section.


**Refining Content Selection**

I'm now carefully selecting sections that include hands-on practice, as specified. After verifying that "Global styles", "Tailwind", and "CSS Modules" contain hands-on exercises as indicated in the text, I'm focusing on whether "Using the `clsx` library to toggle class names" has similar practice. I'm carefully reviewing the content, making sure I am consistent.

I'm checking if the section contains hands-on practice, and verifying I've applied all teaching callouts.


**Clarifying Callout Practice**

I'm now determining if each selected section provides adequate hands-on practice, and ensuring that any quizzes are accounted for. I've confirmed that "Global styles", "Tailwind", and "CSS Modules" each include steps to edit or create files and preview the results. For `"Using the clsx library to toggle class names"`, there are no hands-on code-writing steps. I have concluded that, as per the rules, I can safely omit the "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" section.


**Prioritizing Content Quality**

I'm now focusing on ensuring the quality and depth of the "အဓိကအချက်," "ဘာကြောင့်လိုသလဲ," and "ဘယ်လို အလုပ်လုပ်သလဲ" fields. They need to be well-developed paragraphs, not short sentences. I'm prioritizing clarity and completeness, and ensuring that I am adhering to the length guidelines. I am not simply filling in the fields, but providing quality, well-written responses.



**Synthesizing Observations**

I'm now synthesizing these observations to inform the creation of teaching callouts. I'm focusing on the relationship between global styles and individual route styles, especially regarding Tailwind and CSS Modules. My analysis helps me distinguish between global styles and individual styles. I'm noting the context: CSS Modules show CSS features that contrast with Tailwind usage in the chapter. I'm also reviewing how to integrate the Tailwind classes with the CSS modules to use `clsx` correctly.


**Evaluating Diagram Relevance**

I'm now carefully evaluating whether a Mermaid diagram is relevant to visually explain `IMG_1` in "Global styles." The image displays the styled page with the Acme logo, description, and a login link. I'm focusing on whether a flowchart or sequence diagram, with eight or fewer nodes, can effectively clarify the concept of importing `global.css` and its effect. If it won't add clarity, I'll omit it. I'm carefully making sure I fully understand the chapter's content to ensure maximum clarity.


**Designing Visual Aids**

I'm now designing a Mermaid diagram to explain global styles. A three-node flowchart, directly reflecting the text, will show how `global.css` impacts all routes, making sure to show Tailwind directives. I'm focusing on simplicity, using plain labels and ensuring it is easy to understand. I'm making sure to omit irrelevant information to increase clarity.


**Confirming Mermaid Placement**

I've decided to include a Mermaid diagram in the "Global styles" callout to clarify the concept. I'll omit one from "CSS Modules" because a visual aid isn't essential there. Now, I'm focusing on ensuring I don't introduce invented code or values, which I understand is a strict constraint. I'm carefully reviewing the source material to prevent any discrepancies.



**Crafting Callout Details**

I'm now writing the detailed content for "Global styles," ensuring the paragraphs are robust and provide a comprehensive explanation. I'm focusing on crafting an "အဓိကအချက်" paragraph that clearly explains the role of global styles in a Next.js application, discussing how to effectively apply styles consistently across the application. I also need to provide appropriate "ဘာကြောင့်လိုသလဲ" and "ဘယ်လို အလုပ်လုပ်သလဲ" sections, adhering to the quality requirements.


**Composing Detailed Explanations**

I'm now writing detailed explanations for "Global Styles," ensuring that I'm including a comprehensive explanation of global styling in Next.js applications within the "အဓိကအချက်" field. I'm focusing on clarifying how `global.css` affects all routes by importing it into the root layout.


**Developing Explanations**

I'm presently focused on crafting the "ဘာကြောင့်လိုသလဲ" field for "Global Styles," ensuring that it clearly explains the advantages of using `global.css` and why it prevents repetitive styling across pages. I'm focusing on why it’s more efficient, as well as why it is also easier to maintain.


**Finalizing Style Integration**

I am now completing the "ဘယ်လို အလုပ်လုပ်သလဲ" field for "Global Styles," carefully outlining the step-by-step process of integrating global styles in a Next.js application, including `@tailwind` directives. I am making sure it is clear and precise. I'm focusing on ensuring accuracy in the explanation of the `global.css` file and its directives.


**Finalizing Style Integration**

I'm now completing the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" field for "Global Styles", making a relatable analogy. I'm focusing on the analogy of a house's central wiring and plumbing affecting every room. The plan is to create a clear and complete teaching callout to explain the concept.


**Refining the Analogy**

I'm now refining the analogy for "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" in the Global Styles callout. Instead of describing each room, I'm comparing it to the main electrical panel in a house. Connecting `global.css` to the root layout automatically distributes the basic styles to every route, much like that panel.


**Finalizing Global Style Callout**

I'm wrapping up the Global Styles callout, focusing on the "သတိပြုရန်" and "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" sections. I'm noting that global styles should only include site-wide rules and observing that the `@tailwind` directive's affect the home page, even if no other CSS is written yet. I'm adding instructions for practical implementation within the `layout.tsx` file to complete the callout.


**Finalizing the Callout**

I'm now writing the callout for "Global styles." I've finalized all the fields, including the Mermaid diagram and the practical implementation section. I've also incorporated the question from the chapter, and provided an answer to it. I'm carefully reviewing the whole callout to make sure it is accurate, clear, and comprehensive.


**Analyzing Tailwind Application**

I'm now writing the callout for "Tailwind," carefully reviewing its application. The section explains Tailwind, which allows for in-code styling. I'll ensure I address all fields thoroughly, including the code examples and practical implementation. I will start by crafting a description of Tailwind, and then consider why it's useful.


**Analyzing Tailwind Callout**

I'm now carefully developing the "ဘာကြောင့်လိုသလဲ" section for the Tailwind callout. I'm explaining Tailwind's advantage, and discussing the usual CSS writing, and the challenges of managing numerous stylesheets. I'm focusing on the efficiency of in-code styling to keep everything manageable.


**Refining Tailwind Explanations**

I'm developing the "ဘယ်လို အလုပ်လုပ်သလဲ" part of the Tailwind callout, detailing how the `@tailwind` directives in `global.css` enable utility class usage within the project. I'm focusing on clarifying how Tailwind prevents style collisions and large CSS bundles by applying styles directly to elements. This will ensure efficient style management.


**Constructing Tailwind Callout**

I'm now writing the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" section for the Tailwind callout, making it relate to writing CSS. I'm focusing on the analogy of a restaurant, where specific dishes have recipes (CSS), while Tailwind's approach is like a chef selecting ingredients (utility classes) on the spot. My goal is to make a relatable example.


**Refining Tailwind Analogy**

I'm now refining the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" for the Tailwind callout. I will compare it to using ready-made spices in cooking instead of writing separate recipes for each dish. This analogy highlights Tailwind's utility class approach over separate style sheets. I am focusing on making this clearer.


**Finalizing Tailwind Example**

I'm now completing the Tailwind callout. I've composed all sections and included the practical example. Now, I'm carefully reviewing the practical implementation for the "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" section. I've ensured to reference `page.tsx` as the correct file and added the code example, focusing on a clear, concise instruction.


**Finalizing the Callout**

I've just finished the Tailwind callout, ensuring all sections, including the practical exercise, are complete and accurate. I'm satisfied with the clarity and consistency of the analogy and code examples. I've also incorporated the quiz question and answer. My review is complete.


**Verifying Question Format**

I'm now making sure that the quiz question format is correct, specifically the use of the `<!-- AFTER: It’s time to take a quiz! #1 -->` comment. I am cross-referencing this to the quiz section, the translated heading `Quiz လေး ဖြေကြည့်ရအောင်!` and the original input heading `It’s time to take a quiz!`, and confirming that the correct heading is used. I am checking for proper apostrophe use in particular. I'm focusing on the quiz content.


**Confirming Text Adherence**

I've just confirmed the adherence of my Quiz 1 answer to the instruction "Code အသစ်၊ version/ကိန်းဂဏန်း မဖန်တီးရ။" I avoided inventing pixel numbers or fake code, explaining the output qualitatively. I've also correctly used `[ဖိုင်ပြင်ပ]` and incorporated the actual code's description to accurately select the correct answer. I am now proceeding with full confidence.


**Evaluating CSS Modules Content**

I'm now carefully developing the "CSS Modules" callout, ensuring the content mirrors the chapter. The focus is now on the *CSS Modules* content, which is very specific. I'm focusing on why it’s useful and detailing how CSS Modules can be used.


**Summarizing Style Modules**

My focus is currently on the "ဘာကြောင့်လိုသလဲ" section of the CSS Modules callout. I'm explaining how this method prevents conflicts between CSS class names in different components by scoping styles to each file. I'm also addressing developers' preference for concise styling and the conflicts common with standard CSS files. I'm aiming for clarity in my explanation.


**Finalizing CSS Details**

I'm now completing the "ဘယ်လို အလုပ်လုပ်သလဲ" field for the CSS Modules callout. My explanation details importing module CSS files, like `home.module.css`, into components, such as `page.tsx`, to create unique, scoped styles. I'm focusing on providing concise and accurate instructions. I am ensuring that I have addressed all fields.


**Finalizing CSS Explanations**

I'm now putting the final touches on the "CSS Modules" callout, focusing on the "နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်" field. I'm comparing CSS Modules to school principals labeling "heads" differently across classes using specific identifiers. I've finished the CSS Modules callout. Now, I am completely done.


**Refining Module Explanations**

I'm now refining the analogy for "CSS Modules." I've compared the process to a school principal labeling "heads" differently across classes using specific identifiers. This ensures no confusion exists between the names. I am making this clearer. I'm now certain about my decision.


**Finalizing All Callouts**

I've carefully integrated the final practical exercises and quiz sections, confirming all callouts are complete and accurately formatted. I've re-checked the entire content to verify consistency and adherence to guidelines. I am completely finished.


**Answering Quiz Questions**

I'm now confidently addressing Quiz #2. The original material states the correct answer for Quiz #2 is B. I've reconfirmed the accuracy by carefully reviewing and cross-referencing my material. I'm now fully confident about this answer.


**Analyzing clsx Implementation**

I'm now carefully developing the "clsx library" teaching callout. My current focus is on creating a comprehensive "အဓိကအချက်" section. The key is clearly describing how `clsx` enables conditional class name application. I need to ensure a clear explanation.


**Developing clsx Explanations**

I'm presently focused on crafting the "ဘာကြောင့်လိုသလဲ" field for the `clsx` callout, explaining its crucial role in creating dynamic styles that respond to component state. It enables straightforward conditional class toggling, streamlining the development process by simplifying the way developers handle complex styles. My main goal is to create clarity.


**Developing clsx Explanations**

I'm presently focused on the "ဘာကြောင့်လိုသလဲ" field of the `clsx` callout. I am now explaining how `clsx` simplifies conditional class toggling, making style management easier. I'm noting that complex condition-based style selections often get messy with template literals or ternary operators.


**Describing `clsx` Implementation**

I'm now describing how the `clsx` library streamlines conditional class name application. I am focused on simplifying conditional class toggling, making style management easier. This applies when `status` prop is received by the `InvoiceStatus` component. I am ready to implement now.


**Refining Analogy Clarity**

I'm now refining the analogy in the `clsx` callout, comparing it to a traffic light where a single pole displays green or red depending on the current status. The pole (component's base style) remains the same, but the active light (class name) changes based on the condition. I am finalizing details.


**Finalizing Practice Examples**

I'm now carefully developing the "သတိပြုရန်" and question portions of the `clsx` callout. I will check for the syntax in `clsx` and will emphasize verifying `status` values for correct application. For the question, I'm adapting the chapter's quiz question, which asks about the green color being displayed when the invoice status is 'paid', using the appropriate quiz question format. I will omit the "🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ" section.


**Finalizing clsx Implementation**

I've carefully finalized the callout for the `clsx` library. All sections are complete and accurate. I've re-checked the entire content to verify consistency and adherence to guidelines. I am completely finished. I've reviewed Quiz #3, referencing the provided answer and the actual content to confirm it's **A** (`status.tsx` and `pagination.tsx`), as stated in the instruction. I'm noting the need for `[ဖိုင်ပြင်ပ]` and now fully prepared.


**Verifying Final Content**

I'm now completely re-verifying Quiz #3's answer, confirming **A** (`status.tsx` and `pagination.tsx`) by cross-referencing with the codebase. The `pagination.tsx` file requires an external reference and `clsx` usage, which is key. The original question and answer selection have been double-checked, and I'm prepared to finalize this section.


**Confirming Full Adherence**

I've now meticulously re-examined every element of my responses, focusing on the instructions to confirm 100% compliance. I've re-checked the fence, the headings, the placement comments, the quiz answers, and every callout. All items match all rules. I'm satisfied that my work fulfills all requirements.


**Finalizing Comprehensive Review**

I've just finished a complete and comprehensive review of the entire project. All quiz answers are accurate, and all teaching callouts adhere fully to the specified format. The careful application of all instructions has yielded perfect results. The section placement comments are all accurate. Everything is now complete.


**Refining Teaching Callouts**

I am now meticulously checking the Mermaid diagrams within the teaching callouts to ensure proper formatting and readability. I've confirmed that the use of the `@` symbol inside the quotes doesn't cause any issues. The focus is now on confirming that all diagrams are correctly rendered and enhance clarity.


**Refining Unicode Adherence**

I'm now meticulously reviewing all callout content for correct Myanmar Unicode usage, particularly checking for the proper use of punctuation marks like `၊` and `။`. I'm also focusing on using Arabic digits for numbering and ensuring that conversational verb endings (`-ပါတယ်`, `-တယ်`, `-ပါ`) are used consistently, while avoiding more formal literary forms like `-သည်`, `-၏`, and `-သော`. I'm scanning all the text for such literary forms.


**Refining Linguistic Style**

I'm now carefully checking the Myanmar text for correct stylistic choices. I am focusing on conversational verb endings and standard adverbs. I am making sure the callouts use conversational verb endings and no formal literary forms. I am scanning all text for correct form usage and appropriate word choices.


**Polishing the Presentation**

I am now thoroughly reviewing the Myanmar text, focusing on the conversational style and correct punctuation, particularly the use of conversational verb endings like `ပါတယ်` and avoiding literary forms such as `-သည်`. I'm verifying consistency across all callouts, quizzes, and glossary entries, paying close attention to words like `လင့်ခ်`. I am now making sure that the only emojis used are `📘` and `🧪` and that there are no others. I am confirming a clean, polished presentation.


**Refining Glossary Adherence**

I'm now meticulously reviewing all Myanmar terms, specifically cross-referencing with the provided glossary. I am ensuring strict adherence to the glossary terms for consistency. I am ensuring that terms such as "လင့်ခ်" are used as specified, and that all non-English words match the glossary.


**Refining CSS Module Integration**

I am now meticulously refining the Myanmar translations related to the `.module.css` files, ensuring that I maintain accuracy and clarity, as well as ensure that they stay consistent in the same format throughout. This includes carefully reviewing how these files are referenced within the context of the CSS Module callout.

## AI Studio

````markdown
<!-- AFTER: Global styles -->
> [!teaching] 📘 Global style များ (Global styles)
> **အဓိကအချက်:** Next.js application တစ်ခုလုံးမှာ တစ်ပြေးညီ သက်ရောက်စေချင်တဲ့ CSS rule တွေကို `/app/ui/global.css` ဖိုင်ထဲမှာ စုစည်းရေးသားနိုင်ပါတယ်။ ဒီဖိုင်ထဲမှာ browser default style တွေကို ညှိပေးတဲ့ CSS reset rule တွေနဲ့ လင့်ခ်တွေလို HTML element တွေအတွက် site တစ်ခုလုံးဆိုင်ရာ style တွေကို ထည့်သွင်းနိုင်ပါတယ်။ ပြီးတဲ့အခါ အဲဒီ `global.css` ဖိုင်ကို application ရဲ့ အပေါ်ဆုံးအဆင့် component ဖြစ်တဲ့ root layout (`/app/layout.tsx`) ထဲမှာ import လုပ်ပေးလိုက်ရုံနဲ့ application ထဲက route အားလုံးဆီကို style တွေ အလိုအလျောက် ရောက်ရှိသွားမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** Page တစ်ခုချင်းစီ၊ route တစ်ခုချင်းစီတိုင်းမှာ အခြေခံ CSS reset တွေ၊ လင့်ခ်ပုံစံတွေလို တူညီတဲ့ အခြေခံ style တွေကို ထပ်ခါတလဲလဲ ပြန်ရေးနေမယ်ဆိုရင် အချိန်ကုန်သလို ထိန်းသိမ်းပြင်ဆင်ရတာလည်း ခက်ခဲပါလိမ့်မယ်။ `global.css` ကို root layout ထဲမှာ တစ်နေရာတည်း ထည့်သွင်းထားခြင်းအားဖြင့် application တစ်ခုလုံးရဲ့ အခြေခံ ဒီဇိုင်းပုံစံကို တစ်နေရာတည်းကနေ ထိန်းချုပ်နိုင်ပါတယ်။ ဒါ့အပြင် Tailwind ကို အလုပ်လုပ်စေတဲ့ `@tailwind` directive တွေကလည်း ဒီ `global.css` ဖိုင်ထဲမှာပဲ ပါဝင်နေတာမို့ ဒီဖိုင်ကို import မလုပ်ရင် home page က style မပါတဲ့ အနေအထားအတိုင်းပဲ ဖြစ်နေမှာပါ။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui` folder ထဲမှာ `global.css` ဖိုင် ရှိနေပြီး အဲဒီထဲမှာ `@tailwind` directive တွေနဲ့ site တစ်ခုလုံးဆိုင်ရာ CSS rule တွေ ပါဝင်ပါတယ်။
> 2. `/app/layout.tsx` (root layout) ဖိုင်ကို ဖွင့်ပြီး `global.css` ကို import လုပ်ပေးလိုက်ပါတယ်။
> 3. Development server ဆက် run နေတဲ့အချိန်မှာ ဖိုင်ကို save လုပ်လိုက်တာနဲ့ Next.js က root layout ကတစ်ဆင့် route အားလုံးဆီ global style တွေကို သက်ရောက်စေပြီး browser ထဲမှာ 'Acme' logo၊ ဖော်ပြချက်စာသားနဲ့ login လင့်ခ်တို့ကို style စုံစုံလင်လင်နဲ့ မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။
>
> ```mermaid
> flowchart LR
>   A["/app/ui/global.css (@tailwind directives)"] --> B["/app/layout.tsx (root layout)"]
>   B --> C["application ထဲက route အားလုံး"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** အိမ်တစ်အိမ်လုံးရဲ့ မီးကြိုးနဲ့ ရေပိုက်စနစ်ကို အခန်းတိုင်းမှာ သီးခြား မီးစက်၊ ရေတိုင်ကီ တစ်လုံးစီ ထားမယ့်အစား အိမ်ရဲ့ ပင်မမိန်းဘုတ်ကနေ တစ်ခါတည်း ချိတ်ဆက်ဖြန့်ဝေလိုက်တာနဲ့ တူပါတယ်။ ပင်မမိန်းဘုတ်ဖြစ်တဲ့ root layout မှာ `global.css` ကို ချိတ်ဆက်လိုက်တာနဲ့ အခန်းတိုင်း (route တိုင်း) ဆီကို အခြေခံ style တွေ အလိုအလျောက် ရောက်သွားပါတယ်။
>
> **သတိပြုရန်:** `global.css` ကို ဘယ် component ထဲမှာမဆို import လုပ်လို့ ရပေမယ့် root layout (`/app/layout.tsx`) ထဲမှာပဲ ထည့်ထားဖို့ အကြံပြုထားပါတယ်။ ပြီးတော့ ဒီဖိုင်ထဲမှာ ထည့်သမျှ CSS rule တွေဟာ route တစ်ခုတည်းအတွက် မဟုတ်ဘဲ application ထဲက route အားလုံးအပေါ် သက်ရောက်သွားတာမို့ တစ်ဆိုက်လုံးအတွက် လိုအပ်တဲ့ rule တွေကိုပဲ ထည့်သင့်ပါတယ်။ CSS rule အသစ်တစ်ခုမှ မရေးရသေးဘဲ home page မှာ style တွေ ပေါ်လာတာဟာ `global.css` ထဲက `@tailwind` directive တွေကြောင့် ဖြစ်တယ်ဆိုတာကိုလည်း သတိထားပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/layout.tsx` ဖိုင်ကို ဖွင့်ပြီး `/app/ui/global.css` ကို import လုပ်ထည့်ကြည့်ပါ။ ပြီးရင် development server run နေတုန်းမှာပဲ save လုပ်ပြီး browser ထဲက home page မှာ Acme logo နဲ့ login လင့်ခ်တို့ style ပြောင်းသွားတာကို တိုက်ရိုက် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- global.css ကို ဘာကြောင့် component အသေးလေးတွေထဲမှာ မဟုတ်ဘဲ /app/layout.tsx ထဲမှာ import လုပ်သင့်တာလဲ။
> > **အဖြေ:** `/app/layout.tsx` က Next.js application ရဲ့ အပေါ်ဆုံးအဆင့် root layout ဖြစ်တာကြောင့် အဲဒီမှာ import လုပ်လိုက်ခြင်းအားဖြင့် site တစ်ခုလုံးဆိုင်ရာ style တွေနဲ့ `@tailwind` directive တွေကို application ထဲက route အားလုံးဆီ တစ်စုတစ်စည်းတည်း သက်ရောက်စေနိုင်လို့ ဖြစ်ပါတယ်။

<!-- AFTER: Tailwind -->
> [!teaching] 📘 Tailwind (Tailwind)
> **အဓိကအချက်:** Tailwind ဆိုတာ React code ထဲမှာပဲ အသင့်သုံး utility class တွေကို တိုက်ရိုက်ထည့်ရေးပြီး UI ကို မြန်မြန်ဆန်ဆန် style လုပ်နိုင်တဲ့ CSS framework တစ်ခု ဖြစ်ပါတယ်။ ဥပမာ `"text-blue-500"` ဆိုတဲ့ class name လေးကို `<h1>` element မှာ ထည့်ပေးလိုက်ရုံနဲ့ စာသားအရောင်က အပြာရောင် ပြောင်းသွားပါတယ်။ `create-next-app` နဲ့ project အသစ်စတဲ့အခါ Tailwind သုံးမလားဆိုတာကို `yes` ရွေးလိုက်ရင် Next.js က လိုအပ်တဲ့ package တွေနဲ့ configuration တွေကို အလိုအလျောက် ပြင်ဆင်ပေးထားပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** ပုံမှန် CSS ရေးသားနည်းမှာ element တစ်ခု style ထည့်ဖို့ stylesheet ဖိုင်တစ်ခု သီးခြားဖွင့်၊ class name အသစ်စဉ်းစား၊ CSS ဖိုင်နဲ့ component ဖိုင်ကြား အသွားအပြန် ကူးပြောင်းနေရတတ်ပါတယ်။ Application ကြီးလာတာနဲ့အမျှ stylesheet ဖိုင်တွေ များလာတာ၊ class name ချင်း တူသွားလို့ style ချင်း ထပ်ကုန်တာ (style collision) နဲ့ CSS bundle အရွယ်အစား ကြီးထွားလာတာမျိုးတွေ ကြုံရတတ်ပါတယ်။ Tailwind မှာတော့ CSS style တွေကို global အနေနဲ့ မျှဝေထားပေမယ့် class တစ်ခုချင်းစီက သက်ဆိုင်ရာ element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်တာမို့ element တွေကို ထပ်ထည့်တာပဲဖြစ်ဖြစ် ဖျက်လိုက်တာပဲဖြစ်ဖြစ် အဲဒီပြဿနာတွေအတွက် စိတ်ပူစရာ မလိုတော့ပါဘူး။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `global.css` ထဲက `@tailwind` directive တွေက Tailwind ရဲ့ utility class တွေကို project ထဲမှာ အသုံးပြုနိုင်အောင် ပြင်ဆင်ပေးပါတယ်။
> 2. `/app/page.tsx` လို React component တွေထဲက JSX element တွေ (ဥပမာ `<p>`, `<h1>`, `<div>`) မှာ Tailwind class name တွေကို တိုက်ရိုက် ထည့်သွင်းရေးသားပါတယ်။
> 3. Element တစ်ခုကို ပြင်ဆင်တာ ဒါမှမဟုတ် ဖျက်လိုက်တာ လုပ်တဲ့အခါ သီးခြား CSS ဖိုင်ကို လိုက်ပြင်နေစရာ မလိုဘဲ အဲဒီ JSX element ပေါ်က class name တွေသာ အတူပါသွားတာကြောင့် တခြားနေရာက element တွေရဲ့ style ကို သွားမထိခိုက်စေပါဘူး။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင်မှာ ဟင်းတစ်ပွဲစီအတွက် ဟင်းချက်နည်းစာအုပ် အသစ်တစ်အုပ်စီ သီးခြားရေးမှတ်နေမယ့်အစား မီးဖိုချောင်ထဲမှာ အသင့်ရှိပြီးသား ဟင်းခတ်အမွှေးအကြိုင်ပုလင်းလေးတွေ ("အချို"၊ "အစပ်"၊ "အငန်") ကို လိုအပ်တဲ့ ပန်းကန်ထဲ တိုက်ရိုက် ဖြူးထည့်လိုက်တာနဲ့ တူပါတယ်။ ပန်းကန်တစ်ချပ်ထဲ ထည့်လိုက်တဲ့ အမွှေးအကြိုင်က အဲဒီပန်းကန်တစ်ချပ်တည်းပေါ်မှာပဲ အရသာပြောင်းစေပြီး ဘေးက တခြားပန်းကန်တွေနဲ့ ရောထွေးမသွားပါဘူး။
>
> **သတိပြုရန်:** Tailwind ကို ပထမဆုံး စသုံးဖူးသူဆိုရင် class name တွေ အများကြီးမြင်ရလို့ စိတ်ရှုပ်စရာ မလိုပါဘူး။ ဒီသင်ခန်းစာထဲမှာ အချိန်ကုန်သက်သာစေဖို့ component တွေအားလုံးကို ကြိုတင် style လုပ်ပေးထားပြီးသား ဖြစ်ပါတယ်။ လေ့ကျင့်ခန်းအနေနဲ့ `/app/page.tsx` ထဲက `<p>` element အပေါ်မှာ code snippet အသစ် ထည့်စမ်းတဲ့အခါ နေရာမှန်အောင် သေချာဂရုစိုက် ထည့်ပေးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/page.tsx` ဖိုင်ကို ဖွင့်ပြီး အခန်းထဲမှာ ပေးထားတဲ့ code snippet ကို copy ကူးကာ `<p>` element ရဲ့ အပေါ်တည့်တည့်မှာ paste လုပ်ကြည့်ပါ။ Save လုပ်ပြီး browser ထဲမှာ ဘယ်လိုပုံသဏ္ဌာန် ထွက်ပေါ်လာသလဲဆိုတာ ကြည့်ပြီးတဲ့နောက် အဲဒီ `<div>` ထဲက class name တွေကို နားလည်သလို ပြောင်းလဲစမ်းသပ်ကြည့်နိုင်ပါတယ်။
>
> > [!question]- Tailwind မှာ class တွေကို global အနေနဲ့ မျှဝေသုံးစွဲထားပေမယ့် ဘာကြောင့် style ချင်း ထပ်တာ (style collision) မဖြစ်တာလဲ။
> > **အဖြေ:** Utility class တစ်ခုချင်းစီဟာ ကိုယ်ထည့်သွင်းထားတဲ့ သက်ဆိုင်ရာ element တစ်ခုချင်းစီအပေါ်မှာပဲ သီးသန့် သက်ရောက်စေတာကြောင့် element အသစ်ထည့်တာ ဒါမှမဟုတ် ဖျက်လိုက်တာတွေ လုပ်တဲ့အခါ တခြား element တွေနဲ့ style ချင်း ငြိစွန်းတာမျိုး မဖြစ်စေလို့ ဖြစ်ပါတယ်။

<!-- AFTER: It’s time to take a quiz! #1 -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — [ဖိုင်ပြင်ပ] `/app/page.tsx` ထဲက `<p>` element အပေါ်မှာ paste လုပ်လိုက်တဲ့ `<div>` code snippet ဟာ အကျယ်နဲ့ အမြင့်ကို သုညထားပြီး border တွေရဲ့ အရောင်နဲ့ transparent border တွေကို ချိန်ညှိပေးထားတဲ့ Tailwind utility class တွေကို သုံးထားတာကြောင့် browser ထဲမှာ အနက်ရောင် တြိဂံတစ်ခု (A black triangle) အဖြစ် ပေါ်လာမှာ ဖြစ်ပါတယ်။

<!-- AFTER: CSS Modules -->
> [!teaching] 📘 CSS Modules (CSS Modules)
> **အဓိကအချက်:** CSS Modules ဆိုတာ သမားရိုးကျ CSS rule တွေ ရေးသားရတာကို နှစ်သက်သူတွေ၊ ဒါမှမဟုတ် style code တွေကို JSX နဲ့ သီးခြားခွဲထားချင်သူတွေအတွက် Tailwind အစား ရွေးချယ်သုံးနိုင်တဲ့ နည်းလမ်းတစ်ခု ဖြစ်ပါတယ်။ CSS Modules က CSS class name တွေကို နောက်ကွယ်မှာ မတူညီတဲ့ သီးသန့် (unique) နာမည်တွေအဖြစ် အလိုအလျောက် ဖန်တီးပေးပြီး CSS ကို component တစ်ခုအတွင်းမှာပဲ scope သတ်မှတ်ပေးပါတယ်။ ဒါကြောင့် ဖိုင်မတူတဲ့ component တွေမှာ class name တူနေရင်တောင် style ချင်း ထပ်မှာကို စိတ်ပူစရာ မလိုတော့ပါဘူး။
>
> **ဘာကြောင့်လိုသလဲ:** Developer တိုင်းက JSX ထဲမှာ utility class တွေ အရှည်ကြီး ထည့်ရေးရတာကို နှစ်သက်ကြတာ မဟုတ်ပါဘူး။ တကယ်လို့ ကိုယ်က ရိုးရိုး CSS ဖိုင်သီးသန့်ခွဲရေးချင်တယ်ဆိုရင် [ဖိုင်ပြင်ပ] သာမန် global CSS ဖိုင်တွေမှာ ကြုံရတတ်တဲ့ ပြဿနာကတော့ တခြား component တစ်ခုက class name နဲ့ သွားတူပြီး style ချင်း ရောထွေးသွားတတ်တာပါပဲ။ CSS Modules ကို သုံးခြင်းအားဖြင့် သမားရိုးကျ CSS ရေးသားပုံအတိုင်း ရေးနိုင်သလို component တစ်ခုချင်းစီအလိုက် style တွေကို သီးသန့်ခွဲထုတ်ကာကွယ်ပေးထားနိုင်တဲ့ အကျိုးကျေးဇူးကိုပါ တစ်ပြိုင်နက် ရရှိနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui` folder ထဲမှာ `home.module.css` လို [ဖိုင်ပြင်ပ] `.module.css` နဲ့ အဆုံးသတ်တဲ့ CSS ဖိုင်အသစ်တစ်ခု ဖန်တီးပြီး လိုချင်တဲ့ CSS rule တွေကို ရေးသားပါတယ်။
> 2. `/app/page.tsx` လို component ဖိုင်ထဲမှာ အဲဒီ CSS ဖိုင်ကို import လုပ်ပါတယ်။
> 3. JSX ထဲက `<div>` မှာ Tailwind class name တွေအစား `styles.shape` လို object property ပုံစံနဲ့ ထည့်သွင်းပေးလိုက်တဲ့အခါ Next.js က unique class name တစ်ခုအဖြစ် ပြောင်းလဲချိတ်ဆက်ပေးပြီး browser ထဲမှာ အရင်တြိဂံပုံစံအတိုင်းပဲ မြင်ရမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စာသင်ခန်းတိုင်းမှာ "ခေါင်းဆောင်" ဆိုတဲ့ ရာထူးနာမည် တူနေပေမယ့် ကျောင်းအုပ်ကြီးက "၁-တန်း-ခေါင်းဆောင်-ကခဂ"၊ "၂-တန်း-ခေါင်းဆောင်-ဃငစ" ဆိုပြီး အခန်းနဲ့ နံပါတ်တွဲလျက် သီးသန့်တံဆိပ်ကပ်ပေးလိုက်တာနဲ့ တူပါတယ်။ ကိုယ့်အခန်းထဲမှာ ကိုယ်က "ခေါင်းဆောင်" လို့ပဲ ရိုးရိုးခေါ်ပေမယ့် တခြားအခန်းက "ခေါင်းဆောင်" နဲ့ ဘယ်တော့မှ လူမှားမသွားတော့ပါဘူး။
>
> **သတိပြုရန်:** ဒီသင်ခန်းစာတစ်လျှောက်လုံးမှာတော့ Tailwind ကိုပဲ ဆက်လက်အသုံးပြုသွားမှာ ဖြစ်ပါတယ်။ CSS Modules ကို သုံးဖို့ `home.module.css` ဖိုင်ဖန်တီးပြီး စမ်းသပ်ပြတာက နှစ်မျိုးလုံး ဘယ်လိုအလုပ်လုပ်တယ်ဆိုတာ နားလည်စေဖို့ပဲ ဖြစ်ပါတယ်။ လက်တွေ့ project တွေမှာ Tailwind နဲ့ CSS Modules ထဲက ကိုယ်ကြိုက်ရာကို ရွေးသုံးနိုင်သလို application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကိုတောင် တွဲသုံးလို့ ရပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/ui` ထဲမှာ `home.module.css` ဖိုင်အသစ် ဖန်တီးပြီး CSS rule တွေ ထည့်ကြည့်ပါ။ ပြီးရင် `/app/page.tsx` ထဲမှာ အဲဒီ style ကို import လုပ်ကာ စောစောက ထည့်ထားတဲ့ `<div>` ရဲ့ Tailwind class name တွေအစား `styles.shape` ကို အစားထိုးပြီး browser ထဲမှာ တူညီတဲ့ ပုံသဏ္ဌာန် ထွက်မထွက် စစ်ဆေးကြည့်ပါ။
>
> > [!question]- application တစ်ခုတည်းမှာ Tailwind နဲ့ CSS Modules နှစ်ခုလုံးကို အတူတကွ တွဲသုံးလို့ ရနိုင်ပါသလား။
> > **အဖြေ:** ရပါတယ်။ Tailwind နဲ့ CSS Modules ဟာ Next.js application တွေမှာ အသုံးအများဆုံး နည်းလမ်းနှစ်ခုဖြစ်ပြီး ကိုယ့်နှစ်သက်မှုပေါ် မူတည်ကာ တစ်ခုတည်းကိုပဲ သုံးနိုင်သလို application တစ်ခုတည်းမှာပဲ နှစ်ခုလုံးကို တွဲဖက်အသုံးပြုနိုင်ပါတယ်။

<!-- AFTER: It’s time to take a quiz! #2 -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** B — CSS Modules ဟာ component တစ်ခုချင်းစီအတွက် သီးသန့် (unique) class name တွေကို အလိုအလျောက် ဖန်တီးပေးခြင်းအားဖြင့် CSS class တွေကို default အနေနဲ့ အဲဒီ component အတွင်းမှာပဲ locally scoped ဖြစ်အောင် လုပ်ဆောင်ပေးပြီး styling conflict ဖြစ်နိုင်ခြေကို လျှော့ချပေးပါတယ်။ (Option A က global scope ကို တိုးစေတယ်ဆိုတာနဲ့ ပြောင်းပြန်ဖြစ်နေပြီး၊ Option C က CSS Modules ရဲ့ လုပ်ဆောင်ချက် မဟုတ်ပါဘူး။)

<!-- AFTER: Using the `clsx` library to toggle class names -->
> [!teaching] 📘 `clsx` library ကို သုံးပြီး class name တွေကို toggle လုပ်ခြင်း
> **အဓိကအချက်:** Web application တစ်ခုမှာ component ရဲ့ `state` ဒါမှမဟုတ် တခြား သတ်မှတ်ချက်တစ်ခုခုပေါ် မူတည်ပြီး အရောင်နဲ့ style တွေကို ပြောင်းလဲပြသဖို့ လိုအပ်လာတတ်ပါတယ်။ `clsx` ဆိုတာ အဲဒီလို အခြေအနေအလိုက် CSS class name တွေကို လွယ်လွယ်ကူကူ အဖွင့်အပိတ်/အပြောင်းအလဲ (toggle) လုပ်ပေးနိုင်တဲ့ library တစ်ခု ဖြစ်ပါတယ်။ ဥပမာ `InvoiceStatus` component ထဲမှာ `status` က `'paid'` ဖြစ်ရင် အစိမ်းရောင်၊ `'pending'` ဖြစ်ရင် မီးခိုးရောင် ပြသဖို့အတွက် `clsx` ကို သုံးနိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** [ဖိုင်ပြင်ပ] အခြေအနေပေါ် မူတည်ပြီး `className` string တွေကို ကိုယ်တိုင် ternary operator ဒါမှမဟုတ် string တွေ ဆက်ပြီး ရေးသားမယ်ဆိုရင် condition တွေ များလာတဲ့အခါ code ဖတ်ရခက်သလို space ကျန်ခဲ့တာ၊ `undefined` စာသား ဝင်ကုန်တာမျိုး အမှားတွေ ဖြစ်တတ်ပါတယ်။ `clsx` library ကို သုံးလိုက်ခြင်းအားဖြင့် ဘယ်အခြေအနေမှာ ဘယ် class ကို ထည့်မလဲဆိုတာကို သပ်သပ်ရပ်ရပ်နဲ့ ဖတ်ရလွယ်အောင် ရေးသားနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/ui/invoices/status.tsx` ထဲက `InvoiceStatus` component လိုမျိုး `status` ကို လက်ခံမယ့် component ထဲမှာ `clsx` ကို import လုပ်ထားပါတယ်။
> 2. Component ထဲက `className` နေရာမှာ `clsx(...)` ကို ခေါ်သုံးပြီး [ဖိုင်ပြင်ပ] အမြဲတမ်းပါဝင်မယ့် အခြေခံ class တွေနဲ့အတူ object တစ်ခုထဲမှာ အခြေအနေအလိုက် ထည့်ချင်တဲ့ class တွေကို တွဲပေးလိုက်ပါတယ်။
> 3. `status` တန်ဖိုးက `'pending'` ဖြစ်နေရင် မီးခိုးရောင်အတွက် class တွေကိုပဲ ရွေးထည့်ပေးပြီး၊ `'paid'` ဖြစ်နေရင် အစိမ်းရောင်အတွက် class တွေကို အလိုအလျောက် ပြောင်းထည့်ပေးသွားမှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** လမ်းဆုံမီးပွိုင့်တစ်ခုက အခြေအနေပေါ် မူတည်ပြီး မီးလုံးတိုင် တစ်တိုင်တည်းပေါ်မှာပဲ အစိမ်းမီးနဲ့ အနီမီးကို အလှည့်ကျ လင်းပေးနေတာနဲ့ တူပါတယ်။ မီးတိုင်ကြီးတစ်ခုလုံး (component ရဲ့ အခြေခံ style) က အမြဲတမ်း အတူတူပဲ ရှိနေပေမယ့် လက်ရှိအခြေအနေ (`status`) ပေါ် မူတည်ပြီး ဖွင့်ပေးတဲ့ မီးရောင် (class name) ကတော့ အလိုအလျောက် ပြောင်းလဲသွားပါတယ်။
>
> **သတိပြုရန်:** `clsx` ထဲမှာ condition တွေ မှားမရေးမိအောင် `status` တန်ဖိုးတွေ (`'pending'` လား `'paid'` လား) ကို တိတိကျကျ စစ်ဆေးဖို့ လိုပါတယ်။ အသေးစိတ် အချက်အလက်တွေနဲ့ တခြား အသုံးပြုပုံတွေကို ပိုသိချင်ရင် အခန်းထဲမှာ ညွှန်းထားတဲ့ `clsx` documentation ကို ဆက်လက် ဖတ်ရှုနိုင်ပါတယ်။
>
> > [!question]- InvoiceStatus component ထဲမှာ status က 'paid' ဖြစ်တဲ့အခါ အစိမ်းရောင်၊ 'pending' ဖြစ်တဲ့အခါ မီးခိုးရောင် ပြောင်းပေးဖို့ ဘယ် library ကို အသုံးပြုထားသလဲ။
> > **အဖြေ:** အခြေအနေအလိုက် class name တွေကို အလွယ်တကူ toggle လုပ်နိုင်စေတဲ့ `clsx` library ကို အသုံးပြုထားပါတယ်။

<!-- AFTER: It’s time to take a quiz! #3 -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** A — ဒီအခန်းထဲက `/app/ui/invoices/status.tsx` မှာ `clsx` ကို သုံးပြီး `'pending'` နဲ့ `'paid'` status အလိုက် class name တွေကို toggle လုပ်ထားတာကို တွေ့ရပါတယ်။ [ဖိုင်ပြင်ပ] Starter codebase ထဲမှာ ရှာကြည့်ရင် `pagination.tsx` ထဲမှာလည်း active ဖြစ်နေတဲ့ စာမျက်နှာနံပါတ်နဲ့ disable ဖြစ်နေတဲ့ arrow button တွေကို style ပြောင်းဖို့ `clsx` ကို အသုံးပြုထားတာ တွေ့ရပါလိမ့်မယ် (`table.tsx` ထဲမှာတော့ `InvoiceStatus` component ကို ခေါ်သုံးထားတာပဲ ရှိပြီး `clsx` ကို တိုက်ရိုက် မသုံးထားပါဘူး)။
````
