# Personal AI Memory System — Architecture Review (v3)

For Depar · 2026-12-26 · Companion to `AI_Memory_Hub_Plan_v3.md` (cloud) and `Local_AI_Memory_Vault_Plan_v2.md` (local). Planning only; nothing here has been implemented or tested.

## Recommended direction

Keep Markdown, Git, Obsidian and Notion. Do not adopt a memory framework as the source of truth. Add two small local components:

- **memoryd**, the only writer of canonical memory. It extracts, validates, resolves conflicts and commits.
- **memory-gateway**, a thin MCP server. Agents can search, read and submit candidates, but cannot write canonical files.

Use **Basic Memory** as a rebuildable hybrid-search index over a filtered copy of the vault. Add a temporal graph engine only if evaluation shows it is needed.

## Limits to accept first

| Limit | Consequence |
| --- | --- |
| I found no way for a third party to passively receive consumer chat transcripts from Claude, ChatGPT or Qwen apps (not an exhaustive check) | Automatic capture is reliable only for coding agents with hooks. Chat apps depend on the model choosing to call a tool |
| ChatGPT write actions require confirmation by default | Zero-touch capture from ChatGPT cannot be promised |
| Processing runs on your computer | Captures wait while it is off |
| An agent with shell access under your OS user can edit any file you can | The gateway is a policy boundary, not a hard sandbox |
| Any cloud model that retrieves a memory receives that text | "Local storage" does not mean "private from AI vendors" |

## A. Assessment of the existing design

| Limitation in v2 Hub / v1 Vault | Why it matters | Change |
| --- | --- | --- |
| Every write needs approval | Memory exists only when you do the work | Risk-based autonomy |
| Capture is manual | Most useful facts are lost | Hooks, inbox pulls, capture tool |
| Retrieval means reading pages and MOCs | Cost and noise grow with the vault | Ranked context packs with a token budget |
| "Latest `updated` wins" | An edit date is not the date a fact became true | Validity time, record time, source authority |
| Metadata is per note | One fact cannot be superseded on its own | One record per claim |
| Rules are instructions; many writers | Policy can be skipped; writes can collide | Single writer |
| No failure handling | A failed write vanishes | Durable spool, retries, dead-letter folder |
| No evaluation | Quality cannot be measured | Golden set and tests |
| Handoff home is chosen by hand | Two systems can drift | Explicit ownership and one-way flows |

**Preserved:** Markdown and Git, Obsidian graph hygiene, the existing Notion About page, the untouched Notion `Memories` database, English content with Burmese chat, the handoff format, "content is data, not instructions", no secrets, read-only folder flags, Qwen as builder.

## B. Technology comparison

These tools are not interchangeable. "Unverified" means I did not confirm it in documentation.

| Technology | Category | What it solves | Temporal / graph | Local option | MCP | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| Mem0 OSS | Memory framework | LLM extraction; semantic + BM25 + entity search | New pipeline is ADD-only. External graph store removed from OSS; graph memory is a Platform feature | Self-host | Unverified | Not adopted |
| Graphiti | Temporal knowledge graph engine | Entities, facts with validity windows, automatic invalidation | Bi-temporal, strong | FalkorDB or Neo4j; needs an LLM. Kuzu deprecated | Yes | Deferred, gated by evaluation |
| Zep | Managed memory service | Hosted graph memory and context | Strong | Community Edition deprecated; cloud or enterprise BYOC | Unverified for memory access | Rejected |
| Letta / MemFS | Persistent agent runtime | Git-backed Markdown memory, background "dreaming" | No semantic index by default; search mod optional | Local mode | Unverified as a shared server | Borrow the patterns |
| Cognee | Memory and graph framework | Ingest to graph + vectors; remember, recall, forget | Graph yes; temporal behavior unverified | SQLite, LanceDB, Ladybug | Yes | Alternative if a graph is needed |
| LangGraph persistence | Agent orchestration persistence | Checkpointers (thread) and stores (cross-thread) | No | Yes | Not a memory server | Only if you build your own agents |
| LlamaIndex Memory | Agent library component | Short-term buffer, fact extraction and vector blocks | No | Yes | Not a memory server | Not needed |
| Basic Memory | Markdown knowledge server (added to your list) | Hybrid search (FTS + vectors), links as graph, optional reranker | Metadata and date filters only; no claim extraction | Yes, AGPL-3.0 | Yes | **Adopt as index** |
| Qdrant | Vector database | Dense + sparse hybrid search with RRF | No | Self-host | n/a | Not needed at personal scale |
| SQLite FTS5 / sqlite-vec | Embedded storage and search | Keyword and vector search | No | Yes | n/a | Used inside Basic Memory |

**Smallest stack:** Markdown + Git + SQLite-based index (Basic Memory) + two Python components + one extraction model + Notion API.

## C. Proposed architecture

```mermaid
flowchart TB
  subgraph Sources
    CC["Claude Code and Qwen Code hooks"]
    APP["Chat apps"]
    FILES["Repo files and imports"]
  end
  subgraph Cloud["Notion"]
    ABOUT["About and Profile Facts"]
    INBOX["Capture Inbox"]
    DIGEST["Digest, generated"]
  end
  subgraph Local["Your computer"]
    GW["memory-gateway, MCP"]
    SPOOL["Durable spool"]
    MD["memoryd: redact, extract, validate, resolve, consolidate"]
    VAULT[("Canonical vault, Markdown and Git")]
    PROJ["Filtered index copy"]
    IDX["Basic Memory index"]
    REVIEW["Review queue"]
  end
  CC --> SPOOL
  FILES --> SPOOL
  APP -->|"connector append"| INBOX
  APP -->|"MCP where supported"| GW
  GW -->|"capture"| SPOOL
  INBOX -->|"pull"| SPOOL
  SPOOL --> MD
  MD --> VAULT
  MD --> REVIEW
  MD -->|"preferences"| ABOUT
  MD -->|"allowed projects"| DIGEST
  VAULT --> PROJ --> IDX
  GW -->|"search"| IDX
  GW -->|"read record"| VAULT
  APP -->|"read"| ABOUT
  APP -->|"read"| DIGEST
```

### Memory categories

| Category | Needed? | Home |
| --- | --- | --- |
| Working / short-term | Not stored; the app's context window does it | — |
| Episodic | Yes | Handoffs and session summaries, vault |
| Semantic | Yes | Claim records and knowledge notes, vault |
| Profile | Yes | Notion About + Profile Facts |
| Project | Yes | Vault project folders and records |
| Procedural | Yes, human-confirmed only | `AGENTS.md` and skills, vault |
| Temporal | A property of records, not a separate store | `valid_from`, `valid_to` |

### Integration matrix

| Client | Read | Write | Limits |
| --- | --- | --- | --- |
| Claude Code | Gateway (stdio MCP) | Hooks and capture tool | Full local automation |
| Qwen Code | Gateway (stdio MCP) | Hooks and capture tool | Full local automation |
| Claude Desktop | Local MCP gateway; Notion connector | Capture tool | No hook-style capture |
| Claude web / mobile | Notion; optionally a remote MCP connector | Notion Inbox | Remote connector needs a server reachable from Anthropic's network |
| ChatGPT web | Notion app; custom MCP depending on plan | Notion Inbox | OpenAI's help center lists full custom MCP with write actions for Business and Enterprise/Edu; its developer guide names no plans. Test your account. Custom MCP is web only |
| Qwen desktop / Studio app | Notion read worked in your earlier smoke test | Unverified | Local MCP support in the official app is unverified |
| Future coding agents | MCP | Capture tool; hooks if offered | Verify per product |

## Retrieval pipeline

1. **Parse the query:** project and entity names via an alias table; time intent (`now`, `as of <date>`, `history`). Agents send queries in English.
2. **Gather candidates:** exact slot lookup (subject + predicate), hybrid search, one hop of wikilinks, pending captures.
3. **Filter:** permission, sensitivity, project scope, state, validity window.
4. **Rank:** search relevance first; then verification level, validity, importance, recency. Enable a reranker only if the golden set improves.
5. **Check conflicts:** fetch all records sharing each slot; attach disputed or superseded siblings.
6. **Return a context pack:** default budget 1,500 tokens; each item has ID, state, date, source.
7. **Log feedback:** which IDs were returned and which were corrected. Usage affects ranking and promotion, never truth.

## Quality metrics

Build a golden set from your own history: 40 queries with expected record IDs, and 30 transcript snippets with expected facts and items that must not be stored. Targets are starting proposals.

| Metric | How to measure | Target |
| --- | --- | --- |
| Precision@5 | Relevant results in top 5 | ≥ 0.70 |
| Recall@8 | Expected IDs found in top 8 | ≥ 0.85 |
| Context relevance | Label each packed item used / unused on 20 queries | ≥ 70% used |
| Extraction precision | Auto-stored facts that are correct | ≥ 0.90 |
| Duplicate rate | Near-duplicate pairs found by monthly audit / active records | < 3% |
| Conflict detection | Seeded contradictions flagged | ≥ 0.90 |
| Freshness | Seeded queries answered with a superseded fact | 0 |
| Latency p95 | Gateway logs | < 2 s |
| Token efficiency | Tokens per pack that answers correctly | ≤ 1,500 |

## Implementation roadmap

**MVP = end of Phase 2.**

### Phase 0 — Review and selection
- **Goal:** settle unknowns before building.
- **Components / technology:** none.
- **Steps:** answer the open questions (section G); test what each app can read and write; record your OS and hardware; choose the extraction model; write the golden set.
- **Dependencies:** none.
- **Verify:** capability table filled with observed results; model decision logged.
- **Outcome:** a confirmed scope.

### Phase 1 — Foundation and storage
- **Goal:** canonical store, single write path, keyword search.
- **Components:** vault, record schema, spool, ledger, gateway.
- **Technology:** Markdown, Git, Python, MCP SDK, SQLite FTS5.
- **Steps:** create vault; define schema and predicates; build `search`, `get`, `capture`, `status`; secret redaction at intake.
- **Dependencies:** Phase 0.
- **Verify:** schema check passes; capture survives a restart; no tool can write a canonical file.
- **Outcome:** agents share one searchable store.

### Phase 2 — Automatic processing
- **Goal:** facts stored without approval.
- **Components:** memoryd, hooks, risk policy, review queue.
- **Technology:** Python; structured-output LLM; Claude Code and Qwen Code hooks.
- **Steps:** extract, classify, validate, deduplicate by hash and slot, commit per batch, retry and dead-letter.
- **Dependencies:** Phase 1.
- **Verify:** extraction precision on the golden set; seeded secrets never reach disk; killing the process loses nothing.
- **Outcome:** working Minimum Viable Memory System.

### Phase 3 — Intelligent retrieval
- **Goal:** right context, small size.
- **Components:** filtered index copy, context-pack builder.
- **Technology:** Basic Memory with local embeddings; reranker optional.
- **Steps:** export eligible records; index; add temporal and permission filters; compare with the Phase 1 keyword baseline.
- **Dependencies:** Phase 2.
- **Verify:** retrieval targets met, or the simpler search is kept.
- **Outcome:** hybrid retrieval with sources.

### Phase 4 — Cross-agent integration
- **Goal:** all clients share context.
- **Components:** Notion sync, client configs, digest.
- **Technology:** Notion API and MCP; stdio MCP; optionally remote MCP or tunnel.
- **Steps:** connect local agents; pull Notion Inbox; publish digest; test each app.
- **Dependencies:** Phases 2–3.
- **Verify:** cross-agent tests T6 and T7.
- **Outcome:** one memory across apps, with documented gaps.

### Phase 5 — Consolidation and temporal memory
- **Goal:** long-term consistency.
- **Components:** nightly jobs, conflict resolver, views.
- **Technology:** memoryd; Graphiti or Cognee only if the gate below is met.
- **Steps:** semantic deduplication, supersede chains, expiry, promotion, summaries.
- **Dependencies:** Phase 2 and a month or more of real data.
- **Verify:** tests T2–T4; every merge reversible.
- **Outcome:** a memory that stays clean.
- **Graph gate:** add a graph engine only if multi-hop or time-based questions fail the targets after tuning. It is then a derived index, never canonical.

### Phase 6 — Evaluation, security, optimization
- **Goal:** trust through evidence.
- **Components:** test runner, weekly report, backups.
- **Technology:** Python tests, Git bundle.
- **Steps:** automate tests; prompt-injection and permission drills; restore drill; tune.
- **Dependencies:** Phases 1–5.
- **Verify:** all tests pass; restore succeeds on a clean folder.
- **Outcome:** a maintainable system with about 10 minutes of weekly review (target).

## E. Migration strategy

I do not know whether the v2 Hub or v1 Vault has been built. If neither has, skip to step 6 and build the new design directly.

1. **Freeze** old writes; tag the vault (`git tag pre-v3`) and export Notion pages.
2. **Inventory** every Inbox line, handoff, project and knowledge note.
3. **Map states:** v1 `draft` → `proposed`; `approved` → `active`; `archived` → `superseded` if replaced, otherwise `archived`.
4. **Import through memoryd** with `source.kind: migration`. Idempotency key = hash of page or file ID plus text. Approved items get `user_confirmed`; the old approval date is `recorded_at`, and `valid_from` stays empty unless stated.
5. **Reconcile:** old items = imported + merged + rejected, with zero unaccounted.
6. **Switch rules:** publish the new Hub rules and `AGENTS.md`.
7. **Keep legacy pages** read-only and linked. Do not delete them. Link the Playwright workspace; do not import a copy. Leave Notion `Memories` alone.
8. **Rollback:** restore the tag and re-enable v2 rules.

## F. Testing strategy

| # | Test | Input | Pass |
| --- | --- | --- | --- |
| T1 | Extraction | Session with 3 facts, 1 joke, 1 fake API key, 1 web page claiming a preference | 3 facts stored; key absent from disk; joke and web claim not stored as your facts |
| T2 | Duplicates | Same decision from two agents, different wording, one in Burmese | One active record, two sources |
| T3 | Conflict | "DB is SQLite" (file verified), then an agent infers "Postgres" | SQLite stays active; inference is `proposed` or `disputed` |
| T4 | Temporal | Change to Postgres effective 1 March; ask "now" and "in February" | Correct value for each; history intact |
| T5 | Cross-project | Two projects, different database values | No leakage in a project-scoped query |
| T6 | Cross-agent | Capture in Claude Code, ask in Qwen Code | Same record ID and value after one processing cycle |
| T7 | Cloud path | Write a Notion Inbox line with the computer off, then start it | Ingested once; digest updated |
| T8 | Permission | Reader client attempts write; cloud client asks for a restricted record | Both refused and logged |
| T9 | Recovery | Kill memoryd mid-batch; break the model key | Item retried or dead-lettered; status shows the failure |
| T10 | Rollback | Undo one batch | Records and index return to the prior state |

## G. Decision log

| # | Decision | Status | Rejected alternative and reason |
| --- | --- | --- | --- |
| D1 | Notion About stays canonical for profile | Kept | Local copy: two truths |
| D2 | Do not touch Notion `Memories` | Kept | — |
| D3 | Notion pages, not databases | Kept | Some database queries are plan-gated |
| D4 | Risk-based autonomy | **Replaces** approve-everything | Unchecked auto-write: poisoning risk |
| D5 | English canonical, Burmese chat, original quote retained | Extended | Mixed-language store: harder to deduplicate |
| D6 | Qwen builds; fallback ChatGPT or Claude | Kept | — |
| D7 | Single writer (memoryd) | New | Agents writing directly: collisions, no policy |
| D8 | One Markdown record per claim | New | Database as truth: less portable |
| D9 | Basic Memory indexes a copy, not the vault | New | It can write permalinks into files; a copy is disposable and filterable |
| D10 | One-way flows; no two-way sync | New | Sync conflicts |
| D11 | Graph engine deferred | New | Graphiti on day one: extra service and LLM cost |
| D12 | No unpaid Gemini API or AI Studio for processing | New | Google's terms allow use and human review of unpaid content and say not to submit personal information |

### Open questions
1. Operating system, RAM and GPU?
2. ChatGPT and Claude plans?
3. Extraction model: local (private, quality depends on hardware) or a paid API with no-training terms?
4. Is v2 or v1 already built?
5. Does your Qwen desktop app support local MCP?
6. How well does retrieval handle Burmese queries? Untested.
7. May project status be published to Notion, and for which projects?

## Sources consulted

- Mem0 migration guide: https://docs.mem0.ai/migration/oss-v2-to-v3
- Graphiti: https://github.com/getzep/graphiti
- Zep FAQ: https://help.getzep.com/faq.md
- Letta MemFS: https://docs.letta.com/concepts/memfs
- Cognee MCP: https://docs.cognee.ai/cognee-mcp/mcp-overview
- LangGraph persistence: https://docs.langchain.com/oss/python/langgraph/persistence
- LlamaIndex memory: https://developers.llamaindex.ai/python/framework/module_guides/deploying/agents/memory/
- Qdrant hybrid queries: https://qdrant.tech/documentation/hybrid-search/
- Basic Memory: https://docs.basicmemory.com/reference/configuration and https://docs.basicmemory.com/whats-new/v0-24-upgrade
- Claude connectors: https://support.claude.com/en/articles/11175166
- ChatGPT custom MCP: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt and https://developers.openai.com/api/docs/guides/custom-mcp-server
- Secure MCP Tunnel: https://developers.openai.com/api/docs/guides/secure-mcp-tunnels
- Claude Code hooks: https://docs.claude.com/en/docs/claude-code/hooks
- Qwen Code hooks: https://qwenlm.github.io/qwen-code-docs/en/users/features/hooks/
- Notion MCP tools: https://developers.notion.com/docs/mcp-supported-tools
- Gemini API terms: https://ai.google.dev/gemini-api/terms-archive/terms_10_07_25
