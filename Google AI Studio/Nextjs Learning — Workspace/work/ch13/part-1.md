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