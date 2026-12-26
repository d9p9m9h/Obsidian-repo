# Personal AI Memory Infrastructure — Document Package v3.1.1

Prepared: 2026-12-27
Status: Architecture and planning documents only. Nothing in this package has been implemented or tested.

## Documents

1. `AI_Memory_Architecture_Review_v3.1.1.md` — cross-system architecture, technology decisions, evidence register, roadmap, migration and verification strategy.
2. `AI_Memory_Hub_Plan_v3.1.md` — Notion Cloud Hub structure, event intake, generated views, privacy limits, client capabilities and cloud roadmap.
3. `Local_AI_Memory_Vault_Plan_v2.1.md` — local Markdown/Git vault, event and record schemas, memory processing, retrieval, security, recovery and local roadmap.

## Reading order

Read the Architecture Review first, then the Cloud Hub Plan and Local Vault Plan. The Review controls shared architecture decisions; each companion plan controls its own implementation domain. If any cross-document wording conflicts, prefer the newer explicit owner decision and then the Review v3.1.1.

## Important boundaries

- The original `AI_Memory_Architecture_Review_v3.1.md`, `AI_Memory_Hub_Plan_v3.md`, and `Local_AI_Memory_Vault_Plan_v2.md` are not overwritten.
- Notion is a cloud surface, not the canonical store for machine-managed memory records.
- About remains owner-authored; the local vault stores machine-managed claims; Profile Facts and Digest are generated views.
- Notion Inbox is append-only by convention. Local observed snapshots and receipts preserve what the poller actually saw; edits between polls may be unrecoverable.
- Agents can retrieve and submit capture/correction candidates. Owner-only destructive, policy, permission and sharing actions stay in the local Owner CLI with preview and confirmation.
- Sensitive candidates are quarantined before they are copied to memory-system storage or external extraction providers. This cannot retroactively protect a source transcript or a secret already uploaded to Notion.
- MVP ends at Phase 2. Phase 3–6 features remain future work behind explicit verification gates.

## Roadmap alignment

All three documents use the same phase sequence:

0. Resolve unknowns and establish baselines.
1. Foundation.
2. Automatic processing — MVP.
3. Intelligent retrieval.
4. Cross-agent and cloud integration.
5. Consolidation and temporal memory.
6. Hardening and recovery.

Do not treat plans, diagrams, tests or quality targets as evidence that software has been built or passed tests.
