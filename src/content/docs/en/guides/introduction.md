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

Already installed? Pick a goal in [Getting started](./getting-started.md). For example, when meeting notes live in different folders, collect the files to compare project progress or bring their tasks together to decide what to do today.

## How the pieces fit together

<!-- knowledge:model -->

Card Workspace displays Obsidian vault files as cards. A **file card** previews the original file. A **task card** represents a checkbox task in a Markdown note. Editing the same note from two streams changes one shared file.

- **Folders** locate files. Tags and top-level properties describe notes. Links connect them. A **card box** collects files by rules and manual choices. Favorites give quick access. Pins only reorder matching cards.
- Each **pane** has one navigation area targeting the current **stream**. Each stream shows one source (folder, box, outgoing links or backlinks). On desktop, browse sources independently or link streams in the same pane.
- **Query view** shows which conditions select files. Switch to **Card view** to preview and search files or **Task view** to filter tasks in those notes. Sorting and grouping change presentation only.

<!-- /knowledge:model -->

## A four-part workflow

Combine these actions as needed. For scattered meeting notes, a project tag may be enough to start. If you keep repeating the same filters, you can save them as a card box.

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

Continue with [Installation](./installation.md), then try the [exercise on capturing and citing a note](./getting-started.md#a-useful-first-pass).

See [1.7.0](../updates/1-7-0.md) for Query view and linked streams, and [1.6.4–1.6.9](../updates/1-6-4-to-1-6-9.md) for desktop streams and changes to task defaults.
