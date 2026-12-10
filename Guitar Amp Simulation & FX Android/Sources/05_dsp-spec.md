# 05 — DSP Spec

> Effect တစ်ခုချင်းစီရဲ့ parameter၊ algorithm၊ quality rule နဲ့ စမ်းသပ်ချက်။
> အားလုံး **mono, float32, 48 kHz** ဖြစ်တယ်။ Parameter တန်ဖိုးတွေက စတင်ရန် အကြံပြုချက်ဖြစ်ပြီး နားထောင်ပြီး ညှိနိုင်တယ်။

---

## 0. Global Rules (Effect အားလုံးအတွက်)

| Rule | အသေးစိတ် |
|---|---|
| Parameter smoothing | One-pole smoothing 10–20 ms (gain/frequency/mix အားလုံး) |
| Bypass | ≈10 ms crossfade (click မရှိ) |
| Denormals | Audio thread မှာ flush-to-zero (ARM64 FPCR.FZ) |
| DC blocker | Nonlinear stage ပြီးတိုင်း (one-pole HPF ≈ 20 Hz) |
| NaN/Inf | Output မှာ safety clamp၊ ဖြစ်ရင် state reset |
| Lookahead | မသုံး (latency မတိုးအောင်) |
| Allocation | Callback ထဲ မရှိ၊ `prepare()` မှာ ကြိုချ |
| Float precision | float32၊ low-frequency biquad state ကိုသာ double သုံးနိုင် |
| Latency report | Effect တိုင်း `reportLatencyFrames()` ပြန် |

**Chain order:** `[HPF 80Hz optional] → Noise Gate → Compressor → Overdrive → Distortion → EQ → Delay → Reverb → outputGain → SoftLimiter`

---

## 1. Input HPF (optional)

- First-order/biquad high-pass **80 Hz** (on/off)၊ rumble ဖယ်ရန်
- Latency 0

---

## 2. Noise Gate

| Parameter | Range | Default |
|---|---|---|
| Threshold | -80 … -20 dB | -55 dB |
| Attack | 0.5 … 10 ms | 1 ms |
| Hold | 20 … 100 ms | 50 ms |
| Release | 20 … 300 ms | 80 ms |
| Hysteresis | 0 … 6 dB | 3 dB |

**Algorithm**
- Envelope follower (peak): fast attack၊ slow release။ `coef = exp(-1 / (sr · t))`
- State machine: Open threshold = T၊ Close threshold = T − hysteresis
- Close မဖြစ်ခင် Hold timer ကုန်ရမယ်
- Gain ကို attack/release နဲ့ smooth လုပ် (အသံထိုးဖြတ်တာ/click မဖြစ်စေရန်)
- Closed gain = 0 (သို့) အနည်းငယ်သာထား (≈ -60 dB) — နားထောင်ပြီးရွေး

**စမ်းသပ်ချက်**
- [ ] Hum/noise ကို ဖြတ်နိုင်
- [ ] Note ရဲ့ အဆုံး (sustain tail) ကို မကိုက်ဖြတ်ဘဲ သဘာဝကျစွာ ပိတ်
- [ ] Open/Close မှာ click မရှိ
- Latency: **0**

---

## 3. Compressor

| Parameter | Range | Default |
|---|---|---|
| Threshold | -40 … 0 dB | -20 dB |
| Ratio | 1.5:1 … 10:1 | 3:1 |
| Attack | 1 … 50 ms | 10 ms |
| Release | 50 … 500 ms | 120 ms |
| Knee | 0 … 12 dB | 6 dB |
| Makeup | 0 … 24 dB | 0 dB (auto-makeup option) |
| Mix | 0 … 100% | 100% (parallel compression အတွက် လျှော့နိုင်) |

**Algorithm**
- Feed-forward၊ detector = peak (RMS option ၁၀ ms window)
- Gain computer (dB domain) soft-knee:
  - `x < T − K/2` → no reduction
  - `|x − T| ≤ K/2` → quadratic knee interpolation
  - `x > T + K/2` → `T + (x − T)/R`
- Gain reduction ကို attack/release နဲ့ smooth
- Gain-reduction meter (UI)

**စမ်းသပ်ချက်**
- [ ] Pumping/breathing မကြီး
- [ ] Noise floor ကို makeup နဲ့ မတင်လွန်း
- [ ] Mix = 0 မှာ fully dry
- Latency: **0**

---

## 4. Overdrive

| Parameter | Range | Default |
|---|---|---|
| Drive (pre-gain) | 0 … 30 dB | 10 dB |
| Tone (low-pass) | 1 … 8 kHz | 4 kHz |
| Level | -24 … +6 dB | 0 dB |

**Algorithm**
- Pre-emphasis HPF ≈ 200–700 Hz (low end တင်းစေရန်)
- Asymmetric soft clip: `y = tanh(g·x + b) − tanh(b)` (b ≈ 0.05–0.2)
- **2× oversampling** (nonlinear stage ပတ်လည်)၊ low-latency half-band filter
- Post: DC blocker → Tone LPF → Level

**စမ်းသပ်ချက်**
- [ ] Chord တီးရင် muddy မဖြစ်
- [ ] Aliasing (ဖန်သီးသံ/fizz) မသိသာ
- [ ] Added latency ကို Diagnostics မှာ တိုင်း
- Latency: oversampler ပေါ်မူတည် (ရည်မှန်း **< 1 ms**)

---

## 5. Distortion

| Parameter | Range | Default |
|---|---|---|
| Gain | 10 … 50 dB | 25 dB |
| Clip shape (soft↔hard) | 0 … 100% | 60% |
| Tone (post low-pass) | 1 … 8 kHz | 3 kHz |
| Level | -24 … +6 dB | -6 dB |

**Algorithm**
- Pre HPF ≈ 100–300 Hz
- Clipper: soft (tanh) နဲ့ hard/diode-like clip ကို blend
- **2× oversampling** (CPU ရရင် 4× option)
- Post LPF နဲ့ fizz ကိုလျှော့၊ DC blocker၊ Level
- Maximum gain မှာလည်း stable (NaN/Inf မဖြစ်၊ clamp ပါ)

**စမ်းသပ်ချက်**
- [ ] High note မှာ aliasing မကြားရ
- [ ] Noise Gate နဲ့ တွဲသုံးရင် hiss ကို ထိန်းနိုင်
- [ ] DSP load မြင့်လွန်းရင် oversampling off switch နဲ့ နှိုင်းယှဉ်
- Latency: oversampler ပေါ်မူတည် (ရည်မှန်း **< 1 ms**)

---

## 6. EQ (4-band)

| Band | Type | Frequency | Q | Gain |
|---|---|---|---|---|
| Low | Low shelf | 100 Hz | — | ±12 dB |
| Mid 1 | Peaking | 400 Hz | 0.8 | ±12 dB |
| Mid 2 | Peaking | 1.5 kHz | 0.8 | ±12 dB |
| High | High shelf | 6 kHz | — | ±12 dB |

**Algorithm**
- RBJ Audio EQ Cookbook biquads၊ Transposed Direct Form II
- Low-frequency filter state ကို double precision သုံးနိုင်
- Gain/frequency ပြောင်းရင် coefficient ကို smooth (block တစ်ခုအတွင်း interpolate)
- Default 0 dB ဆိုရင် bypass နဲ့ တူညီရမယ်

**စမ်းသပ်ချက်**
- [ ] Slider ရွှေ့ရင် zipper noise/click မရှိ
- [ ] +12 dB အမြင့်မှာ clipping မဖြစ် (output limiter ကြည့်)
- Latency: **0**

---

## 7. Delay

| Parameter | Range | Default |
|---|---|---|
| Time | 20 … 1000 ms | 350 ms |
| Feedback | 0 … 90% (hard cap 0.9) | 30% |
| Mix | 0 … 100% | 20% |
| Tone (feedback LPF) | 1 … 6 kHz | 3 kHz |

**Algorithm**
- Circular buffer ၂ စက္ကန့်စာ (48000 × 2 = 96000 samples) ကြိုချ
- Fractional delay interpolation (linear သို့ Hermite)
- Time ပြောင်းရင် smooth (50 ms) — pitch glitch/click မဖြစ်စေရန်
- Feedback loop ထဲမှာ LPF (analog-style darkening)
- Mix = 0 မှာ fully dry

**စမ်းသပ်ချက်**
- [ ] Feedback 90% မှာ ထိန်းလွတ်ပြီး မကျယ်လာ
- [ ] Time ကို ရွှေ့ရင် pitch-sweep အသံသာ၊ click မရှိ
- Latency: Dry path **0** (wet ကသာ delay ပါတာ ပုံမှန်)

---

## 8. Reverb

| Parameter | Range | Default |
|---|---|---|
| Room size | 0 … 100% | 50% |
| Damping | 0 … 100% | 50% |
| Pre-delay | 0 … 80 ms | 10 ms |
| Mix | 0 … 100% | 15% |

**Algorithm (Freeverb-style, mono)**
- 8 parallel damped comb filters + 4 series all-pass
- Freeverb delay lengths (44.1 kHz မှာ): comb = 1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617၊ all-pass = 556, 441, 341, 225
  → 48 kHz အတွက် `× (48000 / 44100)` နဲ့ scale
- Comb feedback = `0.7 + size × 0.28`၊ damping = comb feedback ထဲ one-pole LPF
- Input gain ≈ 0.015 (fixed)၊ pre-delay buffer ကြိုချ
- Mono သာ၊ allocation မရှိ

**စမ်းသပ်ချက်**
- [ ] Metallic ringing မကြီး၊ tail သဘာဝကျ
- [ ] DSP load ကို အတိုင်းအတာနဲ့ ထိန်း
- [ ] Mix = 0 မှာ fully dry၊ tail ကုန်ချိန် denormal CPU spike မရှိ
- Latency: Dry path **0**

---

## 9. Output Soft Limiter

- Ceiling ≈ **-1 dBFS**၊ lookahead မသုံး
- Soft-clip/tanh-style (hard clip မဖြစ်စေ)
- Clip ဖြစ်တဲ့ အကြိမ်ကို meter ပေါ်မှာ indicator ပြ

---

## 10. Tuner

| Parameter | တန်ဖိုး |
|---|---|
| Algorithm | YIN သို့ McLeod MPM |
| Window | 2048–4096 samples (48 kHz) |
| Detect range | E2 (82 Hz) … E5 (660 Hz) (low tuning လိုရင် နောက်မှ တိုး) |
| Reference A4 | 430–450 Hz (default 440) |
| UI update | ≈ 20–30 Hz |

**Algorithm/Threading**
- Audio callback က mono sample တွေကို lock-free SPSC ring buffer ထဲပဲ copy
- Worker thread က pitch detection လုပ်၊ result ကို atomic/queue နဲ့ UI ပို့
- Confidence threshold (YIN threshold ≈ 0.10–0.15)၊ confidence နိမ့်ရင် result မပြ
- Cents = `1200 · log2(f / f_ref_note)`၊ median filter (3–5 ခု) နဲ့ တည်ငြိမ်စေ
- "Tuner mode" မှာ output mute option

**စမ်းသပ်ချက်**
- [ ] Open E (82.4 Hz) ကို တည်ငြိမ်ဖတ်၊ octave error မရှိ
- [ ] Tuner ဖွင့်ထားလို့ xrun မတက်
- Latency: Audio path မှာ **0** (သီးသန့် thread)

---

## 11. Performance Targets

| အချက် | ပစ်မှတ် |
|---|---|
| DSP load (effect အကုန်ဖွင့်) | < 50% ၊ အဆိုးဆုံး < 70% |
| Xrun | 0 (၁၀ မိနစ်ဆက်တိုက်) |
| Added latency (effects ဖွင့်) | Baseline ကို အလွန်မထိ (oversampling အတွက်သာ အနည်းငယ်) |
| ၃၀ မိနစ်ဆက်သုံး | ဖုန်းပူလို့ throttling/အသံပျက်မှု မရှိ |

DSP load = (callback ထဲသုံးတဲ့ အချိန်) ÷ (callback period)။ Callback ထဲမှာ `steady_clock` နဲ့တိုင်းပြီး atomic ထဲသိမ်း၊ smoothing လုပ်ပြီး Diagnostics မှာပြ။

---

## 12. Quality Checklist (Release မတိုင်ခင်)

- [ ] Parameter ရွှေ့တိုင်း click/zipper noise မရှိ
- [ ] Bypass on/off တိုင်း click မရှိ
- [ ] Distortion အမြင့်ဆုံးမှာ NaN/Inf မရှိ၊ Limiter ကာ
- [ ] Denormal CPU spike မရှိ (Reverb/Delay tail)
- [ ] Mix = 0 / Bypass မှာ signal bit-transparent နီးပါး
- [ ] Effect တိုင်းရဲ့ added latency ကို Diagnostics မှာ မှတ်
- [ ] Audio callback ထဲ allocation/lock/log/JNI မရှိ (code audit)
