---
id: 02-bad
title: Forms
source_url: https://example.com/demo/bad
scraped_at: 2026-12-11T19:07:17.011Z
source_hash: sha256:76920198cf7de00575feafe6cca6071ee65ee3792b16cbfce7f808eeb0b180b9
---

# Forms

Create a form with `action` and read the values in a Server Action. See the [React reference](https://react.dev/reference).

## Step 1

```ts
export async function create(formData: FormData) {
  const id = formData.get('id');
  return id;
}
```

## Step 2

Run the app and open the page.

```bash
npm run dev
```

![Form screenshot](https://example.com/images/form.png)

## Step 3

Validate the input.

## Summary

You built a form.
