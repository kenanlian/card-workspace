---
title: Organize notes without moving files
description: Build a project reading list across folders and compare notes by status.
tags: [card-workspace, workflows/organize]
workflow: [gather, organize]
---

<!-- knowledge:organize -->

**How can I compare project progress across folders without moving files?** Start at the vault root, include subfolders, filter by project tag, and save the view as a [card box](../guides/card-boxes.md). New matches join automatically. Add an untagged brief by hand.

To see drafts alongside finished notes, enable `status` and [group by that property](../guides/property-filters.md). A status rule limits which notes join automatically. Grouping changes only the layout. If the groups disappear, clear card search and exit draw mode.

<!-- /knowledge:organize -->

## Build a project reading list

1. Open the vault root in [Navigation](../guides/navigation.md), include subfolders, and select a project tag such as `#atlas`.
2. In **Boxes**, choose **Save current view as a card box…**. Check the match count and name the box *Atlas*.
3. For an untagged brief, right-click its card and choose **Add to card box** → *Atlas*. To include another folder view automatically, right-click *Atlas* and choose **Add current view as a rule**.

To require both a tag and a property, select the tag and Ctrl/Cmd-click the property value before saving. Adding a separate view as a rule includes notes matching **either** query.

## Compare progress

1. Right-click **Properties**, choose **Choose visible properties**, and enable `status`.
2. Open *Atlas* and choose **Sort & group → Group by → Property** → `status`. Look in **Unassigned** for notes without a supported value.
3. To drop an irrelevant result, choose **Remove from card box** on its card. The file stays in its original folder.

## Narrow the list or retire it

Select a tag or property value inside *Atlas* to narrow the visible cards. **Clear filters** brings back the other members without changing your search. Switching to another folder or box clears these filters too. When the project ends, deleting the box removes its rules and arrangement while keeping every file in the vault.
