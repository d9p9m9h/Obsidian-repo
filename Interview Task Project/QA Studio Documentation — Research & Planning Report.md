# QA Studio Documentation — Research & Planning Report

> **Phase:** Research and Planning Only  
> **Deliverables planned (not yet authored):** `markdown-syntax-guide.md` and `diagram-syntax-guide.md`  
> **Date:** December 18, 2026  

---

## 1. Research Findings

### 1.1 CommonMark Specification
- **Current version:** CommonMark Spec **0.31.2** (released 2024-01-28).
- **Core structural model:** Documents parse in two phases—block structure first (leaf blocks and container blocks), then inline structure—so block indicators always take precedence over inline markers.
- **Key areas relevant to `markdown-syntax-guide.md`:**
  - ATX headings (1–6 `#` with required space/tab after opening `#`) and Setext headings (`=` / `-` underlines).
  - Indented vs. fenced code blocks (3+ backticks `` ` `` or tildes `~`, non-mixed; info string first word conventionally sets `language-*`).
  - Paragraphs, thematic breaks (`---`, `***`, `___`, 0–3 leading spaces), block quotes, lists/nested lists, backslash escapes, HTML entities, links/reference definitions, images, emphasis, code spans, autolinks, hard/soft line breaks.
  - Security baseline: `U+0000` is replaced with `U+FFFD`. Raw HTML blocks and inline HTML are syntactically valid CommonMark, so safety depends on downstream sanitization.

### 1.2 GitHub Flavored Markdown (GFM), `remark-gfm`, and Sanitization
- **Formal GFM spec version:** **0.29-gfm** (2019-04-06), based on an older CommonMark baseline (0.29) rather than 0.31.2.
- **Five formal spec extensions:** Tables, Task list items, Strikethrough, Extended autolinks (bare URLs/emails), and Disallowed Raw HTML filtering (`tagfilter`).
- **Important distinction — GFM spec vs. GitHub.com vs. `remark-gfm`:**
  - **Footnotes (`[^1]`):** **Not** defined in the formal 0.29-gfm specification. However, GitHub added footnotes on GitHub.com (2021-09-30), and `remark-gfm` **4.0.1** includes footnote support alongside autolink literals, strikethrough, tables, and task lists.
  - **Single-tilde strikethrough:** `remark-gfm` defaults to `singleTilde: true` (matching GitHub.com), noting that single tildes are technically prohibited by the GFM spec; double tildes (`~~text~~`) are universally portable.
  - **Non-English/Unicode nuances in `remark-gfm`:**
    - `remark-gfm` parses to `mdast`; HTML generation (including localized footnote section labels) is configured in `remark-rehype`, not `remark-gfm`.
    - Default table pipe alignment uses `d => d.length` (UTF-16 code units), which can misalign full-width characters/emoji (and combining marks) unless a custom `stringLength` function is passed when serializing/formatting.
  - **Non-GFM features to exclude:** YAML frontmatter (`remark-frontmatter`), line-break-as-`<br>` (`remark-breaks`), GitHub issue/mention linking (`remark-github`), GitHub alerts (`> [!NOTE]`), math (`remark-math`), and MDX/JSX (`remark-mdx`) are **not** part of `remark-gfm` or the formal GFM spec.
- **Sanitization (`rehype-sanitize` & `@uiw/react-md-editor`):**
  - `rehype-sanitize` (v6 line, built on `hast-util-sanitize`) defaults to GitHub-style allowlist sanitization (`defaultSchema`) and drops unallowlisted tags, attributes, event handlers, and unsafe URL schemes.
  - It prefixes `id` and `name` attributes with `user-content-` to prevent DOM clobbering (which affects heading anchor links unless rewritten).
  - It must run **after** the last unsafe transformation; anything rendered after it (such as SVG diagram output injected later) does **not** inherit its protection.
  - `@uiw/react-md-editor` (latest seen: v4.2.7) does **not** sanitize previews by default—its official README requires adding `rehype-sanitize` via `previewOptions={{ rehypePlugins: [[rehypeSanitize]] }}`. It also documents non-standard HTML comment directives (`<!--rehype:style=...-->`, `<!--rehype:ignore:start-->`), which are not CommonMark/GFM.

### 1.3 D2 (Primary Diagram Language)
- **Ecosystem & versions (major changes in late 2026):**
  - **Releases:** `v0.9.0` (2026-09-07) open-sourced **TALA** under MPL-2.0 and bundled it directly into D2 with no license key required. `v0.10.0` (2026-11-27) added `elk-algorithm` options, named themes (`theme: Terminal`, etc.), `d2 fmt README.md` for D2 fences, `d2.js` **0.2.0** under `@d2lang/d2` (migrating from `@terrastruct/d2`), and 1,024-object/edge limits per Dagre/ELK graph. `v0.11.0` (2026-12-09) is the latest published release observed, while the online CLI manual already references `v0.12.0`.
  - **Playground:** `play.d2lang.com` reported `d2 version: v0.10.0 | d2.js version: 0.2.0`.
- **Verified core & intermediate syntax:**
  - **Shapes & keys:** Case-insensitive keys, semicolon separators, `key: Label`, default `rectangle`, catalog of 20 standard shapes (`rectangle`, `square`, `page`, `parallelogram`, `document`, `cylinder`, `queue`, `package`, `step`, `callout`, `stored_data`, `person`, `diamond`, `oval`, `circle`, `hexagon`, `cloud`, `c4-person`), plus 1:1 aspect ratio behavior for `circle` and `square`.
  - **Connections:** Exactly 4 operators (`--`, `->`, `<-`, `<->`), edge labels, chaining, cycles, repeated edges (not overwritten), indexed references `(x -> y)[0]`, and `source-arrowhead` / `target-arrowhead` (e.g., `triangle`, `arrow`, `diamond`, `circle`, `box`, `cf-one`, `cf-one-required`, `cf-many`, `cf-many-required`, `cross`).
  - **Containers:** Dot-notation (`server.process`), nested maps (`{ ... }`), shorthand/explicit container labels, parent reference (`_`).
  - **Styles & classes:** `opacity`, `stroke`, `fill`, `fill-pattern`, `stroke-width`, `stroke-dash`, `border-radius`, `shadow`, `3D`/`3d`, `multiple`, `double-border`, `font`, `font-size`, `font-color`, `animated`, `bold`/`italic`/`underline`, `text-transform`, and root-level styles; reusable `classes:` maps; precedence is inline > class > glob. Hex colors require quotes (`"#f4a261"`) so `#` isn't treated as a comment.
  - **Direction & layout engines:** `direction: down | up | right | left` (default `down`). Three built-in engines: **Dagre**, **ELK** (supporting `layered`, `force`, `stress`, `mrtree`, `radial` plus `elk-*` options under `vars.d2-config.data`), and **TALA** (orthogonal software-architecture layout; supports pinned `top`/`left`, `near: <object-id>`, and TALA-specific SQL-column/grid routing). Newer D2 docs also introduce `layout: orthogonal | hierarchical | grid | cycle | sequence`.
  - **Icons & images:** `icon: <url-or-local-path>`, hosted icon set at `https://icons.d2lang.com`, `shape: image` with `src`, `fit`, `position`, and `icon.near`. Local file reads and private network image fetches are gated in CLI v0.10.0+ (`--allow-local-files`, `--allow-private-network`).
- **Verified advanced syntax:**
  - **SQL Tables / ERD:** `shape: sql-table` (or legacy `sql_table`), row definitions with types and constraints (`primary-key`/`PK`, `foreign-key`/`FK`, `unique`/`UNQ`, arrays, composite `shape.primary-key`), quoting reserved keywords (e.g., `"label"`), and column-to-column edges (`objects.disk -> disks.id`).
  - **UML Class Diagrams:** `shape: class`, fields/methods (any key containing `(` is a method), visibility prefixes (`none`/`+` public, `-` private, `\#` escaped protected).
  - **Sequence Diagrams:** Modern syntax uses `layout: sequence` with `mirrored`, `numbered` (`paired`, `filled`, `tinted`, `inline`, `false`), `shape: actor-group`, `shape: edge-group` (`branched: true`), spans (child keys of actors), `shape: page` notes, `create`/`delete` lifetimes, waits (`A -- A`), slanted/lost/parallel messages, and message Markdown/code blocks. Legacy `shape: sequence_diagram` remains supported under older rules.
  - **Exports & tooling:** SVG (default, base64-encoded classes, deterministic hash prefix, accessible `vars.d2-config.title`/`description`), PNG, PDF, PPTX, GIF, MP4/WebM (via FFmpeg), ASCII/Unicode (beta; uses ELK or TALA, not Dagre), stdout, `d2 serve`, `d2 validate`, and `d2 fmt`.
  - **Non-ASCII & Markdown gotchas:** Non-ASCII punctuation lookalikes (e.g., `：`) do not act as D2 syntax delimiters; HTML inside Markdown labels must be XML-valid (e.g., `<br/>`, not `<br>`).

### 1.4 Mermaid Flowcharts (Secondary Diagram Language)
- **Current release transition (critical as of Dec 18, 2026):**
  - **Mermaid v13.0.0** was released **December 16, 2026** (two days ago) as a ground-up rewrite with a DOM-free core (`@mermaid-js/core`), modular diagram packages, plain-text ASCII/Unicode output, and structured `MermaidError` diagnostics.
  - Existing `flowchart` / `graph` syntax carries over from v12 to v13, with notable default/plugin changes: `flowchart.curve` changed from `basis` to `rounded`, `maxEdges` increased from `500` to `5,000`, `htmlLabels` is **off** by default (requires `@mermaid-js/plugin-html-labels` + DOMPurify), and ELK layout/icons/interactions/math/hand-drawn are opt-in plugins in v13.
  - **Security levels:** `'strict'` (default — allows `http:`, `https:`, `mailto:`, relative links; blocks JS callbacks), `'stricter'` (new — relative links only), `'loose'` (enables JS callbacks when `@mermaid-js/plugin-interactions` is registered). Legacy `'sandbox'` and `'antiscript'` map to `'strict'` with a warning; `dompurifyConfig` and `themeCSS` are removed.
- **Verified Flowchart-only syntax:**
  - Header keyword `flowchart` (preferred; `graph` also accepted) + directions `TB`, `TD`, `BT`, `RL`, `LR`.
  - Nodes & classic shapes (`[]`, `()`, `([])`, `[[]]`, `[()]`, `(())`, `>]`, `{}`, `{{}}`, `[//]`, `[\\]`, `[/\\]`, `[\\/]`, `((()))`, `(- -)`), plus named-shape syntax `A@{ shape: ... }` (since v11.3.0).
  - Links/arrows (`-->`, `---`, `-.->`, `==>`, `~~~`, `--o`, `--x`, `o--o`, `<-->`, `x--x`), labels (`|text|` or inline `-- text -->`), chaining (`A & B --> C & D`), minimum link length (extra `-`/`=`/`.` characters), edge IDs (`e1@-->`).
  - Subgraphs (`subgraph id [Title] ... end`), subgraph `direction` (ignored if a child node links directly outside the subgraph), collapsible subgraphs (`id@{ view: collapsed }`, v11.17.0+).
  - Unicode labels (enclose in `"..."`), Markdown strings (``"`...`"``), entity escapes (`#quot;`, `#35;`), comments (`%%` on their own line).
  - Official gotchas: lowercase `end` breaks flowcharts (use `End`/`END` or `"end"`); node IDs starting with `o` or `x` after `---` without a space trigger circle/cross edges (`A---oB`, `A---xB`).
  - Official sandbox/preview: **Mermaid Live Editor** (`https://mermaid.live`), currently running `v13.0.0`.

---

## 2. Verified Application Capabilities

### 2.1 Repository Inspection (`https://github.com/d9p9m9h/qa-studio`)
Direct inspection of the repository root page confirmed the following public metadata:
- **Visibility / Branch / History:** Public repository, default branch `main`, HEAD commit `2d02c5d00cf32961b7ade8d8d10b5b64aea448e9`, **9 commits**, created `2026-12-18T08:05:51.000Z`, no `README`.
- **Confirmed top-level layout (11 entries):** `app/`, `lib/validate/`, `public/`, `.gitignore`, `AGENTS.md`, `eslint.config.mjs`, `next.config.ts`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json`.

### 2.2 Verification Status Matrix (Source Inspection vs. Project Baseline)

> **Access limitation:** The browsing tool only permitted fetching the exact repository root URL supplied in the prompt and rejected sub-page URLs (`/blob/main/package.json`, `/blob/main/AGENTS.md`, `/tree/main/app`, `/tree/main/lib/validate`) [8.1–8.4]. Because the repository was created today, Google Search has not yet indexed its files. Therefore, **internal source files could not be read directly** during this pass.

| Capability / Component | Verification Status | Evidence / Notes |
|---|---|---|
| Repo uses Next.js TS + pnpm + `app/` + `lib/validate/` | **Verified (structural)** | `next.config.ts`, `tsconfig.json`, `pnpm-lock.yaml`, `app/`, `lib/validate/` present in root tree. |
| `unified().use(remarkParse).use(remarkGfm)` parser config | **Not source-verified** (baseline only) | Could not open `package.json` or `lib/validate/*` files; relies on project brief. |
| Exact package versions (`unified`, `remark-parse`, `remark-gfm`, `@uiw/react-md-editor`, `@uiw/react-markdown-preview`, `rehype-sanitize`) | **Not source-verified** | `package.json` and `pnpm-lock.yaml` not readable via available tools. |
| Preview renderer & `rehype-sanitize` placement / custom schema | **Not source-verified** (baseline only) | Could not inspect `app/*` components; default `rehype-sanitize` schema vs. custom schema is unconfirmed. |
| Structural validation rules (headings, code blocks/lang/content, link & image URL counts/equality/order) | **Not source-verified** (baseline only) | Directory `lib/validate/` exists, but implementation files could not be read. |
| D2 diagram rendering | **Planned (not implemented)** | Per project baseline; not described as operational. |
| Mermaid diagram rendering | **Planned (not implemented)** | Per project baseline; not described as operational. |
| Automatic D2 / Mermaid syntax validation | **Not supported** | Per project baseline; structural validator only inspects Markdown AST elements. |

---

## 3. Deliverable Scopes & Boundaries

To prevent overlap, duplication, and scope creep, the two deliverables have strict responsibilities:

| Dimension | `markdown-syntax-guide.md` | `diagram-syntax-guide.md` |
|---|---|---|
| **Primary audience** | Translators, QA reviewers, beginner–intermediate technical writers | Developers, technical writers, QA reviewers authoring diagrams in Markdown |
| **Language scope** | CommonMark 0.31.2 + GFM extensions supported by `remark-gfm` (`tables`, `task lists`, `strikethrough`, `autolinks`, `footnotes`) | **D2 (~75–80%)** from beginner to advanced; **Mermaid Flowcharts only (~20–25%)** |
| **Explicit exclusions** | Raw HTML tutorials, JSX/MDX, YAML Frontmatter, embedded components, GitHub Alerts, math, full D2/Mermaid tutorials | Mermaid Sequence, Gantt, Class, State, ER, or other non-Flowchart types; non-standard diagram libraries; unsafe JS callbacks |
| **Fenced code block boundary** | Explains general fenced code blocks + briefly cross-references Diagram Syntax Guide for `d2` / `mermaid` | Explains how `d2` and `mermaid` fenced blocks sit inside Markdown, contrasting source vs. rendered output vs. structural validation |
| **QA Studio status framing** | Parser/preview/sanitization/validation framed accurately; unimplemented diagram rendering labeled as planned | Explicitly states D2 and Mermaid rendering are **planned**, not currently active, and QA Studio does not validate diagram syntax |
| **Security framing** | Briefly notes raw HTML is sanitized by `rehype-sanitize` | Explains that diagram SVG output does **not** inherit `rehype-sanitize` protection; treats diagram source as untrusted |

---

## 4. Proposed Outline — `markdown-syntax-guide.md`

Covers all 18 required sections, using translation-QA and Burmese Unicode examples selectively without translating technical syntax identifiers:

1. **Introduction to Markdown**
   - What Markdown is and why QA Studio uses it (plain-text readability + structured AST comparison).
   - CommonMark 0.31.2 vs. GitHub Flavored Markdown (GFM) 0.29-gfm vs. GitHub.com additions (e.g., footnotes via `remark-gfm`).
   - Pointer to the separate *Diagram Syntax Guide* (`diagram-syntax-guide.md`) for D2 and Mermaid.
2. **Markdown Source vs. Rendered Output**
   - Conceptual pipeline: Plain text → Parser (AST) → HTML Renderer → Sanitizer (`rehype-sanitize`) → Preview.
   - Distinguishing syntax validity, rendering, and QA Studio structural validation.
   - Whitespace, blank lines, and line breaks (soft vs. hard breaks: two trailing spaces or trailing `\`).
3. **Headings and Paragraphs**
   - ATX headings (`#`–`######`, required space after `#`, hierarchy best practices, optional closing `#`).
   - Setext headings (`=` / `-` underlines) and why ATX is preferred for translation QA.
   - Paragraphs and Burmese Unicode paragraph readability.
   - QA note: heading count and heading level preservation between Source and Translated Markdown.
4. **Bold and Italic Formatting**
   - `*italic*`, `_italic_`, `**bold**`, `__bold__`, `***bold and italic***`.
   - Intraword behavior and choosing `*` vs. `_` consistently.
   - Safe emphasis with Myanmar script text (spacing pitfalls).
5. **Strikethrough**
   - GFM `~~deleted~~` (recommended portable syntax).
   - Single-tilde nuance (`~text~` supported by `remark-gfm` default `singleTilde: true` and GitHub.com, though not guaranteed by every GFM parser).
6. **Ordered and Unordered Lists**
   - Unordered markers (`-`, `*`, `+`) and consistency guidance.
   - Ordered markers (`1.`, `2.`, custom start numbers) and automatic numbering behavior.
   - Tight vs. loose lists (blank lines between items).
7. **Nested Lists and Task Lists**
   - Proper indentation for nested lists and continuation paragraphs (2 vs. 4 spaces, avoiding accidental code blocks).
   - GFM task lists (`- [ ]` / `- [x]`), rendered as disabled checkboxes in preview.
   - Translation QA checklist example.
8. **Inline Code and Fenced Code Blocks**
   - Inline code spans (single and double backticks when literal backticks appear inside text).
   - Fenced code blocks (3+ backticks `` ` `` or tildes `~`, nesting fences, language identifiers).
   - Why QA Studio treats code blocks carefully (count, language identifier, exact content equality).
   - Cross-reference note: using `d2` and `mermaid` language tags (see `diagram-syntax-guide.md`).
9. **Links and Reference-Style Links**
   - Inline links `[text](url "optional title")`.
   - Reference-style links (full, collapsed, shortcut) and label matching rules (case-insensitive, first definition wins).
   - Handling spaces/parentheses in URLs (`<...>`).
   - QA note: link URL counts, equality, and ordering.
10. **Images and Alt Text**
    - Image syntax `![alt text](url "optional title")` and reference-style images.
    - Writing meaningful alt text (accessibility + translation guidance—translate alt text, preserve URLs).
    - QA note: image URL counts, equality, and ordering.
11. **Blockquotes**
    - Single-line, multi-paragraph, and nested blockquotes (`>`, `>>`).
    - Placing lists, headings, or code inside blockquotes.
    - Note: GitHub-style Alerts (`> [!NOTE]`) are **not** part of CommonMark/GFM or `remark-gfm`.
12. **Horizontal Rules (Thematic Breaks)**
    - `---`, `***`, `___` (0–3 spaces indent, optional internal spaces).
    - Avoiding accidental Setext headings when placing `---` directly under text without a blank line.
13. **GFM Tables and Alignment**
    - Header row, delimiter row (`---`), optional outer pipes, uneven spacing.
    - Column alignment (`:---`, `:---:`, `---:`).
    - Escaping literal pipes (`\|`) and keeping inline formatting inside cells.
    - Source readability note for non-ASCII/Myanmar Unicode cells (rendered vs. raw monospaced width) and mobile horizontal scrolling.
14. **GFM Autolinks**
    - CommonMark angle-bracket autolinks (`<https://example.com>`, `<user@example.com>`).
    - GFM extended autolink literals (bare `https://...`, `www.example.com`, emails).
    - Avoiding unintended trailing punctuation in translated sentences.
15. **GFM Footnotes**
    - Reference `[^1]` / named `[^note-id]` and definition `[^1]: Text`.
    - Multi-line footnote indentation and blank lines.
    - Compatibility note: supported on GitHub.com and in `remark-gfm`, **not** in the formal 0.29-gfm spec; heading label defaults to English unless `remark-rehype` is configured.
16. **Common Markdown Mistakes**
    - Missing space after `#` or list markers; unclosed code fences; mismatched fence lengths/types; `---` turning text into an `<h2>`; translating syntax tokens or URLs; broken table delimiters; unintended indentation creating code blocks; raw HTML getting stripped by sanitization.
    - Side-by-side "Incorrect" vs. "Corrected" examples.
17. **QA Studio Compatibility**
    - Summary table clearly separating:
      - Standard Markdown / GFM syntax (parsed by `remark-parse` + `remark-gfm` per baseline).
      - Sanitized preview behavior (`rehype-sanitize` strips unsafe HTML/scripts/event handlers/unsafe URLs; `user-content-` ID prefixing).
      - Currently identified structural validation checks (heading count/levels, code block count/language/exact content, link & image URL counts/equality/order).
      - **Not validated** by QA Studio (general Markdown prose correctness, diagram syntax, table cell semantics).
      - **Not supported / Excluded** (raw HTML reliance, JSX/MDX, YAML frontmatter, GitHub Alerts, math, embedded components).
      - **Planned (not yet implemented)** (D2 and Mermaid diagram rendering).
18. **Quick Reference**
    - Compact mobile-friendly cheat sheet tables (CommonMark essentials, GFM extensions, escape characters, QA checklist).
19. **References**
    - Official CommonMark, GFM, `remark-gfm`, `rehype-sanitize`, and `@uiw/react-md-editor` links.

---

## 5. Proposed Outline — `diagram-syntax-guide.md`

### Content Weighting Plan (Target: 75–80% D2 / 20–25% Mermaid Flowcharts)

| Major Section | Estimated Share |
|---|---:|
| Frontmatter & Scope Overview | ~3% |
| D2 — Beginner (Sections 1–6) | ~20% |
| D2 — Intermediate (Sections 7–11) | ~22% |
| D2 — Advanced (Sections 12–16) | ~22% |
| Complete D2 Examples (5 full walkthroughs, ≥2 QA Studio) | ~12% |
| **Total D2** | **~76%** |
| Mermaid Flowcharts (syntax + errors + 3 full examples) | ~16% |
| D2 vs. Mermaid Comparison | ~3% |
| Diagram Code Inside Markdown + Security + References | ~5% |
| **Total Mermaid + Integration/Comparison** | **~24%** |

*(Shares are content-planning guidelines to keep depth balanced without artificial filler.)*

### Detailed Outline

- **Document Header & Scope Note**
  - D2 is primary; Mermaid Flowcharts are secondary (other Mermaid diagram types intentionally excluded).
  - Status banner: QA Studio does **not** currently render D2 or Mermaid diagrams (both are **planned**) and does **not** validate diagram syntax.
  - Cross-reference to `markdown-syntax-guide.md`.

#### Part A — D2 (Primary Language, Progressive Track)

**Beginner**
1. **Introduction to D2** — What D2 is (modern software-documentation scripting language, SVG/PNG/PDF/PPTX/ASCII exports, official Playground at `play.d2lang.com`, D2 v0.10–v0.11 context).
2. **Declarative Diagramming** — Describing *what* connects rather than manual pixel coordinates; benefits for Git diffs and translation QA.
3. **Basic Syntax** — Statements, comments (`#`), semicolons, quotes for reserved characters/keywords, unquoted `key` behavior (including v0.10+ keyword-quoting rule for `label`/`style`).
4. **Object Identifiers and Labels** — Case-insensitive keys, `key: Label`, multi-line labels (`\n` and `|md ... |` / `|code ... |` brief intro), Burmese Unicode labels while keeping technical IDs in ASCII.
5. **Connections and Arrows** — `--`, `->`, `<-`, `<->`, edge labels, chaining, cycles, repeated connections, referencing by key (not label), indexed edges `(a -> b)[0]`, arrowhead shapes (`triangle`, `arrow`, `diamond`, `circle`, `box`, crow's foot `cf-*`, `cross`).
6. **Common Shapes** — Default `rectangle`, key catalog (`square`, `oval`, `circle`, `diamond`, `hexagon`, `cylinder`, `queue`, `cloud`, `person`, `page`, `document`, `stored_data`, `package`, `step`, `callout`, `parallelogram`, `c4-person`), 1:1 ratio behavior (`circle`, `square`).

**Intermediate**
7. **Containers and Nested Structures** — Dot notation, nested `{}` maps, container labels (shorthand vs. `label:`), cross-container connections, parent scope (`_`).
8. **Styling and Appearance** — `style.*` keywords (`opacity`, `stroke`, `fill`, `fill-pattern`, `stroke-width`, `stroke-dash`, `border-radius`, `shadow`, `3D`/`3d`, `multiple`, `double-border`, `font`, `font-size`, `font-color`, `animated`, `bold`/`italic`/`underline`, `text-transform`), root styles, quoting hex colors, reusable `classes:` (and precedence: inline > class > glob), brief `themes` note (IDs and v0.10+ names).
9. **Diagram Direction** — `direction: down | up | right | left` (default `down`), per-container direction overrides.
10. **Layout Engines** — Configuring via `vars.d2-config.layout-engine` (and CLI `--layout`):
    - **Dagre** (fast, hierarchical, unmaintained since 2018, curved multi-segment edges, container-edge shim, 1,024-object/edge cap).
    - **ELK** (active academic engine, `layered`/`force`/`stress`/`mrtree`/`radial`, `elk-*` options under `vars.d2-config.data`, orthogonal/polyline routing, 1,024-object/edge cap).
    - **TALA** (open-sourced and bundled in v0.9.0+, orthogonal architecture engine, supports `top`/`left` pinning, `near: <object-id>`, SQL column routing, grid routing around obstacles; tradeoff: non-linear runtime on large graphs, seed-based sensitivity).
    - Note on D2's newer unified `layout:` property (`orthogonal`, `hierarchical`, `grid`, `cycle`, `sequence`) and engine-comparison table (explicitly noting which features are engine-specific and ASCII export's ELK/TALA requirement).
11. **Icons and Images** — `icon: <url>` (and `https://icons.d2lang.com`), local paths in CLI only (`--allow-local-files` caveat), `shape: image` (`src`, `fit`, `position`), `icon.near`, and security/offline rendering warning for remote URLs.

**Advanced**
12. **SQL Tables and ERD** — `shape: sql-table` (noting hyphenated `sql-table` direction vs. `sql_table` compatibility), column types, constraints (`primary-key`/`PK`, `foreign-key`/`FK`, `unique`/`UNQ`, multi-constraint arrays, composite `shape.primary-key`), escaping reserved column names, column-to-column FK edges, TALA row-routing note.
13. **UML Class Diagrams** — `shape: class`, fields vs. methods (`(`), return types, visibility prefixes (`+`, `-`, escaped `\#`), class relationships and inheritance arrowheads.
14. **Sequence Diagrams** — Modern `layout: sequence` (`mirrored`, `numbered` modes, `actor-group`, `edge-group` + `branched: true`, spans, `shape: page` notes, `create`/`delete` lifetimes, waits, slanted/lost/parallel messages), plus migration note from legacy `shape: sequence_diagram`.
15. **Complex Software Architecture Examples** — Brief design patterns: combining containers + classes + themes + `vars.d2-config` + `near` titles/legends, multi-board composition concept (`layers`, `scenarios`, `steps` — overview only), and modular imports concept.
16. **Advanced D2 Syntax and Common Errors** — Globs (`*`, `**`, `&` filters, connection globs), variables (`vars:`), reserved keyword collisions (post-v0.10 unquoted `LABEL`/`STYLE`), unquoted `#` hex colors/comments, connecting to labels instead of keys, non-ASCII lookalike punctuation (`：` vs. `:`), unescaped `<br>` in Markdown blocks (use `<br/>`), expecting Dagre/ELK to honor TALA-only `top`/`left` or `near: <id>`.

**Part A.2 — Five Complete D2 Examples** *(each with source, statement-by-statement explanation, expected logical structure, and use case)*:
1. **Simple Process Diagram (QA Studio)** — Source Markdown & Translated Markdown review workflow (with selective Burmese Unicode labels alongside ASCII IDs).
2. **Software Architecture Diagram (QA Studio)** — QA Studio frontend (`Next.js` / `React` / `@uiw/react-md-editor`), unified parsing pipeline, validator, and *planned* diagram rendering boundary.
3. **Nested Application Infrastructure** — Multi-tier web application with nested containers, cross-container edges, parent `_` reference, and ELK/TALA layout notes.
4. **SQL Table / ERD (Hypothetical QA Application)** — Hypothetical relational schema (`documents`, `translations`, `validation_runs`, `validation_issues`) clearly labeled as *illustrative/hypothetical, not current QA Studio backend*.
5. **Sequence Diagram (QA Studio Validation Pipeline)** — User submits Source + Translated Markdown → UI → Parser → Structural Validator → Report (using `layout: sequence`, spans, branched `edge-group` for issues found vs. clean pass).

#### Part B — Mermaid Flowcharts (Secondary Language, Flowchart Only)
17. **Introduction & Basic Declarations** — `flowchart` (recommended) vs. `graph`; note on Mermaid v13.0.0 release (2026-12-16) and v12→v13 `curve`/`maxEdges`/plugin defaults; pointer to Mermaid Live Editor (`mermaid.live`).
18. **Directions** — `TB`/`TD`, `BT`, `RL`, `LR`.
19. **Nodes, Labels, and Common Shapes** — Default ID-only nodes, `A[Label]`, quoted Unicode labels (`"..."`), Markdown strings (``"`...`"``), classic shapes (rectangle, rounded, stadium, subroutine, cylinder, circle, double circle, asymmetric, rhombus, hexagon, parallelograms, trapezoids), brief note on v11.3+ named shapes `A@{ shape: ... }`.
20. **Connections, Arrows, and Edge Labels** — `-->`, `---`, `-.->`, `==>`, `~~~`, `--o`, `--x`, bidirectional (`<-->`, `o--o`, `x--x`), edge labels (`|label|` and `-- label -->`), chaining (`&`), minimum link length.
21. **Decision Nodes and Branches** — Diamond (`{Condition?}`), labeled Yes/No branches, loops/retries.
22. **Subgraphs and Comments** — `subgraph id [Title] ... end`, subgraph `direction` and the cross-boundary link limitation, `%%` standalone-line comments, basic `classDef` styling note (without relying on color alone).
23. **Common Mermaid Flowchart Syntax Errors** — Lowercase `end` node breaking syntax, `A---oB` / `A---xB` missing space, unquoted parentheses/brackets/Burmese punctuation in labels, expecting subgraph `direction` to hold with external links, using inline comments improperly. Security note: do **not** use `click ... callback` / `securityLevel: 'loose'`.
24. **Three Complete Mermaid Flowchart Examples** *(each with source, explanation, expected logical structure, and use case)*:
    1. **Linear Workflow** — Basic documentation publishing pipeline.
    2. **Decision-Based Workflow** — Automated check with retry/branch loop.
    3. **QA Studio Translation Review Workflow** — Loading Source/Translated Markdown, structural validation decision, Burmese label branch (`Review Issues` vs. `Complete`).

#### Part C — Comparison, Markdown Embedding, Security & References
25. **D2 vs. Mermaid Flowcharts Comparison** — Practical decision table (syntax style, strengths, layout control, learning curve, ecosystem embedding, ERD/UML/sequence coverage within D2 vs. Mermaid Flowcharts' simplicity) and "when to choose which" guidance without declaring one universally superior.
26. **Diagram Code Inside Markdown** — Representing `d2` and `mermaid` in fenced code blocks (including the exact starter snippets), clarifying the four separate layers:
    1. Diagram language syntax.
    2. Markdown parsing (`remark-parse` + `remark-gfm` only sees a `code` node with `lang: "d2"` or `"mermaid"`).
    3. Diagram rendering (**planned** in QA Studio, not active today).
    4. Structural validation (compares fence count, language identifier, and exact source text—does **not** parse diagram semantics).
27. **Security and Sanitization Considerations** — Why `rehype-sanitize` does **not** automatically sanitize SVG output from D2 or Mermaid; treating diagram source as untrusted; never enabling `securityLevel: 'loose'`, JS callbacks, raw HTML injection, unsafe SVG embedding (`innerHTML` without sanitization), or unrestricted local/private-network asset fetching (`--allow-local-files`, `--allow-private-network`).
28. **Quick Reference & References** — Compact D2 + Mermaid Flowchart cheat sheet and official documentation links.

---

## 6. Syntax Example Validation Plan

### 6.1 Available Execution Environment (Directly Tested)
A read-only environment probe confirmed the following binaries and Python packages in the current sandbox:
- **Available:** `Python 3.12.5`, `node` (`/usr/bin/node`), `npm` (`/usr/bin/npm`), Python `markdown`, Python `markdown_it` (`markdown-it-py`).
- **Unavailable:** `d2`, `pnpm`, `mmdc` / `mermaid`, `commonmark`, `cmarkgfm`, `yaml`, `bs4`. (Also no `remark-gfm` installed locally.)

### 6.2 Validation Matrix for the Authoring Phase

| Example Category | Planned Validation Method | Tool / Official Playground | What to Check |
|---|---|---|---|
| **CommonMark examples** (headings, lists, fences, quotes, links, images, escapes, HRs) | **Code Execution** (`markdown-it-py` CommonMark mode) + manual check vs. spec 0.31.2 | Local Python `markdown_it` + `https://spec.commonmark.org/dingus/` | Exact AST/HTML equivalence, unclosed fence detection, Setext vs. HR disambiguation. |
| **GFM extensions** (tables, alignment, task lists, strikethrough, autolinks, footnotes) | **Manual spec review** (no `remark-gfm` in sandbox unless run externally in repo/browser) | `remark-gfm` v4.0.1 docs / repo playground | Pipe escaping, delimiter rows, `singleTilde` behavior, footnote syntax, Burmese cell readability. |
| **D2 Beginner/Intermediate** (shapes, arrows, containers, styles, classes, direction, icons) | **Manual review against official docs** *(unexecuted in sandbox)* → recommend author/reviewer verify in Playground | `https://play.d2lang.com` (currently v0.10.0) or local D2 CLI v0.11.0+ | Quoted hex colors, reserved keyword quoting (`label`/`style`), Burmese Unicode label rendering, ASCII punctuation separators. |
| **D2 Advanced** (SQL Table/ERD, UML Class, Sequence Diagram `layout: sequence`, QA Studio architecture & workflow) | **Manual review** → **must verify in D2 Playground / CLI** | `https://play.d2lang.com` & D2 v0.10+/v0.11+ CLI (`d2 validate`, `--layout=dagre|elk|tala`) | Confirm `layout: sequence` works on `play.d2lang.com` v0.10.0 (vs. v0.11/v0.12 docs!), `primary-key`/`constraint` syntax, `\#` protected visibility escaping, `\|md` XML-valid `<br/>`, engine differences across Dagre/ELK/TALA. |
| **Mermaid Flowcharts** (linear, decision, QA Studio workflow, subgraphs, Burmese Unicode labels, error cases) | **Manual review** → **must verify in Mermaid Live Editor** | `https://mermaid.live` (v13.0.0) | Confirm classic + quoted Unicode labels render without overflow, lowercase `end` / `---o` error reproduction, subgraph `direction` limitation, `flowchart` vs. `graph`, zero `securityLevel: 'loose'` usage. |
| **Document-level structural QA** (both final `.md` files) | **Code Execution** (custom Python checker) | Local Python 3.12.5 | Balanced fenced code blocks, valid language tags, heading hierarchy (no skipped levels), duplicate headings, broken internal anchor links, mobile table column counts. |

---

## 7. Technical Uncertainties, Unsupported Features & Documentation Conflicts

### 7.1 Documentation Conflicts Discovered
1. **D2 default layout engine conflict:** D2's older `Dagre` tour page states *"Dagre is D2's default layout engine"* and claims MermaidJS *"exclusively uses Dagre for its flowcharts"*. Both conflict with newer official pages: D2's `Layouts` overview (tagged `AI DRAFT`) describes TALA orthogonal routing as default with `layout: auto`, and Mermaid's Flowchart docs state ELK is the default (in v12 docs context) while Mermaid v13's migration guide makes `@mermaid-js/layout-elk` an optional plugin falling back to built-in `'layered'`.
2. **D2 Sequence & SQL spelling transition:** Older D2 docs/homepage reference `shape: sequence_diagram` and `shape: sql_table`, whereas newer v0.10+/v0.12 docs recommend `layout: sequence` and hyphenated `shape: sql-table`, warning that `shape: sequence_diagram` uses legacy sequence rules and v1.0 plans to consolidate casing/hyphenation.
3. **D2 version drift & AI-drafted docs:** Releases stand at `v0.11.0`, `play.d2lang.com` runs `v0.10.0`, the CLI manual targets `v0.12.0`, and the `Layouts` and `ELK` pages explicitly display `AI DRAFT` / `generated by AI` notices. Authoring must cross-check `layout: sequence` and `layout: grid` compatibility against `v0.10.0` Playground behavior before publishing examples as universally supported.
4. **Mermaid v13 release vs. beta page lag:** GitHub published `mermaid@13.0.0` on Dec 16, 2026 and `mermaid.live` serves v13.0.0, yet the docs sidebar still retains a *"Try the Mermaid v13 beta"* page calling it a beta.
5. **GFM Spec vs. GitHub.com vs. `remark-gfm`:** Footnotes are missing from `0.29-gfm` yet enabled in `remark-gfm`. Single-tilde strikethrough is accepted by `remark-gfm` (`singleTilde: true` default) and GitHub.com, though `remark-gfm`'s README flags it as technically prohibited by the GFM spec. CommonMark is at `0.31.2` while published GFM HTML remains at `0.29-gfm`.

### 7.2 Unsupported / Out-of-Scope Features
- **In `markdown-syntax-guide.md`:** Raw HTML widgets, JSX/MDX, YAML frontmatter, GitHub Alerts (`> [!NOTE]`), LaTeX math, emoji shortcodes, `@mentions`, and `@uiw/react-md-editor` custom HTML comment directives (`<!--rehype:...-->`).
- **In `diagram-syntax-guide.md`:** Mermaid Sequence, Class, State, ER, Gantt, GitGraph, C4, Architecture, Block, Kanban, and all other non-Flowchart types; Mermaid JS `click` callbacks (`securityLevel: 'loose'`); D2 external `d2plugin-*` layout plugins (removed in v0.10.0); D2 server-side local file inclusion in untrusted web rendering.
- **In QA Studio (current baseline):** Rendering `d2` or `mermaid` code blocks, validating D2/Mermaid source syntax, and validating full Markdown prose semantics.

### 7.3 Technical Uncertainties
- Exact installed versions and configuration options of `remark-parse`, `remark-gfm` (e.g., whether `singleTilde: false` is set), `rehype-sanitize` (default vs. customized schema), and `@uiw/react-md-editor` in `d9p9m9h/qa-studio`.
- Which D2 version (`v0.10.0`, `v0.11.0`, or newer `@d2lang/d2`) and Mermaid major version (`v12` vs. `v13`) QA Studio will eventually adopt when diagram rendering is implemented—important for defaults (`shape: sequence_diagram` vs. `layout: sequence`; `mermaid` v13 `curve: rounded` and plugin requirements).
- Myanmar Unicode font shaping and glyph width behavior inside D2 SVGs (`@d2lang/d2` custom `.ttf` font embedding) and Mermaid v13 server/browser font stacks (Arimo/Arial defaults).
- Whether `d2lang/d2` v0.10.0 `play.d2lang.com` compiles every `layout: sequence` feature documented on the `v0.12.0`-aligned docs site.

---

## 8. Unverified Assumptions

The following items remain **unverified** and must be treated cautiously (or confirmed by inspecting the repo files directly) before final publication:
1. That `d9p9m9h/qa-studio`'s `package.json`, `pnpm-lock.yaml`, `app/*`, and `lib/validate/*` still match the exact baseline described in the system brief (root tree matches, internal file contents were inaccessible).
2. Whether `rehype-sanitize` is configured with unmodified `defaultSchema` or an extended schema (and whether `remark-rehype` overrides default English footnote headings or heading ID prefixes).
3. Whether `@uiw/react-markdown-preview` passes `rehype-raw` before `rehype-sanitize` in QA Studio's actual preview component.
4. Whether any D2 or Mermaid example authored in the next phase renders correctly with Myanmar Unicode combining characters in actual browser/WASM engines (no `d2` or `mermaid` binary is available in this sandbox).
5. The exact `v0.11.0` / `v0.12.0` changelog deltas for D2 beyond `v0.10.0` (only the `v0.10.0` release notes and `v0.12.0` CLI manual header were directly browsed).
6. How future QA Studio diagram rendering will sanitize SVG output or host worker/WASM assets (must be treated as **proposed/unconfirmed**).

---

## 9. Source References

- **QA Studio Repository:** `https://github.com/d9p9m9h/qa-studio` (root tree inspected; commit `2d02c5d00cf32961b7ade8d8d10b5b64aea448e9`)
- **CommonMark Spec v0.31.2:** `https://spec.commonmark.org/current/`
- **GitHub Flavored Markdown Spec v0.29-gfm:** `https://github.github.com/gfm/`
- **remark-gfm (v4.0.1):** `https://github.com/remarkjs/remark-gfm`
- **micromark-extension-gfm-footnote:** `https://github.com/micromark/micromark-extension-gfm-footnote` (footnotes vs. GFM spec)
- **rehype-sanitize (v6 line):** `https://github.com/rehypejs/rehype-sanitize`
- **@uiw/react-md-editor (v4.2.7):** `https://github.com/uiwjs/react-md-editor`
- **D2 Official Docs & Releases:**
  - Shapes (`https://d2lang.com/tour/shapes/`), Connections (`https://d2lang.com/tour/connections/`), Containers (`https://d2lang.com/tour/containers/`), Styles (`https://d2lang.com/tour/style/`), Classes (`https://d2lang.com/tour/classes/`), Positions (`https://d2lang.com/tour/positions/`)
  - Layouts (`https://d2lang.com/tour/layouts/`), Dagre, ELK, TALA announcement (2026-09-07)
  - SQL Tables (`https://d2lang.com/tour/sql-tables/`), UML Classes, Sequence Diagrams (`https://d2lang.com/tour/sequence-diagrams/`), Icons (`https://d2lang.com/tour/icons/`), Exports (`https://d2lang.com/tour/exports/`), Troubleshooting, CLI manual, `v0.10.0` release notes
  - D2 Playground: `https://play.d2lang.com` (v0.10.0 / d2.js 0.2.0)
  - D2.js package: `@d2lang/d2` (migrating from `@terrastruct/d2`)
- **Mermaid Official Docs & Releases:**
  - Flowcharts Syntax (`https://mermaid.js.org/syntax/flowchart.html`)
  - Install & JS API / `securityLevel`
  - Releases (`mermaid@13.0.0`, 2026-12-16) & Migrating from v12 to v13
  - Mermaid Live Editor: `https://mermaid.live` (v13.0.0)

---

## 10. Readiness Assessment for the Authoring Phase

**Status: READY WITH DOCUMENTED CAVEATS**

- **Ready to proceed immediately** with authoring both `markdown-syntax-guide.md` and `diagram-syntax-guide.md` based on verified current official specifications (CommonMark 0.31.2, GFM 0.29-gfm + `remark-gfm` 4.0.1, D2 v0.10–v0.11, and Mermaid v13.0.0 Flowcharts).
- **Recommended actions to close the remaining verification gaps (optional before authoring, or during review):**
  1. **Share key QA Studio files** (specifically `package.json`, the `lib/validate/*` files, and the Markdown editor/preview component) so compatibility tables reflect exact source code rather than the baseline brief.
  2. **Confirm target D2 diagram syntax convention:** Document modern `layout: sequence` and hyphenated `shape: sql-table` with brief legacy compatibility notes (`shape: sequence_diagram`, `shape: sql_table`), or standardize on `v0.10.0` Playground-compatible syntax only.
  3. **Post-authoring external verification:** After the drafts are produced, validate all D2 examples in `play.d2lang.com` (or local D2 CLI) and all Mermaid Flowchart examples in `mermaid.live`, because neither compiler is installed in this sandbox.

*No application code, documentation deliverables, GitHub repositories, Notion pages, or dependencies were modified during this research and planning phase.*