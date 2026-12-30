---
title: Write a draft from source notes
description: Turn an interview and a changing project brief into an article opening with a traceable source and editable prose.
tags: [card-workspace, workflows/draft]
workflow: [gather, reframe]
---

<!-- knowledge:draft -->

Embed a changing brief so your draft shows updates. To rework an interview quote, copy the Markdown section and keep a section link beside it for reference. Copied text stays unchanged when the source changes.

<!-- /knowledge:draft -->

## Gather two sources beside the draft

Your Atlas article needs to explain why readers miss the map legend. Use two Markdown notes tagged `#atlas`, or make these short examples in Obsidian.

- In *Atlas brief*, write *Test a legend beside the route.* This plan may change.
- In *Atlas interview*, add a heading `## Observation` and write *The reader traced the route twice before spotting the legend.* Add `## Next steps` on a new line with a reminder to schedule another interview.

Put `#atlas` on its own line at the top of each source that lacks the tag. If you reused the notes from [Getting started](../guides/getting-started.md), only the brief needs the tag.

Open a new Markdown note called *Atlas article* in editing mode. Add the headings `## Opening` and `## Sources`, leaving space under each. In [Navigation](../guides/navigation.md), select the vault root, include subfolders, and select `#atlas`. Check that both source cards are visible while the article stays open.

## Write the opening on desktop

1. Under **Settings → Card Workspace → Content insertion**, set **Card drag insert behavior** to **Ask every time** and turn on **Enable section drag insertion**. This lets you choose what to take from each card.
2. Drag *Atlas brief* under *Sources*. Choose **Insert embed link → Whole note** to display the current plan. If you only want a way back, use a link such as `[[Atlas brief]]` instead of the embed `![[Atlas brief]]`.
3. Drag *Atlas interview* under *Opening*. Choose **Insert section content → Observation**. You should see the sentence without the heading or the scheduling reminder. A section includes nested headings and ends at the next heading of the same or higher level. If headings are still loading, drop the card again.
4. Rewrite the sentence as *A reader followed the route twice before finding the legend. What if the key sat beside the route?* Drag the interview under *Sources* and choose **Insert section link → Observation** so you can check the original wording later.

Follow the section link to check that the interview still has the original sentence. Back in the article, switch to reading view. The opening should show your rewrite and the brief should display its current text.

## Insert from a phone or tablet

Place the cursor in the article first. Open the [card menu](../guides/mobile.md#insert-and-copy-card-content), check that it names *Atlas article*, then choose the insertion action and section. If the target changed and insertion is refused, return to the article, position the cursor again, and reopen the cards.

## When to merge instead

If the sources are already complete article sections, use [Bulk mode](../guides/writing-and-organizing.md#bulk-mode) to merge at least two Markdown notes into a new file. The merge copies the current text. Later edits to the originals won’t update the draft. Check the order in the preview. Only the first note’s properties carry over. Leave **Trash source notes after merge** off to keep the originals.

For another round of reporting, [review related notes](./review-related-notes.md) to find other accounts that link to the brief.
