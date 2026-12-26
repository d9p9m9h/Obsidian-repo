# Phase 0 Audit Report — Cloud-First AI Memory Hub

**နေ့စွဲ:** 2026-12-27 · **Scope:** Cloud-only (Qwen Agent Mode + Notion Plugin + Notion Skills) · **Mode:** Read-only audit
**ကိုးကားစာတမ်းများ:** `AI_Memory_Hub_Plan_v3.1.md` နှင့် `AI_Memory_Architecture_Review_v3.1.1.md` — နှစ်ခုလုံး အပြည့်အဝ ဖတ်ပြီးပါပြီ။ Postponed component များ (Obsidian vault, memoryd/memory-core, local MCP gateway, SQLite FTS5/vector, Basic Memory, Graphiti/Cognee, hooks) ကို ဒီအဆင့်မှာ လုံးဝ မထည့်သွင်းပါ။

**အရေးကြီးတဲ့ ကန့်သတ်ချက်:** Phase 0 ဖြစ်တဲ့အတွက် Notion ထဲမှာ ဘာမှ မဖန်တီး၊ မပြင်၊ မဖျက်ခဲ့ပါ။ ထို့ကြောင့် write capability များကို "tool ရှိပြီး access ခွင့်ပြုထားသည်" အဆင့်ထိသာ အတည်ပြုနိုင်ပြီး၊ execution ကို Phase 1 မှာ read-back ဖြင့် စမ်းသပ်ရပါမည်။ အောက်တွင် **✅ လက်တွေ့အတည်ပြုပြီး** / **🟡 ကြေညာထားပြီး မစမ်းရသေး** / **❌ မထောက်ပံ့** ဟု ခွဲခြားထားပါသည်။

---

## 1. Notion Plugin Capability Matrix

Plugin catalog တွင် tool **63 ခု** ရှိပါသည်။ `notion-get-tool-access` ကို တိုက်ရိုက်ခေါ်၍ access map ရယူခဲ့ပါသည်။

| # | Capability | Tool | Status | အထောက်အထား |
|---|---|---|---|---|
| 1 | Search existing pages | `notion-search` | ✅ Verified | Query 7 ခု ("AI Memory Hub", "About", "Profile Facts", "Capture Inbox", "Digest", "Memories", "Project Memories") အောင်မြင် |
| 2 | Read page content + nested blocks | `notion-fetch` | ✅ Verified | Page/database ~10 ခု ဖတ်နိုင်; child page links, callout content, DB schema + views ပါဝင်။ မှတ်ချက်: output သည် Markdown ဖြစ်ပြီး raw block ID များ မဖော်ပြပါ |
| 3 | Create pages | `notion-create-pages` | 🟡 Declared, unverified | Access "available"; schema စစ်ပြီး။ "AI Memory Test" page တွင် 2026-12-26 က Qwen ရေးခဲ့သော smoke test line ရှိ (သမိုင်းဆိုင်ရာ အထောက်အထားသာ) |
| 4 | Append blocks | `notion-update-page` → `insert_content` | 🟡 Declared, unverified | Position start/end/anchor support ကြေညာထား |
| 5 | Edit existing pages | `notion-update-page` → `update_content` / `replace_content` / `update_properties` | 🟡 Declared, unverified | `replace_content` တွင် `allow_deleting_content` guard ပါ |
| 6 | Create databases | `notion-create-database` | 🟡 Declared, unverified | SQL DDL syntax; access "available" |
| 7 | Create/update DB properties | `create-database` + `notion-update-data-source` | 🟡 Declared, unverified | ADD/ALTER/RENAME/DROP COLUMN; TITLE, RICH_TEXT, DATE, SELECT, MULTI_SELECT, STATUS, NUMBER, CHECKBOX, RELATION, ROLLUP, FORMULA, UNIQUE_ID, CREATED_TIME စသည် ကြေညာထား |
| 8 | Create views + filters | `notion-create-view` / `notion-update-view` | 🟡 Declared, unverified | table/board/list/calendar/timeline/gallery/form/chart; FILTER / SORT / GROUP / SHOW DSL ကြေညာထား |
| 9 | Relations between databases | DDL `RELATION('ds')` / `RELATION('ds', DUAL)` | 🟡 Declared, unverified | One-way, two-way, self-relation syntax ပါဝင် |
| 10 | Read-back verification | `notion-fetch` + `notion-query-data-sources` | ✅ Verified (ရှိပြီးသား content အပေါ်) | Rows mode နှင့် SQL mode နှစ်ခုလုံး အောင်မြင် (Memories DB COUNT = 2) |

ထပ်ဆောင်း verified အချက်များ: `get-self`/`get-users` (workspace access), `list-pages`, `get-tool-access`, `database-designer` Skill load — အားလုံး ✅။

**Plan ကန့်သတ်ချက်များ (get-tool-access မှ တိုက်ရိုက်တွေ့ရှိ):**
- `query_data_sources` = "available_with_limit" → SQL mode quota ကန့်သတ်ချက်ရှိ (non-Business plan); rows/view mode ကို ဦးစားပေးမည်။
- Search ၏ title_only/sort/date filters = Business/Enterprise only။
- Suggested-edit tools, `connector_search`, comment update/delete = plan_required (Business) → ဤ workspace တွင် မရပါ။

---

## 2. Current Workspace Inventory

**Workspace:** "Đeparminhtet's Space" · **Account:** Đeparminhtet (dpmh999@gmail.com) · **Members:** လူ 1 ဦး + "Notion MCP" bot 1 ခု (verified) → single-member personal workspace။ Plan အတိအကျ (Free/Plus) ကို plugin က မဖော်ပြပါ; Business မဟုတ်ကြောင်း plan_required gates များမှ ကောက်ချက်ချနိုင်သည် (assumption)။

**တောင်းဆိုထားသော နာမည်များနှင့် တိုက်ဆိုင်စစ်ဆေးချက်:**

| ရှာသည့်အမည် | ရှိ/မရှိ | တွေ့ရှိချက် |
|---|---|---|
| AI Memory Hub | ❌ မရှိ | ဤနာမည်ဖြင့် page မတွေ့။ အနီးစပ်ဆုံးမှာ "Intern Interview Evaluation — Shared AI Knowledge Hub" (သီးခြား project hub — ရောထွေး၍မရ) |
| About | ✅ ရှိ | **"About Đeparminhtet"** — Notion native About page (`fetch id="memory"` မှ ဖတ်နိုင်) |
| Profile Facts | ❌ မရှိ | ဤနာမည်ဖြင့် page မတွေ့ |
| Capture Inbox | ❌ မရှိ | ဤနာမည်ဖြင့် page/database မတွေ့ |
| Digest | ❌ မရှိ | Search တွင် လုံးဝမတွေ့ |
| Memories database | ✅ ရှိ | Notion native **"Memories"** DB — rows 2 ခုသာ (နှစ်ခုလုံး Type=Work) |

**လက်ရှိ structure (တွေ့ရှိသမျှ):**

```
Đeparminhtet's Space (private)
├── Sidekick                            # Notion native AI agent operating guide
├── Modern Frontend Learning Workspace
│   ├── Start Here / Learning Control Center / Learning Progress
│   ├── Historical Archive — GitHub Learning Progress (2026-11-10)
│   └── Migration Record
├── CV & Resume — Entry-Level Web Developer Memory Base
├── Intern Interview Evaluation — Shared AI Knowledge Hub
│   ├── Project Charter & Requirements / Technical Guardrails & Architecture
│   ├── AI Roles & Handoff Protocol / Decision Log & Open Questions
│   ├── OpenCode Workflow & Tooling / ChatGPT Review, Testing & Interview Preparation
│   └── Parked Ideas & Future Features
├── AI Memory Test                      # 2026-12-26 Qwen smoke test page
├── About Đeparminhtet                  # Notion native About (special memory area)
└── Memories (database)                 # Notion native agent memory DB
    ├── Playwright E2E testing workspace (row, Type=Work)
    │   └── Stage 5 — CI/CD Foundations & Automated Browser Verification
    │       ├── Research & Decision Records
    │       └── Execution & Verification Log
    └── Intern Interview Evaluation Project — Shared AI Team (row, Type=Work)
```

**Memory data ဘယ်မှာရှိသလဲ:**
- **About page** — owner-authored profile (role, working preferences, Burmese preference, project status); content သည် 2026-11-18 checkpoint ကို ရည်ညွှန်း။
- **Memories DB rows 2** — project summary memory များ (atomic profile facts မဟုတ်)။ Playwright row တွင် detailed project memory (environment checkpoint, teaching protocol, safety rules) ပါဝင်။
- **CV & Resume Memory Base** — career/profile memory + ကိုယ်ရေးကိုယ်တာ contact data (ဖုန်းနံပါတ် 2 ခု, email, နေရပ်) ပါဝင်။
- **Intern hub + children** — project decisions/status memory (QA Studio, 2026-12-21 checkpoint)။
- **Modern Frontend workspace** — learning memory (Basic Memory မှ 2026-11-19 တွင် migrate လုပ်ထား)။
- **Sidekick** — Notion native agent အတွက် memory bullet 1 ခု။

**ထိန်းသိမ်းရမည့်အရာ:** အထက်ပါအားလုံး — ဖျက်ခွင့်/ရွှေ့ခွင့် မရှိပါ။

**Duplicate/legacy စစ်ဆေးချက်:**
- Project logs များတွင် မှတ်တမ်းတင်ထားသော သမိုင်းကြောင်း: 2026-11-18 ၌ empty "Memories" database တစ်ခုနှင့် blank duplicate "About" page တစ်ခုကို owner ကိုယ်တိုင် ဖျက်ခဲ့ပြီးဖြစ်။ လက်ရှိတွင် Memories DB တစ်ခုတည်းသာ တွေ့ (SQL COUNT ဖြင့် အတည်ပြု)။ "Project Memories" ဟု သီးခြား DB object မတွေ့ပါ — log ထဲက အသုံးအနှုန်းသည် native Memories DB ကို ရည်ညွှန်းပုံရ (assumption)။
- "Intern Interview Evaluation Project — Shared AI Team" (Memories row) နှင့် "Intern Interview Evaluation — Shared AI Knowledge Hub" (private page) သည် နာမည်ဆင်တူသော်လည်း အခန်းကဏ္ဍမတူ (memory summary vs actual hub) — duplicate မဟုတ်၊ ချိတ်ဆက်ထားပြီးသား။
- "AI Memory Test" သည် smoke test artifact — ဖျက်စရာမလို; owner ဆုံးဖြတ်ချက်ဖြင့်သာ archive လုပ်နိုင်။

**အဓိက URL များ:** [About Đeparminhtet](https://app.notion.com/p/41497883198481ecb843d84a4f07f630) · [Memories DB](https://app.notion.com/p/41497883198481b3aad0f26cb1263be3) · [Playwright workspace](https://app.notion.com/p/41897883198481d5b940d17306d2de58) · [Intern hub](https://app.notion.com/p/4399788319848193b62ced0bcc588506) · [CV Memory Base](https://app.notion.com/p/42497883198481b6b6cad3ec090883a9) · [Modern Frontend](https://app.notion.com/p/41d978831984819cb071f00927a16d6e) · [Sidekick](https://app.notion.com/p/82397883198483448dd101a1472be9b2) · [AI Memory Test](https://app.notion.com/p/44297883198481738bbada223470ee9c)

---

## 3. Existing Data and Migration Risks

1. **About ကို မထိရ** — native About page ကို `update_page` ဖြင့် နည်းပညာအရ ပြင်၍ရနေသည် (tool-level protection မရှိ)။ ကာကွယ်မှုမှာ policy/convention သာဖြစ်သည်။ မည်သည့် agent မျှ About ကို auto-edit မလုပ်ရ။
2. **Native Memories DB ကို မထိရ** (Review D3) — Notion ၏ native agent (Sidekick) က ဤ DB ကို အလိုအလျောက် ရေးနိုင်သည်။ New DBs နှင့် မရောရ; ပြောင်းရွှေ့/ပြင်ဆင်ခြင်း မလုပ်ရ။
3. **နာမည်တူ ရောထွေးမှု** — "Shared AI Knowledge Hub" (project) နှင့် အဆိုပြု "AI Memory Hub" (memory system) ကို တစ်ခုတည်းဟု မမှတ်ယူရ။ Hub အသစ်သည် သီးခြား top-level page ဖြစ်ရမည်။
4. **Personal contact data ရှိပြီးသား** — CV page တွင် ဖုန်းနံပါတ်/email/နေရပ် ရှိနေပြီးဖြစ်။ ဖျက်၍မရ (preserve)၊ သို့သော် new memory records ထဲသို့ default အားဖြင့် မကူးရ။ Sensitive personal content ကို cloud memory ထဲ ထပ်မထည့်ရ။
5. **Stale / plan-vs-done အန္တရာယ်** — About ထဲက Stage 5.2 "on hold" (2026-11-18)၊ Intern hub ထဲက Vercel deployment "approved but not executed" စသည်တို့မှာ ရက်စွဲပါ အခြေအနေများ။ Planned ကို completed ဟု မမှတ်ရ; ရက်စွဲ/source မပါဘဲ မကူးရ။
6. **Workspace independence rule** — Modern Frontend workspace က Playwright workspace နှင့် link/nest/merge မလုပ်ရန် ကန့်သတ်ထားပြီးသား။ Hub navigation တွင် သီးခြားစီ link လုပ်ရမည်; DB relation မချိတ်ရ။
7. **Append-only သည် အာမခံချက်မဟုတ်** — Notion API တွင် block/page update ရနိုင်သောကြောင့် Inbox immutability သည် convention သာ (Review F23)။ Cloud-only တွင် event identity ကို block ID အစား **database row (page) ID + createdTime** ဖြင့် သတ်မှတ်ခြင်းက ပိုခိုင်မာသည်။
8. **Web/tool output ကို user statement ဟု မမှတ်ရ** — project pages များတွင် "reported by Depar" နှင့် "independently verified" ခွဲခြားထားသည့် ပုံစံရှိပြီးသား; ဤစည်းကမ်းကို ဆက်ထိန်းရမည်။
9. **Sidekick page ၏ instructions** သည် Notion native agent အတွက်သာဖြစ်ပြီး external agents အတွက် information သာဖြစ်ကြောင်း page ကိုယ်တိုင် ကြေညာထားသည်။

---

## 4. Proposed Cloud-Only Architecture

အဆိုပြု structure ကို လက်ရှိ plugin စွမ်းရည်နှင့် တိုက်စစ်ပြီး အောက်ပါအတိုင်း အတည်ပြု/ပြင်ဆင် အဆိုပြုပါသည်:

```
AI Memory Hub (new top-level private page)        # Home + navigation + Rules & Instructions
├── About → link to existing "About Đeparminhtet"  # အသစ်မဖန်တီး၊ မရွှေ့၊ owner-only
├── Capture Inbox (new database, inline)          # 1 row = 1 capture event
├── Memory Records (new database, inline)         # 1 row = 1 canonical claim
├── Profile Facts (page + linked filtered view of Memory Records)
├── Digest (page; allow-list empty by default)
└── Links: Playwright workspace, Intern hub, Modern Frontend workspace, CV Memory Base
```

**မူရင်း proposal နှင့် ကွာခြားချက်များ (အကြောင်းပြချက်ပါ):**
- **About ကို Hub child အဖြစ် မဖန်တီးပါ** — ရှိပြီးသား native About ကို link လုပ်ပါမည်။ About အသစ်ဖန်တီးလျှင် duplicate-About ပြဿနာ (သမိုင်းတွင် ဖြစ်ခဲ့ဖူး) ပြန်ဖြစ်နိုင်သည်။ Native About ကို ရွှေ့ခြင်းသည်လည်း "About ကို မပြင်ရ" စည်းကမ်းနှင့် ဆန့်ကျင်နိုင်သည်။
- **Rules & Instructions ကို သီးခြား page မလုပ်ဘဲ Hub root ထဲက section အဖြစ် ထားရန် အကြံပြု** — Plan v3.1 ၏ "root page ကိုယ်တိုင်က navigation index; Index page သီးခြားမလုပ်ရ" ဆုံးဖြတ်ချက်နှင့် ကိုက်ညီသည်။ (သီးခြား page လိုချင်လျှင်လည်း ရပါသည် — owner ရွေးချယ်မှု။)
- **Capture Inbox ကို page-blocks အစား database ပြုလုပ်ခြင်း** — cloud-only တွင် local ledger မရှိသေးသောကြောင့် processing state (Pending/Accepted/…) ကို Notion row property တွင် ထားရမည်။ Row တစ်ခုစီတွင် stable page ID + createdTime ရှိသောကြောင့် event identity/deduplication ပိုခိုင်မာသည်။ Plan v3.1 ၏ "pages, not databases" သည် local-first design အတွက်ဖြစ်ပြီး cloud-first scope တွင် database က ပိုသင့်တော်ပါသည်။
- **Profile Facts = live linked view** — agent က ပြန်ရေးနေရသော prose စာမျက်နှာထက် Memory Records ၏ filtered linked view (State=Active, Type=Profile/Preference) က အမြဲ current ဖြစ်ပြီး stale ပြဿနာမရှိပါ။ လိုအပ်လျှင် view အပေါ်တွင် generated narrative summary ထည့်နိုင်သည်။
- **Native Memories DB + ရှိပြီးသား project pages အားလုံး မထိ** — link သာ လုပ်မည်။

**Data flow (cloud-only):** Capture (agent ကို ခေါ်သော session အတွင်းမှသာ) → Capture Inbox row (Pending) → classification/dedup check (session-time) → Memory Records row (Proposed/Active) → Inbox row Status=Accepted + relation ချိတ် → Profile Facts view / Digest တွင် ပေါ်လာ။ About ကို ဘယ်တော့မှ ပြန်မရေးပါ။

---

## 5. Database Schema Feasibility

**Database နှစ်ခုတည်း design သည် လက်ရှိ plugin tools ဖြင့် လက်တွေ့ကျပါသည်** — လိုအပ်သော property type အားလုံးကို create_database/update_data_source DDL တွင် ကြေညာထားပြီးဖြစ် (🟡 execution ကို Phase 1 တွင် read-back ဖြင့် အတည်ပြုမည်)။

**Capture Inbox schema (အဆိုပြု):**

| Property | Type | မှတ်ချက် |
|---|---|---|
| Title | TITLE | statement အကျဉ်း |
| Event ID | UNIQUE_ID (prefix 'CAP') | stable ID; prefix သည် workspace တစ်ခုလျှင် တစ်ခုသာ |
| Captured At | DATE (time ပါ) | မူရင်းဖြစ်ရပ်အချိန် |
| Client | SELECT | Qwen Studio / Claude / ChatGPT / Manual |
| Project | SELECT | global + allow-list projects |
| Type | SELECT | fact / decision / preference / event / handoff / correction |
| Evidence | SELECT | user_stated_verified / user_reported / agent_inferred |
| Modality | SELECT | actual / planned |
| Exact Quote | RICH_TEXT | တကယ့်စကားလုံးဖြစ်မှသာ |
| Source Ref | RICH_TEXT | conversation/session reference |
| Status | STATUS | Pending / Accepted / Rejected / Duplicate / Needs Review |
| Memory Record | RELATION → Memory Records (DUAL) | accepted event ချိတ်ဆက် |
| Created | CREATED_TIME | system |

**Memory Records schema (အဆိုပြု):**

| Property | Type | မှတ်ချက် |
|---|---|---|
| Title | TITLE | canonical English statement |
| Record ID | UNIQUE_ID (prefix 'MEM') | |
| Type | SELECT | Profile / Preference / Work / People / Notes (native categories နှင့် ကိုက်ညီအောင်) |
| State | STATUS | Proposed / Active / Disputed / Superseded / Retracted |
| Verification | SELECT | user_confirmed / user_stated_verified / user_reported / agent_inferred |
| Modality | SELECT | actual / planned |
| Scope / Project | SELECT ×2 | global vs project |
| Valid From / Valid To | DATE ×2 | validity time ကို record time နှင့် ခွဲခြား |
| Original Quote | RICH_TEXT | မူရင်းဘာသာစကား (Burmese ဖြစ်နိုင်) |
| Source Client | SELECT | |
| Captures | RELATION → Capture Inbox (DUAL) | provenance |
| Supersedes / Conflicts With | RELATION (self, DUAL) | tool schema ညွှန်ကြားချက်အတိုင်း နှစ်ဆင့်ဖန်တီး |
| Overrides About | CHECKBOX | verified correction ဖြစ်မှသာ |
| Created | CREATED_TIME | |

**Relations:** Inbox↔Records two-way (DUAL) — ကြေညာထား။ Self-relations — create_database တွင် single property အရင်ထည့်ပြီး update_data_source ဖြင့် pair ပြီးလျှင် ပြည့်စုံ။

**Views (create_view DSL ကြေညာထား):**
- Inbox "Pending" table: `FILTER "Status" = "Pending"`
- Records "Active" table: `FILTER "State" = "Active"`
- Profile Facts linked view (parent_page_id placement): State=Active + Type filter — multi-condition DSL syntax အတိအကျကို Phase 1 တွင် `notion://docs/view-dsl-spec` ဖတ်၍ အတည်ပြုမည်; မရလျှင် Type တစ်ခုစီအတွက် view ခွဲသည့် simplest alternative ရှိသည်။
- "History" view: State=Superseded (Valid To ပြသ)

**ကန့်သတ်ချက်များ:** SQL mode quota (non-Business) → routine retrieval ကို rows/view mode ဖြင့်လုပ်မည်; FORMULA/ROLLUP ကို ကြေညာထားသော်လည်း expression အတိအကျ မစမ်းရသေး → လိုအပ်မှသာ ထည့်မည်။

---

## 6. Unsupported or Unverified Operations

**❌ မထောက်ပံ့ (catalog တွင် tool မရှိ):**
- **Passive/background capture** — scheduler/webhook/trigger tool မရှိပါ။ Capture သည် agent ကို ခေါ်သော session အတွင်း၌သာ ဖြစ်နိုင်သည်။ "အလိုအလျောက် background capture ရသည်" ဟု ဘယ်တော့မှ မပြောပါ။
- **Permission/sharing ပြောင်းလဲခြင်း** — share/permission tool မရှိ → agent ဘက်မှ public sharing မလုပ်နိုင်ပါ (ကောင်းသော ကန့်သတ်ချက်)။ Owner သာ Notion UI တွင် လုပ်နိုင်သည်။
- **Scheduled consolidation** — background မရှိ; session-time/owner-triggered သာ။

**🟡 မစမ်းရသေး (Phase 0 boundary):**
- Write execution အားလုံး (create_pages, update_page, create_database, update_data_source, create_view, update_view) — access "available" ဖြစ်ကြောင်း get-tool-access မှ အတည်ပြုပြီး schema စစ်ပြီးဖြစ်သော်လည်း ဤ session တွင် မခေါ်ခဲ့ပါ။ Phase 1 တွင် read-back verification ဖြင့် စမ်းမည်။
- Relation/view filter ၏ အတိအကျ behavior; UNIQUE_ID prefix လက်ခံမှု; top-level private page creation ၏ parent behavior။
- Workspace plan အတိအကျ (Free vs Plus) — plugin က မဖော်ပြပါ။

**⚠️ Tool-level protection မရှိ၍ policy ဖြင့်သာ ကာကွယ်ရမည့်အရာ:**
- About edit, Inbox row edit/delete, `delete_pages`/`delete_databases`/`move_pages` — ဤ tools များ ရှိနေသည်။ Rules တွင် တားမြစ်ပြီး destructive action တိုင်း owner ခွင့်ပြုချက် လိုအပ်သည်။
- `replace_content` ၏ `allow_deleting_content` ကို default false ထားမည်။

**Plan-gated (Business လိုအပ်):** suggested edits, connector_search, comment update/delete, search title-only/sort — မရပါ; simplest alternative မှာ direct read/write + `create_comment` (available) ဖြစ်သည်။

---

## 7. Recommended Implementation Order

1. **Phase 1 — Foundation (owner ခွင့်ပြုချက်လိုအပ်):** Hub root + Rules; Capture Inbox DB; Memory Records DB; relations; views; Profile Facts/Digest pages; read-back report။ About/Memories/existing pages မထိ။
2. **Phase 1b — Write smoke test:** non-sensitive test event တစ်ခုကို Inbox တွင် ဖန်တီး → read-back → create/query/view တွေ တကယ်အလုပ်လုပ်ကြောင်း အတည်ပြု။ Test row ကို ဖျက်ခြင်းသည် destructive ဖြစ်၍ owner ဆုံးဖြတ်ချက်လိုအပ် (မဖျက်ဘဲ "Test" label ဖြင့် ထားခဲ့နိုင်)။
3. **Phase 2 — Routine capture & classification:** session အတွင်း durable non-sensitive candidates ကို Inbox ထည့်; rows-mode query ဖြင့် dedup check; accepted records ကို Memory Records တွင် Proposed/Active; planned events ကို Modality=planned။ Routine အလုပ်များအတွက် approval မလိုအပ်ဟု သတ်မှတ်။
4. **Phase 3 — Consolidation & retrieval:** session-time duplicate merge (Supersedes chain), conflict handling (Disputed + Conflicts With), Profile Facts view, Digest allow-list (owner တစ်ကြိမ်ခွင့်ပြုမှ project ထည့်)။
5. **Phase 4 — Hardening:** permission/backup drill, export လမ်းကြောင်း, Rules ပြန်လည်သုံးသပ်ခြင်း။ Local vault integration ကို နောက်မှ သီးခြားဆုံးဖြတ်ချက်ဖြင့်သာ။

---

## 8. Exact Actions That Would Be Performed in Phase 1

ခွင့်ပြုချက်ရမှသာ အောက်ပါအစီအစဉ်အတိုင်း တိတိကျကျ လုပ်ပါမည် — မည်သည့် existing content ကိုမျှ မထိပါ:

1. `notion-create-pages` — **"AI Memory Hub"** root page (private, top-level)။ Content: purpose/boundaries, Rules for connected AI (Plan v3.1 §4 ရဲ့ 12-ချက် rules ကို cloud-first scope အတွက် ပြင်ဆင်ရေးသားပြီး), navigation links (About existing URL, project workspaces)။
2. `notion-create-database` ×2 — Hub root အောက်တွင် inline: **"Capture Inbox"** နှင့် **"Memory Records"** (အထက်ပါ schema DDL ဖြင့်)။
3. `notion-update-data-source` — Memory Records တွင် self-relation "Supersedes"/"Conflicts With" pair ဖြည့်ခြင်း; လိုအပ်လျှင် relation property ထပ်ထည့်ခြင်း။
4. `notion-create-pages` ×2 — **"Profile Facts"** (linked view host) နှင့် **"Digest"** (allow-list empty မှတ်ချက် + generation template) ကို Hub children အဖြစ်။
5. `notion-create-view` — Inbox "Pending"; Records "Active"; Profile Facts page ပေါ်တွင် linked filtered view; "History" view။ Multi-condition filter syntax ကို view-dsl-spec ဖတ်၍ အတည်ပြု; မရလျှင် per-Type views ဖြင့် အစားထိုး။
6. **Read-back verification** — `notion-fetch` (Hub, Profile Facts, Digest, DB schemas/views) + `notion-query-data-sources` (rows/view mode) ဖြင့် ပြန်ဖတ်; URL များ၊ children များ၊ Rules text အတိအကျ၊ မအောင်မြင်သည့်အရာများကို report တင်။
7. **Write smoke test (သီးခြားခွင့်ပြုချက်ဖြင့်)** — non-sensitive sample event 1 ခု Inbox ထဲထည့် → read-back → relation/view အလုပ်လုပ်ပုံ စစ်ဆေး → report။
8. **မလုပ်သည့်အရာများ:** About edit/move; native Memories DB ပြင်ဆင်မှု; existing project pages ပြင်ဆင်မှု; delete/move/share/permission ပြောင်းလဲမှု; sensitive content ထည့်သွင်းမှု; local component တစ်ခုခု တည်ဆောက်မှု။

**Stop conditions:** Hub တည်နေရာ မရေရာလျှင်၊ About ဖတ်မရလျှင်၊ write tool တစ်ခုခု ပိတ်ထားလျှင် — ရပ်တန့်ပြီး report တင်မည်။

---

## Phase 1 Implementation Plan (အကျဉ်းချုပ်)

Owner ခွင့်ပြုချက်ရလျှင် — **Hub root (Rules ပါ) → Capture Inbox + Memory Records databases → relations/views → Profile Facts + Digest pages → read-back verification → non-sensitive smoke test**။ ရှိပြီးသား About, Memories DB, project workspaces အားလုံးကို link သာလုပ်ပြီး လုံးဝ မထိပါ။ Passive capture မရှိကြောင်းနှင့် write execution ကို Phase 1 တွင် အတည်ပြုမည်ဖြစ်ကြောင်း ရှင်းလင်းစွာ ဖော်ပြထားပါသည်။

**Phase 1 ကို သင်က တိတိကျကျ ခိုင်းမှသာ စပါမည်။** ယခုအထိ Notion ထဲတွင် ဘာမျှ ပြင်ဆင်/ဖန်တီးထားခြင်း မရှိပါ။

---
