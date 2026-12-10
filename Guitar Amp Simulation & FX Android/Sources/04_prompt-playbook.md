# 04 — Prompt Playbook

> Google AI Studio Build Mode (သို့) Android Studio ထဲ AI ကို ပေးမယ့် prompt စုစည်းမှု။
> Prompt တွေကို **English** နဲ့ထားပါ။ ရှင်းပြချက်၊ စမ်းသပ်ချက်တွေကသာ ဗမာလို။
> **System Instructions** (03 ဖိုင်) ကို အရင်ထည့်ထားရမယ်။

---

## 0. အသုံးပြုပုံ စည်းကမ်း

1. **Prompt တစ်ခု = အဆင့်တစ်ခု။** ပို့ → Build → ဖုန်းမှာ install → စမ်းသပ် → အောင်မှ နောက်တစ်ခု။
2. ကောင်းတဲ့ version တိုင်း **Git commit** လုပ် (နောက်ပြဿနာတက်ရင် ပြန်သွားလို့ရအောင်)။
3. Prompt တစ်ခုပြီးတိုင်း Diagnostics ကိန်းဂဏန်း (latency, buffer, xrun, DSP load) ကို `06_progress-log.md` မှာ မှတ်။
4. AI က မတောင်းတဲ့ feature ထပ်ထည့်ရင် → "Only do the step I asked for" ဟု ပြန်သတိပေး။
5. Phase အသစ်မှာ chat/session အသစ်ဖွင့်ပြီး 03 instructions + လိုအပ်တဲ့ spec ကို ပြန်ပေး။

---

## Prompt 0 — Capability Check (code မရေးခိုင်းသေးပါ)

**ရည်ရွယ်ချက်:** AI Studio က NDK/CMake + Oboe ကို support လုပ်မလုပ် အရင်သိရန်။

```
Before writing any code, answer briefly:
1) Can this project include C++ via NDK/CMake and the Oboe library
   (com.google.oboe:oboe via Prefab) in this build environment?
2) Can I install the built app on a physical phone via USB (adb) and use
   RECORD_AUDIO with a wired headset input?
3) If NDK/Oboe is NOT supported here, what is the best alternative, and what
   latency penalty should I expect compared to Oboe?
4) What is uncertain in your answers?
Do not write app code yet.
```

**ရလဒ်အလိုက်:**
- ဟုတ် → Prompt 1 ဆက်
- မဟုတ်/မသေချာ → Plan B (Prompt B1) ကိုသွား

---

## Prompt 1 — Pass-through Shell (Effects မပါ)

**ရည်ရွယ်ချက်:** Guitar → headset ကို latency နည်းနည်းနဲ့ ကြားရတဲ့ app အခွံ။

```
Create the app shell with a working low-latency guitar pass-through. No effects yet.

Engine (C++ / Oboe):
- Full-duplex: mono Float 48 kHz input and output streams,
  PerformanceMode::LowLatency, SharingMode::Exclusive (fallback Shared).
- Input preset Unprocessed (fallback VoicePerformance).
- Prefer the wired headset as input/output device. If the built-in mic is used,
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

**စမ်းသပ်ရန်**
- [ ] Guitar တီးတာ headset နှစ်ဖက်စလုံးမှာ ကြားရ
- [ ] Gain တင်ရင် hum/noise ဘယ်လောက်ရှိ (မှတ်)
- [ ] နားထဲ delay သိသာလား
- [ ] Headset ဖြုတ်/ပြန်ထိုးရင် ပြန်ရ
- [ ] Permission ငြင်းရင် message ကောင်း

**ပြဿနာဖြစ်ရင်:** အောက်က "Utility Prompts" ကိုကြည့်။

---

## Prompt 2 — Diagnostics Screen

**ရည်ရွယ်ချက်:** Latency/Stability ကို တိုင်းတာနိုင်ဖို့။

```
Add a Diagnostics screen. Show live:
- Input and output device type and name (warn if input is built-in mic)
- Actual sample rate, framesPerBurst, bufferSizeInFrames, bufferCapacity
- PerformanceMode and SharingMode actually granted (not just requested)
- stream->calculateLatencyMillis() for input and output (if available)
- Xrun / underrun count
- DSP load % = (time spent in callback) / (callback period), smoothed
  (measure inside the callback using steady_clock, store in an atomic)
- A button "Auto-tune buffer": start at 1 x burst, increase by 1 burst when xruns
  occur, stop when stable for 10 seconds, and show the final value.
Do not add any heavy work to the audio callback.
```

**စမ်းသပ်ရန်**
- [ ] Exclusive/LowLatency ရလား (မရရင် ဘာကြောင့်လဲ)
- [ ] Xrun မရှိတဲ့ အနည်းဆုံး buffer ကို မှတ်
- [ ] **OboeTester baseline နဲ့ နှိုင်းယှဉ်** (≤ baseline + 5 ms)

---

## Prompt 3 — Effect Framework + Noise Gate + Compressor

```
Add the effect framework and two effects. Spec: follow 05_dsp-spec.md values below.
- Effect interface: prepare(sampleRate, maxFrames), process(float*, int),
  setBypass(bool) with a ~10 ms click-free crossfade, reportLatencyFrames().
- Parameter smoothing helper (one-pole, 10-20 ms) used by every effect.
- Enable denormal flushing on the audio thread.
- NoiseGate: threshold (-80..-20 dB, default -55), attack 1 ms, hold 20-100 ms
  (default 50), release 20-300 ms (default 80), hysteresis 3 dB.
  Peak envelope follower, smoothed gain changes, no lookahead.
- Compressor: feed-forward, threshold (-40..0 dB, default -20), ratio
  (1.5:1..10:1, default 3:1), attack 1-50 ms (default 10), release 50-500 ms
  (default 120), soft knee 6 dB, makeup gain, dry/wet mix (parallel
  compression), gain-reduction meter.
- UI: one card per effect with bypass switch and sliders. Fixed chain order
  Gate -> Compressor.
- Show each effect's added latency and DSP load in Diagnostics.
```

**စမ်းသပ်ရန်**
- [ ] Gate ဖွင့်/ပိတ်ရင် click မရှိ
- [ ] Hum ကို Gate က ဖြတ်နိုင်
- [ ] Note tail ကို မကိုက်ဖြတ်
- [ ] Compressor pumping မကြီး၊ latency မတိုး

---

## Prompt 4 — Overdrive + Distortion

```
Add Overdrive and Distortion after the Compressor.
Common: 2x oversampling around the nonlinear stage (low-latency half-band
filters, report the added latency), DC blocker after the nonlinearity,
tone control (one-pole low-pass 1-8 kHz), output level, smoothed parameters.
Add a switch to turn oversampling off for A/B comparison.
- Overdrive: pre-gain 0..30 dB, pre-emphasis high-pass about 200-700 Hz,
  asymmetric soft clipping (tanh-like), tone, level.
- Distortion: pre-gain 10..50 dB, soft/hard clip blend, pre high-pass about
  100-300 Hz, post low-pass to tame fizz, tone, level.
Both must stay stable at maximum gain with no NaN/Inf; add a safety clamp.
Show DSP load and added latency in Diagnostics.
```

**စမ်းသပ်ရန်**
- [ ] Chord တီးရင် muddy မဖြစ်
- [ ] High note မှာ aliasing/fizz မသိသာ
- [ ] Oversampling on/off နှိုင်းယှဉ်၊ latency နဲ့ DSP load တိုင်း
- [ ] Gain အမြင့်ဆုံးမှာ NaN/Inf မရှိ

---

## Prompt 5 — EQ

```
Add a 4-band EQ after Distortion using RBJ biquads (Transposed Direct Form II,
double-precision state if needed for low-frequency filters):
- Low shelf 100 Hz, Peaking 400 Hz (Q 0.8), Peaking 1.5 kHz (Q 0.8),
  High shelf 6 kHz. Each +/-12 dB, default 0.
- Smooth coefficient changes so there are no clicks while moving sliders.
- Optional high-pass filter at 80 Hz (on/off) at the very start of the chain.
Zero added latency. All bands at 0 dB must be transparent.
```

**စမ်းသပ်ရန်**
- [ ] Slider ရွှေ့ရင် zipper noise/click မရှိ
- [ ] 0 dB မှာ အသံမပြောင်း
- [ ] +12 dB တင်ရင် clipping မဖြစ်

---

## Prompt 6 — Delay + Reverb

```
Add Delay then Reverb at the end of the chain.
- Delay: time 20-1000 ms (default 350), feedback 0-90% (hard cap 0.9),
  mix 0-100%, tone low-pass inside the feedback loop (1-6 kHz).
  Pre-allocated circular buffer for 2 s. Fractional delay with interpolation
  (linear or Hermite). Smooth time changes so there is no click.
- Reverb: Freeverb-style mono (8 parallel damped comb filters + 4 series
  all-pass, delay lengths scaled from 44.1 kHz to 48 kHz), room size, damping,
  pre-delay 0-80 ms, mix 0-100%. Fixed buffers, no allocation at runtime.
Both: bypass crossfade, smoothed parameters, mix = 0 must be fully dry.
Show DSP load in Diagnostics.
```

**စမ်းသပ်ရန်**
- [ ] Feedback မြင့်လည်း အသံကျယ်မလာ
- [ ] Time ရွှေ့ရင် click မရှိ
- [ ] Reverb ဖွင့်ရင် DSP load မြင့်လွန်းလား (မှတ်)
- [ ] Tail ကုန်ချိန် CPU spike မရှိ (denormal)

---

## Prompt 7 — Tuner

```
Add a chromatic Tuner.
- The audio callback only copies mono samples into a lock-free SPSC ring buffer.
- A separate worker thread runs pitch detection (YIN or McLeod MPM) on 2048-4096
  sample windows at 48 kHz, covering E2 (82 Hz) to E5 (660 Hz), with
  a confidence threshold and median smoothing over the last few results.
- UI: note name, cents deviation (-50..+50), needle/bar, frequency in Hz,
  reference A4 adjustable 430-450 Hz (default 440).
- "Tuner mode" optionally mutes the output.
- Update the UI about 20-30 times per second. No extra work in the audio callback.
```

**စမ်းသပ်ရန်**
- [ ] Open E (82.4 Hz) ကို တည်ငြိမ်ဖတ်၊ octave error မရှိ
- [ ] Tuner ဖွင့်ထားလို့ xrun မတက်
- [ ] ကြိုးအားလုံး (E A D G B e) စမ်း

---

## Prompt 8 — Presets + UI Polish + Stability

```
Add:
- Preset save/load/rename/delete (Jetpack DataStore or Room), including all
  effect parameters and bypass states. Provide 4 factory presets: Clean, Crunch,
  Lead, Ambient.
- Last-used settings restored on start.
- Foreground service with microphone type so audio continues when the screen is
  off or the app is in the background, with a persistent notification and a
  Stop action.
- Handle audio focus, phone calls, and headset plug/unplug by safely
  pausing and restarting streams.
- Clean, dark, glove-friendly UI with big sliders and a visible master meter.
Do not change DSP code.
```

**စမ်းသပ်ရန်**
- [ ] Preset သိမ်း/ခေါ်မှန်
- [ ] Screen ပိတ်လည်း ဆက်ကြားရ (ColorOS ကသတ်/မသတ်)
- [ ] ဖုန်းခေါ်ဝင်ပြီး ပြန်လာရင် ပုံမှန်
- [ ] ၃၀ မိနစ်ဆက်သုံး၊ ဖုန်းပူလား၊ အသံပျက်လား

---

## Prompt 9 — Audit Pass

```
Audit the whole project for real-time safety and quality. Check the audio
callback path for: allocation, locks, logging, JNI, virtual calls into blocking
code, unbounded loops, denormals, NaN/Inf propagation, and missing parameter
smoothing. List every issue found with file and line, then fix them.
Then list the added latency of every effect and the DSP load measured for
the slowest effect combination. Do not add new features.
```

**စမ်းသပ်ရန်:** 05_dsp-spec.md ရဲ့ **Quality Checklist** အကုန်အောင်ရမယ်။

---

## Utility Prompts (လိုအပ်တဲ့အခါ)

### U1 — Build/Compile Error

```
The build fails with this error. Fix only what is needed, do not refactor or
add features. Explain the cause in 2-3 sentences.

<error log>
```

### U2 — Latency Regression

```
After the last change, latency got worse.
Before: in/out = __ ms, buffer = __, mode = __.
Now:    in/out = __ ms, buffer = __, mode = __.
List the possible causes in order of likelihood based on the code changes
(stream config, buffer size, sharing mode, oversampling, extra buffering).
Then propose the smallest fix. Do not change unrelated code.
```

### U3 — Xruns / Crackling

```
I hear crackling and Diagnostics shows xruns = __, DSP load = __%.
Active effects: <list>. Buffer = __ frames.
Check the callback for real-time violations and expensive operations,
rank the effects by estimated CPU cost, and propose fixes in order
(cheapest first). Do not increase buffer size unless nothing else works.
```

### U4 — Aliasing / Fizz

```
The distortion sounds fizzy on high notes. Review the oversampling and
filtering chain. Propose changes (filter order, post low-pass, 4x option)
and estimate the CPU and latency cost of each. Apply the cheapest effective one.
```

### U5 — Click / Zipper Noise

```
I hear clicks when moving <parameter> / toggling <effect>.
Find every place where a parameter or bypass changes without smoothing or
crossfade and fix them. Do not change the DSP behavior otherwise.
```

### U6 — Code Review (Real-time safety)

```
Review the files I changed: <list>. Focus only on real-time safety, latency,
and correctness. List issues by severity with file and line. Do not rewrite
working code or add features.
```

### U7 — Rule Reminder (AI rule ကျော်လာရင်)

```
Reminder: follow the project rules. Only do the step I asked for. No allocation,
locks, logging or JNI in the audio callback. Do not add latency. Revert any
change that is outside the requested step and tell me what you reverted.
```

---

## Plan B Prompts (AI Studio မှာ NDK/Oboe မရရင်)

### B1 — UI-only Project (AI Studio)

```
Build only the Kotlin/Compose parts of the guitar effect app: screens
(Main, Effect cards, Tuner, Diagnostics, Presets), ViewModel, permission flow,
preset storage. For the audio engine, create an AudioEngine.kt interface with
stub methods (start, stop, setParam(id, value), getMeters()) and a fake
implementation. Do not implement audio yet. The engine will be added in
Android Studio with C++/Oboe.
```

### B2 — Android Studio Engine Setup

```
Add NDK/CMake and the Oboe library to this project, create the C++ engine
files from the architecture below, and connect them through JNI to the
existing AudioEngine.kt interface. Start with the pass-through only
(Prompt 1 requirements). The project must compile and run.

<paste 02_architecture.md>
```

### B3 — Kotlin-only Proof of Concept (နောက်ဆုံးရွေးချယ်စရာ)

```
Create a minimal proof-of-concept using AudioRecord and AudioTrack in low-latency
mode (PERFORMANCE_MODE_LOW_LATENCY), mono float 48 kHz, wired headset, pass-through
only, with a latency readout. This is only to measure the baseline; it is not
the final architecture.
```

---

## Phase နှင့် Prompt ဇယား

| Phase | Prompt | Chat နာမည် |
|---|---|---|
| P0 | Prompt 0 | P0 Capability check |
| P1 | Prompt 1 | P1 Pass-through shell |
| P2 | Prompt 2 | P2 Diagnostics |
| P3 | Prompt 3 | P3 Gate + Compressor |
| P4 | Prompt 4 | P4 Overdrive + Distortion |
| P5 | Prompt 5 | P5 EQ |
| P6 | Prompt 6 | P6 Delay + Reverb |
| P7 | Prompt 7 | P7 Tuner |
| P8 | Prompt 8 | P8 Presets + Service |
| P9 | Prompt 9 | P9 Audit |

---

## Change Log

| ရက်စွဲ | ပြောင်းလဲမှု |
|---|---|
| 2026-12-10 | ပထမ version (Prompt 0–9, Utility U1–U7, Plan B B1–B3) |
