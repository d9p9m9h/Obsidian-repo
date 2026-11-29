## Request waterfall တွေဆိုတာ ဘာတွေလဲ? (What are request waterfalls?)

"Waterfall" ဆိုတာ ရှေ့ request ပြီးဆုံးမှသာ နောက် request ကို စတင်နိုင်တဲ့ network request အစဉ်လိုက်ကို ဆိုလိုတာပါ။ Data fetching အခြေအနေမှာတော့ ရှေ့ request က data ပြန်ပေးပြီးမှသာ နောက် request တစ်ခုချင်းစီကို စတင်နိုင်တာ ဖြစ်ပါတယ်။

@@IMG_4|alt=အစဉ်လိုက် data fetch လုပ်ခြင်းနဲ့ တစ်ပြိုင်နက်တည်း data fetch လုပ်ခြင်းတို့ရဲ့ အချိန်ကြာမြင့်မှုကို ပြသထားတဲ့ diagram@@

ဥပမာအားဖြင့် `fetchLatestInvoices()` စတင် run နိုင်ဖို့အတွက် `fetchRevenue()` လုပ်ဆောင်ပြီးစီးတာကို စောင့်ဆိုင်းရပါတယ်၊ စသည်ဖြင့်ပေါ့။

/app/dashboard/page.tsx

@@CODE_9@@

ဒီ pattern က မကောင်းဘူးလို့တော့ မဆိုလိုပါဘူး။ နောက် request တစ်ခု မလုပ်ခင် အခြေအနေတစ်ခု ပြည့်မီစေချင်တာကြောင့် waterfall တွေကို လိုချင်တဲ့ အခြေအနေတွေ ရှိနိုင်ပါတယ်။ ဥပမာ- အရင်ဆုံး user တစ်ဦးရဲ့ ID နဲ့ profile အချက်အလက်တွေကို fetch လုပ်ချင်တာမျိုးပါ။ ID ကို ရပြီးမှသာ သူ့ရဲ့ သူငယ်ချင်းစာရင်းကို ဆက်ပြီး fetch လုပ်ချင်တာ ဖြစ်နိုင်ပါတယ်။ ဒီအခြေအနေမှာ request တစ်ခုချင်းစီဟာ ရှေ့ request ကနေ ပြန်ပေးလိုက်တဲ့ data အပေါ်မှာ မူတည်နေတာ ဖြစ်ပါတယ်။

ဒါပေမဲ့ ဒီအပြုအမူဟာ မရည်ရွယ်ဘဲ ဖြစ်ပေါ်လာနိုင်ပြီး စွမ်းဆောင်ရည်ကို ထိခိုက်စေနိုင်ပါတယ်။

### Quiz လေး ဖြေကြည့်ရအောင်! (It’s time to take a quiz!)

လေ့လာပြီးတာတွေကို စမ်းသပ်ကြည့်ပါ။

Waterfall pattern တစ်ခုကို ဘယ်အချိန်မှာ သုံးချင်နိုင်သလဲ?

A

နောက် request တစ်ခု မလုပ်ခင် အခြေအနေတစ်ခု ပြည့်မီစေဖို့

B

Request တွေအားလုံးကို တစ်ပြိုင်နက်တည်း လုပ်ဆောင်ဖို့

C

တစ်ကြိမ်မှာ fetch တစ်ခုပဲ လုပ်ခြင်းအားဖြင့် server ဝန်အားကို လျှော့ချဖို့

## တစ်ပြိုင်နက်တည်း data fetch လုပ်ခြင်း (Parallel data fetching)

Waterfall တွေကို ရှောင်ရှားနိုင်တဲ့ အသုံးများတဲ့ နည်းလမ်းတစ်ခုကတော့ data request တွေအားလုံးကို တစ်ချိန်တည်း - တစ်ပြိုင်နက်တည်း စတင်လုပ်ဆောင်ခြင်း ဖြစ်ပါတယ်။

JavaScript မှာ promise တွေအားလုံးကို တစ်ချိန်တည်း စတင်လုပ်ဆောင်ဖို့ [`Promise.all()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) ဒါမှမဟုတ် [`Promise.allSettled()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled) function တွေကို အသုံးပြုနိုင်ပါတယ်။ ဥပမာအားဖြင့် `data.ts` ထဲက `fetchCardData()` function မှာ `Promise.all()` ကို အသုံးပြုထားပါတယ်-

/app/lib/data.ts

@@CODE_10@@

ဒီ pattern ကို အသုံးပြုခြင်းအားဖြင့်-

- Data fetch လုပ်မှုတွေအားလုံးကို တစ်ချိန်တည်း စတင်လုပ်ဆောင်နိုင်ပြီး အဲဒါက waterfall တစ်ခုထဲမှာ request တစ်ခုချင်းစီ ပြီးဆုံးတာကို စောင့်နေရတာထက် ပိုမြန်ပါတယ်။
- ဘယ် library ဒါမှမဟုတ် framework မှာမဆို အသုံးချနိုင်တဲ့ JavaScript ရဲ့ မူရင်း pattern တစ်ခုကို အသုံးပြုနိုင်ပါတယ်။

ဒါပေမဲ့ ဒီ JavaScript pattern တစ်ခုတည်းအပေါ် မှီခိုရတာမှာ **အားနည်းချက်** တစ်ခု ရှိပါတယ်- data request တစ်ခုက တခြား request တွေအားလုံးထက် ပိုနှေးနေခဲ့ရင် ဘာဖြစ်သွားမလဲ? နောက်အခန်းမှာ ဆက်ပြီး လေ့လာကြည့်ကြရအောင်။

<!-- NEW-TERMS
- framework | KEEP | framework | Application တည်ဆောက်ရာတွင် သုံးသည့် framework
- sequential data fetching | MY+EN | အစဉ်လိုက် data fetch လုပ်ခြင်း | တစ်ခုပြီးမှတစ်ခု အစဉ်လိုက် data fetch လုပ်ခြင်း
-->