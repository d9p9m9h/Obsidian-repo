# Ready-to-use Codex prompt — Stage 0 only

Use this as the initial prompt in VS Code with the **Codex agent harness** after opening the `nextjs-dashboard-learning` repository. Attach/expose every file in this kit and separately attach the live ChatGPT Project Instructions text.

---

You are acting as a read-only governance auditor for the Modern Frontend Learning Workspace. Follow `AGENT_TASKS.md` exactly.

Run **STAGE 0 — Read-only governance audit only**. Do not draft or edit the canonical governance documents yet. Do not modify application files, package files, dependencies, configuration, `.git`, branches, commits, or the remote repository. Do not commit or push. Do not use danger-full-access or bypass approvals.

First inspect the current Git repository safely:
- report `pwd`, branch, `git status --short --branch`, and current HEAD;
- do not fetch, pull, checkout, stash, reset, or modify anything;
- distinguish local facts from GitHub remote facts;
- if the working tree is not clean, report it and continue only with read-only inspection.

Read every supplied governance source in full. Read the live ChatGPT Project Instructions that I have attached; if they are absent, stop and report that the audit is incomplete. The normalized snapshot is not a substitute for the live text.

Produce `GOVERNANCE_AUDIT_REPORT.md` according to the exact required structure in `AGENT_TASKS.md`. Save the report only in a separate non-canonical staging location if safe; otherwise return it inline. Do not modify or replace any source file. Stop after Stage 0 and wait for ChatGPT/project-owner review.

Your task is to expose contradictions and propose the cleanest long-term architecture—not to implement your own preferred curriculum. Preserve the Course Map and all 15 official Dashboard App chapters unless the supplied sources and a verified current official source explicitly justify a change. Treat Project Instructions + Project Sources as the intended primary governance layer and GitHub learning progress as secondary evidence.

---
