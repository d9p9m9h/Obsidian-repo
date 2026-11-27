# Workflow 

**Step 1: Preprocess**
```powershell
node pipeline.mjs preprocess "chapters/13 Improving Accessibility.md" --out ./work/ch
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
node pipeline.mjs restore ./work/ch/out-part-1.md --meta ./work/ch/meta.json --out ./translated/.md --glossary _glossary.md --fold-solutions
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
CHAPTER: 13
SOURCE: https://nextjs.org/learn/dashboard-app/improving-accessibility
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
CHAPTER: 13
TITLE: Improving Accessibility
SOURCE: https://nextjs.org/learn/dashboard-app/improving-accessibility
PART: 1/2
GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။

System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။
Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။

=== CONTENT START ===
# Improving Accessibility

In the previous chapter, we looked at how to catch errors (including 404 errors) and display a fallback to the user. However, we still need to discuss another piece of the puzzle: form validation. Let's see how to implement server-side validation with Server Actions, and how you can show form errors using React's [`useActionState`](https://react.dev/reference/react/useActionState) hook - while keeping accessibility in mind!

In this chapter...

Here are the topics we'll cover

How to use `eslint-plugin-jsx-a11y` with Next.js to implement accessibility best practices.

How to implement server-side form validation.

@@IMG_1|alt=@@

How to use the React `useActionState` hook to handle form errors, and display them to the user.

## What is accessibility?

Accessibility refers to designing and implementing web applications that everyone can use, including those with disabilities. It's a vast topic that covers many areas, such as keyboard navigation, semantic HTML, images, colors, videos, etc.

While we won't go in-depth into accessibility in this course, we'll discuss the accessibility features available in Next.js and some common practices to make your applications more accessible.

> If you'd like to learn more about accessibility, we recommend the [Learn Accessibility](https://web.dev/learn/accessibility/) course by [web.dev](https://web.dev/).

## Using the ESLint accessibility plugin in Next.js

Next.js's ESLint configuration includes the [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin, which helps catch accessibility issues early. For example, this plugin warns if you have images without `alt` text, use the `aria-*` and `role` attributes incorrectly, and more.

Begin by installing ESLint:

Terminal

@@CODE_1@@

Next, create an `eslint.config.mjs` file in the root of your project with the following content:

eslint.config.mjs

@@CODE_2@@

This configuration uses `eslint-config-next/core-web-vitals`, which includes the [`eslint-plugin-jsx-a11y`](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) plugin for catching accessibility issues.

Now add a `lint` script to your `package.json` file:

/package.json

@@CODE_3@@

Then run `pnpm lint` in your terminal:

Terminal

@@CODE_4@@

If there are no linting errors, ESLint will complete without any output. However, what would happen if you had an image without `alt` text? Let's find out!

Go to `/app/ui/invoices/table.tsx` and remove the `alt` prop from the image. You can use your editor's search feature to quickly find the `<Image>`:

/app/ui/invoices/table.tsx

@@CODE_5@@

Now run `pnpm lint` again, and you should see the following warning:

Terminal

@@CODE_6@@

While adding and configuring a linter is not a required step, it can be helpful to catch accessibility issues in your development process.

## Improving form accessibility

There are three things we're already doing to improve accessibility in our forms:

- **Semantic HTML**: Using semantic elements (`<input>`, `<option>`, etc) instead of `<div>`. This allows assistive technologies (AT) to focus on the input elements and provide appropriate contextual information to the user, making the form easier to navigate and understand.
- **Labelling**: Including `<label>` and the `htmlFor` attribute ensures that each form field has a descriptive text label. This improves AT support by providing context and also enhances usability by allowing users to click on the label to focus on the corresponding input field.
- **Focus Outline**: The fields are properly styled to show an outline when they are in focus. This is critical for accessibility as it visually indicates the active element on the page, helping both keyboard and screen reader users to understand where they are on the form. You can verify this by pressing `tab`.

These practices lay a good foundation for making your forms more accessible to many users. However, they don't address **form validation** and **errors**.
=== CONTENT END ===
```
---
# Prompt 2

```text
MODE: TRANSLATE
PART: 2/2
နောက်အပိုင်းပါ။ Frontmatter/H1 မထည့်ဘဲ ဆက်ပါ။ ပထမအပိုင်းနဲ့ ဝေါဟာရ တစ်သမတ်တည်း ထားပါ။

=== CONTENT START ===
## Form validation

Go to [http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create), and submit an empty form. What happens?

You get an error! This is because you're sending empty form values to your Server Action. You can prevent this by validating your form on the client or the server.

### Client-Side validation

There are a couple of ways you can validate forms on the client. The simplest would be to rely on the form validation provided by the browser by adding the `required` attribute to the `<input>` and `<select>` elements in your forms. For example:

/app/ui/invoices/create-form.tsx

@@CODE_7@@

Submit the form again. The browser will display a warning if you try to submit a form with empty values.

This approach is generally okay because some ATs support browser validation.

An alternative to client-side validation is server-side validation. Let's see how you can implement it in the next section. For now, delete the `required` attributes if you added them.

### Server-Side validation

By validating forms on the server, you can:

- Ensure your data is in the expected format before sending it to your database.
- Reduce the risk of malicious users bypassing client-side validation.
- Have one source of truth for what is considered _valid_ data.

In your `create-form.tsx` component, import the `useActionState` hook from `react`. Since `useActionState` is a hook, you will need to turn your form into a Client Component using `"use client"` directive:

/app/ui/invoices/create-form.tsx

@@CODE_8@@

Inside your Form Component, the `useActionState` hook:

- Takes two arguments: `(action, initialState)`.
- Returns two values: `[state, formAction]` - the form state, and a function to be called when the form is submitted.

Pass your `createInvoice` action as an argument of `useActionState`, and inside your `<form action={}>` attribute, call `formAction`.

/app/ui/invoices/create-form.tsx

@@CODE_9@@

The `initialState` can be anything you define, in this case, create an object with two empty keys: `message` and `errors`, and import the `State` type from your `actions.ts` file. `State` does not yet exist, but we will create it next:

/app/ui/invoices/create-form.tsx

@@CODE_10@@

This may seem confusing initially, but it'll make more sense once you update the server action. Let's do that now.

In your `action.ts` file, you can use Zod to validate form data. Update your `FormSchema` as follows:

/app/lib/actions.ts

@@CODE_11@@

- `customerId` - Zod already throws an error if the customer field is empty as it expects a type `string`. But let's add a friendly message if the user doesn't select a customer.
- `amount` - Since you are coercing the amount type from `string` to `number`, it'll default to zero if the string is empty. Let's tell Zod we always want the amount greater than 0 with the `.gt()` function.
- `status` - Zod already throws an error if the status field is empty as it expects "pending" or "paid". Let's also add a friendly message if the user doesn't select a status.

Next, update your `createInvoice` action to accept two parameters - `prevState` and `formData`:

/app/lib/actions.ts

@@CODE_12@@

- `formData` - same as before.
- `prevState` - contains the state passed from the `useActionState` hook. You won't be using it in the action in this example, but it's a required prop.

Then, change the Zod `parse()` function to `safeParse()`:

/app/lib/actions.ts

@@CODE_13@@

`safeParse()` will return an object containing either a `success` or `error` field. This will help handle validation more gracefully without having put this logic inside the `try/catch` block.

Before sending the information to your database, check if the form fields were validated correctly with a conditional:

/app/lib/actions.ts

@@CODE_14@@

If `validatedFields` isn't successful, we return the function early with the error messages from Zod.

> **Tip:** console.log `validatedFields` and submit an empty form to see the shape of it.

Finally, since you're handling form validation separately, outside your try/catch block, you can return a specific message for any database errors, your final code should look like this:

/app/lib/actions.ts

@@CODE_15@@

Great, now let's display the errors in your form component. Back in the `create-form.tsx` component, you can access the errors using the form `state`.

Add a **ternary operator** that checks for each specific error. For example, after the customer's field, you can add:

/app/ui/invoices/create-form.tsx

@@CODE_16@@

> **Tip:** You can console.log `state` inside your component and check if everything is wired correctly. Check the console in Dev Tools as your form is now a Client Component.

In the code above, you're also adding the following aria labels:

- `aria-describedby="customer-error"`: This establishes a relationship between the `select` element and the error message container. It indicates that the container with `id="customer-error"` describes the `select` element. Screen readers will read this description when the user interacts with the `select` box to notify them of errors.
- `id="customer-error"`: This `id` attribute uniquely identifies the HTML element that holds the error message for the `select` input. This is necessary for `aria-describedby` to establish the relationship.
- `aria-live="polite"`: The screen reader should politely notify the user when the error inside the `div` is updated. When the content changes (e.g. when a user corrects an error), the screen reader will announce these changes, but only when the user is idle so as not to interrupt them.

# Practice: Adding aria labels

Using the example above, add errors to your remaining form fields. You should also show a message at the bottom of the form if any fields are missing. Your UI should look like this:

@@IMG_2|alt=Create invoice form showing error messages for each field.@@

Once you're ready, run `pnpm lint` to check if you're using the aria labels correctly.

If you'd like to challenge yourself, take the knowledge you've learned in this chapter and add form validation to the `edit-form.tsx` component.

You'll need to:

- Add `useActionState` to your `edit-form.tsx` component.
- Edit the `updateInvoice` action to handle validation errors from Zod.
- Display the errors in your component, and add aria labels to improve accessibility.

Once you're ready, expand the code snippet below to see the solution:
**`[SOLUTION-START]`** 
**Edit Invoice Form:**

/app/ui/invoices/edit-form.tsx

@@CODE_17@@

**Server Action:**

/app/lib/actions.ts

@@CODE_18@@
**`[SOLUTION-END]`**
=== CONTENT END ===
```