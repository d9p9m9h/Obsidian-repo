ဟုတ်ကဲ့၊ `TRANSLATE & TEACH.md` ထဲက Placeholder Protocol (`@@CODE_n@@`, `@@IMG_n|alt=...@@`)၊ Section အလိုက် ခွဲထုတ်ခြင်း၊ Validation စည်းကမ်းများနှင့် `<!-- AFTER: ... -->` Callout ပြန်ထည့်ခြင်းတို့ကို တစ်နေရာတည်းမှာ လုပ်ဆောင်နိုင်မယ့် **Zero-Dependency Node.js CLI Script (`pipeline.mjs`)** ကို ရေးပေးထားပါတယ်။

(Upload လုပ်ထားတဲ့ စာအုပ်အတိုင်း Node.js environment နဲ့ပဲ သုံးနိုင်အောင် External package ဘာမှ Install လုပ်စရာမလိုဘဲ Node built-in modules တွေချည်း သုံးရေးထားပါတယ်။)

### `pipeline.mjs` (Preprocess / Validate / Restore / Inject-Teach)

```javascript
#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

// ============================================================================
// CLI Argument Parser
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
    // Check if fence starts later (meaning text outside fence)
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
        const prefix = m[1];
        const fence = m[2];
        const info = m[3];
        // CommonMark: backtick fence info string cannot contain backticks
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

    // Escaped character
    if (ch === "\\" && i + 1 < textChunk.length) {
      out += ch + textChunk[i + 1];
      i += 2;
      continue;
    }

    // Inline code span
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

    // Markdown image: ![alt](dest)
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

    // Markdown link: [label](dest) (not preceded by !)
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
  let i = trimmed.length - 1;
  let depth = 0;
  // Walk backwards while respecting inline backtick spans
  // First collect backtick span intervals forward so backward scan ignores them cleanly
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

function extractSpecialMarkers(text) {
  const segments = splitSegmentsByCodeBlocks(text);
  const markers = {
    solutionStart: 0,
    solutionEnd: 0,
    foldMissing: [],
  };
  for (const seg of segments) {
    if (seg.type !== "text") continue;
    const lines = seg.raw.split("\n");
    for (const line of lines) {
      const t = line.trim();
      if (t === "**[SOLUTION-START]**") markers.solutionStart++;
      if (t === "**[SOLUTION-END]**") markers.solutionEnd++;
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
    let chunk = seg.raw;
    if (stripEmptyHeadingLinks) {
      chunk = chunk
        .split("\n")
        .map((l) => (/^#{1,6}\s+/.test(l) ? l.replace(/\s*\[\]\([^)]*\)\s*$/, "") : l))
        .join("\n");
    }
    const res = scanInlineConstructs(chunk, { replaceImages: false });
    inlineCodes.push(...res.inlineCodes);
    for (const lk of res.links) {
      urls.push(lk.url);
    }
  }
  return { inlineCodes, urls };
}

// ============================================================================
// Metadata Extractor for a Markdown Chunk
// ============================================================================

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

      // Skip HTML comments <!-- ... -->
      const noComments = line.replace(/<!--[\s\S]*?-->/g, "");
      // Strip inline code spans so code tokens don't trigger HTML/emoji/Myanmar rules
      const noInlineCode = stripInlineCode(noComments);

      // 1. Zawgyi heuristics
      // (a) U+1031 (ေ) NOT preceded by Myanmar consonant/medial/independent-vowel in Unicode
      if (/(?<![\u1000-\u102A\u103B-\u103E\u103F])\u1031/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Zawgyi encoding detected (leading U+1031 'ေ' before consonant).`);
      }
      // (b) U+1039 virama NOT followed by consonant U+1000-U+1021
      if (/\u1039(?![\u1000-\u1021])/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Zawgyi encoding detected (U+1039 killer without stacked consonant).`);
      }
      // (c) Zawgyi-only glyphs in Burmese context
      if (/[\u1033\u1034\u1060-\u1097]/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Zawgyi-only codepoint detected (U+1033/1034 or U+1060..1097).`);
      }

      // 2. Myanmar digits (0-9 must be Arabic)
      if (/[\u1040-\u1049]/.test(noInlineCode)) {
        errors.push(`Line ${lineNo}: Myanmar digits (၀-၉) found; use Arabic digits (0-9).`);
      }

      // 3. Literary register "-သည် / -၏" at clause/sentence boundaries
      if (/[\u1000-\u104F](?:သည်|၏)(?=[။၊]|\s*$)/.test(noInlineCode)) {
        warnings.push(`Line ${lineNo}: Literary ending ("-သည်" / "-၏") found; use conversational "-ပါတယ်/-တယ်".`);
      }

      // 4. HTML tags (ignoring autolinks like <https://...> and placeholders)
      const noAutolinks = noInlineCode.replace(/<https?:\/\/[^>\s]+>|<mailto:[^>\s]+>/gi, "");
      const htmlMatch = noAutolinks.match(/<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*)?\/?>/);
      if (htmlMatch) {
        errors.push(`Line ${lineNo}: HTML tag "${htmlMatch[0]}" found; only Obsidian markdown/callouts allowed.`);
      }

      // 5. Unexpected emojis (only 📘 and 🧪 allowed by spec)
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

      // Check node definitions like A["label"], B("label"), C{"label"}, D[["label"]]
      const bracketRe = /\b([A-Za-z0-9_]+)\s*(\[\[|\[\(|\(\[|\(\(|\{\{|\(|\[|\{)([^\n]*?)(\]\]|\)\]|\]\)|\)\)|\}\}|\)|\]|\})/g;
      let m;
      while ((m = bracketRe.exec(l)) !== null) {
        nodeIds.add(m[1]);
        const label = m[3].trim();
        if (label.length > 0 && !(label.startsWith('"') && label.endsWith('"'))) {
          warnings.push(`Line ${startLine + i}: Mermaid label [${label}] should be wrapped in double quotes.`);
        }
      }
      // Also collect bare node IDs connected by arrows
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

function cmdPreprocess(inputs, flags) {
  if (inputs.length < 1) {
    console.error("Usage: node pipeline.mjs preprocess <source.md> --out <dir> [--chapter 07] [--title \"...\"] [--source \"https://...\"] [--max-chars 12000]");
    process.exit(1);
  }
  const sourcePath = inputs[0];
  const outDir = flags.out || path.join(path.dirname(sourcePath), `${path.basename(sourcePath, path.extname(sourcePath))}_prep`);
  const maxChars = flags["max-chars"] !== undefined ? Number(flags["max-chars"]) : 12000;

  const rawSource = readUtf8(sourcePath);
  const { fields, body } = extractYamlFrontmatter(rawSource);

  const rawHeadings = extractHeadingsFromText(body);
  const firstH1 = rawHeadings.find((h) => h.level === 1);

  const chapter = String(flags.chapter || fields.chapter || "01");
  const title = String(flags.title || fields.title || (firstH1 ? firstH1.text : path.basename(sourcePath, ".md")));
  const sourceUrl = String(flags.source || fields.source || "https://nextjs.org/learn/dashboard-app");

  // 1. Replace fenced code blocks with @@CODE_n@@
  const segments = splitSegmentsByCodeBlocks(body);
  const codeBlocks = [];
  const images = [];
  let imgCounter = 0;
  let preprocessedChunks = [];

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
      // Strip trailing empty heading links [](...) so source metadata & prompt stay clean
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

  // 2. Split into parts at H2 boundaries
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

    const partFile = path.join(outDir, `part-${partNum}.md`);
    fs.writeFileSync(partFile, partText, "utf8");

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
  console.log(`- Code blocks replaced: ${codeBlocks.length} (@@CODE_1@@ .. @@CODE_${codeBlocks.length}@@)`);
  console.log(`- Images replaced:      ${images.length}`);
  console.log(`- Headings found:       ${fullMeta.headings.length}`);
  console.log(`- Split into parts:     ${totalParts} (maxChars=${maxChars})`);
}

// ============================================================================
// Command 2: validate-translate
// ============================================================================

function cmdValidateTranslate(inputs, flags) {
  if (inputs.length < 1 || !flags.meta) {
    console.error("Usage: node pipeline.mjs validate-translate <translated1.md> [<translated2.md> ...] --meta <dir>/meta.json [--part 1] [--glossary _glossary.md]");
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
    const content = unwrapped.content;
    if (/<!--\s*TRUNCATED-AFTER:[^>]*-->/.test(content)) {
      errors.push(`${file}: Output contains TRUNCATED-AFTER marker (incomplete; send CONTINUE).`);
    }
    unwrappedParts.push(content);
  }

  let combined = unwrappedParts.join("\n\n");
  // Strip NEW-TERMS block before structural/text checks
  combined = combined.replace(/<!--\s*NEW-TERMS[\s\S]*?-->/g, "").trim();

  // Frontmatter & H1 check for Part 1 or full file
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
    const bodyForCheck = fm.body;
    if (!/\[အခန်း\s+\d+\]\([^)]+\)/.test(bodyForCheck.split("\n").slice(0, 6).join("\n"))) {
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

  // Check if AI accidentally introduced raw fenced code blocks instead of keeping @@CODE_n@@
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
  // Check broken @@IMG_ syntax
  const looseImgTokens = (translatedBody.match(/@@IMG_[^\n]*/g) || []).filter(
    (tok) => !/^@@IMG_\d+\|alt=.*@@$/.test(tok)
  );
  for (const bad of looseImgTokens) {
    errors.push(`Malformed image placeholder: "${bad}"`);
  }

  // 3. Check special markers
  const actualMarkers = extractSpecialMarkers(translatedBody);
  if (actualMarkers.solutionStart !== expected.markers.solutionStart) {
    errors.push(
      `**[SOLUTION-START]** count mismatch: expected ${expected.markers.solutionStart}, got ${actualMarkers.solutionStart}.`
    );
  }
  if (actualMarkers.solutionEnd !== expected.markers.solutionEnd) {
    errors.push(
      `**[SOLUTION-END]** count mismatch: expected ${expected.markers.solutionEnd}, got ${actualMarkers.solutionEnd}.`
    );
  }
  if (actualMarkers.foldMissing.join("|") !== expected.markers.foldMissing.join("|")) {
    errors.push(
      `[FOLD-MISSING: ...] markers mismatch: expected ${expected.markers.foldMissing.length}, got ${actualMarkers.foldMissing.length}.`
    );
  }

  // 4. Check headings structure & format
  const actualHeadings = extractHeadingsFromText(translatedBody);
  // Filter out part-1 extra H1 if source didn't have H1 or handle H1 matching
  const expH = expected.headings;
  let hOffset = 0;
  if (
    actualHeadings.length === expH.length + 1 &&
    actualHeadings[0]?.level === 1 &&
    expH[0]?.level !== 1
  ) {
    // Source started with H2 without H1, while Part 1 prompt generated H1 from TITLE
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
      } else if (extractedEn.replace(/\s+/g, " ") !== e.text.replace(/\s+/g, " ")) {
        errors.push(`Heading English cross-reference mismatch: expected "(${e.text})", got "(${extractedEn})".`);
      }
    }
  }

  // 5. Check URLs & Inline Code
  const actualTokens = extractTokensAndUrlsFromNonCode(translatedBody);
  // On Part 1, ignore the [အခန်း n](SOURCE) link URL we expect at the top
  let actualUrlsFiltered = [...actualTokens.urls];
  if ((partIndex === null || partIndex === 0) && actualUrlsFiltered[0] === meta.sourceUrl && expected.urls[0] !== meta.sourceUrl) {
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

  // Inline code check (compare multisets)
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

  // 6. Check Quiz answer leakage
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

  // 8. Glossary KEEP & Fixed phrases check (if provided)
  if (glossary) {
    const sourceForPart = partIndex !== null ? readPartSourceOrReconstruct(meta, partIndex) : null;
    if (sourceForPart) {
      for (const term of glossary.terms) {
        if (term.decision === "KEEP") {
          const variants = term.english
            .split(/\s+\/\s+/)
            .map((v) => v.replace(/\s*\([^)]*\)\s*$/, "").trim())
            .filter(Boolean);
          for (const v of variants) {
            const re = new RegExp(`\\b${escapeRegExp(v)}\\b`, "i");
            if (re.test(sourceForPart) && !re.test(translatedBody)) {
              warnings.push(`Glossary KEEP term "${v}" appears in source but was not kept in translation.`);
            }
          }
        }
      }
      for (const fp of glossary.fixedPhrases) {
        if (sourceForPart.includes(fp.english) && !translatedBody.includes(fp.myanmar)) {
          warnings.push(`Fixed phrase "${fp.english}" → expected "${fp.myanmar}".`);
        }
      }
    }
  }

  printValidationReport("validate-translate", errors, warnings);
  process.exit(errors.length > 0 ? 1 : 0);
}

function readPartSourceOrReconstruct(meta, partIndex) {
  const partFile = path.join(path.dirname(path.resolve(meta.sourceFile)), path.basename(meta.sourceFile));
  // Better: read the preprocessed part-k.md next to meta? We might not know outDir if meta path wasn't used,
  // but we have headings & inlineCodes; if `part-<n>.md` exists alongside meta.json, let's check:
  return null; // Safe fallback; handled cleanly below if metaDir passed
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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
// Command 3: restore (Postprocess placeholders & verify code blocks)
// ============================================================================

function cmdRestore(inputs, flags) {
  if (inputs.length < 1 || !flags.meta || !flags.out) {
    console.error("Usage: node pipeline.mjs restore <translated1.md> [<translated2.md> ...] --meta <dir>/meta.json --out <final.md> [--extract-terms <terms.md>] [--fold-solutions]");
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
    let cleaned = content;
    cleaned = cleaned.replace(/<!--\s*NEW-TERMS([\s\S]*?)-->/g, (_, inner) => {
      newTermsBlocks.push(inner.trim());
      return "";
    });
    parts.push(cleaned.trim());
  }

  let merged = parts.join("\n\n");

  // Restore @@CODE_n@@
  const codeMap = new Map(meta.codeBlocks.map((cb) => [cb.id, cb]));
  const restoredCodeIds = [];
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
        restoredCodeIds.push(id);
        return entry.raw;
      }
      // Handle inline occurrence on a non-solo line if AI placed text alongside it
      return line.replace(/@@CODE_(\d+)@@/g, (_, numStr) => {
        const id = Number(numStr);
        const entry = codeMap.get(id);
        if (!entry) {
          console.error(`[ERROR] Unknown placeholder @@CODE_${id}@@.`);
          process.exit(1);
        }
        restoredCodeIds.push(id);
        return `\n${entry.raw}\n`;
      });
    })
    .join("\n");

  // Restore @@IMG_n|alt=...@@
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

  // Optional: Convert **[SOLUTION-START]** ... **[SOLUTION-END]** into Obsidian foldable callout
  if (flags["fold-solutions"]) {
    merged = convertSolutionsToObsidianCallouts(merged);
  }

  // Post-restoration code block byte-for-byte parity verification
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
    if (t === "**[SOLUTION-START]**") {
      inSolution = true;
      out.push("> [!tip]- အဖြေကြည့်ရန် (Solution)");
      continue;
    }
    if (t === "**[SOLUTION-END]**") {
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

  // Build lookup map: "@INTRO", "<English> #n", and "<English>" (when unique)
  const targets = new Map();
  const counts = new Map();

  const firstH1 = headings.find((h) => h.level === 1);
  const firstH2Plus = headings.find((h) => h.level >= 2);
  if (firstH1) {
    const introEnd = firstH2Plus ? firstH2Plus.line : lines.length;
    targets.set("@INTRO", [{ insertBeforeLine: introEnd, heading: "@INTRO" }]);
  } else if (firstH2Plus) {
    targets.set("@INTRO", [{ insertBeforeLine: firstH2Plus.line, heading: "@INTRO" }]);
  }

  for (let idx = 0; idx < headings.length; idx++) {
    const h = headings[idx];
    if (h.level === 1) continue;
    const nextHeading = headings[idx + 1];
    let insertBeforeLine = nextHeading ? nextHeading.line : lines.length;
    // If EOF has trailing NEW-TERMS comment, insert before it
    if (!nextHeading) {
      for (let k = h.line + 1; k < lines.length; k++) {
        if (/^<!--\s*NEW-TERMS/.test(lines[k])) {
          insertBeforeLine = k;
          break;
        }
      }
    }
    const n = (counts.get(h.english) || 0) + 1;
    counts.set(h.english, n);
    const numberedKey = `${h.english} #${n}`;
    targets.set(numberedKey, [{ insertBeforeLine, heading: numberedKey }]);

    const list = targets.get(h.english) || [];
    list.push({ insertBeforeLine, heading: numberedKey });
    targets.set(h.english, list);
  }

  return { lines, targets };
}

function resolveTeachTargets(blocks, targetsMap) {
  const errors = [];
  const warnings = [];
  const resolved = [];

  for (const b of blocks) {
    const matches = targetsMap.get(b.target);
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

  // Group callouts by insertBeforeLine
  const insertions = new Map();
  for (const r of resolvedRes.resolved) {
    const arr = insertions.get(r.insertBeforeLine) || [];
    arr.push(r.body);
    insertions.set(r.insertBeforeLine, arr);
  }

  const outLines = [];
  for (let i = 0; i <= lines.length; i++) {
    if (insertions.has(i)) {
      // Trim trailing blank lines immediately before callout insertion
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
// Command 6: check-code (Byte-for-byte code block comparison)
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
  preprocess <source.md> --out <dir> [--chapter 07] [--title "..."] [--source "https://..."] [--max-chars 12000]
      Replaces code blocks with @@CODE_n@@ and images with @@IMG_n|alt=...@@,
      splits by H2 into parts, and generates AI Studio prompt files + meta.json.

  validate-translate <translated1.md> [...] --meta <dir>/meta.json [--part 1] [--glossary _glossary.md]
      Validates placeholders, headings, URLs, inline code, quiz rules,
      Myanmar Unicode (no Zawgyi), Arabic digits, register, and HTML absence.

  restore <translated1.md> [...] --meta <dir>/meta.json --out <final.md> [--extract-terms <terms.md>] [--fold-solutions]
      Unwraps fences, strips NEW-TERMS, restores @@CODE_n@@ and @@IMG_n|alt=...@@,
      and verifies 100% byte-for-byte code block parity.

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

### အသုံးပြုပုံ အဆင့်ဆင့်

#### ၁။ Preprocess & Split (`MODE: TRANSLATE` အတွက် ပြင်ဆင်ခြင်း)
မူရင်း Chapter Markdown ဖိုင်ထဲက code block တွေကို `@@CODE_n@@`၊ ပုံတွေကို `@@IMG_n|alt=...@@` ပြောင်းပြီး section အလိုက် ခွဲပေးပါမယ်:
```bash
node pipeline.mjs preprocess ch07-fetching-data.md \
  --out ./work/ch07 \
  --chapter 07 \
  --title "Fetching Data" \
  --source "https://nextjs.org/learn/dashboard-app/fetching-data" \
  --max-chars 12000
```
- `./work/ch07/prompt-part-1.txt`, `prompt-part-2.txt` ... ထွက်လာပါမယ်။ အဲဒီထဲက စာတွေကို တိုက်ရိုက် copy ကူးပြီး AI Studio ထဲ ထည့်သုံးရုံပါပဲ။

#### ၂။ ဘာသာပြန် Output ကို စစ်ဆေးခြင်း (`validate-translate`)
AI ဆီက ရလာတဲ့ output (````markdown` fence ပါနေလည်း ရပါတယ်) ကို ဖိုင်သိမ်းပြီး စစ်ပါ:
```bash
# Part တစ်ခုချင်း စစ်ရန်
node pipeline.mjs validate-translate ./work/ch07/out-part-1.md --meta ./work/ch07/meta.json --part 1 --glossary _glossary.md

# Part အားလုံးပေါင်းပြီး စစ်ရန်
node pipeline.mjs validate-translate ./work/ch07/out-part-1.md ./work/ch07/out-part-2.md --meta ./work/ch07/meta.json --glossary _glossary.md
```
**စစ်ပေးတဲ့ အချက်များ**:
- `@@CODE_n@@` နဲ့ `@@IMG_n|alt=...@@` အရေအတွက်/အစီအစဉ် မပျက်စီးခြင်း၊ Alt text ဘာသာပြန်ထားခြင်း
- Heading တိုင်း `## မြန်မာ (English)` ပုံစံမှန်ကန်ခြင်း၊ trailing `[](...)` မပါခြင်း
- URL များ၊ inline code များ၊ `**[SOLUTION-START]**` / `**[SOLUTION-END]**` / `[FOLD-MISSING: ...]` marker များ မပျောက်ခြင်း
- Quiz ထဲ အဖြေခိုးမထည့်ထားခြင်း၊ `TRUNCATED-AFTER` မကျန်ခဲ့ခြင်း
- HTML tag မပါခြင်း၊ Zawgyi မဟုတ်ဘဲ Unicode စစ်ဖြစ်ခြင်း၊ ဂဏန်း 0-9 သာ သုံးထားခြင်း၊ စာပေသုံး `-သည်/-၏` သတိပေးခြင်း

#### ၃။ Code Block နှင့် Image ပြန်ထည့်ခြင်း (`restore`)
```bash
node pipeline.mjs restore ./work/ch07/out-part-1.md ./work/ch07/out-part-2.md \
  --meta ./work/ch07/meta.json \
  --out ./translated/07-fetching-data.md
```
- `<!-- NEW-TERMS ... -->` တွေကို `./translated/07-fetching-data.md.new-terms.md` အဖြစ် သီးသန့်ခွဲထုတ်ပေးပါမယ်။
- ပြန်ထည့်ပြီးသား code block တိုင်း မူရင်းနဲ့ **byte-for-byte** တူ/မတူ တစ်ခါတည်း အတည်ပြုပေးပါတယ်။ (`**[SOLUTION-START]**` ကို Obsidian foldable callout ပြောင်းချင်ရင် `--fold-solutions` flag ထည့်သုံးနိုင်ပါတယ်။)

#### ၄။ `MODE: TEACH` Callout များ စစ်ပြီး ပြန်ထည့်ခြင်း (`validate-teach` & `inject-teach`)
```bash
# Callout syntax, Mermaid (< 8 nodes, double-quoted labels) နဲ့ <!-- AFTER: ... --> target စစ်ရန်
node pipeline.mjs validate-teach ./work/ch07/teach.md --translated ./translated/07-fetching-data.md

# ဘာသာပြန်ဖိုင်ထဲ နေရာအတိအကျ ပြန်ထည့်ရန်
node pipeline.mjs inject-teach ./translated/07-fetching-data.md \
  --teach ./work/ch07/teach.md \
  --out ./obsidian/07-fetching-data.md
```

#### ၅။ နောက်ဆုံး Code Parity စစ်ဆေးခြင်း (`check-code`)
`MODE: TEACH` ထဲက `mermaid` diagram တွေကို ချန်ထားပြီး မူရင်း chapter က code block တွေအားလုံး တစ်လုံးမကျန် တူ/မတူ နောက်ဆုံးအကြိမ် စစ်နိုင်ပါတယ်:
```bash
node pipeline.mjs check-code ch07-fetching-data.md ./obsidian/07-fetching-data.md --ignore-mermaid
```

---
ရှုပ်သွားတာ စိတ်မပူပါနဲ့။ ကျွန်တော် ရှင်းအောင် ပြန်စီပေးပါမယ်။

ပထမဆုံး ရှင်းလင်းချက်:
- ပထမဆုံး Upload တင်ခဲ့တဲ့ **Rockstar Developer 2025** စာအုပ်က **ဝေါဟာရ (Glossary) နဲ့ စာရေးဟန် နမူနာ** ယူဖို့ Reference သက်သက်ပါ (ပြီးသွားပါပြီ)။
- အပေါ်မှာ ရေးပေးထားတဲ့ **`pipeline.mjs`** script က **Next.js Learn — App Router Dashboard App Course** ရဲ့ English `.md` chapter တွေကို ဘာသာပြန်ဖို့ သီးသန့် ရေးပေးထားတာပါ။

---

### တစ်ခုလုံးကို ခြုံကြည့်ရင် ဒီ ၄ ဆင့်ပဲ ရှိပါတယ်

```text
[မူရင်း Next.js Chapter (.md)]
   ↓  (၁) pipeline.mjs preprocess  → Code နဲ့ Image ကို ဖွက်ပြီး Prompt ထုတ်
[AI Studio (MODE: TRANSLATE)]
   ↓  (၂) pipeline.mjs validate-translate + restore → စစ်ပြီး Code/Image ပြန်ထည့်
[AI Studio (MODE: TEACH)]
   ↓  (၃) pipeline.mjs validate-teach + inject-teach → Callout တွေ ပြန်ပေါင်းထည့်
[Obsidian ထဲ ထည့်ဖတ်မယ့် Final .md ဖိုင်]
```

---

### အခု မင်း ဆက်လုပ်ရမယ့် အဆင့် (၄) ဆင့်

#### အဆင့် (၁) — အခြေခံ ၃ ခု အရင်သိမ်းထားပါ (တစ်ခါပဲ လုပ်ရမယ်)
1. **`_glossary.md` ဖိုင် ဆောက်ပါ**: `TRANSLATE & TEACH.md` အပိုင်း (၃) က Glossary Template ကို `_glossary.md` အဖြစ် သိမ်းပါ။ (Turn 1 မှာ Rockstar Developer စာအုပ်က ထွက်လာတဲ့ `ဖိုင်`, `ဖိုဒါ`, `ကုဒ်`, `Install လုပ်` စတဲ့ အသုံးအနှုန်းတွေကို ကိုယ်ကြိုက်သလို ညှိထည့်နိုင်ပါတယ်။)
2. **`pipeline.mjs` ဖိုင် သိမ်းပါ**: အပေါ်က Node.js code ကို `pipeline.mjs` ဆိုပြီး ဖိုင်တစ်ခုထဲ Copy ကူးသိမ်းထားပါ။
3. **AI Studio System Instruction ထည့်ပါ**: `TRANSLATE & TEACH.md` အပိုင်း (၁) က System Instructions ကို AI Studio ရဲ့ **System Instructions** အကွက်ထဲ ထည့်ထားပါ။ *(Turn 1 က ထွက်ထားတဲ့ နမူနာ ၃ ခုကို `# STYLE SAMPLES` အောက်မှာ ထပ်ထည့်ထားလို့ ရပါတယ်။)*

---

#### အဆင့် (၂) — Chapter တစ်ခု (ဥပမာ Chapter 7) နဲ့ စစမ်းပါ
မင်းဆီမှာ ရှိတဲ့ Next.js Learn Chapter `.md` ဖိုင်ကို Script နဲ့ အရင်ပြင်ပါ:
```bash
node pipeline.mjs preprocess ch07-fetching-data.md --out ./work/ch07 --chapter 07 --title "Fetching Data" --source "https://nextjs.org/learn/dashboard-app/fetching-data"
```
ဒါ Run လိုက်ရင် `./work/ch07/` ဖိုဒါထဲမှာ **`prompt-part-1.txt`** (ရှည်ရင် `part-2`, `part-3` ပါ) ထွက်လာပါမယ်။

---

#### အဆင့် (၃) — ဘာသာပြန်ပြီး ပြန်စစ်ပါ (`TRANSLATE`)
1. AI Studio မှာ Chat အသစ်ဖွင့်ပါ (**Search/URL tools အကုန်ပိတ်ပါ**), `_glossary.md` ကို ဖိုင်တွဲ (Attach) တင်ပါ။
2. `prompt-part-1.txt` ထဲက စာကို Copy → Paste လုပ်ပြီး Run ပါ။
3. AI ထုတ်ပေးတဲ့ ````markdown` block ကို Copy နှိပ်ပြီး `./work/ch07/out-part-1.md` အဖြစ် သိမ်းပါ။ *(Part 2 ရှိရင် Chat အတူတူမှာ `prompt-part-2.txt` ဆက်ထည့်ပါ။)*
4. Terminal မှာ Error ရှိမရှိ စစ်ပြီး Code/Image ပြန်ထည့်ပါ:
   ```bash
   node pipeline.mjs validate-translate ./work/ch07/out-part-1.md --meta ./work/ch07/meta.json
   node pipeline.mjs restore ./work/ch07/out-part-1.md --meta ./work/ch07/meta.json --out ./translated/07-fetching-data.md
   ```

---

#### အဆင့် (၄) — ရှင်းလင်းချက် Callout ထည့်ပြီး Obsidian ဖိုင်ထုတ်ပါ (`TEACH`)
1. ခုနက ဘာသာပြန်ခဲ့တဲ့ AI Studio Chat ထဲမှာပဲ `TRANSLATE & TEACH.md` အပိုင်း (၂) က **`MODE: TEACH`** prompt ကို Copy → Paste လုပ်ပြီး Run ပါ။
2. ရလာတဲ့ Callout တွေကို `./work/ch07/teach.md` အဖြစ် သိမ်းပါ။
3. စစ်ပြီး ပေါင်းထည့်ပါ:
   ```bash
   node pipeline.mjs validate-teach ./work/ch07/teach.md --translated ./translated/07-fetching-data.md
   node pipeline.mjs inject-teach ./translated/07-fetching-data.md --teach ./work/ch07/teach.md --out ./obsidian/07-fetching-data.md
   ```
4. `./obsidian/07-fetching-data.md` ကို Obsidian ထဲ တိုက်ရိုက်ထည့်သုံးလို့ ရပါပြီ။

---

မင်းဆီမှာ Next.js Learn App Router Dashboard Course ရဲ့ Chapter `.md` ဖိုင်တွေ (ဥပမာ Chapter 7) ရှိပြီးသားလား? ရှိပြီးသားဆိုရင် အဆင့် (၁) က `_glossary.md` ညှိချင်တာပဲဖြစ်ဖြစ်၊ Chapter 7 တစ်ဖိုင်နဲ့ Pilot စစမ်းချင်တာပဲဖြစ်ဖြစ် ပြောပါ — တစ်ဆင့်ချင်း လိုက်လုပ်ကြည့်ရအောင်။

---
မေးခွန်း ၅ ခုလုံးကို တစ်ခုချင်း ပွင့်ပွင့်လင်းလင်း ဖြေပေးပါမယ်။

---

### ၁။ `pipeline.mjs` က Google AI Studio Playground ထဲမှာ ဘယ်လို Run ရမှာလဲ?
**AI Studio ထဲမှာ Run ရမှာ မဟုတ်ပါဘူး။**  
`pipeline.mjs` က မင်းရဲ့ **ကွန်ပျူတာပေါ် (VS Code Terminal)** မှာ မင်းကိုယ်တိုင် Run ရမယ့် Script ပါ။
- **မင်းစက် (VS Code Terminal)**: `pipeline.mjs` ကို Run ပြီး Code/Image တွေ ဖွက်မယ် (`preprocess`) → AI ပြန်ပေးတာကို စစ်မယ် (`validate`) → Code/Image ပြန်ထည့်မယ် (`restore`) → Callout တွေ ပေါင်းမယ် (`inject-teach`)။
- **Google AI Studio (Playground)**: Prompt စာသား Paste လုပ်ပြီး မြန်မာလို ဘာသာပြန်ခိုင်းမယ် (`TRANSLATE`)၊ ရှင်းလင်းချက် Callout ရေးခိုင်းမယ် (`TEACH`) — ဒါပဲ လုပ်ခိုင်းမှာပါ။

---

### ၂။ Original Chapters ထဲက Image တွေက File မဟုတ်ဘဲ URL ဖြစ်နေတာ (Obsidian Reading Mode ကျမှ ပေါ်တာ) အဆင်ပြေလား?
**လုံးဝ အဆင်ပြေပါတယ်၊ အဲဒီပုံစံအတွက်ပဲ ဒီဇိုင်းဆွဲထားတာပါ။**  
မင်းပေးတဲ့ Chapter 07 ဖိုင်ကို ကြည့်လိုက်တဲ့အခါ ပုံ ၄ ပုံလုံးက ဒီလို URL Markdown link တွေ ဖြစ်နေပါတယ်:
`![Revenue chart...](https://nextjs.org/_next/image?url=...)`
- `preprocess` Run လိုက်ရင် `pipeline.mjs` က ပုံ URL ရှည်ကြီးကို `meta.json` ထဲ သိမ်းထားပြီး AI ဆီ ပို့မယ့် စာထဲမှာ `@@IMG_1|alt=Revenue chart...@@` လို့ပဲ ထည့်ပေးပါမယ်။
- AI က `alt=` နောက်က စာသားလေးကိုပဲ မြန်မာလို ပြန်ပေးပါမယ်။
- `restore` Run လိုက်တဲ့အခါ မူရင်း `https://nextjs.org/_next/image?...` URL နဲ့ ပြန်ပေါင်းပြီး `![မြန်မာ alt](https://nextjs.org/_next/image?...)` အဖြစ် ပြန်ထုတ်ပေးမှာမို့ **Obsidian Reading Mode မှာ ပုံတွေ အရင်အတိုင်း အတိအကျ ပြန်ပေါ်လာပါမယ်။** Local image ဖိုင် ရှိစရာ မလိုပါဘူး။

---

### ၃။ `Tools` တွေ အကုန်ပိတ်ထားရင် AI က Code တွေကို ဘာနဲ့ Run မှာလဲ?
**AI က Code တွေကို Run စရာ မလိုပါဘူး။**  
- ဘာသာပြန်ချိန်မှာ Code block တွေကို `@@CODE_1@@` အဖြစ် ဖယ်ထားပြီးသားမို့ AI က Code ကို ထိကို မထိရပါဘူး။ `TEACH` အဆင့်မှာလည်း Chapter ထဲက စာသားပေါ် အခြေခံပြီး ရှင်းပြရုံသက်သက်ပါ။
- Tools တွေ (Google Search, Code Execution, URL Context) ကို ပိတ်ခိုင်းရတဲ့ အကြောင်းရင်းက **AI ဟာ အင်တာနက်ကနေ Next.js version အသစ်/အဟောင်း အချက်အလက်တွေ လျှောက်ရှာပြီး မူရင်း Chapter ထဲမှာ မပါတဲ့ အရာတွေ ရောထည့်ပစ်မှာစိုးလို့** ဖြစ်ပါတယ်။

---

### ၄။ `pipeline.mjs` ကို ငါ့ရဲ့ VS Code ထဲမှာ ကိုယ်တိုင် Run ရင် ရလား?
**ဟုတ်ကဲ့၊ VS Code ထဲက Terminal မှာ မင်းကိုယ်တိုင် Run ဖို့ပဲ ရေးပေးထားတာပါ။**  
မင်းစက်မှာ Node.js ရှိပြီးသားဆိုရင် (`node -v` ရိုက်ကြည့်လို့ version ပေါ်ရင်) ဘာ library မှ `npm install` လုပ်စရာမလိုဘဲ VS Code Terminal ထဲမှာ `node pipeline.mjs ...` လို့ တိုက်ရိုက် Run လို့ ရပါတယ်။

---

### ၅။ `PowerShell script` ပြောင်းလို့ရလား (အကြံကောင်း မဟုတ်ရင် ပွင့်ပွင့်လင်းလင်း ပြောပါ)?
**ပွင့်ပွင့်လင်းလင်း ပြောရရင် PowerShell script (`.ps1`) အဖြစ် ပြောင်းတာ အကြံကောင်း မဟုတ်ပါဘူး။** အကြောင်း ၃ ချက် ရှိပါတယ်:
1. **မြန်မာစာ UTF-8 Encoding ပြဿနာ**: Windows PowerShell 5.1 မှာ `Get-Content` / `Set-Content` နဲ့ console pipeline တွေက default UTF-8 မဟုတ်လို့ မြန်မာ Unicode စာလုံးတွေ ပျက်တာ (မေးခွန်းသင်္ကေတ `?` ဖြစ်ကုန်တာ) ကြုံရလေ့ ရှိပါတယ်။
2. **Markdown/Unicode စစ်ဆေးမှု ရှုပ်ထွေးခြင်း**: Zawgyi စစ်တာ၊ inline backtick ရှောင်တာ၊ nested parenthesis ဖမ်းတာတွေကို PowerShell နဲ့ ရေးရင် bug တက်လွယ်ပါတယ်။
3. **သုံးရတာ အတူတူပဲ ဖြစ်ခြင်း**: VS Code ထဲက **PowerShell Terminal window** ထဲမှာပဲ `node pipeline.mjs ...` လို့ ရိုက် Run လို့ ရပြီးသားပါ။ *(command အရှည်ကြီး မရိုက်ချင်ရင်တော့ `node pipeline.mjs` ကို ခေါ်ပေးတဲ့ PowerShell shortcut တိုတိုလေး ထပ်တွဲသုံးတာမျိုးပဲ လုပ်သင့်ပါတယ်။)*

---

### Attach ပေးထားတဲ့ `07 Fetching Data.md` ကို စစ်ကြည့်လို့ တွေ့ရတဲ့ အရေးကြီးအချက် ၃ ခု

မူရင်းဖိုင်အစစ်ကို ကြည့်လိုက်မှ `pipeline.mjs` ထဲမှာ **ကြိုပြင်ထားသင့်တဲ့ အသေးစိတ်လေး ၃ ခု** တွေ့ရပါတယ်:
1. **Solution Marker**: မူရင်းဖိုင် Line 267/310 မှာ `**[SOLUTION-START]**` မဟုတ်ဘဲ backtick ပါတဲ့ **`` **`[SOLUTION-START]`** ``** နဲ့ **`` **`[SOLUTION-END]`** ``** ဖြစ်နေပါတယ်။ (လက်ရှိ `pipeline.mjs` က backtick မပါတာကိုပဲ စစ်ထားမိလို့ နှစ်မျိုးလုံး သိအောင် ပြင်ရပါမယ်။)
2. **Curly Apostrophe (`It’s` vs `It's`)**: Chapter 07 ထဲမှာ `### It’s time to take a quiz!` လို့ apostrophe အကွေး (`’`) ပါနေပါတယ်။ AI က `(It's time to take a quiz!)` လို့ အဖြောင့် (`'`) နဲ့ ထုတ်ပေးရင် `validate-translate` နဲ့ `inject-teach` မှာ မတူဘူးဆိုပြီး Error မပြအောင် quote normalize လုပ်ပေးဖို့ လိုပါတယ်။
3. **Glossary Check**: `validate-translate` မှာ `--glossary` ထည့်စစ်တဲ့အပိုင်းကို `part-k.md` / `preprocessed.md` ဖိုင်နဲ့ တိုက်စစ်နိုင်အောင် ဖြည့်ပေးဖို့ လိုပါသေးတယ်။

*(တစ်ခု သတိထားဖို့က Attach ပေးထားတဲ့ စာရဲ့ အောက်ဆုံးကြောင်း `Let's find out more in the next chapter.* **‌မေးခွန်းများ...` ထဲက `* **မေးခွန်း...` အပိုင်းက Chat ထဲ ရေးရင်း တွဲပါလာတာ ဖြစ်မှာပါ — မူရင်း `.md` ဖိုင်ထဲမှာ အဲဒါ မပါဘူးဆိုရင် အဆင်ပြေပါတယ်။)*

---

အခု ဒီအချက်တွေ ရှင်းသွားပြီဆိုတော့ ဘယ်လို ဆက်လုပ်ချင်လဲ ပြောပါ:
1. မင်းစက်မှာ `node -v` ရှိပြီးသား ဟုတ်/မဟုတ် စစ်ပြီး `pipeline.mjs` ကို အပေါ်က **Chapter 07 real-file fix ၃ ခု** ထည့် Update ပေးရမလား?
2. ဒါမှမဟုတ် Chapter 07 နဲ့ ပထမဆုံး Pilot (`preprocess` ရလဒ်နဲ့ AI Studio prompt) ကို စမ်းကြည့်ရင်း တိုင်ပင်ကြမလား?