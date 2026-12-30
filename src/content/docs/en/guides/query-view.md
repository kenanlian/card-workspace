---
title: Query view
description: Combine folder, tag, and property conditions, check the matching file count, and save a query as card box rules.
tags: [card-workspace, guides/navigation, features/query-view]
workflow: [gather, organize]
---

<!-- knowledge:query -->

The rightmost toolbar button opens Query view. Combine folder, tag, and property conditions in nested All, Any, and None groups. **Matching files** counts each file once before full-text search and task filters, even a note with three tasks. Card search terms don’t carry over to task search. If [Task view](./task-view.md) is empty, clear task search, check status and date filters, and inspect the originals. Even notes with no checkbox tasks count toward the file total.

<!-- /knowledge:query -->

## Find project notes that need follow-up

1. In [Navigation](./navigation.md), open the `Projects` folder. In the stream toolbar, the three buttons are Card, Task, and Query from left to right. Select the rightmost dot. The active view shows an icon.
2. Use **All of the following are true** for the outer group. Keep the **Folder → In → Projects** condition and enable subfolders with the tree icon.
3. Choose **Add group** and select **Any of the following are true**. Use **Add condition** twice to enter **Tag → Has → #follow-up** and **status → Equals → waiting**. Search for the property by name in the first field.
4. Add another group beside that one. Choose **None of the following are true** and add two Tag conditions with **Has**, one for `#archived` and one for `#cancelled`. Either tag excludes a note, even when its status is `waiting`.
5. Check the count, then switch to Card or Task view to inspect the results. Changing sources keeps the selected view. To reuse the folder query, choose **Save as card box** in Query view.

Use the arrow keys and Enter to accept a suggestion or Escape to dismiss it. Finish each condition to apply it. **Undo** and **Redo** step through edits. Navigation or edits in another stream can reset this history.

A plain click on a new tag or property value replaces the browse filters. To keep the query above and require `#atlas` as well, Ctrl-click the tag (Cmd-click on macOS) or choose **Add to filter**. This adds a requirement outside the nested groups. See [Property filters](./property-filters.md) for multiple values of one key.

## Choose a comparison

Use **In** or **Outside** for a folder, with subfolders optional. **Tag** checks both frontmatter and inline tags, including descendants. For properties the editor uses Obsidian’s assigned type, then cached values, falling back to text.

| Field | Available comparisons |
| --- | --- |
| Text | Equals, does not equal, contains, does not contain, starts with, ends with |
| List | Contains or excludes a whole item, or has any, all, or none of several items. For mixed lists choose the observed type of each item. |
| Number | Equal, unequal, greater than, less than, at least, at most. Negative numbers and decimals work. |
| Checkbox | Equals or does not equal Checked or Unchecked |
| Date | On, not on, before, after, on or before, on or after |
| Date & time | Compare dates and times down to the second |
| `tags` property | Match whole list items in frontmatter only |

Both date types accept yesterday, today, tomorrow, the last N days, and the next N days. Both ranges include today and use local calendar days. **Before** compares against a specific date you choose. That cutoff stays fixed after you save it.

For any property, check whether it exists, is absent, is empty, or is populated. **Is empty** includes missing properties. Zero and unchecked boxes are populated. Older **Exists but is empty** conditions require the key to be present. If the property type changes, a previously saved operator stays visible until you replace it.

| Date you need | Where to look |
| --- | --- |
| When a file was created or last edited | Sort or group by file time in [Card view](./browsing-cards.md#sort-and-group). **Relative periods** groups the results without changing which files match. Date properties have their own values. |
| When to revisit a note | Query a top-level date property such as `followup`. Use **Is empty** to find missing dates. To find outstanding follow-ups before a cutoff, combine **Before** a specific date with a status that indicates pending work. |
| Which tasks are overdue | In [Task view](./task-view.md), filter for incomplete tasks and group by due date. Dates come from task lines, and only tasks in matching files appear. |

## Edit a card box or inspect links

In a [card box](./card-boxes.md), **Card box rules** save automatically for all streams showing that box. Empty rules leave only manual members. **Temporary filters** apply after rule matches, exclusions, and manual additions. They can hide manual members. Navigation filters change only this section, which clears when you switch sources.

Choose **Merge into rules** to require both the old rules and the temporary filters. With no previous rules, the filters become the first rule. The temporary section clears after a successful save, so manual members can reappear. If saving fails, choose **Retry**.

For [linked notes](./linked-notes.md), Query view shows the reference, direction, and file count. File filters pause and the editor is read-only. On desktop, start with a folder or card box and [link two streams](./multi-card-stream.md) to edit a query beside its results.

## Test conditions before saving

For a [live follow-up list](../workflows/dynamic-workspace.md), start in a folder with one note that should qualify and one that should stay out. Switch back to cards after each group to check both. If results surprise you, clear full-text search and check whether exclusions ended up inside an “any” group. Existing box rules autosave, so test narrower criteria with temporary filters first. See [what the count covers](../reference/limits-and-privacy.md#metadata-and-links).
