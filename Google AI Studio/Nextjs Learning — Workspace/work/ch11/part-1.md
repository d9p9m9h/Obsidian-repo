# Mutating Data

In the previous chapter, you implemented search and pagination using URL Search Params and Next.js APIs. Let's continue working on the Invoices page by adding the ability to create, update, and delete invoices!

In this chapter...

Here are the topics we'll cover

@@IMG_1|alt=@@

What React Server Actions are and how to use them to mutate data.

How to work with forms and Server Components.

Best practices for working with the native `FormData` object, including type validation.

How to revalidate the client cache using the `revalidatePath` API.

How to create dynamic route segments with specific IDs.

## What are Server Actions?

React Server Actions allow you to run asynchronous code directly on the server. They eliminate the need to create API endpoints to mutate your data. Instead, you write asynchronous functions that execute on the server and can be invoked from your Client or Server Components.

Security is a top priority for web applications, as they can be vulnerable to various threats. This is where Server Actions come in. They include features like encrypted closures, strict input checks, error message hashing, host restrictions, and more — all working together to significantly enhance your application security.

## Using forms with Server Actions

In React, you can use the `action` attribute in the `<form>` element to invoke actions. The action will automatically receive the native [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData) object, containing the captured data.

For example:

@@CODE_1@@

Forms that invoke Server Actions from Server Components support progressive enhancement. They can be submitted before JavaScript loads on the client, such as when a network connection is slow.

## Next.js with Server Actions

Server Actions are also deeply integrated with Next.js [caching](https://nextjs.org/docs/app/building-your-application/caching). When a form is submitted through a Server Action, not only can you use the action to mutate data, but you can also revalidate the associated cache using APIs like `revalidatePath` and `revalidateTag`.

### It’s time to take a quiz!

Test your knowledge and see what you’ve just learned.

What's one benefit of using a Server Actions?

A

Improved SEO.

B

Progressive Enhancement.

C

Faster Websites.

D

Data Encryption.

Let's see how it all works together!