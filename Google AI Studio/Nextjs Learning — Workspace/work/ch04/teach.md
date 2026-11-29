<!-- AFTER: Nested routing -->
> [!teaching] 📘 Nested routing
> **အဓိကအချက်:** Next.js မှာ URL လမ်းကြောင်းတွေကို folder တွေရဲ့ ဖွဲ့စည်းပုံအတိုင်း တည်ဆောက်တဲ့ file-system routing စနစ်ကို အသုံးပြုပါတယ်။ folder တစ်ခုချင်းစီက URL segment တစ်ခုနဲ့ ချိတ်ဆက်နေတဲ့ route segment တစ်ခုကို ကိုယ်စားပြုပါတယ်။ route တစ်ခုချင်းစီအတွက် သီးခြား UI တွေ ဖန်တီးဖို့ `layout.tsx` နဲ့ `page.tsx` ဖိုင်တွေကို သုံးရပြီး၊ route တစ်ခု ဝင်ရောက်ကြည့်ရှုနိုင်ဖို့ (accessible ဖြစ်ဖို့) အတွက် `page.tsx` ဖိုင် မဖြစ်မနေ ရှိနေဖို့ လိုအပ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** application တစ်ခု တိုးချဲ့လာတဲ့အခါ home page (`/`) တစ်ခုတည်း မဟုတ်ဘဲ စာမျက်နှာအသစ်တွေနဲ့ route တွေ ထပ်ဖန်တီးဖို့ လိုအပ်လာပါတယ်။ route တိုင်းအတွက် သီးခြား UI တွေ ထားရှိနိုင်ဖို့နဲ့ URL လမ်းကြောင်းအထပ်လိုက် (nested route) တွေကို ရှင်းရှင်းလင်းလင်း စုစည်းတည်ဆောက်နိုင်ဖို့ folder အခြေပြု routing စနစ်နဲ့ `page.tsx` ဖိုင်တွေ လိုအပ်တာ ဖြစ်ပါတယ်။ folder နဲ့ URL segment ကို တိုက်ရိုက်ချိတ်ဆက်ထားတဲ့အတွက် ဘယ် folder က ဘယ် URL path နဲ့ သက်ဆိုင်သလဲဆိုတာကို ဖိုင်ဖွဲ့စည်းပုံကို ကြည့်ရုံနဲ့ တန်းသိနိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app` folder ထဲက မူရင်း `/app/page.tsx` ဖိုင်ဟာ `/` ဆိုတဲ့ ပင်မ home page route နဲ့ ချိတ်ဆက်နေပါတယ်။
> 2. nested route အသစ်တစ်ခု ထပ်ဖန်တီးချင်တဲ့အခါ သက်ဆိုင်ရာ folder တစ်ခုထဲကို နောက်ထပ် folder တစ်ခု ထပ်ထည့်ပေးရပါတယ် (ဥပမာ `/app` ထဲမှာ `dashboard` folder ထည့်ခြင်း)။
> 3. အဲဒီ folder ထဲမှာ React component တစ်ခုကို export ပေးတဲ့ `page.tsx` ဖိုင် ထည့်လိုက်တဲ့အခါ Next.js က folder လမ်းကြောင်းကို URL path အဖြစ် ချိတ်ဆက်ပေးတာကြောင့် `/app/dashboard/page.tsx` ဟာ `/dashboard` route ဖြစ်လာပြီး ဝင်ရောက်ကြည့်ရှုနိုင်သွားပါတယ်။
>
> ```mermaid
> flowchart LR
>     A["/app/page.tsx"] --> B["/ (home page)"]
>     C["/app/dashboard/page.tsx"] --> D["/dashboard"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုံးအဆောက်အအုံကြီးတစ်ခုထဲက အခန်းလိပ်စာတွေနဲ့ တူပါတယ်။ ပင်မဝင်ပေါက်ကြီး (`/`) က ဧည့်ကြိုခန်းမ (`/app/page.tsx`) ဖြစ်ပြီး၊ အဲဒီအထဲကမှ "စာရင်းကိုင်ဌာန" ဆိုတဲ့ အခန်းတွဲ (`dashboard` folder) ထဲကို ဝင်သွားရင် `/dashboard` ဆိုတဲ့ နေရာကို ရောက်သွားသလိုပါပဲ။ အခန်းထဲမှာ တကယ်အလုပ်လုပ်မယ့် ဧည့်ကြိုစားပွဲ (`page.tsx`) ရှိနေမှသာ အပြင်လူတွေ အဲဒီအခန်းဆီ ဝင်ရောက်ကြည့်ရှုခွင့် ရတာဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** folder တစ်ခု ဖန်တီးထားရုံနဲ့ အဲဒီ URL ကို ဝင်ကြည့်လို့ ရမှာမဟုတ်ပါဘူး။ route ကို ဝင်ရောက်ကြည့်ရှုနိုင်ဖို့ (accessible ဖြစ်ဖို့) အတွက် အဲဒီ folder ထဲမှာ React component တစ်ခုကို export ပေးတဲ့ `page.tsx` ဖိုင် မဖြစ်မနေ ပါဝင်နေရပါမယ်။
>
> > [!question]- folder တစ်ခု ဆောက်ထားပေမဲ့ အဲဒီထဲမှာ page.tsx ဖိုင် မထည့်ရသေးရင် အဲဒီ URL route ကို ဝင်ကြည့်လို့ ရနိုင်မလား?
> > **အဖြေ:** မရနိုင်ပါဘူး။ route တစ်ခု ဝင်ရောက်ကြည့်ရှုနိုင်ဖို့ (accessible ဖြစ်ဖို့) အတွက် React component တစ်ခုကို export ပေးတဲ့ `page.tsx` ဖိုင် မဖြစ်မနေ လိုအပ်ပါတယ်။

<!-- AFTER: Creating the dashboard page -->
> [!teaching] 📘 dashboard page ဖန်တီးခြင်း
> **အဓိကအချက်:** Next.js မှာ စာမျက်နှာအသစ်တစ်ခု ဖန်တီးဖို့ `/app` ထဲမှာ route နာမည်အတိုင်း folder အသစ်တစ်ခု ဆောက်ပြီး အဲဒီအထဲမှာ `page.tsx` ဖိုင် ထည့်ပေးရုံပါပဲ။ `page` ဆိုတဲ့ အထူးဖိုင်နာမည် သတ်မှတ်ထားတာကြောင့် `page` ဖိုင်ထဲက content ကိုပဲ public အနေနဲ့ ဝင်ရောက်ကြည့်ရှုနိုင်မှာ ဖြစ်ပြီး၊ တခြား UI component တွေ၊ test ဖိုင်တွေနဲ့ ဆက်စပ် code တွေကိုတော့ route တွေနဲ့ တစ်နေရာတည်းမှာ အတူတွဲထား (colocation) နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** project တစ်ခုမှာ route တစ်ခုနဲ့ သက်ဆိုင်တဲ့ UI component တွေ၊ test ဖိုင်တွေနဲ့ ဆက်စပ် code တွေ အများကြီး ရှိတတ်ပါတယ်။ အဲဒီဖိုင်အားလုံးက URL route အနေနဲ့ အပြင်ကို ပွင့်သွားမယ်ဆိုရင် ရှုပ်ထွေးပြီး မလိုအပ်တဲ့ code တွေ public ဖြစ်သွားနိုင်ပါတယ်။ `page` ဖိုင်တစ်ခုတည်းကိုပဲ public route အဖြစ် သတ်မှတ်ထားပေးတဲ့အတွက် `/ui` နဲ့ `/lib` လို ဆက်စပ် folder တွေကို `/app` ထဲမှာပဲ route တွေနဲ့ အတူတွဲထားလို့ ရပြီး code စီမံခန့်ခွဲရတာ ပိုအဆင်ပြေစေပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app` folder ထဲမှာ `dashboard` လို့ခေါ်တဲ့ folder အသစ်တစ်ခု ဖန်တီးပါတယ်။
> 2. `dashboard` folder ထဲမှာ `page.tsx` ဖိုင်ကို ဖန်တီးပြီး page အတွက် React component code ကို ထည့်သွင်းပါတယ်။
> 3. development server run နေချိန်မှာ `http://localhost:3000/dashboard` ကို ဝင်ကြည့်တဲ့အခါ Next.js က `/app/dashboard/page.tsx` ထဲက component ကို ဖတ်ပြီး `"Dashboard Page"` စာသားကို ပြသပေးပါတယ်။
> 4. `/app` folder ထဲမှာ `/ui` နဲ့ `/lib` လို folder တွေ တွဲရှိနေပေမဲ့ `page` ဖိုင် မဟုတ်တဲ့ တခြားဖိုင်တွေဟာ public URL route အဖြစ် ပေါ်မလာဘဲ `page` ဖိုင်ထဲက content ကိုသာ public အနေနဲ့ ဝင်ကြည့်နိုင်မှာ ဖြစ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** စားသောက်ဆိုင်တစ်ဆိုင်ရဲ့ ဧည့်ခန်းမနဲ့ မီးဖိုချောင်လိုပါပဲ။ ဆိုင်တစ်ခုတည်းထဲမှာပဲ မီးဖိုချောင်၊ စတိုခန်း (`/ui`၊ `/lib` folder တွေ) နဲ့ ဧည့်သည်စားသောက်ခန်း (`page.tsx`) တို့ကို အတူတကွ ထားရှိထားပါတယ် (colocation)။ ဒါပေမဲ့ ဆိုင်ကို လာတဲ့ ဧည့်သည်တွေ (public) ဝင်ထိုင်ခွင့်ရတာက "ဧည့်ခန်းမ" ဆိုတဲ့ ဆိုင်းဘုတ်တပ်ထားတဲ့ နေရာ (`page.tsx`) တစ်ခုတည်းကိုသာ ဖြစ်ပြီး မီးဖိုချောင်နဲ့ စတိုခန်းတွေထဲကိုတော့ တိုက်ရိုက် ဝင်ခွင့်မရှိပါဘူး။
>
> **သတိပြုရန်:** `page.tsx` ဖိုင်နာမည်ကို မှန်ကန်အောင် ရေးဖို့နဲ့ route ကို စမ်းသပ်ကြည့်တဲ့အခါ development server run နေကြောင်း သေချာစစ်ဆေးဖို့ လိုအပ်ပါတယ်။ `page` ဖိုင်ထဲမှာ ရှိတဲ့ content ကိုသာ public ဝင်ရောက်ကြည့်ရှုနိုင်တာကြောင့် တခြားဆက်စပ်ဖိုင်တွေကို `/app` ထဲမှာ စိတ်ချလက်ချ ထားနိုင်ပါတယ်။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/page.tsx` ဖိုင်ကို ဖန်တီးပြီးတဲ့အခါ development server run နေတာ သေချာစေပြီး `http://localhost:3000/dashboard` ကို ဖွင့်ကြည့်ပါ။ မျက်နှာပြင်ပေါ်မှာ `"Dashboard Page"` စာသား ပေါ်လာတာကို စစ်ဆေးပါ။
>
> > [!question]- /app folder ထဲမှာ /ui နဲ့ /lib folder တွေ အတူတွဲထား (colocate) လိုက်ရင် အဲဒီ folder တွေထဲက ဖိုင်တွေကလည်း public URL route တွေ ဖြစ်သွားပါသလား?
> > **အဖြေ:** မဖြစ်သွားပါဘူး။ Next.js မှာ `page` ဖိုင်ထဲမှာ ရှိတဲ့ content ကိုပဲ public အနေနဲ့ ဝင်ရောက်ကြည့်ရှုနိုင်မှာ ဖြစ်တဲ့အတွက် တခြား UI component တွေ၊ test ဖိုင်တွေနဲ့ ဆက်စပ် code တွေကို route တွေနဲ့အတူ `/app` ထဲမှာ ဘေးကင်းစွာ အတူတွဲထားနိုင်ပါတယ်။

<!-- AFTER: Practice: Creating the dashboard pages -->
> [!teaching] 📘 လေ့ကျင့်ခန်း: dashboard page တွေ ဖန်တီးခြင်း
> **အဓိကအချက်:** ဒီလေ့ကျင့်ခန်းဟာ file-system routing နဲ့ nested route တည်ဆောက်ပုံကို ကိုယ်တိုင်လက်တွေ့ အသုံးချကြည့်ဖို့ ဖြစ်ပါတယ်။ `/dashboard` အောက်မှာ `/dashboard/customers` နဲ့ `/dashboard/invoices` ဆိုတဲ့ nested route နှစ်ခုကို folder အသစ်တွေနဲ့ `page.tsx` ဖိုင်တွေ သုံးပြီး ထပ်ဆင့်ဖန်တီးရမှာ ဖြစ်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** `dashboard` page တစ်ခုတည်း ဖန်တီးကြည့်ရုံနဲ့ route တွေကို နောက်ထပ်တစ်ဆင့် ထပ်ဆင့်တည်ဆောက်တဲ့အခါ ဘယ် folder ထဲမှာ ဘာထည့်ရမလဲဆိုတာ လက်တွေ့အတွေ့အကြုံ ရဖို့ လိုအပ်ပါတယ်။ ကိုယ်တိုင် folder ဖွဲ့စည်းပုံ ချပြီး URL အသစ်တွေ ဖန်တီးကြည့်မှသာ route segment နဲ့ URL segment ချိတ်ဆက်ပုံကို ကျွမ်းကျင်သွားမှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. လိုချင်တဲ့ URL path (`/dashboard/customers` နဲ့ `/dashboard/invoices`) ကို ကြည့်ပြီး `/app/dashboard` folder အတွင်းမှာ ဘယ် folder နာမည်တွေ ထပ်ဆောက်ရမလဲဆိုတာ အရင်သတ်မှတ်ပါ။
> 2. သက်ဆိုင်ရာ folder တစ်ခုချင်းစီထဲမှာ route ကို ဝင်ရောက်ကြည့်ရှုနိုင်စေဖို့ Next.js ရဲ့ အထူးဖိုင်နာမည်ဖြစ်တဲ့ `page.tsx` ဖိုင်တစ်ခုစီ ဖန်တီးပါ။
> 3. ဖိုင်တစ်ခုချင်းစီမှာ အစောပိုင်းက `/app/dashboard/page.tsx` မှာ ရေးခဲ့တဲ့ ပုံစံအတိုင်း React component တစ်ခုကို export ပေးပြီး၊ လေ့ကျင့်ခန်းမှာ တောင်းဆိုထားတဲ့ `<p>` စာသား element ကို return ပြန်ပေးပါ။ (အဖြေ code အပြည့်အစုံ မကြည့်သေးဘဲ ကိုယ်တိုင် အရင်စမ်းရေးကြည့်ပါ။)
>
> **သတိပြုရန်:** ဖိုင်နဲ့ folder တွေကို `/app` ထဲမှာ တိုက်ရိုက်မထည့်မိဘဲ `/app/dashboard` folder အတွင်းမှာ ထည့်မှသာ `/dashboard/customers` နဲ့ `/dashboard/invoices` ဆိုတဲ့ URL လမ်းကြောင်းတွေ ဖြစ်လာမှာ ဖြစ်ပါတယ်။ folder နာမည်တွေကို စာလုံးပေါင်း မှန်အောင် ဂရုစိုက်ပေးပါ။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** ဖိုင်နှစ်ခုလုံး ဖန်တီးပြီးတဲ့အခါ browser မှာ `http://localhost:3000/dashboard/customers` နဲ့ `http://localhost:3000/dashboard/invoices` နှစ်ခုလုံးကို ဖွင့်စစ်ကြည့်ပါ။ သက်ဆိုင်ရာ စာသားတွေ မှန်မှန်ကန်ကန် ပေါ်လာမှသာ အောက်က အဖြေနဲ့ တိုက်ဆိုင်စစ်ဆေးပါ။
>
> > [!question]- Customers Page ကို /dashboard/customers မှာ ဝင်ကြည့်ချင်ရင် customers folder ကို ဘယ် folder ထဲမှာ ဖန်တီးရမလဲ?
> > **အဖြေ:** `/app/dashboard` folder ထဲမှာ ဖန်တီးရမှာ ဖြစ်ပါတယ်။ `/app` ထဲမှာ တိုက်ရိုက် ဖန်တီးလိုက်မယ်ဆိုရင် URL က `/dashboard/customers` မဖြစ်ဘဲ `/customers` ဖြစ်သွားပါလိမ့်မယ်။

<!-- AFTER: Creating the dashboard layout -->
> [!teaching] 📘 dashboard layout ဖန်တီးခြင်း
> **အဓိကအချက်:** Next.js မှာ page အများကြီးကြားမှာ တူညီတဲ့ UI (ဥပမာ navigation) ကို မျှဝေသုံးစွဲဖို့ `layout.tsx` ဆိုတဲ့ အထူးဖိုင်ကို အသုံးပြုပါတယ်။ `/app/dashboard/layout.tsx` ကို ဖန်တီးလိုက်တဲ့အခါ `/dashboard` အောက်မှာ ရှိသမျှ page တွေအားလုံးဟာ အဲဒီ `<Layout />` ရဲ့ `children` prop ထဲမှာ အလိုအလျောက် nested ဖြစ်သွားပြီး၊ page တွေကြား navigation လုပ်ချိန်မှာတော့ layout က re-render မလုပ်ဘဲ page component တွေသာ update ဖြစ်တဲ့ partial rendering ကို ရရှိပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** dashboard တစ်ခုမှာ `/dashboard`၊ `/dashboard/customers` နဲ့ `/dashboard/invoices` လို page တွေ အများကြီး ရှိပေမဲ့ အားလုံးမှာ တူညီတဲ့ `<SideNav />` navigation ကို မြင်နေရဖို့ လိုအပ်ပါတယ်။ page တစ်ခုချင်းစီတိုင်းမှာ `<SideNav />` ကို ထပ်ခါတလဲလဲ သွားထည့်နေမယ့်အစား layout တစ်ခုတည်းမှာ ထည့်ထားခြင်းအားဖြင့် UI ကို မျှဝေသုံးစွဲနိုင်သလို၊ page ကူးပြောင်းချိန်မှာ layout ထဲက client-side React state တွေ ပျောက်မသွားအောင် ထိန်းသိမ်းထားနိုင်မှာ ဖြစ်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/dashboard` folder ထဲမှာ `layout.tsx` ဖိုင်ကို ဖန်တီးပြီး `<SideNav />` component ကို import လုပ်ထည့်ပါတယ်။ ဒီဖိုင်ထဲကို import လုပ်သမျှ component တိုင်းဟာ layout ရဲ့ အစိတ်အပိုင်း ဖြစ်လာပါတယ်။
> 2. `<Layout />` component က `children` prop ကို လက်ခံထားပါတယ်။ ဒီ `children` နေရာမှာ Next.js က `/dashboard` folder အောက်က page တွေ (သို့မဟုတ် နောက်ထပ် layout တစ်ခု) ကို အလိုအလျောက် ထပ်ထည့် (nest) ပေးသွားပါတယ်။
> 3. `/dashboard` ကနေ `/dashboard/customers` ဒါမှမဟုတ် `/dashboard/invoices` ဆီ navigation လုပ်တဲ့အခါ partial rendering ကြောင့် `children` နေရာက page component UI တွေသာ လဲလှယ်ပြီး update ဖြစ်သွားကာ `<Layout />` နဲ့ `<SideNav />` ကတော့ re-render မလုပ်ဘဲ client-side React state ကို ဆက်လက်ထိန်းသိမ်းထားပါတယ်။
>
> ```mermaid
> flowchart TD
>     L["/app/dashboard/layout.tsx (Layout)"] --> S["SideNav (re-render မလုပ်ပါ)"]
>     L --> C["children prop (navigation လုပ်ချိန် UI လဲလှယ်)"]
>     C --> P1["/dashboard"]
>     C --> P2["/dashboard/customers"]
>     C --> P3["/dashboard/invoices"]
> ```
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** ရုပ်မြင်သံကြား ဘောင်နဲ့ ဖန်သားပြင်လိုပါပဲ။ TV ရဲ့ အပြင်ဘောင်နဲ့ ဘေးက ခလုတ်တန်းတွေ (`<Layout />` နဲ့ `<SideNav />`) က နေရာမရွေ့ဘဲ အမြဲတည်ရှိနေပြီး၊ ချန်နယ်ပြောင်းလိုက်တဲ့အခါ အလယ်က ဖန်သားပြင်ပေါ်က အစီအစဉ် (`children` ဖြစ်တဲ့ page တွေ) ပဲ ပြောင်းလဲသွားတာမျိုး ဖြစ်ပါတယ်။ ချန်နယ်ပြောင်းတိုင်း TV တစ်လုံးလုံးကို ပိတ်ပြီး ပြန်ဖွင့်စရာ မလိုသလိုပါပဲ။
>
> **သတိပြုရန်:** `<Layout />` component မှာ `children` prop ကို လက်ခံပြီး render လုပ်ပေးဖို့ မမေ့ပါနဲ့။ မဟုတ်ရင် `/dashboard` ထဲက page တွေရဲ့ UI ကို မြင်ရမှာ မဟုတ်ပါဘူး။
>
> **🧪 ကိုယ်တိုင်လုပ်ကြည့်ပါ:** `/app/dashboard/layout.tsx` ကို save လုပ်ပြီးနောက် localhost မှာ `/dashboard`၊ `/dashboard/customers` နဲ့ `/dashboard/invoices` page တွေကို ဖွင့်ကြည့်ပါ။ page အားလုံးမှာ ဘေးဘက် sidenav နဲ့ main content ဧရိယာ တွဲလျက် ပေါ်နေတာကို စစ်ဆေးပါ။
>
> > [!question]- dashboard page တွေကြား navigation လုပ်တဲ့အခါ partial rendering ကြောင့် ဘာအကျိုးကျေးဇူး ရရှိသလဲ?
> > **အဖြေ:** navigation လုပ်ချိန်မှာ page component တွေပဲ update ဖြစ်ပြီး layout က re-render မလုပ်တာကြောင့် page တွေကြား ကူးပြောင်းတဲ့အခါ layout ထဲက client-side React state ကို ထိန်းသိမ်းထားပေးနိုင်ပါတယ်။

<!-- AFTER: Root layout -->
> [!teaching] 📘 Root layout
> **အဓိကအချက်:** `/app/layout.tsx` ဖိုင်ကို root layout လို့ ခေါ်ပြီး Next.js application တိုင်းမှာ မဖြစ်မနေ ပါဝင်ရတဲ့ အပေါ်ဆုံးအဆင့် layout ဖြစ်ပါတယ်။ ဒီ root layout ထဲကို ထည့်လိုက်တဲ့ UI၊ font ဒါမှမဟုတ် ပြင်ဆင်ချက်မှန်သမျှဟာ application တစ်ခုလုံးမှာ ရှိတဲ့ page **အားလုံး** ဆီကို သက်ရောက်မျှဝေသွားမှာ ဖြစ်ပြီး၊ `<html>` နဲ့ `<body>` tag တွေကို ပြင်ဆင်တာနဲ့ metadata ထည့်တာတွေကိုလည်း ဒီနေရာမှာ လုပ်ဆောင်နိုင်ပါတယ်။
>
> **ဘာကြောင့်လိုသလဲ:** application တစ်ခုလုံးက page တိုင်းမှာ အသုံးပြုရမယ့် `<html>` နဲ့ `<body>` ဖွဲ့စည်းပုံ၊ တစ်ဆိုက်လုံးသုံး `Inter` font ဒါမှမဟုတ် metadata လို အရာတွေကို စုစည်းသတ်မှတ်ဖို့ နေရာတစ်ခု လိုအပ်ပါတယ်။ တစ်ချိန်တည်းမှာပဲ dashboard အတွက်ပဲ သီးသန့်ဖြစ်တဲ့ UI တွေကိုတော့ root layout ထဲ မထည့်ဘဲ `/app/dashboard/layout.tsx` လို သီးခြား layout ထဲ ခွဲထားခြင်းအားဖြင့် home page (`/`) လို တခြား page တွေဆီ မလိုအပ်ဘဲ မရောက်သွားအောင် ထိန်းချုပ်နိုင်ပါတယ်။
>
> **ဘယ်လို အလုပ်လုပ်သလဲ:**
> 1. `/app/layout.tsx` ဟာ `/app` folder ရဲ့ အပေါ်ဆုံး root မှာ ရှိနေတာကြောင့် application ထဲက route တိုင်းအတွက် အခြေခံအကျဆုံး layout ဖြစ်နေပါတယ်။
> 2. အခန်း 3 မှာတုန်းက `Inter` font ကို `/app/layout.tsx` ထဲ import လုပ်ထားခဲ့သလို၊ `<html>` နဲ့ `<body>` tag တွေကို ဒီဖိုင်ထဲမှာပဲ ပြင်ဆင်သတ်မှတ်ပေးရပါတယ်။
> 3. `/app/dashboard/layout.tsx` ကတော့ `dashboard` route segment အောက်က page တွေအတွက်သာ သီးသန့်ဖြစ်တဲ့ nested layout ဖြစ်တာကြောင့် dashboard UI တွေကို root layout ထဲ သွားထည့်စရာ မလိုဘဲ အလွှာလိုက် ခွဲခြားအလုပ်လုပ်ပါတယ်။
>
> **နေ့စဉ်ဘဝ နှိုင်းယှဉ်ချက်:** တိုက်ခန်းတွဲ အဆောက်အအုံကြီးတစ်ခုရဲ့ အပြင်ဘက်ပင်မအုတ်မြစ်နဲ့ ရေမီးလိုင်းစနစ် (root layout) နဲ့ တူပါတယ်။ အဆောက်အအုံထဲက အခန်း **အားလုံး** က အဲဒီပင်မရေမီးစနစ်ကို မျှဝေသုံးစွဲရပါတယ်။ ဒါပေမဲ့ တတိယထပ်က ရုံးခန်းတွဲ (`/dashboard`) အတွက်ပဲ သီးသန့်ထားချင်တဲ့ ဧည့်ကြိုကောင်တာ (`/app/dashboard/layout.tsx`) ကိုတော့ တစ်တိုက်လုံးသုံး ပင်မဝင်ပေါက်မှာ သွားမထားဘဲ အဲဒီအထပ်မှာပဲ သီးသန့်ထားရတာမျိုး ဖြစ်ပါတယ်။
>
> **သတိပြုရန်:** root layout (`/app/layout.tsx`) ဟာ Next.js application တိုင်းမှာ မဖြစ်မနေ လိုအပ်တာကြောင့် ဖျက်မပစ်မိဖို့ သတိထားပါ။ ပြီးတော့ page အားလုံးမှာ မမြင်စေချင်တဲ့ dashboard သီးသန့် UI တွေကို root layout ထဲ မထည့်ဘဲ သက်ဆိုင်ရာ route folder ထဲက layout မှာသာ ထည့်သင့်ပါတယ်။
>
> > [!question]- dashboard page တွေမှာပဲ သုံးမယ့် SideNav component ကို ဘာကြောင့် root layout (/app/layout.tsx) ထဲ မထည့်ဘဲ /app/dashboard/layout.tsx ထဲ ထည့်ရတာလဲ?
> > **အဖြေ:** root layout ထဲ ထည့်လိုက်တဲ့ UI မှန်သမျှဟာ application ထဲက page အားလုံးကြားမှာ မျှဝေသုံးစွဲသွားမှာ ဖြစ်ပါတယ်။ `SideNav` component ဟာ dashboard page တွေအတွက်သာ သီးသန့်ဖြစ်တာမို့ home page လို တခြား page တွေမှာ မပေါ်စေဖို့ `/app/dashboard/layout.tsx` ထဲမှာပဲ ထည့်ထားရတာ ဖြစ်ပါတယ်။

<!-- AFTER: It’s time to take a quiz! -->
> [!question]- Quiz အဖြေ (AI က ရှာထားတာ၊ မူရင်းအဖြေ မဟုတ်)
> **အဖြေ:** C — Next.js မှာ `layout.tsx` ဖိုင်ရဲ့ ရည်ရွယ်ချက်က page အများကြီးကြားမှာ UI ကို မျှဝေသုံးစွဲဖို့ ဖြစ်ပါတယ်။ "dashboard layout ဖန်တီးခြင်း" အပိုင်းမှာ `<SideNav />` လို navigation UI ကို dashboard page တွေကြား မျှဝေသုံးဖို့ `/app/dashboard/layout.tsx` ကို သုံးခဲ့သလို၊ "Root layout" အပိုင်းမှာလည်း root layout ထဲ ထည့်တဲ့ UI ဟာ application ထဲက page အားလုံးကြားမှာ မျှဝေသုံးစွဲသွားတယ်လို့ ရှင်းပြထားပါတယ်။ (global error handler အဖြစ် လုပ်ဆောင်တာ၊ data fetch လုပ်ပြီး state စီမံခန့်ခွဲတာ၊ application တစ်ခုလုံးရဲ့ entry point အဖြစ် လုပ်ဆောင်တာတွေက layout ဖိုင်ရဲ့ ရည်ရွယ်ချက် မဟုတ်ပါဘူး။)