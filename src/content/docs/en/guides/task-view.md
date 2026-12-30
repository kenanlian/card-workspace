---
title: Task view
description: Browse, filter, sort, group, and edit checkbox tasks from Markdown notes.
tags: [card-workspace, guides/tasks, features/task-view]
workflow: [organize]
---

<!-- knowledge:tasks -->

Checkboxes in note previews are read-only. Choose the middle toolbar button for **Task view**. Checking a task writes lowercase `[x]` to the original Markdown line. Unchecking it writes `[ ]`. Only lowercase `[x]` counts as complete. Task text filtering works without the full-text index. Dates stay on the task line. The plugin doesn’t sync them to the system calendar or send scheduled reminders.

Enhanced editing and automatic creation and completion dates default to off. Automatic completion dates require enhanced editing in the editor but work independently on task cards. Upgrades keep saved choices.

<!-- /knowledge:tasks -->

Switch sources to see tasks from another folder, card box, or linked note. The stream stays in Task view and may show **Reading tasks…** while it checks Markdown files. Use the rightmost button for [Query view](./query-view.md) to choose which files supply tasks, or the leftmost for [Card view](./browsing-cards.md).

## Task cards

Each card represents a root checkbox task. Nested checkbox tasks appear beneath it as subtasks; the footer reports their completed/total count. Plain list items are not cards. A checkbox nested under a plain bullet stays with its nearest checkbox ancestor, or becomes its own card if there is none. Only Markdown notes contribute tasks.

Click a task’s text to open that line in its note using the normal card-opening behavior. Enter or Space does the same. Ctrl/Cmd-click and middle-click open a new tab. In the context menu, **Open task** uses the normal card-opening behavior, while **Open task in new tab** always opens another tab. Turn on **Show source note on task cards** to add a clickable note name to each card.

`[ ]`, `[X]`, `[-]`, `[/]`, and other custom statuses count as incomplete. Parent and child checkboxes are independent. Checking a task can also add today’s completion date when **Add completion date when checking off tasks** is enabled.

Under **Settings → Card Workspace → Tasks**, **Completed task appearance** offers **No style** (default), **Strikethrough**, or **Muted text**.

Task text is shown without inline Markdown markers; links show their visible labels. Dates and a trailing block ID are omitted. Other task fields, such as priority and recurrence, remain part of the task text.

## Find and organize tasks

In task mode, the search box says **Filter tasks**. It matches a case-insensitive substring in the task text, nested subtasks, or note title. It is a local filter and does not use the full-text index. Each stream keeps its own task text, status, date filters, sorting, and grouping, even when [linked desktop streams](./multi-card-stream.md) share file conditions and full-text keywords. File conditions select notes before tasks are listed. For linked-note sources, the stream includes all tasks in associated Markdown notes, and tag and property browse filters pause.

Use **Sort & group** to arrange tasks. The default is **Due date**, ascending, with **None** grouping. Sort fields are **Due date**, **Created date**, **Completed date**, **File**, and **Task text**. Missing dates stay last in either direction; ties keep note and line order. Groups include **None**, **File**, **Status**, **Tag**, **Wiki link**, **Due date**, **Created date**, and **Completed date**. Due-date groups are **Overdue**, **Today**, **Tomorrow**, **This week**, **Later**, and **No due date**; the week follows Obsidian’s first day of the week. Created-date and completed-date groups use **Day**, **Week**, **Two weeks**, **Month**, **Year**, or **Relative periods**, with tasks missing that date in a separate group. **Collapse all** and **Expand all** apply after groups exist.

**Task status** filters for all, incomplete, or completed tasks. **Task dates** filters by created, completed, or due date, using a calendar week, reporting period, or custom inclusive range. Reporting periods use a configurable deadline weekday, initially Thursday; a Thursday deadline means Friday through Thursday. Select **Apply** to commit a date filter; cancelling or closing the form discards its draft. Task filters stay in place when you switch sources or views. A task missing the selected date does not match. When a parent is filtered out, matching descendants attach to the nearest retained ancestor or appear as separate cards.

Use **Copy results** to copy every task in the stream. Group headings and task menus also offer copy actions. Choose plain text, an unordered list, or a task list. Copies preserve task and group order, include nested tasks, and do not add source note names. **Preserve original task information** keeps inline Markdown and task dates in all formats; block IDs are always removed. Clipboard failures open selectable text for manual copying.

Pins do not affect task mode, and task cards have no pin control; saved pins apply again in card mode. Bulk actions, note creation, and card-box management are also available again in note-card mode. On compact screens, copy and sort/group actions are under **More actions**.

## Dates on task cards

Each task line has **Created date** (➕), **Completed date** (✅), and **Due date** (📅) chips. Click a chip to set or clear the date. The calendar offers **Today**, **Tomorrow**, **Next Monday**, and **Clear**. On phones it opens as a bottom sheet; on other devices it opens beside the chip. A failed save leaves the picker open so you can retry.

The calendar is a date picker. For a timed notification, set a separate reminder in your system calendar with the note title so you can find it again. If you change the task date, update the reminder separately.

Dates are stored in the Markdown task line using Obsidian Tasks emoji syntax. A due date written with 📆 or 🗓 is read as a due date; editing it rewrites the marker as 📅. The first valid date of each kind is used. The default colors are blue for created, green for completed, yellow for due, and red for overdue open tasks. You can change each color in [Task view settings](../reference/settings.md#tasks).

## Edit tasks in a note

**Enhanced task editing**, **Add created date to new tasks**, and **Add completion date when checking off tasks** start off. Existing choices are preserved. A tip below the toolbar points to **Settings → Card Workspace → Tasks** while any option is off. Close it for this visit or choose **Don’t show again** for this vault on this device.

In Live Preview, **Enhanced task editing** adds date buttons at the end of task lines. The buttons set created, completed, and due dates using the same calendar as task cards. **Compact** shows unset dates on the hovered or current line; **Full** always shows all three. Choose **Chips** or **Dots** for their style. With **Hide task date text** on, valid date text is hidden except on the line being edited; the underlying Markdown does not change. Source mode and reading view keep the Markdown text and do not show date buttons.

Run **Insert task or convert lines to tasks** from the command palette, assign a hotkey, or use Obsidian’s core Slash commands plugin. It converts the cursor line or selected lines in one undo step. It leaves headings, code fences, table rows, horizontal rules, and existing tasks unchanged. If **Add created date to new tasks** is on, the command adds today’s created date to tasks it creates or converts. With enhanced editing enabled, newly created editor checkboxes can also receive the date immediately.

**Add completion date when checking off tasks** applies to task cards with enhanced editing either on or off. In the editor, it requires enhanced editing. When enabled, checking preserves an existing completion date and unchecking removes it. Automatic editor date updates do not apply to paste, undo/redo, sync changes, or large edits. The date buttons do not appear in frontmatter, fenced code, or display math. See [Task view settings](../reference/settings.md#tasks) for the defaults and all related options.

## Find an overlooked task

When [gathering tasks](../workflows/manage-tasks.md), group by due date first and check the undated group. Filtering to tasks due this week would hide them. If a task disappears from the open list after you check it, show all statuses and inspect its source. For missing completion dates, check [Tasks settings](../reference/settings.md#tasks).
