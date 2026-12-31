import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import MarkdownIt from 'markdown-it';
import { NOTES } from './sync-obsidian.mjs';
import { tableSpans } from '../docs/.vitepress/table-spans.mjs';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(ROOT_DIR, 'docs/.vitepress/dist');
const ASSETS_DIR = path.join(DIST_DIR, 'assets');

const CORE_PAGES = [
  'index.html',
  'complex-analysis.html',
  'probability-statistics.html',
  'theoretical-mechanics.html',
  'linear-algebra.html',
  'physics/ch1-dynamics.html',
  'physics/ch2-electromagnetism.html',
  'physics/ch3-thermodynamics.html',
  'physics/ch4-waves.html',
  'physics/ch5-optics.html',
  'physics/ch6-modern-physics.html',
  'calculus/part-1.html',
  'calculus/part-2.html',
  'calculus/part-3.html',
  'calculus/advanced.html',
];
const NOTE_HTML_PAGES = CORE_PAGES.slice(1);
const tableParser = new MarkdownIt({ html: true });
const expectedSpans = [
  'probability-statistics.html:6:2:1:2x1:均值',
  'probability-statistics.html:7:2:1:2x1:均值差',
  'physics/ch3-thermodynamics.html:2:1:1:1x2:热循环：',
  'physics/ch3-thermodynamics.html:2:3:1:1x2:制冷循环：',
].sort();

function walkFiles(dir, suffix) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, suffix));
    else if (!suffix || entry.name.endsWith(suffix)) out.push(full);
  }
  return out;
}

function decodeEntities(text) {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function textContent(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, '')).replace(/\u200B/g, '').trim();
}

function collectLinks(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref=(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/g)]
    .map(([, doubleQuoted, singleQuoted, content]) => ({
      url: decodeEntities(doubleQuoted ?? singleQuoted),
      title: textContent(content),
    }));
}

function cssRule(css, selector) {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selectors]) => selectors.trim() === selector || selectors.split(',').some((item) => item.trim() === selector))
    .map(([, , declarations]) => declarations)
    .join(';');
}

function mediaRules(css, condition) {
  return [...css.matchAll(/@media\s*([^{]+)\{((?:[^{}]*\{[^{}]*\})*)\}/g)]
    .filter(([, query]) => query.replace(/\s/g, '') === `(${condition})`)
    .map(([, , rules]) => rules)
    .join('');
}

function collectIds(html) {
  const ids = new Set();
  for (const match of html.matchAll(/\bid=(?:"([^"]*)"|'([^']*)')/g)) {
    ids.add(decodeEntities(match[1] ?? match[2]));
  }
  return ids;
}

function resolveHtmlFileFromUrlPath(urlPath, fromHtmlRel) {
  let rel = urlPath.replace(/^\/+/, '');
  if (!urlPath.startsWith('/')) {
    const baseDir = path.posix.dirname(fromHtmlRel);
    rel = path.posix.normalize(path.posix.join(baseDir, urlPath));
  }
  const candidates = [];
  if (rel.endsWith('.html')) candidates.push(rel);
  else {
    candidates.push(`${rel}.html`);
    candidates.push(`${rel.replace(/\/$/, '')}/index.html`);
  }
  if (rel === '' || rel === '.') candidates.unshift('index.html');
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(DIST_DIR, candidate))) return candidate;
  }
  return null;
}

function stripForBodyCheck(html) {
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : html;
  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '')
    .replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/gi, '');
  return body;
}

function collectMath(html) {
  return [...html.matchAll(
    /(<span class="katex-display">)?<span class="katex"><span class="katex-mathml">(<math\b[^>]*>(?:(?!<\/math>)[\s\S])*<\/math>)/g,
  )].map(([, display, math]) => {
    const annotation = math.match(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/);
    return {
      display: Boolean(display),
      tex: annotation && decodeEntities(annotation[1]),
      mathmlDisplaystyle: /<mstyle\b[^>]*\bdisplaystyle="true"/.test(math),
    };
  });
}

function hasDisplaystyle(tex) {
  return /^\\displaystyle(?![A-Za-z]|\s+\\displaystyle(?![A-Za-z]))/.test(tex?.trim() ?? '');
}

function collectCallouts(html) {
  const counts = { total: 0, definition: 0, theorem: 0, info: 0 };
  for (const [, classes] of html.matchAll(/<div\b[^>]*\bclass="([^"]*)"/g)) {
    const names = classes.split(/\s+/);
    if (!names.includes('custom-block')) continue;
    counts.total += 1;
    for (const type of ['definition', 'theorem', 'info']) {
      if (names.includes(type)) counts[type] += 1;
    }
  }
  return counts;
}

function extractImgSourcesFromMarkdown() {
  const urls = [];
  for (const { dest } of NOTES) {
    const content = fs.readFileSync(path.join(ROOT_DIR, dest), 'utf8');
    for (const m of content.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) urls.push(decodeEntities(m[1]));
  }
  return urls.sort();
}

async function runVerify() {
  if (!fs.existsSync(DIST_DIR)) throw new Error(`未找到构建目录：${DIST_DIR}，请先运行 npm run docs:build`);
  const errors = [];
  const assert = (condition, message) => {
    if (!condition) errors.push(message);
  };

  for (const rel of CORE_PAGES) {
    assert(fs.existsSync(path.join(DIST_DIR, rel)), `缺少核心页面：${rel}`);
  }
  const allHtmlFiles = walkFiles(DIST_DIR, '.html');
  const htmlCache = new Map();
  const getHtml = (rel) => {
    if (!htmlCache.has(rel)) htmlCache.set(rel, fs.readFileSync(path.join(DIST_DIR, rel), 'utf8'));
    return htmlCache.get(rel);
  };

  const homeHtml = getHtml('index.html');
  const homeNavHtml = homeHtml.match(/<header class="VPNav"[^]*?<\/header>/)?.[0] ?? '';
  const homeNav = collectLinks(homeNavHtml);
  const subjectGroups = ['其他主科', '数学分析', '基础物理学'];
  for (const group of subjectGroups) {
    assert(homeNavHtml.includes(`>${group}</span>`), `顶部导航缺少分组「${group}」`);
    assert(homeHtml.includes(`<h2>${group}</h2>`), `首页卡片缺少分组「${group}」`);
  }
  const retiredGroup = /核心单[科]|其他学[科]|基础物理学\s*[（(]\s*Chapter\s*1\s*[-‐‑‒–—−]\s*6\s*[）)]/i;
  for (const file of walkFiles(DIST_DIR).filter((file) => /\.(?:html|js|json|css)$/.test(file))) {
    const relative = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const text = relative.endsWith('.html') ? getHtml(relative) : fs.readFileSync(file, 'utf8');
    assert(!retiredGroup.test(decodeEntities(text)), `${relative} 包含旧学科分组名称`);
  }
  const homeCards = new Map([...homeHtml.matchAll(
    /<a class="note-card" href="([^"]+)"><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g,
  )].map(([, url, title, description]) => [url, { title: textContent(title), description: textContent(description) }]));
  const expectedTitles = new Map(NOTES.map(({ url, title }) => [url, title]));
  const legacyTitle = /《数学分析[ +]*[IVⅠⅡⅢ]+》|《数学分析进阶》|「大学物理」Chapter/;
  const hasCanonicalLabels = (links) => {
    const noteLinks = links.filter(({ url }) => expectedTitles.has(url));
    return new Set(noteLinks.map(({ url }) => url)).size === NOTES.length &&
      noteLinks.every(({ url, title }) => expectedTitles.get(url) === title) &&
      links.every(({ title }) => !legacyTitle.test(title));
  };
  assert(NOTES.length === NOTE_HTML_PAGES.length && homeCards.size === NOTES.length, '首页卡片或笔记数量不等于 14');
  assert(hasCanonicalLabels(homeNav), '顶部导航未完整使用 14 个规范名称');
  let verifiedNotes = 0;
  for (const { title, url, dest, rel } of NOTES) {
    const page = `${url.slice(1)}.html`;
    assert(
      NOTE_HTML_PAGES.includes(page) && dest === `docs${url}.md` && path.posix.basename(rel, '.md') === title,
      `${url} 的路由、输出文件或源文件名与白名单不一致`,
    );
    const html = getHtml(page);
    const markdown = fs.readFileSync(path.join(ROOT_DIR, dest), 'utf8').replace(/\r\n/g, '\n');
    const markdownLines = markdown.split('\n');
    const markdownTables = tableParser.parse(markdown, {}).filter(({ type }) => type === 'table_open');
    const renderedTables = [...html.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/g)];
    assert(markdownTables.length === renderedTables.length, `${page} 渲染的表格数量与 Markdown 不符`);
    for (const [index, { map: [start, end] }] of markdownTables.entries()) {
      const rows = markdownLines.slice(start, end);
      const renderedRows = renderedTables[index]?.[0].match(/<tr\b/g)?.length;
      assert(
        rows.every((row) => /^(?:[ \t]*>)*[ \t]*\|/.test(row)) && renderedRows === rows.length - 1,
        `${dest}:${start + 1} 表格包含非表格续行，或渲染行数不符`,
      );
    }
    const pageTitle = textContent(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
    const heading = textContent(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
    assert(
      markdown.startsWith(`---\ntitle: ${JSON.stringify(title)}\n---\n`) &&
      pageTitle === `${title} | Bourne Shen 笔记库` && heading === title && !legacyTitle.test(title),
      `${page} 的 frontmatter、<title> 或一级标题未同步为「${title}」`,
    );
    const card = homeCards.get(url);
    assert(card?.title === title && card.description && !legacyTitle.test(card.description), `${url} 首页卡片名称或简介无效`);
    const sidebarHtml = html.match(/<aside class="VPSidebar"[^]*?<\/aside>/)?.[0] ?? '';
    const sidebar = collectLinks(sidebarHtml);
    assert(hasCanonicalLabels(sidebar), `${page} 的侧栏未完整使用 14 个规范名称`);
    for (const group of subjectGroups) {
      assert(sidebarHtml.includes(`>${group}</h2>`), `${page} 的侧栏缺少分组「${group}」`);
    }
    verifiedNotes += 1;
  }

  let katexErrorCount = 0;
  let katexSpanCount = 0;
  let inlineMathCount = 0;
  let displaystyleCount = 0;
  let blockMathCount = 0;
  const mathHeadings = new Map();
  const headingCounts = new Map();
  const mathmlPattern = /<span class="katex-mathml"><math\b[^]*?<\/math><\/span>/g;
  const latexCommand = /\\+[A-Za-z]+/;
  const headingIds = [];
  const actualSpans = [];
  const tableStats = { tables: 0, rows: 0, cells: 0, slots: 0, rowspans: 0, colspans: 0, displayMath: 0, inlineAlignmentOverrides: 0 };
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const html = getHtml(rel);
    if (NOTE_HTML_PAGES.includes(rel)) {
      for (const [, id] of html.matchAll(/<h[1-6]\b[^>]*\sid="([^"]+)"/g)) {
        headingIds.push(`/${rel.slice(0, -5)}#${id}`);
      }
    }
    katexErrorCount += (html.match(/class=(?:"[^"]*\bkatex-error\b|'[^']*\bkatex-error\b)/g) ?? []).length;
    const renderedCount = (html.match(/class="katex(?:\s|")/g) ?? []).length;
    const formulas = collectMath(html);
    const inlineFormulas = formulas.filter(({ display }) => !display);
    let headingDisplaystyleCount = 0;
    let headingMathCount = 0;
    for (const [, , attrs, body] of html.matchAll(/<h([1-6])\b([^>]*)>([^]*?)<\/h\1>/g)) {
      const headingFormulas = collectMath(body);
      if (!headingFormulas.length) continue;
      const id = [...collectIds(`<h2${attrs}>`)][0];
      const title = textContent(body.replace(mathmlPattern, ''));
      assert(id && title && !latexCommand.test(title) && !/<annotation\b/i.test(body),
        `${rel} 的公式标题缺少锚点、可读文字，或泄露 LaTeX 注释`);
      for (const formula of headingFormulas.filter(({ display }) => !display)) {
        headingMathCount += 1;
        if (formula.tex === null && formula.mathmlDisplaystyle) headingDisplaystyleCount += 1;
      }
      mathHeadings.set(`/${rel.replace(/\.html$/, '')}#${id}`, title);
      headingCounts.set(rel, (headingCounts.get(rel) ?? 0) + 1);
    }
    assert(
      inlineFormulas.filter(({ tex }) => tex === null).length === headingMathCount,
      `${rel} 有标题外行内公式缺少 TeX 注释，或标题内公式未清除 TeX 注释`,
    );
    const styledInlineCount =
      inlineFormulas.filter(({ tex }) => hasDisplaystyle(tex)).length + headingDisplaystyleCount;
    katexSpanCount += renderedCount;
    inlineMathCount += inlineFormulas.length;
    displaystyleCount += styledInlineCount;
    blockMathCount += formulas.length - inlineFormulas.length;
    assert(formulas.length === renderedCount, `${rel} 存在无法分类的 KaTeX 公式`);
    assert(
      styledInlineCount === inlineFormulas.length,
      `${rel} 的行内公式仅有 ${styledInlineCount}/${inlineFormulas.length} 使用有效的 \\displaystyle`,
    );
    for (const [tableIndex, [table]] of [...html.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/g)].entries()) {
      tableStats.tables += 1;
      let columnCount;
      let tableRow = 0;
      const location = `${rel}:${tableIndex + 1}`;
      for (const [, section] of table.matchAll(/<t(?:head|body)\b[^>]*>([\s\S]*?)<\/t(?:head|body)>/g)) {
        const rows = [...section.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)];
        const grid = rows.map(() => []);
        for (const [rowIndex, [, row]] of rows.entries()) {
          tableStats.rows += 1;
          tableRow += 1;
          let column = 0;
          for (const [, attrs, body] of row.matchAll(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/g)) {
            while (grid[rowIndex][column]) column += 1;
            const rowspan = Number(attrs.match(/\browspan="(\d+)"/)?.[1] ?? 1);
            const colspan = Number(attrs.match(/\bcolspan="(\d+)"/)?.[1] ?? 1);
            assert(!/^(?:\^{1,2}|<)$/.test(textContent(body)), `${location} 有未转换的合并标记`);
            assert(rowspan > 0 && colspan > 0 && rowIndex + rowspan <= rows.length, `${location} 的跨度无效或跨表头/表身`);
            for (const covered of grid.slice(rowIndex, rowIndex + rowspan)) {
              for (let slot = column; slot < column + colspan; slot += 1) {
                assert(!covered[slot], `${location} 有重叠的合并单元格`);
                covered[slot] = true;
              }
            }
            if (rowspan > 1 || colspan > 1) {
              actualSpans.push(`${location}:${tableRow}:${column + 1}:${rowspan}x${colspan}:${textContent(body.split('<span class="katex')[0]).trim()}`);
            }
            if (rowspan > 1) tableStats.rowspans += 1;
            if (colspan > 1) tableStats.colspans += 1;
            column += colspan;
            tableStats.cells += 1;
            tableStats.displayMath += collectMath(body).filter(({ display }) => display).length;
            const alignment = attrs.match(/\bstyle="[^"]*?\btext-align\s*:\s*([^;"]+)/i)?.[1]?.trim();
            if (alignment && !/^center\b/i.test(alignment)) {
              assert(!/!\s*important/i.test(alignment), `${location} 存在无法被样式表覆盖的表格内联对齐`);
              tableStats.inlineAlignmentOverrides += 1;
            }
          }
        }
        for (const slots of grid) {
          columnCount ??= slots.length;
          const filled = slots.filter(Boolean).length;
          assert(filled > 0 && filled === columnCount && slots.length === columnCount, `${location} 展开合并后行列结构异常`);
          tableStats.slots += filled;
        }
      }
    }
  }
  assert(headingIds.length === 496 && createHash('sha256').update(JSON.stringify(headingIds.sort())).digest('hex') ===
    '27c49a6d3c2b05879427d1cdde0a43a7374f1531880d2f4e0e10dac19a0f3717', '496 个标题 ID 与更新前的基线不一致');
  assert(katexSpanCount === 5442, `KaTeX 公式总数应为 5442，实际为 ${katexSpanCount}`);
  assert(katexErrorCount === 0, `katex-error 数量应为 0，实际为 ${katexErrorCount}`);
  assert(inlineMathCount === 4481, `单美元行内公式应为 4481 处，实际为 ${inlineMathCount}`);
  assert(blockMathCount === 961, `双美元公式应全部渲染为 display（961 处），实际为 ${blockMathCount}`);
  assert(
    mathHeadings.size === 16 && headingCounts.get('probability-statistics.html') === 14 &&
    headingCounts.get('physics/ch4-waves.html') === 1 && headingCounts.get('physics/ch5-optics.html') === 1,
    '公式标题分布应为概率统计 14 处、振动与波 1 处、光学 1 处',
  );
  const searchAssets = walkFiles(ASSETS_DIR, '.js')
    .filter((file) => /^@localSearchIndexroot\..+\.js$/.test(path.basename(file)));
  assert(searchAssets.length === 1, `预期唯一 root 本地搜索索引，实际为 ${searchAssets.length}`);
  if (searchAssets.length === 1) {
    try {
      const asset = searchAssets[0];
      const { default: payload } = await import(pathToFileURL(asset).href);
      const { documentIds, storedFields, index } = JSON.parse(payload);
      assert(
        !/\\+displaystyle\b/.test(fs.readFileSync(asset, 'utf8')) &&
        index.every(([term]) => !/^displaystyle\d*$/.test(term)),
        '本地搜索索引泄露了 \\displaystyle',
      );
      const titlesById = new Map(Object.entries(documentIds).map(([key, id]) => [id, storedFields[key]?.title]));
      for (const [id, title] of mathHeadings) {
        const stored = titlesById.get(id);
        assert(typeof stored === 'string' && textContent(stored) === title && !latexCommand.test(stored),
          `${id} 的搜索标题不完整或泄露 LaTeX`);
      }
    } catch (error) {
      assert(false, `无法核验本地搜索索引：${error.message}`);
    }
  }
  assert(tableStats.displayMath === 176, `表格 display 公式应为 176 处，实际为 ${tableStats.displayMath}`);
  assert(
    tableStats.tables === 73 && tableStats.rows === 258 && tableStats.cells === 719 && tableStats.slots === 723,
    `表格结构应为 73 张 / 258 行 / 719 单元格（723 展开格位），实际为 ${tableStats.tables}/${tableStats.rows}/${tableStats.cells}/${tableStats.slots}`,
  );
  assert(JSON.stringify(actualSpans.sort()) === JSON.stringify(expectedSpans),
    `合并位置或内容与盘点不符：${actualSpans.join('；')}`);

  const spanParser = new MarkdownIt().use(tableSpans);
  const spanFixture = spanParser.render([
    '| **标题** || 尾列 |', '| --- | --- | --- |',
    '| ^ |   | 普通空格 |', '| **基点** || 值 |', '| ^^ | < | 值 |', '| ^ | ^ | 值 |',
  ].join('\n'));
  assert(/<th colspan="2"><strong>标题<\/strong><\/th>/.test(spanFixture) &&
    /<td>\^<\/td>\n<td><\/td>/.test(spanFixture) &&
    /<td colspan="2" rowspan="3"><strong>基点<\/strong><\/td>/.test(spanFixture) &&
    !/rowspan=/.test(spanParser.render('| a | b |\n| - | - |\n| c ||\n| ^^ | d |')),
  '表格规则未能保留空白、隔离表头/表身，或正确处理连续及矩形合并');

  const [, maxwellTable, maxwellParagraph] = getHtml('physics/ch2-electromagnetism.html').match(
    /<h4\b[^>]*>[^<]*真空中的麦克斯韦方程组[^]*?<\/h4>\s*(<table\b[^]*?<\/table>)\s*<p>([^]*?)<\/p>/,
  ) ?? [];
  const maxwellBody = maxwellTable?.match(/<tbody\b[^>]*>([^]*?)<\/tbody>/)?.[1] ?? '';
  const maxwellRows = (maxwellBody.match(/<tr\b/g) ?? []).length;
  assert(/<thead\b[^>]*>\s*<tr\b[^>]*>\s*<th(?![^>]*\b(?:colspan|rowspan)=)[^>]*>\s*<\/th>/.test(maxwellTable ?? ''),
    '麦克斯韦方程组表头首格必须保持原样为空，不能参与合并');
  assert(
    maxwellRows === 1 && !textContent(maxwellTable ?? '').includes('为电场强度') &&
    /^其中，.*为电场强度/.test(textContent(maxwellParagraph ?? '')),
    '真空中的麦克斯韦方程组应只有 1 行数据，且电场强度说明应为紧随表格的独立段落',
  );

  const cssFiles = walkFiles(ASSETS_DIR, '.css');
  const katexCss = cssFiles.find((file) => {
    const css = fs.readFileSync(file, 'utf8');
    return css.includes('.katex') && css.includes('KaTeX_Main');
  });
  assert(Boolean(katexCss), 'assets 中未找到包含 KaTeX 规则的本地 CSS 文件');
  const woff2Fonts = fs.readdirSync(ASSETS_DIR).filter((name) => /^KaTeX_.*\.woff2$/.test(name));
  assert(woff2Fonts.length === 19, `KaTeX woff2 字体应为 19 个，实际为 ${woff2Fonts.length}`);
  const styleCss = katexCss ? fs.readFileSync(katexCss, 'utf8') : '';
  for (const selector of ['.VPDoc .content-container', '.VPDoc.has-aside .content-container']) {
    assert(
      /(?:^|;)\s*max-width:\s*900px\s*!important(?:\s*;|$)/.test(cssRule(styleCss, selector)),
      `打包 CSS 未将 ${selector} 的正文最大宽度覆盖为 900px`,
    );
  }
  const rootRule = cssRule(styleCss, ':root');
  for (const [property, width] of [['--vp-layout-max-width', '1880px'], ['--vp-sidebar-width', '344px'], ['--notes-aside-width', '344px']]) {
    const effective = [...rootRule.matchAll(new RegExp(`${property}:\\s*([^;]+)`, 'g'))].at(-1)?.[1]?.trim();
    assert(effective === width, `打包 CSS 的 ${property} 应为 ${width}，实际为 ${effective}`);
  }
  const rightAside = cssRule(styleCss, '.VPDoc.has-sidebar .aside');
  const outlineMath = cssRule(styleCss.replace(/,\s+/g, ','), ':is(.VPDocAsideOutline,.VPLocalNavOutlineDropdown) .outline-link .katex');
  assert(/flex:0 0 var\(--notes-aside-width\)/.test(rightAside) && /max-width:var\(--notes-aside-width\)/.test(rightAside) &&
    /width:calc\(var\(--notes-aside-width\)\s*-\s*16px\)/.test(cssRule(styleCss, '.VPDoc.has-sidebar .aside-container')) &&
    /display:inline-block/.test(outlineMath) && /visibility:hidden/.test(cssRule(styleCss, '.outline-math-clipped')),
  '打包 CSS 缺少 344px 右侧目录或目录公式截断保护');
  const twoColumn = mediaRules(styleCss, '960px<=width<1440px');
  const deskLayout = mediaRules(styleCss, 'min-width:960px');
  const threeColumn = mediaRules(styleCss, 'min-width:1440px');
  assert(
    /display:block/.test(cssRule(deskLayout, '.VPDoc.has-sidebar .aside')) &&
    /visibility:hidden/.test(cssRule(mediaRules(styleCss, 'width<1440px'), '.Layout>.VPSidebar:not(.open)')) &&
    /padding:0(?:;|$)/.test(cssRule(twoColumn, '#VPContent.has-sidebar')) &&
    /display:block/.test(cssRule(twoColumn, '.Layout>.VPLocalNav.has-sidebar')) &&
    /display:flex/.test(cssRule(twoColumn, '.Layout>.VPLocalNav.has-sidebar .menu')) &&
    /display:none/.test(cssRule(twoColumn, '.Layout>.VPLocalNav.has-sidebar .VPLocalNavOutlineDropdown')) &&
    /display:block/.test(cssRule(twoColumn, '.Layout>.VPBackdrop')) &&
    /width:var\(--vp-sidebar-width\)/.test(cssRule(threeColumn, '.Layout aside.VPSidebar')),
    '打包 CSS 未保留 960px 起右侧目录优先和 1440px 起三栏同显的规则',
  );
  const spanRule = cssRule(styleCss, '.vp-doc table :is(th,td):is([rowspan],[colspan])');
  assert(/text-align:center!important/.test(spanRule) && /vertical-align:middle/.test(spanRule) &&
    /border-color:var\(--vp-c-divider\)/.test(spanRule) && /background:var\(--vp-c-bg-soft\)/.test(spanRule),
  '打包 CSS 缺少合并单元格居中、边框或主题背景');
  const desktopWrap = cssRule(mediaRules(styleCss, 'min-width:641px'), '.obsidian-image--wrap-right');
  const mobileWrap = cssRule(mediaRules(styleCss, 'max-width:640px'), '.obsidian-image--wrap-right');
  assert(
    /float:right\b/.test(desktopWrap) && /max-width:45%/.test(desktopWrap) &&
    /float:none\b/.test(mobileWrap) && /max-width:100%/.test(mobileWrap) && /margin:[^;]+auto\b/.test(mobileWrap) &&
    /text-align:\s*center\b/.test(cssRule(styleCss, '.obsidian-image--wrap-block')),
    '打包 CSS 未保留桌面右浮动、移动端居中和块级图片居中',
  );
  for (const selector of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', '.katex-block', '.katex-display', 'hr', '.custom-block', 'table']) {
    const clearRule = [...cssRule(styleCss, `.vp-doc ${selector}`).matchAll(/\bclear:\s*([-\w]+)/g)].at(-1);
    assert(clearRule?.[1] === 'both', `${selector} 未清除图片浮动`);
  }
  for (const mode of ['', '.dark ']) {
    for (const [type, channel] of [['definition', 1], ['theorem', 2]]) {
      const rule = cssRule(styleCss, `${mode}.vp-doc .custom-block.${type}`);
      const background = rule.match(/--lesson-bg:\s*#([\da-f]{6})\b/i)?.[1];
      const rgb = background?.match(/../g).map((hex) => parseInt(hex, 16)) ?? [];
      assert(rgb.length === 3 && rgb.every((value, index) => index === channel || value < rgb[channel]),
        `${mode || '浅色 '}${type} 未使用预期的${type === 'definition' ? '绿' : '蓝'}色背景`);
    }
  }
  assert(
    /background-color:var\(--lesson-bg\)/.test(cssRule(styleCss, '.vp-doc .custom-block:is(.definition,.theorem)')) &&
    /background-color:var\(--vp-custom-block-info-bg\)/.test(cssRule(styleCss, '.custom-block.info')),
    '定义、定理或默认 info 容器未应用对应的背景色',
  );
  const tableRule = cssRule(styleCss, '.vp-doc table');
  const headerRule = cssRule(styleCss, '.vp-doc table th');
  const tableCentered = [headerRule, cssRule(styleCss, '.vp-doc table td')].every((rule) =>
    /text-align:\s*center\s*!important\b/.test(rule) && /vertical-align:\s*middle\b/.test(rule));
  assert(tableCentered, '打包 CSS 未将表格单元格水平与垂直居中，或无法覆盖原 Markdown 的对齐');
  assert(
    /white-space:\s*nowrap\b/.test(headerRule) && /overflow-x:\s*auto\b/.test(tableRule) && /position:\s*relative\b/.test(tableRule) &&
    /width:\s*fit-content\b/.test(tableRule) && /margin:[^;]+auto\b/.test(tableRule),
    '打包 CSS 未保留表头不换行、窄表居中或宽表横向滚动',
  );
  assert(/text-align:\s*center\b/.test(cssRule(styleCss, '.katex-display>.katex')), '行间公式未居中');
  assert(
    /(?:^|;)\s*overflow:\s*visible(?:;|$)/.test(cssRule(styleCss, '.vp-doc table .katex-display')),
    '打包 CSS 未消除表格单元格内行间公式的独立滚动条',
  );
  const mobileMath = cssRule(mediaRules(styleCss, 'max-width:640px'), '.vp-doc .katex:not(.katex-display .katex,table .katex)');
  assert(/max-width:100%/.test(mobileMath) && /overflow-x:auto/.test(mobileMath),
    '打包 CSS 未限制窄屏长行内公式的横向溢出');
  assert(!/@import[^;]*?(?:https?:)?\/\//i.test(styleCss), '打包 CSS 加载了外部样式表');

  const residualSummary = { wikilink: 0, callout: 0, blockId: 0, imageModifier: 0, doubleDollar: 0, containerFence: 0 };
  const calloutCounts = { total: 0, definition: 0, theorem: 0, info: 0 };
  let customBlockMathTitleCount = 0;
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const checked = stripForBodyCheck(getHtml(rel));
    const visible = decodeEntities(checked.replace(/<[^>]+>/g, ' '));
    const pageCallouts = collectCallouts(checked);
    for (const type of Object.keys(calloutCounts)) calloutCounts[type] += pageCallouts[type];
    customBlockMathTitleCount += (
      checked.match(/<p class="custom-block-title">(?:(?!<\/p>)[\s\S])*?\$/g) ?? []
    ).length;
    const wikilinks = checked.match(/\[\[[^\]]*\]\]/g) ?? [];
    const callouts = checked.match(/\[![A-Za-z]+\]/g) ?? [];
    const blockIds = visible.match(/\^[A-Za-z0-9][A-Za-z0-9-]{4,}/g) ?? [];
    const modifiers =
      visible.match(/\|\s*(?:wrap-(?:right|left|block)|gap-0|width|\d{2,4})(?=[|\]\s<]|$)/gi) ?? [];
    const escapedWidth = visible.match(/\\\|(?:width|\d+)\b/gi) ?? [];
    const dd = visible.match(/\$\$/g) ?? [];
    const containerFences = visible.match(/:{3,}/g) ?? [];
    residualSummary.wikilink += wikilinks.length;
    residualSummary.callout += callouts.length;
    residualSummary.blockId += blockIds.length;
    residualSummary.imageModifier += modifiers.length + escapedWidth.length;
    residualSummary.doubleDollar += dd.length;
    residualSummary.containerFence += containerFences.length;
    if (wikilinks.length) errors.push(`${rel} 残留双链 ${wikilinks.slice(0, 3).join(', ')}`);
    if (callouts.length) errors.push(`${rel} 残留 Callout 标记 ${callouts.slice(0, 3).join(', ')}`);
    if (blockIds.length) errors.push(`${rel} 残留块 ID ${blockIds.slice(0, 3).join(', ')}`);
    if (modifiers.length || escapedWidth.length) {
      errors.push(`${rel} 残留图片修饰 ${[...modifiers, ...escapedWidth].slice(0, 3).join(', ')}`);
    }
    if (dd.length) errors.push(`${rel} 残留未渲染 $$ 定界符`);
    if (containerFences.length) errors.push(`${rel} 残留未渲染 ::: 容器定界符`);
    assert(!visible.includes('$'), `${rel} 正文可见文本中仍残留未渲染的 $ 符号`);
    assert(!/<p[^>]*>\s*<figure\b/i.test(checked), `${rel} 中存在被 <p> 包裹的 <figure>`);
  }
  assert(calloutCounts.total === 82, `转换后的 Callout 容器数量应为 82，实际为 ${calloutCounts.total}`);
  assert(
    calloutCounts.definition === 60 && calloutCounts.theorem === 16 && calloutCounts.info === 6,
    'Callout 应保持定义 60 / 定理 16 / 默认 info 6',
  );
  assert(customBlockMathTitleCount === 0, 'Callout 标题中存在未渲染的数学公式');

  const probabilityHtml = getHtml('probability-statistics.html');
  const probabilityCallouts = collectCallouts(probabilityHtml);
  assert(probabilityCallouts.definition > 0, 'probability-statistics.html 缺少定义容器');
  assert(probabilityCallouts.theorem > 0, 'probability-statistics.html 缺少定理容器');
  const theoremSevenContent = probabilityHtml.match(
    /<div class="theorem custom-block"><p class="custom-block-title">定理\s*7<\/p>([\s\S]*?)<\/div>/,
  )?.[1];
  const theoremSevenMath = collectMath(theoremSevenContent ?? '');
  const theoremSevenInline = theoremSevenMath.filter(({ display }) => !display);
  const theoremSevenPassed =
    theoremSevenMath.some(({ display, tex }) =>
      display && tex?.includes('\\lim_{n\\to\\infty}') && tex.includes('B_n^2')) &&
    theoremSevenInline.length === 2 &&
    theoremSevenInline.every(({ tex }) => hasDisplaystyle(tex) && !/\\textstyle(?![A-Za-z])/.test(tex));
  assert(theoremSevenPassed, '概率统计「定理 7」的双美元极限或其余行内公式未正确渲染');

  const laplaceProperties = ['线性性质', '位移性质', '相似性质', '微分形式', '积分性质', '卷积性质'];
  const laplaceList = getHtml('complex-analysis.html').match(
    /<h3\b[^>]*>10\.2 Laplace 变换的性质[^]*?<\/h3>\s*<ul\b[^>]*>((?:(?!<\/ul>)[\s\S])*)<\/ul>/,
  )?.[1] ?? '';
  const laplaceItems = [...laplaceList.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
  const laplacePropertiesPassed = laplaceItems.filter(([, content], index) => {
    const formulas = collectMath(content);
    return laplaceProperties[index] &&
      new RegExp(`^\\s*(?:<p>)?${laplaceProperties[index]}`).test(content) &&
      formulas.length === 1 && formulas[0].display && content.includes('<p class="katex-block">');
  }).length;
  assert(
    laplaceItems.length === laplaceProperties.length && laplacePropertiesPassed === laplaceProperties.length,
    `复变函数 10.2 节的 6 条性质应各自在同一个列表的独立 li 中包含一个 display 公式，实际通过 ${laplacePropertiesPassed} 条`,
  );

  const idsByFile = new Map();
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    idsByFile.set(rel, collectIds(getHtml(rel)));
  }
  let hashLinksChecked = 0;
  let hashLinksMatched = 0;
  let blockLinksChecked = 0;
  let headingWikilinkChecked = 0;
  const sourceHeadingAdditions = new Set([
    '_8-1-假设检验',
    '_8-2-正态总体的假设检验',
    '一-一个正态总体假设检验',
    '二-两个正态总体假设检验',
    '_9-方差分析与回归分析',
  ]);
  const sourceHeadingAdditionsChecked = new Set();
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const html = getHtml(rel);
    for (const { url: href, title } of collectLinks(html)) {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) continue;
      const hashIdx = href.indexOf('#');
      if (hashIdx === -1 || hashIdx === href.length - 1) continue;
      const urlPart = href.slice(0, hashIdx).split('?')[0];
      let hash = href.slice(hashIdx + 1);
      try {
        hash = decodeURIComponent(hash);
      } catch {
        // keep raw hash
      }
      const targetRel = urlPart ? resolveHtmlFileFromUrlPath(urlPart, rel) : rel;
      hashLinksChecked += 1;
      if (!targetRel) {
        errors.push(`${rel} 的链接 href="${href}" 指向不存在的页面`);
        continue;
      }
      const targetIds = idsByFile.get(targetRel) ?? new Set();
      if (!targetIds.has(hash)) {
        errors.push(`${rel} 的链接 href="${href}" 在目标页 ${targetRel} 中找不到对应 id`);
        continue;
      }
      hashLinksMatched += 1;
      if (hash.startsWith('block-')) blockLinksChecked += 1;
      if (rel === 'linear-algebra.html' && targetRel === rel && title === '相似对角化' &&
        hash === '_5-矩阵相似常考题型') headingWikilinkChecked += 1;
      if (targetRel === 'probability-statistics.html' && sourceHeadingAdditions.has(hash)) {
        sourceHeadingAdditionsChecked.add(hash);
      }
    }
  }
  assert(blockLinksChecked === 9, `转换后的 #block- 链接数量应为 9，实际 ${blockLinksChecked}`);
  assert(sourceHeadingAdditionsChecked.size === sourceHeadingAdditions.size, '概率统计新增的 5 个标题锚点未全部命中');
  const minimumHashLinks = 516 + sourceHeadingAdditions.size;
  assert(hashLinksChecked >= minimumHashLinks, `站内锚点至少应有 ${minimumHashLinks} 个，实际为 ${hashLinksChecked}`);
  assert(headingWikilinkChecked === 1, '线性代数「相似对角化」标题双链未命中新节号 #_5-矩阵相似常考题型');

  const renderedImageUrls = [];
  let wrapRightCount = 0;
  let wrapBlockCount = 0;
  for (const rel of NOTE_HTML_PAGES) {
    const html = getHtml(rel);
    for (const m of html.matchAll(/<img\b[^>]*\bsrc=(?:"([^"]*)"|'([^']*)')/g)) {
      const src = decodeEntities(m[1] ?? m[2]);
      if (src.startsWith('http://') || src.startsWith('https://')) renderedImageUrls.push(src);
    }
    for (const [figure] of html.matchAll(/<figure\b[^>]*\bclass="[^"]*\bobsidian-image--wrap-(?:right|block)\b[^"]*"[^>]*>/g)) {
      if (figure.includes('obsidian-image--wrap-right')) {
        wrapRightCount += 1;
        assert(/--image-wrap-width:\s*\d+px/.test(figure), `${rel} 的右环绕图片未保留宽度`);
      } else {
        wrapBlockCount += 1;
        assert(rel === 'complex-analysis.html' && figure.includes('obsidian-image--gap-0') &&
          /max-width:\s*250px\b/.test(figure), `${rel} 的块级图片未保留 gap-0 和 250px 宽度`);
      }
    }
  }
  assert(renderedImageUrls.length === 112, `外部图片数量应为 112，实际为 ${renderedImageUrls.length}`);
  const expectedUrls = extractImgSourcesFromMarkdown();
  const renderedSorted = [...renderedImageUrls].sort();
  assert(
    JSON.stringify(renderedSorted) === JSON.stringify(expectedUrls),
    '构建后的图片 URL 列表与同步生成 Markdown 中的图片 URL 不完全一致',
  );
  assert(wrapRightCount === 33, `右环绕图片（obsidian-image--wrap-right）应为 33 处，实际为 ${wrapRightCount}`);
  assert(wrapBlockCount === 1, `块级居中图片应为 1 处，实际为 ${wrapBlockCount}`);

  const opticsHtml = getHtml('physics/ch5-optics.html');
  const opticsSection = opticsHtml.match(
    /<h3\b[^>]*id="_11-1-几何光学简介"[^>]*>[^]*?<\/h3>((?:(?!<h[23]\b)[\s\S])*)/,
  )?.[1] ?? '';
  const opticsLaws = '<p><strong>几何光学三定律</strong></p>';
  const opticsLawsIndex = opticsSection.indexOf(opticsLaws);
  assert(opticsLawsIndex !== -1, 'ch5-optics.html 未在光学 11.1 节找到几何光学三定律');
  if (opticsLawsIndex !== -1) {
    const section = opticsSection.slice(opticsLawsIndex + opticsLaws.length).split('<p><strong>全反射')[0];
    const figureMatch = section.match(
      /<figure\b[^>]*obsidian-image--wrap-right[^>]*--image-wrap-width:\s*166px/,
    );
    const figurePos = figureMatch ? figureMatch.index : -1;
    const ulPos = section.indexOf('<ul');
    const ulEnd = section.indexOf('</ul>');
    const formulaPos = section.indexOf('katex-display', ulEnd);
    assert(figurePos !== -1, '11.1 节缺少 166px 宽的 wrap-right 光路图');
    assert(
      figurePos !== -1 && ulPos > figurePos && ulEnd > ulPos && formulaPos > ulEnd,
      '11.1 节结构顺序异常（应为 wrap-right 图 -> 左侧无序列表 -> 下方公式）',
    );
    if (ulPos !== -1 && ulEnd !== -1) {
      const liCount = (section.slice(ulPos, ulEnd).match(/<li>/g) ?? []).length;
      assert(liCount === 3, `11.1 节光路图下无序列表应有 3 项，实际为 ${liCount}`);
    }
  }

  for (const htmlFile of allHtmlFiles) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    assert(
      !/cdn\.jsdelivr\.net\/npm\/katex/i.test(html),
      `${path.relative(DIST_DIR, htmlFile)} 包含外部 KaTeX CDN`,
    );
    for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
      if (!/\b(?:rel=["']stylesheet["']|as=["']font["'])/i.test(tag)) continue;
      assert(
        !/\bhref=["'](?:https?:)?\/\//i.test(tag),
        `${path.relative(DIST_DIR, htmlFile)} 加载了外部样式表或字体`,
      );
    }
  }

  const summary = {
    corePagesFound: CORE_PAGES.filter((rel) => fs.existsSync(path.join(DIST_DIR, rel))).length,
    totalHtmlPages: allHtmlFiles.length,
    katexSpanCount,
    katexErrorCount,
    inlineMathCount,
    displaystyleCount,
    blockMathCount,
    katexCssAsset: katexCss ? path.basename(katexCss) : null,
    woff2FontCount: woff2Fonts.length,
    residualSummary,
    hashLinksChecked,
    blockLinksChecked,
    headingWikilinkChecked,
    externalImageCount: renderedImageUrls.length,
    wrapRightCount,
    calloutCounts,
    probabilityCallouts,
    theoremSevenPassed,
    laplacePropertiesPassed,
    tableStats,
  };

  if (errors.length) {
    console.error(`构建校验失败，共 ${errors.length} 个问题：`);
    for (const err of errors.slice(0, 80)) console.error(` - ${err}`);
    if (errors.length > 80) console.error(` ... 其余 ${errors.length - 80} 条省略`);
    console.error('部分统计：', JSON.stringify(summary, null, 2));
    process.exitCode = 1;
    return;
  }

  console.log('构建产物校验全部通过：');
  console.log(` - 核心页面：${summary.corePagesFound}/15（dist 全部 HTML 页面：${summary.totalHtmlPages}）`);
  console.log(` - 规范标题与路由：${verifiedNotes}/14 篇；frontmatter、<title>、一级标题、顶部导航、侧栏和首页卡片一致`);
  console.log(' - 学科分组：顶部导航、侧栏与首页名称一致，构建产物无旧名称');
  console.log(` - KaTeX 公式渲染数：${katexSpanCount}，katex-error：${katexErrorCount}`);
  console.log(` - 行内 \\displaystyle：${displaystyleCount}/${inlineMathCount}（100%）；display 公式：${blockMathCount}/961（表格内 ${tableStats.displayMath}/176）`);
  console.log(` - 标题 ID：${headingIds.length}/496 与基线一致；公式标题：${mathHeadings.size}/16（概率统计 14、振动与波 1、光学 1）`);
  console.log(` - 本地搜索：${path.basename(searchAssets[0])}，标题完整、零 LaTeX 源码泄露`);
  console.log(` - 本地 KaTeX CSS：assets/${summary.katexCssAsset}；本地 KaTeX_*.woff2 字体：${summary.woff2FontCount} 个；未引用外部样式表或字体`);
  console.log(' - 960px 起右侧目录优先，1440px 起三栏同显；正文 / 左侧栏 / 右侧目录：最宽 900px / 344px / 344px；布局最大宽度：1880px');
  console.log(` - 语法残留：双链 ${residualSummary.wikilink}、Callout ${residualSummary.callout}、裸块 ID ${residualSummary.blockId}、图片修饰 ${residualSummary.imageModifier}、未渲染 $$ ${residualSummary.doubleDollar}、未渲染 ::: ${residualSummary.containerFence}`);
  console.log(` - 站内锚点：${hashLinksMatched}/${hashLinksChecked} 命中（100%）；块双链 ${blockLinksChecked}/9，线性代数第 5 节标题双链 ${headingWikilinkChecked}/1`);
  console.log(` - 外部图片：${renderedImageUrls.length}/112，右环绕 ${wrapRightCount}/33，块级居中 ${wrapBlockCount}/1；桌面浮动、块级清除浮动与移动端居中规则齐全`);
  console.log(` - 全站 Callout：${calloutCounts.total} 个（definition ${calloutCounts.definition}、theorem ${calloutCounts.theorem}、默认 info ${calloutCounts.info}）；浅色/深色配色通过`);
  console.log(` - probability-statistics.html：definition ${probabilityCallouts.definition}、theorem ${probabilityCallouts.theorem}、默认 info ${probabilityCallouts.info}；「定理 7」含 B_n^2 的极限为 display，其余 ${theoremSevenInline.length} 处行内公式均为 \\displaystyle`);
  console.log(` - complex-analysis 10.2 节：${laplacePropertiesPassed}/6 条性质的 display 公式在各自的列表项内`);
  console.log(` - 表格：${tableStats.tables} 张 / ${tableStats.rows} 行 / ${tableStats.cells} 单元格（${tableStats.slots} 展开格位）；水平与垂直居中，覆盖 ${tableStats.inlineAlignmentOverrides} 个内联样式；无吞段或表内公式独立滚动`);
  console.log(` - 合并单元格：${tableStats.rowspans} 个 rowspan、${tableStats.colspans} 个 colspan；均值、均值差、热循环、制冷循环位置正确，无裸标记`);
  console.log(` - 真空麦克斯韦方程组：首格保持为空、${maxwellRows} 行数据，电场强度说明为表后独立段落`);
  console.log(' - ch5-optics 11.1 节：wrap-right 光路图 -> 3 项左侧无序列表 -> 下方居中公式结构完整');
}

await runVerify();
