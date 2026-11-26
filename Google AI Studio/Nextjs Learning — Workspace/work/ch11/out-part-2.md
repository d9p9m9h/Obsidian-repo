## ငွေတောင်းခံလွှာတစ်စောင် ဖန်တီးခြင်း (Creating an invoice)

ငွေတောင်းခံလွှာအသစ်တစ်စောင် ဖန်တီးဖို့အတွက် လုပ်ဆောင်ရမယ့် အဆင့်တွေကတော့ အောက်ပါအတိုင်း ဖြစ်ပါတယ်:

1. User ရဲ့ input တွေကို ဖမ်းယူဖို့ form တစ်ခု ဖန်တီးပါ။
2. Server Action တစ်ခု ဖန်တီးပြီး form ကနေ အဲဒါကို ခေါ်ယူအသုံးပြုပါ။
3. Server Action ထဲမှာ `formData` object ကနေ data တွေကို ထုတ်ယူပါ။
4. Database ထဲ ထည့်သွင်းမယ့် data တွေကို validate လုပ်ပြီး ပြင်ဆင်ပါ။
5. Data တွေကို ထည့်သွင်းပြီး ဖြစ်ပေါ်လာနိုင်တဲ့ error တွေကို ကိုင်တွယ်ဖြေရှင်းပါ။
6. Cache ကို revalidate လုပ်ပြီး user ကို invoices page ဆီ ပြန်လည် redirect လုပ်ပေးပါ။

### 1. Route အသစ်နဲ့ form တစ်ခု ဖန်တီးခြင်း (1. Create a new route and form)

စတင်ဖို့အတွက် `/invoices` folder ထဲမှာ `page.tsx` ဖိုင် (file) တစ်ခုနဲ့ `/create` လို့ခေါ်တဲ့ route segment အသစ်တစ်ခု ထပ်ထည့်ပါ:

@@IMG_2|alt=Invoices folder ထဲမှာ ထပ်ဆင့်ထည့်ထားတဲ့ create folder နဲ့ အဲဒီအထဲမှာ page.tsx ဖိုင် ရှိနေပုံ@@

ငွေတောင်းခံလွှာအသစ်တွေ ဖန်တီးဖို့ ဒီ route ကို အသုံးပြုရမှာ ဖြစ်ပါတယ်။ `page.tsx` ဖိုင်ထဲမှာ အောက်ပါ code ကို paste လုပ်ပြီး အချိန်အနည်းငယ်ပေးကာ လေ့လာကြည့်ပါ:

/dashboard/invoices/create/page.tsx

@@CODE_2@@

ဒီ page က `customers` တွေကို fetch လုပ်ပြီး `<Form>` component ဆီ ပေးပို့တဲ့ Server Component တစ်ခု ဖြစ်ပါတယ်။ အချိန်ကုန်သက်သာအောင် `<Form>` component ကို ကြိုတင်ဖန်တီးပေးထားပြီးသား ဖြစ်ပါတယ်။

`<Form>` component ဆီ သွားကြည့်လိုက်ရင် အဲဒီ form မှာ:

- **customers** စာရင်းပါဝင်တဲ့ `<select>` (dropdown) element တစ်ခု ပါဝင်ပါတယ်။
- **amount** အတွက် `type="number"` ပါတဲ့ `<input>` element တစ်ခု ပါဝင်ပါတယ်။
- status အတွက် `type="radio"` ပါတဲ့ `<input>` element နှစ်ခု ပါဝင်ပါတယ်။
- `type="submit"` ပါတဲ့ button တစ်ခု ပါဝင်ပါတယ်။

[http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create) မှာ အောက်ပါ UI ကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်:

@@IMG_3|alt=breadcrumbs နဲ့ form ပါဝင်တဲ့ Create invoices page@@

### 2. Server Action တစ်ခု ဖန်တီးခြင်း (2. Create a Server Action)

ကောင်းပါပြီ၊ အခု form ကို submit လုပ်တဲ့အခါ ခေါ်ယူအသုံးပြုမယ့် Server Action တစ်ခုကို ဖန်တီးကြရအောင်။

`lib/` directory ထဲကို သွားပြီး `actions.ts` လို့ နာမည်ပေးထားတဲ့ ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ။ ဒီဖိုင်ရဲ့ ထိပ်ဆုံးမှာ React ရဲ့ [`use server`](https://react.dev/reference/react/use-server) directive ကို ထည့်သွင်းပါ:

/app/lib/actions.ts

@@CODE_3@@

`'use server'` ကို ထည့်လိုက်ခြင်းအားဖြင့် ဖိုင်ထဲက export လုပ်ထားတဲ့ function တွေအားလုံးကို Server Actions တွေအဖြစ် သတ်မှတ်ပေးလိုက်တာ ဖြစ်ပါတယ်။ အဲဒီနောက် ဒီ server function တွေကို Client နဲ့ Server component တွေထဲမှာ import လုပ်ပြီး အသုံးပြုနိုင်ပါတယ်။ ဒီဖိုင်ထဲမှာ ပါဝင်ပေမယ့် _အသုံးမပြုထားတဲ့_ function တွေကိုတော့ နောက်ဆုံး application bundle ထဲကနေ အလိုအလျောက် ဖယ်ရှားပေးသွားမှာ ဖြစ်ပါတယ်။

Action ထဲမှာ `"use server"` ကို ထည့်ပြီး Server Components တွေထဲမှာလည်း Server Actions တွေကို တိုက်ရိုက် ရေးသားနိုင်ပါတယ်။ ဒါပေမယ့် ဒီသင်ခန်းစာအတွက်တော့ အဲဒါတွေအားလုံးကို သီးခြားဖိုင်တစ်ခုထဲမှာ စနစ်တကျ စုစည်းထားပါမယ်။ Action တွေအတွက် သီးခြားဖိုင်တစ်ခု ထားရှိဖို့ အကြံပြုပါတယ်။

`actions.ts` ဖိုင်ထဲမှာ `formData` ကို လက်ခံတဲ့ async function အသစ်တစ်ခု ဖန်တီးပါ:

/app/lib/actions.ts

@@CODE_4@@

အဲဒီနောက် `<Form>` component ထဲမှာ `actions.ts` ဖိုင်ကနေ `createInvoice` ကို import လုပ်ပါ။ `<form>` element မှာ `action` attribute ကို ထည့်ပြီး `createInvoice` action ကို ခေါ်သုံးပါ။

/app/ui/invoices/create-form.tsx

@@CODE_5@@

> **သိထားသင့်တာ**: HTML မှာဆိုရင် `action` attribute ဆီကို URL လိပ်စာတစ်ခု ထည့်ပေးရပါတယ်။ အဲဒီ URL လိပ်စာဟာ form data တွေကို ပေးပို့ (submit) ရမယ့် ဦးတည်ရာနေရာ (ပုံမှန်အားဖြင့် API endpoint တစ်ခု) ဖြစ်ပါတယ်။
> 
> ဒါပေမယ့် React မှာတော့ `action` attribute ကို အထူး prop တစ်ခုအဖြစ် သတ်မှတ်ထားပါတယ် — ဆိုလိုတာက action တွေကို ခေါ်ယူအသုံးပြုနိုင်အောင် React က အဲဒီအပေါ်မှာ ထပ်ဆင့်တည်ဆောက်ပေးထားတာ ဖြစ်ပါတယ်။
> 
> နောက်ကွယ်မှာ Server Actions တွေက `POST` API endpoint တစ်ခုကို ဖန်တီးပေးပါတယ်။ ဒါကြောင့် Server Actions တွေကို သုံးတဲ့အခါ API endpoint တွေကို ကိုယ်တိုင် ဖန်တီးနေစရာ မလိုတော့တာ ဖြစ်ပါတယ်။

### 3. `formData` ထဲက data တွေကို ထုတ်ယူခြင်း (3. Extract the data from `formData`)

`actions.ts` ဖိုင်ထဲ ပြန်သွားပြီး `formData` ထဲက တန်ဖိုးတွေကို ထုတ်ယူရမှာဖြစ်ပြီး အသုံးပြုနိုင်တဲ့ [method အချို့](https://developer.mozilla.org/en-US/docs/Web/API/FormData) ရှိပါတယ်။ ဒီဥပမာအတွက်တော့ [`.get(name)`](https://developer.mozilla.org/en-US/docs/Web/API/FormData/get) method ကို သုံးကြရအောင်။

/app/lib/actions.ts

@@CODE_6@@

> **အကြံပြုချက်:** Field တွေ အများကြီးပါတဲ့ form တွေနဲ့ အလုပ်လုပ်နေရတယ်ဆိုရင် JavaScript ရဲ့ [`Object.fromEntries()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries) နဲ့ [`entries()`](https://developer.mozilla.org/en-US/docs/Web/API/FormData/entries) method ကို တွဲသုံးဖို့ စဉ်းစားကြည့်နိုင်ပါတယ်။

အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိမမိ စစ်ဆေးဖို့ form ကို စမ်းသုံးကြည့်ပါ။ Submit လုပ်ပြီးတဲ့အခါ form ထဲမှာ ခုနက ရိုက်ထည့်လိုက်တဲ့ data တွေကို (browser ထဲမှာ မဟုတ်ဘဲ) **terminal** ထဲမှာ log ထုတ်ပြထားတာကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်။

အခု data တွေက object ပုံစံ ဖြစ်သွားပြီမို့ အလုပ်လုပ်ရတာ အများကြီး ပိုလွယ်ကူသွားပါပြီ။

### 4. Data တွေကို validate လုပ်ပြီး ပြင်ဆင်ခြင်း (4. Validate and prepare the data)

Form data တွေကို database ဆီ မပို့ခင် မှန်ကန်တဲ့ format နဲ့ မှန်ကန်တဲ့ type တွေ ဖြစ်နေဖို့ သေချာစေချင်မှာ ဖြစ်ပါတယ်။ သင်ခန်းစာရဲ့ အစောပိုင်းအခန်းတွေကနေ မှတ်မိမယ်ဆိုရင် invoices table က data တွေကို အောက်ပါ format အတိုင်း မျှော်လင့်ထားတာ ဖြစ်ပါတယ်:

/app/lib/definitions.ts

@@CODE_7@@

လောလောဆယ် form ကနေ `customer_id`၊ `amount` နဲ့ `status` တို့ကိုပဲ ရရှိထားပါသေးတယ်။

#### Type validation နဲ့ အမျိုးအစား ပြောင်းလဲခြင်း (Type validation and coercion)

Form ကနေ ရလာတဲ့ data တွေက database ထဲမှာ မျှော်လင့်ထားတဲ့ type တွေနဲ့ ကိုက်ညီမှု ရှိမရှိ validate လုပ်ဖို့ အရေးကြီးပါတယ်။ ဥပမာအနေနဲ့ action ထဲမှာ `console.log` တစ်ခု ထည့်ကြည့်မယ်ဆိုရင်:

@@CODE_8@@

`amount` ဟာ `number` မဟုတ်ဘဲ `string` type ဖြစ်နေတာကို သတိထားမိပါလိမ့်မယ်။ အဲဒါက `type="number"` ပါတဲ့ `input` element တွေဟာ တကယ်တမ်းမှာ number မဟုတ်ဘဲ string ကိုပဲ ပြန်ထုတ်ပေး (return) တာကြောင့် ဖြစ်ပါတယ်!

Type validation ကို ကိုင်တွယ်ဖြေရှင်းဖို့ ရွေးချယ်စရာ နည်းလမ်းအချို့ ရှိပါတယ်။ Type တွေကို ကိုယ်တိုင် manual validate လုပ်လို့ ရပေမယ့် type validation library တစ်ခုကို သုံးတာက အချိန်နဲ့ အားစိုက်ထုတ်မှုကို သက်သာစေနိုင်ပါတယ်။ ဒီဥပမာအတွက်တော့ ဒီအလုပ်ကို ရိုးရှင်းလွယ်ကူအောင် ကူညီပေးနိုင်တဲ့ TypeScript-first validation library တစ်ခုဖြစ်တဲ့ [Zod](https://zod.dev/) ကို အသုံးပြုသွားပါမယ်။

`actions.ts` ဖိုင်ထဲမှာ Zod ကို import လုပ်ပြီး form object ရဲ့ ပုံစံနဲ့ ကိုက်ညီတဲ့ schema တစ်ခု သတ်မှတ်ပါ။ ဒီ schema က `formData` ကို database ထဲ မသိမ်းဆည်းခင် validate လုပ်ပေးမှာ ဖြစ်ပါတယ်။

/app/lib/actions.ts

@@CODE_9@@

`amount` field ကိုတော့ string ကနေ number အဖြစ် အမျိုးအစား ပြောင်းလဲ (coerce) ပေးဖို့နဲ့ တစ်ပြိုင်နက်တည်းမှာ သူ့ရဲ့ type ကိုပါ validate လုပ်ဖို့ အထူးသတ်မှတ်ထားပါတယ်။

အဲဒီနောက် type တွေကို validate လုပ်ဖို့ `rawFormData` ကို `CreateInvoice` ထဲ ထည့်ပေးနိုင်ပါတယ်:

/app/lib/actions.ts

@@CODE_10@@

#### တန်ဖိုးတွေကို cents နဲ့ သိမ်းဆည်းခြင်း (Storing values in cents)

JavaScript ရဲ့ floating-point error တွေကို ဖယ်ရှားဖို့နဲ့ ပိုမိုတိကျမှု ရှိစေဖို့အတွက် ငွေကြေးတန်ဖိုးတွေကို database ထဲမှာ cents ယူနစ်နဲ့ သိမ်းဆည်းထားတာက ပုံမှန်အားဖြင့် ကောင်းမွန်တဲ့ အလေ့အကျင့် ဖြစ်ပါတယ်။

Amount ကို cents အဖြစ် ပြောင်းလဲကြရအောင်:

/app/lib/actions.ts

@@CODE_11@@

#### ရက်စွဲအသစ်တွေ ဖန်တီးခြင်း (Creating new dates)

နောက်ဆုံးအနေနဲ့ ငွေတောင်းခံလွှာ ဖန်တီးတဲ့ရက်စွဲအတွက် "YYYY-MM-DD" format နဲ့ ရက်စွဲအသစ်တစ်ခု ဖန်တီးကြရအောင်:

/app/lib/actions.ts

@@CODE_12@@

### 5. Database ထဲသို့ data ထည့်သွင်းခြင်း (5. Inserting the data into your database)

အခု database အတွက် လိုအပ်တဲ့ တန်ဖိုးတွေအားလုံး ရရှိပြီမို့ ငွေတောင်းခံလွှာအသစ်ကို database ထဲ ထည့်သွင်းဖို့ SQL query တစ်ခု ဖန်တီးပြီး variable တွေကို ထည့်ပေးနိုင်ပါပြီ:

/app/lib/actions.ts

@@CODE_13@@

လောလောဆယ်မှာတော့ error တွေကို ကိုင်တွယ်ဖြေရှင်းခြင်း မလုပ်သေးပါဘူး။ ဒီအကြောင်းကို နောက်အခန်းမှာ ဆွေးနွေးသွားပါမယ်။ အခုလောလောဆယ်တော့ နောက်တစ်ဆင့်ကို ဆက်သွားကြရအောင်။

### 6. Revalidate လုပ်ခြင်းနဲ့ redirect လုပ်ခြင်း (6. Revalidate and redirect)

Next.js မှာ user ရဲ့ browser ထဲက route segment တွေကို အချိန်အတိုင်းအတာတစ်ခုအထိ သိမ်းဆည်းထားပေးတဲ့ client-side router cache တစ်ခု ရှိပါတယ်။ ဒီ cache က [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#1-prefetching) နဲ့အတူ server ဆီ ပေးပို့ရတဲ့ request အရေအတွက်ကို လျှော့ချပေးရင်း user တွေအနေနဲ့ route တွေကြားမှာ မြန်မြန်ဆန်ဆန် ကူးပြောင်းသွားလာနိုင်အောင် စွမ်းဆောင်ပေးပါတယ်။

Invoices route မှာ ပြသထားတဲ့ data တွေကို update လုပ်နေတာ ဖြစ်တဲ့အတွက် ဒီ cache ကို ရှင်းလင်းပြီး server ဆီ request အသစ်တစ်ခု ပို့ခိုင်း (trigger) ချင်မှာ ဖြစ်ပါတယ်။ ဒါကို Next.js က [`revalidatePath`](https://nextjs.org/docs/app/api-reference/functions/revalidatePath) function နဲ့ လုပ်ဆောင်နိုင်ပါတယ်:

/app/lib/actions.ts

@@CODE_14@@

Database ကို update လုပ်ပြီးတာနဲ့ `/dashboard/invoices` path ကို revalidate လုပ်သွားမှာဖြစ်ပြီး server ကနေ data အသစ်တွေကို ပြန်လည် fetch လုပ်ပေးမှာ ဖြစ်ပါတယ်။

ဒီအချိန်မှာ user ကို `/dashboard/invoices` page ဆီ ပြန်လည် redirect လုပ်ပေးချင်မှာလည်း ဖြစ်ပါတယ်။ ဒါကို Next.js က [`redirect`](https://nextjs.org/docs/app/api-reference/functions/redirect) function နဲ့ လုပ်ဆောင်နိုင်ပါတယ်:

/app/lib/actions.ts

@@CODE_15@@

ဂုဏ်ယူပါတယ်! ပထမဆုံး Server Action ကို အောင်မြင်စွာ တည်ဆောက်ပြီးသွားပါပြီ။ ငွေတောင်းခံလွှာအသစ်တစ်စောင် ထပ်ထည့်ပြီး စမ်းသပ်ကြည့်ပါ၊ အားလုံး မှန်မှန်ကန်ကန် အလုပ်လုပ်တယ်ဆိုရင်:

1. Submit လုပ်လိုက်တဲ့အခါ `/dashboard/invoices` route ဆီကို redirect လုပ်သွားသင့်ပါတယ်။
2. ငွေတောင်းခံလွှာအသစ်ကို table ရဲ့ ထိပ်ဆုံးမှာ မြင်တွေ့ရသင့်ပါတယ်။

<!-- NEW-TERMS
- route segment | KEEP | route segment | Route လမ်းကြောင်းအပိုင်း
- coerce / coercion | MY+EN | အမျိုးအစား ပြောင်းလဲခြင်း (coercion) / ပြောင်းလဲ (coerce) | Data type တစ်ခုမှ တစ်ခုသို့ ပြောင်းလဲခြင်း
- schema | KEEP | schema | Zod ကဲ့သို့ validation ဖွဲ့စည်းပုံ
- validate / validation | KEEP | validate (validate လုပ်) / validation | Data မှန်ကန်မှု စစ်ဆေးခြင်း
- prop | KEEP | prop | React component/element property
- field | KEEP | field | Form သို့မဟုတ် object အတွင်းရှိ အကွက်/အစိတ်အပိုင်း
- library | KEEP | library | ပြန်လည်အသုံးပြုနိုင်သော code စုစည်းမှု
- floating-point error | KEEP | floating-point error | JavaScript ဒသမဂဏန်း တွက်ချက်မှု အမှား
- prefetching | KEEP | prefetching | Route data များကို ကြိုတင်ရယူထားခြင်း
- redirect | KEEP | redirect (redirect လုပ်) | အခြား route/URL သို့ လမ်းကြောင်းပြောင်းပို့ခြင်း
- SQL query | KEEP | SQL query | Database သို့ မေးမြန်း/လုပ်ဆောင်သည့် SQL ညွှန်ကြားချက်
- bundle | KEEP | bundle | Build လုပ်ပြီး ထွက်လာသော application ဖိုင်အစုအဝေး
-->