# React + TypeScript + Next.js: Project-Based Course Map

**Purpose:** Learn to build, explain, debug, and extend full-stack web applications using React, TypeScript, and the Next.js App Router.

**Curriculum basis:** The official [Next.js React Foundations course](https://nextjs.org/learn/react-foundations) followed by the [Next.js Dashboard App course](https://nextjs.org/learn/dashboard-app). Official course structure and documentation checked on **October 13, 2026**. Course pages and framework APIs may change; verify version-sensitive details against the current official documentation while studying.

## Learning approach

The official courses provide the main sequence. This map preserves that progression and adds only the foundations needed to make the learning transferable to independent projects.

TypeScript is introduced in stages. React Foundations teaches concepts primarily through JavaScript; use small TypeScript translations to reinforce each concept. Before the Dashboard App, learn the TypeScript essentials needed to read and write its `.ts` and `.tsx` code. Continue using TypeScript throughout the Dashboard App.

The Dashboard App course starts from a prepared project and includes prebuilt UI code. Treat it as a guided tour of Next.js features and an existing codebase—not as proof that you can independently design and build an application. The independent capstone phase addresses that gap.

## Prerequisites

### Required before starting

- Basic HTML and CSS: elements, forms, semantic markup, selectors, and layout.
- Basic JavaScript: variables, functions, objects, arrays, conditions, loops, modules, and common array methods.
- Ability to use a terminal, install packages, run a development server, and edit files.
- No React or TypeScript experience is required.

The React Foundations course assumes HTML, CSS, and JavaScript, but no React knowledge. The Dashboard App course assumes basic React and JavaScript. Its requirements currently specify Node.js 20.9 or later and GitHub and Vercel accounts; check the course page for updates before starting. [React Foundations prerequisites](https://nextjs.org/learn/react-foundations) · [Dashboard App prerequisites](https://nextjs.org/learn/dashboard-app)

### Recommended readiness check

Before beginning React Foundations, be able to:

- Read and write a JavaScript function that takes an object or array and returns a result.
- Use `map`, `filter`, and `find` on arrays.
- Import and export values between modules.
- Recognize basic HTML form controls and CSS layout rules.

If any are unfamiliar, review them as needed while proceeding. The React Foundations course introduces relevant JavaScript concepts but does not teach JavaScript comprehensively.

## Learning outcomes

By the end of this path, the learner should be able to:

1. Explain how React components, props, state, and events work together to describe an interactive UI.
2. Use TypeScript to model component props, application data, state, events, and common asynchronous states.
3. Build an App Router application with routes, layouts, navigation, forms, and responsive UI.
4. Explain the practical distinction between Server and Client Components and choose an appropriate boundary.
5. Fetch and mutate data from server-side code, and reason about loading, caching, errors, and revalidation.
6. Implement URL-driven search and pagination, server-side validation, accessibility, and authentication patterns.
7. Read an existing codebase, debug failures systematically, and make a feature change without relying on step-by-step instructions.
8. Build, verify, and deploy a small project independently, explaining its architecture and trade-offs.

## Course sequence

|Phase|Focus|Main deliverable|Assessment gate|
|---|---|---|---|
|0|Web and JavaScript readiness|Small JavaScript UI prototype or equivalent demonstrated fluency|Read and modify basic HTML, CSS, and JavaScript without needing a syntax-by-syntax walkthrough|
|1|Official React Foundations|Course project migrated from JavaScript UI to React, then Next.js|Explain component composition, props, state, and the Server/Client boundary|
|2|TypeScript bridge for React|Typed version of selected React UI and data flows|Correctly model props, state, events, and common data shapes; explain what TypeScript does and does not check|
|3|Official Next.js Dashboard App|Working financial dashboard with data, forms, search, pagination, auth, and metadata|Explain the route, rendering, data, and mutation flow; independently diagnose a changed requirement|
|4|Independent project capstone|A small original Next.js application built in TypeScript|Implement, debug, verify, deploy, and explain a feature without following a tutorial step by step|

## Phase 0 — Readiness and working setup

**Purpose:** Fill only gaps that would otherwise make the official React course difficult to follow.

**Topics**

- HTML structure, semantic elements, forms, and accessibility basics.
- CSS selectors, box model, Flexbox or Grid, responsive layout.
- JavaScript functions, objects, arrays, destructuring, conditionals, modules, and array methods.
- Browser developer tools and console basics.
- Terminal, package manager, Git fundamentals, and running a local development server.

**Deliverable:** A small static page with data rendered from JavaScript, or equivalent demonstrated experience.

**Assessment criteria**

- Can explain where data comes from and how it becomes rendered UI.
- Can make a small visual or logic change and inspect the result.
- Can use browser and terminal error messages to identify the failing file or operation.

**Scope limit:** Do not turn this into a full JavaScript, CSS, or Git course. Fill observed gaps and continue.

## Phase 1 — Official Next.js React Foundations

**Primary course:** [React Foundations](https://nextjs.org/learn/react-foundations)

Follow the official progression:

1. About React and Next.js
2. Rendering user interfaces
3. Updating UI with JavaScript
4. Getting started with React
5. Building UI with components
6. Displaying data with props
7. Adding interactivity with state
8. From React to Next.js
9. Installing Next.js
10. Server and Client Components

The course moves from browser rendering and imperative DOM updates to declarative React, then migrates the example into Next.js. Preserve this sequence; the contrast explains what React and the framework are responsible for. The course describes Server and Client Components after introducing React and Next.js. [React Foundations course](https://nextjs.org/learn/react-foundations) · [Server and Client Components chapter](https://nextjs.org/learn/react-foundations/server-and-client-components)

**TypeScript integration:** Keep the course’s initial examples in JavaScript where that supports the intended comparison. After learning components, props, and state, recreate a small part of the course UI in `.tsx` using simple types. This is a reinforcement activity, not a replacement for the official course.

**Deliverable:** The course’s evolving UI, plus a small typed React component that displays data and responds to user interaction.

**Assessment criteria**

- Explain the difference between direct DOM updates and describing UI declaratively.
- Build a component tree and pass data through props.
- Explain when state is needed and how an event updates it.
- Identify which code needs a Client Component and why.
- Describe how the original example changes when moved into Next.js.

## Phase 2 — TypeScript bridge for React

**Purpose:** Prepare for the Dashboard App’s TypeScript code without front-loading advanced type theory.

**Primary references:** [TypeScript documentation](https://www.typescriptlang.org/docs/) · [React: Using TypeScript](https://react.dev/learn/typescript) · [Next.js TypeScript documentation](https://nextjs.org/docs/app/api-reference/config/typescript)

**Topics, in order**

1. Type inference, annotations, primitive and object types, arrays, and function types.
2. Object types, optional properties, and `type` or `interface` for component props.
3. Union types and narrowing for UI states such as idle, loading, success, and error.
4. React component props, `children`, and JSX in `.tsx` files.
5. Hook typing through inference first; explicit types for unions or otherwise ambiguous state.
6. Event handler types when inference is insufficient.
7. Reading compiler errors and using the editor’s inferred-type information.
8. A brief introduction to generics when encountered in APIs or reusable components.

TypeScript supports JSX; React’s documentation recommends object types for component props and notes that hook types are often inferred. [React TypeScript guidance](https://react.dev/learn/typescript) The TypeScript Handbook provides the appropriate reference for everyday types, narrowing, functions, and object types. [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

**Deliverable:** A small typed React feature containing a component, data model, interaction state, and event handling.

**Assessment criteria**

- Add types based on the data and component contract instead of using `any` as a shortcut.
- Explain an inferred type and a union type in the feature.
- Resolve a type error by identifying the mismatch rather than suppressing the check.
- Explain that TypeScript checks types at development/build time; it does not validate arbitrary external input at runtime.

**Scope limit:** Defer advanced type manipulation, declaration-file authoring, decorators, and exhaustive compiler configuration unless a project need arises.

## Phase 3 — Official Next.js Dashboard App

**Primary course:** [Dashboard App](https://nextjs.org/learn/dashboard-app)

Follow the course’s current chapter order:

1. Getting Started
2. CSS Styling
3. Optimizing Fonts and Images
4. Creating Layouts and Pages
5. Navigating Between Pages
6. Setting Up Your Database
7. Fetching Data
8. Static and Dynamic Rendering
9. Streaming
10. Adding Search and Pagination
11. Mutating Data
12. Handling Errors
13. Improving Accessibility
14. Adding Authentication
15. Adding Metadata

The official course covers routing and layouts, data fetching and streaming, URL-based search and pagination, Server Actions, error handling, validation and accessibility, authentication, and metadata. It uses TypeScript files and provides TypeScript snippets, so prior TypeScript mastery is not required; the bridge phase is included here to make the code more understandable. [Dashboard App course overview](https://nextjs.org/learn/dashboard-app) · [Dashboard App setup and TypeScript notes](https://nextjs.org/learn/dashboard-app/getting-started)

**TypeScript integration:** Work in the course’s `.ts` and `.tsx` files. Read and improve the data types as you encounter them, especially records, status unions, component props, route parameters, form state, and database results. Avoid adding advanced generics or elaborate abstractions unless the implementation calls for them.

**Deliverable:** The completed course dashboard, including database-backed invoice operations, route-level loading and errors, search and pagination, validation, authentication, and metadata.

**Assessment criteria**

- Trace one request from route to data query to rendered UI.
- Explain why a particular component runs on the server or client.
- Explain how search state is represented in the URL and how the server uses it.
- Explain how a mutation, validation result, redirect, and cache revalidation relate.
- Demonstrate the difference between authentication and authorization.
- Identify at least one limitation of the course’s starter code or example and describe a sensible production consideration.

**Teaching note:** The course uses prepared code and a tutorial-specific setup. Explain existing code before changing it; do not mistake copying the tutorial for independent implementation.

## Phase 4 — Independent project capstone

**Purpose:** Apply the course concepts to a different, small real-world problem.

**Recommended project shape:** A focused application with multiple routes, a shared layout, typed domain data, at least one form, and persistent or mock-backed data. Choose a problem distinct from invoice management so the learner must transfer the concepts.

**Deliverable:** A deployed or locally runnable application with:

- A short README describing the user problem, setup, and main routes.
- TypeScript domain types and typed component boundaries.
- A clear Server/Client Component split.
- Data read and mutation flows with loading and error handling.
- Accessible forms and navigation.
- Basic verification notes and known limitations.

**Assessment criteria**

- Implement a small feature from a short requirement without copying a tutorial solution.
- Explain the file structure and request/data flow.
- Debug one introduced defect using logs, browser tools, and type or build feedback.
- Demonstrate the primary user flow and handle an invalid or missing-data case.
- Explain one design trade-off and one improvement that would be needed before production.

**Scope limit:** Do not add payments, complex role systems, elaborate state libraries, or production-scale infrastructure unless the chosen project requires them.

## Necessary supplementary topics

The official courses are the primary curriculum, but they are not a complete professional development syllabus. Add the following topics only when the learner reaches the related project need:

|Gap|Supplement|Why it is included|
|---|---|---|
|JavaScript and web prerequisites|Targeted HTML, CSS, JavaScript, browser, and terminal review|React Foundations assumes these basics and does not teach JavaScript comprehensively.|
|TypeScript depth|Everyday types, narrowing, React props/hooks/events, and runtime-validation distinction|The Dashboard App uses TypeScript but supplies snippets; this path aims for understanding rather than copying.|
|Independent implementation|A different capstone with a small requirement and review|The dashboard course intentionally starts from a prepared codebase.|
|Verification practices|Type checking, linting, focused manual checks, and a small number of tests where appropriate|The official course focuses on Next.js features rather than a complete testing workflow. Next.js maintains separate testing guidance. [Next.js Testing](https://nextjs.org/docs/app/guides/testing)|
|Security boundaries|Environment secrets, server-only data access, input validation, and authentication versus authorization|The dashboard introduces database credentials and authentication; independent projects need care around trust boundaries.|
|Deployment continuity|Git commits, environment configuration, preview and production deployment checks|The course connects GitHub, Vercel, and a database; practice the workflow with the learner’s own application.|

## Assessment and progression policy

Advance when the learner can demonstrate the phase’s assessment criteria in their own words and code. Completion means being able to explain and adapt the work—not merely having finished the official lesson or obtained a running result.

For each phase, record:

- Objectives completed.
- Concepts demonstrated independently.
- Project deliverables completed.
- Mistakes, unresolved questions, and skills still needing practice.
- Recommended next phase or review.

Use official course material as the source for course claims. Label additional explanations, exercises, and project recommendations as supplementary.

## Sequence audit

- **Prerequisites:** HTML, CSS, and JavaScript come before React because the official React Foundations course assumes them. JavaScript readiness is revisited only where needed; a separate full JavaScript course is not inserted.
- **Progression:** React Foundations precedes the Dashboard App, matching Next.js’s recommendation. The React-to-Next.js transition and Server/Client Components remain in their official sequence.
- **TypeScript timing:** TypeScript is introduced after React’s basic component, props, and state concepts, then reinforced in a focused bridge before the TypeScript-based Dashboard App. This avoids making type syntax a barrier to learning React’s mental model.
- **Duplication:** React component and state concepts are taught in the official Foundations course, then applied in the Dashboard App rather than re-taught as a second fundamentals course.
- **Learning gap:** The official Dashboard App provides starter code and does not by itself establish independent project skills. A distinct capstone and debugging assessment close that gap.
- **Scope:** Advanced TypeScript, broad backend engineering, exhaustive testing, and production security are not standalone phases. Include only the targeted parts needed by the current project.

## Official references

- [Next.js React Foundations](https://nextjs.org/learn/react-foundations)
- [Next.js Dashboard App](https://nextjs.org/learn/dashboard-app)
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js TypeScript documentation](https://nextjs.org/docs/app/api-reference/config/typescript)
- [React: Using TypeScript](https://react.dev/learn/typescript)
- [React Quick Start](https://react.dev/learn)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Next.js Testing](https://nextjs.org/docs/app/guides/testing)