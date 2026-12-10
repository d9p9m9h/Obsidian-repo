# Low-Latency Guitar Effect App (Android) — အဆင့်ဆင့် လမ်းညွှန်

**Target:** Oppo A76 + iRig + Wired headset
**Tool:** Google AI Studio → Build Mode (Plan B: Android Studio)
**ဦးစားပေး:** (၁) Latency နည်းခြင်း (၂) အသံ/Effect Quality (၃) Performance တည်ငြိမ်ခြင်း

---

## 0. အကျဉ်းချုပ်နှင့် ဆုံးဖြတ်ချက်များ

| အချက် | ရွေးချယ်မှု | အကြောင်းပြချက် |
|---|---|---|
| Platform | Native Android (Kotlin + Jetpack Compose) | Browser/Web audio က latency မြင့်တယ် |
| Audio engine | C++ + **Oboe** (AAudio) | Android မှာ low-latency အတွက် Google အကြံပြုတဲ့ လမ်းကြောင်း |
| Signal | Mono in → Mono process → float32 → 48 kHz | Stereo/Sample rate အမျိုးမျိုး မလိုဘူး၊ CPU လည်းသက်သာ |
| Effects | Tuner, Noise Gate, Compressor, Overdrive, Distortion, EQ, Delay, Reverb | Amp simulation မပါ |
| Build tool | AI Studio Build Mode → မရရင် Android Studio | အောက်က "အဆင့် ၂" ကြည့်ပါ |

### AI Studio Build Mode မှာ တစ်ခါတည်း Android app ဆောက်ရင် ကောင်းလား?

- ဟုတ်ပါတယ်၊ ဆောက်လို့ရပါတယ်။ Google က ၂၀၂၆ မေလမှာ AI Studio ထဲမှာ **Kotlin + Jetpack Compose နဲ့ native Android app** တည်ဆောက်လို့ရတယ်လို့ ကြေညာထားတယ်။ Browser ထဲက emulator နဲ့ preview၊ USB cable (adb) နဲ့ ဖုန်းထဲတန်းထည့်၊ ZIP/GitHub နဲ့ Android Studio ကို ပို့လို့ရတယ်။
- **မသေချာတာ:** ပထမ release က "personal utility / simple app" တွေကို အဓိကထားတယ်လို့ ဖော်ပြထားတယ်။ ကျွန်တော်တို့ app က **C++ (NDK) + Oboe** လိုတယ်။ AI Studio ရဲ့ build environment က NDK ကို support လုပ်မလုပ် ကျွန်တော် အတည်မပြုနိုင်ဘူး။ ဒါကြောင့် **အဆင့် ၂ မှာ အရင်စစ်ပါ။**
- **ဆုံးဖြတ်နည်း:**
  - NDK + Oboe ရတယ် → AI Studio မှာပဲ ဆက်လုပ်ပါ။ အကောင်းဆုံး။
  - မရဘူး → AI Studio ကို UI/Kotlin အပိုင်းအတွက်သုံး၊ ZIP export လုပ်ပြီး Android Studio မှာ audio engine ထည့် (Plan B, အပိုင်း ၉)။
  - Kotlin ချည်းပဲ (AudioRecord/AudioTrack) နဲ့ လုပ်လို့ရပေမယ့် latency ပိုမြင့်တာကြောင့် proof-of-concept အတွက်သာ။

---

## 1. Latency မျှော်မှန်းချက် (အတည်ပြုချက်မဟုတ်ဘဲ ခန့်မှန်းချက်)

- Oppo A76 က mid-range ဖုန်း (Snapdragon 680 အဆင့်) ဖြစ်တယ်။ 3.5mm jack ပါတယ်လို့ သိထားပေမယ့် ကိုယ့်ဖုန်းမှာ အတည်ပြုပါ။
- Oboe + AAudio နဲ့ round-trip latency **၂၀–၅၀ ms ကြား** ရနိုင်တယ်လို့ ခန့်မှန်းတယ်။ **၁၅ ms အောက်ကို မမျှော်ပါနဲ့။** ဖုန်း hardware/driver ပေါ်မူတည်တာမို့ တိုင်းမှ သိမယ်။
- **အောင်မြင်မှု စံနှုန်း:** ကိုယ့် app ရဲ့ latency က **OboeTester နဲ့ တိုင်းထားတဲ့ ဒီဖုန်းရဲ့ အကောင်းဆုံးတန်ဖိုးထက် +၅ ms အတွင်း** ဖြစ်ရမယ်။ ဖုန်းကန့်သတ်ချက်ထက် ပိုကောင်းအောင် app က လုပ်လို့မရဘူး၊ မဆိုးအောင်သာ လုပ်လို့ရတယ်။
- Effects (အထူးသဖြင့် oversampling) တစ်ခုချင်း ထည့်တိုင်း latency ထပ်တိုးသလား စစ်ရမယ်။

---

## 2. အဆင့် ၁ — ဖုန်းပြင်ဆင်ခြင်း

### 2.1 Developer Mode + USB debugging
1. Settings → About phone → Version (ColorOS မှာ "Version" ထဲ) → **Build number ကို ၇ ကြိမ်** ဆက်တိုက်နှိပ်။
2. Settings → Additional settings → **Developer options** → **USB debugging = ON**။
3. USB cable နဲ့ PC ချိတ်ပြီး ဖုန်းမှာ "Allow USB debugging?" ပေါ်ရင် Allow။
4. Install မရရင် Developer options ထဲမှာ install-via-USB နဲ့ ပတ်သက်တဲ့ permission option ရှိမရှိ ကြည့်ပါ (ColorOS version အလိုက် နာမည်ကွာတယ်)။

### 2.2 Oppo/ColorOS မှာ App မသတ်သွားအောင်
- Settings → Battery → (App ကိုရွေး) → **Allow background activity** / battery optimization မလုပ်စေနဲ့။
- Auto-launch / Startup manager ထဲမှာ app ကို allow။
- Recent apps ထဲမှာ app ကို lock (ColorOS ရဲ့ aggressive killer ကို ကာကွယ်ရန်)။

### 2.3 အသံ setting
- **Wired headset သာသုံး။ Bluetooth ပိတ်ထား။** (Bluetooth က latency ၁၀၀–၂၀၀ ms ထပ်တိုး)
- Dolby Atmos / Headphone sound effects / Equalizer စတဲ့ system sound effect အားလုံးပိတ်။
- Do Not Disturb ဖွင့်ထား (notification အသံ ဝင်မလာအောင်)။

### 2.4 Hardware ချိတ်ပုံ
- Guitar → iRig (6.35mm) → iRig ရဲ့ 3.5mm plug → ဖုန်း 3.5mm jack။
- iRig မှာ headphone out ရှိရင် headset ကို iRig မှာ ထိုး။ မရှိရင် 3.5mm splitter (mic/headphone ခွဲပေးတဲ့ အမျိုးအစား) လိုမယ်။
- **Speaker နဲ့ မထုတ်ပါနဲ့။** Feedback ဖြစ်မယ်။

### 2.5 OboeTester နဲ့ ဖုန်းရဲ့ baseline latency တိုင်း (code မရေးခင်)
1. Google ရဲ့ open-source **OboeTester** app ကို install (GitHub: google/oboe → apps/OboeTester)။
2. "Round Trip Latency" test ကိုသုံး။ Loopback cable (headphone out → mic in) သို့မဟုတ် တိတ်ဆိတ်တဲ့ အခန်းထဲမှာ speaker ကို mic အနီးထားပြီး တိုင်း။
3. ရလာတဲ့ ms ကို မှတ်ထား။ ဒါက ဒီဖုန်းရဲ့ **အကောင်းဆုံး baseline** ပါ။
4. OboeTester ထဲက Device info မှာ **low-latency / pro audio feature** ပါမပါ၊ native sample rate နဲ့ frames-per-burst ကိုလည်း မှတ်ထား။

---

## 3. အဆင့် ၂ — AI Studio Build Mode စတင်ခြင်း

1. aistudio.google.com → **Build** → Android app ရွေး (UI နာမည်တွေ ပြောင်းနိုင်လို့ အတိအကျမတူနိုင်ပါ)။
2. **System Instructions** နေရာရှိရင် အောက်က text ကို ထည့်။ မရှိရင် ပထမ prompt ရဲ့ အစမှာ ကူးထည့်။

### System Instructions (English ဖြင့်ထားပါ — model က ပိုတိကျစွာ လိုက်နာတယ်)

```
You are a senior Android audio engineer and DSP developer.
Build a native Android app: Kotlin + Jetpack Compose UI, and a C++ real-time audio
engine using Google Oboe (AAudio). Target device: Oppo A76 (Android 11/12),
wired 3.5 mm headset, passive iRig guitar adapter. minSdk 29.

PRIORITIES (in order):
1) Lowest possible round-trip latency
2) Audio quality (clean signal, no clicks, no aliasing artifacts, no zipper noise)
3) CPU stability on a mid-range phone (Snapdragon 680 class)
4) Simple, clear UI

SIGNAL: mono input, mono processing, float32, 48000 Hz. No stereo, no multi-rate.

HARD RULES inside the audio callback:
- No memory allocation, no locks/mutex, no file/network I/O, no logging,
  no JNI calls, no exceptions, no blocking calls.
- Parameters shared with the UI thread use std::atomic.
- Data to other threads (e.g. tuner) uses a lock-free SPSC ring buffer.
- Pre-allocate every buffer in prepare().

QUALITY RULES:
- Smooth every changing parameter (one-pole smoothing, 10-20 ms).
- Flush denormals (ARM64 FPCR.FZ on the audio thread or equivalent).
- DC-block after nonlinear stages.
- Oversample nonlinear effects (2x) and document the added latency.
- Soft limiter at the final output, ceiling about -1 dBFS.
- Click-free bypass (about 10 ms crossfade).

LATENCY RULES:
- No lookahead, no extra buffering, no linear-phase FIR in the main path.
- Every effect must report any latency it adds.

CODE RULES:
- Small files. One class per effect implementing a common Effect interface.
- Brief comments explaining the DSP math.
- The project must compile after every step.
- After each change: list the files changed and how I should test on the phone.
- If a request conflicts with low latency or stability, say so and propose an
  alternative. Do not silently compromise.
```

---

## 4. Architecture

```
┌─────────────────────────────────────────────┐
│ Kotlin + Jetpack Compose (UI thread)        │
│  MainScreen / EffectCards / TunerScreen     │
│  Diagnostics / Presets                      │
└───────────────┬─────────────────────────────┘
                │ JNI (start/stop, setParam, getMeters)
┌───────────────▼─────────────────────────────┐
│ C++ Audio Engine (Oboe)                     │
│  Input stream ─► read (non-blocking) ─┐     │
│  Output stream callback (driver thread)◄┘   │
│     inputGain → Noise Gate → Compressor     │
│     → Overdrive → Distortion → EQ → Delay   │
│     → Reverb → outputGain → SoftLimiter     │
│  Meters (atomics)    Tuner ring buffer ──►  │
└───────────────┬─────────────────────────────┘
                │ SPSC ring buffer
┌───────────────▼─────────────────────────────┐
│ Tuner worker thread (YIN / MPM pitch)       │
└─────────────────────────────────────────────┘
```

### Effect chain order (ပုံမှန် guitar signal flow)
`Noise Gate → Compressor → Overdrive → Distortion → EQ → Delay → Reverb`

### Oboe stream config

| Setting | Input | Output |
|---|---|---|
| PerformanceMode | LowLatency | LowLatency |
| SharingMode | Exclusive (မရရင် Shared) | Exclusive (မရရင် Shared) |
| Format | Float | Float |
| ChannelCount | Mono | Mono (headset နှစ်ဖက်စလုံးကြားရန် channel conversion allowed) |
| SampleRate | 48000 | 48000 |
| InputPreset | Unprocessed (မရရင် VoicePerformance) | — |
| Callback | Output callback က driver ပါလိုက်ပြီး input ကို non-blocking read | Data callback |
| Buffer size | burst size × 2 ကနေစ၊ xrun မဖြစ်မှ တိုး | burst size × 2 ကနေစ |

- Oboe repo ထဲက **`LiveEffect` sample** က input→output full-duplex ပုံစံ ဖြစ်တယ်။ AI ကို ဒီပုံစံအတိုင်းလုပ်ခိုင်းနိုင်ပါတယ်။
- Input device ကို built-in mic မဟုတ်ဘဲ **wired headset (TYPE_WIRED_HEADSET) ကိုရွေး**။ Built-in mic ကို ရွေးမိနေရင် UI မှာ warning ပြ။
- Headset ဖြုတ်/ထိုးရင် stream disconnect ဖြစ်မယ်၊ **auto restart** လုပ်ရမယ်။

### Folder structure

```
app/src/main/
├─ java/.../
│  ├─ MainActivity.kt
│  ├─ audio/AudioEngine.kt           (JNI wrapper)
│  ├─ ui/MainScreen.kt, EffectCard.kt, TunerScreen.kt, DiagnosticsScreen.kt
│  └─ data/PresetStore.kt
└─ cpp/
   ├─ CMakeLists.txt
   ├─ jni_bridge.cpp
   ├─ engine/AudioEngine.cpp/.h       (Oboe full-duplex)
   ├─ dsp/Effect.h                    (interface)
   ├─ dsp/NoiseGate.cpp/.h
   ├─ dsp/Compressor.cpp/.h
   ├─ dsp/Overdrive.cpp/.h
   ├─ dsp/Distortion.cpp/.h
   ├─ dsp/Biquad.h, Eq.cpp/.h
   ├─ dsp/Delay.cpp/.h
   ├─ dsp/Reverb.cpp/.h
   ├─ dsp/Oversampler.h, DcBlocker.h, SoftLimiter.h, ParamSmoother.h
   └─ tuner/Tuner.cpp/.h, RingBuffer.h
```

---

## 5. Prompt အစီအစဉ် (တစ်ဆင့်ချင်း — နောက်တစ်ဆင့်မသွားခင် စမ်းသပ်ပါ)

> စည်းကမ်း: Prompt တစ်ခုပေးပြီး build → ဖုန်းမှာ install → စမ်းသပ် → အောင်မှ နောက်တစ်ခု။ အားလုံးကို တစ်ခါတည်းမပေးပါနဲ့။

### Prompt 0 — ဖြစ်နိုင်ခြေစစ်ခြင်း (code မရေးခိုင်းသေးပါ)

```
Before writing any code, answer briefly:
1) Can this project include C++ via NDK/CMake and the Oboe library
   (com.google.oboe:oboe via Prefab) in this build environment?
2) Can I install the built app on a physical phone via USB (adb) and use
   RECORD_AUDIO with a wired headset input?
3) If NDK/Oboe is NOT supported here, what is the best alternative, and what
   latency penalty should I expect compared to Oboe?
Do not write app code yet.
```

**ရလဒ်အလိုက်:** (၁) ဟုတ် → Prompt 1 ဆက်။ (၂) မဟုတ် → အပိုင်း ၉ Plan B။

### Prompt 1 — Pass-through Shell (Effects မပါ)

```
Create the app shell with a working low-latency guitar pass-through. No effects yet.

Engine (C++ / Oboe):
- Full-duplex: mono Float 48 kHz input and output streams,
  PerformanceMode::LowLatency, SharingMode::Exclusive (fallback Shared).
- Input preset Unprocessed (fallback VoicePerformance).
- Prefer the wired headset as input/output device; if the built-in mic is used,
  tell the UI.
- Output callback drives processing. Read input non-blocking inside it.
- Buffer size starts at 2 x framesPerBurst.
- Chain: inputGain -> EffectChain (empty, vector of Effect interface with
  process(float* buf, int frames)) -> outputGain -> soft limiter.
- Parameters via std::atomic. Restart streams on disconnect.
- Follow the audio-callback hard rules in the system instructions.

UI (Compose, dark theme, large touch targets):
- RECORD_AUDIO permission flow with clear messages.
- Big Start/Stop button. Starts muted. Mute toggle.
- Input gain slider, output volume slider, input level meter.
- Warning text: "Use wired headphones only. No speakers."
- Keep screen on while running.

Explain each file briefly and how to build and install it.
```

**စမ်းသပ်ရန်:**
- [ ] Guitar တီးတာ headset ထဲကြားရလား၊ နှစ်ဖက်စလုံးကြားလား
- [ ] Gain တင်ရင် hum/noise ဘယ်လောက်ရှိလဲ
- [ ] နားထဲမှာ delay သိသာလား (OboeTester ရလဒ်နဲ့ နှိုင်းယှဉ်ဖို့ Prompt 2 ကိုဆက်)
- [ ] Headset ဖြုတ်/ပြန်ထိုးရင် ပြန်ရလား

### Prompt 2 — Diagnostics Screen (Latency/Stability တိုင်းတာမှု)

```
Add a Diagnostics screen. Show live:
- Input and output device type and name (warn if input is built-in mic)
- Sample rate actual, framesPerBurst, bufferSizeInFrames, bufferCapacity
- PerformanceMode and SharingMode actually granted (not just requested)
- stream->calculateLatencyMillis() for input and output (if available)
- Xrun / underrun count
- DSP load % = (time spent in callback) / (callback period), smoothed
  (measure inside the callback using steady_clock, store in an atomic)
- A button "Auto-tune buffer": start at 1 x burst, increase by 1 burst when xruns
  occur, stop when stable for 10 seconds, and show the final value.
Do not add any heavy work to the audio callback.
```

**စမ်းသပ်ရန်:** Exclusive/LowLatency ကို မရရင် ဘာကြောင့်လဲ ကြည့်။ Buffer ကို အနည်းဆုံးထားလို့ xrun မရှိတဲ့ တန်ဖိုးကို မှတ်ထား။ **ဒီတန်ဖိုးနဲ့ OboeTester baseline ကို နှိုင်းယှဉ်ပါ (အပိုင်း ၁ စံနှုန်း)။**

### Prompt 3 — Effect Framework + Noise Gate + Compressor

```
Add the effect framework and two effects.
- Effect interface: prepare(sampleRate, maxFrames), process(float*, int),
  setBypass(bool) with a ~10 ms click-free crossfade, reportLatencyFrames().
- Parameter smoothing helper (one-pole, 10-20 ms) used by every effect.
- Enable denormal flushing on the audio thread.
- NoiseGate: threshold (-80..-20 dB, default -55), attack 1 ms, hold 20-100 ms
  (default 50), release 20-300 ms (default 80), hysteresis 3 dB.
  Envelope follower (peak with fast attack/slow release). Smooth gain changes.
  No lookahead.
- Compressor: feed-forward, threshold (-40..0 dB, default -20), ratio
  (1.5:1..10:1, default 3:1), attack 1-50 ms (default 10), release 50-500 ms
  (default 120), soft knee 6 dB, makeup gain, dry/wet mix (parallel
  compression), gain-reduction meter.
- UI: one card per effect with bypass switch and sliders; effects are in
  the fixed chain order Gate -> Compressor.
```

**စမ်းသပ်ရန်:** Gate ပိတ်/ဖွင့်တဲ့အခါ "ကြောင်" click မရှိရမယ်။ Gain တင်ထားတဲ့ hum ကို Gate က ဖြတ်နိုင်လား။ Compressor ဖွင့်တာနဲ့ latency မတိုးရဘူး (Diagnostics ကြည့်)။

### Prompt 4 — Overdrive + Distortion (အရည်အသွေးအတွက် အရေးကြီးဆုံးအပိုင်း)

```
Add Overdrive and Distortion after the Compressor.
Common: 2x oversampling around the nonlinear stage (low-latency half-band
filters, report the added latency), DC blocker after the nonlinearity,
tone control (one-pole low-pass 1-8 kHz), output level, smoothed parameters.
- Overdrive: pre-gain 0..30 dB, pre-emphasis high-pass about 200-700 Hz
  (to keep low end tight), asymmetric soft clipping (tanh-like), tone, level.
- Distortion: pre-gain 10..50 dB, harder clipping (diode-like / hard-clip blend),
  pre high-pass about 100-300 Hz, post low-pass to tame fizz, tone, level.
Both must stay stable at maximum gain with no NaN/Inf; add a safety clamp.
Show DSP load in Diagnostics and report the added latency.
```

**စမ်းသပ်ရန်:** Distortion အဆုံးမှာ "fizz"/aliasing (အသံကြမ်းပြီး ပါးပြားတဲ့ ဖန်သီးသံ) ရှိလား။ DSP load % ဘယ်လောက်တက်လဲ (၅၀% အောက်ထားချင်တယ်)။ Latency တက်လား။ တက်ရင် oversampling ကို ပိတ်/ပြောင်းစမ်းဖို့ switch ထည့်ခိုင်းပါ။

### Prompt 5 — EQ

```
Add a 4-band EQ after Distortion using RBJ biquads (Transposed Direct Form II,
double precision state if needed for the low-frequency filters):
- Low shelf 100 Hz, Peaking 400 Hz (Q 0.8), Peaking 1.5 kHz (Q 0.8),
  High shelf 6 kHz. Each +/-12 dB, default 0.
- Smooth coefficient changes so there are no clicks while moving sliders.
- Optional high-pass filter 80 Hz (on/off) at the very start of the chain
  to remove rumble.
Zero added latency.
```

### Prompt 6 — Delay + Reverb

```
Add Delay then Reverb at the end of the chain.
- Delay: time 20-1000 ms (default 350), feedback 0-90% (hard cap 0.9),
  mix 0-100%, tone low-pass inside the feedback loop (1-6 kHz).
  Pre-allocated circular buffer for 2 s. Fractional delay with interpolation
  (linear or Hermite). When time changes, smooth it so there is no pitch
  glitch or click.
- Reverb: Freeverb-style mono (8 parallel damped comb filters + 4 series
  all-pass), room size, damping, pre-delay 0-80 ms, mix 0-100%.
  Keep CPU low; mono only. Fixed buffers, no allocation at runtime.
Both effects: bypass crossfade, smoothed parameters, mix = 0 must be fully dry.
```

**စမ်းသပ်ရန်:** Delay feedback တက်လို့ မထိန်းနိုင်ဘဲ အသံကြီးမလာရဘူး။ Reverb ဖွင့်လို့ DSP load တက်တာ ကြည့်။ Dry signal ရဲ့ latency မတက်ရဘူး (wet ကသာ နောက်ကျတာ ပုံမှန်)။

### Prompt 7 — Tuner

```
Add a chromatic Tuner.
- The audio callback only copies mono samples into a lock-free SPSC ring buffer.
- A separate worker thread runs pitch detection (YIN or McLeod MPM) on 2048-4096
  sample windows at 48 kHz, covering E2 (82 Hz) to E5 (660 Hz), with
  a confidence threshold.
- UI: note name, cents deviation (-50..+50), a needle/bar, frequency in Hz,
  reference A4 adjustable 430-450 Hz (default 440).
- "Tuner mode" mutes the output (optional switch) so the player can tune silently.
- Update the UI about 20-30 times per second. No extra work in the audio callback.
```

**စမ်းသပ်ရန်:** Open E string (82.4 Hz) ကို တည်ငြိမ်စွာ ဖတ်နိုင်လား၊ octave error မရှိလား။ Tuner ဖွင့်ထားလို့ audio xrun မတက်ရဘူး။

### Prompt 8 — Presets + UI Polish + Stability

```
Add:
- Preset save/load/rename/delete (Jetpack DataStore or Room), including all
  effect parameters and bypass states. Provide 4 factory presets: Clean, Crunch,
  Lead, Ambient.
- Last-used settings restored on start.
- Foreground service with microphone type so audio continues when the screen is
  off or the app is in the background, with a persistent notification and
  Stop action.
- Handle audio focus, phone calls, and headset plug/unplug by safely
  pausing and restarting streams.
- Clean, dark, glove-friendly UI with big sliders and a visible master meter.
```

### Prompt 9 — Audit Pass (Real-time safety + Performance)

```
Audit the whole project for real-time safety and quality. Check the audio
callback path for: allocation, locks, logging, JNI, virtual calls into blocking
code, unbounded loops, denormals, NaN/Inf propagation, and missing parameter
smoothing. List every issue found with file and line, then fix them.
Then list the added latency of every effect and the DSP load measured on
the slowest effect combination. Do not add new features.
```

---

## 6. DSP Spec အကျဉ်း (Reference)

| Effect | အဓိက Parameter | Default | မှတ်ချက် |
|---|---|---|---|
| Noise Gate | Threshold, Attack, Hold, Release, Hysteresis | -55 dB / 1 ms / 50 ms / 80 ms / 3 dB | Lookahead မသုံး (latency မတိုးအောင်) |
| Compressor | Threshold, Ratio, Attack, Release, Knee, Makeup, Mix | -20 dB / 3:1 / 10 ms / 120 ms / 6 dB | Parallel mix ပါ |
| Overdrive | Drive, Tone, Level | 10 dB / 4 kHz / 0 dB | Soft clip, 2x oversample |
| Distortion | Gain, Tone, Level | 25 dB / 3 kHz / -6 dB | Harder clip, 2x oversample |
| EQ | 4 band ±12 dB | 0 dB | Biquad, latency 0 |
| Delay | Time, Feedback, Mix, Tone | 350 ms / 30% / 20% / 3 kHz | Feedback cap 90% |
| Reverb | Size, Damping, Pre-delay, Mix | 50% / 50% / 10 ms / 15% | Freeverb-style mono |
| Tuner | Reference A4 | 440 Hz | Worker thread |

---

## 7. Quality & Performance Checklist

- [ ] Callback ထဲမှာ allocation/lock/log/JNI မရှိ
- [ ] Parameter ရွှေ့တိုင်း click/zipper noise မရှိ
- [ ] Bypass ဖွင့်/ပိတ်တိုင်း click မရှိ
- [ ] Distortion ကို အမြင့်ဆုံးတင်လည်း NaN/Inf မဖြစ်ဘူး၊ Output limiter က ကာတယ်
- [ ] Denormal ကြောင့် CPU spike မရှိ (Reverb/Delay tail ကုန်ချိန်ကြည့်)
- [ ] DSP load အလုံးစုံ ၅၀% အောက်၊ xrun = 0 (၁၀ မိနစ် စမ်း)
- [ ] ဖုန်းပူလာတဲ့အခါ (thermal throttling) စမ်း၊ ၃၀ မိနစ်ဆက်တိုက်
- [ ] Headset ဖြုတ်/ထိုး၊ ဖုန်းခေါ်ဝင်၊ app ပြောင်းပြီး ပြန်ဝင်လည်း အလုပ်လုပ်
- [ ] Latency က OboeTester baseline +5 ms အတွင်း (အပိုင်း ၁)

---

## 8. ဖုန်းထဲ Install လုပ်ပုံ

1. PC ရဲ့ Chrome နဲ့ AI Studio ဖွင့်၊ ဖုန်းကို USB ချိတ်၊ USB debugging ခွင့်ပြု။
2. AI Studio ထဲက install/run (adb) button ကိုသုံးပြီး ဖုန်းမှာ install။ (Play internal test track နဲ့လည်း ပို့လို့ရပေမယ့် Google Play developer account လိုမယ်။)
3. ပထမဆုံး run မှာ Microphone permission ခွင့်ပြု။
4. အဆင်မပြေရင် ZIP download လုပ်ပြီး Android Studio နဲ့ ဖွင့် → Run။

---

## 9. Plan B — AI Studio မှာ NDK/Oboe မရရင်

1. AI Studio မှာ **UI + Kotlin logic အပိုင်း** (Compose screens, presets, permission flow) ကိုပဲ အရင်ဆောက်။
2. **ZIP download (သို့) GitHub export** → **Android Studio** မှာ ဖွင့်။
3. Android Studio မှာ NDK + CMake install၊ Oboe dependency (`com.google.oboe:oboe`) ထည့်။
4. Audio engine အပိုင်း (အပိုင်း ၄ architecture + Prompt 1–9) ကို **Gemini in Android Studio** (သို့) သင်သုံးနေတဲ့ AI coding tool နဲ့ ဆက်လုပ်။ System Instructions နဲ့ Prompt တွေက အတူတူပဲသုံးလို့ရတယ်။
5. **Kotlin-only (AudioRecord + AudioTrack, low-latency mode)** က လုပ်ရလွယ်ပေမယ့် latency ပိုမြင့်တတ်ပါတယ်။ Proof-of-concept အတွက်သာ သုံးပါ၊ ပင်မ app အတွက် မသင့်ပါ။

---

## 10. ပြဿနာဖြေရှင်း

| ပြဿနာ | ဖြစ်နိုင်တဲ့အကြောင်း | ဖြေရှင်းနည်း |
|---|---|---|
| Latency မြင့် | Shared mode / Exclusive မရ / buffer ကြီး | Diagnostics ကြည့်၊ built-in mic မဟုတ်ကြောင်းစစ်၊ buffer = burst ×2 |
| အသံ ကျိုးကျိုးပြတ်ပြတ် | Xrun | Buffer တစ်ဆင့်တိုး၊ effect ဖြုတ်ပြီး DSP load ကြည့် |
| Hum/Noise များ | iRig passive signal နိမ့်၊ ခဲဖြတ် | Input gain တင်၊ Noise Gate၊ ကြိုး/ပတ်ဝန်းကျင်စစ် |
| Feedback ဆူသံ | Speaker သုံး | Wired headset သာသုံး |
| Distortion မှာ fizz | Aliasing | Oversampling စစ်၊ post low-pass တိုး |
| App နောက်ခံမှာ ရပ်သွား | ColorOS battery killer | အပိုင်း 2.2 + Foreground service |
| Stream fail | Permission / Exclusive မရ | Permission စစ်၊ Shared fallback |
| ဖုန်းပူပြီး အသံပျက် | Thermal throttling | DSP load လျှော့၊ Reverb/Oversampling ပေါ့ပါးအောင် |

---

## 11. Iteration Loop (AI ဆီ Bug report ပို့ပုံ)

```
Problem: <ဘာဖြစ်လဲ — အသံ/Latency/Crash>
Prompt/Step: <ဘယ် prompt ပြီးနောက်>
Device: Oppo A76, wired headset, passive iRig
Diagnostics: Latency in/out = __ ms, buffer = __, mode = __, xruns = __, DSP load = __%
Steps to reproduce: ...
Expected: ...
Actual: ...
Constraint: Do not break real-time safety rules or add latency.
```

အကြံ: Prompt တစ်ခုပြီးတိုင်း ကောင်းတဲ့ version ကို **Git commit** (သို့) ZIP backup လုပ်ထား။ နောက် prompt က ကြိုတင်ကောင်းနေတာကို ဖျက်မိရင် ပြန်သွားလို့ရအောင်ပါ။
