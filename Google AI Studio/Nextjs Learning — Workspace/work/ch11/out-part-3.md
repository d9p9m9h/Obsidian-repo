## ငွေတောင်းခံလွှာတစ်စောင်ကို update လုပ်ခြင်း (Updating an invoice)

ငွေတောင်းခံလွှာ update လုပ်တဲ့ form ဟာ ငွေတောင်းခံလွှာ ဖန်တီးတဲ့ form နဲ့ ဆင်တူပေမယ့် database ထဲက record ကို update လုပ်ဖို့အတွက် ငွေတောင်းခံလွှာရဲ့ `id` ကို ထည့်ပေးရမှာကတော့ ကွဲပြားပါတယ်။ ငွေတောင်းခံလွှာ `id` ကို ဘယ်လို ရယူပြီး ထည့်ပေးရမလဲဆိုတာ ကြည့်ကြရအောင်။

ငွေတောင်းခံလွှာတစ်စောင်ကို update လုပ်ဖို့အတွက် လုပ်ဆောင်ရမယ့် အဆင့်တွေကတော့:

1. ငွေတောင်းခံလွှာ `id` နဲ့ dynamic route segment အသစ်တစ်ခု ဖန်တီးပါ။
2. Page params ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူပါ။
3. Database ထဲက သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ပါ။
4. ငွေတောင်းခံလွှာ data တွေနဲ့ form ထဲမှာ ကြိုတင်ဖြည့်သွင်း (pre-populate) ထားပါ။
5. Database ထဲက ငွေတောင်းခံလွှာ data တွေကို update လုပ်ပါ။

### 1. ငွေတောင်းခံလွှာ `id` နဲ့ Dynamic Route Segment တစ်ခု ဖန်တီးခြင်း (1. Create a Dynamic Route Segment with the invoice `id`)

Segment နာမည် အတိအကျကို ကြိုမသိထားဘဲ data အပေါ် အခြေခံပြီး route တွေ ဖန်တီးချင်တဲ့အခါ Next.js က [Dynamic Route Segments](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes) တွေကို ဖန်တီးခွင့်ပေးထားပါတယ်။ အဲဒါတွေက blog post ခေါင်းစဉ်တွေ၊ product page တွေ စသည်ဖြင့် ဖြစ်နိုင်ပါတယ်။ Folder နာမည်ကို လေးထောင့်ကွင်း (square brackets) ထဲ ထည့်ရေးခြင်းအားဖြင့် dynamic route segment တွေကို ဖန်တီးနိုင်ပါတယ်။ ဥပမာအနေနဲ့ `[id]`၊ `[post]` ဒါမှမဟုတ် `[slug]` တို့ ဖြစ်ပါတယ်။

`/invoices` folder ထဲမှာ `[id]` လို့ခေါ်တဲ့ dynamic route အသစ်တစ်ခု ဖန်တီးပြီး အဲဒီအထဲမှာ `page.tsx` ဖိုင်ပါတဲ့ `edit` လို့ခေါ်တဲ့ route အသစ်တစ်ခု ထပ်ဖန်တီးပါ။ ဖိုင်ဖွဲ့စည်းပုံ (file structure) က အောက်ပါအတိုင်း ဖြစ်သင့်ပါတယ်:

@@IMG_4|alt=Invoices folder ထဲမှာ ထပ်ဆင့်ထည့်ထားတဲ့ [id] folder နဲ့ အဲဒီအထဲမှာ edit folder ရှိနေပုံ@@

`<Table>` component ထဲမှာ table record တွေကနေ ငွေတောင်းခံလွှာရဲ့ `id` ကို လက်ခံရယူတဲ့ `<UpdateInvoice />` button တစ်ခု ရှိနေတာကို သတိထားမိပါလိမ့်မယ်။

/app/ui/invoices/table.tsx

@@CODE_16@@

`<UpdateInvoice />` component ဆီ သွားပြီး `id` prop ကို လက်ခံနိုင်အောင် `Link` ရဲ့ `href` ကို update လုပ်ပါ။ Dynamic route segment တစ်ခုဆီ ချိတ်ဆက်ဖို့ template literals တွေကို သုံးနိုင်ပါတယ်:

/app/ui/invoices/buttons.tsx

@@CODE_17@@

### 2. Page `params` ကနေ ငွေတောင်းခံလွှာ `id` ကို ဖတ်ယူခြင်း (2. Read the invoice `id` from page `params`)

`<Page>` component ဆီ ပြန်သွားပြီး အောက်ပါ code ကို paste လုပ်ပါ:

/app/dashboard/invoices/[id]/edit/page.tsx

@@CODE_18@@

(`edit-form.tsx` ဖိုင်ကနေ) မတူညီတဲ့ form တစ်ခုကို import လုပ်ထားတာကလွဲရင် `/create` ငွေတောင်းခံလွှာ page နဲ့ ဆင်တူနေတာကို သတိထားမိပါလိမ့်မယ်။ ဒီ form ထဲမှာ customer ရဲ့ နာမည်၊ ငွေတောင်းခံလွှာ ပမာဏနဲ့ status တို့အတွက် `defaultValue` နဲ့ **ကြိုတင်ဖြည့်သွင်းထား**သင့်ပါတယ်။ Form field တွေကို ကြိုတင်ဖြည့်သွင်းဖို့ `id` ကို သုံးပြီး သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ဖို့ လိုအပ်ပါတယ်။

`searchParams` အပြင် page component တွေက `id` ကို ရယူအသုံးပြုနိုင်တဲ့ `params` လို့ခေါ်တဲ့ prop တစ်ခုကိုလည်း လက်ခံပါတယ်။ `<Page>` component ကို အဲဒီ prop လက်ခံနိုင်အောင် update လုပ်ပါ:

/app/dashboard/invoices/[id]/edit/page.tsx

@@CODE_19@@

### 3. သက်ဆိုင်ရာ ငွေတောင်းခံလွှာကို fetch လုပ်ခြင်း (3. Fetch the specific invoice)

အဲဒီနောက်:

- `fetchInvoiceById` လို့ခေါ်တဲ့ function အသစ်တစ်ခုကို import လုပ်ပြီး `id` ကို argument တစ်ခုအဖြစ် ထည့်ပေးပါ။
- Dropdown အတွက် customer နာမည်တွေကို fetch လုပ်ဖို့ `fetchCustomers` ကို import လုပ်ပါ။

ငွေတောင်းခံလွှာနဲ့ customer တွေ နှစ်ခုစလုံးကို တစ်ပြိုင်နက်တည်း (in parallel) fetch လုပ်ဖို့ `Promise.all` ကို သုံးနိုင်ပါတယ်:

/dashboard/invoices/[id]/edit/page.tsx

@@CODE_20@@

`invoice` ဟာ `undefined` ဖြစ်နိုင်ခြေ ရှိနေတာကြောင့် terminal ထဲမှာ `invoice` prop အတွက် ယာယီ TypeScript error တစ်ခုကို မြင်တွေ့ရပါလိမ့်မယ်။ လောလောဆယ် ဒါကို စိတ်မပူပါနဲ့၊ နောက်အခန်းမှာ error handling ထည့်သွင်းတဲ့အခါ ဖြေရှင်းသွားမှာ ဖြစ်ပါတယ်။

ကောင်းပါပြီ! အခု အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်ပြီးမပြီး စမ်းသပ်ကြည့်ကြရအောင်။ [http://localhost:3000/dashboard/invoices](http://localhost:3000/dashboard/invoices) ဆီ သွားပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင် (edit) ဖို့ ခဲတံ (Pencil) icon ပေါ် click နှိပ်ပါ။ Page ပြောင်းသွားပြီးတဲ့နောက် ငွေတောင်းခံလွှာ အသေးစိတ်အချက်အလက်တွေနဲ့ ကြိုတင်ဖြည့်သွင်းထားတဲ့ form တစ်ခုကို မြင်တွေ့ရမှာ ဖြစ်ပါတယ်:

@@IMG_5|alt=breadcrumbs နဲ့ form ပါဝင်တဲ့ Edit invoices page@@

URL လိပ်စာဟာလည်း အခုလို `id` တစ်ခုနဲ့ update ဖြစ်သွားသင့်ပါတယ်: `http://localhost:3000/dashboard/invoice/uuid/edit`

> **UUID တွေ vs. Auto-incrementing Key တွေ**
> 
> တစ်ခုချင်းတိုးသွားတဲ့ key တွေ (ဥပမာ 1၊ 2၊ 3 စသည်ဖြင့်) အစား UUID တွေကို အသုံးပြုထားပါတယ်။ ဒီလိုသုံးတာက URL ကို ပိုရှည်စေပေမယ့် UUID တွေက ID ချင်း ထပ်တာ (ID collision) ဖြစ်နိုင်ခြေကို ဖယ်ရှားပေးပြီး တစ်ကမ္ဘာလုံးအတိုင်းအတာနဲ့ တစ်ခုတည်းသာ ရှိစေ (globally unique) တဲ့အပြင် enumeration attack တွေ ဖြစ်နိုင်ခြေကိုပါ လျှော့ချပေးတာမို့ database အကြီးစားတွေအတွက် အသင့်တော်ဆုံး ဖြစ်စေပါတယ်။
> 
> ဒါပေမယ့် ပိုမိုသပ်ရပ်ရှင်းလင်းတဲ့ URL တွေကို ပိုနှစ်သက်တယ်ဆိုရင်တော့ auto-incrementing key တွေကို သုံးဖို့ ပိုကြိုက်ကောင်း ကြိုက်နိုင်ပါတယ်။

### 4. Server Action ဆီ `id` ထည့်ပေးခြင်း (4. Pass the `id` to the Server Action)

နောက်ဆုံးအနေနဲ့ database ထဲက မှန်ကန်တဲ့ record ကို update လုပ်နိုင်ဖို့ Server Action ဆီ `id` ကို ထည့်ပေးချင်မှာ ဖြစ်ပါတယ်။ အခုလိုမျိုး `id` ကို argument အဖြစ် **ထည့်ပေးလို့ မရပါဘူး**:

/app/ui/invoices/edit-form.tsx

@@CODE_21@@

အဲဒီအစား JS ရဲ့ `bind` ကို သုံးပြီး Server Action ဆီ `id` ကို ထည့်ပေးနိုင်ပါတယ်။ ဒါက Server Action ဆီ ထည့်ပေးလိုက်တဲ့ ဘယ်တန်ဖိုးကိုမဆို encode လုပ်ပေးထားမှာ သေချာစေပါတယ်။

/app/ui/invoices/edit-form.tsx

@@CODE_22@@

> **မှတ်ချက်:** Form ထဲမှာ hidden input field တစ်ခု သုံးတာလည်း အလုပ်ဖြစ်ပါတယ် (ဥပမာ `<input type="hidden" name="id" value={invoice.id} />`)။ ဒါပေမယ့် အဲဒီတန်ဖိုးတွေက HTML source ထဲမှာ စာသားအပြည့်အစုံအတိုင်း ပေါ်နေမှာဖြစ်လို့ အရေးကြီးတဲ့ လျှို့ဝှက် data (sensitive data) တွေအတွက်တော့ မသင့်တော်ပါဘူး။

အဲဒီနောက် `actions.ts` ဖိုင်ထဲမှာ `updateInvoice` ဆိုတဲ့ action အသစ်တစ်ခု ဖန်တီးပါ:

/app/lib/actions.ts

@@CODE_23@@

`createInvoice` action နဲ့ ဆင်တူစွာပဲ ဒီနေရာမှာ:

1. `formData` ကနေ data တွေကို ထုတ်ယူနေပါတယ်။
2. Zod နဲ့ type တွေကို validate လုပ်နေပါတယ်။
3. Amount ကို cents အဖြစ် ပြောင်းလဲနေပါတယ်။
4. SQL query ဆီ variable တွေကို ထည့်ပေးနေပါတယ်။
5. Client cache ကို ရှင်းလင်းပြီး server request အသစ်တစ်ခု ပို့ဖို့ `revalidatePath` ကို ခေါ်သုံးနေပါတယ်။
6. User ကို invoices page ဆီ redirect လုပ်ပေးဖို့ `redirect` ကို ခေါ်သုံးနေပါတယ်။

ငွေတောင်းခံလွှာတစ်စောင်ကို ပြင်ဆင် (edit) ပြီး စမ်းသပ်ကြည့်ပါ။ Form ကို submit လုပ်ပြီးတဲ့အခါ invoices page ဆီ redirect လုပ်သွားသင့်ပြီး အဲဒီငွေတောင်းခံလွှာလည်း update ဖြစ်သွားသင့်ပါတယ်။

## ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ခြင်း (Deleting an invoice)

Server Action တစ်ခုကို သုံးပြီး ငွေတောင်းခံလွှာတစ်စောင်ကို ဖျက်ပစ်ဖို့အတွက် delete button ကို `<form>` element တစ်ခုနဲ့ အုပ်ထား (wrap) ပြီး `bind` ကို သုံးကာ Server Action ဆီ `id` ကို ထည့်ပေးပါ:

/app/ui/invoices/buttons.tsx

@@CODE_24@@

`actions.ts` ဖိုင်ထဲမှာ `deleteInvoice` လို့ခေါ်တဲ့ action အသစ်တစ်ခု ဖန်တီးပါ။

/app/lib/actions.ts

@@CODE_25@@

ဒီ action ကို `/dashboard/invoices` path ထဲမှာပဲ ခေါ်သုံးနေတာဖြစ်တဲ့အတွက် `redirect` ကို ခေါ်စရာ မလိုပါဘူး။ `revalidatePath` ကို ခေါ်လိုက်တာက server request အသစ်တစ်ခုကို စတင် (trigger) စေပြီး table ကို re-render လုပ်ပေးသွားမှာ ဖြစ်ပါတယ်။

## ထပ်ဆင့်ဖတ်ရန် (Further reading)

ဒီအခန်းမှာ data တွေကို ပြောင်းလဲပြင်ဆင်ဖို့ Server Actions တွေကို ဘယ်လို အသုံးပြုရမလဲဆိုတာ လေ့လာခဲ့ရပါတယ်။ ဒါ့အပြင် Next.js cache ကို revalidate လုပ်ဖို့ `revalidatePath` API နဲ့ user ကို page အသစ်တစ်ခုဆီ redirect လုပ်ဖို့ `redirect` ကို ဘယ်လို သုံးရမလဲဆိုတာကိုပါ လေ့လာခဲ့ရပါတယ်။

ထပ်ဆင့် လေ့လာမှုအနေနဲ့ [Server Actions တွေနဲ့ လုံခြုံရေး](https://nextjs.org/blog/security-nextjs-server-components-actions) အကြောင်းကိုလည်း ဆက်လက်ဖတ်ရှုနိုင်ပါတယ်။

<!-- NEW-TERMS
- record | KEEP | record | Database table အတွင်းရှိ အချက်အလက်တစ်ကြောင်း
- pre-populate | MY+EN | ကြိုတင်ဖြည့်သွင်း (pre-populate) | Form field များထဲသို့ မူလတန်ဖိုး ကြိုတင်ထည့်သွင်းထားခြင်း
- template literals | KEEP | template literals | Backtick (`) သုံးပြီး string နှင့် variable တွဲရေးသည့် JavaScript syntax
- in parallel | MY+EN | တစ်ပြိုင်နက်တည်း (in parallel) | လုပ်ငန်းများကို တစ်ချိန်တည်း အပြိုင်လုပ်ဆောင်ခြင်း
- UUID | KEEP | UUID | Universally Unique Identifier
- auto-incrementing key | KEEP | auto-incrementing key | 1, 2, 3 စသည်ဖြင့် အလိုအလျောက် တိုးသွားသော key
- ID collision | MY+EN | ID ချင်း ထပ်တာ (ID collision) | ID တန်ဖိုးချင်း တူညီထပ်နေခြင်း
- enumeration attack | KEEP | enumeration attack | ID များကို အစဉ်လိုက် ခန့်မှန်းတိုက်ခိုက်ခြင်း
- encode | KEEP | encode (encode လုပ်) | Data ကို သတ်မှတ်ပုံစံသို့ ပြောင်းလဲကုဒ်သွင်းခြင်း
- sensitive data | MY+EN | အရေးကြီးတဲ့ လျှို့ဝှက် data (sensitive data) | ပေါက်ကြား၍မရသော လျှို့ဝှက်အချက်အလက်
- re-render | KEEP | re-render (re-render လုပ်) | UI/Component ကို ပြန်လည် render လုပ်ခြင်း
-->