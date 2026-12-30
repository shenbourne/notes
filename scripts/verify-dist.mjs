import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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

function extractImgSourcesFromMarkdown() {
  const urls = [];
  const noteMds = [
    'docs/complex-analysis.md',
    'docs/probability-statistics.md',
    'docs/theoretical-mechanics.md',
    'docs/linear-algebra.md',
    'docs/physics/ch1-dynamics.md',
    'docs/physics/ch2-electromagnetism.md',
    'docs/physics/ch3-thermodynamics.md',
    'docs/physics/ch4-waves.md',
    'docs/physics/ch5-optics.md',
    'docs/physics/ch6-modern-physics.md',
    'docs/calculus/part-1.md',
    'docs/calculus/part-2.md',
    'docs/calculus/part-3.md',
    'docs/calculus/advanced.md',
  ];
  for (const rel of noteMds) {
    const content = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    for (const m of content.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) urls.push(decodeEntities(m[1]));
  }
  return urls.sort();
}

function runVerify() {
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

  let katexErrorCount = 0;
  let katexSpanCount = 0;
  for (const file of allHtmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    katexErrorCount += (html.match(/class="[^"]*\bkatex-error\b/g) ?? []).length;
    katexSpanCount += (html.match(/class="katex(?:\s|")/g) ?? []).length;
  }
  assert(katexErrorCount === 0, `katex-error 数量应为 0，实际为 ${katexErrorCount}`);

  const cssFiles = walkFiles(ASSETS_DIR, '.css');
  const katexCss = cssFiles.find((file) => {
    const css = fs.readFileSync(file, 'utf8');
    return css.includes('.katex') && css.includes('KaTeX_Main');
  });
  assert(Boolean(katexCss), 'assets 中未找到包含 KaTeX 规则的本地 CSS 文件');
  const woff2Fonts = fs.readdirSync(ASSETS_DIR).filter((name) => /^KaTeX_.*\.woff2$/.test(name));
  assert(woff2Fonts.length > 0, 'assets 中未打包任何 KaTeX_*.woff2 字体');
  const customCssHasWrap = cssFiles.some((file) =>
    fs.readFileSync(file, 'utf8').includes('.obsidian-image--wrap-right'),
  );
  assert(customCssHasWrap, 'assets 中未找到图片环绕 CSS 规则');

  const residualSummary = { wikilink: 0, callout: 0, blockId: 0, imageModifier: 0, doubleDollar: 0 };
  let customBlockCount = 0;
  let customBlockMathTitleCount = 0;
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const checked = stripForBodyCheck(getHtml(rel));
    const visible = decodeEntities(checked.replace(/<[^>]+>/g, ' '));
    customBlockCount += (checked.match(/<div\b[^>]*\bclass="[^"]*\bcustom-block\b/g) ?? []).length;
    customBlockMathTitleCount += (
      checked.match(/<p class="custom-block-title">(?:(?!<\/p>)[\s\S])*?\$/g) ?? []
    ).length;
    const wikilinks = checked.match(/\[\[[^\]]*\]\]/g) ?? [];
    const callouts = checked.match(/\[![A-Za-z]+\]/g) ?? [];
    const blockIds = visible.match(/\^[A-Za-z0-9][A-Za-z0-9-]{4,}/g) ?? [];
    const modifiers =
      visible.match(/\|\s*(?:wrap-(?:right|left|block)|gap-0|\d{2,4})(?=[|\]\s<]|$)/gi) ?? [];
    const escapedWidth = visible.match(/\\\|\d+/g) ?? [];
    const dd = visible.match(/\$\$/g) ?? [];
    residualSummary.wikilink += wikilinks.length;
    residualSummary.callout += callouts.length;
    residualSummary.blockId += blockIds.length;
    residualSummary.imageModifier += modifiers.length + escapedWidth.length;
    residualSummary.doubleDollar += dd.length;
    if (wikilinks.length) errors.push(`${rel} 残留双链 ${wikilinks.slice(0, 3).join(', ')}`);
    if (callouts.length) errors.push(`${rel} 残留 Callout 标记 ${callouts.slice(0, 3).join(', ')}`);
    if (blockIds.length) errors.push(`${rel} 残留块 ID ${blockIds.slice(0, 3).join(', ')}`);
    if (modifiers.length || escapedWidth.length) {
      errors.push(`${rel} 残留图片修饰 ${[...modifiers, ...escapedWidth].slice(0, 3).join(', ')}`);
    }
    if (dd.length) errors.push(`${rel} 残留未渲染 $$ 定界符`);
    assert(!visible.includes('$'), `${rel} 正文可见文本中仍残留未渲染的 $ 符号`);
    assert(!/<p[^>]*>\s*<figure\b/i.test(checked), `${rel} 中存在被 <p> 包裹的 <figure>`);
  }
  assert(customBlockCount >= 82, `转换后的 Callout 容器数量不足（期望至少 82，实际 ${customBlockCount}）`);
  assert(customBlockMathTitleCount === 0, 'Callout 标题中存在未渲染的数学公式');

  const idsByFile = new Map();
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    idsByFile.set(rel, collectIds(getHtml(rel)));
  }
  let hashLinksChecked = 0;
  let blockLinksChecked = 0;
  let headingWikilinkChecked = 0;
  for (const file of allHtmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const html = getHtml(rel);
    for (const match of html.matchAll(/<a\b[^>]*\bhref=(?:"([^"]*)"|'([^']*)')/g)) {
      const href = decodeEntities(match[1] ?? match[2]);
      if (/^(?:https?:|mailto:|tel:|javascript:)/i.test(href)) continue;
      const hashIdx = href.indexOf('#');
      if (hashIdx === -1 || hashIdx === href.length - 1) continue;
      const urlPart = href.slice(0, hashIdx);
      let hash = href.slice(hashIdx + 1);
      try {
        hash = decodeURIComponent(hash);
      } catch {
        // keep raw hash
      }
      const targetRel = urlPart ? resolveHtmlFileFromUrlPath(urlPart, rel) : rel;
      if (!targetRel) continue;
      hashLinksChecked += 1;
      const targetIds = idsByFile.get(targetRel) ?? new Set();
      if (!targetIds.has(hash)) {
        errors.push(`${rel} 的链接 href="${href}" 在目标页 ${targetRel} 中找不到对应 id`);
      }
      if (hash.startsWith('block-')) blockLinksChecked += 1;
      if (hash === '五、矩阵相似常考题型') headingWikilinkChecked += 1;
    }
  }
  assert(blockLinksChecked >= 9, `转换后的 #block- 链接数量不足（期望至少 9，实际 ${blockLinksChecked}）`);
  assert(headingWikilinkChecked >= 1, '未找到线性代数标题双链转换后的 #五、矩阵相似常考题型 链接');

  const renderedImageUrls = [];
  let wrapRightCount = 0;
  for (const rel of NOTE_HTML_PAGES) {
    const html = getHtml(rel);
    for (const m of html.matchAll(/<img\b[^>]*\bsrc=(?:"([^"]*)"|'([^']*)')/g)) {
      const src = decodeEntities(m[1] ?? m[2]);
      if (src.startsWith('http://') || src.startsWith('https://')) renderedImageUrls.push(src);
    }
    wrapRightCount += (
      html.match(/<figure\b[^>]*class="[^"]*\bobsidian-image--wrap-right\b[^"]*"/g) ?? []
    ).length;
  }
  assert(renderedImageUrls.length === 112, `外部图片数量应为 112，实际为 ${renderedImageUrls.length}`);
  const expectedUrls = extractImgSourcesFromMarkdown();
  const renderedSorted = [...renderedImageUrls].sort();
  assert(
    JSON.stringify(renderedSorted) === JSON.stringify(expectedUrls),
    '构建后的图片 URL 列表与同步生成 Markdown 中的图片 URL 不完全一致',
  );
  assert(wrapRightCount === 33, `右环绕图片（obsidian-image--wrap-right）应为 33 处，实际为 ${wrapRightCount}`);

  const opticsHtml = getHtml('physics/ch5-optics.html');
  const anchorMatch =
    opticsHtml.match(/<p><strong>几何光学三定律<\/strong><\/p>/) ??
    opticsHtml.match(/<h3\b[^>]*id="[^"]*12-1-[^"]*"[^>]*>/);
  assert(Boolean(anchorMatch), 'ch5-optics.html 未找到几何光学三定律（12.1 节）结构起点');
  if (anchorMatch && anchorMatch.index !== undefined) {
    const start = anchorMatch.index + anchorMatch[0].length;
    const section = opticsHtml.slice(start, start + 12000);
    const figureMatch = section.match(
      /<figure\b[^>]*obsidian-image--wrap-right[^>]*--image-wrap-width:\s*166px/,
    );
    const figurePos = figureMatch ? figureMatch.index : -1;
    const ulPos = section.indexOf('<ul');
    const ulEnd = section.indexOf('</ul>');
    const formulaPos = section.indexOf('katex-display', ulEnd);
    assert(figurePos !== -1, '12.1 节缺少 166px 宽的 wrap-right 光路图');
    assert(
      figurePos !== -1 && ulPos > figurePos && ulEnd > ulPos && formulaPos > ulEnd,
      '12.1 节结构顺序异常（应为 wrap-right 图 -> 左侧无序列表 -> 下方公式）',
    );
    if (ulPos !== -1 && ulEnd !== -1) {
      const liCount = (section.slice(ulPos, ulEnd).match(/<li>/g) ?? []).length;
      assert(liCount === 3, `12.1 节光路图下无序列表应有 3 项，实际为 ${liCount}`);
    }
  }

  for (const htmlFile of allHtmlFiles) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    assert(
      !/cdn\.jsdelivr\.net\/npm\/katex/i.test(html),
      `${path.relative(DIST_DIR, htmlFile)} 包含外部 KaTeX CDN`,
    );
  }

  const summary = {
    corePagesFound: CORE_PAGES.filter((rel) => fs.existsSync(path.join(DIST_DIR, rel))).length,
    totalHtmlPages: allHtmlFiles.length,
    katexSpanCount,
    katexErrorCount,
    katexCssAsset: katexCss ? path.basename(katexCss) : null,
    woff2FontCount: woff2Fonts.length,
    residualSummary,
    hashLinksChecked,
    blockLinksChecked,
    headingWikilinkChecked,
    externalImageCount: renderedImageUrls.length,
    wrapRightCount,
    customBlockCount,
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
  console.log(` - KaTeX 公式渲染数：${katexSpanCount}，katex-error：${katexErrorCount}`);
  console.log(` - 本地 KaTeX CSS：assets/${summary.katexCssAsset}；本地 KaTeX_*.woff2 字体：${summary.woff2FontCount} 个`);
  console.log(` - 语法残留：双链 ${residualSummary.wikilink}、Callout ${residualSummary.callout}、裸块 ID ${residualSummary.blockId}、图片修饰 ${residualSummary.imageModifier}、未渲染 $$ ${residualSummary.doubleDollar}`);
  console.log(` - 站内锚点核验：${hashLinksChecked} 个带片段链接全部命中目标 id（其中 #block- 链接 ${blockLinksChecked} 个）`);
  console.log(` - 外部图片：${renderedImageUrls.length}/112（URL 与源图床链接逐一一致），右环绕图片 ${wrapRightCount}/33`);
  console.log(` - Callout 容器：${customBlockCount} 个（源 82 处 Callout 全部转换）`);
  console.log(' - ch5-optics 12.1 节：wrap-right 光路图 -> 3 项左侧无序列表 -> 下方居中公式结构完整');
}

runVerify();
