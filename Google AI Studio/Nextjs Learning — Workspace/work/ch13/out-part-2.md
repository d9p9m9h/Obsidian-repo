## Form validation လုပ်ခြင်း (Form validation)

[http://localhost:3000/dashboard/invoices/create](http://localhost:3000/dashboard/invoices/create) ကို သွားပြီး ဘာမှ မဖြည့်ထားတဲ့ form အလွတ်တစ်ခုကို submit လုပ်ကြည့်ပါ။ ဘာဖြစ်သွားလဲ?

Error တစ်ခု တက်လာပါလိမ့်မယ်! ဒီလိုဖြစ်ရတာက Server Action ဆီကို အလွတ်ဖြစ်နေတဲ့ form တန်ဖိုးတွေ ပို့လိုက်မိလို့ ဖြစ်ပါတယ်။ Form ကို client ဘက်မှာဖြစ်ဖြစ် server ဘက်မှာဖြစ်ဖြစ် validate လုပ်ခြင်းအားဖြင့် ဒါကို တားဆီးနိုင်ပါတယ်။

### Client-Side မှာ validation လုပ်ခြင်း (Client-Side validation)

Client ဘက်မှာ form တွေကို validate လုပ်နိုင်တဲ့ နည်းလမ်းအနည်းငယ် ရှိပါတယ်။ အရိုးရှင်းဆုံး နည်းလမ်းကတော့ form တွေထဲက `<input>` နဲ့ `<select>` element တွေမှာ `required` attribute ကို ထည့်ပြီး browser က ပေးထားတဲ့ form validation ကို အားကိုးတာ ဖြစ်ပါတယ်။ ဥပမာ:

/app/ui/invoices/create-form.tsx

@@CODE_7@@

Form ကို ထပ်ပြီး submit လုပ်ကြည့်ပါ။ အလွတ်တန်ဖိုးတွေနဲ့ form ကို submit လုပ်ဖို့ ကြိုးစားရင် browser က သတိပေးချက်တစ်ခု ပြသပါလိမ့်မယ်။

AT တချို့က browser validation ကို ပံ့ပိုးပေးတာကြောင့် ဒီနည်းလမ်းက ယေဘုယျအားဖြင့် အဆင်ပြေပါတယ်။

Client-side validation ရဲ့ နောက်ထပ် ရွေးချယ်စရာတစ်ခုကတော့ server-side validation ဖြစ်ပါတယ်။ နောက်တစ်ပိုင်းမှာ အဲဒါကို ဘယ်လို အကောင်အထည်ဖော်မလဲဆိုတာ ကြည့်လိုက်ရအောင်။ လောလောဆယ်တော့ `required` attribute တွေ ထည့်ထားမိတယ်ဆိုရင် ဖျက်လိုက်ပါ။

### Server-Side မှာ validation လုပ်ခြင်း (Server-Side validation)

Server ဘက်မှာ form တွေကို validate လုပ်ခြင်းအားဖြင့်:

- Data ကို database ဆီ မပို့ခင် မျှော်မှန်းထားတဲ့ format အတိုင်း ရှိမရှိ သေချာစေနိုင်ပါတယ်။
- မသမာတဲ့ user တွေက client-side validation ကို ကျော်ဖြတ်သွားနိုင်တဲ့ အန္တရာယ်ကို လျှော့ချနိုင်ပါတယ်။
- ဘယ်အရာကို _valid_ ဖြစ်တဲ့ data လို့ သတ်မှတ်မလဲဆိုတာအတွက် တစ်ခုတည်းသော မှီငြမ်းရာ (source of truth) ရှိစေပါတယ်။

`create-form.tsx` component ထဲမှာ `react` ကနေ `useActionState` hook ကို import လုပ်ပါ။ `useActionState` ဟာ hook တစ်ခု ဖြစ်တာကြောင့် `"use client"` directive ကို သုံးပြီး form ကို Client Component တစ်ခုအဖြစ် ပြောင်းလဲဖို့ လိုပါလိမ့်မယ်:

/app/ui/invoices/create-form.tsx

@@CODE_8@@

Form Component အတွင်းမှာ `useActionState` hook က:

- Argument 2 ခုကို လက်ခံပါတယ်: `(action, initialState)`။
- တန်ဖိုး 2 ခုကို ပြန်ပေးပါတယ်: `[state, formAction]` - form state နဲ့ form ကို submit လုပ်တဲ့အခါ ခေါ်ဆိုမယ့် function တို့ ဖြစ်ပါတယ်။

`useActionState` ရဲ့ argument တစ်ခုအနေနဲ့ `createInvoice` action ကို ထည့်ပေးပြီး `<form action={}>` attribute ထဲမှာ `formAction` ကို ခေါ်သုံးပါ။

/app/ui/invoices/create-form.tsx

@@CODE_9@@

`initialState` ဟာ ကိုယ်သတ်မှတ်ချင်တဲ့ ဘယ်အရာမဆို ဖြစ်နိုင်ပါတယ်၊ ဒီနေရာမှာတော့ `message` နဲ့ `errors` ဆိုတဲ့ အလွတ် key 2 ခု ပါဝင်တဲ့ object တစ်ခုကို ဖန်တီးပြီး `actions.ts` ဖိုင်ကနေ `State` type ကို import လုပ်ပါ။ `State` က မရှိသေးပေမဲ့ နောက်တစ်ဆင့်မှာ ဖန်တီးသွားပါမယ်:

/app/ui/invoices/create-form.tsx

@@CODE_10@@

အစပိုင်းမှာ ဒါက ရှုပ်ထွေးနေသလို ထင်ရပေမဲ့ server action ကို update လုပ်ပြီးသွားရင် ပိုပြီး နားလည်သဘောပေါက်သွားပါလိမ့်မယ်။ အခုပဲ အဲဒါကို လုပ်လိုက်ကြရအောင်။

`action.ts` ဖိုင်ထဲမှာ form data ကို validate လုပ်ဖို့ Zod ကို အသုံးပြုနိုင်ပါတယ်။ `FormSchema` ကို အောက်ပါအတိုင်း update လုပ်ပါ:

/app/lib/actions.ts

@@CODE_11@@

- `customerId` - Customer field ဟာ type `string` ကို မျှော်လင့်ထားတာမို့ အဲဒီ field အလွတ်ဖြစ်နေရင် Zod က error ထုတ်ပေးပြီးသား ဖြစ်ပါတယ်။ ဒါပေမဲ့ user က customer တစ်ယောက်ကို မရွေးချယ်ခဲ့ရင် ရှင်းလင်းဖော်ရွေတဲ့ message တစ်ခု ထည့်ပေးလိုက်ကြရအောင်။
- `amount` - Amount type ကို `string` ကနေ `number` အဖြစ် ပြောင်းလဲ (coerce) နေတာကြောင့် string အလွတ်ဖြစ်နေရင် default အနေနဲ့ 0 ဖြစ်သွားပါလိမ့်မယ်။ `.gt()` function ကို သုံးပြီး amount ကို အမြဲတမ်း 0 ထက် ကြီးစေချင်တယ်လို့ Zod ကို ပြောပြထားလိုက်ကြရအောင်။
- `status` - Status field ဟာ "pending" ဒါမှမဟုတ် "paid" ကို မျှော်လင့်ထားတာမို့ အဲဒီ field အလွတ်ဖြစ်နေရင် Zod က error ထုတ်ပေးပြီးသား ဖြစ်ပါတယ်။ User က status တစ်ခုကို မရွေးချယ်ခဲ့ရင်လည်း ရှင်းလင်းဖော်ရွေတဲ့ message တစ်ခု ထည့်ပေးလိုက်ကြရအောင်။

နောက်တစ်ဆင့်အနေနဲ့ `createInvoice` action ကို `prevState` နဲ့ `formData` ဆိုတဲ့ parameter 2 ခု လက်ခံနိုင်အောင် update လုပ်ပါ:

/app/lib/actions.ts

@@CODE_12@@

- `formData` - အရင်အတိုင်းပဲ ဖြစ်ပါတယ်။
- `prevState` - `useActionState` hook ကနေ ပေးပို့လိုက်တဲ့ state ပါဝင်ပါတယ်။ ဒီဥပမာမှာတော့ action ထဲမှာ အဲဒါကို သုံးမှာ မဟုတ်ပေမဲ့ မဖြစ်မနေ လိုအပ်တဲ့ prop တစ်ခု ဖြစ်ပါတယ်။

ပြီးရင် Zod ရဲ့ `parse()` function ကို `safeParse()` အဖြစ် ပြောင်းလဲလိုက်ပါ:

/app/lib/actions.ts

@@CODE_13@@

`safeParse()` က `success` ဒါမှမဟုတ် `error` field ပါဝင်တဲ့ object တစ်ခုကို ပြန်ပေးပါလိမ့်မယ်။ ဒါက ဒီ logic ကို `try/catch` block ထဲ ထည့်ရေးစရာ မလိုဘဲ validation ကို ပိုပြီး စနစ်တကျ ကိုင်တွယ်နိုင်ဖို့ ကူညီပေးပါလိမ့်မယ်။

အချက်အလက်တွေကို database ဆီ မပို့ခင် conditional တစ်ခုနဲ့ form field တွေ မှန်မှန်ကန်ကန် validate ဖြစ်မဖြစ် စစ်ဆေးပါ:

/app/lib/actions.ts

@@CODE_14@@

`validatedFields` မအောင်မြင်ခဲ့ရင် Zod ဆီက ရတဲ့ error message တွေနဲ့အတူ function ကို စောစော return ပြန်လိုက်ပါတယ်။

> **အကြံပြုချက် (Tip):** `validatedFields` ကို console.log ထုတ်ကြည့်ပြီး form အလွတ်တစ်ခုကို submit လုပ်ကာ သူ့ရဲ့ ပုံစံကို ကြည့်နိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ form validation ကို try/catch block ရဲ့ အပြင်ဘက်မှာ သီးခြားစီ ကိုင်တွယ်နေတာကြောင့် database error တွေအတွက် သီးသန့် message တစ်ခု ပြန်ပေးနိုင်ပြီး နောက်ဆုံး code က အောက်ပါအတိုင်း ဖြစ်သင့်ပါတယ်:

/app/lib/actions.ts

@@CODE_15@@

ကောင်းပါပြီ၊ အခု form component ထဲမှာ error တွေကို ပြသလိုက်ကြရအောင်။ `create-form.tsx` component ဆီ ပြန်သွားပြီး form `state` ကို သုံးကာ error တွေကို ယူသုံးနိုင်ပါတယ်။

သက်ဆိုင်ရာ error တစ်ခုချင်းစီကို စစ်ဆေးပေးမယ့် **ternary operator** တစ်ခု ထည့်ပါ။ ဥပမာအနေနဲ့ customer field ရဲ့ အနောက်မှာ အောက်ပါအတိုင်း ထည့်နိုင်ပါတယ်:

/app/ui/invoices/create-form.tsx

@@CODE_16@@

> **အကြံပြုချက်:** Component ထဲမှာ `state` ကို console.log ထုတ်ကြည့်ပြီး အားလုံး မှန်မှန်ကန်ကန် ချိတ်ဆက်မိရဲ့လားဆိုတာ စစ်ဆေးနိုင်ပါတယ်။ Form က အခု Client Component ဖြစ်သွားပြီမို့ Dev Tools ထဲက console ကို စစ်ဆေးကြည့်ပါ။

အထက်ပါ code ထဲမှာ အောက်ပါ aria labels တွေကိုလည်း ထည့်သွင်းထားပါတယ်:

- `aria-describedby="customer-error"`: ဒါက `select` element နဲ့ error message container ကြားမှာ ဆက်စပ်မှုတစ်ခု တည်ဆောက်ပေးပါတယ်။ `id="customer-error"` ပါတဲ့ container က `select` element ကို ရှင်းပြပေးနေတယ်ဆိုတာကို ညွှန်ပြပေးပါတယ်။ User က `select` box နဲ့ ထိတွေ့အသုံးပြုတဲ့အခါ error တွေအကြောင်း အသိပေးဖို့ screen reader တွေက ဒီရှင်းလင်းချက်ကို ဖတ်ပြပေးပါလိမ့်မယ်။
- `id="customer-error"`: ဒီ `id` attribute က `select` input အတွက် error message ကို သိမ်းဆည်းထားတဲ့ HTML element ကို သီးသန့်ခွဲခြား ဖော်ပြပေးပါတယ်။ `aria-describedby` အနေနဲ့ ဆက်စပ်မှု တည်ဆောက်နိုင်ဖို့အတွက် ဒါက မဖြစ်မနေ လိုအပ်ပါတယ်။
- `aria-live="polite"`: `div` ထဲက error အသစ်ပြောင်းလဲသွားတဲ့အခါ screen reader က user ကို ယဉ်ကျေးစွာ အသိပေးသင့်ပါတယ်။ အကြောင်းအရာ ပြောင်းလဲသွားတဲ့အခါ (ဥပမာ user က error တစ်ခုကို ပြင်လိုက်တဲ့အခါ) screen reader က ဒီအပြောင်းအလဲတွေကို ကြေညာပေးမှာ ဖြစ်ပေမဲ့ user လုပ်နေတာကို အနှောင့်အယှက် မဖြစ်စေဖို့ user ခေတ္တရပ်နားနေချိန် (idle) မှာပဲ ဖတ်ပြပေးပါလိမ့်မယ်။

# လေ့ကျင့်ခန်း: aria labels ထည့်သွင်းခြင်း (Practice: Adding aria labels)

အထက်ပါ ဥပမာကို အသုံးပြုပြီး ကျန်ရှိနေတဲ့ form field တွေမှာ error တွေ ထည့်သွင်းပါ။ Field တစ်ခုခု ကျန်နေခဲ့ရင် form ရဲ့ အောက်ခြေမှာလည်း message တစ်ခု ပြသသင့်ပါတယ်။ UI က အောက်ပါအတိုင်း မြင်တွေ့ရသင့်ပါတယ်:

@@IMG_2|alt=Field တစ်ခုချင်းစီအတွက် error message တွေ ပြသနေတဲ့ ငွေတောင်းခံလွှာ (invoice) ဖန်တီးမှု form။@@

အဆင်သင့်ဖြစ်ပြီဆိုရင် aria labels တွေကို မှန်မှန်ကန်ကန် သုံးထားမထား စစ်ဆေးဖို့ `pnpm lint` ကို run လိုက်ပါ။

ကိုယ့်ကိုယ်ကိုယ် စိန်ခေါ်ကြည့်ချင်တယ်ဆိုရင် ဒီအခန်းမှာ လေ့လာခဲ့တဲ့ အသိပညာတွေကို အသုံးချပြီး `edit-form.tsx` component ထဲမှာ form validation ထည့်သွင်းကြည့်ပါ။

လုပ်ဆောင်ဖို့ လိုအပ်တာတွေက:

- `edit-form.tsx` component ထဲမှာ `useActionState` ကို ထည့်သွင်းပါ။
- Zod ဆီက validation error တွေကို ကိုင်တွယ်နိုင်ဖို့ `updateInvoice` action ကို ပြင်ဆင်ပါ။
- Component ထဲမှာ error တွေကို ပြသပြီး အသုံးပြုရလွယ်ကူမှု ပိုကောင်းစေဖို့ aria labels တွေ ထည့်ပါ။

အဆင်သင့်ဖြစ်ရင် အဖြေကို ကြည့်ဖို့ အောက်က code snippet ကို ဖွင့်ကြည့်ပါ:
**`[SOLUTION-START]`** 
**ငွေတောင်းခံလွှာ ပြင်ဆင်တဲ့ Form:**

/app/ui/invoices/edit-form.tsx

@@CODE_17@@

**Server Action:**

/app/lib/actions.ts

@@CODE_18@@
**`[SOLUTION-END]`**

<!-- NEW-TERMS
- source of truth | MY+EN | တစ်ခုတည်းသော မှီငြမ်းရာ (source of truth) | Data မှန်ကန်မှုအတွက် တစ်ခုတည်းသော ပင်မအတည်ပြုရာနေရာ
- Tip | MY+EN | အကြံပြုချက် (Tip) | Callout/Blockquote ခေါင်းစဉ်
- parameter | KEEP | parameter | Function တွင် လက်ခံသည့် parameter
- conditional | KEEP | conditional | if/else ကဲ့သို့ အခြေအနေစစ်ဆေးချက်
- object | KEEP | object | JavaScript object
- key | KEEP | key | Object အတွင်းရှိ key
- code snippet | KEEP | code snippet | Code အစိတ်အပိုင်း
- container | KEEP | container | UI/HTML element များ ထည့်သွင်းထားသည့် element
-->