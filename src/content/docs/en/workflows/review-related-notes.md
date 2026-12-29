---
title: Review related notes
description: Follow a project’s links, save a reading list, and revisit a few cards each day.
tags: [card-workspace, workflows/review]
workflow: [gather, reframe]
---

<!-- knowledge:review -->

**How can I revisit a few notes about the project budget each day?** Search the brief’s [backlinks](../guides/linked-notes.md) for `budget`, save the visible results as a separate card box, and choose [Daily wander](../guides/card-boxes.md#draw-cards). Draws ignore temporary filters. Add relevant new backlinks to the box by hand.

Daily wander gives you one group per local calendar day. An open view keeps its group at midnight. Reopen the box and draw again the next day. Missed days do not accumulate. Search covers all visible cards in the box and disables the next draw. Clear search to restore your group.

<!-- /knowledge:review -->

## Collect references to a project

You need to check which Atlas costs the team agreed to. Create or open a brief named `Atlas.md` in Obsidian. In two other Markdown notes, write one line each.

| Note | Body |
| --- | --- |
| `Estimates.md` | `[[Atlas]] Set a budget for interviews. #atlas` |
| `Schedule.md` | `[[Atlas]] Book the meeting room. #atlas` |

1. Open *Atlas* in the editor. In Card view, clear search and choose **Links → Backlinks**. You should see two cards. If the list is empty, check that each `[[Atlas]]` opens the brief. A shared tag alone cannot create a backlink.
2. If the stream follows the editor, choose **Pin to this note** on the toolbar. Click the *Estimates* snippet to read the discussion. Both cards should stay in view while the editor shows *Estimates*. If the list switched to *Estimates*’s references, reopen *Atlas* and pin it before continuing.
3. In the stream toolbar, open [card search](../guides/browsing-cards.md), set **Search fields → Title and body**, and enter `budget`. Only *Estimates* should remain. The magnifier in navigation searches navigation entries. Tag and property filters pause in Links.
4. With the search still active, choose **Save as a card box…** on the toolbar and name it *Project review*. To collect both references instead, clear search before saving.

## Update the reading list

**Check what the snapshot keeps.** Add `[[Atlas]] The travel budget is approved.` to a third note, *Travel*. Clear search in the pinned backlinks. You should now see three references. Open *Project review* under **Boxes**. If you saved the single search result, it still contains only *Estimates*. Opening that card edits the original file, so later corrections to the text are visible in the box.

1. To include *Travel*, open *Atlas* in the editor again and choose **Links → Backlinks**. Right-click *Travel* and choose **Add to card box → Project review**. Open the box and check for both budget notes. To retire an outdated entry, right-click its card in the box and choose **Remove from card box**. The original reference stays in the brief’s backlinks.
2. To track your reading, give *Estimates* a text property `status` with the value `read`. Leave *Travel* unset. Right-click **Properties → Choose visible properties**, enable `status`, and click **Done**.
3. With search clear and draw mode off, choose **Sort & group → Group by → Property → status**. Look for *Travel* under **Unassigned**. After checking the approval, set its property to `read` and watch it join *Estimates*. This [grouping](../guides/property-filters.md) helps you check coverage. It won’t keep read notes out of a draw.

## Read five cards a day

1. Right-click *Project review* and open **Configure card box… → Draw cards**. Choose **Daily wander**, set **Cards per group** to 5, and click **Done**.
2. Open the box in Card view and click the dice button. On a phone, choose **More actions → Draw cards**. With only the two sample notes, you get two cards. A larger list gives you up to five from the remaining notes each day until the round ends.
3. Search for `travel` to check the approval. Search temporarily covers the full visible box. Clear the query to return to today’s cards. To read more today, exit draw mode and browse the list. For a fresh daily group, leave and reopen the box tomorrow and draw again.

When you have enough evidence, [write from the original sources](./write-from-sources.md). To keep new references in sight as you write, [put the live backlinks beside your reading list](../guides/multi-card-stream.md).
