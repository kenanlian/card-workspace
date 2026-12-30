---
title: Build a project workspace that updates itself
description: Find active project notes due for follow-up in the next seven days, exclude archived material, save the rules, and compare notes with tasks.
tags: [card-workspace, workflows/followup]
workflow: [gather, organize]
---

<!-- knowledge:followup -->

Save a project query as a card box. Its rules update membership as notes change. A date property such as `followup` selects notes to revisit. **Next N days** includes today and skips both past and missing dates. **Is empty** matches only undated notes. To include a recent backlog, put **Last N days** and **Next N days** in one “Any” group.

<!-- /knowledge:followup -->

## Prepare two Atlas notes

Suppose you want to open your workspace each morning and see only active notes due for follow-up in the next seven days. In one folder, create two Markdown notes called “Quote” and “Delivery.” In Obsidian’s note properties, add a text property called `status` and a date property called `followup`. Use the date picker to select the actual dates.

| Note | Tags in the body | status | followup |
| --- | --- | --- | --- |
| Quote | `#atlas` | `active` | Today |
| Delivery | `#atlas` and `#archived` | `active` | Tomorrow |

Add `- [ ] Contact the supplier` on its own line in “Quote.” The `followup` property tells you when to revisit the note. The task can have its own due date or none at all.

## Check the scope before saving

1. In Card Workspace navigation, open the folder containing both notes. Clear any search and previous filters. Choose the rightmost toolbar button for [Query view](../guides/query-view.md).
2. Set the outer group to **All of the following are true** and keep the folder condition. Use **Add condition** to add **Tag → Has →** `#atlas`, `status` **→ Equals →** `active`, and `followup` **→ Next N days →** `7`. Type a property name into the first field to find it. The range includes today and the next six days in local time.
3. Check **Matching files**. If only these two notes qualify, the count should be 2. Add **Tag → Does not have →** `#archived`. The count should drop to 1. Switch to Card view and check that only “Quote” remains.
4. Return to Query view, choose **Save as card box**, and name it “Atlas follow-up.” The box saves a relative date rule. Each time it evaluates the rule, the range starts on the current day.

If **Next N days** is missing, check that the [property type](../guides/query-view.md#choose-a-comparison) for `followup` is Date. If the count is too high, finish any incomplete conditions and check whether the outer group is set to “Any.”

**To catch missed follow-ups from the last two days**, you could replace the date condition with an “Any” group containing **Last N days → 3** and **Next N days → 7**. Both include today, so together they cover the previous two days, today, and the following six days. To include unscheduled notes too, add `followup` **→ Is empty** inside that group. Keep the project, status, and archive exclusion in the outer “All” group.

## Change a note to verify membership

Open “Atlas follow-up” in navigation and switch to Card view. In Obsidian’s file explorer, open “Delivery” from its original folder, remove `#archived` from the body, and keep `#atlas`. Check the box again. Both notes should appear. Change the `status` of “Delivery” to `done`. Only “Quote” should remain in the box, and “Delivery” should still be in its folder.

With the original seven-day rule, “Quote” will drop out tomorrow if its follow-up date stays the same, even if “Contact the supplier” is unfinished.

If “Delivery” stays in the box, check whether someone added it manually. Manual members stay even when they no longer match. Try narrower conditions in **Temporary filters** first. Edits to [card box rules](../guides/card-boxes.md) save automatically and affect every stream showing that box.

## Optional side-by-side review

On desktop, open the box in Card view. Choose **New linked card stream** from the stream title menu and switch the new stream to Query view. Create another linked stream, switch it to Task view, and choose **Task status → Incomplete**. You can now compare the rules, the “Quote” card, and the “Contact the supplier” task.

In the query stream, add a temporary filter requiring `#archived`. Both the card and the task should disappear. Clear that filter to bring them back. Changing just the task status or date filter leaves the notes column alone. To include project tasks outside the seven-day window, open the whole vault in an [independent stream](../guides/multi-card-stream.md), filter by `#atlas`, and switch to Task view.

Phones and tablets show one stream. Switch between Query, Card, and Task views in the same box. Next, [work through tasks by due date](./manage-tasks.md).
