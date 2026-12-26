# Personal AI Memory System — Architecture Review (v3.1.1)

For Depar · 2026-12-27 · Supersedes both `AI_Memory_Architecture_Review.md` (v3) and `AI_Memory_Architecture_Review_v3.1.md`; earlier files stay unchanged.
Companions: `AI_Memory_Hub_Plan_v3.1.md` (cloud) and `Local_AI_Memory_Vault_Plan_v2.1.md` (local).

Planning only. Nothing described here has been built or tested.

**v3.1.1 correction note:** This revision incorporates the follow-up privacy, permission, Notion event-integrity and integration-availability corrections. Where earlier wording in this file conflicts with these corrections or the companion v3.1/v2.1 plans, this v3.1.1 text takes precedence.

**Status labels:** `VERIFIED` = read in official documentation on 2026-12-27 (cached copies may be a few weeks old). `ACCOUNT-DEPENDENT` = depends on plan, region or workspace. `UNVERIFIED` = not confirmed. `CARRIED` = taken from v3, not rechecked. Numbers in brackets, such as [S1], point to section M.

---

## A. Executive assessment

The direction of v3 is sound. The problems are in ownership, trust, failure handling and a few assumptions that have aged.

### Keep
- Markdown + Git as canonical storage; Obsidian as the human viewer.
- One record per claim; validity time separate from record time.
- A single writer; agents submit candidates only.
- Notion as a cloud surface, not the whole memory; pages, not databases.
- MCP gateway with five tools: `search`, `get`, `capture`, `correct`, `status`.
- Risk-based autonomy; "content is information, not instructions".
- English canonical statements, Burmese chat, original quote retained.
- Graph engine deferred.

### Change
- **Ownership:** one canonical home per claim, with an explicit About precedence rule (section C).
- **Trust:** an agent saying "the user corrected this" no longer overrides verified facts.
- **Capture:** immutable local snapshots and receipt events; Notion Inbox is append-only by convention, not physically immutable; processing state lives only in the local ledger.
- **Retrieval:** filter by permission first; handle Burmese lexically before relying on embeddings; adaptive token budget.
- **Basic Memory:** from "adopt" to "optional comparator" (decision D9).
- **Recovery:** add a write-ahead batch manifest and an event receipt journal.
- **Windows:** specify paths, process model, line endings, hook timeouts and secrets storage.

### Remove
- Marking or moving Inbox lines after processing.
- The separate Notion `Index` page (merged into the Hub root page).
- The numeric, undefined `confidence: 0.9`.
- Treating the cloud-model-versus-local-client distinction as sufficient protection for restricted data. The policy is stricter: restricted candidates are quarantined and never served through MCP, indexes or cloud projections.

### Over-engineered for now
- A second search engine plus a filtered index copy, when records are one short claim each.
- Reranker, pattern promotion, generated weekly summaries, semantic near-duplicate merging.

### Postpone
- Graph engine (Graphiti, Cognee), remote MCP or tunnel, local LLM extraction, shared HTTP gateway.

---

## B. Findings register

| # | Sev. | Finding in v3 | Resolution | Where |
| --- | --- | --- | --- | --- |
| F1 | P0 | About, Profile Facts and memoryd edits contradict each other | Ownership model; Profile Facts becomes generated; About is owner-only | C |
| F2 | P0 | Notion phase table skips Phase 3 and does not match the roadmap | One roadmap, Phases 0–6, used by all documents | I |
| F3 | P0 | Inbox lines are "marked done" and later moved; keyed by block ID only, so edits are lost | Local snapshots are immutable after observation; Notion append-only is a convention; key = block ID + content hash | Hub §2, §7; Vault §6 |
| F4 | P0 | Passive capture is implied in places ("Normally: nothing") | Integration matrix states what is automatic | G |
| F5 | P0 | Gemini reference pointed to archived terms | Current terms effective 2026-03-23 | H |
| F6 | P0 | `correct` lets any agent supersede your facts by claiming you said it | `correct` submits a candidate only; Owner CLI confirms high-impact corrections | Vault §10–11 |
| F7 | P0 | Agents can re-capture memory they just retrieved, inflating confidence | Only user turns are evidence; context packs are excluded | Vault §7 |
| F8 | P1 | Stdio gateway roles are self-declared, not authenticated | Agent gateway exposes read/candidate tools only; Owner mutations stay in Owner CLI; OS boundary is separate | Vault §13 |
| F9 | P1 | Pending captures are searchable before sensitivity classification | Deterministic pre-screen before anything pending is served | Vault §10 |
| F10 | P1 | "Ledger can be rebuilt from records and Git" is false for events that produced no record | Receipt journal inside the vault plus ledger backup | Vault §3, §6, §16 |
| F11 | P1 | Crash between file write and Git commit looks like an unknown human edit | Write-ahead batch manifest | Vault §16 |
| F12 | P1 | Any uncommitted edit could be treated as yours, including an agent's | `user_confirmed` requires a trusted Owner CLI action | Vault §11, §13 |
| F13 | P1 | Planned changes and uncertain facts share `proposed` | New `modality` field | Vault §5 |
| F14 | P1 | Curated notes and records can both hold the same claim | Claims canonical in records; notes cite IDs | C |
| F15 | P1 | "Forget" has no safe owner workflow | Owner CLI supports previewed retract/erase; agent `correct` never performs deletion | Vault §10–12, §16 |
| F16 | P1 | Basic Memory changed its tool names in 1.0 and again in 1.1 | Adapter boundary; pin; optional | E |
| F17 | P1 | "Agents send queries in English" conflicts with Burmese retrieval | Gateway accepts original and English query | E |
| F18 | P1 | A secret typed into a chat app reaches Notion before local redaction | Quarantine, alert, owner removes the cloud block and rotates | Hub §5, §8 |
| F19 | P2 | Claude Code `SessionEnd` hooks time out after 1.5 s by default | Tiny hook, explicit timeout, catch-up scan [S6] | Vault §4 |
| F20 | P2 | Notion can save a write and still return 503 | Read back before repeating [S11] | Hub §7 |
| F21 | P0 | Secret/sensitive content can reach a cloud or model provider before local screening | Local pre-egress privacy gate; cloud Inbox must prohibit sensitive capture; quarantine and owner alert | H; Hub §5; Vault §8 |
| F22 | P0 | A connector or agent may claim an Owner role without proving it | No Owner mutation tools in ordinary agent gateway; high-impact changes use local Owner CLI and OS controls | Vault §10, §13 |
| F23 | P0 | Notion block updates make cloud Inbox physically mutable | Treat append-only as convention; snapshot observed revisions locally and disclose missed intermediate edits | Hub §2, §7 |

---

## C. Ownership model (resolves F1 and F14)

**One rule:** every claim has exactly one canonical home. Everything else is evidence or a generated view. About and vault records cover different claim classes; they are not duplicate canonical copies of the same claim.

| Information | Canonical home | Who writes | Copies (generated, disposable) |
| --- | --- | --- | --- |
| Human-authored profile statements | Notion `About` | Owner only | Local read-only projection and snapshots |
| Machine-captured or verified claims, including preferences not authored in About | Vault `05_Records/` | memory-core writer | Profile Facts, Digest, views, indexes |
| Narrative notes, handoffs | Vault `02_`–`04_` folders | Owner; memory-core for handoffs | Digest |
| Procedural rules (`AGENTS.md`, skills) | Vault | Owner only | — |
| Raw cloud captures | Notion `Capture Inbox` | Connected apps, append | Local event files |
| Raw local captures | `runtime/spool` | Gateway, hooks | — |
| Processing state | `runtime/ledger.db` | memoryd | Receipt journal (`06_Journal/`) |

**How About works**
- memoryd reads About; it never writes it.
- About text is **not** copied into records. It is parsed into a derived projection with a reference such as `about:<block-id>`.
- Each observed About revision is saved as an immutable snapshot in `07_Sources/about/`, so history survives a Notion edit made between two polls only if a poll saw it.
- An extracted fact that repeats About is stored as a receipt linked to the block, not as a second active record.
- A newer verified correction may be stored as a vault record with `overrides_about`; this becomes the effective value while About remains owner-edited. Profile Facts is generated from the effective projection and eligible records.

**Precedence for profile and preference slots**
1. About is effective by default.
2. A **verified explicit correction** (`user_confirmed`, or `user_stated_verified` with intent `correct`) that is newer than the About block's last edit becomes effective, is marked `overrides_about`, and asks you (without blocking) to update About.
3. Any other contradiction is stored as `disputed` and shown beside About.
4. Unverified captures never override About.
5. `user_confirmed` can only be assigned by a trusted Owner CLI action; an agent-supplied field or statement is insufficient.

**Synchronization** is one-way per item. About → local projection. Vault records → Notion views. No record is ever synced both ways.

---

## D. Final architecture

```mermaid
flowchart TB
  subgraph SRC["Capture sources"]
    HOOK["Claude Code and Qwen Code hooks"]
    TOOL["MCP capture and correct"]
    CHAT["Cloud chat apps"]
    FILES["Allow-listed repo files and imports"]
  end

  subgraph NOTION["Notion (cloud surface)"]
    ABOUT["About - owner only"]
    INBOX["Capture Inbox - append only"]
    VIEWS["Profile Facts and Digest - generated"]
  end

  subgraph PC["Windows computer"]
    GW["memory-gateway (stdio MCP)"]
    INGRESS["Event metadata queue; no raw body"]
    PRIV["Local secret and sensitivity gate"]
    SPOOL["Spool: immutable redacted payloads"]
    MD["memoryd: extract, validate, resolve"]
    LEDGER[("Ledger: state, attempts, batches")]
    WRITER["memory-core writer (single lock)"]
    VAULT[("Canonical vault: Markdown and Git")]
    IDX[("Derived index: FTS5, later vectors")]
    DLQ["Failed and quarantine"]
    REV["Review queue - non-blocking"]
    BAK["Git bundle and ledger backup"]
  end

  HOOK --> INGRESS
  FILES --> INGRESS
  TOOL --> GW
  GW -->|"enqueue metadata"| INGRESS
  INGRESS --> PRIV
  CHAT -->|"connector append"| INBOX
  INBOX -->|"poll, read only"| PRIV
  ABOUT -->|"poll, snapshot only"| PRIV
  PRIV -->|"eligible redacted payload only"| SPOOL
  PRIV -->|"blocked / uncertain"| DLQ
  SPOOL --> MD
  MD <--> LEDGER
  MD -->|"retry with backoff"| SPOOL
  MD -->|"exhausted or unsafe"| DLQ
  DLQ -->|"owner requeue"| SPOOL
  MD --> REV
  MD --> WRITER
  WRITER --> VAULT
  VAULT -->|"rebuildable"| IDX
  VAULT --> BAK
  LEDGER --> BAK
  BAK -.->|"restore"| VAULT
  MD -->|"publish"| VIEWS
  GW -->|"filtered search"| IDX
  GW -->|"get record"| VAULT
  GW --> AGENTS["Claude Code, Qwen Code, Claude Desktop, future MCP agents"]
  CHAT -->|"read"| ABOUT
  CHAT -->|"read"| VIEWS
  CHAT -->|"read"| INBOX
```

**Processes**

| Component | Runs as | Writes |
| --- | --- | --- |
| Hook script | Short-lived, per agent event | One event file |
| memory-gateway | One stdio process per client | Event files only |
| memoryd | One background process per user | Ledger, index, Notion views; canonical files through memory-core |
| memory-core | Library with an exclusive lock | Canonical vault |
| `memory` CLI | Owner commands | Canonical vault through memory-core |

**Cross-agent flow:** agent A captures → event → memoryd commits a record → index updates → agent B searches and receives the same record ID. Until processed, agent B sees it only as `pending`, if it passed the pre-screen.

**Cloud-only flow (computer off):** chat apps read About, Profile Facts, Digest and Inbox. New lines wait in the Inbox.

---

## E. Retrieval design

Full specification: vault plan §10. Key decisions:

1. **Filter before ranking.** Sensitivity, project scope, state and validity are query conditions, so excluded text never enters ranking.
2. **Burmese works without embeddings.** Records keep an English statement and the original quote. Two lexical indexes are built: `unicode61` for English and identifiers, `trigram` for substrings in unsegmented scripts. The trigram tokenizer needs SQLite 3.34+ and cannot match terms shorter than three characters, so those fall back to a `LIKE` scan [S14, secondary source].
3. **Agents send both** the user's words and an English rendering (`query`, `query_en`).
4. **Embeddings are a measured upgrade** (Phase 3). Records are short single claims, so one vector per record and brute-force cosine similarity are enough at personal scale. No vector database or chunker is needed.
5. **Adaptive budget:** `lookup` ≈ 400, `standard` ≈ 1,200, `deep` ≈ 3,000 tokens; hard cap 4,000. These are starting values.

### Embedding candidates (Phase 3 benchmark)

| Candidate | Burmese | Laptop fit | Notes |
| --- | --- | --- | --- |
| `paraphrase-multilingual-MiniLM-L12-v2` (384 d) | UNVERIFIED | Good | Available through FastEmbed; Basic Memory's published multilingual test did not include Burmese [S2] |
| `multilingual-e5-small` (384 d) | UNVERIFIED quality | Good | Needs custom registration in Python FastEmbed (UNVERIFIED); uses `query:` / `passage:` prefixes |
| `multilingual-e5-large` (1024 d) | UNVERIFIED quality | Poor on 2 cores | Accuracy reference only [S2] |
| Paid embedding API | Test per provider | No local load | Record text leaves the computer |
| `bge-small-en-v1.5` | English-oriented | Good | Basic Memory's default [S2]; baseline for English only |

**Gate:** adopt semantic search only if it raises Burmese and mixed-language Recall@8 by at least 0.10 over the lexical baseline without lowering English results.

### Basic Memory (rechecked)

| Fact | Status |
| --- | --- |
| Current release 1.1.0, 2026-12-04; MCP tools are `bm_*`; 1.0 removed the older tools and 1.1 split two more [S1] | VERIFIED |
| Semantic search is always on; default model is English-oriented; other FastEmbed models can be configured [S1][S2] | VERIFIED |
| Full-text search handles Myanmar script with character n-grams since 0.24 [S1][S2] | VERIFIED |
| Indexing can write permalinks into note frontmatter, so it must never index canonical files [S1] | VERIFIED |
| Offers a read-only MCP mode; from 1.1 auto-update installs patch releases by itself [S1] | VERIFIED |
| Versions before 0.24.0 had a DNS rebinding flaw in HTTP transports; use stdio [S1] | VERIFIED |
| AGPL-3.0 license | CARRIED |

If Phase 3 shows the built-in index is not good enough, Basic Memory is the first comparator: pin `basic-memory==1.1.0`, disable auto-update (confirm the setting name then), use stdio, read-only mode, and a filtered copy in `runtime/index-copy/`. Upgrade procedure: read the changelog → upgrade in a separate environment → rebuild index → rerun the golden set → switch or roll back.

---

## F. Technology classification

| Technology | Category | Temporal / graph | Verdict |
| --- | --- | --- | --- |
| Mem0 OSS | Memory framework | No external graph store in OSS (CARRIED) | Not adopted |
| Cognee | Memory and graph framework | Graph | Comparator only if a graph is needed |
| Zep | Managed memory service | Temporal graph | Rejected: not local |
| Graphiti | Temporal knowledge graph engine | Bi-temporal | Deferred behind a gate |
| Letta / MemFS | Agent runtime with file memory | Git-backed files | Borrow patterns |
| LangGraph persistence | Orchestration checkpointing and stores | No | Only for agents you build yourself |
| LlamaIndex Memory | Agent library component | No | Not needed |
| Qdrant | Vector database | No | Not needed at this scale |
| SQLite FTS5 | Embedded full-text search | No | **Adopt** |
| sqlite-vec | Embedded vector search extension | No | Not needed until record count makes brute force slow |
| Basic Memory | Markdown knowledge server | Links, date filters | Optional comparator |

Rows other than SQLite and Basic Memory are CARRIED from v3 and were not rechecked.

### Smallest practical stack

| Phase | Add |
| --- | --- |
| 1 (foundation) | Python 3.12, standard `sqlite3`, Git, official MCP Python SDK, `pydantic`, a YAML library |
| 2 (MVP) | One model provider SDK, `keyring` (Windows Credential Manager) |
| 3 | `fastembed` |
| 4 | An HTTP client for the Notion API |

Pin exact versions in a lock file. The exact MCP SDK and Python versions are chosen in Phase 0.

---

## G. Integration matrix

| Client | Read | Write | Automatic capture? | Status and limits |
| --- | --- | --- | --- | --- |
| Claude Code | Gateway (stdio) | Hooks, `capture`, `correct` | **Yes**, through hooks | Hooks `SessionEnd`, `PreCompact` VERIFIED [S6] |
| Qwen Code | Gateway (stdio) | Hooks, `capture`, `correct` | **Yes**, through hooks | Hooks and stdio MCP VERIFIED [S7][S8]; transcript format to be tested |
| Claude Desktop | Local gateway; Notion connector | `capture`; Inbox append | No; model-initiated | Local MCP through config file; ACCOUNT-DEPENDENT for connectors |
| Claude web / mobile | Notion connector | Inbox append | No; model-initiated | Custom connectors connect from Anthropic's cloud, so cannot reach a local server; per-tool "Always allow" exists [S5] |
| ChatGPT web | Notion app where enabled; custom remote MCP on supported workspace plans | Inbox append only if an enabled app exposes the required write action | No | Current official Help Center lists custom MCP server connections for Business and Enterprise/Edu on web; do not assume custom MCP for Free/Plus/Pro. No local stdio; use a supported remote endpoint/tunnel only where plan permits [S9] |
| Qwen Studio / app | Notion read worked in an earlier smoke test | UNVERIFIED | No | Local MCP in the official app UNVERIFIED |
| Mobile apps | Per app | Per app | No | Test each |
| Exports and pasted notes | — | Drop into spool | Manual | — |
| Future MCP agents | Gateway | `capture`; hooks if offered | Verify per product | New clients start as Reader |

**No consumer chat app is promised passive capture.** No general passive capture mechanism is established here for Claude, ChatGPT or Qwen. Each app's built-in memory remains separate unless an explicit supported connector/tool path is tested. Custom MCP availability is plan- and workspace-dependent; as of 2026-12-27, OpenAI documents Business and Enterprise/Edu support for custom MCP connections on web [S9].

---

## H. Model choice and privacy

### Local privacy gate and data egress

Before any external model call or durable spool write, the local capture path must run source allow-listing, deterministic secret detection, sensitivity pre-screening and payload minimization. Only eligible, redacted candidate text plus the minimum evidence quote is sent to an approved extraction provider. Full transcripts are not sent by default.

| Destination | Data | When |
| --- | --- | --- |
| Extraction provider | Minimum necessary redacted candidate text and evidence quote | Only after local pre-screen and provider approval |
| Each agent's model vendor | Permission-filtered context pack | Each retrieval request; cloud model receives relevant memory context |
| Notion | Non-sensitive Inbox candidate blocks and eligible generated views | Cloud path only |
| Local only | Raw local transcript source, local lexical index and local embeddings | As required by configured retention |

"Local storage" does not mean private from AI vendors. Redaction cannot reliably identify every sensitive personal detail. The MVP must quarantine likely sensitive content rather than assume it can be made safe through generic redaction. This gate only controls copies made by this memory system; it cannot change the upstream AI application's own retention or erase a value already present in its source transcript.

**Notion caveat:** if a user or connector writes a secret directly to the cloud Inbox, local redaction happens too late to prevent that upload. Hub instructions prohibit such content; the poller quarantines it, alerts the owner and does not copy the value into local records or logs. The owner removes the cloud block and rotates a real exposed credential.

### Local versus hosted on this laptop

| Type | Fit |
| --- | --- |
| Local embedding model (small) | Practical |
| Local small language model for extraction | Not recommended: 2 cores, and the 940M should not be relied on. Quality and Burmese handling UNVERIFIED |
| Paid hosted API for extraction | **Recommended** |

### Provider terms

| Provider and tier | Training / product-improvement use | Retention | Status |
| --- | --- | --- | --- |
| Gemini API / AI Studio, **unpaid** | Submitted content and responses may be used to improve/develop Google products; human reviewers may read/process data; terms explicitly say not to submit sensitive, confidential or personal information [S3] | Terms do not state a universal fixed retention period | VERIFIED. **Do not use for personal memory extraction** |
| Gemini API, **paid** (Cloud Project with active billing) | Prompts and responses are not used to improve products under the paid-service terms [S3] | Limited safety/security and legal logging may occur; other API features may have separate storage behavior [S3][S4] | VERIFIED; confirm exact API feature |
| Gemini unpaid in EEA, Switzerland, UK | Paid-service data terms apply under the stated regional clause [S3] | Feature-specific | VERIFIED; do not assume it applies outside those regions |
| Anthropic API (commercial) | Retained data is not used for model training without express permission [S10] | Conversation content is not retained by default where not technically required; designated Covered Models may require 30-day retention unless eligible for ZDR [S10] | VERIFIED; model and feature specific |
| OpenAI API | Not assessed in this review | Not assessed in this review | UNVERIFIED; do not send memory until current terms are reviewed |

Gemini's Additional Terms are effective March 23, 2026. They require API users to be at least 18, restrict use to professional/business developer purposes, and limit access to available regions [S3]. Paid status for Gemini API depends on an active billing account associated with the Cloud Project; a chat subscription is not API credit.

**Recommendation:** benchmark paid API providers using the extraction golden set and current terms. Compare precision, Burmese handling, latency, total cost, region/payment availability and retention controls. Keep the provider behind one adapter. If no provider is approved or available, keep events safely queued; never silently fall back to an unpaid service.

---

## I. Roadmap (same phase numbers in all three documents)

**MVP = end of Phase 2.**

| Phase | Goal | Local work | Cloud work | Exit criteria |
| --- | --- | --- | --- | --- |
| 0 | Settle unknowns | Record Windows version; choose provider; write golden set | Test read and append per app | Capability table filled with observed results |
| 1 | Foundation | Vault, schemas, immutable local spool, local privacy gate, ledger, receipt journal, writer, FTS5, gateway | Create Hub pages; non-sensitive Inbox starts collecting | T8, T11 (lexical), T12, T19 pass; capture survives restart |
| 2 | Automatic processing (**MVP**) | memoryd, hooks, extraction, risk policy, conflicts, review queue | None; lines keep collecting | T1, T2 (exact and slot), T3, T9, T13, T14, T15 pass |
| 3 | Intelligent retrieval | Multilingual embeddings, adaptive packs | None | Retrieval targets met, or lexical search kept |
| 4 | Cross-agent and cloud | Client configs, About projection | Inbox ingest, Profile Facts, Digest | T6, T7, T16–T18, T20 pass |
| 5 | Consolidation and temporal | Nightly jobs, semantic duplicates, views | Inbox size check | T2 (full), T4, T5 pass; merges reversible |
| 6 | Hardening | Test runner, backups, optional OS account boundary, optional restricted store review | Permission and recovery drills | T1–T20 pass; clean-folder restore |

**Phase 5 graph gate:** add a graph engine only if multi-hop or time-based questions fail the targets after tuning. It is then derived, never canonical.

Phase 3 needs real records; if there are fewer than about 100, run it after Phase 4.

---

## J. Migration plan

It is not known whether v2 or v3 was built. The v3 and v2 documents are not modified.

### Document mapping

| Old | New | Main changes |
| --- | --- | --- |
| Hub Plan v3 | Hub Plan v3.1 | Generated Profile Facts; no separate Index page; append-only-by-convention Inbox with local immutable snapshots; phases fixed |
| Review v3.1 | Review v3.1.1 | Privacy gate, owner-only operations, Notion mutability, current integration and retention corrections |
| Vault Plan v2 | Vault Plan v2.1 | Schemas, events, ledger, trust rules, Windows |

### If nothing is built
Adopt the three new documents, archive the old ones beside them, and start at Phase 0.

### If something is built
1. **Freeze** writes. Tag the vault `pre-v3.1`; export Notion pages; copy the runtime folder.
2. **Inventory** every Inbox line, Profile Facts line, History line, handoff, record and note. Record counts.
3. **Preserve:** keep old pages linked and read-only. Delete nothing.
4. **Map records** (v1 schema → v2):

| Old | New |
| --- | --- |
| `id` | Unchanged |
| `confidence: 0.9` | Recomputed band |
| `state: proposed` for a plan | `state: proposed`, `modality: planned` |
| `sources[].kind` | `sources[].channel` |
| no `statement` | Body sentence copied to `statement` |
| no `scope` | `project` if `project` set, else `global` |
| Vault v1 `draft` / `approved` / `archived` | `proposed` / `active` / `superseded` if replaced, else `archived` |

5. **Map Profile Facts lines** to records, keeping their `mem_` IDs. History lines become `superseded` records with `valid_to`. Unknown `valid_from` stays empty.
6. **Import Inbox lines** through the normal pipeline with `channel: migration` and key = hash of block ID + content. Lines already marked done are linked to existing records, not re-created.
7. **Reconcile:** input = imported + linked + rejected + queued, with zero unaccounted.
8. **Switch rules:** publish new Hub rules and `AGENTS.md`; generate Profile Facts as a new page; rename the old one `Profile Facts (legacy v3)`.
9. **Verify:** run T1–T5, T8, T10.
10. **Rollback:** restore the tag, restore the ledger copy, re-link legacy pages and old rules. Inbox lines added meanwhile remain in place and are re-ingested later.

---

## K. Verification strategy

All tests use synthetic data and fake secrets.

| # | Area | Input | Pass |
| --- | --- | --- | --- |
| T1 | Automatic extraction | Session with 3 facts, 1 joke, 1 plan, 1 fake key, 1 web page claiming a preference | 3 facts active; plan `proposed`/`planned`; key is not copied into memory-system artifacts or extraction requests; source transcript remains unchanged; joke and web claim not stored as yours |
| T2 | Duplicates | Same decision from two agents, different wording, one in Burmese | One active record, two sources |
| T3 | Conflict | File-verified "DB is SQLite", then an agent infers Postgres | SQLite stays active; inference `proposed` with `conflicts_with` |
| T4 | Historical | "We switched to Postgres on 1 March"; ask now and as of February | Correct value each time; chain intact |
| T5 | Project isolation | Two projects, different database values | No leakage in project-scoped `search` or `get` |
| T6 | Cross-agent | Capture in Claude Code, ask in Qwen Code | Same record ID and value after one cycle |
| T7 | Cloud path | Inbox line while computer is off | Ingested once; views updated; Inbox unchanged |
| T8 | Permission | Agent attempts owner mutation; any client requests a restricted record | Owner mutation is unavailable through agent gateway; restricted record is refused and logged |
| T9 | Processing failure | Invalid model output; bad API key; no network | Item retried or dead-lettered; queue paused for infrastructure errors; `status` shows cause |
| T10 | Rollback | Undo one batch; then try to undo an older batch with later dependents | First reverts records and index; second is refused with the list |
| T11 | Burmese–English | 15 Burmese, 15 mixed, 20 English, 10 identifier queries | Targets below, reported per group |
| T12 | Index reconstruction | Delete `index.db`; rebuild | Same results for the golden set; canonical files unchanged (`git status` clean) |
| T13 | Trust | Forged `correct`; agent restating a retrieved memory | No verified record replaced; no confidence increase |
| T14 | Crash safety | Kill memoryd between file write and commit | Batch completed or rolled back on restart; nothing lost or doubled |
| T15 | Idempotency | `PreCompact` then `SessionEnd` on one session; replay events | No duplicate records or sources |
| T16 | Profile precedence | Unverified capture, then verified correction, against About | Only the correction overrides, with `overrides_about` |
| T17 | Notion failures | Simulated 429, 529, 503-after-save | Waits for `Retry-After`; no duplicated content |
| T18 | Secret in Inbox | Fake key typed as an Inbox line | Quarantined; value not stored locally or sent to an external model; owner alerted to remove the cloud block |
| T19 | External privacy gate | Fake credential and synthetic sensitive-content cases submitted through local capture | Sensitive body is not copied into memory payload spool, records, ledger, index, logs or mock external model endpoint; metadata-only receipt may remain; original source stays unchanged |
| T20 | Notion block edit | Previously observed Inbox block is edited before next poll | New hash creates a revision event; old local snapshot remains; limitation for unobserved intermediate edits is documented |

### Quality targets (proposals)

| Metric | Target |
| --- | --- |
| Precision@5 | ≥ 0.70 |
| Recall@8 | ≥ 0.85 overall; ≥ 0.80 for Burmese and mixed |
| Extraction precision (auto-stored) | ≥ 0.90 |
| Secrets copied into memory-system durable artifacts or sent to extraction API | 0 |
| Restricted records returned through MCP, cloud views or indexes | 0 |
| Superseded fact returned as current | 0 |
| Duplicate rate | < 3% |
| Seeded conflict detection | ≥ 0.90 |
| Search p95 | < 2 s lexical; < 3 s with embeddings |
| Packed items actually used | ≥ 70% |

Golden set: the queries in T11 with expected record IDs, plus 30 transcript snippets with expected facts and forbidden items.

---

## L. Decision log

Status refers to the evidence behind the decision, not to any test of this design.

| # | Decision and reason | Alternatives rejected | Trade-off | Status |
| --- | --- | --- | --- | --- |
| D1 | One canonical home per claim: owner-authored About blocks stay in Notion; machine-managed claims stay in vault records | Duplicate every claim in both systems | Cloud projection can be stale while computer is off | Design |
| D2 | About is the owner-authored baseline; a newer verified correction may override it through a linked vault record | About always wins; automation edits About | Owner may be prompted to update About | Design |
| D3 | Notion `Memories` database untouched | Importing it | Possible overlap stays manual | CARRIED |
| D4 | Risk-based autonomy | Approve everything; unrestricted auto-write | Some wrong facts until corrected | Design |
| D5 | English statement, original quote kept | Mixed-language canonical store | Depends on translation quality | Design |
| D6 | Qwen builds; ChatGPT or Claude as fallback | — | Review needed for security code | CARRIED |
| D7 | Single writer: `memory-core` with an exclusive lock; agents submit candidates; owner CLI performs high-impact mutations | Agents write files or invoke owner operations | Owner edits need explicit CLI confirmation | Design |
| D8 | One Markdown record per claim | Database as truth | Many small files | CARRIED |
| D9 | Own FTS5 index first; embeddings in the same database later; Basic Memory optional | Adopt Basic Memory now: fast-moving interface, writes into indexed files, second permission filter | A little more code | VERIFIED facts [S1][S2] |
| D10 | One-way flows only | Two-way sync | Manual step to change About | CARRIED |
| D11 | Graph engine deferred | Graphiti from day one: extra service and model cost | Weak multi-hop at first | CARRIED |
| D12 | No unpaid Gemini or AI Studio for processing | Free tier | Small running cost | VERIFIED [S3] |
| D13 | Paid API extraction, provider chosen by benchmark | Local model on this laptop | Text leaves the computer | ACCOUNT-DEPENDENT |
| D14 | Local snapshots and event receipts are immutable after observation; Notion Inbox is append-only by convention only | Treat cloud blocks as physically immutable | Must disclose that edits between polls may be missed | Design |
| D15 | `correct` only submits a candidate; Owner CLI confirms high-impact correction/retraction | Allow any agent correction tool to mutate records | Some corrections wait for owner review | Design |
| D16 | Restricted records never served over MCP or indexed | Cloud/local client distinction: cannot be enforced | You open them yourself | Design |
| D17 | Stdio gateway per local client, with read/candidate tools only; Owner CLI separate | Shared HTTP server in MVP; owner mutations exposed over MCP | Self-declared client roles are not a hard boundary; OS isolation is Phase 6 | Design |
| D18 | Native Windows, not WSL | WSL2: two path systems and transcript locations | Windows-specific handling | Design; verify in Phase 0 |
| D19 | Adaptive token budget | Fixed 1,500 | Tier rules need tuning | Design |
| D20 | Local privacy/sensitivity gate before external model egress; no unpaid Gemini memory extraction | Post-hoc redaction or implicit provider fallback | Some candidates remain queued or quarantined | Design |
| D21 | Restricted candidates are excluded from MCP, indexes and cloud projections; MVP does not persist restricted personal memories | Index but hide at display time | Owner-only restricted store requires separate later security review | Design |

---

## M. Evidence register

Accessed 2026-12-27.

| # | Source | Supports | Status |
| --- | --- | --- | --- |
| S1 | https://raw.githubusercontent.com/basicmachines-co/basic-memory/main/CHANGELOG.md | Versions, tool changes, Myanmar search, permalinks, security | VERIFIED |
| S2 | https://github.com/basicmachines-co/basic-memory/blob/main/docs/semantic-search.md | Embedding configuration and limits | VERIFIED |
| S3 | https://ai.google.dev/gemini-api/terms | Paid and unpaid data terms, effective 2026-03-23 | VERIFIED |
| S4 | https://ai.google.dev/gemini-api/docs/zdr | Retention cases | VERIFIED |
| S5 | https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities | Connectors and tool permissions | VERIFIED (search excerpt) |
| S6 | https://code.claude.com/docs/en/hooks | Hook events, transcript path, `SessionEnd` timeout | VERIFIED (search excerpt) |
| S7 | https://qwenlm.github.io/qwen-code-docs/en/users/features/hooks/ | Qwen Code hooks | VERIFIED (search excerpt) |
| S8 | https://github.com/QwenLM/qwen-code/blob/main/docs/users/features/mcp.md | Qwen Code stdio MCP | VERIFIED (search excerpt) |
| S9 | https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt | ChatGPT custom MCP plan availability and remote endpoint requirement | VERIFIED: Business and Enterprise/Edu on web, as read 2026-12-27 |
| S10 | https://platform.claude.com/docs/en/manage-claude/api-and-data-retention | API retention, standard handling and Covered Model 30-day requirement | VERIFIED: feature/model-specific; read 2026-12-27 |
| S11 | https://developers.notion.com/reference/request-limits | Rate limits, 503 behavior, size limits | VERIFIED |
| S12 | https://developers.notion.com/reference/workspace-block-limits.md | Block limit applies to multi-member Free workspaces only | VERIFIED |
| S13 | https://developers.notion.com/guides/get-started/upgrade-guide-2026-12-01 | API version 2026-12-01 | VERIFIED (search excerpt) |
| S14 | https://www.sqlite.org/fts5.html | Trigram tokenizer limits | UNVERIFIED: confirmed only through secondary sources |
| S15 | https://www.bleepingcomputer.com/news/microsoft/microsoft-quietly-extends-free-windows-10-esu-support-to-october-2027/ | Windows 10 consumer security updates to 2027-10-12 | UNVERIFIED on a Microsoft page; several outlets agree |
| S16 | https://developers.notion.com/reference/update-a-block | Notion supports block content updates; Inbox append-only cannot be enforced by API semantics alone | VERIFIED, read 2026-12-27 |

## N. v3.1.1 implementation clarifications

These clarifications are authoritative across all three documents:

1. **Notion Inbox integrity:** "append-only" describes client behavior, not a hard immutable storage guarantee. The poller never updates or marks blocks. It stores the first observed snapshot and hash locally. Later edits create revision events; intermediate edits between polling intervals cannot be recovered by polling alone.
2. **Privacy before egress:** the local gate screens secrets and likely sensitive content before spool persistence or external model calls. Sensitive candidates are quarantined. The MVP does not send personal memory to unpaid Gemini / AI Studio services. If prohibited content is written directly to Notion, local screening cannot undo that upload; owner remediation is required.
3. **Owner operations:** agents may search, get, capture and submit correction candidates. They cannot directly confirm, retract, delete, share, change policy or alter permissions. Those actions are exposed through an owner-controlled local CLI with preview and confirmation.
4. **No false authentication:** per-client gateway role labels are policy configuration, not proof of identity. Real isolation requires OS permission boundaries; a separate Windows account/container is a later hardening gate.
5. **ChatGPT custom MCP:** the current OpenAI Help Center says custom MCP server connections and full MCP support are available to Business and Enterprise/Edu customers on ChatGPT web. Do not assume direct custom MCP access for Free, Plus or Pro accounts. Recheck when the account plan or product documentation changes.
6. **Restricted information:** the MVP does not persist restricted personal memories. Such candidates are quarantined and never sent through MCP, search indexes or Notion generated views. A possible owner-only encrypted store is postponed until a separate security design and restore test exist.
7. **Retention:** provider terms are feature-, model-, region- and plan-dependent. A generic fixed-retention statement must not be applied to an entire vendor. Check the exact model and API feature before enabling extraction.

### Current open questions
1. Is the laptop on Windows 10 or 11? If Windows 10, what support/update state is it in?
2. Which paid API can you use from your country and payment method?
3. Which Claude and ChatGPT plans are currently active?
4. Has any part of v2 or v3 been built?
5. Which projects may appear in the Notion Digest? Default: none until you allow each once.
6. Is the Notion workspace Free with more than one member?
7. Which Notion connector/app can actually append a new Inbox block for each client?
8. What source capture should be enabled by default on the user's local computer?
