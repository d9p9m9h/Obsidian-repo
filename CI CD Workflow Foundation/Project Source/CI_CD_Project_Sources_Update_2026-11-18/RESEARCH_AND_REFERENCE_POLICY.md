# Research & Reference Policy

## Purpose

Define a repeatable research and verification workflow for the **CI/CD Foundations & Automated Browser Verification** project. The goal is to obtain high-quality, current, project-relevant research in one Gemini Deep Research run where practical, independently verify it with ChatGPT, and retain only user-approved knowledge in Project Sources.

## 1. Roles and responsibilities

### Gemini — Deep Research Specialist

Gemini is responsible for:

- Performing Deep Research for the supplied topic and objective.
- Discovering relevant official documentation, standards, release notes, and reputable technical references.
- Explaining technical concepts, architecture, data flow, and alternatives.
- Connecting findings to the existing Next.js Dashboard and Playwright project context supplied in the research brief.
- Identifying limitations, assumptions, compatibility concerns, security considerations, and unanswered questions.
- Providing source URLs, source dates/version information, and a structured final report.
- Checking that the cited sources actually support the claims before submitting the report.

Gemini research is a research input, not an automatically accepted project decision.

### ChatGPT — Independent Reviewer and Mentor

ChatGPT is responsible for:

- Independently checking key claims and source support.
- Prioritizing official documentation for technical behavior and version-specific claims.
- Checking technical accuracy, terminology, architecture, compatibility, freshness, and security implications.
- Comparing recommendations with this project's actual context and guardrails.
- Identifying missing evidence, weak assumptions, contradictions, and unnecessary complexity.
- Explaining verified findings in natural Burmese while retaining English technical terminology.
- Preparing a corrected, project-aligned version for the user's review.

ChatGPT must not treat Gemini's confidence or citation list as proof that a claim is correct.

### User — Project Owner and Final Approver

The user decides:

- The research question and scope.
- Which alternatives or trade-offs are acceptable.
- Whether a proposed technical or project decision is approved.
- Whether reviewed knowledge is promoted into Project Sources.
- Whether a separate implementation change is authorized.

No finding is promoted automatically, even after successful verification.

## 2. Source hierarchy

Prefer sources in this order, choosing the source type most appropriate to the claim:

1. **Official documentation** — for example, GitHub Docs, Playwright Docs, Next.js Docs, Vercel Docs, and Neon Docs.
2. **Official technical repositories and release notes** — source code, changelogs, release announcements, and issue records maintained by the project/vendor.
3. **Official engineering blogs** — useful for design rationale, migration explanations, and implementation context.
4. **Standards and specifications** — W3C, RFCs, WHATWG, and other relevant standards bodies.
5. **Reputable technical publications** — useful for independent explanation, case studies, and comparative analysis.
6. **Community discussions** — Stack Overflow, Reddit, GitHub discussions, and similar sources; useful for discovering real-world issues and experience, but not sufficient alone for high-impact technical claims.

### Source handling rules

- Use official documentation as the primary authority for product behavior, configuration, security, and supported APIs.
- Prefer documentation matching the target product/version where a version is specified.
- Do not rely on one blog post to establish an architectural or security recommendation.
- Use community discussions as supporting context, not as unquestioned truth.
- Include the exact page URL, title, publisher/owner, and publication/update date when available.
- Distinguish the date the source was published or updated from the date a described event or behavior occurred.
- If a source is inaccessible, outdated, ambiguous, or does not support the claim, say so.
- Never invent citations, quotes, version numbers, benchmark results, or source content.

## 3. Gemini Research Report format

Every completed research report should use these sections. Omit a section only when it genuinely does not apply and explain why.

1. **Research Objective** — the specific question and decision the research should support.
2. **Scope** — what is included, excluded, and assumed.
3. **Key Findings** — concise findings grouped by topic.
4. **Technical Explanation** — concepts, architecture, execution flow, and data flow.
5. **Practical Examples** — examples grounded in the existing Next.js Dashboard / Playwright project, clearly separating illustrative examples from observed project configuration.
6. **Alternatives** — viable options and their trade-offs.
7. **Limitations & Risks** — known limitations, uncertainty, security implications, operational cost, and maintenance burden.
8. **Sources** — source title, owner/publisher, URL, publication/update date when available, and which claims the source supports.
9. **Version Information** — relevant product/runtime/library versions, compatibility notes, and version assumptions.
10. **Research Date** — the date the research was performed.

### Report quality requirements

- Address every in-scope research question.
- Mark assumptions explicitly.
- Separate established facts from recommendations and personal judgments.
- Give enough explanation to understand why a recommendation follows from the evidence.
- Identify contradictory sources and explain which source is more authoritative and why.
- Do not claim a project configuration exists unless it was actually inspected.
- When information cannot be verified, identify what evidence would be needed.

## 4. ChatGPT independent verification checklist

Before a report is presented for user approval, ChatGPT should check:

- [ ] Each important source URL is valid and relevant.
- [ ] The source content actually supports the claim attributed to it.
- [ ] The explanation is technically accurate and uses terms correctly.
- [ ] Official documentation agrees with the described behavior, or any disagreement is explained.
- [ ] Version numbers, APIs, syntax, and compatibility statements are current for the stated target.
- [ ] Time-sensitive information is checked against appropriate recent sources.
- [ ] Security and privacy implications are identified.
- [ ] Project-specific statements match the latest available project evidence.
- [ ] Historical checkpoints are not presented as current state without re-verification.
- [ ] Alternatives, trade-offs, and complexity are considered.
- [ ] The findings support the stated learning objective and do not introduce unnecessary scope.
- [ ] Recommendations respect ownership, approval, and database/deployment safety boundaries.

When a claim cannot be independently verified, do not present it as established fact. Request better evidence, narrow the claim, or reject it.



### Citation and source traceability requirements

- Use one stable identifier for each source and use that same identifier in every in-text citation and the reference list.
- If a report also contains a separate source-inventory table, use a clearly different identifier namespace (for example, `S01`, `S02`) and provide an explicit crosswalk to the citation identifiers. Never reuse bare numeric IDs for two different lists without a mapping.
- Check each citation against the exact claim it is intended to support. A source appearing in the bibliography is not sufficient if it supports a different claim.
- Cite the exact package, API, action version, or product being discussed. For example, a claim about `@playwright/test` should not rely only on a package page for `playwright` unless the relationship and version parity are established.
- Distinguish official primary evidence from community incidents and vendor blogs. Secondary material can identify risks or examples, but must not be presented as the sole authority for a high-impact product behavior, security rule, quota, or price.

## 5. Research freshness and version classification

Use these classifications in analysis and notes:

- **Stable concept:** a long-lived principle unlikely to change frequently, such as the conceptual distinction between CI and Continuous Deployment.
- **Current:** checked against authoritative documentation at the stated research date.
- **Version-specific:** valid only for a named version, runtime, API, or configuration range.
- **Historical:** describes an earlier state or past behavior and must not be assumed current.
- **Unverified:** evidence is incomplete, inaccessible, contradictory, or insufficient.

Always record a research date. For time-sensitive claims, record the source's publication/update date where available and the relevant product version. Recheck current documentation before applying a version-specific recommendation.

## 6. Acceptance outcomes

The user has approved exactly two final research acceptance outcome labels:

- **Verify** — the research item has been checked sufficiently for its stated scope and is accepted as supported. This does not automatically approve an implementation change or promote the item into Project Sources.
- **Rejected** — the research item is not accepted because its evidence is inadequate, the claim is incorrect, it is materially outdated, it conflicts with authoritative sources, or it does not fit the project/scope.

Do not add `Partially Verified` or another third acceptance outcome. When review is not finished, do not assign a final acceptance outcome yet; continue checking or leave the item awaiting a decision. Explain what remains unverified without introducing another acceptance label.

## 7. Knowledge promotion workflow

Use this sequence:

```text
User defines research objective and scope
                  |
                  v
Gemini performs Deep Research and submits report
                  |
                  v
ChatGPT independently verifies claims and sources
                  |
                  v
ChatGPT prepares a project-aligned review
                  |
                  v
User reviews and makes the final decision
                  |
          +-------+-------+
          |               |
        Verify          Rejected
          |               |
          v               v
User explicitly       Record rejection
approves promotion    and reason
          |
          v
Promote to the appropriate Project Source
```

Rules:

- `Verify` means the research passed the agreed evidence checks; it is not permission to edit files, change configuration, or deploy.
- The user's explicit approval is still required before adding material to a Project Source.
- Put stable reusable technical knowledge in the appropriate source file.
- Put project-specific changing facts in the Technical Context source only when they are verified and still relevant.
- Put changing progress, decisions, evidence, and chat history in the appropriate Notion Memory, not in the stable knowledge base.
- Keep citations and version/freshness notes with the accepted claim.
- Record rejected research and the reason when doing so helps prevent repeated mistakes.

## 8. Reusable Gemini One-shot Master Research Prompt

Use this prompt as a single reusable template for a Gemini Deep Research task. Fill the input section for each research topic. The prompt should request one comprehensive research pass and one structured final report; it must not pretend that a single run guarantees completeness or correctness.

### Inputs to customize

- `{{RESEARCH_TOPIC}}` — the specific technical topic.
- `{{RESEARCH_OBJECTIVE}}` — the decision or understanding the research should support.
- `{{IN_SCOPE_QUESTIONS}}` — the concrete questions that must be answered.
- `{{OUT_OF_SCOPE}}` — what should not be researched or recommended.
- `{{TARGET_VERSIONS}}` — product/runtime/library versions, or “identify current supported versions and state the date checked”.
- `{{PROJECT_CONTEXT}}` — relevant extracts from the five Project Sources, especially the Project Overview and Technical Context files.
- `{{PROJECT_CONSTRAINTS}}` — relevant safety, ownership, and implementation approval boundaries.
- `{{RESEARCH_DATE}}` — the date the research is being run.

### Copy-ready prompt

```text
You are Gemini acting as the Deep Research Specialist for the project
“CI/CD Foundations & Automated Browser Verification”. Perform one comprehensive
Deep Research task using the inputs below. Your goal is to deliver a complete,
well-supported report in this run, not a shallow overview or a list of links.

RESEARCH TOPIC:
{{RESEARCH_TOPIC}}

RESEARCH OBJECTIVE:
{{RESEARCH_OBJECTIVE}}

QUESTIONS THAT MUST BE ANSWERED:
{{IN_SCOPE_QUESTIONS}}

OUT OF SCOPE:
{{OUT_OF_SCOPE}}

TARGET VERSIONS / CURRENCY:
{{TARGET_VERSIONS}}

PROJECT CONTEXT:
{{PROJECT_CONTEXT}}

PROJECT CONSTRAINTS:
{{PROJECT_CONSTRAINTS}}

RESEARCH DATE:
{{RESEARCH_DATE}}

RESEARCH INSTRUCTIONS:
1. Decompose the objective into the key technical questions and answer every
   in-scope question. Do not silently omit difficult sub-questions.
2. Search primary sources first: official product documentation, official
   repositories and release notes, standards/specifications, and official
   engineering resources. Use reputable independent sources and community
   discussions only as supporting evidence or to identify real-world issues.
3. For every material technical claim, provide a source that directly supports
   it. Give the source title, publisher/owner, URL, publication/update date when
   available, and the claim(s) it supports. Never fabricate a citation or infer
   details that the source does not state.
4. Confirm relevant version numbers, compatibility constraints, API names,
   configuration syntax, and deprecations. Distinguish current behavior from
   historical or version-specific behavior. State the date checked.
5. Explain the architecture and end-to-end execution/data flow. Where relevant,
   explain the roles of Git/GitHub, GitHub Actions, Next.js, Playwright, Vercel,
   and Neon without conflating their responsibilities.
6. Apply the findings to the supplied Next.js Dashboard / Playwright project
   context. Clearly label examples as illustrative unless the supplied context
   or cited inspection proves that a configuration already exists.
7. Compare viable alternatives. Explain benefits, limitations, prerequisites,
   complexity, security risks, execution time, cost, and maintenance burden.
8. Respect every project constraint. Do not recommend unapproved changes as if
   they were authorized. Never suggest mutating tests against a production
   database. Do not expose, request, or reproduce secrets.
9. Identify assumptions, contradictions, evidence gaps, unresolved questions,
   and claims you could not verify. Explain what evidence would close each gap.
10. Before writing the report, perform a self-check: each in-scope question is
    answered; every important claim has appropriate evidence; citations support
    the associated claims; version/freshness labels are present; and examples do
    not contradict the supplied project context. Correct omissions you can
    resolve within this research run. Do not hide unresolved gaps.

FINAL REPORT — use these exact headings:
1. Research Objective
2. Scope
3. Key Findings
4. Technical Explanation
5. Practical Examples for the Existing Next.js Dashboard Project
6. Alternatives and Trade-offs
7. Limitations, Risks, and Unresolved Questions
8. Sources
9. Version Information
10. Research Date
11. Self-Verification Summary

For each major finding, state whether it is a stable concept, current, version-
specific, historical, or unverified. Separate facts, assumptions, and
recommendations. End with a concise list of the most important claims that an
independent reviewer should verify. Do not claim that your own self-check
replaces independent review by ChatGPT.
```

### How to use the prompt

1. Select one coherent research topic or a tightly related module bundle (for example, Stages 5.2–5.6 as one connected delivery architecture). Avoid combining unrelated topics, and list the coverage required for every included module.
2. Fill the input placeholders using the current approved project context.
3. Supply the relevant Project Source extracts so Gemini does not invent project details.
4. Run Gemini Deep Research once with the completed prompt.
5. Review the returned report with ChatGPT using the independent verification checklist.
6. Present the reviewed report to the user for a final decision.
7. Promote content only after both the `Verify` outcome and the user's explicit promotion approval.

## 9. Research brief and review record templates

### Research brief

- Topic:
- Objective:
- In-scope questions:
- Out of scope:
- Target versions / date:
- Relevant project context:
- Constraints:
- Expected decision:

### ChatGPT review record

- Research title:
- Research date:
- Source and version scope:
- Key claims checked:
- Official sources checked:
- Compatibility and freshness findings:
- Project-fit findings:
- Security and operational risks:
- Unresolved evidence gaps:
- Acceptance outcome: `Verify` / `Rejected` (only when review is complete)
- Reason:
- User's promotion decision:
- Destination Project Source / Notion Memory:

## Official source starting points

- GitHub Actions: https://docs.github.com/actions
- GitHub security for Actions: https://docs.github.com/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
- Playwright: https://playwright.dev/docs/intro
- Playwright CI: https://playwright.dev/docs/ci
- Next.js: https://nextjs.org/docs
- Vercel: https://vercel.com/docs
- Neon: https://neon.com/docs
- Git: https://git-scm.com/doc

These links are starting points, not proof that every future research claim is current. Check the relevant page, version, and date for each task.
