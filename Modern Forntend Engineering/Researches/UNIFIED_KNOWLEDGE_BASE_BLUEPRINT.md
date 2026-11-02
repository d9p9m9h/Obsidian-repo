# Unified Technical Knowledge Base Blueprint

**Workspace:** Modern Frontend Learning Workspace  
**Knowledge scope:** React + TypeScript + Next.js App Router — System Architecture, Rendering, Data Flow, Security, and Engineering Practice  
**Document version:** 0.1  
**Created:** 2026-11-02  
**Status:** Blueprint draft — not a verified technical handbook  
**Language policy:** Natural Burmese explanations with original English technical terminology  

---

## 1. Executive purpose

ဤ Blueprint ၏ ရည်ရွယ်ချက်မှာ React, TypeScript နှင့် Next.js App Router တို့၏ architecture, execution boundaries, rendering, data lifecycle နှင့် engineering practices များကို တစ်နေရာတည်းတွင် ပြန်လည်ကိုးကားနိုင်သည့် **verified, traceable, retrieval-friendly technical knowledge base** တစ်ခုအဖြစ် တည်ဆောက်ရန်ဖြစ်သည်။

ဤ Knowledge Base သည် သင်ရိုးအသစ် မဟုတ်ပါ။ ရှိပြီးသား Project curriculum ကို အစားထိုးခြင်း၊ Phase/Chapter sequence ပြောင်းလဲခြင်း၊ သို့မဟုတ် learner ၏ completion status ကို သတ်မှတ်ခြင်း မပြုရ။ ၎င်းသည် လက်ရှိ official lesson ကို ပိုမိုနက်ရှိုင်းစွာ နားလည်ရန်နှင့် လိုအပ်သည့်အချိန်တွင် concept, architecture, code pattern, debugging explanation များကို ရှာဖွေကိုးကားရန် အသုံးပြုသည့် **supplementary reference system** ဖြစ်သည်။

### Intended outcomes

1. React → TypeScript → Next.js App Router တို့၏ တာဝန်နှင့် ဆက်နွယ်မှုကို အလွှာလိုက်နားလည်စေခြင်း။
2. Server/Client execution, rendering, data access, caching, mutation နှင့် security boundaries များကို တစ်ခုနှင့်တစ်ခု ချိတ်ဆက်ရှင်းပြနိုင်ခြင်း။
3. Technical claims တစ်ခုချင်းစီကို သက်ဆိုင်ရာ official source နှင့် ပြန်လည်စစ်ဆေးနိုင်ခြင်း။
4. Code examples, diagrams, debugging cases နှင့် glossary များကို အလွယ်တကူ ပြန်ရှာအသုံးပြုနိုင်ခြင်း။
5. AI mentor သည် source-derived facts, supplementary explanations, version-sensitive facts နှင့် inference များကို မရောထွေးစေဘဲ အသုံးပြုနိုင်ခြင်း။

### Non-goals

- React, TypeScript သို့မဟုတ် Next.js အတွက် သင်ရိုးအသစ်တစ်ခု တည်ဆောက်ခြင်း။
- Phase အသစ်များ၊ Chapter အသစ်များ ထည့်သွင်းခြင်း သို့မဟုတ် Course Map ရှိအစီအစဉ်ကို ပြောင်းလဲခြင်း။
- Official lesson များကို paraphrase လုပ်ပြီး အစားထိုးစာအုပ်တစ်အုပ် ဖန်တီးခြင်း။
- Version မသတ်မှတ်ဘဲ code/API behavior ကို အမြဲတမ်းမှန်ကန်သကဲ့သို့ ဖော်ပြခြင်း။
- Unverified AI-generated code သို့မဟုတ် technical claims များကို verified solution အဖြစ် တင်ပြခြင်း။
- လက်ရှိ learner checkpoint သို့မဟုတ် project implementation ကို အလိုအလျောက်ပြင်ဆင်ခြင်း။

---

## 2. Authority and source hierarchy

Knowledge Base ရေးသားရာတွင် source authority ကို အောက်ပါအတိုင်း ထိန်းသိမ်းရမည်။

| Priority | Authority | Owns | Must not be used for |
|---|---|---|---|
| 1 | Live Project Instructions | Operating boundaries, authorization, required bootstrap, source availability, stop conditions | Technical API facts not covered by the instructions |
| 2 | `WORKSPACE_STATE.md` | Current learning checkpoint, evidence, parity, pending work, exact next action | Curriculum sequence or technical truth |
| 3 | `COURSE_MAP.md` | Approved phases, chapters, deliverables, assessments, and learning sequence | Current framework API details |
| 4 | `LEARNING_PROTOCOL.md` | Teaching style, source fidelity, parity, evidence classification, assessment, state maintenance, handoff | Replacing the official lesson |
| 5 | `SOURCE_DATA_MAP_v3.0.md` | Source selection and source-use policy | Progress tracking or proof of mastery |
| 6 | Current official primary documentation | Current technical facts, exact API contracts, official examples, version-sensitive behavior | Silently changing the agreed curriculum sequence |
| 7 | Focused supplementary references | Clarifying a defined gap or adding limited engineering context | Overriding official requirements or becoming a new course |
| 8 | AI-generated research reports | Candidate explanations, candidate diagrams, candidate code, topic discovery | Technical authority, final citation authority, or curriculum authority |

### Mandatory authority rules

- `COURSE_MAP.md` owns curriculum order. Phase 3 Chapters 1–15 and Phase 4 must remain unchanged.
- `WORKSPACE_STATE.md` is the only current learning checkpoint. Knowledge Base work does not update it unless there is separate, meaningful learner evidence that qualifies under `LEARNING_PROTOCOL.md`.
- Current official lesson pages own their lesson requirements. Current official framework/language documentation owns version-sensitive API behavior.
- Supplementary sources must be labeled as supplementary and limited to a specific need.
- `SOURCE_DATA_MAP.md` (without `v3.0`) is inactive legacy material and must never be used as a fallback.
- If sources conflict, preserve the conflict, identify the relevant domain owner, and do not silently merge the claims.

---

## 3. Existing research reports: reuse strategy

The three existing reports are **research inputs**, not final authorities. Their content may be reused only after claim-level verification and editorial review.

| Report | Reuse decision | Useful contribution | Known limitations from prior audit |
|---|---|---|---|
| Gemini Deep Research — *React, TypeScript, and Next.js App Router System Architecture, Rendering, and Data Flow Reference Handbook* | Use as the primary structural and coverage candidate | Broad module structure, multiple code examples, tables, glossary, architecture topics, and curriculum mapping attempt | Numerous `[span_*]` extraction artifacts; technical inaccuracies/over-generalizations; curriculum mapping contains invented or shifted topics and must be rebuilt from `COURSE_MAP.md`; all citations and code must be independently checked |
| Qwen — *Navigating the Modern Web Stack: A Technical Guide to React, TypeScript, and Next.js for AI Mentors* | Use selectively for explanatory prose and narrative flow | Readable narrative, security/DAL discussion, debugging explanations, end-to-end data-lifecycle diagram | Unresolved `[[n]]` citation placeholders, `<user query>` artifacts, limited diagram/code-block coverage, no dependable source register, technical mismatches, and incorrect curriculum mapping |
| ChatGPT Deep Research — *React + TypeScript + Next.js အခြေခံစနစ်နှင့် ဒေတာလည်ပတ်မှု* | Use only as a selective Burmese-explanation candidate after verification | Burmese explanatory framing and selected conceptual explanations | Prior audit found technical errors and weak source/retrieval structure; the available file representation did not yield readable content in one full-read attempt, so do not treat it as a directly importable source |

### Reuse rules

1. Gemini supplies a **candidate outline**, not verified technical content.
2. Qwen supplies **candidate explanatory wording**, not authoritative facts.
3. ChatGPT report supplies **candidate Burmese explanations**, only when the exact passage is available and the underlying concept is verified.
4. Do not copy citation placeholders, source numbering, extraction artifacts, or unverified snippets into the final Knowledge Base.
5. Do not combine conflicting explanations by averaging them. Verify the claim against the correct authority and write a fresh, accurate explanation.
6. Preserve original report files unchanged. This Blueprint does not authorize overwriting or editing those uploads.

---

## 4. Planned Knowledge Base architecture

The Knowledge Base will use seven core technical modules plus supporting reference files. The module sequence is an information architecture, **not a new learning sequence**.

### Module 1 — React Architecture & Component Model

**Purpose:** Explain React as the UI/component model that underpins the rest of the stack.

**Planned coverage**

- Declarative UI and component composition.
- Component inputs and outputs: props and rendered UI.
- Parent/child relationships and one-way data flow.
- State, events, and state-driven UI updates.
- Component boundaries, reusable UI, and state ownership.
- Render behavior at the conceptual level needed for the current curriculum.
- React's responsibility versus responsibilities introduced by Next.js.

**Expected artifacts**

- Component tree diagram.
- Props/state/event flow diagram.
- Small, focused React examples.
- Concept comparison: imperative DOM updates versus declarative React UI.

**Scope guard:** Do not expand into an independent advanced React course or introduce state libraries without a concrete project need.

### Module 2 — TypeScript & Application Data Modeling

**Purpose:** Explain how TypeScript models the data and contracts used by React and Next.js applications.

**Planned coverage**

- Static type checking and its limits.
- Type inference and explicit annotations.
- Primitive, object, array, and function types.
- Props and component contracts in `.tsx`.
- Union types and narrowing for UI/application states.
- Hook and event typing where relevant.
- Type modeling for API/database records and async state.
- Compile-time type checking versus runtime validation.
- DTO shaping and the distinction between a type-level transformation and runtime data removal.

**Expected artifacts**

- Data-model examples.
- Typed props and state patterns.
- Async-state/discriminated-union reference.
- TypeScript diagnostic examples with reasoning.

**Scope guard:** Keep advanced type manipulation, decorators, declaration-file authoring, and complex generic abstractions out unless an actual project need justifies them.

### Module 3 — Next.js App Router Architecture

**Purpose:** Explain how the App Router maps filesystem conventions to routes and shared UI composition.

**Planned coverage**

- `app/` directory mental model.
- Route segments and special files.
- `page.tsx`, `layout.tsx`, root layout, and nested layouts.
- Colocation and private folders where officially documented.
- Dynamic route segments and route parameters.
- Route groups and their effect on URL structure.
- Navigation mechanics and route composition, when relevant to the official course.
- Route Handlers as a distinct server endpoint convention.
- Advanced routing conventions only when a concrete requirement makes them relevant.

**Expected artifacts**

- Filesystem-to-URL mapping diagram.
- Nested layout composition diagram.
- Special-file responsibility table.
- Minimal route examples with version/source notes.

**Scope guard:** Keep the official Dashboard App sequence intact. Do not pre-teach Chapter 5 or advanced routing topics while the learner is still on Chapter 4.

### Module 4 — Server/Client Components & Rendering Architecture

**Purpose:** Build an accurate mental model of where components execute and how server-rendered output reaches the browser.

**Planned coverage**

- React Server Components and Client Components.
- Module graph boundary created by `'use client'`.
- Server-only and browser-only capabilities.
- Server-to-client data/prop serialization constraints.
- Server rendering, HTML, RSC payload, hydration, and client updates as distinct concepts.
- Static and dynamic rendering at the level supported by current official docs.
- Suspense, route-level loading UI, and streaming.
- Search parameter and dynamic API behavior where it intersects rendering.
- Current rendering/cache model distinctions, with explicit version tracking.

**Expected artifacts**

- Server/Client module-boundary diagram.
- Initial request and navigation flow diagram.
- HTML/RSC/hydration terminology comparison.
- Rendering decision table with documented constraints.

**Scope guard:** Do not collapse RSC payload, HTML, hydration, and browser rendering into a single event. Avoid oversimplified statements such as “everything below a Client Component becomes a Client Component”; distinguish module dependency relationships from rendered composition when the official source requires it.

### Module 5 — Data Fetching, Caching & Mutation Lifecycle

**Purpose:** Trace application data from its source to the UI and back through mutations.

**Planned coverage**

- Data sources: database, external APIs, request inputs, and form submissions.
- Server-side data access and separation of UI from data-access logic.
- Fetching in Server Components and relevant client-side fetching alternatives.
- Request memoization versus persistent caching; define each precisely.
- Static/dynamic behavior and current cache model.
- Loading, errors, Suspense, and streaming in the data path.
- Search and pagination as URL-driven state when relevant.
- Server Actions and mutation lifecycle.
- Revalidation/invalidation APIs and their current semantics.
- Concurrency, waterfalls, and data dependency ordering.

**Expected artifacts**

- Read lifecycle diagram: route → server/data access → data source → rendered result.
- Mutation lifecycle diagram: form/action → validation → authorization → write → revalidation/refresh → updated UI.
- Cache terminology table.
- Official API decision table for current invalidation/revalidation methods.

**Scope guard:** Do not present caching as one global cache. Distinguish request memoization, framework data caching, route/render output caching, and client router behavior only to the extent current official sources support each distinction.

### Module 6 — Security, Authentication & Data Access Boundaries

**Purpose:** Explain trust boundaries and secure data handling across server and client execution.

**Planned coverage**

- Authentication versus authorization.
- Server-side authorization checks.
- Data Access Layer (DAL) responsibilities and placement.
- Input validation and runtime schema validation.
- Server-only modules and secret handling.
- Safe data projection/DTOs for client exposure.
- Server Actions and request/security constraints.
- CSRF and XSS concepts in the relevant framework context.
- Error handling and information exposure.
- Security update/version awareness.

**Expected artifacts**

- Trust-boundary diagram.
- Authentication versus authorization comparison.
- Safe versus unsafe data-flow examples.
- DAL and DTO pattern examples with explicit assumptions.

**Scope guard:** `server-only` is a module-boundary safeguard, not a substitute for authorization or safe prop shaping. Proxy/middleware-style routing checks must not be described as the sole authorization layer. Only include current framework-specific security behavior when the relevant official documentation has been checked.

### Module 7 — Debugging & Engineering Practices

**Purpose:** Provide a repeatable method for locating, explaining, and verifying failures across the stack.

**Planned coverage**

- Identify runtime/context first: browser, server, build, type checker, data source, or deployment.
- Read errors and trace them to file, component, route, and operation.
- Type mismatch diagnosis.
- Server/Client boundary and serialization failures.
- Rendering, hydration, cache, and revalidation failure categories.
- Route/layout and navigation failure categories.
- Data, validation, authentication, and authorization failures.
- Logs, browser DevTools, terminal, typecheck, build, and focused tests.
- Minimal-change debugging and verification.
- Known limitations and production considerations.

**Expected artifacts**

- Debugging decision tree.
- Symptom → likely layer → evidence to collect → hypothesis → safe fix → verification table.
- Common error catalogue linked back to the relevant modules.
- Verification checklist for examples and project changes.

**Scope guard:** This module supplements the course and capstone assessment. It does not create a new curriculum phase or require an unrelated testing/CI program.

---

## 5. Supporting reference files

The final package should remain navigable without splitting every small idea into a separate file. The proposed logical file set is:

| Planned file | Role | Primary content |
|---|---|---|
| `UNIFIED_TECHNICAL_HANDBOOK.md` | Main narrative reference | Seven modules, core explanations, diagrams, concise examples, cross-links |
| `CLAIM_VERIFICATION_REGISTER.md` | Evidence control | Atomic claims, verification status, source anchors, version notes, correction history |
| `VERIFIED_CODE_PATTERNS.md` | Reusable implementation reference | Small patterns reviewed against current official docs; assumptions and version labels |
| `ARCHITECTURE_AND_DATA_FLOW_DIAGRAMS.md` | Visual reference | Component, routing, rendering, server/client, read, mutation, and trust-boundary diagrams |
| `DEBUGGING_REFERENCE.md` | Problem-solving reference | Symptom-driven debugging cases and verification workflow |
| `GLOSSARY.md` | Terminology reference | English term, precise definition, Burmese explanation, related concepts, source |
| `SOURCE_REGISTER.md` | Citation directory | Official/supplementary source metadata, section anchors, access dates, use limits |
| `VERSION_COMPATIBILITY.md` | Change-sensitive reference | React, Next.js, TypeScript, Node.js and API behavior notes with checked dates |
| `CURRICULUM_CROSSWALK.md` | Course alignment | Mapping to existing phases/chapters without changing their sequence |
| `RETRIEVAL_INDEX.md` | AI retrieval/navigation | Canonical topics, aliases, tags, likely questions, primary section pointers |

This is a proposed information architecture. It does not mean all files should be created in one pass. The Handbook and Claim Register should be built first; supporting files should be populated from verified material, not empty scaffolding.

---

## 6. Claim verification system

No substantive technical claim should enter the final Handbook as an unqualified fact until it passes the verification process.

### 6.1 Claim statuses

| Status | Meaning | Allowed use in final Handbook |
|---|---|---|
| `Verified` | Supported by the appropriate current primary source; wording and scope checked | May be stated with source citation and applicable version/context |
| `Verified with scope` | Correct only under a stated version, runtime, configuration, or use case | May be stated only with the limitation visible next to the claim |
| `Needs correction` | Candidate source/report is incomplete, imprecise, or partly wrong | Do not copy; rewrite only after verification |
| `Outdated` | Previously valid behavior/terminology has changed | Exclude from current guidance; retain only in a labeled historical note if useful |
| `Unsupported` | No adequate source found | Exclude or label explicitly as an open question; never present as fact |
| `Conflicting` | Relevant authoritative sources appear inconsistent or context is unresolved | Preserve conflict, record owner/source/date, and hold the claim |
| `Not checked` | Not yet researched | Candidate inventory only; not a final claim |

### 6.2 Claim categories

- Stable concept: broad architectural explanation expected to change slowly.
- API contract: signature, accepted values, return behavior, or constraints.
- Version-sensitive behavior: caching defaults, rendering behavior, file conventions, runtime APIs, security behavior, etc.
- Recommendation: preferred engineering approach with explicit rationale and context.
- Inference: conclusion derived from multiple verified facts; label as inference.
- Course requirement: requirement that must be taken from the current official lesson, not inferred from a general framework page.

### 6.3 Claim register schema

Every claim record should contain these fields:

| Field | Requirement |
|---|---|
| Claim ID | Stable identifier, e.g. `NEXT-CACHE-001` |
| Canonical claim | One testable statement, not a paragraph containing several facts |
| Topic/module | Primary Knowledge Base location |
| Claim category | Stable concept / API / version-sensitive / recommendation / inference / course requirement |
| Authority owner | Official lesson, official docs, Project source, or supplementary reference |
| Source anchor | Exact URL plus page/heading/section or API reference anchor |
| Version/context | Framework/library version, runtime, configuration, and relevant constraints |
| Access date | Date the source was opened and checked |
| Status | One of the defined claim statuses |
| Audit note | What was wrong, incomplete, ambiguous, or verified |
| Final wording | Approved wording for the Handbook, once verified |
| Cross-links | Related claims, code patterns, diagrams, and glossary terms |

### 6.4 Verification workflow

1. **Extract:** Identify discrete factual claims from Gemini, Qwen, ChatGPT, and the proposed module outline.
2. **Atomize:** Split compound claims into one testable statement each.
3. **Classify:** Assign module, claim category, risk, and authority owner.
4. **Locate:** Find the exact current official lesson or documentation section.
5. **Compare:** Check wording, API signature, default behavior, constraints, and version applicability.
6. **Resolve:** Correct, scope, mark outdated, or hold the claim. Do not conceal uncertainty.
7. **Record:** Add status and source anchor to the Claim Register.
8. **Write:** Only then author the Burmese explanation, diagram, or code pattern.
9. **Review:** Check that the explanation does not become broader than the evidence.
10. **Recheck:** Revisit version-sensitive claims whenever they are used in a current lesson or when new official evidence creates a conflict.

### 6.5 High-priority candidate claims for the first audit batch

These are **verification targets**, not already-approved statements:

- `fetch()` default caching and request memoization.
- Next.js Cache Components and configuration requirements.
- RSC serializable values and unsupported values.
- `'use client'` module graph boundary versus rendered component composition.
- HTML, RSC payload, hydration, and client navigation distinctions.
- `useSearchParams` execution/rendering constraints and Suspense behavior.
- Dynamic route `params` and `searchParams` types/async access.
- Parallel Routes and Intercepting Routes conventions.
- `cookies()` and other dynamic request APIs.
- `loading.tsx` and Suspense boundary scope.
- Server Actions, CSRF checks, Origin/Host behavior, and allowed origins.
- `revalidateTag`, `updateTag`, `revalidatePath`, and `refresh` differences.
- Proxy versus deprecated Middleware terminology and authorization limitations.
- Route Handler versus Page responsibilities.
- DTO shaping versus TypeScript-only `Omit`/type transformations.
- Runtime-specific server API support.

Do not pre-teach later-course material merely because a candidate claim appears in this list. Verification work and learner-facing teaching order are separate concerns.

---

## 7. Source and citation policy

### Primary source preference

1. Current official Next.js documentation and the exact official lesson page.
2. Official React documentation.
3. Official TypeScript Handbook/documentation.
4. Official Node.js documentation for Node runtime/version behavior.
5. Focused supplementary references listed by `SOURCE_DATA_MAP_v3.0.md`.
6. AI reports only as discovery inputs; never as final authority for framework behavior.

### Citation requirements

- Cite the exact page/section that supports the sentence or code behavior.
- Prefer direct official sources over secondary summaries.
- Record an access date for version-sensitive claims.
- Record relevant version/config/runtime in the sentence, table, or adjacent note.
- If one sentence contains multiple claims, split it or cite all sources that support its distinct parts.
- A code example that demonstrates a version-sensitive API must have a source link and compatibility note.
- Do not retain unresolved `[[n]]`, `[span_*]`, or any other placeholder citation syntax.
- Do not create a bibliography entry that is not actually used, and do not cite a page that does not support the specific claim.

### Source register schema

- Source ID.
- Title and owning organization.
- Canonical URL.
- Source class: official lesson / official API docs / language docs / supplementary.
- Specific sections used.
- Relevant version or product context.
- First checked date and most recent recheck date.
- Related claim IDs and module locations.
- Limits, caveats, or pages that must be rechecked later.

---

## 8. Code example and diagram standards

### Code examples

Each example must state:

- Purpose and concept demonstrated.
- Whether it is minimal/illustrative, documentation-aligned, reviewed, or executed.
- Required file location when the location is material.
- Relevant package/framework version and runtime assumptions.
- Required imports or configuration.
- Expected behavior/output.
- Important limitations and security implications.
- Exact official source for version-sensitive behavior.

Do not claim that code was executed unless it was actually run in the stated environment. A code example copied from an AI report remains `unverified` until reviewed. Never leave extraction artifacts, placeholder variables, missing route conventions, or incomplete examples in a verified pattern.

### Diagrams

- Prefer Mermaid for editable, text-based architecture diagrams.
- Keep one diagram focused on one flow or boundary.
- Label execution location (browser/server/build/runtime) explicitly.
- Distinguish request data, database data, rendered HTML, RSC payload, client JavaScript, and cached values rather than using one generic “response” label.
- Every diagram must have a short written explanation and links to the supporting claims.
- Diagrams represent the documented scope/version; they must not imply undocumented implementation internals.

---

## 9. Burmese writing and retrieval design standards

### Writing standards

- Use natural Burmese for explanation; retain standard English technical terms.
- Introduce the English term before or alongside the Burmese explanation.
- Explain **why** a boundary or API exists before showing **how** it is used.
- Keep paragraphs focused; one paragraph should normally explain one core idea.
- Define similar terms separately (for example: request memoization, persistent cache, hydration, RSC payload, and client navigation).
- Avoid overconfident words such as “always”, “never”, or “automatically” unless the source explicitly justifies them.
- Clearly mark `Official behavior`, `Supplementary explanation`, `Engineering recommendation`, and `Inference` where their distinction matters.
- Use tables for comparisons and decision criteria, not as a substitute for explanation.

### Retrieval standards

Each major concept should have:

1. A canonical heading using the accepted technical term.
2. A one-sentence definition.
3. A deeper explanation and a “why it matters” section.
4. A minimal example or diagram when it adds value.
5. Common misconception / failure mode.
6. Source links and version/context note.
7. Related concepts and aliases for retrieval.

The Retrieval Index should include likely user queries in both Burmese and English, alternative technical names, and the canonical Handbook heading. Avoid duplicate explanations; one canonical location should own each concept, with cross-links elsewhere.

---

## 10. Curriculum crosswalk policy

`CURRICULUM_CROSSWALK.md` must map Knowledge Base modules to the **existing** course, without changing the course.

### Fixed curriculum constraints

- Phase 0: Web and JavaScript readiness.
- Phase 1: Official Next.js React Foundations, preserving its ten-topic order.
- Phase 2: TypeScript bridge for React.
- Phase 3: Official Next.js Dashboard App, preserving the exact fifteen chapter titles and order in `COURSE_MAP.md`.
- Phase 4: Independent project capstone.

### Crosswalk rules

- Copy phase/chapter names from `COURSE_MAP.md`; do not invent titles.
- Identify where a concept is first introduced and where it is revisited, but do not imply that every Knowledge Base module must be studied before the course begins.
- Mark topics as `current chapter support`, `later reference only`, or `supplementary/capstone support`.
- Do not teach later-chapter APIs early just because the Knowledge Base explains their architecture.
- Do not relabel Chapter 10 as Partial Prerendering, change Chapter 11/12 order, or create new Phase 5/6 structures.
- If the official course changes, first verify the current lesson and then request the appropriate owner decision for a Course Map change; do not silently edit the sequence.

---

## 11. Quality gates and acceptance criteria

The Knowledge Base is not ready for Project Sources until it passes all required gates below.

| Gate | Acceptance criteria |
|---|---|
| Authority | Project instructions and all four active Project Sources are respected; no report overrides official docs or Course Map |
| Technical accuracy | Every high-impact and version-sensitive claim has a verified status, a supporting source, and accurate scope |
| Traceability | No placeholder citations; every substantive current technical claim points to an exact source anchor |
| Code quality | Examples are syntactically complete, context-labeled, reviewed, and honestly marked as executed or not executed |
| Diagram quality | Diagrams are technically faithful, labeled by execution context, and linked to supporting claims |
| Curriculum fidelity | Exact Course Map phases and chapters are retained; no invented stages or reordered topics |
| Burmese readability | Explanations are understandable, terminology is consistent, paragraphs are focused, and claims are not overstated |
| Retrieval usefulness | Concepts have canonical headings, aliases/tags, related links, and a working retrieval index |
| Version management | Relevant version/config/runtime and last-checked date appear wherever behavior can change |
| Editorial consistency | Duplicate/conflicting explanations are removed or explicitly scoped; glossary and body use consistent terminology |

### Release statuses

- `Draft`: structure or content is incomplete.
- `Under verification`: claims are being checked; not suitable as an authoritative reference.
- `Reviewed`: technical and editorial reviews are complete for the stated scope.
- `Ready for Project Sources`: all acceptance gates pass and the owner can add the files as supplementary sources.
- `Needs recheck`: newer official evidence may invalidate one or more claims.

No file should be labeled `Ready for Project Sources` merely because the prose is complete.

---

## 12. Build sequence and deliverables

The Knowledge Base should be built in controlled stages to reduce rework.

| Stage | Work | Deliverable | Exit condition |
|---|---|---|---|
| 0. Blueprint | Confirm scope, authorities, modules, file architecture, quality gates | This `UNIFIED_KNOWLEDGE_BASE_BLUEPRINT.md` | Blueprint reviewed; unresolved scope decisions recorded |
| 1. Source inventory | Register official sources and relevant exact sections for each module | `SOURCE_REGISTER.md` draft | Each planned module has a primary source path; unavailable evidence is marked |
| 2. Claim extraction | Extract and atomize claims from the three research reports | `CLAIM_VERIFICATION_REGISTER.md` draft | Claims have IDs, categories, module owners, and verification priorities |
| 3. Claim verification | Check current official docs and resolve/categorize candidates | Verified claim register | High-impact claims are verified, scoped, or explicitly held |
| 4. Pilot module | Write Module 1 using approved claims and writing template | Handbook Module 1 draft | Accuracy, readability, traceability, and retrieval review pass |
| 5. Architecture/data modules | Build Modules 2–5 and supporting diagrams/patterns | Handbook modules and diagrams | Cross-module terminology and architecture are consistent |
| 6. Security/engineering modules | Build Modules 6–7 and debugging cases | Security and debugging references | Safety, boundary, and verification review passes |
| 7. Supporting references | Build glossary, code patterns, version register, crosswalk, retrieval index | Supporting reference set | Cross-links and source IDs resolve correctly |
| 8. Final audit | Run all acceptance gates and remove duplicates/artifacts | Release candidate | No unresolved high-impact claims or material curriculum conflicts |

### Recommended first implementation batch

Start with the Source Register and a small Claim Verification Register batch for the high-priority topics in Section 6.5. Do not write the entire Handbook before the technical claims have been checked. Once the pilot claims are verified, begin Module 1; then proceed module by module.

---

## 13. Module authoring template

Every module should use a consistent structure while adapting its sections to the topic.

1. **Module purpose** — What the learner should understand and why it matters.
2. **Scope and prerequisites** — What is included and intentionally excluded.
3. **Core mental model** — Accurate short explanation of the system boundary or responsibility.
4. **How it works** — Step-by-step behavior grounded in official source material.
5. **Architecture/data flow** — Diagram plus written walkthrough, where useful.
6. **Code patterns** — Minimal, contextual, version-labeled examples.
7. **Decision guide** — When to choose one API/pattern over another, with constraints.
8. **Common misconceptions** — Incorrect mental models and corrected explanations.
9. **Debugging signals** — Common symptoms, evidence to inspect, and safe diagnosis path.
10. **Security/performance/accessibility notes** — Only when relevant to the topic.
11. **Version notes** — Behavior/configuration changes and last checked date.
12. **Sources** — Exact official source anchors and related Claim IDs.
13. **Related concepts** — Canonical links to other modules, glossary, and verified patterns.
14. **Retrieval summary** — Short definition, aliases, likely questions, and tags.

---

## 14. Operating rules for the AI mentor

When using the Knowledge Base in a learning conversation, the AI mentor must:

- Read the active Project Sources and current checkpoint as required by the workspace instructions.
- Use the exact current official lesson for the learner's active section.
- Use the Knowledge Base to clarify, connect, or deepen the current concept without pre-teaching later chapters.
- Distinguish official course requirements from supplementary explanations and engineering recommendations.
- Cite source-derived technical claims, especially those that are version-sensitive.
- Mark unsupported details as unknown rather than filling gaps from memory.
- Avoid treating report text or a Knowledge Base example as proof that learner code is correct.
- Ask the learner to explain reasoning and demonstrate understanding; reading or running code alone is not mastery.
- Keep learning-state updates separate from Knowledge Base authoring.
- Never edit application code, configuration, dependencies, repository history, or existing Project Sources without the specific authorization required by the workspace instructions.

---

## 15. Current decisions and open items

### Decisions captured in this draft

- The Knowledge Base is supplementary reference material, not a curriculum replacement.
- Seven core technical modules will organize the content.
- Gemini is the primary candidate for structural coverage; Qwen is a candidate for explanatory prose; ChatGPT's report is a selective Burmese-explanation candidate only.
- No AI report is a technical authority.
- Claim-level official-source verification is mandatory before final writing.
- The fixed Course Map sequence remains authoritative and unchanged.
- The first build phase should be source inventory and claim extraction, not full handbook drafting.

### Open items to resolve during Stage 1–3

- Confirm the exact official documentation pages/anchors to use for each module and each high-priority claim.
- Record the relevant React, Next.js, TypeScript, and Node.js versions for examples only after checking the applicable official sources and actual project context.
- Decide whether a particular concept deserves its own supporting file or should remain in the main Handbook.
- Determine which examples can be executed in a controlled project environment; do not imply execution before evidence exists.
- Resolve any official-source conflict by recording the exact pages, dates, and domain owner rather than silently choosing a convenient statement.

---

## 16. Immediate next action

**Stage 1 — Build `SOURCE_REGISTER.md` and the initial `CLAIM_VERIFICATION_REGISTER.md`.**

The first claim batch should focus on the high-impact candidates in Section 6.5, beginning with caching/memoization, Server/Client boundaries, RSC serialization, rendering/hydration, and mutation/revalidation semantics. After those sources and claims are recorded, produce the first reviewed pilot module.

This is a Knowledge Base task only. It does not change the learner's current checkpoint in `WORKSPACE_STATE.md` or the next official learning task recorded there.
