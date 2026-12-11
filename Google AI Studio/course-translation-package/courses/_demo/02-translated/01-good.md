---
id: 01-good
source_hash: sha256:430501f35fa4e8755db26e7fa15d55d87e088c390d014d59799512f04392bf6e
---

# ဒေတာ ရယူခြင်း (Fetching Data)

ဒီအခန်းမှာ Server Component ထဲက `fetch` ကို အသုံးပြုပုံကို လေ့လာမယ်။ [data docs](https://example.com/docs/data) ကို ဖတ်ပါ၊ ဒါမှမဟုတ် [အနှစ်ချုပ်](#summary) ကို တန်းသွားပါ။

![Data flow](https://example.com/images/flow.png)

## ဥပမာ

```tsx
export default async function Page() {
  // fetch the invoices
  const data = await fetch('https://api.example.com/invoices');
  return <List items={await data.json()} />;
}
```

**အဖြေ**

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
| GET | ဒေတာ ဖတ်ရန် |
| POST | ဒေတာ ဖန်တီးရန် |

> အကြံပြုချက်: Server Component တွေဟာ async ဖြစ်နိုင်တယ်။

```mermaid
flowchart TD
  A[Request] --> B[Server Component]
  B --> C[Database]
```

[Embedded content](https://www.youtube.com/embed/abc123)

## အနှစ်ချုပ်

-   ဒေတာကို server ပေါ်မှာ ရယူပါ။
-   `await` ကို သုံးပါ။
