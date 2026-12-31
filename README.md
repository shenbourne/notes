# Bourne Shen 笔记库

基于 **VitePress + 本地 KaTeX** 的大学数学与物理复习笔记站点，源笔记来自 Obsidian，发布后部署于 Cloudflare Pages（`https://notes.shenb.net`）。

- 零海外字体 / CSS CDN 依赖：KaTeX CSS 与 `woff2` 字体全部随站点本地打包。
- 兼容 Obsidian Callout、`[[双链]]`、块引用锚点、`^block-id` 与 `image-wrap` 图片环绕排版。
- 只读同步白名单中的 14 篇复习笔记；生成的 `docs/**/*.md` 直接提交到仓库。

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
| `npm run verify` | 对构建产物执行页面、分组名称、响应式样式、公式、字体、锚点与图片断言 |

## 从 Obsidian 同步更新

日常在本机编辑完 Obsidian 复习笔记后，运行：

```bash
npm run sync:obsidian
npm run docs:build
npm run verify
```

默认源目录为 `D:\Users\Obsidian\Notebook\学习笔记\学习笔记`，也可通过环境变量 `OBSIDIAN_NOTES_DIR` 覆盖。

同步脚本按白名单中的 14 个确切路径读取笔记，不扫描其他目录；如果源笔记改名，需更新映射，保留原站点路由。同步脚本绝不写入源库。

Markdown 表格支持 Table Extended 的 `^^` 向上合并及连续分隔符 `||` 横向扩展，也兼容笔记已有的单元格 `^`（向上）和 `<`（向左）。仅在同一表头或表身内合并完整矩形；含空格的空白格和补齐的空格不合并。

## 构建校验

提交前建议完整运行：

```bash
npm run docs:build && npm run verify
```

`verify` 会检查 15 个核心页面、14 篇笔记的显示名与路由、公式渲染与本地字体、Callout 配色、表格居中、站内锚点、Obsidian 语法残留、112 张外部图片及 33 处右环绕图片，并检查光学 11.1 节三定律的排版结构。

笔记页的响应式布局：小于 `960px` 时通过本地导航打开侧栏或本页目录；`960px` 至 `1440px`（不含）常驻右侧目录，左侧栏从「菜单」呼出；`1440px` 起左右栏同时常驻。两侧常驻栏各宽 `344px`，正文最大宽度 `900px`，首页不使用这套三栏布局。目录高亮沿用默认主题逻辑，仅通过 `notes-outline-breakpoint` 同步其启用断点；升级 VitePress 后应复测 `960px` 到 `1279px` 的目录滚动高亮。

## 部署到 Cloudflare Pages

- 仓库：`shenbourne/notes`，生产分支 `main`
- Framework preset：`VitePress`（或 None）
- Build command：`npm run docs:build`
- Build output directory：`docs/.vitepress/dist`
- 环境变量（可选）：`NODE_VERSION=22`（Cloudflare 构建机联网安装依赖，不依赖本机 Obsidian 路径）
- 自定义域名：`notes.shenb.net`
- 站点开启 `cleanUrls: true`，直接以 `/complex-analysis`、`/physics/ch5-optics` 等干净 URL 访问。
