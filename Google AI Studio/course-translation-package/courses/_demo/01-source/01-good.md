---
id: 01-good
title: Fetching Data
source_url: https://example.com/demo/good
scraped_at: 2026-12-11T19:07:16.975Z
source_hash: sha256:430501f35fa4e8755db26e7fa15d55d87e088c390d014d59799512f04392bf6e
---

# Fetching Data

In this chapter you will use `fetch` inside a Server Component. Read the [data docs](https://example.com/docs/data) or jump to [the summary](#summary).

![Data flow](https://example.com/images/flow.png)

## Example

```tsx
export default async function Page() {
  // fetch the invoices
  const data = await fetch('https://api.example.com/invoices');
  return <List items={await data.json()} />;
}
```

**Solution**

```bash
npm run dev
npm run build
```

**npm**

```bash
npm install swr
```

**pnpm**

```bash
pnpm add swr
```

| Method | Use |
| --- | --- |
| GET | Read data |
| POST | Create data |

> Tip: Server Components can be async.

```mermaid
flowchart TD
  A[Request] --> B[Server Component]
  B --> C[Database]
```

[Embedded content](https://www.youtube.com/embed/abc123)

## Summary

-   Fetch on the server.
-   Use `await`.
