## စာမျက်နှာခွဲပြသမှု ထည့်သွင်းခြင်း (Adding pagination)

ရှာဖွေမှု feature ကို ထည့်သွင်းပြီးတဲ့နောက်မှာ table က တစ်ကြိမ်ကို ငွေတောင်းခံလွှာ 6 ခုပဲ ပြသနေတာကို သတိထားမိမှာပါ။ ဒါက `data.ts` ထဲက `fetchFilteredInvoices()` function က စာမျက်နှာတစ်ခုစီအတွက် ငွေတောင်းခံလွှာ အများဆုံး 6 ခုပဲ ပြန်ပေးတာကြောင့် ဖြစ်ပါတယ်။

စာမျက်နှာခွဲပြသမှု ထည့်သွင်းလိုက်တာကြောင့် user တွေအနေနဲ့ ငွေတောင်းခံလွှာတွေ အားလုံးကို ကြည့်ရှုနိုင်ဖို့ မတူညီတဲ့ စာမျက်နှာတွေကြား ကူးပြောင်းသွားလာနိုင်စေပါတယ်။ ရှာဖွေမှုမှာ လုပ်ခဲ့သလိုပဲ URL params တွေကို သုံးပြီး စာမျက်နှာခွဲပြသမှုကို ဘယ်လို တည်ဆောက်မလဲဆိုတာ ကြည့်ကြရအောင်။

`<Pagination/>` component ဆီ သွားကြည့်လိုက်ရင် အဲဒါက Client Component တစ်ခု ဖြစ်နေတာကို တွေ့ရပါလိမ့်မယ်။ Client ဘက်မှာ data ကို fetch မလုပ်ချင်ပါဘူး၊ ဘာကြောင့်လဲဆိုတော့ အဲဒီလိုလုပ်ရင် ကိုယ့်ရဲ့ database လျှို့ဝှက်အချက်အလက် (database secrets) တွေ ပေါက်ကြားသွားနိုင်လို့ပါ (API layer တစ်ခု သုံးမထားဘူးဆိုတာ သတိရပါ)။ အဲဒီအစား data ကို server ပေါ်မှာ fetch လုပ်ပြီး component ဆီ prop တစ်ခုအနေနဲ့ ထည့်ပေးနိုင်ပါတယ်။

`/dashboard/invoices/page.tsx` ထဲမှာ `fetchInvoicesPages` လို့ခေါ်တဲ့ function အသစ်တစ်ခုကို Import လုပ်ပြီး `searchParams` ထဲက `query` ကို argument အဖြစ် ထည့်ပေးပါ:

/app/dashboard/invoices/page.tsx

@@CODE_15@@

`fetchInvoicesPages` က search query အပေါ် မူတည်ပြီး စုစုပေါင်း စာမျက်နှာ အရေအတွက်ကို ပြန်ပေးပါတယ်။ ဥပမာအားဖြင့် search query နဲ့ ကိုက်ညီတဲ့ ငွေတောင်းခံလွှာ 12 ခု ရှိပြီး စာမျက်နှာတစ်ခုစီမှာ ငွေတောင်းခံလွှာ 6 ခု ပြသတယ်ဆိုရင် စုစုပေါင်း စာမျက်နှာ အရေအတွက်က 2 ခု ဖြစ်ပါလိမ့်မယ်။

ပြီးရင် `totalPages` prop ကို `<Pagination/>` component ဆီ ထည့်ပေးပါ:

/app/dashboard/invoices/page.tsx

@@CODE_16@@

`<Pagination/>` component ဆီ သွားပြီး `usePathname` နဲ့ `useSearchParams` hook တွေကို Import လုပ်ပါ။ ဒါတွေကို လက်ရှိ စာမျက်နှာကို ရယူဖို့နဲ့ စာမျက်နှာ အသစ်ကို သတ်မှတ် (set လုပ်) ဖို့ သုံးသွားမှာ ဖြစ်ပါတယ်။ ဒီ component ထဲက code တွေကိုလည်း uncomment လုပ်ဖို့ မမေ့ပါနဲ့။ `<Pagination/>` logic ကို မတည်ဆောက်ရသေးတာကြောင့် application က ခဏတာ error တက် (break ဖြစ်) နေပါလိမ့်မယ်။ အခု အဲဒါကို တည်ဆောက်ကြပါစို့!

/app/ui/invoices/pagination.tsx

@@CODE_17@@

ပြီးနောက် `<Pagination>` Component ထဲမှာ `createPageURL` လို့ခေါ်တဲ့ function အသစ်တစ်ခု ဖန်တီးပါ။ ရှာဖွေမှုတုန်းကလိုပဲ စာမျက်နှာ နံပါတ်အသစ်ကို သတ်မှတ်ဖို့ `URLSearchParams` ကို သုံးမှာဖြစ်ပြီး URL string ကို ဖန်တီးဖို့ `pathName` ကို သုံးပါမယ်။

/app/ui/invoices/pagination.tsx

@@CODE_18@@

ဘာတွေဖြစ်နေသလဲဆိုတာ အသေးစိတ် ကြည့်ရအောင်:

- `createPageURL` က လက်ရှိ search parameter တွေရဲ့ instance တစ်ခုကို ဖန်တီးပေးပါတယ်။
- ပြီးတော့ `"page"` parameter ကို ပေးလိုက်တဲ့ စာမျက်နှာ နံပါတ်အဖြစ် update လုပ်ပေးပါတယ်။
- နောက်ဆုံးမှာ pathname နဲ့ update လုပ်ထားတဲ့ search parameter တွေကို သုံးပြီး URL အပြည့်အစုံကို တည်ဆောက်ပေးပါတယ်။

`<Pagination>` component ရဲ့ ကျန်တဲ့အပိုင်းတွေကတော့ styling နဲ့ မတူညီတဲ့ state တွေ (`first`၊ `last`၊ `active`၊ `disabled` စတာတွေ) ကို ကိုင်တွယ်ထားတာ ဖြစ်ပါတယ်။ ဒီသင်ခန်းစာမှာတော့ အဲဒါတွေကို အသေးစိတ် ရှင်းမပြတော့ပေမယ့် `createPageURL` ကို ဘယ်နေရာတွေမှာ ခေါ်သုံးထားသလဲဆိုတာ code ထဲ ဝင်ကြည့်နိုင်ပါတယ်။

နောက်ဆုံးအနေနဲ့ user က search query အသစ်တစ်ခု ရိုက်ထည့်လိုက်တဲ့အခါ စာမျက်နှာ နံပါတ်ကို 1 ဆီ ပြန် reset လုပ်ချင်ပါတယ်။ ဒါကို `<Search>` component ထဲက `handleSearch` function ကို update လုပ်ပေးပြီး လုပ်ဆောင်နိုင်ပါတယ်:

/app/ui/search.tsx

@@CODE_19@@

## အနှစ်ချုပ် (Summary)

ဂုဏ်ယူပါတယ်! URL search params နဲ့ Next.js API တွေကို သုံးပြီး ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို တည်ဆောက်နိုင်ခဲ့ပါပြီ။

အနှစ်ချုပ်ရမယ်ဆိုရင် ဒီအခန်းမှာ:

- ရှာဖွေမှုနဲ့ စာမျက်နှာခွဲပြသမှုကို client state အစား URL search parameter တွေနဲ့ ကိုင်တွယ်ခဲ့ပါတယ်။
- Server ပေါ်မှာ data ကို fetch လုပ်ခဲ့ပါတယ်။
- ပိုမိုချောမွေ့တဲ့ client-side transition တွေအတွက် `useRouter` router hook ကို အသုံးပြုနေပါတယ်။

ဒီပုံစံတွေက client-side React နဲ့ အလုပ်လုပ်တဲ့အခါ သုံးနေကျပုံစံတွေနဲ့ ကွဲပြားနေနိုင်ပေမယ့် အခုဆိုရင် URL search params ကို သုံးတာနဲ့ ဒီ state ကို server ဘက်ဆီ ရွှေ့တင် (lift လုပ်) တာရဲ့ အကျိုးကျေးဇူးတွေကို ပိုပြီး နားလည်သဘောပေါက်သွားပြီလို့ မျှော်လင့်ပါတယ်။

<!-- NEW-TERMS
- argument | KEEP | argument | Function ထဲသို့ ထည့်ပေးသော တန်ဖိုး
- database secrets | MY+EN | database လျှို့ဝှက်အချက်အလက် (database secrets) | Database ချိတ်ဆက်မှုဆိုင်ရာ လျှို့ဝှက်အချက်အလက်များ
- transition | KEEP | transition | Page/UI တစ်ခုမှ တစ်ခုသို့ ကူးပြောင်းမှု
-->
