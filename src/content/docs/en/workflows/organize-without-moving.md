---
title: Organize notes without moving files
description: Build a project reading list across folders and compare notes by status.
tags: [card-workspace, workflows/organize]
workflow: [gather, organize]
---

<!-- knowledge:organize -->

**How can I compare project progress across folders without moving files?** Start at the vault root, include subfolders, filter by an existing project tag, and save the view as a [card box](../guides/card-boxes.md) if you use it often. Reopen it under **Boxes** in navigation. New matches join automatically. Add an untagged brief by hand.

To see drafts alongside finished notes, enable `status` and [group by that property](../guides/property-filters.md). A status rule limits which notes join automatically. Grouping changes only the layout. If the groups disappear, clear card search and exit draw mode.

<!-- /knowledge:organize -->

## Build a project reading list

Suppose you need a single list for the Atlas weekly meeting. In Obsidian, prepare three Markdown notes in different folders. Put the tag on its own line in the body and set `status` as a text property at the top of the note.

| Note | Body tag | `status` |
| --- | --- | --- |
| `Research/Interviews.md` | `#atlas` | `draft` |
| `Meetings/Kickoff.md` | `#atlas` | `done` |
| `Projects/Atlas.md` (the brief) | None | Leave unset |

1. In Card view, clear any search. In [Navigation](../guides/navigation.md), select the vault root. Use the **Folders** header to include subfolders, then click `#atlas` under **Tags**. Check that you see both *Interviews* and *Kickoff*.
2. Right-click the **Boxes** heading and choose **Save current view as a card box…**. Expect two matches if these are your only Atlas notes. Name it *Atlas* and create it. If the count looks wrong, check the folder scope and tag in [Query view](../guides/query-view.md) before saving. Card search text stays out of the rule.
3. Open the *Projects* folder so you can see the untagged brief. Right-click its card and choose **Add to card box → Atlas**. Open *Atlas* under **Boxes**. You should see all three notes, each still in its own folder.

**Test the rule.** In Obsidian’s file explorer, create `Meetings/Follow-up.md` and add `#atlas`. Reopen the box. The new card should appear alongside the brief. Remove the tag from *Follow-up* and only that card should leave. Using **New** inside the box would add the note manually, so it would stay even without the tag.

## Compare progress

1. Right-click **Properties**, choose **Choose visible properties**, enable `status`, and click **Done**.
2. With *Atlas* open, choose **Sort & group → Group by → Property → status**. *Interviews* and *Kickoff* should be in separate groups. The brief appears under **Unassigned**.
3. Change the *Interviews* property from `draft` to `done` in the editor. Its card should move beside *Kickoff* and stay in the box. If it lands under **Unassigned**, check that `status` is a top-level note property. Text in the body such as `status: done` cannot supply the value.

The desktop toolbar changes the current stream. To save this layout as the box default, right-click *Atlas* and set **Configure card box… → Grouping** to group by the same property.

## Narrow the list or retire it

- **For one meeting**, select `done` under `status` in the box. **Clear filters** brings the brief back. Clear card search separately if it still hides cards.
- **For a lasting change**, select `done` again and choose **Merge into rules** in Query view only if future automatic matches must also be done. The manual brief stays. To admit an entire second folder independently of the tag, open that folder, clear its filters, then right-click *Atlas* and choose **Add current view as a rule**. Either rule can now admit a note.
- **For one irrelevant match**, right-click its card and choose **Remove from card box**. If a tagged note stays missing after you clear the filters, check **Configure card box… → Removed notes**. Choose **Restore** and **Done** to let the rule admit it again.

Deleting the box removes its rules and arrangement while keeping the files. During the project, you can [manage checkbox tasks](./manage-tasks.md) from these notes or [keep the project list beside a second stream](./dynamic-workspace.md).
