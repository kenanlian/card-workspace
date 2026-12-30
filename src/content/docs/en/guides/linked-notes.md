---
title: Linked notes
description: Browse link context, follow or pin a source note, and open cards at the referenced location.
tags: [card-workspace, guides/navigation, features/links]
workflow: [gather, reframe]
---

<!-- knowledge:links -->

**Backlinks** show which notes cite the active note. **Outgoing links** show the files it cites. Choose **Pin to this note** to hold the reference steady while results update as links change.

[Query view](./query-view.md) is read-only in Links, and tag and property filters pause. Search and choose **Save as a card box…** to make the visible cards manual members of the [box](./card-boxes.md). The snapshot captures membership only. Links can change without changing the list, and edits to the original files still show up.

<!-- /knowledge:links -->

## Open a linked-note source

Open a supported note in the editor, then choose:

- **Outgoing links** — files referenced by the source note
- **Backlinks** — notes that reference the source note

The source note itself is not included. If no supported note is active, both entries are disabled. Empty results show **No linked notes**.

Standard Markdown links and Obsidian Wikilinks both contribute to Obsidian’s resolved graph. This documentation uses relative Markdown links, so opening it as a vault provides a small working example: this page links to [Navigation](./navigation.md), while Navigation receives the backlink.

## Follow or pin the source note

Entering Links in the current stream follows the active editor note. Switching direction keeps the same reference. On desktop, opening Links in a new stream or duplicating a Links stream fixes the reference by default. For example, middle-click Backlinks on a project brief to keep its references visible while you read meeting notes.

Use **Pin to this note** in the toolbar to hold the source on the current note while you open other cards. Choose **Resume following the active note** to reconnect it to the editor.

## Link context and opening location

Without a search query, each linked file stays one card. A badge shows how many references connect it with the source note. Repeated references inside one paragraph share a context and keep their occurrence count. Repeated links to the same destination location share one preview. Click a snippet to open the reference or destination it shows.

- **Backlinks** show the paragraphs that link to the source. [Settings](../reference/settings.md#backlink-snippets) chooses 1, 2, 3, or all contexts; the default is 3. A card can expand the rest with **Show reference contexts** and collapse them again.
- **Outgoing links** with a resolved heading or block reference, such as `[[Note#Heading]]` or `[[Note#^block-id]]`, preview that target. Whole-note links and unavailable locations use the opening excerpt, within the ordinary preview-line budget.
- **Active search** — the matching text’s context takes priority over the link location.

Enable **Jump to link location when opening a link card** in [Settings](../reference/settings.md) to jump to the previewed location when you click a card or open it through its menu. An active search takes priority and jumps to matching text. This setting is off by default and applies only to linked-note sources; a missing location falls back to opening normally.

## Refine and arrange linked cards

Search, sorting, grouping, and pins remain available. Tag and property browse filters, along with the include-subfolders control, do not apply because the source comes from links rather than a folder. Filters pause here and clear when you return to a folder or box. Card search pauses grouping. To draw cards, save the results as a box first. Which file types appear follows **Show file types**; see [File types](./browsing-cards.md#file-types).

Both directions default to **Reference count**, highest first. Edited time, created time, and filename are also available. Desktop streams keep separate sorting and grouping but share pins with folder browsing. [Query view](./query-view.md) shows a read-only reference, direction, and file count. Restoring the [desktop pane](./multi-card-stream.md) restores Links streams and their follow or fixed mode.

## Save a snapshot as a card box

Choose **Save as a card box…** on the toolbar to add the currently visible linked cards to a new [box](./card-boxes.md) as manual members. Active search affects the selection. Paused browse filters have no effect.

Remove a reference and the note stays in the box. New references appear in live backlinks, where you can add them by hand. You could also add a rule to collect notes tagged `#atlas` automatically. That rule follows the tag. A box rule cannot track link relationships directly.

## Check a missing backlink

Before building a [reading list](../workflows/review-related-notes.md), follow the link in a meeting note to check that it opens the right brief. A plain title or unresolved link cannot supply a backlink. If opening the meeting note changes the list, return to the brief and pin the reference. See [Metadata and links](../reference/limits-and-privacy.md#metadata-and-links).
