---
title: Organize notes without moving files
description: Build a project reading list across folders and compare notes by status.
tags: [card-workspace, workflows/organize]
workflow: [gather, organize]
---

Use a [card box](../guides/card-boxes.md) to collect project notes across folders while leaving each file in place. Save a folder view as a rule to include new matches automatically. Add individual cards by hand for exceptions that should stay even when their tags or properties change.

For a project overview, [group by a property](../guides/property-filters.md) such as `status` to see drafts alongside finished notes. Grouping changes the layout without changing membership. Clear the card search and exit draw mode to see the groups.

## Build a project reading list

1. Open the vault root in [Navigation](../guides/navigation.md), include subfolders, and select a project tag such as `#atlas`.
2. In **Boxes**, choose **Save current view as card box…**. Check the match count and name the box *Atlas*.
3. For an untagged brief, right-click its card and choose **Add to card box** → *Atlas*. To include another folder view automatically, right-click *Atlas* and choose **Add current view to this card box**.

Tag and property filters replace each other. Save each view separately to include notes matching **either** rule. Older rules containing both kinds of condition still require **both**.

## Compare progress

1. Right-click **Properties**, choose **Choose visible properties**, and enable `status`.
2. Open *Atlas* and choose **Sort & group → Group by → Property** → `status`. Look in **Unassigned** for notes without a supported value.
3. To drop an irrelevant result, choose **Remove from card box** on its card. The file stays in its original folder.

## Narrow the list or retire it

Select a tag or property value inside *Atlas* to narrow the visible cards. **Clear filters** brings back the other members without changing your search. Switching to another folder or box clears these filters too. When the project ends, deleting the box removes its rules and arrangement while keeping every file in the vault.
