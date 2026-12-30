---
title: Phones and tablets
description: How Card Workspace works on Android, iPhone, and iPad, including navigation, menus, insertion, and device settings.
tags: [card-workspace, guides/mobile]
workflow: [gather, reframe]
---

<!-- knowledge:mobile -->

**How do I insert a card into a note on my phone?** Phones and tablets have a single stream with Card, Task and Query views. Place the cursor in the Markdown note, then open Card Workspace in the left sidebar. Check the target note in the card menu and choose an insertion option. If the target changed, return to the note and reopen the cards, or copy and paste instead.

<!-- /knowledge:mobile -->

Card Workspace runs on Android and iOS/iPadOS with Obsidian 1.11.4 or later. Phones and tablets keep one stream in the left sidebar. Tap the left, middle, or right button in the view switcher for [Card view](./browsing-cards.md), [Task view](./task-view.md), or [Query view](./query-view.md). Edit file conditions in Query view, then switch back to see cards or tasks. [Multiple streams](./multi-card-stream.md) are available on desktop.

## Open the view

Tap the ribbon icon or run **Open Card Workspace view** from the command palette. Mobile opens the view in the left sidebar. If you already have a Card Workspace page in the main workspace, the plugin moves it to the sidebar after its replacement is ready; later openings reuse the sidebar view. Enabling the plugin does not open a page by itself. On startup, Card Workspace restores the last folder and clears the active card box.

## Phone layout

Phones show one card column. The toolbar stays on one line even with **Auto full screen** enabled. Open navigation inside the sidebar and select a source or filter to return to your current view.

On phones and in tablet panes narrower than 640 pixels, open **More actions** for sorting, grouping, bulk selection, and source commands. As space shrinks, **New**, task filters, and search can move there too. Card view keeps search visible longest, Task view favors the status filter, and bulk mode favors the exit button. On the narrowest panes, find these actions in **More actions**.

After a card opens successfully in the main workspace, the mobile sidebar collapses to reveal the note. Failed or superseded opens leave it available.

## Tablet layout

Tablets show the source in the toolbar. They use two panes when the view is at least 640 pixels wide and leaves room for the saved navigation width plus 320 pixels of cards; otherwise they use a single pane like a phone. Rotating the device, using split view, or showing the keyboard updates the layout without reloading the cards.

## Menus and long press

Each card and navigation row has a menu button for the actions you would right-click on desktop. A 500 ms long press on a card also starts a drag; moving more than 8 pixels or scrolling before activation keeps ordinary scrolling in control. Pins, bulk selection, and manual ordering use the same actions as on desktop. The selection count and bulk actions stay below the toolbar.

## Insert and copy card content

There is no editor to drop a card into on a phone, so the card menu offers insertion and copying instead: link, embed, content, or title and content, with the same file-type rules and heading sections as desktop drops.

1. Open the Markdown note you want to write in and place the cursor.
2. Open Card Workspace and use a card’s menu. The menu names the note it will insert into.
3. Choose an insert action. The text goes in at the cursor you left, without replacing selected text.

If you edit, close, switch, or rename that note in the meantime, insertion is refused; go back to the note and open the cards again. Copying is always available, and if the clipboard fails, the text is shown so you can select and copy it yourself.

## Drag on touch screens

Long-press a card or a sortable navigation row for 500 ms to start dragging. Moving or scrolling before then keeps ordinary scrolling. On a single-pane layout, dragging a card opens navigation in the sidebar so you can drop it on a folder, tag, property value, or card box. A second finger cancels the drag.

## Quick input

Quick input opens as a full-screen dialog on phones and a centered dialog on tablets, with one draft at a time. It supports title, folder, card boxes, tags, and properties like the desktop windows. If the native editor is unavailable, edit the entire Markdown source instead. Closing a changed, nonempty draft asks for confirmation. Keep the draft open while sending. Retrying a failed card box update leaves the saved note intact. See [Quick input and templates](./quick-input-and-templates.md#on-phones-and-tablets).

## Back and forward

Switching between folders, boxes, and link directions is recorded in Obsidian’s view history. Use Obsidian’s own back and forward controls to return to an earlier source and its reading position; Card Workspace adds no back button of its own and does not intercept Android’s system Back.

## Settings on each device

Display and workspace preferences, such as card style, font size, density, image layout, navigation sections, and sorting, are stored on each device, so a phone can use a denser layout than a desktop. Card boxes, favorites, pins, template registrations, icons, background colors, manual sort orders, and search history sync only if your sync service includes plugin settings. See [Device-local settings](../reference/limits-and-privacy.md#device-local-settings).

Phones and tablets use smaller memory and cache budgets for previews, search, and thumbnails than desktop, and lower size limits for original images.

## Continue in one stream

Your phone starts in the last folder. To resume a [follow-up list](../workflows/dynamic-workspace.md), open the synced box in navigation and switch between Query, Card, and Task views in one stream. To [draft from sources](../workflows/write-from-sources.md), return to the target note and place the cursor first. For differences from your desktop layout, see [Device-local settings](../reference/limits-and-privacy.md#device-local-settings).
