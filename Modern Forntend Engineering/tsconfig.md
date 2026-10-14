ကောင်းပြီ။ သင်က React component ရေးဖူးပြီး `compilerOptions` တစ်ခုချင်းစီရဲ့ အဓိပ္ပါယ် နားလည်ချင်တာဆိုတော့၊ tsconfig ကို “ဘာလဲ၊ ဘာကြောင့်လိုလဲ၊ ဘယ်လိုအလုပ်လုပ်လဲ” ဆိုတဲ့ mental model ကနေ စသင်ရအောင်။

### 1. tsconfig.json ဆိုတာ ဘာလဲ

TypeScript compiler `tsc` ကို ညွှန်ကြားတဲ့ configuration file ပါ။  
သင်က `.ts` / `.tsx` ရေးတယ်၊ compiler က JavaScript အဖြစ်သို့ compile လုပ်တယ်။ tsconfig က “ဘယ်ဖိုင်တွေကို compile မှာလဲ၊ ဘယ်လို strict ဖြစ်မှာလဲ၊ output ဘယ်ကို ထည့်မှာလဲ” ဆိုတာကို ပြောပေးတယ်။

ရိုးရှင်းတဲ့ analogy:  
React မှာ `next.config.js` ရှိသလို၊ TypeScript မှာ `tsconfig.json` ရှိတယ်။

### 2. အဓိက အပိုင်းနှစ်ခု

```json
{
  "compilerOptions": { ... },
  "include": ["..."],
  "exclude": ["..."]
}
```

* `compilerOptions` – compiler behavior ကို ထိန်းတယ်
* `include` / `exclude` – ဘယ်ဖိုင်တွေကို ထည့်မလဲ၊ ဖယ်မလဲ

### 3. Next.js/React မှာ အရေးကြီးတဲ့ `compilerOptions`

သင့်ပရောဂျက်မှာ ဖြစ်နေတဲ့ `react/jsx-runtime` error ကို ဖြေရှင်းဖို့ အဓိက options တွေ

**`jsx`**
* `preserve` – Next.js က JSX ကို သူ့ဘာသာသူ transform လုပ်တယ်။ Next မှာ ဒါကို သုံးရတယ်။
* `react-jsx` / `react-jsxdev` – TypeScript ကို transform လုပ်ခိုင်းတယ်။

**`moduleResolution`**
* `bundler` – Next.js 13+ / Vite မှာ အသုံးများဆုံး။ `node_modules` ကို bundler style နဲ့ ရှာတယ်။
* `node` – အဟောင်းပုံစံ။

**`target`**
* ES version ကို သတ်မှတ်တယ်။ `ES2022` လောက်က Next.js နဲ့ ကိုက်တယ်။

**`strict`**
* `true` ဆိုရင် TypeScript က ပိုပြင်းထန်တဲ့ type checking လုပ်တယ်။ production code အတွက် အကြံပြုတယ်။

**`skipLibCheck`**
* `true` ဆိုရင် `node_modules` ထဲက type errors ကို skip လုပ်တယ်။ build မြန်တယ်၊ အများစုက ဒါကို သုံးတယ်။

**`esModuleInterop`**
* CommonJS နဲ့ ES Modules ကို ရောသုံးတဲ့အခါ import/export ကို မှန်အောင် ကူညီတယ်။

**`isolatedModules`**
* `true` ဆိုရင် တစ်ဖိုင်ချင်းစီကို သီးခြား compile လုပ်နိုင်တယ်။ Next.js နဲ့ လိုအပ်တယ်။

**`noEmit`**
* `true` ဆိုရင် TypeScript က JS file မထုတ်ဘူး။ Next.js က သူ့ဘာသာသူ handle လုပ်လို့ ဒါကို သုံးတယ်။

### 4. သင့်ပရောဂျက်အတွက် အခြေခံ tsconfig

သင့်မှာ `tsconfig.json` မရှိဘူး။ ဒါက အနီမျဥ်းပြရတဲ့ အဓိကအကြောင်းပါ။

သင်ကိုယ်တိုင် ဖန်တီးကြည့်ပါ။

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

ဒီ config ထဲမှာ ဘယ် option က ဘာလုပ်လဲ ဆိုတာ ခန့်မှန်းကြည့်ပါ။

* `jsx: "preserve"` ကို ဘာကြောင့် Next.js မှာ သုံးရတာလဲ။
* `moduleResolution: "bundler"` က `node` နဲ့ ဘာကွာလဲ။

သင်ရဲ့ ခန့်မှန်းချက်ကို ပြောပြပါ၊ ကျွန်တော်က မှန်မမှန် ပြန်ရှင်းပြပေးမယ်။