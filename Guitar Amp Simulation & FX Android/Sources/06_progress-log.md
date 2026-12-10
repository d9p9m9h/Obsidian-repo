# 06 — Progress Log (Template)

> **အသုံးပြုပုံ:**
> - အပေါ်ဆုံး "Current Status" နဲ့ "Measurements" ကိုသာ **ကိုယ်တိုင် ပြင်ပါ** (ကိန်းဂဏန်းတွေ တိကျစေရန်)။
> - Chat အဆုံးတိုင်း Claude ထုတ်ပေးတဲ့ checkpoint ကို Project memory ထဲသိမ်းခိုင်းပါ၊ အရေးကြီးတာကိုပဲ အောက်က "Checkpoints" မှာ ကူးထည့်ပါ။
> - ဒီဖိုင်ကို ပြင်ပြီး Project Files ထဲ ပြန်တင်ရင် ဟောင်းကို အစားထိုးပါ။

---

## Current Status

| အချက် | တန်ဖိုး |
|---|---|
| နောက်ဆုံး Phase | P_ (ဥပမာ P1 Pass-through shell) |
| Phase အခြေအနေ | Not started / In progress / Testing / Done |
| Plan | A (AI Studio NDK/Oboe) / B (Android Studio) |
| Build tool | AI Studio Build Mode / Android Studio |
| နောက်ဆုံး update | YYYY-MM-DD |
| Git commit/tag | ________ |
| နောက်တစ်ဆင့် | ________ |

---

## Measurements (ကိန်းဂဏန်း — ကိုယ်တိုင်ဖြည့်)

### Baseline (OboeTester, Oppo A76 + iRig + wired headset)

| အချက် | တန်ဖိုး | ရက်စွဲ/မှတ်ချက် |
|---|---|---|
| Round-trip latency | __ ms | |
| Native sample rate | __ Hz | |
| Frames per burst | __ | |
| Low-latency / Pro audio feature | Yes / No | |
| iRig input OK (mic path) | Yes / No | |
| Headphone out (iRig / splitter) | | |

### App Measurements (Diagnostics screen)

| ရက်စွဲ | Phase/Build | Input latency | Output latency | Round-trip (OboeTester) | Buffer (frames) | Mode (Perf/Share) | Xruns | DSP load | မှတ်ချက် |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

### Effect Added Latency / DSP Load

| Effect | Added latency (ms) | DSP load (%) | မှတ်ချက် |
|---|---|---|---|
| Noise Gate | | | |
| Compressor | | | |
| Overdrive | | | |
| Distortion | | | |
| EQ | | | |
| Delay | | | |
| Reverb | | | |
| Tuner (worker) | | | |
| **All on** | | | |

---

## Phase Checklist

- [ ] P0 AI Studio capability check (NDK/Oboe)
- [ ] P1 Pass-through shell
- [ ] P2 Diagnostics screen
- [ ] P3 Effect framework + Noise Gate + Compressor
- [ ] P4 Overdrive + Distortion
- [ ] P5 EQ
- [ ] P6 Delay + Reverb
- [ ] P7 Tuner
- [ ] P8 Presets + UI polish + Foreground service
- [ ] P9 Real-time safety/performance audit

---

## Decisions Log

| ရက်စွဲ | ဆုံးဖြတ်ချက် | အကြောင်းပြချက် | သက်ရောက်မှု |
|---|---|---|---|
| | | | |

---

## Open Issues

| # | ပြဿနာ | Phase | အခြေအနေ | စမ်းထားတာ | နောက်ပြင်မယ့်နည်း |
|---|---|---|---|---|---|
| 1 | | | Open | | |

---

## Checkpoints (Chat တစ်ခု ပြီးတိုင်း)

### Checkpoint Template

```
### Checkpoint — YYYY-MM-DD — P_ <Chat နာမည်>
- Done: ...
- Measured: (latency / buffer / xruns / DSP load)
- Worked: ...
- Didn't work / Issues: ...
- Decisions: ...
- Files changed: ...
- Next: ...
- Open questions: ...
```

### Checkpoint Entries

(အောက်မှာ ထပ်ထည့်သွား)

---

## Chat နာမည်ပေးနည်း (အကြံ)

```
P0 Capability check
P1 Pass-through shell
P2 Diagnostics
P3 Gate + Compressor
P4 Overdrive + Distortion
P5 EQ
P6 Delay + Reverb
P7 Tuner
P8 Presets + Service
P9 Audit
BUG-<ရက်စွဲ> <အတိုချုပ်>
```

---

## Bug Report Template (Claude ဆီပို့ရန်)

```
Problem: <ဘာဖြစ်လဲ — အသံ/Latency/Crash>
Phase/Step: <ဘယ် phase ပြီးနောက်>
Device: Oppo A76, wired headset, passive iRig
Diagnostics: In/Out latency = __ ms, buffer = __, mode = __, xruns = __, DSP load = __%
Steps to reproduce: ...
Expected: ...
Actual: ...
Constraint: Real-time safety rules ကို မချိုးဖောက်ရ၊ latency မတိုးစေရ။
```
