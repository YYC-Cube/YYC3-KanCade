# KanCade — YYC3-KanCade

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-KanCade/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-KanCade/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-50%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

KanCade 是原 KanCade 娱乐门户的重设计版工作区：多标签浏览器式界面 + 侧栏分区（Games / Music / Movies / Clai / Chat / VMs 等），内置来自原站归档的游戏目录（`src/kancade-archive.ts` 与 `public/archived-games/` gzip 归档），捆绑游戏经 `DecompressionStream` 解压后在沙箱 iframe 中运行。基于 React 19 + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **多标签工作区**（`src/App.tsx`）：标签页带独立历史栈与前进/后退，支持全屏切换、侧栏折叠、极光壁纸开关。
- **归档游戏目录**：50+ 款游戏的分类/收藏/最近游玩筛选；`games/*.html` 归档条目（`.gzdata`）在客户端解压后注入 `sandbox="allow-scripts allow-pointer-lock"` 的 iframe；外部托管游戏在新标签页打开。
- **地址栏与首页搜索**：输入 URL 或关键词导航，URL 经 `new URL` 协议白名单（仅 http/https）校验。
- **快捷方式与 Linkgen**：可添加 YouTube/Discord/Google/Spotify/Instagram 快捷方式；Linkgen 面板生成链接并复制到剪贴板。
- **原站衔接说明**：Leaderboard / Friends / Shop 等账号功能页明确标注其归属原 KanCade 服务端；本地「Legacy site URL」仅保存链接用于跳转。
- **无账号预览模式**：Plus 订阅与 Sign in to sync 均为占位说明，不发起任何网络请求。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 多标签工作区"]
    B --> C["src/kancade-archive.ts 目录数据"]
    B --> D["public/archived-games/*.gzdata 归档"]
    B --> E["GamePlayer 沙箱 iframe"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），标题 KanCade — Start page |
| `src/main.tsx` | React 19 StrictMode 入口 |
| `src/App.tsx` | 全部 UI：标签管理、侧栏分区、搜索、快捷方式、Linkgen、收藏/最近 |
| `src/kancade-archive.ts` | 游戏/视频/公告/变更日志目录数据（构建期打包） |
| `public/archived-games/` | 56 个 `.gzdata` gzip 归档游戏 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯前端原型：无账号、无后端、不收集用户数据；标签与快捷方式状态仅存当前会话内存。
- 捆绑游戏运行于 `sandbox="allow-scripts allow-pointer-lock"` 的 iframe（无 same-origin），外部游戏以 `rel="noreferrer"` 新标签打开。
- 地址栏输入经协议白名单校验（仅 http/https），防止 `javascript:` 等注入。
- 游戏内容归第三方/原站，本仓库仅做目录导航；robots 设置 `index: false`。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-kancade/README.md) · [架构说明](./docs/yyc3-kancade/yyc3-kancade-架构说明.md) · [快速开始与构建测试](./docs/yyc3-kancade/yyc3-kancade-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-kancade/yyc3-kancade-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

KanCade is a redesigned workspace for the original KanCade entertainment portal: a tabbed, browser-style interface with a sidebar of sections (Games / Music / Movies / Clai / Chat / VMs and more), plus an archived game catalog from the original site (`src/kancade-archive.ts` and gzip archives in `public/archived-games/`). Bundled games are decompressed with `DecompressionStream` and run in a sandboxed iframe. Built with React 19 + Vite 8 + Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Tabbed workspace** (`src/App.tsx`): tabs with per-tab history and back/forward navigation, fullscreen toggle, collapsible sidebar, aurora wallpaper switch.
- **Archived game catalog**: 50+ games with category / favorites / recent filtering; `games/*.html` archive entries (`.gzdata`) are decompressed client-side and injected into an iframe with `sandbox="allow-scripts allow-pointer-lock"`; externally hosted games open in a new tab.
- **Address bar & home search**: navigate by URL or keyword; URLs are validated with a `new URL` protocol allowlist (http/https only).
- **Shortcuts & Linkgen**: add YouTube/Discord/Google/Spotify/Instagram shortcuts; the Linkgen panel generates links and copies them to the clipboard.
- **Legacy-site notes**: account-backed pages (Leaderboard / Friends / Shop) clearly state they live on the original KanCade server; the local "Legacy site URL" only stores a link for navigation.
- **No-account preview**: Plus subscription and "Sign in to sync" are explanatory placeholders — no network requests are made.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx tabbed workspace"]
    B --> C["src/kancade-archive.ts catalog data"]
    B --> D["public/archived-games/*.gzdata archives"]
    B --> E["GamePlayer sandboxed iframe"]
```

### Security / Privacy

- Static front-end prototype: no accounts, no backend, no user data collection; tab and shortcut state stays in session memory.
- Bundled games run in a `sandbox="allow-scripts allow-pointer-lock"` iframe (no same-origin); external games open in new tabs with `rel="noreferrer"`.
- Address-bar input is checked against a protocol allowlist (http/https only), blocking `javascript:` injection.
- Game content belongs to third parties / the original site; this repo only catalogs and links it. robots is set to `index: false`.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
