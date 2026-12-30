---
title: Card boxes
description: Save reusable collections with folder, tag, and property rules, plus their own arrangement.
tags: [card-workspace, guides/organizing, features/card-boxes]
workflow: [organize]
---

<!-- knowledge:boxes -->

**Card box rules** in [Query view](./query-view.md) save automatically for all streams showing the box. Manual additions override exclusions, and exclusions override rule matches. Removing a member or deleting a box keeps the original files.

- From another folder view, right-click the box and choose **Add current view as a rule**. Either query can admit a note (OR).
- **Temporary filters** narrow the display. Choose **Merge into rules** to require both the original rules and the filters (AND), or to create the first rule in an empty rule set.
- Temporary filters can hide manual members, which may reappear after the merge. Draws include members of visible file types and ignore temporary filters.

<!-- /knowledge:boxes -->

## Membership

Right-click a box and choose **Edit query** to open [Query view](./query-view.md). **Card box rules** combine folder, tag, and property conditions in nested All, Any, and None groups. As notes change, matches enter and leave automatically. Empty rules leave only manually added notes.

For example, a box collects notes tagged `#atlas` and includes an untagged brief added by hand. A temporary filter for `status = draft` hides the brief because it has no status. After a merge, automatic matches must be drafts with the tag. The filter clears and the brief reappears. If saving fails, choose **Retry**.

Each box stores its own default sort and grouping and shares pins across its streams. Desktop toolbar changes to sorting or grouping affect the current stream. Saving a folder view copies its current grouping.

## Create a box from a view

Right-click **Boxes** and choose **New card box…** to start empty. To collect matches automatically, browse a folder and choose **Save current view as a card box…** or **Save as card box** in Query view. Check the match count and name the box. The saved query includes folder scope, subfolders, and the combined file conditions. Card search terms and task filters stay out of the rules.

For example, select `#atlas` and Ctrl/Cmd-click `status = active` in [Properties](./property-filters.md) before saving to require both. To save visible [linked notes](./linked-notes.md) instead, use the snapshot action. It creates manual members.

## Add more to a box

- Open another folder query, right-click the box and choose **Add current view as a rule**. This adds an alternative (OR). Either query can admit a note.
- Right-click a card and choose **Add to card box**, including **New card box…**.
- Drag cards onto a box in the navigation column. Dragging a selected card adds the whole visible selection. See [Drag cards onto navigation](./navigation.md#drag-cards-onto-navigation).
- In **Bulk** mode, choose **Add to card box** to add the selection. See [Writing and organizing](./writing-and-organizing.md).
- In quick input, choose one or more boxes before sending. See [Quick input and templates](./quick-input-and-templates.md).

## Create notes in a box

With a box open, **New** on the toolbar creates a note and adds it to the box as a manually added member. The note is saved in **Folder for new notes in card boxes** (**Settings → Card Workspace → New notes and templates**), which defaults to the vault root. Only [unambiguous values](./property-filters.md) from temporary browse filters carry over. Saved membership rules do not supply note metadata.

## Configure and arrange a box

Right-click a box and choose **Configure card box…**. The dialog shows:

- **Draw cards** — select the method and group size or reset progress
- **Sort** — the box’s card sort, independent of folder browsing
- **Grouping** — the dimension, property, group order, and direction saved with this box
- **Manually added** — notes included directly
- **Removed notes** — exclusions that can be restored one at a time or all together

Use **Sort & group** on the toolbar to group a box by folder, complete tag set, task status, an enabled property, created time, edited time, or card-box rule. Time grouping offers Day, Week, Two weeks, Month, Year, and Relative periods; see [Browsing cards](./browsing-cards.md#sort-and-group) for the bucket rules. See [Property filters](./property-filters.md) for property grouping. Group order can follow the default sequence, name, or card count, in either direction.

## Draw cards

Open a box and choose the dice button on the toolbar, or on a phone choose **More actions → Draw cards**. Each box stores its own draw method and group size in **Configure card box → Draw cards**. Groups default to 5 cards and can contain 1–100.

- **Random each time** draws an independent random group. The current group is local to the view and is discarded when you leave draw mode.
- **Complete a round** draws every visible member once per round. The last group can be smaller; the next draw starts a new round. The current group and progress are saved.
- **Daily wander** shares round progress with Complete a round but generates one group per local calendar day. Reenter the box to get the next day's group; leaving the view open overnight does not replace it, and missed days do not accumulate.

Pins, sorting, and grouping don’t affect draws. To draw only drafts, you could save a separate box from a folder query for drafts and check for manual exceptions. With just a temporary draft filter on the original box, you could still draw the untagged brief you added by hand.

Search pauses the current group and covers the full visible box. You can’t draw another group until you clear search, which restores the same group. Bulk actions apply to visible search results while searching and to the current group otherwise.

If some current members leave the box, they disappear without replacement. If the entire group leaves, a replacement is drawn immediately, including in Daily wander; an empty box waits for members to join. Hiding a file type only hides its card and keeps its draw progress. File and folder renames preserve identity.

Changing group size affects the next group. Duplicating a box copies its draw configuration without progress. Leaving the box or closing the view exits draw mode. Resetting progress takes effect immediately even if you later cancel the configuration dialog. If saving progress fails, the current group stays visible and **Retry saving** does not draw another group.

## Remove notes and delete boxes

Inside a box, right-click a card and choose **Remove from card box**. The note is excluded from this box, not deleted from the vault. Restore it from the configuration dialog or the box menu.

Deleting a box removes only the box, its rules, and its saved arrangement. Your notes stay in the vault.

## Filters and startup behavior

Navigation filters edit **Temporary filters**. They narrow the box after membership is resolved and can hide manual members. **Clear filters** keeps the search text. Changing sources clears temporary filters. Card grouping pauses during draws and card searches. See [Browse filters](./browsing-cards.md#browse-filters).

Linked streams in one pane share temporary filters. To compare the filtered and unfiltered views, duplicate a stream and try the filter in the independent copy. Even there, **Merge into rules** changes the shared box.

Restoring the [desktop workspace](./multi-card-stream.md) can reopen a box with its stream’s browsing conditions.

## Trace a missing member

Exit draw mode and clear search and temporary filters. For a [project box](../workflows/organize-without-moving.md), inspect exclusions and rules. For a [reading list](../workflows/review-related-notes.md) saved from backlinks, return to the live backlinks and add new material manually. If the whole box disappears on another device, check [what syncs](../reference/limits-and-privacy.md).
