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
