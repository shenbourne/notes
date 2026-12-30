import { defineConfig } from 'vitepress';
import { katex } from '@mdit/plugin-katex';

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

export default defineConfig({
  lang: 'zh-CN',
  title: 'Bourne Shen 笔记库',
  description: '大学数学与物理课程复习笔记',
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    config(md) {
      md.use(katex, {
        allowInlineWithSpace: true,
        mathFence: true,
        mhchem: true,
        logger: () => 'ignore',
        transformer: (html: string) =>
          html.replace(/<annotation\b[^>]*>[\s\S]*?<\/annotation>/g, ''),
      });
    },
  },
  themeConfig: {
    siteTitle: 'Bourne Shen 笔记库',
    nav: [
      { text: '首页', link: '/' },
      {
        text: '数学分析',
        items: [
          { text: '《数学分析 I》复习笔记', link: '/calculus/part-1' },
          { text: '《数学分析 II》复习笔记', link: '/calculus/part-2' },
          { text: '《数学分析 III》复习笔记', link: '/calculus/part-3' },
          { text: '《数学分析进阶》复习笔记', link: '/calculus/advanced' },
        ],
      },
      {
        text: '基础物理',
        items: [
          { text: '「大学物理」Chapter 1 动力学', link: '/physics/ch1-dynamics' },
          { text: '「大学物理」Chapter 2 电磁学', link: '/physics/ch2-electromagnetism' },
          { text: '「大学物理」Chapter 3 热学', link: '/physics/ch3-thermodynamics' },
          { text: '「大学物理」Chapter 4 振动与波', link: '/physics/ch4-waves' },
          { text: '「大学物理」Chapter 5 光学', link: '/physics/ch5-optics' },
          { text: '「大学物理」Chapter 6 近代物理', link: '/physics/ch6-modern-physics' },
        ],
      },
      {
        text: '其他学科',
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
        text: '核心单科',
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
          { text: '《数学分析 I》复习笔记', link: '/calculus/part-1' },
          { text: '《数学分析 II》复习笔记', link: '/calculus/part-2' },
          { text: '《数学分析 III》复习笔记', link: '/calculus/part-3' },
          { text: '《数学分析进阶》复习笔记', link: '/calculus/advanced' },
        ],
      },
      {
        text: '基础物理学（Chapter 1–6）',
        collapsed: false,
        items: [
          { text: '「大学物理」Chapter 1 动力学', link: '/physics/ch1-dynamics' },
          { text: '「大学物理」Chapter 2 电磁学', link: '/physics/ch2-electromagnetism' },
          { text: '「大学物理」Chapter 3 热学', link: '/physics/ch3-thermodynamics' },
          { text: '「大学物理」Chapter 4 振动与波', link: '/physics/ch4-waves' },
          { text: '「大学物理」Chapter 5 光学', link: '/physics/ch5-optics' },
          { text: '「大学物理」Chapter 6 近代物理', link: '/physics/ch6-modern-physics' },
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
