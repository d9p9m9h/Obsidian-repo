# CI/CD Knowledge Base

**Document revision:** 1.1  
**Updated:** 2026-11-18

## Purpose

This document is a reusable conceptual reference for learning CI/CD and automated browser verification in the existing Next.js Dashboard project. It describes stable principles rather than asserting that a particular workflow or service setting is currently configured. Confirm versions and current product behavior against official documentation when they matter.

## 1. The application delivery lifecycle

A typical web application delivery lifecycle can be understood as:

1. **Develop:** change application code locally and run focused checks.
2. **Version:** commit changes to Git and push a branch to a remote repository.
3. **Integrate:** review and combine changes through a shared branch or pull request.
4. **Validate:** run automated checks such as installation, linting, type checking, build validation, unit/integration tests, and E2E tests as appropriate.
5. **Package:** create the application output or other artifacts needed for deployment.
6. **Deploy:** publish a validated revision to a Preview or Production environment.
7. **Verify:** check that the deployed application responds and behaves correctly in a real browser.
8. **Observe and recover:** inspect logs and evidence, identify regressions, and recover or roll back when necessary.

Not every project needs every stage automated from the beginning. The right pipeline is the smallest reliable pipeline that gives the team useful confidence without unnecessary complexity.

## 2. CI, Continuous Delivery, and Continuous Deployment

### Continuous Integration (CI)

CI is the practice of integrating changes frequently and running automated validation so defects are detected early. A CI workflow commonly checks that the code can be installed, analyzed, type-checked, built, and tested.

CI answers questions such as:

- Does this revision install successfully?
- Does the TypeScript check pass?
- Does the application compile or build?
- Do the relevant automated tests pass?

CI does not inherently mean that the application is deployed.

### Continuous Delivery

Continuous Delivery extends the automated pipeline so a validated change can be released reliably. A human or release decision may still control when Production deployment happens.

### Continuous Deployment

Continuous Deployment automatically releases qualifying validated changes to Production without a separate manual release approval at the end of the pipeline. It requires strong automated checks, clear rollback/recovery practices, and confidence in environment management.

### Practical distinction

| Term | Main question | Typical outcome |
|---|---|---|
| CI | Is this change integrated and validated? | A trustworthy validation result |
| Continuous Delivery | Is this change ready to release? | A deployable, release-ready revision |
| Continuous Deployment | Can this validated change be released automatically? | Automatic Production rollout |

A project may use CI and Preview deployments without adopting Continuous Deployment.

## 3. Git and GitHub's role

Git records source history and supports branches, commits, and merges. GitHub hosts the remote repository and provides collaboration features such as pull requests, branch protection, and workflow events.

A simplified flow is:

```text
Local working tree
       |
       v
Git commit on a branch
       |
       v
Push to GitHub
       |
       v
Pull request / branch update
       |
       v
Automated workflow trigger
```

A Git push does not itself prove that code is correct. It makes a revision available for collaboration and automation. CI supplies validation evidence for that revision.

Keep local and remote state distinct. A remote commit SHA does not prove that the local working tree is clean or synchronized. Check branch, HEAD, tracking status, and working-tree changes before implementation.

## 4. GitHub Actions mental model

GitHub Actions is an automation platform that runs workflows in response to repository events or configured schedules/manual triggers.

Core terms:

- **Workflow:** an automation definition, commonly stored under `.github/workflows/`.
- **Event / trigger:** the condition that starts a workflow, such as a push, pull request, or manual dispatch.
- **Job:** a group of work executed on a runner. Jobs may depend on other jobs.
- **Runner:** the machine environment that executes a job.
- **Step:** an individual command or action inside a job.
- **Action:** reusable automation logic used by a step.
- **Artifact:** a file or output retained or passed between workflow jobs, such as a test report.
- **Cache:** stored dependencies or build-related data used to reduce repeated work; cache is a performance optimization, not a substitute for correct dependency installation.
- **Secret:** sensitive configuration made available to a workflow through controlled secret handling. Secret values must not be printed or committed.

Typical conceptual sequence:

```text
Repository event
      |
      v
Workflow trigger
      |
      v
Runner starts job
      |
      +--> Checkout source
      +--> Set up runtime/package manager
      +--> Install dependencies
      +--> Generate required types
      +--> Run lint/type/build checks
      +--> Run selected automated tests
      +--> Upload useful reports/artifacts
      |
      v
Workflow result: success or failure
```

The actual job graph and order must come from the repository's current workflow, not from this illustrative sequence.

### Workflow design principles

- Use the narrowest relevant triggers and avoid unnecessary runs.
- Give workflows and jobs only the permissions they need.
- Prefer deterministic dependency installation using the repository's lockfile and package manager.
- Make required checks explicit and fail the workflow when a required check fails.
- Separate independent jobs only when parallelism or responsibility separation justifies it.
- Store secrets in the approved secret mechanism and never echo them.
- Treat artifacts and logs as potentially sensitive; do not upload secret-bearing files.
- Keep action versions maintained and review their source and permissions. Follow current official GitHub security guidance for pinning and updates.
- Use caching only when it is correct and beneficial; cache invalidation and stale data must be understood.
- Make the failure output useful enough to diagnose which step failed and why.

## 5. Code quality and build checks

Different checks answer different questions:

| Check | What it helps establish |
|---|---|
| Dependency installation | Required dependencies can be resolved from the lockfile and installed |
| Linting | Code follows configured static rules |
| Type generation | Framework-generated type information is available where required |
| Type checking | TypeScript can validate the project against its types and configuration |
| Unit tests | Small units of logic behave as expected |
| Integration tests | Connected parts behave correctly together |
| Production build | The application can produce its deployable output under the tested environment |
| E2E tests | User-visible application flows work through a browser |

These checks are complementary, not interchangeable. A successful type check does not prove a route works in the browser. A passing E2E test does not prove every type or build constraint is valid.

A production build can be more expensive and environment-sensitive than a type check. Include it when it supplies meaningful confidence and its environment requirements are understood. In this project, a prior workflow checkpoint intentionally did not include the production build step; do not restore it without explicit approval and analysis.

## 6. Playwright in CI

Playwright automates real browser interactions and assertions. In CI it can help detect regressions that static checks cannot see, such as broken navigation, missing page content, client-side errors, or integration issues visible through the browser.

A typical CI E2E flow may involve:

1. Prepare a known test environment.
2. Install project dependencies and the required browser binaries/system dependencies.
3. Configure safe test environment variables.
4. Start the web application using the intended command or a workflow-managed service.
5. Wait for the application to become ready.
6. Run the selected Playwright project/specs.
7. Preserve reports, screenshots, and traces when useful.
8. Fail the job if required tests fail.

### Test design principles

- Test observable user behavior and meaningful business flows.
- Prefer accessible locators such as roles and labels.
- Avoid brittle selectors coupled to incidental CSS or DOM structure.
- Keep tests isolated and repeatable.
- Avoid shared mutable state between parallel tests unless it is deliberately managed.
- Use deterministic test data and a safe environment.
- Avoid running mutating tests against Production databases.
- Keep the number of CI tests proportional to the confidence and execution time they provide.

### Local and CI environment differences

Local tests may rely on developer-installed tools, cached browser binaries, a local database, or local environment variables. CI runners are usually fresh or ephemeral. Make prerequisites explicit and ensure the test environment is safe and reproducible.

Do not assume that a passing local test will pass in CI. Differences may include runtime versions, operating system, filesystem behavior, environment variables, network access, browser installation, startup timing, concurrency, and database state.

### Reports and traces

A test result is more useful when failure evidence is preserved. Playwright reports, screenshots, video, and traces can help answer:

- Which test and step failed?
- What did the page look like at the time?
- What browser action happened immediately before the failure?
- What requests, console messages, and timing information are relevant?

Retain artifacts when they improve diagnosis, but avoid uploading secrets, sensitive user data, or unnecessary large files. Configure retention deliberately and follow current Playwright documentation.

## 7. Vercel deployment concepts

Vercel commonly distinguishes deployment environments such as Preview and Production.

- **Preview deployment:** a deployment intended for reviewing a proposed change before it becomes the Production version. It can be associated with a branch or pull request depending on project configuration.
- **Production deployment:** the deployment intended to serve the live application for its configured production domain.
- **Environment variables:** configuration values supplied to deployments. Values may differ between Development, Preview, and Production and must be managed carefully.
- **Deployment protection:** access controls that may restrict who can view a non-production deployment.

A successful deployment status means the platform completed its deployment process; it does not prove every user flow works. Browser verification is a separate check.

Before using a Preview deployment for E2E testing, verify:

- The URL points to the intended revision and environment.
- Required environment variables are configured for Preview.
- Database connections target a safe non-production environment when tests may write data.
- Access protection permits the intended test runner to reach the application without weakening security unnecessarily.
- The test can distinguish a true application failure from an authentication/SSO gate or deployment-not-ready response.

Never copy Production secrets into an untrusted context or expose them in workflow output.

## 8. Cross-browser testing

Cross-browser testing checks whether the application behaves correctly in more than one browser engine or browser family.

Potential Playwright browser projects include Chromium, Firefox, and WebKit. Adding browsers can reveal compatibility problems, but increases runtime, installation requirements, failure surface, and maintenance work.

Choose browsers based on:

- The application's supported user audience and browser policy.
- The actual compatibility risks in the application.
- The value of the additional coverage.
- CI execution time and resource constraints.
- The learner's current goals and project complexity.

Start from a reliable, meaningful baseline. Do not add every browser just because the tool supports it. Discuss scope and obtain approval before installing browsers or changing Playwright projects/configuration.

## 9. Post-deployment browser verification

Post-deployment verification asks whether a deployed revision is reachable and behaves correctly in its target environment.

A small verification sequence may include:

1. Confirm the deployment points to the expected commit/revision.
2. Confirm the deployment is ready and the expected URL is reachable.
3. Check a low-risk public or protected route as appropriate.
4. Verify key navigation or a carefully selected user flow.
5. Inspect console/network failures and relevant server logs when a check fails.
6. Record the deployment identity, test result, and evidence.

Keep smoke tests small and safe. Production verification should avoid actions that create, modify, or delete real customer data. Use dedicated test identities or read-only checks where possible.

A rollback is an operational response to a bad release. Learn the platform's deployment history and rollback behavior before relying on it. A rollback does not replace diagnosing the cause or verifying the restored revision.

## 10. Security and safety principles

- Apply least privilege to workflow tokens and external service credentials.
- Keep secrets out of source control, logs, screenshots, traces, reports, and chat.
- Review third-party workflow actions and their permissions.
- Treat pull-request code as potentially untrusted, especially when workflows can access secrets.
- Separate Development, Preview, test, and Production data and credentials.
- Avoid destructive or mutating tests against live databases.
- Prefer disposable or isolated test data where database writes are necessary and explicitly approved.
- Do not weaken SSO, deployment protection, or access controls simply to make automation pass; find a secure and supported integration path.

## 11. How to apply this knowledge in this project

Use the existing Dashboard as a case study:

- Trace a developer change from local Git to GitHub.
- Read the repository's actual GitHub Actions workflow before describing its current behavior.
- Understand the difference between its existing type-related checks and possible future Playwright E2E checks.
- Evaluate whether a production build belongs in the workflow rather than adding it automatically.
- Understand how Vercel Preview and Production environments differ.
- Decide whether Preview-based browser verification is practical with the current access-protection and environment setup.
- Evaluate whether Firefox/WebKit coverage provides enough value for the cost.
- Use the isolated test environment for database-backed browser checks and protect Production `main` from mutation.

The technical context file records dated project-specific facts and guardrails. This knowledge base should remain concept-focused; verify current versions and service behavior using official sources when needed.

## Official documentation starting points

Use these official sources as primary references. Check the relevant current page and release/version information at the time of research:

- Git documentation: https://git-scm.com/doc
- GitHub Actions documentation: https://docs.github.com/actions
- GitHub Actions security hardening: https://docs.github.com/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
- Next.js documentation: https://nextjs.org/docs
- Playwright documentation: https://playwright.dev/docs/intro
- Playwright CI documentation: https://playwright.dev/docs/ci
- Vercel documentation: https://vercel.com/docs
- Neon documentation: https://neon.com/docs

## 12. Dated, version-sensitive technical observations — checked 2026-11-15

The observations in this section are historical snapshots from the stated date, not assertions about the current product state. Recheck official documentation and the actual project configuration before relying on any quota, runner specification, pricing, protection feature, or service behavior.

This section records product behavior and release facts that can change. Recheck the linked official documentation before making a current implementation decision. These notes do not authorize changes to this project.

### GitHub Actions: runner isolation, fork security, and cost

- GitHub-hosted runners use fresh, isolated environments for jobs. Self-hosted runners are managed by the repository owner and may retain state or be persistently compromised if untrusted code is run on them. For autoscaling self-hosted fleets, GitHub recommends ephemeral runners rather than persistent ones.
- The default `pull_request` behavior for fork PRs is to use a read-only `GITHUB_TOKEN` and withhold secrets. **Private repositories can change this policy** in organization/repository Actions settings, including allowing secrets or write tokens for fork PR workflows. Never assume the private-repository setting without inspecting it.
- `pull_request_target` executes the trusted base-branch workflow in a privileged context. It is not inherently unsafe, but becomes dangerous if the workflow checks out or executes untrusted PR code. A privileged `workflow_run` must treat artifacts from untrusted workflows as untrusted input and must not execute them.
- As of 2026-11-15, GitHub's standard runner reference lists a private-repository `ubuntu-latest` runner as 2 CPU / 8 GB RAM / 14 GB SSD (public standard runners have different specifications). GitHub Free includes 2,000 standard-runner minutes per month and 10 GB cache storage per repository. These limits and specifications are time-sensitive; consult the current GitHub billing and runner pages.

Official references: [GitHub secure use](https://docs.github.com/en/actions/reference/security/secure-use), [securely using `pull_request_target`](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target), [private-repository fork settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository), [runner specifications](https://docs.github.com/en/actions/reference/runners/github-hosted-runners), and [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions).

### pnpm setup actions

- `pnpm/setup@v3` is designed for pnpm v11 and newer and uses pnpm's standalone executable plus `pnpm runtime` to install a JavaScript runtime. Its `install` input defaults to `true`.
- `pnpm/setup@v1` also exposes an `install` input that defaults to `true`. When a workflow needs an explicit `pnpm install --frozen-lockfile` step, set `install: false` in the setup action to avoid an extra automatic install.
- The project's inspected `.github/workflows/ci.yml` at commit `1310159b64b927741d7a107606bfa283a7ab345c` uses `pnpm/setup@v1` with `install: false`, followed by one explicit `pnpm install --frozen-lockfile`. This describes that observed workflow checkpoint only.

Official reference: [pnpm/setup](https://github.com/pnpm/setup) and its [action metadata](https://github.com/pnpm/setup/blob/v1/action.yml).

### Next.js 16: lint, type generation, and build validation

- In Next.js 16, the `next lint` command has been removed and `next build` no longer runs ESLint automatically. Run the project's linter explicitly through its selected CLI/configuration.
- `next build` still performs TypeScript validation by default. The `typescript.ignoreBuildErrors` option defaults to `false`; setting it to `true` allows a build to complete despite TypeScript errors and should be treated as a deliberate risk.
- `next typegen` generates route-aware types without performing a full production build. It writes to `<distDir>/types` (typically `.next/types` or `.next/dev/types`, depending on `isolatedDevBuild`) and generates `next-env.d.ts`.
- Important caveat: `next typegen` loads the Next.js configuration in the production build phase. If `next.config.*` depends on environment variables or external packages, those dependencies must still be available. The command itself is not a database test, but it is not a universal guarantee that no environment configuration is needed.

Official references: [Next.js CLI](https://nextjs.org/docs/app/api-reference/cli/next), [TypeScript configuration](https://nextjs.org/docs/app/api-reference/config/typescript), [ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint).

### Playwright CI: dependencies, sharding, and browser engines

- Playwright does not recommend browser-binary caching as a default CI optimization because cache restoration may take as long as downloading the browsers. On Linux, OS dependencies installed for browsers are not cacheable. Install required OS dependencies on fresh runners, or use a Playwright container whose version matches the installed Playwright package.
- The documented sharding syntax uses a numeric shard index and total, for example `pnpm exec playwright test --shard=1/3`. `current/all` is not valid syntax.
- Adding Chromium, Firefox, and WebKit increases test execution work and runner-minute use. Wall-clock time depends on whether projects/jobs run sequentially, in parallel, or through sharding; it is not necessarily exactly three times longer.
- Playwright Firefox and WebKit are patched builds, not the branded Firefox or Safari applications. Linux WebKit is useful for WebKit coverage, but platform-specific media codecs differ; macOS WebKit is closer to Safari for cases such as video playback.

Official references: [Playwright CI](https://playwright.dev/docs/ci), [sharding best practices](https://playwright.dev/docs/best-practices), and [browser support details](https://playwright.dev/docs/browsers).

### Vercel deployment protection and deployment events

- Vercel documents `repository_dispatch` as the preferred alternative for workflows that respond to Vercel deployment events when the `deployment_status` webhook creates noisy PR activity. The exact payload schema should be checked from current documentation before implementing a workflow.
- Protection Bypass for Automation is available on all plans. The recommended request header is `x-vercel-protection-bypass`; for browser navigation across follow-up requests, the optional `x-vercel-set-bypass-cookie: true` header can establish a bypass cookie. `samesitenone` is relevant for iframe/cross-site cases.
- Bypass does not override every security control: active DDoS mitigations, attack-related rate limits, and security challenges can still apply. Keep bypass credentials secret and scope them to the intended Preview host; avoid query-string secrets for browser testing.
- As of 2026-11-15, Vercel Authentication is available on all plans, Password Protection is available on Enterprise or as a Pro add-on (announced at $20 per project per month on 2026-09-09), and Trusted IPs is an Enterprise feature. Team defaults and per-project overrides mean current protection must be inspected rather than inferred.

Official references: [Vercel Protection Bypass](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation), [Deployment Protection](https://vercel.com/docs/deployment-protection), [Vercel `repository_dispatch` recommendation](https://vercel.com/changelog/optionally-disable-deployment_status-webhook-events-for-github-actions), and [Password Protection pricing update](https://vercel.com/changelog/password-protection-now-costs-20-per-project-per-month-on-pro).

### Neon with Vercel Preview deployments

- Neon Free allows up to 10 branches per project as of 2026-11-15. Recheck plan documentation before relying on a quota.
- With the Vercel-managed Native Integration, a Git branch maps to a corresponding Neon branch. Multiple deployments from the same Git branch share that database branch. When the final deployment associated with that Git branch is deleted, Neon automatically deletes the corresponding branch (behavior documented on 2025-11-18). The Neon-managed Connected Accounts integration also supports automatic branch deletion based on Git branch cleanup.
- Neon branches are copy-on-write clones. A child branch begins with the parent's schema and data at the branch point; isolation after creation does not mean the child starts empty or contains sanitized data.
- The existence of a `playwright-test` branch or a Vercel-Neon integration in this project must be verified through read-only inspection before use. Never point mutating tests at Production `main`.

Official references: [Neon Free plan](https://neon.com/blog/neon-free-plan-1-gb-per-project), [Vercel integration branch creation](https://neon.com/blog/neon-vercel-native-integration), and [automatic Preview branch cleanup](https://neon.com/blog/big-dx-improvements-for-neon-users-on-vercel).
