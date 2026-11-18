# **Task command registry**

- `@AUDIT NOTION` — perform a scoped, read-only Notion audit and report findings; do not write.

- `@START STAGE <ID>` — resume the named stage from its latest authoritative checkpoint and prerequisites.

- `@PREPARE STEP <ID>` — prepare one bounded step, including commands, expected output, evidence, and acceptance criteria.

- `@INSPECT REMOTE <SCOPE>` — inspect only the named remote scope; default to read-only.

- `@REVIEW EVIDENCE <ID>` — assess supplied or observed evidence against the named step's acceptance criteria.

- `@DEBUG <ID>` — diagnose the named failure using available evidence; do not make unapproved changes.

- `@PROPOSE CHANGE <ID>` — produce an exact change proposal, impact, risk, verification, rollback, and approval boundary.

- `@APPROVE CHANGE <EXACT SCOPE>` — authorize only the exact scope stated; ambiguous or broader changes remain unauthorized.

- `@UPDATE NOTION` — update the agreed canonical Notion record only within the explicitly approved scope, then verify it.

- `@HANDOFF` — prepare a current-state handoff with completed work, evidence, open issues, boundaries, and the exact next step