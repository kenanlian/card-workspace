---
title: Limits and privacy
description: Platform requirements, supported files, link behavior, and local data handling.
tags: [card-workspace, reference/limits]
workflow: [gather]
---

<!-- knowledge:state -->

The plugin processes files locally and makes no external network requests.

- **Notes** carry their text, properties, task checkboxes, and dates. If notes arrive without their boxes, check whether your sync service includes plugin settings. Box rules, manual members, exclusions, favorites, pins, icons, and search history live in the vault’s plugin data.
- **Each device** keeps its font, preview, and layout preferences. Desktop workspace restoration brings back streams, sources, conditions, stream links, and reading positions in each pane. Bulk selections and closed-stream history expire with the session.
- **Phones and tablets** restore the last folder at startup. Reopen boxes and linked notes manually, even after sync.

<!-- /knowledge:state -->

## Requirements and supported files

- Obsidian **1.11.4** or later. Obsidian 1.13 or later uses settings search and native confirmation dialogs; 1.11.4–1.12 uses the same settings with compatible dialogs. Earlier Obsidian versions keep Card Workspace 1.3.4, the last release they can run
- Opened from the ribbon or command palette
- Desktop quick input needs **Obsidian frame** or **Hidden** under **Settings → Appearance → Window frame style**, followed by a full restart. On Linux it runs by capability detection, without a guarantee for Wayland pinning or global shortcuts
- **Show file types** chooses which files become cards: **Notes and canvases**, **Supported by Obsidian** (default), or **All files**

Markdown cards receive full previews and full-text search. Canvas and Excalidraw show diagram previews, images show thumbnails, and Base, PDF, audio, video, and other files show a title and file type. Everything except Markdown is searched by title only. See [Browsing cards](../guides/browsing-cards.md#what-a-card-shows).

## Metadata and links

[Property filters](../guides/property-filters.md) read top-level scalar values and list items from cached Markdown frontmatter. They do not recursively inspect nested objects or treat non-Markdown card formats as property sources.

[Linked notes](../guides/linked-notes.md) use Obsidian’s resolved link graph and include only destinations whose file type is shown. The source note itself is excluded; unresolved links do not become placeholder cards.

[Query view](../guides/query-view.md) counts matching files before full-text search and task filters. Links pause file filters. Ignoring a folder’s tags affects the navigation list only. Its notes still count and can appear in results.

## Stream limits

[Multiple streams](../guides/multi-card-stream.md) are desktop only. Phones and tablets have one stream with all three views. Linked streams share file conditions and full-text keywords within a single pane. Task text filters stay independent. Move or copy a stream to a new pane in the same window. Existing panes and other windows cannot receive a transfer.

Obsidian restores stream layout, links, browsing conditions, and reading positions with the workspace. Bulk selections and the last ten closed streams are session-only.

## Diagram limits

Canvas files and Excalidraw SVG exports are limited to **512 KiB** each. A canvas preview draws at most **200 nodes** and **400 connections**. Diagram previews are kept in memory only and are not written to disk. Canvas previews never load referenced files or web links, and Excalidraw drawings themselves are never read; only their SVG export is.

## Image limits and local caching

[Card images](../guides/browsing-cards.md#card-images) use local attachments referenced in Markdown bodies and image files shown as cards. Originals are limited to **50,000,000 bytes** and **50,000,000 pixels**; SVG sources are limited to 512 KiB and are cleaned before they are drawn. The thumbnail preserves aspect ratio, does not enlarge small originals, and has a maximum edge of **1024 pixels**.

On desktop the plugin keeps at most **64 thumbnails / 16 MiB** in memory and **2000 thumbnails / 256 MiB** in a separate, per-vault IndexedDB cache. Phones and tablets use smaller budgets, with lower size limits for original images. Matching cached thumbnails avoid rereading the original attachment. If persistent storage fails, bounded memory caching remains available. If the thumbnail Worker is unavailable, only existing cached thumbnails can be displayed; the plugin does not fall back to displaying the original image.

## Device-local settings

Each device keeps its display and workspace preferences, including card style, font size, density, preview lines, image layout, navigation sections, hover preview size, quick input window size and color, the global shortcut, the last folder, and pane layout. The default view (cards, tasks, or query), active file conditions, the default sorting and grouping for notes and tasks, and whether task cards show their source note are also device-local. See [Phones and tablets](../guides/mobile.md#settings-on-each-device).

Card boxes and their saved rules, view switcher colors, task editing and automatic date preferences, folders ignored by the tag list, favorites, pins, registered templates, quick input’s default template and input field visibility, icons, per-card background colors, hidden folders and tags, manual sort orders, and search history are saved in the vault’s plugin data. They sync when your sync service includes plugin settings.

Card-box draw settings sync with the box. **Complete a round** and **Daily wander** also save the current group and round progress. To pick up on another device, let notes and plugin settings finish syncing, open the same box, and enter draw mode. If devices draw independently, the final synced copy of the plugin data determines the saved progress. **Random each time** keeps its current group in memory until you exit draw mode. See [Draw cards](../guides/card-boxes.md#draw-cards).

## Privacy

All processing remains local. The plugin makes no external network requests, and the emoji picker’s catalogue is bundled with the plugin. File operations use Obsidian’s Vault and FileManager APIs; the bundled search engine stores its local index in IndexedDB. Source notes stay in their existing vault folders. Icons and background colors are stored in plugin settings. Task checkboxes and dates are saved in the Markdown task lines, so they travel with the note.

This website self-hosts its fonts, independently of the plugin.

## License and support

Card Workspace uses GPL-3.0-only starting with [1.4.3](https://github.com/kenanlian/obsidian-card-workspace/releases/tag/1.4.3). Previously published releases through 1.4.2 retain their original MIT License. Report issues on [GitHub Issues](https://github.com/kenanlian/obsidian-card-workspace/issues); the source is available in the [plugin repository](https://github.com/kenanlian/obsidian-card-workspace).
