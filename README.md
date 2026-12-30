# Bourne Shen 笔记库

基于 **VitePress + 本地 KaTeX** 的大学数学与物理复习笔记站点，源笔记来自 Obsidian，发布后部署于 Cloudflare Pages（`https://notes.shenb.net`）。

- 零海外字体 / CSS CDN 依赖：KaTeX CSS 与 `woff2` 字体全部随站点本地打包。
- 兼容 Obsidian Callout、`[[双链]]`、块引用锚点、`^block-id` 与 `image-wrap` 图片环绕排版。
- 只同步白名单中的 14 篇复习笔记，不读取也不修改 Obsidian 原文件；生成的 `docs/**/*.md` 直接提交到仓库。

## 本地开发

要求 Node.js `>= 20`（推荐 Node 20 或 22，与 Cloudflare Pages 一致）。

```bash
npm install
npm run docs:dev
```

常用命令：

| 命令 | 作用 |
| --- | --- |
| `npm run docs:dev` | 启动本地开发服务器（热更新） |
| `npm run docs:build` | 构建静态站点到 `docs/.vitepress/dist` |
| `npm run docs:preview` | 本地预览构建产物 |
| `npm run sync:obsidian` | 从本机 Obsidian 白名单源目录重新同步 14 篇笔记 |
| `npm run verify` | 对构建产物执行页面、公式、字体、语法残留、锚点与图片断言 |

## 从 Obsidian 同步更新

日常在本机编辑完 Obsidian 复习笔记后，运行：

```bash
npm run sync:obsidian
npm run docs:build
npm run verify
```

默认源目录为 `D:\Users\Obsidian\Notebook\学习笔记\学习笔记`，也可通过环境变量 `OBSIDIAN_NOTES_DIR` 覆盖。

同步脚本内置严格的 14 篇映射，支持文件改名后按稳定 UUID / 章节特征定位；若原文件名与当前文件名不同（如部分章节重命名），同步日志会打印实际读取的文件路径。同步脚本只读取源文件，绝不写入源库。

## 构建校验

提交前建议完整运行：

```bash
npm run docs:build && npm run verify
```

`verify` 会检查 15 个核心页面、`katex-error` 为 0、KaTeX CSS 与 `woff2` 本地字体、Obsidian 语法残留、站内锚点有效性、112 张外部图片及 33 处右环绕图片数量与光学 12.1 节结构。

## 部署到 Cloudflare Pages

- 仓库：`shenbourne/notes`，生产分支 `main`
- Framework preset：`VitePress`（或 None）
- Build command：`npm run docs:build`
- Build output directory：`docs/.vitepress/dist`
- 环境变量（可选）：`NODE_VERSION=22`（Cloudflare 构建机联网安装依赖，不依赖本机 Obsidian 路径）
- 自定义域名：`notes.shenb.net`
- 站点开启 `cleanUrls: true`，直接以 `/complex-analysis`、`/physics/ch5-optics` 等干净 URL 访问。
