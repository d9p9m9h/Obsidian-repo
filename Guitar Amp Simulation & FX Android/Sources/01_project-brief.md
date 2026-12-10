# 01 — Project Brief: Low-Latency Guitar Effect App (Android)

> ဒီဖိုင်က Project ရဲ့ "အမှန်တရား" (source of truth) ပါ။ ပြောင်းရမယ်ဆိုရင် chat ထဲမှာ အရင်ဆွေးနွေးပြီးမှ ဖိုင်ကို update လုပ်ပါ။

---

## 1. ရည်ရွယ်ချက်

Electric guitar ကို iRig ဖြင့် Android ဖုန်းနဲ့ချိတ်ပြီး wired headset ကနေ **latency အနည်းဆုံး၊ အသံအရည်အသွေးကောင်းကောင်း** နဲ့ ကြားရတဲ့ guitar effect app တစ်ခု ဆောက်မယ်။

- Amp simulation မပါ၊ အခြေခံ effect တွေကိုပဲ Performance နဲ့ Sound Quality ကို ဦးစားပေးပြီး ဆောက်မယ်။
- ကိုယ်ပိုင်သုံး app (personal utility) ဖြစ်တယ်။ Play Store ထုတ်ဝေဖို့ ရည်ရွယ်ချက် မရှိသေးပါ။

## 2. Device & Hardware

| အချက် | အသေးစိတ် |
|---|---|
| ဖုန်း | Oppo A76 (Android 11/12, ColorOS) |
| Guitar adapter | iRig (passive အမျိုးအစား၊ 6.35mm → 3.5mm) |
| Output | Wired headset (3.5mm) — Bluetooth မသုံး |
| 3.5mm jack | A76 မှာ ပါတယ်လို့ သိထားပေမယ့် **ကိုယ့်ဖုန်းမှာ အတည်မပြုရသေး** |
| Developer Mode | လိုအပ်ရင် ဖွင့်ပေးမယ် (USB debugging) |

## 3. ဦးစားပေးအစီအစဉ်

1. **Latency နည်းခြင်း**
2. **အသံ/Effect quality** (click မရှိ၊ aliasing မရှိ၊ clean signal)
3. **Performance တည်ငြိမ်ခြင်း** (CPU load နိမ့်၊ xrun မရှိ)
4. UI ရိုးရိုးရှင်းရှင်း

## 4. Scope

### In scope (လုပ်မယ်)
- Mono input → mono processing → headset output
- Float32, 48 kHz တစ်မျိုးတည်း
- Effects: **Tuner, Noise Gate, Compressor, Overdrive, Distortion, EQ, Delay, Reverb**
- Presets (သိမ်း/ခေါ်)၊ Diagnostics screen (latency/xrun/DSP load)
- Background မှာ ဆက်လုပ်နိုင်ခြင်း (foreground service)

### Out of scope (မလုပ်ဘူး)
- Stereo output / Stereo effects
- Sample rate အမျိုးမျိုး / Multi-rate
- Amp & cabinet simulation
- Effect အများကြီး (Chorus, Flanger, Phaser စသည်) — နောက်ပိုင်း စဉ်းစားနိုင်
- Recording/Looper/Backing tracks
- Play Store publish

## 5. ဆုံးဖြတ်ချက်များ (Decisions)

| ကိစ္စ | ဆုံးဖြတ်ချက် | အကြောင်းပြချက် |
|---|---|---|
| Platform | Native Android (Kotlin + Jetpack Compose) | Web/Browser audio မှာ latency မြင့် |
| Audio engine | C++ + **Oboe** (AAudio) | Low-latency အတွက် Google အကြံပြု |
| Build tool | Google AI Studio **Build Mode** → မရရင် Android Studio (Plan B) | Vibe-code workflow |
| Flow Music Spaces | မသုံးတော့ (သို့) idea စမ်းဖို့သာ | Standalone Android app မထွက်နိုင်၊ web/PC ဘက်ပဲ |
| Signal | Mono, float32, 48 kHz | ရိုးရှင်း၊ CPU သက်သာ |
| Latency စံနှုန်း | OboeTester baseline +5 ms အတွင်း | ဖုန်းရဲ့ ကန့်သတ်ချက်ထက် မပိုကောင်းနိုင် |

## 6. အောင်မြင်မှု စံနှုန်း

- [ ] Round-trip latency ≤ OboeTester baseline + 5 ms (Effects ပိတ်ထားစဉ်)
- [ ] Effects အကုန်ဖွင့်လည်း DSP load < 50%၊ xrun = 0 (၁၀ မိနစ်)
- [ ] Parameter ရွှေ့တာ/bypass လုပ်တာ click မရှိ
- [ ] Distortion မြင့်မြင့်တင်လည်း fizz/aliasing မသိသာ၊ NaN/Inf မဖြစ်
- [ ] Headset ဖြုတ်/ထိုး၊ ဖုန်းခေါ်ဝင်၊ app ပြောင်းပြီး ပြန်လာလည်း ပုံမှန်
- [ ] ၃၀ မိနစ်ဆက်တိုက် သုံးလည်း ဖုန်းပူလို့ အသံမပျက်

## 7. မသိသေးတာ/အတည်မပြုရသေးတာ (Open Unknowns)

1. **AI Studio Build Mode က NDK/CMake + Oboe ကို support လုပ်မလုပ်** — Prompt 0 နဲ့ စစ်မယ်။
2. Oppo A76 ရဲ့ အမှန်တကယ် round-trip latency (ခန့်မှန်းချက် ၂၀–၅၀ ms၊ OboeTester နဲ့ တိုင်းရန်)
3. 3.5mm jack နဲ့ iRig က mic input အဖြစ် အလုပ်လုပ်/မလုပ် (TRRS pinout တူ/မတူ)
4. iRig မှာ headphone out ပါ/မပါ၊ splitter လိုမလို
5. ColorOS ရဲ့ battery management က foreground service ကို သတ်/မသတ်

## 8. အဆင့်ဆင့် Roadmap

| Phase | အကြောင်းအရာ | ပြီးစီးမှု စံနှုန်း |
|---|---|---|
| P0 | AI Studio capability check (NDK/Oboe) | အဖြေရပြီး Plan A/B ရွေး |
| P1 | Pass-through shell | Guitar တီးတာ headset ကြားရ |
| P2 | Diagnostics (latency, xrun, DSP load) | Baseline နဲ့ နှိုင်းယှဉ်နိုင် |
| P3 | Effect framework + Noise Gate + Compressor | Click မရှိ၊ latency မတိုး |
| P4 | Overdrive + Distortion | Aliasing မရှိ၊ DSP load ထိန်းနိုင် |
| P5 | EQ | Zipper noise မရှိ |
| P6 | Delay + Reverb | Feedback မထိန်းလွတ်ဘူး |
| P7 | Tuner | Open E ကို တည်ငြိမ်ဖတ် |
| P8 | Presets + UI polish + Foreground service | Background မှာဆက်လုပ် |
| P9 | Real-time safety/performance audit | Checklist အကုန်အောင် |

## 9. Working Agreements (Claude နဲ့ လုပ်ပုံ)

- Prompt တစ်ခုကို အဆင့်တစ်ခုပဲ။ ဖုန်းမှာ စမ်းပြီးမှ နောက်တစ်ဆင့်။
- အတည်ပြုပြီးတာနဲ့ ခန့်မှန်းချက်ကို ခွဲပြော။
- Latency/DSP load ကိန်းဂဏန်းတွေကို `06_progress-log.md` မှာ ကိုယ်တိုင်မှတ်။
- Audio callback rule ချိုးဖောက်တဲ့ အကြံကို လက်မခံ (အသေးစိတ် 02_architecture.md)။
- Good version တိုင်း Git commit လုပ်။
- System Instructions (AI Studio အတွက်) နဲ့ Prompt Playbook ကို Obsidian မှာ သိမ်းထားတယ်။ လိုရင် chat ထဲ ကူးထည့်မယ်။
