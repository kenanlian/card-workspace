---
title: Linked notes
description: Browse link context, follow or pin a source note, and open cards at the referenced location.
tags: [card-workspace, guides/navigation, features/links]
workflow: [gather, reframe]
---

Choose **Outgoing links** to see what a note references or **Backlinks** to see which notes cite it. Both follow the active note unless you pin the source. Saving visible cards as a box creates a snapshot of membership that stays independent of later link changes.

## Open a linked-note source

Open a supported note in the editor, then choose:

- **Outgoing links** — files referenced by the source note
- **Backlinks** — notes that reference the source note

The source note itself is not included. If no supported note is active, both entries are disabled. Empty results show **No linked notes**.

Standard Markdown links and Obsidian Wikilinks both contribute to Obsidian’s resolved graph. This documentation uses relative Markdown links, so opening it as a vault provides a small working example: this page links to [Navigation](./navigation.md), while Navigation receives the backlink.

## Follow or pin the source note

Linked-note sources follow the active editor note by default while keeping their direction. Switch from one note to another and the card stream reloads its outgoing links or backlinks.

Use **Pin to this note** in the toolbar to hold the source on the current note while you open other cards. Choose **Resume following the active note** to reconnect it to the editor.

## Link context and opening location

Without a search query, each linked file stays one card. A badge shows how many references connect it with the source note. Repeated references inside one paragraph share a context and keep their occurrence count. Repeated links to the same destination location share one preview. Click a snippet to open the reference or destination it shows.

- **Backlinks** show the paragraphs that link to the source. [Settings](../reference/settings.md#default-backlink-reference-snippets) chooses 1, 2, 3, or all contexts; the default is 3. A card can expand the rest with **Show reference contexts** and collapse them again.
- **Outgoing links** with a resolved heading or block reference, such as `[[Note#Heading]]` or `[[Note#^block-id]]`, preview that target. Whole-note links and unavailable locations use the opening excerpt, within the ordinary preview-line budget.
- **Active search** — the matching text’s context takes priority over the link location.

Enable **Jump to link location when opening a link card** in [Settings](../reference/settings.md) to jump to the previewed location when you click a card or open it through its menu. An active search takes priority and jumps to matching text. This setting is off by default and applies only to linked-note sources; a missing location falls back to opening normally.

## Refine and arrange linked cards

Search, sorting, grouping, and pins remain available. Tag and property browse filters, along with the include-subfolders control, do not apply because the source comes from links rather than a folder. Filters pause here and clear when you return to a folder or box. Card grouping pauses during a draw or while the card search contains a query. Which file types appear follows **Show file types**; see [File types](./browsing-cards.md#file-types).

Outgoing links and backlinks each remember their own sort. Both default to **Reference count**, highest first; edited time, created time, and filename remain available. They still share grouping and pins with folder browsing. A linked-note source is temporary: Card Workspace restores the last folder, not a linked-note source, on startup.

## Save a snapshot as a card box

Choose **Save as card box…** in the toolbar to copy the currently visible linked cards into a new [card box](./card-boxes.md). An active search therefore affects what enters the snapshot; dormant browse filters do not affect it.

The saved notes are manually added members. The box is a fixed snapshot, not a live backlinks or outgoing-links rule; later graph changes do not change its membership automatically.
