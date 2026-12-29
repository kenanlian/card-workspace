---
title: Commands and menus
description: Command palette, ribbon, toolbar, navigation header, and right-click actions in Card Workspace.
tags: [card-workspace, reference/commands]
workflow: [capture, gather, organize, reframe]
---

<!-- knowledge:commands -->

**Missing an action?** Check the menu on the object itself. From Task view, return to cards to create notes or work on files in bulk. The command palette can also convert selected lines to tasks or rebuild the local search index.

<!-- /knowledge:commands -->

## Ribbon and command palette

The ribbon action **Open Card Workspace** opens the view in Obsidian’s left sidebar on desktop, phones, and tablets.

| Command id | Name |
| --- | --- |
| `open-view` | Open Card Workspace view |
| `quick-input` | Open quick input |
| `insert-task` | Insert task or convert lines to tasks |
| `toggle-box-draw` | Draw cards: enter / exit |
| `next-box-draw` | Draw cards: next group |
| `show-folder-card-search-index-status` | Show Card Workspace local search index lifecycle status |
| `recover-folder-card-search-index` | Recover Card Workspace local search index lifecycle |
| `rebuild-folder-card-search-index` | Rebuild Card Workspace local search index from notes |
| `clear-reset-folder-card-search-index` | Clear and reset Card Workspace local search index state |

**Open quick input** appears on supported devices. It opens a new draft on desktop and reuses an open draft on mobile. On desktop, set the shortcut for opening drafts from other apps in [Quick input settings](./settings.md#quick-input).

**Insert task or convert lines to tasks** acts on the cursor line or selected lines in an active Markdown editor. It works with **Enhanced task editing** turned off and can be assigned a hotkey or run through Obsidian’s core Slash commands plugin. See [Task view](../guides/task-view.md#edit-tasks-in-a-note).

**Draw cards: enter / exit** is available when Card Workspace is the active view and a card box is showing note cards. **Draw cards: next group** requires an active **Random each time** or **Complete a round** draw, a nonempty pool, a clear search field, and no pending draw operation. See [Card boxes](../guides/card-boxes.md).

The final four commands manage the local search index. To search notes, use **Search notes** in the panel. See [Browsing cards](../guides/browsing-cards.md).

## Desktop stream commands

Activate a Card Workspace pane first. Commands that act on a stream use the current target in that pane. No hotkeys are assigned by default.

| Command id | Name |
| --- | --- |
| `new-card-stream` | New card stream |
| `duplicate-card-stream` | Duplicate stream |
| `toggle-maximize-card-stream` | Maximize stream / Restore streams |
| `collapse-card-stream` | Collapse stream |
| `close-card-stream` | Close stream |
| `reopen-card-stream` | Reopen closed stream |
| `move-card-stream-to-pane` | Move to a new pane |
| `copy-card-stream-to-pane` | Copy to a new pane |
| `next-card-stream` | Select next stream |
| `previous-card-stream` | Select previous stream |

Click a stream title to select or rename a stream, choose **Move stream to…** to rearrange it, or choose **New linked card stream** or **Unlink stream**. See [Desktop card streams](../guides/multi-card-stream.md).

## Toolbar

The three buttons select **Card view**, **Task view**, and [Query view](../guides/query-view.md). Use **Save as card box** to keep a query. In a box, **Card box rules** save automatically. **Temporary filters** last until you switch sources or choose **Merge into rules**.

The toolbar exposes **New**, **Sort & group**, bulk mode, active filter counts with **Clear filters**, and search according to the active source.

Inside a card box, use the dice button to start drawing. Inside a linked-note source, the toolbar also offers **Pin to this note** or **Resume following the active note**, and **Save as a card box…**. On phones and compact tablets, the current source stays in the toolbar and **More actions** contains sorting and grouping and actions for the current source, including **Draw cards** in a card box. See [Linked notes](../guides/linked-notes.md) and [Phones and tablets](../guides/mobile.md).

In task view, the toolbar offers **Task status**, **Task dates**, **Copy results**, **Sort & group**, and **Filter tasks**. On compact layouts, copying and sorting or grouping are under **More actions**.

## Navigation header

On desktop, **New card stream** opens the vault root. The navigation header also offers **Expand all** or **Collapse all**, the search icon that shows **Filter navigation…**, and the paper-plane button that opens quick input. In a single-pane layout, use the toolbar’s navigation button to reach these controls. See [Quick input and templates](../guides/quick-input-and-templates.md#quick-input).

## Navigation menus

Right-click a section header or row in the navigation pane. On touch screens, tap its menu button. Long-press a sortable row to start dragging.

- **Sections** — collapse or expand, move up, move down, or hide the section
- **Folders** — create notes, folders, canvases, Excalidraw files, or bases; rename, duplicate, move, copy paths, reveal, search, include subfolders, ignore or restore tags from the folder, sort child folders, reveal the active note’s folder, expand or collapse trees, change the icon, favorite, hide, or delete
- **Tags** — filter, create a tagged note, copy, rename or delete with reference updates, sort the section or its subtags, expand or collapse, change the icon, favorite, or hide
- **Properties** — choose visible keys, clear filters, sort names or values, expand or collapse all; hide a key; add, remove, or isolate a value filter; change the icon
- **Boxes** — create, open or exit, draw cards, **Edit query**, configure the box, add the current view as a rule, restore removed notes, duplicate, rename, change the icon, favorite, or delete
- **Templates** — create a template; for a template, edit the file, rename it, change its note folder, date and time formats, or insert position, change the icon, or delete it
- **Favorites** — open, reorder, change the icon, remove, or clear

On desktop, choose **Open in a new card stream** or middle-click a source row. Ctrl/Cmd-click opens folders, boxes, link directions, and favorites in a new stream. On tags and property values, Ctrl/Cmd-click instead runs **Add to filter**, requiring the new condition alongside the existing query.

## Card and bulk menus

Right-click a card, or use its menu button on touch screens, to choose an open destination; duplicate, move, rename, or delete it; manage favorites and card-box membership; change its **Background color** or icon; or, for Markdown, copy content, add or remove tags, and add or remove properties. Markdown files inside the template storage folder also offer **Set as template**. On phones and tablets, the card menu adds insert and copy actions for the note you were editing; see [Phones and tablets](../guides/mobile.md#insert-and-copy-card-content). See [Writing and organizing](../guides/writing-and-organizing.md) for the workflow and delete behavior.

With **Bulk** on, the toolbar offers select all, clear selection, move, bulk tag operations, bulk property operations, add to or remove from a box, background color, delete, and merge. Bulk property operations set or remove properties across Markdown notes; see [Writing and organizing](../guides/writing-and-organizing.md#bulk-property-operations). Shift-click selects a range; merge requires at least two Markdown notes. Dragging a selected card onto a navigation entry applies to the whole selection.
