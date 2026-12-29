---
title: Introduction
description: What Card Workspace is, how it captures and gathers note context, and who it is for.
tags: [card-workspace, guides/getting-started]
workflow: [capture, gather, organize, reframe]
---

Card Workspace is an [Obsidian](https://obsidian.md/) plugin for capturing, gathering, organizing, and reframing notes. It turns notes into a readable card stream: it opens in the **left sidebar** on desktop, phones, and tablets. Each Markdown card shows a title and a light excerpt with cues for links, lists, and tasks, so you can understand a set of notes without reducing it to filenames.

The stream can come from a folder, a card box, or the outgoing links and backlinks around a note. Local search works in every source, and tag and property filters narrow folders and card boxes. The [navigation guide](./navigation.md) explains how those sources stay together in one compact pane.

Markdown cards show a [local image preview](./browsing-cards.md#card-images) when the note body embeds a supported image. Image files, PDFs, audio, video, Canvas, and Excalidraw files can appear as cards too; Canvas and Excalidraw show a small diagram.

Click a card to open its note; switch notes in the editor and the matching card is selected. Card boxes collect notes without moving them. When you do want to reorganize, drag cards onto a folder, tag, property value, or card box in the navigation column.

## How the pieces fit together

- A **source** supplies the files you browse. Choose a folder, a card box, outgoing links, or backlinks. Each **card** previews a file in its original location.
- A **stream** shows one source at a time. On desktop, compare [multiple card streams](./multi-card-stream.md) in one pane. Phones and tablets use a single stream.
- The toolbar switches between **Card view** (the default), **Task view** and **[Query view](./query-view.md)**. Edit file conditions in Query view, then switch to cards or tasks to read the results. The query counts matching files before full-text search and task filters.
- **Browse filters** narrow a folder or box. Click a tag or property value to replace the selection, or choose **Add to filter** to combine conditions. Switching folders or boxes clears temporary filters. Linked notes pause file filters.
- **Card box rules** determine automatic membership. You can also add or exclude notes by hand. Temporary filters can hide even manually added notes without changing membership.
- **Linked streams** in one desktop pane share the source, subfolder scope, file conditions and full-text keywords. Each stream keeps its own view, task filters, sorting, grouping and reading position.
- **Tasks** count only lowercase `[x]` as complete. Enhanced task editing and automatic creation and completion dates default to off. Upgrading preserves saved choices.
- **Grouping** arranges cards by a shared detail such as status. A **draw** picks a small set from a box and ignores browse filters. Card grouping pauses during a draw or while the card search contains a query.

## A four-part workflow

- **Capture** — jot an idea into [quick input](./quick-input-and-templates.md), create a note that inherits the active tags or properties, or start from a template.
- **Gather** — browse folders and card boxes with tags and frontmatter properties, or follow linked notes.
- **Organize** — sort, group, pin, and save a useful view as a [card box](./card-boxes.md); drag cards onto navigation entries to move or tag them.
- **Reframe** — open context beside your work or drag a card into the note you are writing.

## Who it is for

Card Workspace is for people who scan and collect notes while writing: research topics, long-running projects, reading lists, and any body of work that crosses folder boundaries. It gives you direct controls instead of introducing another query language.

## Requirements

- **Desktop, Android, and iOS/iPadOS.** See [Phones and tablets](./mobile.md) for how the mobile layout differs.
- **Obsidian 1.11.4 or later.** Vaults on an older Obsidian stay on Card Workspace 1.3.4. Obsidian 1.13 or later adds settings search and native confirmation dialogs.
- The plugin follows Obsidian’s language. It uses Simplified Chinese for language codes starting with `zh`, Russian for `ru` and `ru-*`, and English otherwise.

Continue with [Installation](./installation.md), then [Getting started](./getting-started.md).

See [1.7.0](../updates/1-7-0.md) for Query view and linked streams, and [1.6.4–1.6.9](../updates/1-6-4-to-1-6-9.md) for desktop streams and changes to task defaults.
