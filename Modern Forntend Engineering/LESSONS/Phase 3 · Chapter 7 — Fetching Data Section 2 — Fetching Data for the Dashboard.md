1m 44s ကြာ စဉ်းစားခဲ့သည်

Section 2 ကို ပိုပြည့်စုံအောင် လေ့လာကြမယ်။ ဒီတစ်ခါ Syntax ကိုသာ မှတ်မိဖို့မဟုတ်ဘဲ Database က data ကို ဘယ်လိုရွေးယူတယ်၊ TypeScript က ဘယ်လိုသတ်မှတ်တယ်၊ UI အတွက် ဘယ်လိုပြောင်းလဲတယ်၊ Component ဆီ ဘယ်လိုပို့မယ် ဆိုတာတွေကို ချိတ်ဆက်နားလည်ဖို့ ရည်ရွယ်ပါတယ်။

### Phase 3 · Chapter 7 — Fetching Data

### Section 2 — Fetching Data for the Dashboard

LEARNING CHECKPOINT

### Section 2

Fetching and preparing database data for UI

| Objective                              | Status |
| -------------------------------------- | ------ |
| fetchRevenue()                         |        |
| fetchLatestInvoices()                  |        |
| fetchCardData()                        |        |
| Dashboard Page data connection         |        |
| Request waterfalls / parallel fetching |        |

### 1\. ဘယ်လို Architecture ကို တည်ဆောက်နေတာလဲ။

Why — ဒီအဆင့်ကို ဘာကြောင့် လုပ်ရသလဲ။

Dashboard တစ်ခုဟာ UI တစ်ခုတည်းနဲ့ ပြီးပြည့်စုံတာမဟုတ်ပါဘူး။

Database ထဲမှာရှိတဲ့ data ကို ရယူပြီး UI က လိုအပ်တဲ့ပုံစံအတိုင်း ပြင်ဆင်ပေးရပါတယ်။

ဥပမာ ဒီ Dashboard မှာ အောက်ပါ data တွေ လိုအပ်ပါတယ်။

![App Router: Fetching Data | Next.js](https://images.openai.com/static-rsc-4/JEJtNeYWm9II99C3Esh_Fh3b6V9bUgvH6de7pkDZZCEDd65V3IOCehE1TfH1myrhqtyYz5gTo8B3zcargiCKQkojKOEhUTF7jyxvUo8dgmJl8rRveAD1S857cMpSxXqR6kJjKpqZDHHPkphYJKgyu28S-3pyB8NObD6B4HrGXQeZL15VH5D4so1rXih6DVLb?purpose=fullsize)

| Dashboard UI    | လိုအပ်သော data            |
| --------------- | ------------------------- |
| Revenue Chart   | လစဉ် Revenue              |
| Latest Invoices | နောက်ဆုံး Invoice ၅ ခု    |
| Collected Card  | စုစုပေါင်း Paid Amount    |
| Pending Card    | စုစုပေါင်း Pending Amount |
| Total Invoices  | Invoice အရေအတွက်          |
| Total Customers | Customer အရေအတွက်         |

ဒီအလုပ်တွေကို လုပ်ဆောင်ပေးဖို့ `app/lib/data.ts` မှာ Data Loader functions တွေ ရှိပါတယ်။

Data Loader ဆိုတာ ဒီနေရာမှာ database က data ရယူပြီး လိုအပ်သလို ပြင်ဆင်ကာ caller ဆီ ပြန်ပေးတဲ့ function ကို ဆိုလိုတာပါ။

ဒီ project ရဲ့ အဓိက flow က -

PostgreSQL Database

Source of truth — actual records

app/lib/data.ts

SQL queries · data transformation

Dashboard Page — Server Component

Fetches data and organizes components

Dashboard UI Components

RevenueChart · LatestInvoices · Cards

ဒီပုံက official lesson ရဲ့ ရည်ရွယ်ထားတဲ့ data flow ကို ရှင်းပြထားတာပါ။ သင့် remote repository မှာ Dashboard Page ကို ဒီ loader functions တွေနဲ့ ချိတ်ဆက်ပြီးသား မဟုတ်သေးပါဘူး။

### 2\. Database Connection နှင့် `sql`

How — Data Loader တွေ ဘယ်လို database ကို ချိတ်ဆက်သလဲ။

`app/lib/data.ts` ရဲ့ အပေါ်ပိုင်းကို ပြန်ကြည့်ပါ။

```tsx
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, {
  ssl: 'require',
});
```

ဒီ code ကို သေချာခွဲကြည့်ရအောင်။

A. `postgres`

`postgres` က PostgreSQL database နဲ့ ဆက်သွယ်ဖို့ အသုံးပြုတဲ့ JavaScript library ဖြစ်ပါတယ်။

B. `process.env.POSTGRES_URL!`

Database ကို ချိတ်ဆက်ဖို့ လိုအပ်တဲ့ connection URL ကို Environment Variable ကနေ ရယူပါတယ်။

`!` က TypeScript ရဲ့ non-null assertion ဖြစ်ပါတယ်။ ဒီနေရာမှာ TypeScript ကို `POSTGRES_URL` ရှိတယ်လို့ ယူဆစေပါတယ်။

ဒါပေမဲ့ တကယ် runtime မှာ variable ရှိမရှိကို စစ်ဆေးပေးတာတော့ မဟုတ်ပါဘူး။

C. `ssl: 'require'`

Database connection အတွက် SSL ကို တောင်းဆိုထားတာ ဖြစ်ပါတယ်။

D. `sql`

`postgres()` က ပြန်ပေးတဲ့ database client ကို `sql` ဆိုတဲ့ variable ထဲမှာ သိမ်းထားပါတယ်။

ဒါကြောင့် အောက်ပါအတိုင်း query ရေးနိုင်တာပါ။

```tsx
const data = await sql`
  SELECT * FROM revenue
`;
```

ဒီမှာ သတိထားရမှာက `sql` ဟာ API Route Handler မဟုတ်ပါဘူး။ Server ပေါ်မှာ database query လုပ်ပေးတဲ့ client ဖြစ်ပါတယ်။

Official lesson ကလည်း `postgres.js` နဲ့ SQL ကို အသုံးပြုထားပြီး SQL injection protection ကို library ရဲ့ အားသာချက်တစ်ခုအဖြစ် ဖော်ပြထားပါတယ်။ Next.js

### 3\. `fetchRevenue()` — Revenue Data

ဒီအပိုင်းကို သင်ရှင်းပြနိုင်ပြီးသားဖြစ်လို့ Data Loader ရဲ့ အခြေခံပုံစံအဖြစ် အသုံးပြုပါမယ်။

```tsx
export async function fetchRevenue() {
  try {
    const data = await sql<Revenue[]>`
      SELECT * FROM revenue
    `;

    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}
```

ဒီ function မှာ -

* `async` ကြောင့် asynchronous function ဖြစ်တယ်။

* `sql` က database query လုပ်တယ်။

* `await` က query result ကို စောင့်တယ်။

* `data` က result rows ကို လက်ခံတယ်။

* `return data` က caller ဆီ ပြန်ပေးတယ်။

* Error ဖြစ်ရင် log လုပ်ပြီး error အသစ်ကို throw လုပ်တယ်။

ဒီအဆင့်မှာ သင် Demonstrated လုပ်ထားတဲ့ Concept က Async Data Flow ဖြစ်ပါတယ်။

### 4\. `fetchLatestInvoices()` — အရေးကြီးတဲ့ အပိုင်း

လက်ရှိ လေ့လာနေသည့်အပိုင်း

Why — ဘာကြောင့် Invoice အားလုံးကို မယူသလဲ။

Dashboard ရဲ့ Latest Invoices component မှာ နောက်ဆုံး Invoice ၅ ခုကိုပဲ ပြသဖို့လိုပါတယ်။

ဥပမာ Database ထဲမှာ Invoice 10,000 ရှိတယ်ဆိုပါစို့။

နောက်ဆုံး ၅ ခုကိုသာ ပြသဖို့လိုတာဖြစ်လို့ Invoice 10,000 လုံးကို ရယူပြီး JavaScript နဲ့ sort လုပ်တာထက် Database ကိုပဲ လိုအပ်တဲ့ data ရွေးခိုင်းတာ ပိုသင့်တော်ပါတယ်။

ဒီအချက်ကို official lesson က အထူးအလေးပေးထားပါတယ်။ Data များလာတဲ့အခါ Transfer လုပ်ရတဲ့ data ပမာဏနဲ့ JavaScript processing ကို လျှော့ချနိုင်ပါတယ်။ Next.js

How — SQL Query ကို ခွဲကြည့်ရအောင်။

```sql

SELECT
  invoices.amount,
  customers.name,
  customers.image_url,
  customers.email,
  invoices.id
FROM invoices
JOIN customers
  ON invoices.customer_id = customers.id
ORDER BY invoices.date DESC
LIMIT 5;
```

ဒီ Query ကို အပိုင်း ၄ ပိုင်း ခွဲလေ့လာမယ်။

### 4.1 `SELECT` — ဘယ် data တွေ လိုအပ်သလဲ။

```sql
SELECT
  invoices.amount,
  customers.name,
  customers.image_url,
  customers.email,
  invoices.id
```

ဒီမှာ Invoice နဲ့ Customer ဆိုင်ရာ columns တွေကို ရွေးထားပါတယ်။

ဘာကြောင့် ဒီ data တွေ လိုအပ်သလဲ။

LatestInvoices UI မှာ -

Latest Invoices

![For a company that plans to engage more frequently in acquisitions and strategic partnerships, what should be the main consideration(s) when contemplating whether to beef up internal M&A capabilities, or downsize and hire externally? | Kearney](https://images.openai.com/static-rsc-4/W20TEvyo261Rxblcgiw_tweLEI5qEoffjA7gyT5FEG3KoRn6uT6_OwfuLWKpc03bRm00Z12fH__jRWWXcMzwjUJ2rBeTds0XwH4x3xiokQ7pW5k2H-0jVge8iVl4g8ADQhToLrdFrlYwLMeLsRD7CNVsakNRwTA-krRYqWQodI6fNIaxwf6WAyuPvOnXa5ZN?purpose=fullsize)

Customer Name

customer@email.com

$250.00

Invoice တစ်ခုမှာ Profile Image, Customer Name, Email နဲ့ Amount ကို ပြသမယ့် ဥပမာပါ။

| Column              | UI မှာ အသုံးပြုပုံ |
| ------------------- | ------------------ |
| invoices.amount     | Invoice Amount     |
| customers.name      | Customer Name      |
| customers.image_url | Profile Image      |
| customers.email     | Customer Email     |
| invoices.id         | React key အတွက်    |

ဒီမှာ သတိထားစရာတစ်ခုက `invoices.date` ကို `SELECT` ထဲမှာ မထည့်ထားပေမဲ့ `ORDER BY` မှာ အသုံးပြုထားပါတယ်။ ရည်ရွယ်ချက်က ရက်စွဲအလိုက် sort လုပ်ဖို့ပါ။

### 4.2 `JOIN` — Table နှစ်ခုကို ဘာကြောင့် ပေါင်းသလဲ။

Database မှာ အချက်အလက်တွေကို Table ခွဲသိမ်းထားပါတယ်။

ဥပမာ -

invoices table

| id   | customer_id | amount |
| ---- | ----------- | ------ |
| I001 | C001        | 25000  |
| I002 | C002        | 50000  |

customers table

| id   | name        |
| ---- | ----------- |
| C001 | Evil Rabbit |
| C002 | Lee         |

Invoice Table ထဲမှာ `customer_id` ရှိပေမဲ့ Customer ရဲ့ name, email, image တွေ မပါဝင်ပါဘူး။

ဒါကြောင့် ဒီလိုရေးပါတယ်။

```sql
JOIN customers
  ON invoices.customer_id = customers.id
```

ဆိုလိုတာက -

* Invoice တစ်ခုရဲ့ `customer_id`

* Customer တစ်ယောက်ရဲ့ `id`

တူညီတဲ့ record တွေကို ချိတ်ဆက်ပြီး data ရယူတာပါ။

ဒီ Query ရဲ့ ရလဒ်က အကြမ်းဖျင်းအားဖြင့် -

| Invoice ID | Customer Name | Amount |
| ---------- | ------------- | ------ |
| I001       | Evil Rabbit   | 25000  |
| I002       | Lee           | 50000  |

ရလာပါမယ်။

`JOIN` လို့ ရေးထားတဲ့အခါ ပုံမှန်အားဖြင့် `INNER JOIN` ကို ဆိုလိုပါတယ်။ Matching Customer မရှိတဲ့ Invoice တွေကို ဒီ Query ရလဒ်မှာ မထည့်ပါဘူး။

### 4.3 `ORDER BY` — Newest Invoice ကို အရင်ယူခြင်း

```sql
ORDER BY invoices.date DESC
```

ဒါက Invoice date အလိုက် စီပေးတာပါ။

| Keyword | အဓိပ္ပာယ်                    |
| ------- | ---------------------------- |
| ASC     | အငယ်မှ အကြီး၊ အဟောင်းမှ အသစ် |
| DESC    | အကြီးမှ အငယ်၊ အသစ်မှ အဟောင်း |

`DESC` ကို သုံးထားတဲ့အတွက် နောက်ဆုံးရက်စွဲရှိတဲ့ Invoice ကို အရင်ရပါမယ်။

### 4.4 `LIMIT 5` — အရေအတွက် ကန့်သတ်ခြင်း

```sql
LIMIT 5
```

Sorting လုပ်ပြီးတဲ့ ရလဒ်ထဲက ပထမဆုံး ၅ ခုကိုသာ ယူပါတယ်။

အရေးကြီးတာက ဒီ `LIMIT` ကို `ORDER BY` နဲ့ တွဲသုံးထားတာပါ။

* အရင်ဆုံး ရက်စွဲအလိုက် စီတယ်။

* ပြီးမှ နောက်ဆုံး ၅ ခုကို ယူတယ်။

### 5\. TypeScript — Raw Data နဲ့ Formatted Data

ဒီအပိုင်းက သင့်အတွက် အရေးကြီးပါတယ်။ Database က ပြန်ပေးတဲ့ data type နဲ့ UI မှာ အသုံးပြုမယ့် data type မတူနိုင်ပါဘူး။

[Open definitions.ts](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/master/app/lib/definitions.ts?utm_source=chatgpt.com)

```tsx
export type LatestInvoice = {
  id: string;
  name: string;
  image_url: string;
  email: string;
  amount: string;
};

export type LatestInvoiceRaw =
  Omit<LatestInvoice, 'amount'> & {
    amount: number;
  };
```

ဒီနှစ်ခုကို ခွဲကြည့်ပါ။

Database က ရလာတဲ့ Raw Data

LatestInvoiceRaw

```ts
{
  id: "abc123",
  name: "Evil Rabbit",
  email: "evil@example.com",
  image_url: "/customers/evil.png",
  amount: 25000
}
```

UI အတွက် ပြင်ဆင်ပြီး Data

LatestInvoice

```ts
{
  id: "abc123",
  name: "Evil Rabbit",
  email: "evil@example.com",
  image_url: "/customers/evil.png",
  amount: "$250.00"
}
```

`Omit<LatestInvoice, 'amount'>` ဆိုတာ `LatestInvoice` ထဲက `amount` property ကို ဖယ်ထားတဲ့ type ဖြစ်ပါတယ်။

ပြီးတော့ `& { amount: number }` နဲ့ `amount` ကို number အဖြစ် ပြန်ထည့်ထားပါတယ်။

အဲဒီတော့ -

* `LatestInvoiceRaw.amount` က `number`

* `LatestInvoice.amount` က `string`

ဖြစ်သွားပါတယ်။

ဒီနေရာမှာ TypeScript က data ရဲ့ structure ကို compile-time မှာ စစ်ဆေးပေးပါတယ်။ Database က တကယ်ပြန်ပေးတဲ့ value ကို runtime မှာ အလိုအလျောက် validate လုပ်ပေးတာတော့ မဟုတ်ပါဘူး။

### 6\. `map()` နဲ့ `formatCurrency()` — Data Transformation

SQL ကနေ Raw Data ရလာပြီဆိုတော့ UI သုံးလို့ရတဲ့ပုံစံ ပြောင်းဖို့လိုပါတယ်။

```tsx
const latestInvoices = data.map((invoice) => ({
  ...invoice,
  amount: formatCurrency(invoice.amount),
}));

return latestInvoices;
```

ဒီ code ကို ထပ်ခွဲကြည့်ရအောင်။

A. `map()`

Array တစ်ခုရဲ့ item တစ်ခုချင်းစီကို ပြောင်းလဲပြီး Array အသစ်တစ်ခု ပြန်ထုတ်ပေးပါတယ်။

ဥပမာ -

```ts
const numbers = [100, 200, 300];

const result = numbers.map((number) => number * 2);

// [200, 400, 600]
```

`fetchLatestInvoices()` မှာလည်း ဒီသဘောတရားအတိုင်းပါပဲ။

B. Spread Operator — `...invoice`

```tsx
{
  ...invoice,
  amount: formatCurrency(invoice.amount),
}
```

`invoice` ထဲက properties အားလုံးကို object အသစ်ထဲ ကူးထည့်ပေးပါတယ်။

ပြီးရင် `amount` ကို ပြန်သတ်မှတ်လိုက်တာပါ။

Property တူတဲ့အခါ နောက်ဆုံးသတ်မှတ်ထားတဲ့ value က အစားထိုးဝင်သွားပါတယ်။

ဒါကြောင့် Original `amount` ကို မပြောင်းဘဲ object အသစ်မှာ formatted `amount` ရလာပါတယ်။

C. `formatCurrency()`

[Open utils.ts](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/d167cbd2757a4c90380383953a940a43497f3ebf/app/lib/utils.ts?utm_source=chatgpt.com)

ဒီ project မှာ -

```tsx
export const formatCurrency = (amount: number) => {
  return (amount / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
};
```

ဒီ function က cents ကို dollars ပြောင်းပြီး USD format လုပ်ပေးပါတယ်။

ဥပမာ -

```ts
formatCurrency(25000);

// "$250.00"
```

ဒီနေရာမှာ data transformation ဖြစ်သွားပါပြီ။

### 7\. Dashboard Page နဲ့ ချိတ်ဆက်ပုံ

အခုထိ `data.ts` ထဲမှာ data ရယူနိုင်တဲ့ function တွေကို နားလည်ခဲ့ပြီ။

နောက်တစ်ဆင့်မှာ Dashboard Page က အဲဒီ function ကို ဘယ်လိုခေါ်သလဲဆိုတာ သိဖို့လိုပါတယ်။

Official lesson ရဲ့ ရည်ရွယ်ထားတဲ့ pattern က -

```tsx
import { fetchLatestInvoices } from '@/app/lib/data';

export default async function Page() {
  const latestInvoices = await fetchLatestInvoices();

  return (
    <LatestInvoices
      latestInvoices={latestInvoices}
    />
  );
}
```

ဒီမှာ အဓိက Flow က -

* `Page()` က Server Component ဖြစ်တယ်။

* `await fetchLatestInvoices()` နဲ့ Database Data ကို ရယူတယ်။

* `latestInvoices` ထဲမှာ formatted data ရောက်လာတယ်။

* `LatestInvoices` component ကို props ပေးတယ်။

* Component က props ကိုသုံးပြီး UI ပြသတယ်။

[Next.js — Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components?utm_source=chatgpt.com) အရ Server Component က data ကို ရယူပြီး Client Component ဆီ props ပေးနိုင်ပါတယ်။ ဒါကြောင့် UI မှာ interaction လိုအပ်လာတာနဲ့ database query ကို Client Component ထဲ ထည့်ဖို့ မလိုပါဘူး။ Next.js +1

သင့် Repository ရဲ့ လက်ရှိအခြေအနေ

Not connected yet

November 13, 2026 မှာ စစ်ဆေးထားတဲ့ remote `master` HEAD `d167cbd` မှာ -

* `app/lib/data.ts` — Data Loader functions ရှိတယ်။

* `app/ui/dashboard/latest-invoices.tsx` — UI component ရှိတယ်။

* `app/dashboard/page.tsx` — လက်ရှိ `Dashboard Page` placeholder ပဲ ဖြစ်နေသေးတယ်။

အထက်ပါ connection code က official lesson ရဲ့ ရည်ရွယ်ထားတဲ့ပုံစံကို ပြထားတာဖြစ်ပြီး လက်ရှိ repository မှာ implementation ပြီးထားတယ်လို့ မဆိုလိုပါဘူး။

[Remote Dashboard Page](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/master/app/dashboard/page.tsx?utm_source=chatgpt.com)

### 8\. ဒီအပိုင်းမှာ မှတ်ထားရမယ့် အဓိက Concept များ

| Concept          | နားလည်ထားရမယ့်အချက်                       |
| ---------------- | ----------------------------------------- |
| Database Client  | Database နဲ့ ဆက်သွယ်ဖို့                  |
| SQL Query        | လိုအပ်တဲ့ data ကို ရွေးယူဖို့             |
| JOIN             | Table များမှ သက်ဆိုင်ရာ data တွဲယူဖို့    |
| ORDER BY         | Data စီဖို့                               |
| LIMIT            | လိုအပ်တဲ့ အရေအတွက်သာ ယူဖို့               |
| TypeScript Types | Data structure သတ်မှတ်ဖို့                |
| map()            | Data transformation လုပ်ဖို့              |
| formatCurrency() | UI သုံးမယ့် currency format ပြောင်းဖို့   |
| Props            | Parent က Child Component ဆီ data ပို့ဖို့ |

### 9\. Learner Exercise — ကိုယ်တိုင် Reasoning လုပ်ကြည့်ပါ

ဒီတစ်ခါ Code ရေးခိုင်းတာ မဟုတ်သေးပါဘူး။ သင်ကိုယ်တိုင် Data Flow ကို နားလည်ထားမထား စစ်ကြည့်ပါမယ်။

Question 1 — SQL Query

Database ထဲမှာ Invoice 10,000 ရှိပြီး Dashboard မှာ နောက်ဆုံး ၅ ခုသာ ပြသချင်တယ်။

ဘယ်နည်းလမ်းကို ဦးစားပေးသင့်သလဲ။

Invoice 10,000 လုံးယူပြီး JavaScript နဲ့ sort လုပ်မယ်။

SQL မှာ ORDER BY နဲ့ LIMIT 5 သုံးမယ်။

Question 2 — TypeScript

Database က amount ကို `25000` လို့ number ပြန်ပေးပြီး UI က `$250.00` ကို လိုအပ်တယ်။

`LatestInvoiceRaw` နဲ့ `LatestInvoice` ကို ဘာကြောင့် ခွဲသတ်မှတ်ထားသလဲ။

Database က number ပြန်ပေးပြီး UI မှာ formatted string လိုအပ်လို့။

TypeScript မှာ type နှစ်ခု ရေးရတာ စံဖြစ်လို့။

Question 3 — Data Transformation

`data.map()` ကို အသုံးပြုထားတဲ့ ရည်ရွယ်ချက်က ဘာလဲ။

Raw invoice objects တွေကို formatted invoice objects အဖြစ် ပြောင်းဖို့။

Database ထဲက invoice records တွေကို ဖျက်ဖို့။

Your reasoning

ဘာကြောင့် ဒီနည်းလမ်းတွေကို ရွေးသင့်တယ်လို့ ထင်သလဲ။ ကိုယ့်စကားနဲ့ ရှင်းပြပါ။

Submit for review

ဒီ Exercise ကို review လုပ်ပြီးမှ `fetchCardData()` ကို ဆက်သင်ပါမယ်။

နောက်ဆုံး ရည်မှန်းချက်: `fetchRevenue()`, `fetchLatestInvoices()`, `fetchCardData()` တို့ရဲ့ data flow ကို နားလည်ပြီး Dashboard Page မှာ ဘယ်လိုစုပေါင်းအသုံးပြုသလဲဆိုတာ ကိုယ်တိုင်ရှင်းပြနိုင်ဖို့ပါ။

Application implementation ကိုတော့ သင်ကိုယ်တိုင်ပဲ ဆက်လက်ပိုင်ဆိုင်မှာဖြစ်ပါတယ်။

5m 29s ကြာ စဉ်းစားခဲ့သည်

### Phase 3 — Chapter 7: Fetching Data

### Section 2 ဆက်လက်လေ့လာခြင်း — `fetchCardData()`

လက်ရှိလေ့လာမည့် objective

ဒီအပိုင်းရဲ့ ရည်ရွယ်ချက် က `fetchCardData()` ထဲက SQL query သုံးခု၊ `Promise.all()` နဲ့ Dashboard Card အတွက် summary values လေးခု ဘယ်လိုရလာသလဲဆိုတာကို နားလည်ဖို့ပါ။

အရင်လေ့လာထားတဲ့ `fetchRevenue()` နဲ့ `fetchLatestInvoices()` နှစ်ခုလုံးမှာ data query တစ်ခုချင်းစီကို `await` လုပ်ခဲ့ပါတယ်။ ဒီတစ်ခါတော့ မတူညီတဲ့ နည်းလမ်းတစ်ခုကို တွေ့ရပါမယ်။

### 1\. Why — ဘာကြောင့် query သုံးခုကို parallel လုပ်တာလဲ?

Dashboard မှာ summary card လေးခုအတွက် data လိုပါတယ်။

Collected

### $ —

Total paid invoice amount

Pending

### $ —

Total pending invoice amount

Total Invoices

### —

Invoice count

Total Customers

### —

Customer count

Dashboard cards ရဲ့ data shape ကိုပြထားတာပါ။ Actual database values မဟုတ်ပါ။

ဒီ data လေးမျိုးရဖို့ database ကို query သုံးခါလုပ်ထားပါတယ်။

ဒါပေမဲ့ query တစ်ခုနဲ့တစ်ခုကြားမှာ dependency မရှိပါဘူး။ Invoice count ကို သိပြီးမှ Customer count ကို query လုပ်ရမယ်ဆိုတဲ့ အခြေအနေမျိုး မဟုတ်ပါဘူး။

ဒါကြောင့် query တစ်ခု ပြီးမှ နောက်တစ်ခုစမယ့်အစား query သုံးခုလုံးကို စတင်ပြီး `Promise.all()` နဲ့ ရလဒ်အားလုံးကို စောင့်ယူနိုင်ပါတယ်။

Next.js official lesson ကလည်း ဒီ function ကို parallel data fetching ကို သင်ကြားဖို့ ရည်ရွယ်ချက်နဲ့ SQL query သုံးခု ခွဲထားတာလို့ ရှင်းပြထားပါတယ်။ Next.js

### 2\. How — Query သုံးခုကို ခွဲကြည့်မယ်

Remote GitHub မှာ `master` branch ကို 2026-11-13 ရက်နေ့ ပြန်စစ်ထားပါတယ်။ လက်ရှိတွေ့ရှိတဲ့ HEAD က `bc8be2c2ddc5acc8ea65e089c6db24238977414c` ဖြစ်ပြီး `app/lib/data.ts` ရဲ့ `fetchCardData()` implementation က အရင်စစ်ထားတဲ့ code အတိုင်း မပြောင်းသေးပါဘူး။

Source: [`app/lib/data.ts`](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/master/app/lib/data.ts?utm_source=chatgpt.com)

### 2.1 Invoice count

```ts
const invoiceCountPromise = sql`
  SELECT COUNT(*) FROM invoices
`;
```

* `COUNT(*)` က `invoices` table ထဲက row အရေအတွက်ကိုတွက်ပေးတယ်။

* ရလာတဲ့ result က invoice အားလုံးရဲ့ count ဖြစ်တယ်။

* ဒီ query က ချက်ချင်း `await` မလုပ်ဘဲ `invoiceCountPromise` ဆိုတဲ့ variable ထဲမှာ သိမ်းထားတယ်။

### 2.2 Customer count

```ts
const customerCountPromise = sql`
  SELECT COUNT(*) FROM customers
`;
```

ဒီ query ကလည်း ပထမ query နဲ့ သဘောတရားတူပါတယ်။

ကွာခြားတာက `customers` table ထဲက row အရေအတွက်ကို ရယူတာပါ။

### 2.3 Invoice status totals

ဒီ query က အရေးကြီးပါတယ်။ `paid` နဲ့ `pending` ဆိုတဲ့ amount နှစ်မျိုးကို SQL တစ်ခုတည်းနဲ့ ရယူထားတာပါ။

```ts
const invoiceStatusPromise = sql`
  SELECT
    SUM(
      CASE
        WHEN status = 'paid' THEN amount
        ELSE 0
      END
    ) AS "paid",

    SUM(
      CASE
        WHEN status = 'pending' THEN amount
        ELSE 0
      END
    ) AS "pending"

  FROM invoices
`;
```

ဒီမှာ SQL expression နှစ်ခုကို ခွဲကြည့်ပါ။

ပထမ expression — Paid amount

```sql
CASE
  WHEN status = 'paid' THEN amount
  ELSE 0
END
```

Invoice တစ်ခုချင်းစီကို စစ်ပါတယ်။

* `status` က `paid` ဖြစ်ရင် `amount` ကိုယူမယ်။

* `paid` မဟုတ်ရင် `0` ကိုယူမယ်။

ပြီးရင် `SUM()` က ရလာတဲ့ amount တွေကို စုပေါင်းပေးပါတယ်။

`AS "paid"` က result column ကို `paid` လို့ အမည်ပေးထားတာပါ။

ဒုတိယ expression — Pending amount

အတူတူပဲ၊ ဒါပေမဲ့ `status = 'pending'` ဖြစ်တဲ့ invoice တွေရဲ့ amount ကိုပဲ စုပေါင်းပါတယ်။

ဒါကြောင့် ဒီ query တစ်ခုက result column နှစ်ခု ပြန်ပေးနိုင်ပါတယ်။

| Result property | အဓိပ္ပာယ်                                    |
| --------------- | -------------------------------------------- |
| paid            | Paid invoice အားလုံးရဲ့ amount စုစုပေါင်း    |
| pending         | Pending invoice အားလုံးရဲ့ amount စုစုပေါင်း |

သတိထားရမှာက ဒီနှစ်ခုဟာ invoice အရေအတွက် မဟုတ်ပါဘူး။ Amount စုစုပေါင်း ဖြစ်ပါတယ်။

### 3\. `Promise.all()` — Query result သုံးခုကို စုပေါင်းစောင့်မယ်

အခု query သုံးခုလုံးကို စတင်ထားပြီးပြီ။ နောက်တစ်ဆင့်မှာ—

```ts
const data = await Promise.all([
  invoiceCountPromise,
  customerCountPromise,
  invoiceStatusPromise,
]);
```

ဒီ code ကို အဆင့်လိုက်စဉ်းစားပါ။

Query execution flow

fetchCardData()

query promise သုံးခုကို စတင်တယ်

Invoices

COUNT(\*)

Customers

COUNT(\*)

Invoice Status

SUM(paid/pending)

`await Promise.all([...])`

Promise သုံးခုလုံး fulfilled ဖြစ်သည်အထိ စောင့်တယ်

`data`

Result သုံးခုကို array တစ်ခုအဖြစ် ရရှိတယ်

အဓိကနားလည်ရမှာ—

* `Promise.all()` က Promise သုံးခုကို array တစ်ခုထဲ လက်ခံတယ်။

* Query တစ်ခုစီက တခြား query ပြီးမှ စတင်ရတာ မဟုတ်ဘူး။ အချင်းချင်း မစောင့်ဘဲ အလုပ်လုပ်နိုင်တယ်။

* `await` က Promise သုံးခုလုံး fulfilled ဖြစ်တဲ့အထိ `fetchCardData()` ရဲ့ execution ကို စောင့်စေတယ်။

* Result တွေကို `data` array ထဲမှာ input order အတိုင်း ပြန်ရတယ်။ ဘယ် query က အရင်ပြီးသလဲဆိုတာပေါ် မမူတည်ပါဘူး။ MDN +1

ဒါကြောင့် ဒီ code မှာ—

```ts
const data = await Promise.all([
  invoiceCountPromise,   // data[0]
  customerCountPromise,  // data[1]
  invoiceStatusPromise,  // data[2]
]);
```

`data[0]` ဟာ invoice count query ရဲ့ result၊ `data[1]` ဟာ customer count query ရဲ့ result၊ `data[2]` ဟာ status totals query ရဲ့ result ဖြစ်ပါတယ်။

### 4\. Database result ကနေ Dashboard values ဖြစ်လာပုံ

Database query result က row array တွေဖြစ်တာကြောင့် `[0][0]` ကို အသုံးပြုထားပါတယ်။

```ts
const numberOfInvoices =
  Number(data[0][0].count ?? '0');

const numberOfCustomers =
  Number(data[1][0].count ?? '0');

const totalPaidInvoices =
  formatCurrency(data[2][0].paid ?? '0');

const totalPendingInvoices =
  formatCurrency(data[2][0].pending ?? '0');
```

| Expression         | ဘာကိုရယူတာလဲ         | ပြောင်းလဲမှု     |
| ------------------ | -------------------- | ---------------- |
| data[0][0].count   | Invoice count        | Number()         |
| data[1][0].count   | Customer count       | Number()         |
| data[2][0].paid    | Paid amount total    | formatCurrency() |
| data[2][0].pending | Pending amount total | formatCurrency() |

`?? '0'` က ဘာကြောင့်လဲ?

ဘယ်ဘက်က value ဟာ `null` သို့မဟုတ် `undefined` ဖြစ်နေရင် `'0'` ကို fallback အဖြစ် သုံးဖို့ပါ။

`formatCurrency()` ကတော့ အရင်လေ့လာခဲ့တဲ့ utility ဖြစ်ပြီး database ထဲက cents amount ကို dollars အဖြစ်ပြောင်းကာ formatted currency string ပြန်ပေးပါတယ်။

### 5\. နောက်ဆုံး return လုပ်တဲ့ object

```ts
return {
  numberOfCustomers,
  numberOfInvoices,
  totalPaidInvoices,
  totalPendingInvoices,
};
```

ဒီမှာ `fetchCardData()` က value လေးခုပါတဲ့ object တစ်ခု ပြန်ပေးပါတယ်။

Returned object — conceptual shape

```ts
{
  numberOfCustomers: number,
  numberOfInvoices: number,
  totalPaidInvoices: string,
  totalPendingInvoices: string
}
```

အထက်ပါ type တွေက value transformation ကို နားလည်ဖို့ ဖော်ပြထားတဲ့ shape ဖြစ်ပါတယ်။ `fetchCardData()` ရဲ့ explicit return type declaration လို့ မဆိုလိုပါ။

ဒီ object ကို နောက်ပိုင်း Dashboard Card components တွေဆီ ပို့ပြီး UI မှာ အသုံးပြုနိုင်ပါတယ်။ လက်ရှိ remote `master` မှာတော့ `app/dashboard/page.tsx` က placeholder ဖြစ်နေသေးပြီး ဒီ function ကို မခေါ်သေးပါဘူး။ ဒါက remote repository အခြေအနေသာ ဖြစ်ပြီး local working tree ကို မစစ်ဆေးထားပါဘူး။

### 6\. Key concepts recap

| Concept           | မှတ်ထားရမယ့်အချက်                                                     |
| ----------------- | --------------------------------------------------------------------- |
| COUNT(*)          | Table row အရေအတွက်                                                    |
| SUM(CASE WHEN...) | Condition အလိုက် amount စုပေါင်းခြင်း                                 |
| Promise variables | Query တစ်ခုစီရဲ့ asynchronous result ကို ကိုယ်စားပြုတယ်               |
| Promise.all()     | Independent queries များကို parallel လုပ်ပြီး result အားလုံးစောင့်တယ် |
| data[index][0]    | သက်ဆိုင်ရာ query result ရဲ့ ပထမ row                                   |
| Number()          | Count ကို JavaScript number ပြောင်းတယ်                                |
| formatCurrency()  | Amount ကို formatted currency string ပြောင်းတယ်                       |

### 7\. Learner exercise — သင့်ကိုယ်ပိုင် reasoning နဲ့ ဖြေပါ

ဒီတစ်ပိုင်းမှာ code မရေးရသေးပါဘူး။ Data flow ကို ကိုယ်တိုင်ရှင်းပြနိုင်ဖို့ စစ်ဆေးမှာပါ။

Answer 1. `invoiceCountPromise`, `customerCountPromise`, `invoiceStatusPromise` သုံးခုကို ဘာကြောင့် `Promise.all()` ထဲမှာ ထည့်ထားတာလဲ။ တစ်ခုချင်း `await` လုပ်ရင် ဘာကွာသွားမလဲ။

Answer 2. `data[0][0].count`, `data[1][0].count`, `data[2][0].paid` တို့ထဲမှာ `[0][0]` ကို ဘာကြောင့် သုံးရတာလဲ။ `data[2]` က ဘယ် query ရဲ့ result လဲ။

Answer 3. `totalPaidInvoices` နဲ့ `numberOfInvoices` ဟာ ဘယ်လိုကွာခြားသလဲ။ ဘာကြောင့် တစ်ခုကို `formatCurrency()` နဲ့ တစ်ခုကို `Number()` သုံးထားတာလဲ။

ကိုယ့်စကားနဲ့ အဆင့်လိုက်ရှင်းပြပါ။ မသေချာတဲ့အပိုင်းရှိရင်လည်း ရိုးရိုးသားသား ပြောနိုင်ပါတယ်။ သင့်အဖြေကို review လုပ်ပြီးမှ Dashboard Page နဲ့ data loaders ချိတ်ဆက်တဲ့ နောက်အဆင့်ကို ဆက်ပါမယ်။

2m 47s ကြာ စဉ်းစားခဲ့သည်

### Phase 3 — Chapter 7: Fetching Data

### Section 2 — Connecting Data Loaders to Dashboard Components

Previous concepts demonstratedCurrent objective: In progress

ဒီနေ့လေ့လာမယ့်အပိုင်း

`app/lib/data.ts` ထဲမှာရှိပြီးသား data loaders သုံးခုကနေ `app/dashboard/page.tsx` ကို data ရောက်လာပုံ၊ အဲဒီ data တွေကို UI Components ဆီ `props` အဖြစ် ဘယ်လိုပေးပို့သလဲဆိုတာ နားလည်ရပါမယ်။

### 1\. Why — ဘာကြောင့် ဒီလိုချိတ်ဆက်ဖို့လိုတာလဲ။

ပြီးခဲ့တဲ့အပိုင်းမှာ သင်နားလည်ထားတာက—

* `fetchRevenue()` က revenue records တွေကို fetch လုပ်တယ်။

* `fetchLatestInvoices()` က latest invoices တွေကို fetch လုပ်ပြီး format ပြောင်းပေးတယ်။

* `fetchCardData()` က Dashboard cards အတွက် summary data တွေကို ရယူတယ်။

ဒါပေမဲ့ Database က data ရလာတာတစ်ခုတည်းနဲ့ UI ပေါ်မှာ အလိုအလျောက်ပေါ်မလာပါဘူး။

အဲဒီ data ကို လိုအပ်တဲ့ component ဆီ ပေးပို့ရပါမယ်။

ဒီနေရာမှာ `app/dashboard/page.tsx` က အရေးကြီးလာပါတယ်။

Dashboard Page ရဲ့တာဝန်က data ရယူခြင်းနဲ့ UI components တွေကို ပေါင်းစပ်ဖွဲ့စည်းခြင်းဖြစ်ပါတယ်။

ဥပမာ—

* Revenue data ကို `RevenueChart` ဆီ ပေးမယ်။

* Latest invoice data ကို `LatestInvoices` ဆီ ပေးမယ်။

* Summary data တွေကို `Card` component တစ်ခုချင်းစီဆီ ပေးမယ်။

ဒီလိုခွဲထားခြင်းအားဖြင့် Database query logic နဲ့ UI rendering logic ကို သီးခြားစီ ထိန်းသိမ်းနိုင်ပါတယ်။

### 2\. How — Data Flow ကို နားလည်ကြည့်မယ်

### Dashboard Data Flow

PostgreSQL Database

Revenue, Invoices, Customers

SQL queries

app/lib/data.ts

fetchRevenue()

fetchLatestInvoices()

fetchCardData()

Returned data

app/dashboard/page.tsx

Async Server ComponentData loaders ကိုခေါ်ပြီး JSX နဲ့ components တွေကို ချိတ်ဆက်ပေးတယ်

Props

RevenueChart

revenue

LatestInvoices

latestInvoices

Cards

4 values

Conceptual data flow based on the official Chapter 7 lesson.

ဒီ architecture မှာ `data.ts` က Database နဲ့ဆက်သွယ်တဲ့အပိုင်းဖြစ်ပြီး `page.tsx` က data ကို လက်ခံပြီး UI components တွေကို ချိတ်ဆက်ပေးတဲ့အပိုင်းဖြစ်ပါတယ်။

Next.js မှာ Server Components က Server ပေါ်မှာ Database ကို တိုက်ရိုက် query လုပ်နိုင်တာကြောင့် ဒီ flow အတွက် API Route Handler တစ်ခု ထပ်မလိုအပ်ပါဘူး။ Next.js +1

### 3\. RevenueChart ဆီ Data ပို့ခြင်း

ပထမဆုံး `fetchRevenue()` ကို ကြည့်ပါ။

`app/lib/data.ts`

```tsx
export async function fetchRevenue() {
  // ...
  const data = await sql<Revenue[]>`
    SELECT * FROM revenue
  `;

  return data;
}
```

ဒီ function က `Revenue[]` ကို return ပြန်ပေးပါတယ်။

Dashboard Page က ဒီ function ကို ခေါ်တဲ့အခါ—

```tsx
const revenue = await fetchRevenue();
```

အခုဆိုရင် `revenue` variable ထဲမှာ Database ကရလာတဲ့ Revenue records တွေရှိနေပါပြီ။

နောက်တစ်ဆင့်က ဒီ data ကို component ဆီပို့ဖို့ပါ။

```tsx
<RevenueChart revenue={revenue} />
```

ဒီနေရာမှာ အရေးကြီးတဲ့အချက်နှစ်ခုရှိပါတယ်။

| Syntax           | အဓိပ္ပာယ်                  |
| ---------------- | -------------------------- |
| revenue (ဘယ်ဘက်) | Component ရဲ့ prop name    |
| revenue (ညာဘက်)  | ပို့ပေးမယ့် variable value |

`RevenueChart` ထဲမှာ အဲဒီ prop ကို လက်ခံပါတယ်။

`app/ui/dashboard/revenue-chart.tsx`

```tsx
export default async function RevenueChart({
  revenue,
}: {
  revenue: Revenue[];
}) {
  // ...
}
```

ဒီမှာ `revenue` က `Revenue[]` ဖြစ်ရမယ်ဆိုတာ TypeScript က သတ်မှတ်ထားပါတယ်။

ထို့ကြောင့် data flow က—

`fetchRevenue()` → `revenue` variable → `revenue` prop → `RevenueChart`

ဖြစ်ပါတယ်။

Component ထဲမှာ data ကိုအသုံးပြုပြီး chart ရဲ့ bar တွေကို render လုပ်နိုင်ပါတယ်။ သင့်ရဲ့ remote project မှာ အဲဒီ rendering code အချို့ကို comment လုပ်ထားဆဲပါ။

### 4\. LatestInvoices ဆီ Data ပို့ခြင်း

ဒီအပိုင်းက အရင် data transformation concept နဲ့ ဆက်စပ်နေပါတယ်။

`fetchLatestInvoices()` က latest invoices ငါးခုကို ပြန်ပေးပါတယ်။

အဲဒီအခါ Page ထဲမှာ—

```tsx
const latestInvoices = await fetchLatestInvoices();
```

ပြီးတော့—

```tsx
<LatestInvoices latestInvoices={latestInvoices} />
```

ဒီမှာလည်း prop name နဲ့ variable name ကို တူညီအောင် သုံးထားတာပါ။

`app/ui/dashboard/latest-invoices.tsx` မှာ—

```tsx
export default async function LatestInvoices({
  latestInvoices,
}: {
  latestInvoices: LatestInvoice[];
}) {
  // ...
}
```

Component က `LatestInvoice[]` ကို လက်ခံပါတယ်။

UI rendering လုပ်တဲ့အခါ invoice တစ်ခုချင်းစီကို `map()` နဲ့ iterate လုပ်ပါတယ်။

```tsx
latestInvoices.map((invoice, i) => {
  // ...
})
```

ဒီလိုလုပ်လို့ရတာက `data.ts` မှာ raw SQL records တွေကို ပြန်လည်ပြင်ဆင်ပြီးသားဖြစ်လို့ပါ။

ဥပမာ—

Raw Database Record

```js
{
  name: "Evil Rabbit",
  amount: 666,
  email: "rabbit@example.com"
}
```

fetchLatestInvoices() transformation

`amount` ကို `formatCurrency()` ဖြင့် format ပြောင်းတယ်။

UI-ready record

```js
{
  name: "Evil Rabbit",
  amount: "$6.66",
  email: "rabbit@example.com"
}
```

Illustrative example — currency formatting ကို project ရဲ့ formatCurrency() function က ဆုံးဖြတ်ပါတယ်။

ဒီအတွက် UI component ထဲမှာ SQL query ရေးစရာမလိုပါဘူး။ Data ကို လိုအပ်သည့်ပုံစံအဖြစ် ပြင်ဆင်ထားပြီးမှ props အဖြစ်ပေးပို့တာဖြစ်ပါတယ်။

### 5\. Card Components ဆီ Data ပို့ခြင်း

ဒီအပိုင်းက နည်းနည်းကွဲပြားပါတယ်။

`fetchCardData()` က invoice summary object တစ်ခုကို ပြန်ပေးပါတယ်။

```tsx
{
  numberOfCustomers,
  numberOfInvoices,
  totalPaidInvoices,
  totalPendingInvoices
}
```

ဒါကို Page ထဲမှာ destructuring လုပ်ပြီး လက်ခံနိုင်ပါတယ်။

```tsx
const {
  numberOfInvoices,
  numberOfCustomers,
  totalPaidInvoices,
  totalPendingInvoices,
} = await fetchCardData();
```

အခု variable လေးခု ရရှိလာပါပြီ။

ဒီတစ်ကြိမ်မှာ object တစ်ခုလုံးကို component တစ်ခုဆီ ပို့တာမဟုတ်ဘဲ Card တစ်ခုချင်းစီအတွက် လိုအပ်တဲ့ value ကို ပို့ပါတယ်။

| Card | Title           | Value                | Type      |
| ---- | --------------- | -------------------- | --------- |
| 1    | Collected       | totalPaidInvoices    | collected |
| 2    | Pending         | totalPendingInvoices | pending   |
| 3    | Total Invoices  | numberOfInvoices     | invoices  |
| 4    | Total Customers | numberOfCustomers    | customers |

Project ရဲ့ `Card` component က ဒီ props contract ကို သတ်မှတ်ထားပါတယ်။

`app/ui/dashboard/cards.tsx`

```tsx
export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: 'invoices' | 'customers' |
        'pending' | 'collected';
}) {
  // ...
}
```

ဒီမှာ သတိထားရမှာက—

`value: number | string`

ဆိုတဲ့ Union Type ဖြစ်ပါတယ်။

အကြောင်းက—

* Invoice count → `number`

* Customer count → `number`

* Collected amount → formatted `string`

* Pending amount → formatted `string`

ဖြစ်နေလို့ပါ။

`type` ကတော့ icon ရွေးချယ်ဖို့အသုံးပြုပါတယ်။

ဥပမာ `type="collected"` ဆိုရင် `iconMap` ထဲက `BanknotesIcon` ကို ရွေးပါတယ်။

### 6\. Project Review — လက်ရှိ Repository မှာ ဘယ်လိုရှိနေသလဲ။

2026-11-13 မှာ GitHub remote `master` branch၊ commit `bc8be2c2` ကို read-only စစ်ဆေးထားတဲ့အချက်တွေအရ—

| File                                 | လက်ရှိအခြေအနေ                                                          |
| ------------------------------------ | ---------------------------------------------------------------------- |
| app/dashboard/page.tsx               | Dashboard Page placeholder သာရှိသေး                                    |
| app/lib/data.ts                      | Loaders သုံးခုရှိပြီးသား                                               |
| app/ui/dashboard/revenue-chart.tsx   | revenue prop လက်ခံထားပြီး rendering code အချို့ comment လုပ်ထား        |
| app/ui/dashboard/latest-invoices.tsx | latestInvoices prop လက်ခံထားပြီး rendering code အချို့ comment လုပ်ထား |
| app/ui/dashboard/cards.tsx           | Named Card component ရှိပြီးသား                                        |

Remote source files — [Dashboard Page](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/bc8be2c2ddc5acc8ea65e089c6db24238977414c/app/dashboard/page.tsx?utm_source=chatgpt.com) · [Data loaders](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/bc8be2c2ddc5acc8ea65e089c6db24238977414c/app/lib/data.ts?utm_source=chatgpt.com) · [Cards](https://github.com/d9p9m9h/nextjs-dashboard-learning/blob/bc8be2c2ddc5acc8ea65e089c6db24238977414c/app/ui/dashboard/cards.tsx?utm_source=chatgpt.com)

အရေးကြီးတဲ့အချက်: `cards.tsx` ထဲက default export `CardWrapper` မှာ Chapter 9 အတွက် comment လုပ်ထားတဲ့ code ရှိပါတယ်။ အခု Chapter 7 မှာတော့ official lesson ရဲ့ named `Card` component ကို Dashboard Page မှာ အသုံးပြုတဲ့ pattern ကိုပဲ လေ့လာရပါမယ်။ Chapter 9 ပုံစံကို ကြိုတင်မပြောင်းသေးပါဘူး။ Next.js +1

### 7\. Key Concepts Recap

| Concept       | မှတ်ထားရမယ့်အချက်                                         |
| ------------- | --------------------------------------------------------- |
| Data Loader   | Database မှ data ရယူပြီး return လုပ်ပေးတယ်                |
| Async Page    | Data loaders တွေကို await နဲ့ ခေါ်တယ်                     |
| Destructuring | Returned object ထဲက values တွေကို ခွဲယူတယ်                |
| Props         | Parent က Child Component ဆီ data ပို့ပေးတယ်               |
| Type Contract | Component က လက်ခံမယ့် data shape ကို သတ်မှတ်တယ်           |
| Rendering     | Component က props ထဲက data ကို အသုံးပြုပြီး UI ထုတ်ပေးတယ် |

### 8\. Learner Exercise — ကိုယ်တိုင် Reasoning လုပ်ကြည့်ပါ

Conceptual Assessment

ဒီတစ်ခါ code အပြည့်အစုံရေးစရာမလိုသေးပါဘူး။ သင်ကိုယ်တိုင် data flow ကို နားလည်ထားသလား စစ်ကြည့်ပါမယ်။

Question 1 — Data Flow

`fetchRevenue()` က data ပြန်ပေးပြီးတဲ့အခါ `RevenueChart` ဆီ ရောက်သွားတဲ့အထိ အဆင့်တွေကို ကိုယ့်စကားနဲ့ ရှင်းပြပါ။

Question 2 — Props Contract

`RevenueChart` က `revenue: Revenue[]` ကို လက်ခံထားတယ်။

အောက်က code မှာ `latestInvoices` ကို prop name အဖြစ် သုံးထားရင် ဘာပြဿနာရှိနိုင်သလဲ။

```tsx
<RevenueChart latestInvoices={revenue} />
```

Question 3 — Card Data

`fetchCardData()` က object ပြန်ပေးတာကို ဘာကြောင့် variable လေးခုအဖြစ် destructuring လုပ်ပြီး Card တစ်ခုချင်းစီဆီ ပို့တာလဲ။ `number | string` ကို ဘာကြောင့်သုံးထားတာလဲ။

Question 4 — Architecture

Dashboard Page က Server Component ဖြစ်တဲ့အတွက် Database ကနေ data ရယူပြီး Child Components တွေဆီ props ပေးပို့နိုင်ပါတယ်။

ဒီနေရာမှာ Database ကို သီးခြား API Route Handler တစ်ခုကနေ ပြန်ခေါ်ဖို့ ဘာကြောင့်မလိုတာလဲ။

Submit Answers

သင့်အဖြေတွေကို စစ်ဆေးပြီး Conceptual evidence အဖြစ် သတ်မှတ်နိုင်၊ မနိုင် ဆုံးဖြတ်ပါမယ်။ ဒီအပိုင်းမှာ Practical implementation ပြီးပြီလို့ မသတ်မှတ်သေးပါဘူး။

နောက်ထပ်သင်ခန်းစာ: သင့်ရဲ့ reasoning ကို အတည်ပြုပြီးမှ Chapter 7 ရဲ့ Sequential Request Waterfalls vs Parallel Data Fetching ကို ဆက်သွားပါမယ်။

Workspace State ကိုတော့ အခုအချိန်မှာ မပြင်သေးပါဘူး။

