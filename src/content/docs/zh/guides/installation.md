---
title: 安装
description: 从 Obsidian 插件市场或 GitHub Releases 安装 Card Workspace。
tags: [card-workspace, guides/getting-started]
workflow: [gather]
---

<!-- knowledge:install -->

**能在哪些设备上安装？** 桌面、Android 和 iOS/iPadOS 需要 Obsidian 1.11.4 或更高版本。从第三方插件市场安装并启用，需要指定版本时从 GitHub Releases 手动安装。

<!-- /knowledge:install -->

## 运行要求

- 桌面端、Android 或 iOS/iPadOS 上的 Obsidian。桌面端快速输入还需要在 **设置 → 外观 → 窗口框架样式** 中选择 **Obsidian 框架** 或 **隐藏框架**，详见[快速输入与模板](./quick-input-and-templates.md#使用前准备)
- Obsidian **1.11.4** 或更高版本。Obsidian 1.13 及更高版本使用设置搜索和原生确认弹窗；1.11.4–1.12 使用相同设置和兼容弹窗。更早的 Obsidian 会停留在 Card Workspace 1.3.4
- 插件跟随 Obsidian 的语言设置。语言代码以 `zh` 开头时显示简体中文，`ru` 及以 `ru-` 开头时显示俄语，其余显示英语。

## 从插件市场安装

1. 打开 Obsidian 的 **设置 → 第三方插件**。
2. 如已开启安全模式，请先关闭。
3. 点击 **浏览**，搜索 **Card Workspace**。
4. 依次点击 **安装** 和 **启用**。

插件的[市场页面](https://community.obsidian.md/plugins/card-workspace)也可以把安装操作交回 Obsidian。

## 从 GitHub Releases 安装

需要使用当前市场版本以外的版本时，采用这种方式。在移动端，能否把文件复制到仓库隐藏的 `.obsidian` 文件夹取决于文件管理器或同步工具，因此通常从插件市场安装更方便。

1. 从 [GitHub Releases](https://github.com/kenanlian/obsidian-card-workspace/releases) 下载对应版本。
2. 解压 `main.js`、`manifest.json` 和 `styles.css`，复制到：

   `<vault>/.obsidian/plugins/card-workspace/`

3. 打开 **设置 → 第三方插件**。
4. 如有需要，关闭安全模式。
5. 在已安装插件列表中启用 **Card Workspace**。

启用后即可[打开视图并汇集第一批卡片](./getting-started.md)。
