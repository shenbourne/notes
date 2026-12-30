import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMarkdownRenderer } from 'vitepress';
import MarkdownIt from 'markdown-it';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DEFAULT_SOURCE_DIR = 'D:\\Users\\Obsidian\\Notebook\\学习笔记\\学习笔记';

export const NOTES = [
  {
    rel: '「复变函数」复习笔记.md',
    dest: 'docs/complex-analysis.md',
    url: '/complex-analysis',
    title: '「复变函数」复习笔记',
    searchDir: '',
    markers: ['## 2 初等函数'],
  },
  {
    rel: '「概率统计」复习笔记.md',
    dest: 'docs/probability-statistics.md',
    url: '/probability-statistics',
    title: '「概率统计」复习笔记',
    searchDir: '',
    markers: ['## 1 概率论的基本概念'],
  },
  {
    rel: '「理论力学」复习笔记.md',
    dest: 'docs/theoretical-mechanics.md',
    url: '/theoretical-mechanics',
    title: '「理论力学」复习笔记',
    searchDir: '',
    markers: ['## 1 静力学'],
  },
  {
    rel: '「线性代数」复习笔记.md',
    dest: 'docs/linear-algebra.md',
    url: '/linear-algebra',
    title: '「线性代数」复习笔记',
    searchDir: '',
    markers: ['## 一、行列式常考题型'],
  },
  {
    rel: '「基础物理学」复习笔记/「大学物理」Chapter 1 动力学.md',
    altRels: ['「基础物理学」复习笔记/Chapter 1 动力学.md'],
    dest: 'docs/physics/ch1-dynamics.md',
    url: '/physics/ch1-dynamics',
    title: '「大学物理」Chapter 1 动力学',
    searchDir: '「基础物理学」复习笔记',
    markers: ['## 1 质点动力学'],
  },
  {
    rel: '「基础物理学」复习笔记/「大学物理」Chapter 2 电磁学.md',
    altRels: ['「基础物理学」复习笔记/Chapter 2 电磁学.md'],
    dest: 'docs/physics/ch2-electromagnetism.md',
    url: '/physics/ch2-electromagnetism',
    title: '「大学物理」Chapter 2 电磁学',
    searchDir: '「基础物理学」复习笔记',
    markers: ['## 4 静电场'],
  },
  {
    rel: '「基础物理学」复习笔记/「大学物理」Chapter 3 热学.md',
    altRels: ['「基础物理学」复习笔记/Chapter 3 热学.md'],
    dest: 'docs/physics/ch3-thermodynamics.md',
    url: '/physics/ch3-thermodynamics',
    title: '「大学物理」Chapter 3 热学',
    searchDir: '「基础物理学」复习笔记',
    markers: ['## 7 气体动理论'],
  },
  {
    rel: '「基础物理学」复习笔记/「大学物理」Chapter 4 振动与波.md',
    altRels: ['「基础物理学」复习笔记/Chapter 4 振动与波.md'],
    dest: 'docs/physics/ch4-waves.md',
    url: '/physics/ch4-waves',
    title: '「大学物理」Chapter 4 振动与波',
    searchDir: '「基础物理学」复习笔记',
    markers: ['## 9 机械振动'],
  },
  {
    rel: '「基础物理学」复习笔记/「大学物理」Chapter 5 光学.md',
    altRels: ['「基础物理学」复习笔记/Chapter 5 光学.md'],
    dest: 'docs/physics/ch5-optics.md',
    url: '/physics/ch5-optics',
    title: '「大学物理」Chapter 5 光学',
    searchDir: '「基础物理学」复习笔记',
    markers: ['## 12 光的干涉'],
  },
  {
    rel: '「基础物理学」复习笔记/「大学物理」Chapter 6 近代物理.md',
    altRels: ['「基础物理学」复习笔记/Chapter 6 近代物理.md'],
    dest: 'docs/physics/ch6-modern-physics.md',
    url: '/physics/ch6-modern-physics',
    title: '「大学物理」Chapter 6 近代物理',
    searchDir: '「基础物理学」复习笔记',
    markers: ['## 3 相对论基础'],
  },
  {
    rel: '「数学分析」复习笔记/《数学分析+I》复习笔记.md',
    altRels: ['「数学分析」复习笔记/《数学分析 I》复习笔记.md'],
    dest: 'docs/calculus/part-1.md',
    url: '/calculus/part-1',
    title: '《数学分析 I》复习笔记',
    searchDir: '「数学分析」复习笔记',
    uuid: '019ee822-e9a2-710b-ba16-094d66c69dd3',
    markers: ['## 1 数列的极限', '## 2 无穷小与无穷大'],
  },
  {
    rel: '「数学分析」复习笔记/《数学分析+II》复习笔记.md',
    altRels: ['「数学分析」复习笔记/《数学分析 II》复习笔记.md'],
    dest: 'docs/calculus/part-2.md',
    url: '/calculus/part-2',
    title: '《数学分析 II》复习笔记',
    searchDir: '「数学分析」复习笔记',
    uuid: '019ee862-69ec-7388-9d1b-9abce81f7121',
    markers: ['## 8 不定积分', '## 9 定积分'],
  },
  {
    rel: '「数学分析」复习笔记/《数学分析+III》复习笔记.md',
    altRels: ['「数学分析」复习笔记/《数学分析 III》复习笔记.md'],
    dest: 'docs/calculus/part-3.md',
    url: '/calculus/part-3',
    title: '《数学分析 III》复习笔记',
    searchDir: '「数学分析」复习笔记',
    uuid: '019ee876-c0ac-704d-85c3-46840b90fecf',
    markers: ['## 15 多元函数的极限与连续', '## 16 多元函数微分学'],
  },
  {
    rel: '「数学分析」复习笔记/《数学分析进阶》复习笔记.md',
    dest: 'docs/calculus/advanced.md',
    url: '/calculus/advanced',
    title: '《数学分析进阶》复习笔记',
    searchDir: '「数学分析」复习笔记',
    markers: ['## 微分方程', '## Fourier 级数'],
  },
];

const LINK_TARGET_URLS = new Map();
for (const note of NOTES) {
  const base = path.posix.basename(note.rel, '.md');
  LINK_TARGET_URLS.set(base, note.url);
  LINK_TARGET_URLS.set(note.title, note.url);
  for (const alt of note.altRels ?? []) {
    LINK_TARGET_URLS.set(path.posix.basename(alt, '.md'), note.url);
  }
}
LINK_TARGET_URLS.set('《数学分析+I》复习笔记', '/calculus/part-1');
LINK_TARGET_URLS.set('《数学分析+II》复习笔记', '/calculus/part-2');
LINK_TARGET_URLS.set('《数学分析+III》复习笔记', '/calculus/part-3');

const CALLOUT_TYPES = {
  note: 'info',
  abstract: 'info',
  summary: 'info',
  tldr: 'info',
  info: 'info',
  todo: 'info',
  example: 'info',
  quote: 'info',
  cite: 'info',
  tip: 'tip',
  hint: 'tip',
  important: 'tip',
  success: 'tip',
  check: 'tip',
  done: 'tip',
  question: 'warning',
  help: 'warning',
  faq: 'warning',
  warning: 'warning',
  caution: 'warning',
  attention: 'warning',
  failure: 'danger',
  fail: 'danger',
  missing: 'danger',
  danger: 'danger',
  error: 'danger',
  bug: 'danger',
};

function stripFrontmatter(markdown) {
  const text = markdown.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (!text.startsWith('---\n')) return text;
  const end = text.indexOf('\n---', 4);
  if (end === -1) return text;
  const after = text.slice(end + 4);
  if (!/^[ \t]*(?:\n|$)/.test(after)) return text;
  return after.replace(/^[ \t]*\n/, '');
}

function resolveSourcePath(entry, sourceDir) {
  for (const rel of [entry.rel, ...(entry.altRels ?? [])]) {
    const abs = path.resolve(sourceDir, rel);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) return abs;
  }

  const searchDir = path.resolve(sourceDir, entry.searchDir);
  const candidates = fs
    .readdirSync(searchDir)
    .filter((name) => name.endsWith('.md') && name !== 'README.md')
    .map((name) => path.join(searchDir, name));

  const matches = [];
  for (const file of candidates) {
    const raw = fs.readFileSync(file, 'utf8');
    if (entry.uuid && raw.includes(`id: ${entry.uuid}`)) {
      matches.unshift(file);
      continue;
    }
    const normalizeH2Numbers = (s) => s.replace(/^##\s+\d+\s+/gm, '## ');
    const body = normalizeH2Numbers(stripFrontmatter(raw));
    if (entry.markers.every((marker) => body.includes(normalizeH2Numbers(marker)))) matches.push(file);
  }
  if (matches.length === 1) return matches[0];
  throw new Error(`无法唯一定位源笔记 ${entry.title}（候选数：${matches.length}）`);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function decodeHtml(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function splitImageAlt(alt) {
  const parts = [];
  let current = '';
  for (let i = 0; i < alt.length; i += 1) {
    if (alt[i] === '\\' && alt[i + 1] === '|') {
      parts.push(current);
      current = '';
      i += 1;
    } else if (alt[i] === '|') {
      parts.push(current);
      current = '';
    } else {
      current += alt[i];
    }
  }
  parts.push(current);
  return parts;
}

function imageInfo(altRaw, url) {
  const parts = splitImageAlt(altRaw).map((part) => part.trim());
  const mods = parts.slice(1);
  const baseAlt = parts[0] || decodeURIComponent(path.basename(new URL(url).pathname)) || 'image';
  const widthPart = mods.find((mod) => /^\d+(?:\.\d+)?(?:px)?$/i.test(mod));
  const width = widthPart ? parseInt(widthPart, 10) : null;
  const wrapRight = mods.some((mod) => mod.toLowerCase() === 'wrap-right');
  const wrapLeft = mods.some((mod) => mod.toLowerCase() === 'wrap-left');
  const wrapBlock = mods.some((mod) => mod.toLowerCase() === 'wrap-block');
  const gap0 = mods.some((mod) => mod.toLowerCase() === 'gap-0');
  return { alt: baseAlt, url, width, wrapRight, wrapLeft, wrapBlock, gap0 };
}

function buildImageMarkup(info, mode) {
  const src = escapeHtml(info.url);
  const alt = escapeHtml(info.alt);
  if (mode === 'table' || mode === 'list') {
    const cls =
      mode === 'table'
        ? 'obsidian-image obsidian-image--table'
        : 'obsidian-image obsidian-image--list-inline';
    const style = info.width ? ` style="max-width: min(100%, ${info.width}px); height: auto;"` : '';
    return `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy"${style} />`;
  }
  if (info.wrapRight || info.wrapLeft) {
    const side = info.wrapRight ? 'wrap-right' : 'wrap-left';
    const classes = [
      'obsidian-image',
      `obsidian-image--${side}`,
      ...(info.gap0 ? ['obsidian-image--gap-0'] : []),
    ].join(' ');
    const width = info.width ?? 240;
    return `<figure class="${classes}" style="--image-wrap-width: ${width}px;"><img src="${src}" alt="${alt}" loading="lazy" /></figure>`;
  }
  if (info.wrapBlock) {
    const classes = ['obsidian-image obsidian-image--wrap-block', info.gap0 ? 'obsidian-image--gap-0' : '']
      .filter(Boolean)
      .join(' ');
    const maxWidth = info.width ? ` style="max-width: ${info.width}px;"` : '';
    return `<figure class="${classes}"${maxWidth}><img src="${src}" alt="${alt}" loading="lazy" /></figure>`;
  }
  const maxWidth = info.width ? ` style="max-width: ${info.width}px;"` : '';
  return `<figure class="obsidian-image obsidian-image--center"${maxWidth}><img src="${src}" alt="${alt}" loading="lazy" /></figure>`;
}

function transformImagesOnLine(line) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('<figure')) return [line];
  const regex = /!\[([^\]]*)\]\(([^)\s]+)\)/g;
  const matches = [...line.matchAll(regex)];
  if (!matches.length) return [line];

  if (/^\|/.test(trimmed)) {
    return [
      line.replace(regex, (_, alt, url) => buildImageMarkup(imageInfo(alt, url), 'table')),
    ];
  }
  if (/^(?:[-*+]|\d+\.)\s+/.test(trimmed)) {
    return [
      line.replace(regex, (_, alt, url) => buildImageMarkup(imageInfo(alt, url), 'list')),
    ];
  }

  const rest = line.replace(regex, '').replace(/^\s*>\s*$/, '').trim();
  if (!rest) {
    return matches.flatMap((match, idx) => {
      const figure = buildImageMarkup(imageInfo(match[1], match[2]), 'block');
      return idx === 0 ? ['', figure, ''] : ['', figure, ''];
    });
  }

  const out = [];
  let cursor = 0;
  for (const match of matches) {
    const before = line.slice(cursor, match.index).replace(/\s+$/, '');
    if (before.trim()) out.push(before);
    out.push('', buildImageMarkup(imageInfo(match[1], match[2]), 'block'), '');
    cursor = match.index + match[0].length;
  }
  const tail = line.slice(cursor).trim();
  if (tail) out.push(tail);
  return out;
}

function transformAnchorsOnLine(line) {
  if (/^<span id="block-/.test(line.trim())) return line;
  const wholeBlock = line.match(/^(\s*(?:>\s*)?)\^([^\s^]+(?:\s+[^\s^]+){0,3})\s*$/);
  if (wholeBlock) {
    const id = wholeBlock[2].replace(/\s+/g, '');
    if (/^[A-Za-z0-9-]{4,}$/.test(id)) {
      const prefix = wholeBlock[1].includes('>') ? wholeBlock[1] : '';
      return `${prefix}<span id="block-${id}"></span>`;
    }
  }
  return line.replace(/[ \t]+\^([A-Za-z0-9][A-Za-z0-9-]{3,})[ \t]*$/, ' <span id="block-$1"></span>');
}

function cleanTex(tex) {
  return tex
    .trim()
    .replace(/@\{[^{}]*\}/g, '')
    .replace(/\\left\{/g, '\\left\\{')
    .replace(/\\right\}/g, '\\right\\}')
    .replace(/(?<!\\)\\</g, '\\lt ')
    .replace(/(?<!\\)\\>/g, '\\gt ');
}

function cleanInlineTex(tex) {
  let cleaned = cleanTex(tex)
    .replace(/\\begin\{align\*?\}/g, '\\begin{aligned}')
    .replace(/\\end\{align\*?\}/g, '\\end{aligned}')
    .replace(/(?:\\\\)*\\$/, (run) => run.slice(0, -1));
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  while (cleaned.endsWith('\\')) cleaned = cleaned.slice(0, -1).trimEnd();
  return cleaned;
}

function escapeMathPipesForTable(tex) {
  let out = '';
  let slashes = 0;
  for (const ch of tex) {
    if (ch === '\\') {
      out += ch;
      slashes += 1;
      continue;
    }
    if (ch === '|' && slashes % 2 === 0) out += '\\';
    out += ch;
    slashes = 0;
  }
  return out;
}

function isTableRowPrefix(prefix) {
  return /^\s*(?:>\s*)?\|/.test(prefix);
}

const layoutParser = new MarkdownIt({ html: true });
const containerPrefix = /^(?:[ \t]*(?:>[ \t]?|(?:[-+*]|\d{1,9}[.)])[ \t]+))*/;

function displayMathLines(text, stash) {
  const formulas = [];
  const masked = text.replace(/(?<!\\)\$\$([\s\S]*?)(?<!\\)\$\$/g, (_, tex) => {
    formulas.push(tex);
    return `\uE000DISPLAY${formulas.length - 1}\uE001`;
  });
  const lines = masked.split('\n');
  const contexts = lines.map(() => ({}));
  for (const token of layoutParser.parse(masked, {})) {
    if (!token.map) continue;
    const [start, end] = token.map;
    if (token.type === 'list_item_open' || token.type === 'blockquote_open') {
      const prefix = lines[start].match(containerPrefix)[0];
      const continuation = prefix.replace(/(?:[-+*]|\d{1,9}[.)])[ \t]+/g,
        (marker) => ' '.repeat(marker.replace(/\t/g, '    ').length),
      );
      for (let index = start; index < end; index += 1) contexts[index].continuation = continuation;
    } else if (token.type === 'table_open' || token.type === 'heading_open') {
      for (let index = start; index < end; index += 1) contexts[index].inline = token.type;
    }
  }
  return lines.flatMap((line, index) => {
    const fragments = line.split(/\uE000DISPLAY(\d+)\uE001/g);
    if (fragments.length === 1) return [line];
    const { continuation = '', inline } = contexts[index];
    const quoteDepth = (continuation.match(/>/g) ?? []).length;
    const quotePrefix = new RegExp(`^(?:[ \\t]*>[ \\t]?){${quoteDepth}}`);
    const cleanDisplayTex = (tex) => cleanTex(tex.split('\n').map((part, lineIndex) =>
      quoteDepth && lineIndex > 0 ? part.replace(quotePrefix, '') : part,
    ).join('\n').replace(/(?:\\[ \t]+)+\s*$/, ''));
    if (inline) {
      return [fragments.map((part, partIndex) => {
        if (partIndex % 2 === 0) return part;
        const tex = cleanDisplayTex(formulas[Number(part)]).replace(/\s*\n\s*/g, ' ');
        return stash(`$$${inline === 'table_open' ? escapeMathPipesForTable(tex) : tex}$$`);
      }).join('')];
    }
    const leading = fragments[0];
    const structuralPrefix = leading.match(containerPrefix)[0];
    const hasLeadingText = leading.slice(structuralPrefix.length).trim().length > 0;
    const output = hasLeadingText ? [leading.trimEnd()] : [];
    for (let partIndex = 1; partIndex < fragments.length; partIndex += 2) {
      const tex = cleanDisplayTex(formulas[Number(fragments[partIndex])]);
      const opening = partIndex === 1 && !hasLeadingText && structuralPrefix
        ? structuralPrefix
        : continuation;
      output.push(stash([
        `${opening}\`\`\`math`,
        ...tex.split('\n').map((part) => continuation + part),
        `${continuation}\`\`\``,
      ].join('\n')));
      const suffix = fragments[partIndex + 1].trim();
      if (suffix) output.push(continuation + suffix);
    }
    return output;
  }).join('\n');
}

function normalizeMath(text) {
  const stored = [];
  const stash = (value) => {
    const token = `\uE000MATH${stored.length}\uE001`;
    stored.push(value);
    return token;
  };

  let result = displayMathLines(text, stash);
  result = result.replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (full, inner, offset, source) => {
    if (!inner.trim()) return full;
    const lineStart = source.lastIndexOf('\n', offset - 1) + 1;
    const prefix = source.slice(lineStart, offset);
    const cleaned = cleanInlineTex(inner);
    const finalTex = isTableRowPrefix(prefix) ? escapeMathPipesForTable(cleaned) : cleaned;
    return stash(`$${finalTex}$`);
  });

  result = result.replace(/\uE000MATH(\d+)\uE001/g, (_, i) => stored[Number(i)]);
  return result;
}

function transformWikilinks(text, currentEntry, slugForHeading) {
  return text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, targetRaw, aliasRaw) => {
    const target = targetRaw.trim();
    const label = (aliasRaw ?? '').trim();
    const hashIdx = target.indexOf('#');
    const filePart = hashIdx === -1 ? target : target.slice(0, hashIdx);
    const sub = hashIdx === -1 ? '' : target.slice(hashIdx + 1);
    const basePrefix = filePart
      ? LINK_TARGET_URLS.get(filePart) ?? LINK_TARGET_URLS.get(filePart.replace(/\.md$/, '')) ?? ''
      : '';

    let href;
    if (!sub) {
      href = basePrefix || currentEntry.url;
    } else if (sub.startsWith('^')) {
      const blockId = sub.slice(1).replace(/\s+/g, '');
      href = `${basePrefix || ''}#block-${blockId}`;
    } else {
      const slug = slugForHeading(sub);
      href = `${basePrefix || ''}#${slug}`;
    }
    const textLabel = label || sub || filePart;
    return `[${textLabel.replace(/[\[\]]/g, '')}](${encodeURI(href).replace(/%23/g, '#')})`;
  });
}

function transformPlainLines(lines) {
  const output = [];
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const calloutMatch = line.match(/^\s{0,3}>\s*\[!([A-Za-z]+)\][ \t]*(.*)$/);
    if (calloutMatch) {
      const bodyLines = [];
      while (i + 1 < lines.length && /^\s{0,3}>/.test(lines[i + 1])) {
        i += 1;
        bodyLines.push(lines[i].replace(/^\s{0,3}>[ \t]?/, ''));
      }
      const rawType = calloutMatch[1].toLowerCase();
      const vpType = CALLOUT_TYPES[rawType] ?? 'info';
      const title = (calloutMatch[2] || calloutMatch[1]).trim();
      let containerType = vpType;
      if (title.startsWith('定义')) containerType = 'definition';
      else if (title.startsWith('定理')) containerType = 'theorem';
      const inner = transformPlainLines(bodyLines)
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      output.push('', `::: ${containerType} ${title}`, '', inner, ':::', '');
      continue;
    }
    for (const imageLine of transformImagesOnLine(line)) {
      output.push(transformAnchorsOnLine(imageLine));
    }
  }

  return output;
}

function normalizeLinks(text, slugForHeading) {
  const headingSlugs = new Map();
  for (const line of text.split('\n')) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*$/);
    if (!match) continue;
    const plain = match[1].replace(/\$\$.*?\$\$|\$[^$]*\$/g, '').trim();
    const slug = slugForHeading(plain);
    headingSlugs.set(plain, slug);
    headingSlugs.set(match[1], slug);
  }
  return text.replace(/\]\(#([^)\s]+)\)/g, (full, rawHash) => {
    let decoded = rawHash.replace(/\+/g, ' ');
    try {
      decoded = decodeURIComponent(decoded);
    } catch {
      // keep raw fragment
    }
    const slug = headingSlugs.get(decoded);
    return slug ? `](#${encodeURI(slug).replace(/%23/g, '#')})` : full;
  });
}

export function transformNote(rawMarkdown, entry, slugForHeading) {
  const body = stripFrontmatter(rawMarkdown);
  const codeBlocks = [];
  const inlineCodes = [];

  let protectedText = body.replace(
    /^(?:```|~~~)[^\n]*\n[\s\S]*?^(?:```|~~~)[ \t]*$/gm,
    (block) => {
      const token = `\uE000CODEBLOCK${codeBlocks.length}\uE001`;
      codeBlocks.push(block.replace(/^(```|~~~)plantuml\b/, '$1text'));
      return `\n\n${token}\n\n`;
    },
  );
  protectedText = protectedText.replace(/`[^`\n]*`/g, (span) => {
    const token = `\uE000INLINECODE${inlineCodes.length}\uE001`;
    inlineCodes.push(span);
    return token;
  });

  const structured = transformPlainLines(protectedText.split('\n')).join('\n').replace(/\n{3,}/g, '\n\n');
  const transformed = normalizeLinks(
    normalizeMath(transformWikilinks(structured, entry, slugForHeading)),
    slugForHeading,
  );
  const restored = transformed
    .replace(/\uE000CODEBLOCK(\d+)\uE001/g, (_, i) => codeBlocks[Number(i)])
    .replace(/\uE000INLINECODE(\d+)\uE001/g, (_, i) => inlineCodes[Number(i)])
    .trim();

  const frontmatter = `---\ntitle: ${JSON.stringify(entry.title)}\n---`;
  return `${frontmatter}\n\n# ${entry.title}\n\n${restored}\n`;
}

export async function syncObsidian({ sourceDir, rootDir = ROOT_DIR, log = console.log } = {}) {
  const src = sourceDir || process.env.OBSIDIAN_NOTES_DIR || DEFAULT_SOURCE_DIR;
  const docsDir = path.join(rootDir, 'docs');
  const md = await createMarkdownRenderer(docsDir);
  const slugCache = new Map();
  const slugForHeading = (heading) => {
    if (slugCache.has(heading)) return slugCache.get(heading);
    const html = md.render(`## ${heading}\n`);
    const match = html.match(/<h2 id="([^"]+)"/);
    const slug = match ? decodeHtml(match[1]) : heading.trim().toLowerCase().replace(/\s+/g, '-');
    slugCache.set(heading, slug);
    return slug;
  };

  const summary = [];
  const pendingWrites = [];
  for (const entry of NOTES) {
    const sourcePath = resolveSourcePath(entry, src);
    const raw = fs.readFileSync(sourcePath, 'utf8');
    const output = transformNote(raw, entry, slugForHeading);
    const destAbs = path.join(rootDir, entry.dest);
    pendingWrites.push({ destAbs, output });
    summary.push({
      title: entry.title,
      source: sourcePath,
      dest: entry.dest,
      url: entry.url,
      images: (output.match(/<img\b/g) ?? []).length,
      wrapRight: (output.match(/obsidian-image--wrap-right/g) ?? []).length,
    });
  }
  for (const { destAbs, output } of pendingWrites) {
    fs.mkdirSync(path.dirname(destAbs), { recursive: true });
    fs.writeFileSync(destAbs, output, 'utf8');
  }
  if (log) {
    for (const item of summary) {
      log(`已同步 ${item.title} <- ${path.relative(src, item.source)} (${item.images} 图, wrap-right ${item.wrapRight}) -> ${item.dest}`);
    }
    log(`共同步 ${summary.length} 篇笔记，来源：${src}`);
  }
  return summary;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && invokedPath === fileURLToPath(import.meta.url)) {
  syncObsidian().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
