---
title: Manage tasks scattered across notes
description: Find unfinished Atlas tasks in meeting notes and a journal, group them by due date, and verify a completed task in its original note.
tags: [card-workspace, workflows/tasks]
workflow: [gather, organize]
---

<!-- knowledge:todo -->

Use Query view to select source files, then filter for incomplete tasks in Task view. Clear the task date filter and group by due date to see both **Overdue** and **No due date**. The 📅 on the task line supplies the due date independently of note properties and file creation time. Checking a task writes `[x]` to the original line.

<!-- /knowledge:todo -->

## Collect tasks from two notes

Choose two Markdown notes in different folders. Put `#atlas` on its own line in the body of each note. Add the following lines to their respective notes, keeping the space inside each checkbox.

| Note | Task line |
| --- | --- |
| Meeting notes | `- [ ] Send the quote` |
| Journal | `- [ ] Confirm the delivery time` |

1. In the Card Workspace [navigation panel](../guides/navigation.md), open the vault root, turn on **Include subfolders**, and select the `#atlas` tag. This brings both folders into scope.
2. Choose the rightmost toolbar button for [Query view](../guides/query-view.md). **Matching files** should show 2 if these are the only notes with the project tag. The tag selects the whole note, so you can leave it off individual task lines.
3. Choose the middle toolbar button for **Task view**, then **Task status → Incomplete**. Look for both tasks. If the file count is right but a task is missing, clear the text in **Filter tasks** and any **Task dates** filter. Check the original line for a missing checkbox.

## Group today’s work

1. On “Send the quote,” select the 📅 **Due date** chip and choose **Today**. This adds 📅 and today’s date to the task line. Leave “Confirm the delivery time” undated.
2. Choose **Sort & group → Group by → Due date**. On narrow screens, open **More actions** first.
3. Look for “Send the quote” under **Today** and “Confirm the delivery time” under **No due date**. Give the latter a due date of yesterday to move it to **Overdue**. Clear that date to move it back to **No due date**. Filtering for tasks due today would hide it in both cases.

## Finish one task and verify the edit

Once you’ve sent the quote, check the box on its task card. The task disappears from the incomplete list. Switch to **Task status → Completed** and click “Send the quote” to open that line in the meeting notes. In Source mode, check that it starts with `- [x] Send the quote` and still includes the due date.

If you checked it by mistake, uncheck it in the completed list and switch back to **Incomplete**. Only lowercase `[x]` counts as complete. Uppercase `[X]` stays in the incomplete list. See [Task view](../guides/task-view.md) for more date options.

For notes due for review soon, [save a follow-up query as a card box](./dynamic-workspace.md). To check overdue tasks across the project, keep the vault-wide tag scope above. Even a task due today can sit in a note outside the follow-up box.
