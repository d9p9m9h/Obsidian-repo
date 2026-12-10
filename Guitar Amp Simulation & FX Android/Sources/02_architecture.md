# 02 — Architecture

> Low-latency Android guitar effect app။ Kotlin + Jetpack Compose (UI) နဲ့ C++/Oboe (Audio engine)။

---

## 1. အလွှာများ

```
┌─────────────────────────────────────────────┐
│ Kotlin + Jetpack Compose (UI thread)        │
│  MainScreen / EffectCards / TunerScreen     │
│  DiagnosticsScreen / Presets                │
└───────────────┬─────────────────────────────┘
                │ JNI (start/stop, setParam, getMeters)
┌───────────────▼─────────────────────────────┐
│ C++ Audio Engine (Oboe)                     │
│  Input stream  ─► non-blocking read ──┐     │
│  Output stream callback (driver thread)◄┘   │
│    inputGain → [HPF 80Hz optional]          │
│    → Noise Gate → Compressor → Overdrive    │
│    → Distortion → EQ → Delay → Reverb       │
│    → outputGain → SoftLimiter               │
│  Meters/DSP-load (atomics)                  │
│  Tuner tap ─► lock-free SPSC ring buffer    │
└───────────────┬─────────────────────────────┘
                │
┌───────────────▼─────────────────────────────┐
│ Tuner worker thread (YIN / MPM)             │
└─────────────────────────────────────────────┘
```

## 2. Thread Model

| Thread | လုပ်ငန်း | စည်းကမ်း |
|---|---|---|
| UI (Kotlin) | Screen၊ slider၊ preset | Audio data မထိ၊ parameter ကို atomic ပေါ် write |
| Audio callback (driver, high priority) | Input read၊ DSP chain၊ output | **Real-time safe သာ** (အောက်ပါ rule) |
| Tuner worker | Pitch detection | Ring buffer ကနေ read၊ UI ကို result ပို့ |
| Service/Lifecycle | Stream start/stop/restart | Callback ပြင်ပမှာသာ |

## 3. Real-time Rules (Audio callback ထဲမှာ တားမြစ်)

- ❌ Memory allocation (`new`, `malloc`, `std::vector` resize/push_back)
- ❌ Mutex/lock၊ condition variable
- ❌ File/network I/O၊ logging (`Log.d`, `printf`)
- ❌ JNI call
- ❌ Exception၊ blocking call၊ unbounded loop
- ✅ Parameter ကို `std::atomic<float>` နဲ့ ဖတ်
- ✅ Buffer အားလုံးကို `prepare()` မှာ ကြိုချထား
- ✅ Denormal flush (ARM64 FPCR.FZ)
- ✅ Thread တစ်ခုက ရေး၊ တစ်ခုက ဖတ်ရင် lock-free SPSC ring buffer

## 4. Oboe Stream Config

| Setting | Input | Output |
|---|---|---|
| PerformanceMode | LowLatency | LowLatency |
| SharingMode | Exclusive (fallback Shared) | Exclusive (fallback Shared) |
| Format | Float | Float |
| ChannelCount | Mono | Mono (နှစ်ဖက်ကြားရန် channel conversion allowed) |
| SampleRate | 48000 | 48000 |
| InputPreset | Unprocessed (fallback VoicePerformance) | — |
| Device | Wired headset (TYPE_WIRED_HEADSET) | Wired headset |
| Buffer | burst × 2 ကနေစ၊ xrun ဖြစ်မှ တိုး | burst × 2 ကနေစ |

- Driver က output callback ကို ခေါ်တယ်၊ callback ထဲမှာ input ကို **non-blocking read** (timeout 0)။
- Reference: Oboe repo ထဲက `LiveEffect` sample (full-duplex ပုံစံ)။
- Request လုပ်တာနဲ့ အမှန်ရတာ မတူနိုင်လို့ Diagnostics မှာ **granted** တန်ဖိုးကိုပြ။
- Built-in mic ကို input အဖြစ်ရွေးမိနေရင် UI မှာ warning ပြ။
- Headset ဖြုတ်/ထိုးရင် `onErrorAfterClose` မှာ stream auto-restart လုပ်။

## 5. Signal Chain

```
inputGain → (HPF 80Hz, optional) → NoiseGate → Compressor
→ Overdrive → Distortion → EQ → Delay → Reverb
→ outputGain → SoftLimiter
```

- Chain order ကို fixed ထားမယ် (v1)။ ပြောင်းလဲနိုင်တဲ့ order မလိုသေးပါ။
- Effect တစ်ခုချင်းစီမှာ bypass switch (≈10 ms crossfade)။
- Effect interface:

```cpp
class Effect {
 public:
  virtual void prepare(float sampleRate, int maxFrames) = 0;
  virtual void process(float* buf, int frames) = 0;   // in-place, mono
  virtual void setBypass(bool bypass) = 0;            // click-free
  virtual int  reportLatencyFrames() const { return 0; }
  virtual ~Effect() = default;
};
```

## 6. Latency Budget

| အစိတ်အပိုင်း | ထိန်းချုပ်လို့ရလား | မှတ်ချက် |
|---|---|---|
| Input hardware/driver | ❌ | ဖုန်းပေါ်မူတည် |
| Input buffer | ✅ | burst size ကို အနည်းဆုံး |
| DSP block | ✅ | Callback size ကိုက်ညီ၊ lookahead မရှိ |
| Effect-added latency | ✅ | Oversampler/filters ကိုသာ၊ ကျန်တာ 0 |
| Output buffer | ✅ | burst size ကို အနည်းဆုံး |
| Output hardware/driver | ❌ | ဖုန်းပေါ်မူတည် |

Latency ကို အပိုမတိုးရန်: linear-phase FIR မသုံး၊ extra buffering မထည့်၊ effect တိုင်းရဲ့ `reportLatencyFrames()` ကို Diagnostics မှာ ပေါင်းပြ။

## 7. Folder Structure

```
app/src/main/
├─ java/.../
│  ├─ MainActivity.kt
│  ├─ audio/AudioEngine.kt              (JNI wrapper)
│  ├─ audio/EngineService.kt            (foreground service)
│  ├─ ui/MainScreen.kt, EffectCard.kt, TunerScreen.kt, DiagnosticsScreen.kt
│  └─ data/PresetStore.kt               (DataStore/Room)
└─ cpp/
   ├─ CMakeLists.txt
   ├─ jni_bridge.cpp
   ├─ engine/AudioEngine.cpp/.h         (Oboe full-duplex)
   ├─ dsp/Effect.h
   ├─ dsp/NoiseGate.*  Compressor.*  Overdrive.*  Distortion.*
   ├─ dsp/Biquad.h  Eq.*  Delay.*  Reverb.*
   ├─ dsp/Oversampler.h  DcBlocker.h  SoftLimiter.h  ParamSmoother.h
   └─ tuner/Tuner.*  RingBuffer.h
```

## 8. Parameter Flow (UI ↔ Engine)

```
Compose slider → ViewModel → AudioEngine.setParam(id, value) [JNI]
   → engine writes std::atomic<float> param[id]
   → audio thread reads atomic each block → ParamSmoother → DSP
```

- UI → Engine: atomic write (callback မခေါ်)။
- Engine → UI: meters, DSP load, xrun count ကို atomic ထဲထား၊ UI က ~30 Hz ဖတ်။
- Preset load: parameter တွေကို တစ်ခုချင်း atomic write (callback ကို မတားဘူး)။

## 9. Lifecycle & Robustness

- Permission: `RECORD_AUDIO` — ငြင်းရင် ရှင်းလင်းတဲ့ message။
- Start မှာ **muted** နဲ့စ (feedback ကာကွယ်)။
- Headset ဖြုတ်/ထိုး၊ audio focus loss၊ ဖုန်းခေါ်ဝင် → stream ကို လုံခြုံစွာ pause/restart။
- Foreground service (microphone type) + notification (Stop action) — screen ပိတ်လည်း ဆက်လုပ်ရန်။
- Screen on (`FLAG_KEEP_SCREEN_ON`) while running (UI foreground)။
- ColorOS battery killer ကာကွယ်ဖို့ ပြင်ဆင်ချက်ကို README/Help screen မှာ ဖော်ပြ။

## 10. Plan B (AI Studio မှာ NDK/Oboe မရရင်)

1. AI Studio မှာ UI + Kotlin logic (Compose, presets, permission flow) ကိုပဲ ဆောက်။
2. ZIP/GitHub export → Android Studio ဖွင့်။
3. NDK + CMake install၊ Oboe dependency ထည့်။
4. Audio engine ကို အပိုင်း ၁–၈ ပုံစံအတိုင်း ထည့်၊ AI coding tool နဲ့ ဆက်လုပ်။
5. Kotlin-only (AudioRecord/AudioTrack) က proof-of-concept သာ၊ latency မြင့်တယ်။
