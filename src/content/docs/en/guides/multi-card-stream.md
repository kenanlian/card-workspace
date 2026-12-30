---
title: Multiple card streams
description: Compare sources in one desktop pane, link a query to live results, and move or restore streams.
tags: [card-workspace, guides/navigation, features/multi-card-stream]
workflow: [gather, reframe]
---

On desktop, one Card Workspace pane can show several card streams beside a shared [navigation column](./navigation.md). Click or focus inside a stream to direct navigation to it. Streams browse independently unless you link them. [Phones and tablets](./mobile.md) keep a single stream.

## Open a second source

- Select **New card stream** in navigation, a stream’s title menu, or the command palette to start at the vault root with the global subfolder preference.
- Middle-click a source or choose **Open in a new card stream** from its menu. Ctrl-click (Cmd-click on macOS) also works on folders, boxes, links, and folder or box favorites. On tags and property values that shortcut adds a filter. Middle-click either to search the whole vault, including subfolders, with just that condition.
- Choose **Duplicate stream** from the title menu to copy browsing conditions and reading position. An ordinary new stream uses the source defaults and starts with no previous search or filters. New independent and duplicated [Links streams](./linked-notes.md) start with a fixed reference.

The new column opens to the right of the target at 300 px. The first stream in an empty pane fills the available space. Repeated sources get numbered titles. **Rename stream** changes only the display name.

With several streams, look for three colored dots above the current toolbar or the check mark in the title menu. Moving focus into navigation or another pane keeps the target. Select a title from the menu to bring that stream into view.

## Edit a query beside its results

<!-- knowledge:streams -->

**Compare different sources** on desktop by middle-clicking the second source to open an independent stream. Keep live backlinks pinned to a brief beside a curated box, for example. Choose **Duplicate stream** to branch from the same conditions or **Unlink stream** to separate a linked column.

**Follow the same files** in [Query view](./query-view.md), Card view, and Task view with **New linked card stream** in the title menu. Linked streams in one pane share the source, subfolder scope, file filters, full-text keywords, and whether the Links reference is fixed. Each keeps its own view, search fields, task search and filters, sorting, grouping, and reading position. Linking stops at the pane boundary. Independent streams still share files, box rules, and members. Dragging between streams cannot change membership.

<!-- /knowledge:streams -->

1. Open a project folder in Card view. Click the stream title and choose **New linked card stream**. It opens in the same view.
2. Switch the new stream to [Query view](./query-view.md) and add a tag. The first stream now shows the matching cards. Link another stream and select Task view to compare tasks from those files.
3. Show only incomplete tasks in the task column. The card column still shows all matching files. Switching folders in any column changes the whole group. To keep the other columns on the original folder, choose **Unlink stream** before changing folders.

| What changes | Where it applies |
| --- | --- |
| Source, subfolders, file filters, full-text keywords, fixed or following Links reference | All linked streams in this pane. Any member can change them. |
| View mode, card search fields and result order, task search and filters, sorting, grouping, collapsed groups, layout, reading position | Each stream keeps its own choices. With the same keywords, a title-only search can return fewer cards than a title and body search. |
| Notes, tags, properties, box rules and members, favorites, icons, appearance | Shared even across independent streams. Folders and Links share global pins. Each box shares its own pins. |

## Arrange and resize

To put a reading list below two side-by-side streams, open its title menu, choose **Move stream to…**, select the group named for both streams, then **Below**. You can also drag the three-dot strip, title, or collapsed strip. Aim at the outer edge for the whole group or move inward for a single tile. Check the shaded preview and release, or press Escape to cancel.

Drag a divider or focus it and use the arrow keys. Hold Shift for larger steps. The rightmost expanded column absorbs sidebar width changes. Expanded tiles need at least 240 × 160 px. The area scrolls when they no longer fit, and each stream scrolls its own cards.

**Maximize stream** fills the stream area until you choose **Restore streams**. **Collapse stream** leaves a title strip. Click it or press Enter or Space to expand and select it. If every stream is collapsed or closed, choosing a source creates a stream.

## Move, close, and restore

**Move to a new pane** transfers the stream, reading position, and temporary bulk selection to the main workspace in the same window. **Copy to a new pane** leaves the original and starts an independent copy without the selection. Each pane has its own navigation. Links between streams stay inside one pane. You cannot transfer directly into an existing pane or another window, or drag cards between streams to change box membership.

**Close stream** leaves notes and boxes intact. **Reopen closed stream** recovers up to ten recent closures during this session. Even an empty pane offers this action.

When Obsidian restores the desktop workspace, it restores each pane’s streams, names, order, links, conditions, active target, sizes, collapsed strips, and maximized view. Missing sources show an empty state. A missing reading position falls back to a nearby card. Bulk selections and closed-stream history expire on restart.

## When columns disagree

In a [follow-up workspace](../workflows/dynamic-workspace.md), change a file condition in the query column and watch the cards. If they stay put, check for separate panes or a duplicate stream. Create a linked stream from the intended source to compare again. If only task counts differ, compare task searches and dates in each stream. See [Stream limits](../reference/limits-and-privacy.md#stream-limits).
