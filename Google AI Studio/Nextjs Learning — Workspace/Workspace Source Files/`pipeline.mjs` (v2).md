Batch 2 (**Chapter 08 – 15**) ဖိုင် ၈ ခုလုံးကို Official `nextjs.org/learn` စာမျက်နှာတွေနဲ့ တိုက်စစ်ပြီးပါပြီ။

သတင်းကောင်းကတော့ **Chapter 08 ကနေ 15 အထိ ၈ ဖိုင်လုံး Code block တွေ ၁ ကြောင်းတည်း ပြုတ်ကျတာ လုံးဝ မရှိဘဲ မူရင်းအတိုင်း ပြည့်စုံမှန်ကန်နေပါတယ်!**

---

### Batch 2 (Chapter 08 – 15) Validation ရလဒ် အကျဉ်း

| ဖိုင် | အခြေအနေ | တွေ့ရှိချက် |
| :--- | :--- | :--- |
| **08 Static and Dynamic Rendering.md** | ✅ မှန် | Code block၊ Quiz ၂ ခု၊ Link အားလုံး မူရင်းအတိုင်း မှန် |
| **09 Streaming.md** | ✅ မှန် | Code block ၈ ခု၊ Solution toggle၊ Quiz ၂ ခု အားလုံး မှန် |
| **10 Adding Search and Pagination.md** | ✅ မှန် | Code block ၁၅ ခုလုံး မှန် (နောက်ဆုံး `search.tsx` snippet `, 300);` မှာ အပိတ် `}` မပါတာက Vercel မူရင်းအတိုင်းပါ) |
| **11 Mutating Data.md** | ✅ မှန် | Code block ၁၈ ခု၊ `H4 (####)` heading တွေ၊ Quiz အားလုံး မှန် |
| **12  Handling Errors.md** | ✅ မှန် | Code block ၇ ခု၊ Solution toggle ၂ ခု၊ Quiz အားလုံး မှန် *(ဖိုင်နာမည်မှာ `12  ` space ၂ ခု ပါနေတာပဲ ရှိပါတယ်)* |
| **13 Improving Accessibility.md** | ✅ မှန် | Code block ၁၆ ခု၊ Solution toggle အားလုံး မှန် *(မူရင်း Vercel ကိုယ်တိုင်က `# Practice: Adding aria labels` ကို H2 မဟုတ်ဘဲ H1 `#` အဖြစ် ရေးထားတာ တွေ့ရ)* |
| **14 Adding Authentication.md** | ✅ မှန် | Code block ၁၅ ခု (regex ပါတဲ့ `proxy.ts` အပါအဝင်)၊ Quiz အားလုံး မှန် |
| **15 Adding Metadata.md** | ✅ မှန် | Code block ၁၀ ခု (HTML `<title>`, `<meta>`, `<link>` block တွေအပါအဝင်) အားလုံး မှန် |

*(မှတ်ချက် — `01` ကနေ `15` အထိ ဖိုင် ၁၅ ခုလုံးမှာ `[FOLD-MISSING: ...]` marker တစ်ခုမှ မပါဝင်တော့ဘဲ Solution toggle အားလုံး `` **`[SOLUTION-START]`** `` / `` **`[SOLUTION-END]`** `` နဲ့ အပြည့်အစုံ ပါဝင်နေတာ တွေ့ရပါတယ်။)*

---

### ဖိုင် ၁၅ ခုလုံးအတွက် နောက်ဆုံး Update လုပ်ထားသော `pipeline.mjs` (v2)

ဖိုင် ၁၅ ခုလုံးကို စစ်ကြည့်လို့ တွေ့ရတဲ့ Real-world Edge Cases ၆ ခုလုံးကို ဖြည့်စွက်ပြီး `pipeline.mjs` ကို အပြီးသတ် Update လုပ်ပေးလိုက်ပါတယ်:

1. **Auto-detect Metadata**: ဖိုင်ထိပ်က `[Chapter 7](https://...)` နဲ့ `# Title` ကို အလိုအလျောက် ဖတ်ယူပေးလို့ CLI မှာ `--chapter`, `--title`, `--source` တွေ ကိုယ်တိုင် ရိုက်ထည့်နေစရာ မလိုတော့ပါဘူး (Duplicate link မဖြစ်အောင် Prompt ထဲက ထိပ်ဆုံး `[Chapter N]` ကြောင်းကိုလည်း ရှင်းထုတ်ပေးပါတယ်)။
2. **Backticked Solution Markers**: `` **`[SOLUTION-START]`** `` နဲ့ `` **`[SOLUTION-END]`** `` ပုံစံအစစ်ကို တိုက်ရိုက်သိအောင် ပြင်ထားပါတယ်။
3. **Empty-alt Decorative Images**: `![](...logo-next-dark...svg)` တွေအတွက် alt ဗလာဖြစ်နေရင် false warning မပေးတော့ပါ။
4. **PascalCase Component Tag**: Prose ထဲက `<Link>`, `<Suspense>`, `<Card>` တို့ကို HTML tag error အဖြစ် မှားမဖမ်းဘဲ lowercase HTML tag (`<div>`, `<span>` စသည်) ကိုသာ စစ်ပေးပါမယ်။
5. **Ch 13 Mid-doc H1 & Curly Quotes**: Ch 13 ထဲက `# Practice: Adding aria labels` (H1) ကို `inject-teach` မှာ မကျော်သွားအောင်နဲ့ `It’s` (curly) vs `It's` (straight) + `**\`<RevenueChart/>\`**` heading တွေကို normalize လုပ်ပြီး တိုက်စစ်နိုင်အောင် ပြင်ထားပါတယ်။
6. **Glossary Check အမှန်အကန် အလုပ်လုပ်ခြင်း**: `--glossary _glossary.md` ထည့်ပေးရင် `part-k.md` / `preprocessed.md` နဲ့ တိုက်စစ်ပြီး `KEEP` ဝေါဟာရနဲ့ `Fixed phrases` တွေကို စစ်ပေးပါမယ်။ (Chapter 10, 11, 13 လို အရှည်ကြီးတွေ ၂ ပိုင်းလောက် ကွဲသွားအောင် `--max-chars` default ကို `10000` ထားပေးထားပါတယ်။)

```javascript
#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

// ============================================================================
// CLI Argument Parser & Basic Helpers
// ============================================================================

function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        if (flags[key] !== undefined) {
          flags[key] = Array.isArray(flags[key]) ? [...flags[key], next] : [flags[key], next];
        } else {
          flags[key] = next;
        }
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positionals.push(arg);
    }
  }
  return { command: positionals[0], inputs: positionals.slice(1), flags };
}

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function readUtf8(filePath) {
  return normalizeNewlines(fs.readFileSync(filePath, "utf8"));
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeHeadingForCompare(s) {
  return s
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\*\*(`[^`]+`)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

// ============================================================================
// Frontmatter & Fence Helpers
// ============================================================================

function extractYamlFrontmatter(text) {
  const lines = text.split("\n");
  if (lines[0]?.trim() !== "---") {
    return { frontmatter: null, fields: {}, body: text, bodyStartLine: 0 };
  }
  let endLine = -1;
  for (let i = 1; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t === "---" || t === "...") {
      endLine = i;
      break;
    }
  }
  if (endLine === -1) {
    return { frontmatter: null, fields: {}, body: text, bodyStartLine: 0 };
  }
  const fmLines = lines.slice(1, endLine);
  const fields = {};
  for (const line of fmLines) {
    const m = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (m) {
      fields[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  return {
    frontmatter: lines.slice(0, endLine + 1).join("\n"),
    fields,
    body: lines.slice(endLine + 1).join("\n").replace(/^\n+/, ""),
    bodyStartLine: endLine + 1,
  };
}

function unwrapOuterMarkdownFence(raw) {
  const trimmed = raw.replace(/^\n+|\n+$/g, "");
  const lines = trimmed.split("\n");
  if (lines.length < 2) {
    return { content: raw, wasFenced: false, outsideText: false, openFence: null };
  }
  const openMatch = lines[0].match(/^(`{4,})(?:\s*markdown|\s*md)?\s*$/i);
  if (!openMatch) {
    const firstFenceIdx = lines.findIndex((l) => /^`{4,}(?:\s*markdown|\s*md)?\s*$/i.test(l));
    if (firstFenceIdx > 0) {
      const len = lines[firstFenceIdx].match(/^(`{4,})/)[1].length;
      let closeIdx = -1;
      for (let i = lines.length - 1; i > firstFenceIdx; i--) {
        const cm = lines[i].match(/^(`{4,})\s*$/);
        if (cm && cm[1].length >= len) {
          closeIdx = i;
          break;
        }
      }
      if (closeIdx !== -1) {
        return {
          content: lines.slice(firstFenceIdx + 1, closeIdx).join("\n"),
          wasFenced: true,
          outsideText: true,
          openFence: lines[firstFenceIdx],
        };
      }
    }
    return { content: raw, wasFenced: false, outsideText: false, openFence: null };
  }

  const fenceLen = openMatch[1].length;
  let closeIdx = -1;
  for (let i = lines.length - 1; i >= 1; i--) {
    const cm = lines[i].match(/^(`{4,})\s*$/);
    if (cm && cm[1].length >= fenceLen) {
      closeIdx = i;
      break;
    }
  }
  if (closeIdx === -1) {
    return {
      content: lines.slice(1).join("\n"),
      wasFenced: true,
      outsideText: false,
      unclosedFence: true,
      openFence: lines[0],
    };
  }
  const trailing = lines.slice(closeIdx + 1).join("\n").trim();
  return {
    content: lines.slice(1, closeIdx).join("\n"),
    wasFenced: true,
    outsideText: trailing.length > 0,
    unclosedFence: false,
    openFence: lines[0],
  };
}

// ============================================================================
// Core Markdown Scanner (Fenced Code Blocks, Inline Code, Images, Links, Headings)
// ============================================================================

function splitSegmentsByCodeBlocks(text) {
  const lines = text.split("\n");
  const segments = [];
  let textBuf = [];
  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;
  let fenceInfo = "";
  let codeBuf = [];
  let codeStartLine = 0;

  const flushText = (endLine) => {
    if (textBuf.length > 0) {
      segments.push({
        type: "text",
        raw: textBuf.join("\n"),
        startLine: endLine - textBuf.length,
      });
      textBuf = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!inFence) {
      const m = line.match(/^([ \t]*(?:>\s*)*)(`{3,}|~{3,})(.*)$/);
      if (m) {
        const fence = m[2];
        const info = m[3];
        if (!(fence[0] === "`" && info.includes("`"))) {
          flushText(i);
          inFence = true;
          fenceChar = fence[0];
          fenceLen = fence.length;
          fenceInfo = info.trim();
          codeBuf = [line];
          codeStartLine = i;
          continue;
        }
      }
      textBuf.push(line);
    } else {
      codeBuf.push(line);
      const cm = line.match(/^([ \t]*(?:>\s*)*)(`{3,}|~{3,})[ \t]*$/);
      if (cm && cm[2][0] === fenceChar && cm[2].length >= fenceLen) {
        segments.push({
          type: "code",
          raw: codeBuf.join("\n"),
          info: fenceInfo,
          startLine: codeStartLine,
          endLine: i,
        });
        inFence = false;
        fenceChar = "";
        fenceLen = 0;
        fenceInfo = "";
        codeBuf = [];
      }
    }
  }

  if (inFence && codeBuf.length > 0) {
    segments.push({
      type: "code",
      raw: codeBuf.join("\n"),
      info: fenceInfo,
      startLine: codeStartLine,
      endLine: lines.length - 1,
      unclosed: true,
    });
  }
  flushText(lines.length);
  return segments;
}

function parseBracketAndParen(str, bracketStart) {
  let j = bracketStart + 1;
  let bracketDepth = 1;
  while (j < str.length && bracketDepth > 0) {
    if (str[j] === "\\" && j + 1 < str.length) {
      j += 2;
      continue;
    }
    if (str[j] === "`") {
      let tickLen = 0;
      while (str[j + tickLen] === "`") tickLen++;
      let s = j + tickLen;
      let found = false;
      while (s < str.length) {
        if (str[s] === "`") {
          let run = 0;
          while (str[s + run] === "`") run++;
          if (run === tickLen) {
            j = s + run;
            found = true;
            break;
          }
          s += run;
        } else {
          s++;
        }
      }
      if (!found) j += tickLen;
      continue;
    }
    if (str[j] === "[") bracketDepth++;
    else if (str[j] === "]") bracketDepth--;
    if (bracketDepth > 0) j++;
  }
  if (bracketDepth !== 0 || str[j + 1] !== "(") return null;

  let k = j + 2;
  let parenDepth = 1;
  let inQuote = null;
  let inAngle = false;
  while (k < str.length && parenDepth > 0) {
    if (str[k] === "\\" && k + 1 < str.length) {
      k += 2;
      continue;
    }
    if (str[k] === "\n" && str[k + 1] === "\n") return null;
    if (inQuote) {
      if (str[k] === inQuote) inQuote = null;
      k++;
      continue;
    }
    if (inAngle) {
      if (str[k] === ">") inAngle = false;
      k++;
      continue;
    }
    if (str[k] === "<") {
      inAngle = true;
    } else if (str[k] === '"' || str[k] === "'") {
      inQuote = str[k];
    } else if (str[k] === "(") {
      parenDepth++;
    } else if (str[k] === ")") {
      parenDepth--;
      if (parenDepth === 0) break;
    }
    k++;
  }
  if (parenDepth !== 0) return null;

  return {
    label: str.slice(bracketStart + 1, j),
    dest: str.slice(j + 2, k),
    endIndex: k + 1,
  };
}

function extractUrlFromDest(dest) {
  const trimmed = dest.trim();
  if (trimmed.startsWith("<")) {
    const end = trimmed.indexOf(">");
    if (end !== -1) return trimmed.slice(1, end).trim();
  }
  const m = trimmed.match(/^(\S+)/);
  return m ? m[1] : trimmed;
}

function scanInlineConstructs(textChunk, options = {}) {
  const { replaceImages = false, imgCounterStart = 0 } = options;
  let i = 0;
  let out = "";
  let imgCount = imgCounterStart;
  const images = [];
  const inlineCodes = [];
  const links = [];

  while (i < textChunk.length) {
    const ch = textChunk[i];

    if (ch === "\\" && i + 1 < textChunk.length) {
      out += ch + textChunk[i + 1];
      i += 2;
      continue;
    }

    if (ch === "`") {
      let tickLen = 0;
      while (i + tickLen < textChunk.length && textChunk[i + tickLen] === "`") {
        tickLen++;
      }
      let search = i + tickLen;
      let closeIdx = -1;
      while (search < textChunk.length) {
        if (textChunk[search] === "`") {
          let run = 0;
          while (search + run < textChunk.length && textChunk[search + run] === "`") {
            run++;
          }
          if (run === tickLen) {
            closeIdx = search;
            break;
          }
          search += run;
        } else {
          search++;
        }
      }
      if (closeIdx !== -1) {
        const full = textChunk.slice(i, closeIdx + tickLen);
        const inner = textChunk.slice(i + tickLen, closeIdx);
        inlineCodes.push(inner.trim());
        out += full;
        i = closeIdx + tickLen;
        continue;
      }
      out += textChunk.slice(i, i + tickLen);
      i += tickLen;
      continue;
    }

    if (ch === "!" && textChunk[i + 1] === "[") {
      const parsed = parseBracketAndParen(textChunk, i + 1);
      if (parsed) {
        imgCount++;
        const singleLineAlt = parsed.label.replace(/\s*\n\s*/g, " ");
        const placeholder = `@@IMG_${imgCount}|alt=${singleLineAlt}@@`;
        images.push({
          id: imgCount,
          placeholder,
          alt: singleLineAlt,
          rawAlt: parsed.label,
          dest: parsed.dest,
          raw: textChunk.slice(i, parsed.endIndex),
        });
        out += replaceImages ? placeholder : textChunk.slice(i, parsed.endIndex);
        i = parsed.endIndex;
        continue;
      }
    }

    if (ch === "[") {
      const parsed = parseBracketAndParen(textChunk, i);
      if (parsed) {
        const url = extractUrlFromDest(parsed.dest);
        links.push({
          label: parsed.label,
          dest: parsed.dest,
          url,
          raw: textChunk.slice(i, parsed.endIndex),
        });
        out += textChunk.slice(i, parsed.endIndex);
        i = parsed.endIndex;
        continue;
      }
    }

    out += ch;
    i++;
  }

  return { text: out, images, inlineCodes, links, imgCount };
}

function stripTrailingEmptyHeadingLink(headingText) {
  return headingText.replace(/\s*\[\]\([^)]*\)\s*$/, "").trim();
}

function extractHeadingsFromText(text) {
  const segments = splitSegmentsByCodeBlocks(text);
  const headings = [];
  for (const seg of segments) {
    if (seg.type !== "text") continue;
    const lines = seg.raw.split("\n");
    for (let idx = 0; idx < lines.length; idx++) {
      const m = lines[idx].match(/^(#{1,6})\s+(.+?)\s*$/);
      if (m) {
        headings.push({
          level: m[1].length,
          rawLine: lines[idx],
          text: stripTrailingEmptyHeadingLink(m[2].replace(/\s+#+\s*$/, "")),
          hasEmptyLink: /\s*\[\]\([^)]*\)\s*$/.test(m[2]),
          line: seg.startLine + idx,
        });
      }
    }
  }
  return headings;
}

function extractEnglishHeadingFromTranslated(headingText) {
  const trimmed = headingText.trim();
  if (!trimmed.endsWith(")")) return null;
  const backtickRanges = [];
  let f = 0;
  while (f < trimmed.length) {
    if (trimmed[f] === "`") {
      let tickLen = 0;
      while (trimmed[f + tickLen] === "`") tickLen++;
      let s = f + tickLen;
      let closed = false;
      while (s < trimmed.length) {
        if (trimmed[s] === "`") {
          let run = 0;
          while (trimmed[s + run] === "`") run++;
          if (run === tickLen) {
            backtickRanges.push([f, s + run - 1]);
            f = s + run;
            closed = true;
            break;
          }
          s += run;
        } else {
          s++;
        }
      }
      if (!closed) f += tickLen;
    } else {
      f++;
    }
  }
  const inBacktick = (pos) => backtickRanges.some(([a, b]) => pos >= a && pos <= b);

  let i = trimmed.length - 1;
  let depth = 0;
  while (i >= 0) {
    if (!inBacktick(i)) {
      if (trimmed[i] === ")") depth++;
      else if (trimmed[i] === "(") {
        depth--;
        if (depth === 0) {
          return trimmed.slice(i + 1, trimmed.length - 1).trim();
        }
      }
    }
    i--;
  }
  return null;
}

const SOLUTION_START_RE = /^\*\*`?\[SOLUTION-START\]`?\*\*$/;
const SOLUTION_END_RE = /^\*\*`?\[SOLUTION-END\]`?\*\*$/;

function extractSpecialMarkers(text) {
  const segments = splitSegmentsByCodeBlocks(text);
  const markers = {
    solutionStart: 0,
    solutionEnd: 0,
    foldMissing: [],
  };
  for (const seg of segments) {
    if (seg.type !== "text") continue;
    for (const line of seg.raw.split("\n")) {
      const t = line.trim();
      if (SOLUTION_START_RE.test(t)) markers.solutionStart++;
      if (SOLUTION_END_RE.test(t)) markers.solutionEnd++;
      const fm = line.match(/\[FOLD-MISSING:[^\]]*\]/g);
      if (fm) markers.foldMissing.push(...fm);
    }
  }
  return markers;
}

function extractTokensAndUrlsFromNonCode(text, { stripEmptyHeadingLinks = false } = {}) {
  const segments = splitSegmentsByCodeBlocks(text);
  const inlineCodes = [];
  const urls = [];
  for (const seg of segments) {
    if (seg.type !== "text") continue;
    const chunk = seg.raw
      .split("\n")
      .filter((l) => {
        const t = l.trim();
        return !SOLUTION_START_RE.test(t) && !SOLUTION_END_RE.test(t);
      })
      .map((l) =>
        stripEmptyHeadingLinks && /^#{1,6}\s+/.test(l)
          ? l.replace(/\s*\[\]\([^)]*\)\s*$/, "")
          : l
      )
      .join("\n");
    const res = scanInlineConstructs(chunk, { replaceImages: false });
    inlineCodes.push(...res.inlineCodes);
    for (const lk of res.links) {
      urls.push(lk.url);
    }
  }
  return { inlineCodes, urls };
}

function analyzePreprocessedChunk(chunkText) {
  const codePlaceholders = [];
  for (const m of chunkText.matchAll(/@@CODE_(\d+)@@/g)) {
    codePlaceholders.push(Number(m[1]));
  }
  const imgPlaceholders = [];
  for (const m of chunkText.matchAll(/@@IMG_(\d+)\|alt=(.*?)@@/g)) {
    imgPlaceholders.push({ id: Number(m[1]), alt: m[2] });
  }
  const headings = extractHeadingsFromText(chunkText);
  const markers = extractSpecialMarkers(chunkText);
  const { inlineCodes, urls } = extractTokensAndUrlsFromNonCode(chunkText, {
    stripEmptyHeadingLinks: true,
  });
  return {
    codePlaceholders,
    imgPlaceholders,
    headings,
    markers,
    inlineCodes,
    urls,
  };
}

// ============================================================================
// Splitting into Parts (by H2 Boundaries)
// ============================================================================

function splitBodyIntoH2Sections(bodyText) {
  const segments = splitSegmentsByCodeBlocks(bodyText);
  const lines = bodyText.split("\n");
  const codeLineSet = new Set();
  for (const seg of segments) {
    if (seg.type === "code") {
      for (let l = seg.startLine; l <= seg.endLine; l++) codeLineSet.add(l);
    }
  }

  const sections = [];
  let buf = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!codeLineSet.has(i) && /^##\s+/.test(line) && buf.length > 0) {
      sections.push(buf.join("\n").replace(/\n+$/, ""));
      buf = [line];
    } else {
      buf.push(line);
    }
  }
  if (buf.length > 0) {
    sections.push(buf.join("\n").replace(/\n+$/, ""));
  }
  return sections.filter((s) => s.trim().length > 0);
}

function packSectionsIntoParts(sections, maxChars) {
  if (!maxChars || maxChars <= 0) {
    return [sections.join("\n\n")];
  }
  const parts = [];
  let current = [];
  let currentLen = 0;

  for (const sec of sections) {
    const addLen = sec.length + (current.length > 0 ? 2 : 0);
    if (current.length > 0 && currentLen + addLen > maxChars) {
      parts.push(current.join("\n\n"));
      current = [sec];
      currentLen = sec.length;
    } else {
      current.push(sec);
      currentLen += addLen;
    }
  }
  if (current.length > 0) {
    parts.push(current.join("\n\n"));
  }
  return parts;
}

// ============================================================================
// Glossary Parser
// ============================================================================

function parseGlossary(glossaryPath) {
  if (!glossaryPath || !fs.existsSync(glossaryPath)) return null;
  const raw = readUtf8(glossaryPath);
  const { body } = extractYamlFrontmatter(raw);
  const lines = body.split("\n");
  let mode = null;
  const terms = [];
  const fixedPhrases = [];

  for (const line of lines) {
    if (/^##\s+ဝေါဟာရ/.test(line)) {
      mode = "terms";
      continue;
    }
    if (/^##\s+Fixed phrases/i.test(line)) {
      mode = "phrases";
      continue;
    }
    if (/^##\s+/.test(line)) {
      mode = null;
      continue;
    }
    if (!line.trim().startsWith("|")) continue;
    const cols = line
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (cols.length === 0 || cols.every((c) => /^[-:\s]+$/.test(c))) continue;
    if (cols[0] === "English") continue;

    if (mode === "terms" && cols.length >= 5) {
      terms.push({
        english: cols[0],
        decision: cols[1].toUpperCase(),
        myanmar: cols[2],
        note: cols[3],
        status: cols[4],
      });
    } else if (mode === "phrases" && cols.length >= 3) {
      fixedPhrases.push({
        english: cols[0],
        myanmar: cols[1],
        status: cols[2],
      });
    }
  }
  return { terms, fixedPhrases };
}

// ============================================================================
// Myanmar / Style / Mermaid Validators
// ============================================================================

function stripInlineCode(line) {
  let i = 0;
  let out = "";
  while (i < line.length) {
    if (line[i] === "\\" && i + 1 < line.length) {
      out += line[i] + line[i + 1];
      i += 2;
      continue;
    }
    if (line[i] === "`") {
      let tickLen = 0;
      while (line[i + tickLen] === "`") tickLen++;
      let s = i + tickLen;
      let found = -1;
      while (s < line.length) {
        if (line[s] === "`") {
          let run = 0;
          while (line[s + run] === "`") run++;
          if (run === tickLen) {
            found = s;
            break;
          }
          s += run;
        } else {
          s++;
        }
      }
      if (found !== -1) {
        out += " ";
        i = found + tickLen;
        continue;
      }
      out += line.slice(i, i + tickLen);
      i += tickLen;
      continue;
    }
    out += line[i++];
  }
  return out;
}

function validateMyanmarAndObsidianSyntax(text, { allowMermaid = false } = {}) {
  const errors = [];
  const warnings = [];
  const segments = splitSegmentsByCodeBlocks(text);

  for (const seg of segments) {
    if (seg.type === "code") {
      if (seg.info === "mermaid" && allowMermaid) {
        const mermaidRes = validateMermaidBlock(seg.raw, seg.startLine + 1);
        errors.push(...mermaidRes.errors);
        warnings.push(...mermaidRes.warnings);
      }
      continue;
    }

    const lines = seg.raw.split("\n");
    for (let idx = 0; idx < lines.length; idx++) {
      const line = lines[idx];
      const lineNo = seg.startLine + idx + 1;

      const noComments = line.replace(/<!--[\s\S]*?-->/g, "");
      const noInlineCode = stripInlineCode(noComments);

      // 1. Zawgyi encoding detection
      if (/(?<![\u1000-\u102A\u103B-\u103E\u103F])\u1031/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Zawgyi encoding detected (leading U+1031 'ေ' before consonant).`);
      }
      if (/\u1039(?![\u1000-\u1021])/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Zawgyi encoding detected (U+1039 killer without stacked consonant).`);
      }
      if (/[\u1033\u1034\u1060-\u1097]/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Zawgyi-only codepoint detected (U+1033/1034 or U+1060..1097).`);
      }

      // 2. Myanmar digits (0-9 only)
      if (/[\u1040-\u1049]/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Myanmar digits (၀-၉) found; use Arabic digits (0-9).`);
      }

      // 3. Literary endings "-သည် / -၏" at clause boundaries
      if (/[\u1000-\u104F](?:သည်|၏)(?=[။၊]|\s*$)/.test(noInlineCode)) {
        warnings.push(`Line ${lineNo}: Literary ending ("-သည်" / "-၏") found; use conversational "-ပါတယ်/-တယ်".`);
      }

      // 4. Lowercase HTML tags (ignore autolinks and PascalCase React components like <Link>, <Suspense>)
      const noAutolinks = noInlineCode.replace(/<https?:\/\/[^>\s]+>|<mailto:[^>\s]+>/gi, "");
      for (const hm of noAutolinks.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9-]*)(?:\s[^<>]*)?\/?>/g)) {
        if (!/^[A-Z]/.test(hm[1])) {
          errors.push(`Line ${lineNo}: HTML tag "${hm[0]}" found; only Obsidian markdown/callouts allowed.`);
        }
      }

      // 5. Emojis (only 📘 and 🧪 specified)
      const emojiMatches = noInlineCode.match(/\p{Extended_Pictographic}/gu) || [];
      for (const em of emojiMatches) {
        if (em !== "📘" && em !== "🧪") {
          warnings.push(`Line ${lineNo}: Unexpected emoji "${em}" found (only 📘 and 🧪 are specified).`);
        }
      }
    }
  }

  return { errors, warnings };
}

function validateMermaidBlock(rawBlock, startLine) {
  const errors = [];
  const warnings = [];
  const innerLines = rawBlock
    .split("\n")
    .slice(1, -1)
    .map((l) => l.replace(/^\s*>\s?/, "").trim())
    .filter((l) => l.length > 0 && !l.startsWith("%%"));

  if (innerLines.length === 0) {
    errors.push(`Line ${startLine}: Empty mermaid block.`);
    return { errors, warnings };
  }

  const header = innerLines[0];
  if (!/^(flowchart|sequenceDiagram)\b/.test(header)) {
    errors.push(`Line ${startLine}: Mermaid diagram must be "flowchart" or "sequenceDiagram" (got "${header}").`);
    return { errors, warnings };
  }

  if (header.startsWith("flowchart")) {
    const nodeIds = new Set();
    for (let i = 1; i < innerLines.length; i++) {
      const l = innerLines[i];
      if (/^(subgraph|end|direction|classDef|class|style|linkStyle|click)\b/.test(l)) continue;

      const bracketRe = /\b([A-Za-z0-9_]+)\s*(\[\[|\[\(|\(\[|\(\(|\{\{|\(|\[|\{)([^\n]*?)(\]\]|\)\]|\]\)|\)\)|\}\}|\)|\]|\})/g;
      let m;
      while ((m = bracketRe.exec(l)) !== null) {
        nodeIds.add(m[1]);
        const label = m[3].trim();
        if (label.length > 0 && !(label.startsWith('"') && label.endsWith('"'))) {
          warnings.push(`Line ${startLine + i}: Mermaid label [${label}] should be wrapped in double quotes.`);
        }
      }
      const stripped = l.replace(/"[^"]*"/g, "").replace(/\|[^|]*\|/g, " ");
      for (const idMatch of stripped.matchAll(/\b([A-Za-z][A-Za-z0-9_]*)\b/g)) {
        nodeIds.add(idMatch[1]);
      }
    }
    if (nodeIds.size >= 8) {
      warnings.push(`Line ${startLine}: Mermaid flowchart has ${nodeIds.size} nodes (rule recommends < 8 nodes).`);
    }
  } else if (header.startsWith("sequenceDiagram")) {
    const actors = new Set();
    for (let i = 1; i < innerLines.length; i++) {
      const l = innerLines[i];
      const pm = l.match(/^(?:participant|actor)\s+([A-Za-z0-9_]+)/);
      if (pm) actors.add(pm[1]);
      const mm = l.match(/^([A-Za-z0-9_]+)\s*[-.=x)+><]+\s*([A-Za-z0-9_]+)\s*:/);
      if (mm) {
        actors.add(mm[1]);
        actors.add(mm[2]);
      }
    }
    if (actors.size >= 8) {
      warnings.push(`Line ${startLine}: Mermaid sequenceDiagram has ${actors.size} participants (rule recommends < 8).`);
    }
  }

  return { errors, warnings };
}

// ============================================================================
// Command 1: preprocess
// ============================================================================

function detectTopChapterMeta(body, sourcePath) {
  const lines = body.split("\n");
  let detectedChapter = null;
  let detectedSource = null;
  let stripLineIdx = -1;

  for (let i = 0; i < Math.min(lines.length, 10); i++) {
    const t = lines[i].trim();
    if (!t) continue;
    if (/^#\s+/.test(t)) break;
    const cm = t.match(/^\[Chapter\s+(\d+)\]\(([^)]+)\)$/i);
    if (cm) {
      detectedChapter = cm[1].padStart(2, "0");
      detectedSource = cm[2].trim();
      stripLineIdx = i;
      break;
    }
  }

  if (!detectedChapter) {
    const fm = path.basename(sourcePath).match(/^(\d{1,2})\b/);
    if (fm) detectedChapter = fm[1].padStart(2, "0");
  }

  let cleanedBody = body;
  if (stripLineIdx !== -1) {
    lines.splice(stripLineIdx, 1);
    cleanedBody = lines.join("\n").replace(/^\n+/, "");
  }

  return { detectedChapter, detectedSource, cleanedBody };
}

function cmdPreprocess(inputs, flags) {
  if (inputs.length < 1) {
    console.error("Usage: node pipeline.mjs preprocess <source.md> --out <dir> [--chapter 07] [--title \"...\"] [--source \"https://...\"] [--max-chars 10000]");
    process.exit(1);
  }
  const sourcePath = inputs[0];
  const baseName = path.basename(sourcePath, path.extname(sourcePath));
  const outDir = flags.out || path.join(path.dirname(sourcePath), `${baseName}_prep`);
  const maxChars = flags["max-chars"] !== undefined ? Number(flags["max-chars"]) : 10000;

  const rawSource = readUtf8(sourcePath);
  const { fields, body: rawBody } = extractYamlFrontmatter(rawSource);
  const { detectedChapter, detectedSource, cleanedBody } = detectTopChapterMeta(rawBody, sourcePath);

  const rawHeadings = extractHeadingsFromText(cleanedBody);
  const firstH1 = rawHeadings.find((h) => h.level === 1);

  const chapter = String(flags.chapter || fields.chapter || detectedChapter || "01");
  const title = String(flags.title || fields.title || (firstH1 ? firstH1.text : baseName));
  const sourceUrl = String(flags.source || fields.source || detectedSource || "https://nextjs.org/learn/dashboard-app");

  const segments = splitSegmentsByCodeBlocks(cleanedBody);
  const codeBlocks = [];
  const images = [];
  let imgCounter = 0;
  const preprocessedChunks = [];

  for (const seg of segments) {
    if (seg.type === "code") {
      if (seg.unclosed) {
        console.warn(`[WARN] Source has unclosed code block starting at line ${seg.startLine + 1}`);
      }
      const id = codeBlocks.length + 1;
      const placeholder = `@@CODE_${id}@@`;
      codeBlocks.push({
        id,
        placeholder,
        info: seg.info,
        raw: seg.raw,
      });
      preprocessedChunks.push(placeholder);
    } else {
      const cleanedRaw = seg.raw
        .split("\n")
        .map((l) => (/^#{1,6}\s+/.test(l) ? l.replace(/\s*\[\]\([^)]*\)\s*$/, "") : l))
        .join("\n");
      const inlineRes = scanInlineConstructs(cleanedRaw, {
        replaceImages: true,
        imgCounterStart: imgCounter,
      });
      imgCounter = inlineRes.imgCount;
      images.push(...inlineRes.images);
      preprocessedChunks.push(inlineRes.text);
    }
  }

  const preprocessedText = preprocessedChunks.join("\n");
  const fullMeta = analyzePreprocessedChunk(preprocessedText);

  const h2Sections = splitBodyIntoH2Sections(preprocessedText);
  const partTexts = packSectionsIntoParts(h2Sections, maxChars);
  const totalParts = partTexts.length;

  ensureDir(outDir);
  fs.writeFileSync(path.join(outDir, "preprocessed.md"), preprocessedText, "utf8");

  const partsMeta = [];
  for (let p = 0; p < totalParts; p++) {
    const partNum = p + 1;
    const partText = partTexts[p];
    const partAnalysis = analyzePreprocessedChunk(partText);
    partsMeta.push({
      part: partNum,
      totalParts,
      chars: partText.length,
      ...partAnalysis,
    });

    fs.writeFileSync(path.join(outDir, `part-${partNum}.md`), partText, "utf8");

    const promptContent =
      partNum === 1
        ? [
            `MODE: TRANSLATE`,
            `CHAPTER: ${chapter}`,
            `TITLE: ${title}`,
            `SOURCE: ${sourceUrl}`,
            `PART: ${partNum}/${totalParts}`,
            `GLOSSARY: ပူးတွဲထားတဲ့ _glossary.md ကို တင်းကျပ်စွာ လိုက်နာပါ။`,
            ``,
            `System Instructions အတိုင်း အောက်က CONTENT ကို ဘာသာပြန်ပါ။`,
            `Markdown ရလဒ်ကို fence တစ်ခုထဲမှာပဲ ထုတ်ပါ။ Fence အပြင်မှာ ဘာမှ မရေးပါနဲ့။`,
            ``,
            `=== CONTENT START ===`,
            partText,
            `=== CONTENT END ===`,
          ].join("\n")
        : [
            `MODE: TRANSLATE`,
            `PART: ${partNum}/${totalParts}`,
            `နောက်အပိုင်းပါ။ Frontmatter/H1 မထည့်ဘဲ ဆက်ပါ။ ပထမအပိုင်းနဲ့ ဝေါဟာရ တစ်သမတ်တည်း ထားပါ။`,
            ``,
            `=== CONTENT START ===`,
            partText,
            `=== CONTENT END ===`,
          ].join("\n");

    fs.writeFileSync(path.join(outDir, `prompt-part-${partNum}.txt`), promptContent, "utf8");
  }

  const meta = {
    sourceFile: path.resolve(sourcePath),
    chapter,
    title,
    sourceUrl,
    codeBlocks,
    images,
    full: fullMeta,
    parts: partsMeta,
  };
  fs.writeFileSync(path.join(outDir, "meta.json"), JSON.stringify(meta, null, 2), "utf8");

  console.log(`Preprocess completed -> ${outDir}`);
  console.log(`- Chapter ${chapter}: "${title}" (${sourceUrl})`);
  console.log(`- Code blocks replaced: ${codeBlocks.length}`);
  console.log(`- Images replaced:      ${images.length}`);
  console.log(`- Headings found:       ${fullMeta.headings.length}`);
  console.log(`- Split into parts:     ${totalParts} (maxChars=${maxChars})`);
}

// ============================================================================
// Command 2: validate-translate
// ============================================================================

function readPartSourceForGlossary(metaPath, partIndex) {
  const dir = path.dirname(path.resolve(metaPath));
  const candidate =
    partIndex !== null
      ? path.join(dir, `part-${partIndex + 1}.md`)
      : path.join(dir, "preprocessed.md");
  return fs.existsSync(candidate) ? readUtf8(candidate) : null;
}

function cmdValidateTranslate(inputs, flags) {
  if (inputs.length < 1 || !flags.meta) {
    console.error("Usage: node pipeline.mjs validate-translate <translated1.md> [...] --meta <dir>/meta.json [--part 1] [--glossary _glossary.md]");
    process.exit(1);
  }
  const meta = JSON.parse(readUtf8(flags.meta));
  const glossary = parseGlossary(flags.glossary);
  const partIndex = flags.part !== undefined ? Number(flags.part) - 1 : null;
  const expected = partIndex !== null ? meta.parts[partIndex] : meta.full;

  if (!expected) {
    console.error(`Invalid --part ${flags.part}; meta has ${meta.parts.length} parts.`);
    process.exit(1);
  }

  const errors = [];
  const warnings = [];
  const unwrappedParts = [];

  for (const file of inputs) {
    const raw = readUtf8(file);
    const unwrapped = unwrapOuterMarkdownFence(raw);
    if (unwrapped.wasFenced) {
      if (unwrapped.outsideText) {
        errors.push(`${file}: Text detected outside the outer \`\`\`\`markdown fence.`);
      }
      if (unwrapped.unclosedFence) {
        errors.push(`${file}: Outer \`\`\`\`markdown fence is not closed.`);
      }
    }
    if (/<!--\s*TRUNCATED-AFTER:[^>]*-->/.test(unwrapped.content)) {
      errors.push(`${file}: Output contains TRUNCATED-AFTER marker (incomplete; send CONTINUE).`);
    }
    unwrappedParts.push(unwrapped.content);
  }

  let combined = unwrappedParts.join("\n\n");
  combined = combined.replace(/<!--\s*NEW-TERMS[\s\S]*?-->/g, "").trim();

  if (partIndex === null || partIndex === 0) {
    const fm = extractYamlFrontmatter(combined);
    if (!fm.frontmatter) {
      errors.push("Missing YAML frontmatter at top of Part 1 / full translation.");
    } else {
      for (const reqField of ["chapter", "title", "title_my", "source", "type", "status"]) {
        if (!fm.fields[reqField]) {
          errors.push(`Frontmatter missing required field: "${reqField}".`);
        }
      }
      if (fm.fields.type && fm.fields.type !== "translation") {
        warnings.push(`Frontmatter type is "${fm.fields.type}" (expected "translation").`);
      }
    }
    if (!/\[အခန်း\s+\d+\]\([^)]+\)/.test(fm.body.split("\n").slice(0, 6).join("\n"))) {
      warnings.push(`Missing "[အခန်း ${meta.chapter}](${meta.sourceUrl})" link near top.`);
    }
  } else {
    const fm = extractYamlFrontmatter(combined);
    if (fm.frontmatter) {
      errors.push(`Part ${flags.part} must NOT include YAML frontmatter.`);
    }
  }

  const { body: translatedBody } = extractYamlFrontmatter(combined);

  // 1. Check @@CODE_n@@ placeholders
  const actualCodeIds = [];
  for (const m of translatedBody.matchAll(/@@CODE_(\d+)@@/g)) {
    actualCodeIds.push(Number(m[1]));
  }
  if (actualCodeIds.join(",") !== expected.codePlaceholders.join(",")) {
    const missing = expected.codePlaceholders.filter((id) => !actualCodeIds.includes(id));
    const extra = actualCodeIds.filter((id) => !expected.codePlaceholders.includes(id));
    const dupes = actualCodeIds.filter((id, idx) => actualCodeIds.indexOf(id) !== idx);
    errors.push(
      `@@CODE_n@@ mismatch! Expected [${expected.codePlaceholders.join(",")}], got [${actualCodeIds.join(",")}].` +
        (missing.length ? ` Missing: ${missing.join(",")}.` : "") +
        (extra.length ? ` Extra: ${extra.join(",")}.` : "") +
        (dupes.length ? ` Duplicates: ${dupes.join(",")}.` : "")
    );
  }

  const rawCodeSegs = splitSegmentsByCodeBlocks(translatedBody).filter((s) => s.type === "code");
  if (rawCodeSegs.length > 0) {
    errors.push(`Found ${rawCodeSegs.length} raw fenced code block(s) in placeholdered translation (should only be @@CODE_n@@).`);
  }

  // 2. Check @@IMG_n|alt=...@@ placeholders
  const actualImgs = [];
  for (const m of translatedBody.matchAll(/@@IMG_(\d+)\|alt=(.*?)@@/g)) {
    actualImgs.push({ id: Number(m[1]), alt: m[2] });
  }
  const expectedImgIds = expected.imgPlaceholders.map((x) => x.id);
  const actualImgIds = actualImgs.map((x) => x.id);
  if (actualImgIds.join(",") !== expectedImgIds.join(",")) {
    errors.push(`@@IMG_n|alt=...@@ mismatch! Expected IDs [${expectedImgIds.join(",")}], got [${actualImgIds.join(",")}].`);
  } else {
    for (let i = 0; i < actualImgs.length; i++) {
      const expAlt = expected.imgPlaceholders[i].alt;
      const actAlt = actualImgs[i].alt.trim();
      if (expAlt.trim().length > 0 && actAlt.length === 0) {
        errors.push(`@@IMG_${actualImgs[i].id}@@ alt text became empty.`);
      } else if (expAlt.trim().length > 5 && actAlt === expAlt.trim() && /[A-Za-z]/.test(expAlt)) {
        warnings.push(`@@IMG_${actualImgs[i].id}@@ alt text appears untranslated: "${actAlt}".`);
      }
    }
  }
  const looseImgTokens = (translatedBody.match(/@@IMG_[^\n]*/g) || []).filter(
    (tok) => !/^@@IMG_\d+\|alt=.*@@$/.test(tok)
  );
  for (const bad of looseImgTokens) {
    errors.push(`Malformed image placeholder: "${bad}"`);
  }

  // 3. Check special markers
  const actualMarkers = extractSpecialMarkers(translatedBody);
  if (actualMarkers.solutionStart !== expected.markers.solutionStart) {
    errors.push(`SOLUTION-START marker count mismatch: expected ${expected.markers.solutionStart}, got ${actualMarkers.solutionStart}.`);
  }
  if (actualMarkers.solutionEnd !== expected.markers.solutionEnd) {
    errors.push(`SOLUTION-END marker count mismatch: expected ${expected.markers.solutionEnd}, got ${actualMarkers.solutionEnd}.`);
  }
  if (actualMarkers.foldMissing.join("|") !== expected.markers.foldMissing.join("|")) {
    errors.push(`[FOLD-MISSING: ...] markers mismatch: expected ${expected.markers.foldMissing.length}, got ${actualMarkers.foldMissing.length}.`);
  }

  // 4. Check headings structure & format
  const actualHeadings = extractHeadingsFromText(translatedBody);
  const expH = expected.headings;
  let hOffset = 0;
  if (actualHeadings.length === expH.length + 1 && actualHeadings[0]?.level === 1 && expH[0]?.level !== 1) {
    hOffset = 1;
  }

  if (actualHeadings.length - hOffset !== expH.length) {
    errors.push(`Heading count mismatch: expected ${expH.length}, got ${actualHeadings.length - hOffset}.`);
  } else {
    for (let i = 0; i < expH.length; i++) {
      const e = expH[i];
      const a = actualHeadings[i + hOffset];
      if (a.level !== e.level) {
        errors.push(`Heading #${i + 1} level mismatch: expected H${e.level} ("${e.text}"), got H${a.level} ("${a.text}").`);
      }
      if (a.hasEmptyLink) {
        errors.push(`Heading "${a.text}" still has trailing empty link [](...).`);
      }
      const extractedEn = extractEnglishHeadingFromTranslated(a.text);
      if (!extractedEn) {
        errors.push(`Heading "${a.text}" does not follow "မြန်မာ (English)" format for source "${e.text}".`);
      } else if (normalizeHeadingForCompare(extractedEn) !== normalizeHeadingForCompare(e.text)) {
        errors.push(`Heading English cross-reference mismatch: expected "(${e.text})", got "(${extractedEn})".`);
      }
    }
  }

  // 5. Check URLs & Inline Code
  const actualTokens = extractTokensAndUrlsFromNonCode(translatedBody);
  const actualUrlsFiltered = [...actualTokens.urls];
  const hasTopChapterLink = /^\[အခန်း\s+\d+\]\(([^)]+)\)/m.test(
    translatedBody.split("\n").slice(0, 6).join("\n")
  );
  if ((partIndex === null || partIndex === 0) && hasTopChapterLink && actualUrlsFiltered[0] === meta.sourceUrl) {
    actualUrlsFiltered.shift();
  }
  if (actualUrlsFiltered.join("|") !== expected.urls.join("|")) {
    const missingUrls = expected.urls.filter((u) => !actualUrlsFiltered.includes(u));
    const extraUrls = actualUrlsFiltered.filter((u) => !expected.urls.includes(u));
    errors.push(
      `URL mismatch! Expected ${expected.urls.length} URL(s), got ${actualUrlsFiltered.length}.` +
        (missingUrls.length ? ` Missing: ${missingUrls.join(", ")}.` : "") +
        (extraUrls.length ? ` Extra/Altered: ${extraUrls.join(", ")}.` : "")
    );
  }

  const countMap = (arr) => {
    const m = new Map();
    for (const item of arr) m.set(item, (m.get(item) || 0) + 1);
    return m;
  };
  const expCodeMap = countMap(expected.inlineCodes);
  const actCodeMap = countMap(actualTokens.inlineCodes);
  for (const [tok, cnt] of expCodeMap.entries()) {
    const actCnt = actCodeMap.get(tok) || 0;
    if (actCnt < cnt) {
      warnings.push(`Inline code \`${tok}\` expected ${cnt} time(s), found ${actCnt} time(s).`);
    }
  }

  // 6. Quiz answer leakage check
  const bodyLines = translatedBody.split("\n");
  let inQuiz = false;
  for (let i = 0; i < bodyLines.length; i++) {
    const hm = bodyLines[i].match(/^#{1,6}\s+(.+)/);
    if (hm) {
      inQuiz = /\bquiz\b/i.test(hm[1]);
      continue;
    }
    if (inQuiz && /^\s*(?:>\s*)?(?:\*\*)?(?:အဖြေ|Answer|Correct answer)\s*[:：]/i.test(bodyLines[i])) {
      errors.push(`Line ${i + 1}: Possible quiz answer leaked in MODE: TRANSLATE ("${bodyLines[i].trim()}").`);
    }
  }

  // 7. Myanmar Unicode / Register / HTML / Emoji checks
  const myCheck = validateMyanmarAndObsidianSyntax(translatedBody, { allowMermaid: false });
  errors.push(...myCheck.errors);
  warnings.push(...myCheck.warnings);

  // 8. Glossary KEEP & Fixed phrases check
  if (glossary) {
    const sourceForPart = readPartSourceForGlossary(flags.meta, partIndex);
    if (sourceForPart) {
      const cleanSrc = sourceForPart.split("\n").map(stripInlineCode).join("\n");
      const cleanTrans = translatedBody.split("\n").map(stripInlineCode).join("\n");
      for (const term of glossary.terms) {
        if (term.decision === "KEEP") {
          const variants = term.english
            .split(/\s+\/\s+/)
            .map((v) => v.replace(/\s*\([^)]*\)\s*$/, "").trim())
            .filter(Boolean);
          for (const v of variants) {
            const re = new RegExp(`\\b${escapeRegExp(v)}\\b`, "i");
            if (re.test(cleanSrc) && !re.test(translatedBody)) {
              warnings.push(`Glossary KEEP term "${v}" appears in source but was not kept in translation.`);
            }
          }
        }
      }
      for (const fp of glossary.fixedPhrases) {
        if (cleanSrc.includes(fp.english) && !cleanTrans.includes(fp.myanmar)) {
          warnings.push(`Fixed phrase "${fp.english}" -> expected "${fp.myanmar}".`);
        }
      }
    }
  }

  printValidationReport("validate-translate", errors, warnings);
  process.exit(errors.length > 0 ? 1 : 0);
}

function printValidationReport(label, errors, warnings) {
  console.log(`\n=== Validation Report (${label}) ===`);
  if (errors.length === 0 && warnings.length === 0) {
    console.log("PASS: 0 errors, 0 warnings.");
    return;
  }
  for (const e of errors) console.log(`[ERROR] ${e}`);
  for (const w of warnings) console.log(`[WARN]  ${w}`);
  console.log(`Summary: ${errors.length} error(s), ${warnings.length} warning(s).`);
}

// ============================================================================
// Command 3: restore
// ============================================================================

function cmdRestore(inputs, flags) {
  if (inputs.length < 1 || !flags.meta || !flags.out) {
    console.error("Usage: node pipeline.mjs restore <translated1.md> [...] --meta <dir>/meta.json --out <final.md> [--extract-terms <terms.md>] [--fold-solutions]");
    process.exit(1);
  }
  const meta = JSON.parse(readUtf8(flags.meta));
  const newTermsBlocks = [];
  const parts = [];

  for (const file of inputs) {
    const raw = readUtf8(file);
    const { content } = unwrapOuterMarkdownFence(raw);
    if (/<!--\s*TRUNCATED-AFTER:[^>]*-->/.test(content) && !flags["allow-truncated"]) {
      console.error(`[ERROR] ${file} contains TRUNCATED-AFTER marker. Finish with CONTINUE first (or pass --allow-truncated).`);
      process.exit(1);
    }
    const cleaned = content.replace(/<!--\s*NEW-TERMS([\s\S]*?)-->/g, (_, inner) => {
      newTermsBlocks.push(inner.trim());
      return "";
    });
    parts.push(cleaned.trim());
  }

  let merged = parts.join("\n\n");

  const codeMap = new Map(meta.codeBlocks.map((cb) => [cb.id, cb]));
  merged = merged
    .split("\n")
    .map((line) => {
      const m = line.match(/^(?:>\s*|[ \t])*@@CODE_(\d+)@@[ \t]*$/);
      if (m) {
        const id = Number(m[1]);
        const entry = codeMap.get(id);
        if (!entry) {
          console.error(`[ERROR] Unknown placeholder @@CODE_${id}@@.`);
          process.exit(1);
        }
        return entry.raw;
      }
      return line.replace(/@@CODE_(\d+)@@/g, (_, numStr) => {
        const id = Number(numStr);
        const entry = codeMap.get(id);
        if (!entry) {
          console.error(`[ERROR] Unknown placeholder @@CODE_${id}@@.`);
          process.exit(1);
        }
        return `\n${entry.raw}\n`;
      });
    })
    .join("\n");

  const imgMap = new Map(meta.images.map((im) => [im.id, im]));
  const restoredImgIds = [];
  merged = merged.replace(/@@IMG_(\d+)\|alt=(.*?)@@/g, (_, numStr, altText) => {
    const id = Number(numStr);
    const entry = imgMap.get(id);
    if (!entry) {
      console.error(`[ERROR] Unknown placeholder @@IMG_${id}@@.`);
      process.exit(1);
    }
    restoredImgIds.push(id);
    return `![${altText}](${entry.dest})`;
  });

  if (flags["fold-solutions"]) {
    merged = convertSolutionsToObsidianCallouts(merged);
  }

  const restoredBlocks = splitSegmentsByCodeBlocks(merged)
    .filter((s) => s.type === "code")
    .map((s) => s.raw);

  if (restoredBlocks.length !== meta.codeBlocks.length) {
    console.error(
      `[ERROR] Post-restore code block count mismatch: expected ${meta.codeBlocks.length}, got ${restoredBlocks.length}.`
    );
    process.exit(1);
  }
  for (let i = 0; i < meta.codeBlocks.length; i++) {
    if (restoredBlocks[i] !== meta.codeBlocks[i].raw) {
      console.error(`[ERROR] Code block #${i + 1} differs from original source!`);
      process.exit(1);
    }
  }

  ensureDir(path.dirname(path.resolve(flags.out)));
  fs.writeFileSync(flags.out, merged.trimEnd() + "\n", "utf8");
  console.log(`Restored file written -> ${flags.out}`);
  console.log(`- Code blocks verified byte-for-byte: ${restoredBlocks.length}/${meta.codeBlocks.length}`);
  console.log(`- Images restored: ${restoredImgIds.length}/${meta.images.length}`);

  if (newTermsBlocks.length > 0) {
    const termsPath = flags["extract-terms"] || `${flags.out}.new-terms.md`;
    fs.writeFileSync(termsPath, newTermsBlocks.join("\n\n") + "\n", "utf8");
    console.log(`- Extracted NEW-TERMS -> ${termsPath}`);
  }
}

function convertSolutionsToObsidianCallouts(text) {
  const lines = text.split("\n");
  const out = [];
  let inSolution = false;
  for (const line of lines) {
    const t = line.trim();
    if (SOLUTION_START_RE.test(t)) {
      inSolution = true;
      out.push("> [!tip]- အဖြေကြည့်ရန် (Solution)");
      continue;
    }
    if (SOLUTION_END_RE.test(t)) {
      inSolution = false;
      continue;
    }
    if (inSolution) {
      out.push(line.length > 0 ? `> ${line}` : ">");
    } else {
      out.push(line);
    }
  }
  return out.join("\n");
}

// ============================================================================
// Command 4 & 5: validate-teach & inject-teach
// ============================================================================

function parseTeachCallouts(teachText) {
  const unwrapped = unwrapOuterMarkdownFence(teachText);
  const content = unwrapped.content;
  const blocks = [];
  const errors = [];
  const warnings = [];

  if (unwrapped.wasFenced) {
    if (unwrapped.outsideText) errors.push("MODE: TEACH output has text outside ````markdown fence.");
    if (unwrapped.unclosedFence) errors.push("MODE: TEACH output ````markdown fence is unclosed.");
  }
  if (/<!--\s*TRUNCATED-AFTER:[^>]*-->/.test(content)) {
    errors.push("MODE: TEACH output contains TRUNCATED-AFTER marker (send CONTINUE).");
  }

  const lines = content.split("\n");
  let currentTarget = null;
  let buf = [];

  const flush = () => {
    if (currentTarget !== null) {
      const body = buf.join("\n").trim();
      if (body.length === 0) {
        errors.push(`Empty callout body for target "<!-- AFTER: ${currentTarget} -->".`);
      } else {
        blocks.push({ target: currentTarget, body });
      }
    }
    buf = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^<!--\s*AFTER:\s*(.+?)\s*-->$/);
    if (m) {
      flush();
      currentTarget = m[1].trim();
    } else {
      if (currentTarget === null && lines[i].trim().length > 0) {
        warnings.push(`Line ${i + 1}: Content appears before first <!-- AFTER: ... --> marker.`);
      }
      if (currentTarget !== null) {
        buf.push(lines[i]);
      }
    }
  }
  flush();

  if (blocks.length === 0) {
    errors.push("No <!-- AFTER: ... --> callout blocks found in teach file.");
  }

  for (const b of blocks) {
    if (!/^>\s*\[!(?:teaching|question)\]-?/m.test(b.body)) {
      errors.push(`Block for "${b.target}" does not contain Obsidian callout (> [!teaching] or > [!question]-).`);
    }
    const nonQuoteLines = b.body
      .split("\n")
      .filter((l) => l.trim().length > 0 && !l.trimStart().startsWith(">"));
    if (nonQuoteLines.length > 0) {
      warnings.push(
        `Block for "${b.target}" has ${nonQuoteLines.length} line(s) not prefixed with "> " (breaks Obsidian callout nesting).`
      );
    }
  }

  const myCheck = validateMyanmarAndObsidianSyntax(content, { allowMermaid: true });
  errors.push(...myCheck.errors);
  warnings.push(...myCheck.warnings);

  return { blocks, errors, warnings };
}

function indexTranslatedHeadingsForInjection(translatedText) {
  const { bodyStartLine } = extractYamlFrontmatter(translatedText);
  const lines = translatedText.split("\n");
  const segments = splitSegmentsByCodeBlocks(translatedText);
  const codeLineSet = new Set();
  for (const seg of segments) {
    if (seg.type === "code") {
      for (let l = seg.startLine; l <= seg.endLine; l++) codeLineSet.add(l);
    }
  }

  const headings = [];
  for (let i = bodyStartLine; i < lines.length; i++) {
    if (codeLineSet.has(i)) continue;
    const hm = lines[i].match(/^(#{1,6})\s+(.+?)\s*$/);
    if (hm) {
      const level = hm[1].length;
      const rawHeadingText = hm[2].trim();
      const en = extractEnglishHeadingFromTranslated(rawHeadingText) || rawHeadingText;
      headings.push({ line: i, level, rawHeadingText, english: en });
    }
  }

  const targets = new Map();
  const counts = new Map();

  const firstH1 = headings.find((h) => h.level === 1);
  const firstNonTitleHeading = headings.find((h) => h !== firstH1);
  if (firstH1) {
    const introEnd = firstNonTitleHeading ? firstNonTitleHeading.line : lines.length;
    targets.set("@INTRO", [{ insertBeforeLine: introEnd, heading: "@INTRO" }]);
  } else if (headings[0]) {
    targets.set("@INTRO", [{ insertBeforeLine: headings[0].line, heading: "@INTRO" }]);
  }

  for (let idx = 0; idx < headings.length; idx++) {
    const h = headings[idx];
    if (h === firstH1) continue; // Only skip main document title H1; index mid-doc H1 (e.g. Ch 13 "# Practice: Adding aria labels")
    const nextHeading = headings[idx + 1];
    let insertBeforeLine = nextHeading ? nextHeading.line : lines.length;
    if (!nextHeading) {
      for (let k = h.line + 1; k < lines.length; k++) {
        if (/^<!--\s*NEW-TERMS/.test(lines[k])) {
          insertBeforeLine = k;
          break;
        }
      }
    }
    const normEn = normalizeHeadingForCompare(h.english);
    const n = (counts.get(normEn) || 0) + 1;
    counts.set(normEn, n);

    const numberedKey = `${normEn} #${n}`;
    targets.set(numberedKey, [{ insertBeforeLine, heading: numberedKey }]);

    const list = targets.get(normEn) || [];
    list.push({ insertBeforeLine, heading: numberedKey });
    targets.set(normEn, list);
  }

  return { lines, targets };
}

function resolveTeachTargets(blocks, targetsMap) {
  const errors = [];
  const warnings = [];
  const resolved = [];

  for (const b of blocks) {
    const lookupKey = b.target === "@INTRO" ? "@INTRO" : normalizeHeadingForCompare(b.target);
    const matches = targetsMap.get(lookupKey);
    if (!matches || matches.length === 0) {
      errors.push(`Target heading not found in translated file: "${b.target}"`);
      continue;
    }
    if (matches.length > 1) {
      warnings.push(
        `Ambiguous target "${b.target}" matches ${matches.length} headings (use " #n"); attaching to first (#1).`
      );
    }
    resolved.push({
      target: b.target,
      insertBeforeLine: matches[0].insertBeforeLine,
      body: b.body,
    });
  }
  return { resolved, errors, warnings };
}

function cmdValidateTeach(inputs, flags) {
  if (inputs.length < 1 || !flags.translated) {
    console.error("Usage: node pipeline.mjs validate-teach <teach.md> --translated <translated.md>");
    process.exit(1);
  }
  const teachText = readUtf8(inputs[0]);
  const translatedText = readUtf8(flags.translated);

  const parsed = parseTeachCallouts(teachText);
  const { targets } = indexTranslatedHeadingsForInjection(translatedText);
  const resolvedRes = resolveTeachTargets(parsed.blocks, targets);

  const errors = [...parsed.errors, ...resolvedRes.errors];
  const warnings = [...parsed.warnings, ...resolvedRes.warnings];

  printValidationReport("validate-teach", errors, warnings);
  process.exit(errors.length > 0 ? 1 : 0);
}

function cmdInjectTeach(inputs, flags) {
  if (inputs.length < 1 || !flags.teach || !flags.out) {
    console.error("Usage: node pipeline.mjs inject-teach <translated.md> --teach <teach.md> --out <final-obsidian.md>");
    process.exit(1);
  }
  const translatedText = readUtf8(inputs[0]);
  const teachText = readUtf8(flags.teach);

  const parsed = parseTeachCallouts(teachText);
  const { lines, targets } = indexTranslatedHeadingsForInjection(translatedText);
  const resolvedRes = resolveTeachTargets(parsed.blocks, targets);

  const allErrors = [...parsed.errors, ...resolvedRes.errors];
  if (allErrors.length > 0 && !flags.force) {
    printValidationReport("inject-teach", allErrors, [...parsed.warnings, ...resolvedRes.warnings]);
    console.error("Aborting injection due to errors (pass --force to inject valid matches anyway).");
    process.exit(1);
  }

  const insertions = new Map();
  for (const r of resolvedRes.resolved) {
    const arr = insertions.get(r.insertBeforeLine) || [];
    arr.push(r.body);
    insertions.set(r.insertBeforeLine, arr);
  }

  const outLines = [];
  for (let i = 0; i <= lines.length; i++) {
    if (insertions.has(i)) {
      while (outLines.length > 0 && outLines[outLines.length - 1].trim() === "") {
        outLines.pop();
      }
      for (const calloutBody of insertions.get(i)) {
        outLines.push("");
        outLines.push(calloutBody);
      }
      if (i < lines.length) {
        outLines.push("");
      }
    }
    if (i < lines.length) {
      outLines.push(lines[i]);
    }
  }

  ensureDir(path.dirname(path.resolve(flags.out)));
  fs.writeFileSync(flags.out, outLines.join("\n").trimEnd() + "\n", "utf8");
  console.log(`Injected ${resolvedRes.resolved.length} callout block(s) -> ${flags.out}`);
}

// ============================================================================
// Command 6: check-code
// ============================================================================

function cmdCheckCode(inputs, flags) {
  if (inputs.length < 2) {
    console.error("Usage: node pipeline.mjs check-code <original.md> <final.md> [--ignore-mermaid]");
    process.exit(1);
  }
  const origText = extractYamlFrontmatter(readUtf8(inputs[0])).body;
  const finalText = extractYamlFrontmatter(readUtf8(inputs[1])).body;

  const origBlocks = splitSegmentsByCodeBlocks(origText).filter((s) => s.type === "code");
  let finalBlocks = splitSegmentsByCodeBlocks(finalText).filter((s) => s.type === "code");
  if (flags["ignore-mermaid"]) {
    finalBlocks = finalBlocks.filter((s) => s.info !== "mermaid");
  }

  if (origBlocks.length !== finalBlocks.length) {
    console.error(`[ERROR] Code block count mismatch: original=${origBlocks.length}, final=${finalBlocks.length}.`);
    process.exit(1);
  }

  let mismatches = 0;
  for (let i = 0; i < origBlocks.length; i++) {
    if (origBlocks[i].raw !== finalBlocks[i].raw) {
      mismatches++;
      console.error(`[ERROR] Code block #${i + 1} (orig line ${origBlocks[i].startLine + 1}, final line ${finalBlocks[i].startLine + 1}) differs!`);
    }
  }

  if (mismatches > 0) {
    console.error(`FAIL: ${mismatches} code block mismatch(es).`);
    process.exit(1);
  }
  console.log(`PASS: All ${origBlocks.length} code block(s) match byte-for-byte.`);
}

// ============================================================================
// Main Entrypoint
// ============================================================================

function printHelp() {
  console.log(`
Next.js Learn (Myanmar) Preprocess / Validate / Restore CLI

Commands:
  preprocess <source.md> [--out <dir>] [--chapter 07] [--title "..."] [--source "https://..."] [--max-chars 10000]
      Auto-detects chapter/title/source, replaces code blocks & images, splits by H2, and writes prompts + meta.json.

  validate-translate <translated1.md> [...] --meta <dir>/meta.json [--part 1] [--glossary _glossary.md]
      Validates placeholders, headings, URLs, inline code, quiz rules, Myanmar Unicode/digits/register, and glossary.

  restore <translated1.md> [...] --meta <dir>/meta.json --out <final.md> [--extract-terms <terms.md>] [--fold-solutions]
      Restores @@CODE_n@@ & @@IMG_n|alt=...@@, extracts NEW-TERMS, and verifies 100% byte-for-byte code block parity.

  validate-teach <teach.md> --translated <final.md>
      Validates <!-- AFTER: ... --> targets, Obsidian callouts, Mermaid rules, and Myanmar rules.

  inject-teach <final.md> --teach <teach.md> --out <obsidian-final.md>
      Inserts validated MODE: TEACH callouts at the end of each matching section.

  check-code <original.md> <final.md> [--ignore-mermaid]
      Directly verifies all code blocks match byte-for-byte between original and final files.
`);
}

const { command, inputs, flags } = parseArgs(process.argv.slice(2));
switch (command) {
  case "preprocess":
    cmdPreprocess(inputs, flags);
    break;
  case "validate-translate":
    cmdValidateTranslate(inputs, flags);
    break;
  case "restore":
    cmdRestore(inputs, flags);
    break;
  case "validate-teach":
    cmdValidateTeach(inputs, flags);
    break;
  case "inject-teach":
    cmdInjectTeach(inputs, flags);
    break;
  case "check-code":
    cmdCheckCode(inputs, flags);
    break;
  default:
    printHelp();
    process.exit(command ? 1 : 0);
}
```

---

### နောက်တစ်ဆင့် (Chapter 07 Pilot စတင်ရန်)

1. Batch 1 က **`01 Getting Started.md`**, **`02 CSS Styling.md`**, **`03 Optimizing Fonts and Images.md`** ၃ ခုကို အပေါ်မှာ ပေးထားတဲ့အတိုင်း ပြင်ထားလိုက်ပါ (ကျန် Chapter 04–15 အားလုံးက Ready ဖြစ်ပြီးသားပါ)။
2. `pipeline.mjs` (v2) နဲ့ `_glossary.md` ကို folder တစ်ခုထဲ သိမ်းပြီး Chapter 07 နဲ့ ပထမဆုံး စမ်းကြည့်နိုင်ပါပြီ:
```bash
node pipeline.mjs preprocess "07 Fetching Data.md" --out ./work/ch07
```
*(အခု CLI မှာ `--chapter`, `--title`, `--source` ထည့်ရိုက်စရာတောင် မလိုတော့ဘဲ Auto ဖတ်ပေးပါလိမ့်မယ်!)*

Chapter 07 ကို `preprocess` Run ကြည့်လို့ ရပြီဆိုရင် Output ဘယ်လိုထွက်လာလဲ၊ ဒါမှမဟုတ် `_glossary.md` ကို အပြီးသတ် ညှိချင်သေးလား ပြောပါ!

---
**ဟုတ်ကဲ့၊ အဲဒီ Folder ထဲမှာ VS Code Terminal ဖွင့်ပြီး Run တာ အလွယ်ဆုံးပါ။**

ဒါပေမယ့် Path ပေးတတ်ရင် ဖိုင်အားလုံး တစ်နေရာတည်း ပုံထည့်စရာမလိုဘဲ အောက်ကလို Folder ခွဲထားရင် မူရင်းဖိုင်တွေနဲ့ ထွက်လာမယ့် Output တွေ မရောတော့ဘဲ အသပ်ရပ်ဆုံး ဖြစ်ပါတယ်:

```text
nextjs-myanmar/          <-- VS Code နဲ့ ဒီ Folder ကို ဖွင့်ပြီး Terminal ထဲ Run ပါ
├── chapters/            <-- မူရင်း English .md ဖိုင် ၁၅ ခု ထည့်ထားပါ
├── work/                <-- preprocess နဲ့ AI output တွေ (Script က အလိုလို ဆောက်ပေးမယ်)
├── translated/          <-- restore ပြီးသား ဘာသာပြန်ဖိုင်များ
├── obsidian/            <-- inject-teach ပြီးသား Obsidian ထဲ ထည့်မယ့် ဖိုင်များ
├── _glossary.md
└── pipeline.mjs
```

### Run ရမယ့် နည်းလမ်း
1. **Folder ခွဲထားရင် (`nextjs-myanmar/` ထဲကနေ Run)**:
   ```bash
   node pipeline.mjs preprocess "chapters/07 Fetching Data.md" --out ./work/ch07
   ```
2. **မူရင်းဖိုင် ၁၅ ခုရှိတဲ့ Folder ထဲမှာပဲ `pipeline.mjs` ကို တိုက်ရိုက်ထည့် Run ရင်**:
   ```bash
   node pipeline.mjs preprocess "07 Fetching Data.md" --out ./work/ch07
   ```

*(သတိပြုရန် — ဖိုင်နာမည်တွေမှာ Space ပါနေလို့ `"..."` quotes ထဲ ထည့်ပေးဖို့ မမေ့ပါနဲ့။)*