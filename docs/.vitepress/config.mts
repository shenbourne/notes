import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';
import { katex } from '@mdit/plugin-katex';
import container from 'markdown-it-container';
import { tableSpans } from './table-spans.mjs';

const chineseSearchTranslations = {
  button: {
    buttonText: '搜索笔记',
    buttonAriaLabel: '搜索笔记',
  },
  modal: {
    displayDetails: '显示详细内容',
    resetButtonTitle: '重置搜索',
    backButtonTitle: '关闭搜索',
    noResultsText: '未找到相关结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车键',
      navigateText: '切换',
      navigateUpKeyAriaLabel: '向上箭头',
      navigateDownKeyAriaLabel: '向下箭头',
      closeText: '关闭',
      closeKeyAriaLabel: 'Esc 键',
    },
  },
};

const escapeVueBraces = (text: string) => text.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');

export default defineConfig({
  lang: 'zh-CN',
  title: 'Bourne Shen 笔记库',
  description: '大学数学与物理课程复习笔记',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  cleanUrls: true,
  lastUpdated: true,
  vite: {
    plugins: [{
      name: 'notes-outline-breakpoint',
      enforce: 'pre',
      resolveId(source, importer) {
        if (source === './aside' && importer?.endsWith('/vitepress/dist/client/theme-default/composables/outline.js')) {
          return fileURLToPath(new URL('./theme/outline-breakpoint.ts', import.meta.url)).replace(/\\/g, '/');
        }
      },
    }],
  },
  markdown: {
    config(md) {
      md.use(tableSpans);
      md.use(katex, {
        allowInlineWithSpace: true,
        mathFence: true,
        mhchem: true,
        logger: () => 'ignore',
        transformer: (html: string) =>
          html.replace(/(<annotation\b[^>]*>)([\s\S]*?)(<\/annotation>)/g,
            (_, open, tex, close) => `${open}${escapeVueBraces(tex)}${close}`,
          ),
      });
      md.inline.ruler.before('math_inline', 'math_display_in_text', (state, silent) => {
        if (!state.src.startsWith('$$', state.pos)) return false;
        const closing = /(?<!\\)\$\$/g;
        closing.lastIndex = state.pos + 2;
        const end = closing.exec(state.src)?.index;
        if (end === undefined || end + 2 > state.posMax) return false;
        if (!silent) {
          const token = state.push('math_inline', 'math', 0);
          token.content = state.src.slice(state.pos + 2, end);
          token.markup = '$$';
        }
        state.pos = end + 2;
        return true;
      });
      md.core.ruler.push('mark_heading_math', ({ tokens }) => {
        for (const [index, token] of tokens.entries()) {
          if (token.type !== 'heading_open') continue;
          for (const child of tokens[index + 1]?.children ?? []) {
            if (child.type === 'math_inline') child.meta = { ...child.meta, inHeading: true };
          }
        }
      });
      const renderMathBlock = md.renderer.rules.math_block!;
      const renderMathInline = md.renderer.rules.math_inline!;
      md.renderer.rules.math_inline = (tokens, index, options, env, renderer) => {
        const token = tokens[index];
        const original = token.content;
        const tex = original.trim();
        const display = token.markup === '$$';
        if (!display && !/^\\displaystyle(?![A-Za-z])/.test(tex)) token.content = `\\displaystyle ${tex}`;
        try {
          const html = display
            ? renderMathBlock(tokens, index, options, env, renderer).trim().replace(/^<p class='katex-block'>|<\/p>$/g, '')
            : renderMathInline(tokens, index, options, env, renderer);
          return token.meta?.inHeading ? html.replace(/<annotation\b[^>]*>[^]*?<\/annotation>/g, '') : html;
        } finally {
          token.content = original;
        }
      };

      for (const [type, fallbackTitle] of [['definition', '定义'], ['theorem', '定理']]) {
        md.use(container, type, {
          validate: (params) => params.trim().split(/\s+/, 1)[0] === type,
          render: (tokens, index, options, env, renderer) => {
            const token = tokens[index];
            if (token.nesting === -1) return '</div>\n';
            const title = token.info.trim().slice(type.length).trim() || fallbackTitle;
            const titleEnv = { references: env.references };
            const [inline] = md.parseInline(title, titleEnv);
            const children = inline.children ?? [];
            for (const child of children) {
              if (child.type === 'html_inline') child.type = 'text';
            }
            const safeTitle = escapeVueBraces(renderer.renderInline(children, options, titleEnv));
            return `<div class="${type} custom-block"><p class="custom-block-title">${safeTitle}</p>\n`;
          },
        });
      }
    },
  },
  themeConfig: {
    siteTitle: 'Bourne Shen 笔记库',
    nav: [
      { text: '首页', link: '/' },
      {
        text: '数学分析',
        items: [
          { text: 'Chapter 1 实数完备性与一元微分学', link: '/calculus/part-1' },
          { text: 'Chapter 2 一元积分学与函数项级数', link: '/calculus/part-2' },
          { text: 'Chapter 3 多元微积分与含参变量积分', link: '/calculus/part-3' },
          { text: 'Chapter 4 微分方程与傅里叶分析初步', link: '/calculus/advanced' },
        ],
      },
      {
        text: '基础物理学',
        items: [
          { text: 'Chapter 1 动力学', link: '/physics/ch1-dynamics' },
          { text: 'Chapter 2 电磁学', link: '/physics/ch2-electromagnetism' },
          { text: 'Chapter 3 热学', link: '/physics/ch3-thermodynamics' },
          { text: 'Chapter 4 振动与波', link: '/physics/ch4-waves' },
          { text: 'Chapter 5 光学', link: '/physics/ch5-optics' },
          { text: 'Chapter 6 近代物理', link: '/physics/ch6-modern-physics' },
        ],
      },
      {
        text: '其他主科',
        items: [
          { text: '「复变函数」复习笔记', link: '/complex-analysis' },
          { text: '「概率统计」复习笔记', link: '/probability-statistics' },
          { text: '「理论力学」复习笔记', link: '/theoretical-mechanics' },
          { text: '「线性代数」复习笔记', link: '/linear-algebra' },
        ],
      },
      { text: '主博客', link: 'https://blog.shenb.net' },
    ],
    sidebar: [
      {
        text: '其他主科',
        collapsed: false,
        items: [
          { text: '「复变函数」复习笔记', link: '/complex-analysis' },
          { text: '「概率统计」复习笔记', link: '/probability-statistics' },
          { text: '「理论力学」复习笔记', link: '/theoretical-mechanics' },
          { text: '「线性代数」复习笔记', link: '/linear-algebra' },
        ],
      },
      {
        text: '数学分析',
        collapsed: false,
        items: [
          { text: 'Chapter 1 实数完备性与一元微分学', link: '/calculus/part-1' },
          { text: 'Chapter 2 一元积分学与函数项级数', link: '/calculus/part-2' },
          { text: 'Chapter 3 多元微积分与含参变量积分', link: '/calculus/part-3' },
          { text: 'Chapter 4 微分方程与傅里叶分析初步', link: '/calculus/advanced' },
        ],
      },
      {
        text: '基础物理学',
        collapsed: false,
        items: [
          { text: 'Chapter 1 动力学', link: '/physics/ch1-dynamics' },
          { text: 'Chapter 2 电磁学', link: '/physics/ch2-electromagnetism' },
          { text: 'Chapter 3 热学', link: '/physics/ch3-thermodynamics' },
          { text: 'Chapter 4 振动与波', link: '/physics/ch4-waves' },
          { text: 'Chapter 5 光学', link: '/physics/ch5-optics' },
          { text: 'Chapter 6 近代物理', link: '/physics/ch6-modern-physics' },
        ],
      },
    ],
    outline: {
      level: [2, 4],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchLabel: '浅色模式',
    lastUpdatedText: '最后更新于',
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short',
      },
    },
    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          const html = md.render(src, env);
          if (env.frontmatter?.search === false) return '';
          return html.replace(/<span class="katex-mathml"><math\b[^]*?<\/math><\/span>/g, '');
        },
        translations: chineseSearchTranslations,
        locales: {
          root: {
            translations: chineseSearchTranslations,
          },
        },
        miniSearch: {
          options: {
            tokenize: (text: string) => {
              const tokens: string[] = [];
              for (const segment of text.toLowerCase().match(/[\u3400-\u9fff]+|[a-z0-9]+/g) ?? []) {
                if (/^[\u3400-\u9fff]+$/.test(segment)) {
                  for (let i = 0; i < segment.length; i += 1) {
                    tokens.push(segment[i]);
                    if (i + 1 < segment.length) tokens.push(segment.slice(i, i + 2));
                  }
                } else {
                  tokens.push(segment);
                }
              }
              return tokens;
            },
          },
        },
      },
    },
    footer: {
      message: '大学数学与物理课程复习笔记 · KaTeX 本地渲染',
      copyright: 'Copyright © Bourne Shen',
    },
  },
});
