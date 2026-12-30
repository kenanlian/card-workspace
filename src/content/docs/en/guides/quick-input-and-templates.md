---
title: Quick input and templates
description: Capture ideas in quick input windows, create notes that inherit the current view, and reuse templates.
tags: [card-workspace, guides/capture, features/quick-input]
workflow: [capture]
---

<!-- knowledge:capture -->

**What happens when I choose New, Quick input, or a template in navigation?**

- Choose **New** in Card view. A query contributes only required tags and unambiguous property values. Optional and excluded conditions are skipped. The note may fall outside the results. Choose a folder if prompted. In a box, only temporary filters supply values, never membership rules. The box saves the note in its configured folder and adds it as a manual member. Linked notes use the last folder you browsed and skip paused filters.
- In **Quick input** (the paper plane), a template prefills an editable draft. Sending writes the note. If a note with the same title exists in the chosen folder, **Append to the existing note** adds only the draft body and preserves the note’s properties.
- Click a template under **Templates** in navigation to create a note immediately. If the template’s folder already contains a note with the same title, the click inserts only the template body and preserves the existing properties.

<!-- /knowledge:capture -->

## New notes

In **Card view**, choose **New** to create and open **Untitled** in the current folder, including the vault root. If a [query](./query-view.md) covers two alternative folders, for example, you’ll be asked where to save. This prompt appears whenever the query cannot narrow the destination to the current folder alone.

- Selected tags and text, number, or checkbox values become frontmatter. For multiple navigation values of the same property, the first actual value in navigation order wins. A missing-only selection writes nothing.
- In a query, only required tags and unambiguous single property values in **All of the following are true** groups carry over. For example, requiring `#project` and `status = open` adds both. Alternatives, exclusions, ranges, and repeated property requirements are skipped. The new note may fall outside the results.
- In a [card box](./card-boxes.md#create-notes-in-a-box), the note is saved in **Folder for new notes in card boxes** (vault root by default), inherits eligible temporary filters, and is added as a manual member. Box rules do not supply properties.
- In a [linked-note source](./linked-notes.md), the note goes to the folder you visited last, without the paused filters.

Without inherited values, new notes start blank. To start with an empty `tags` property instead, change **New note content** under **Settings → Card Workspace → New notes and templates**.

## Quick input

Select the paper-plane button at the right of the navigation header, or run **Open quick input** from the command palette. New drafts start blank unless you set a default template.

On desktop, every draft is its own small window with a colored frame. Several drafts can stay open at once, even while the main Obsidian window is minimized. Drag the three-dot grip at the top to move a draft, and drag its edges or corners to resize it. The pin button at the bottom left keeps that window on top; it starts on for every new draft. Clicking elsewhere keeps the draft; **Cancel** or Esc discards it.

### Before you start

Desktop quick input needs **Obsidian frame** or **Hidden** under **Settings → Appearance → Window frame style**. After changing it, fully restart Obsidian. With the system’s native frame, quick input explains what to change instead of opening; the plugin never changes this setting for you.

### Write and send

Type the note body; Enter inserts a new line and **Ctrl/Cmd+Enter** sends. Both send and cancel shortcuts are disabled during text composition. The draft can also have:

- **Title** — optional; it only sets the filename. Leave it empty to use a timestamp name such as `quick-note 2026-10-17 14-30-05.md`.
- **Folder** — where the note is saved. Folder suggestions search every folder in the vault.
- **Card boxes** — choose one or more boxes; the note is added to all of them when sent. Existing memberships are never removed.
- **Add tags** and **Add property** — edit frontmatter with Obsidian’s own Properties editor. **Ctrl+;** adds a property even when its button is hidden. Properties left completely empty are not saved.

These five controls are shown by default. Use **Settings → Card Workspace → Quick input → Input fields** to change which controls appear in new drafts. Keyboard shortcuts also work for hidden controls.

Sending closes the draft and shows the saved path without opening the note. Keep the window open until you finish. Unsent drafts live only in memory and are lost if you close the window or quit Obsidian.

### Commands and images in desktop drafts

Open the command palette from the draft body to format text, use the six colored highlights, insert a table or task, or find and replace within the draft. Commands that require a saved note are unavailable.

Paste an image to keep it with the draft. Sending writes only referenced images using the destination note’s attachment settings. Cancelling an unsent draft discards its images.

Copy or cut a selection containing an image and paste it into another draft to give that draft its own copy. You can send or cancel either draft independently. Pasting into a regular Markdown note stores the image inline as a data URL, which can make the note larger. If the clipboard contains only an old draft link, copy again from the original draft or paste the original image.

### Retry a failed send

If a write may have succeeded, check the paths in the notice before retrying. The draft keeps the submitted content and destination locked for the same retry. If the note saved but adding it to card boxes failed, retrying finishes only that step.

### Start a draft from a template

Under **Settings → Card Workspace → Quick input**, set **Default quick input template** to a registered template. New drafts use its title, body, YAML properties, and save folder, even when the title and folder fields are hidden. **No template** is the default.

To pick a template for one draft, turn on **Show template selector** under **Input fields**. It is off by default. Select the **Templates** button below the editor to search your registered templates or choose **No template** to clear the template content and restore the draft’s original title and folder defaults. Switching a draft with edits asks for confirmation. Your choice applies to that draft only, and the configured default applies even with the selector hidden.

Quick input reads the latest template, including unsaved edits, and expands date and time variables when it loads the template. If the template or its destination is unavailable, the draft stays as it was and shows a notice.

### When a note with that title exists

**When the title already exists** decides what happens if the title matches a note in the chosen folder:

- **Ask each time** — default; choose on send, or cancel to keep editing
- **Append to the existing note** — add the draft body to that note; its own properties stay as they are, and the send button reads **Append**
- **Create a new note with a number** — for example `Title 1.md`

When the send button reads **Append**, draft properties become read-only. Choosing a new target restores your edits.

**Append position** chooses the start of the body (after the properties) or the end of the note, which is the default.

### Window and global shortcut

Under **Settings → Card Workspace → Quick input** you can set each new draft’s width and height (default 480 × 400 pixels), corner radius, and frame color. **Random** picks a theme color different from the previous draft; you can also pick the accent color, a theme background, or one fixed color.

**Global quick input shortcut** is empty by default. Press a key combination or type an Electron accelerator such as `Control+Shift+Q`, then select **Apply**. The shortcut opens a new draft from any app without bringing the main window forward. An invalid or conflicting combination leaves the previous shortcut in place. **Clear** removes it.

### On phones and tablets

On phones and tablets, open navigation in the left sidebar to reach the paper-plane button. Quick input opens as a full-screen dialog on phones and a centered dialog on tablets. Opening quick input again focuses the current draft. The default template and template selector work on mobile, too. Closing a changed, nonempty draft asks for confirmation. Window size, color, and the global shortcut are desktop-only settings.

## Templates

The **Templates** section in navigation lists your templates. It appears below Links by default.

### Create a template

1. Select the **+** button on the **Templates** header, or right-click the header and choose **New template**.
2. Enter a template name and the folder where notes created from it are saved. The name only appears in navigation and template choices.
3. The template opens for editing with its title selected. Replace the title: it becomes the filename of every note created from the template. The body starts with a short guidance quote; edit or delete it, because it is real template content.

To use a Markdown file you already have, or one synced from another device, right-click it in Obsidian’s file explorer or on a Card Workspace card and choose **Set as template**. This appears for files inside the template storage folder that are not registered yet. The file keeps its name and content.

### Use a template

Click a template in navigation. If no note with the template’s title exists in its folder, a new note is created from the full template. If one exists, the template body is inserted into it, preserving the note’s properties and existing text. **Insert position in an existing note** in the template’s menu chooses the start of the body or the end of the note (default). The note opens in editing mode.

Each click reads the latest version of the template, including unsaved edits.

### Dates and times

`{{date}}` and `{{time}}` in the title or body insert the current date and time, using the formats chosen in the template’s menu. To use another format at one spot, write `{{date:YYYY-MMMM-DD}}` or `{{time:HH:mm}}`, as in Obsidian’s Templates plugin. All variables in one note use the same moment. Characters that cannot appear in filenames become `-`, so date slashes never create folders.

### Choose where typing starts

Write `{{cursor}}` once in the template body where you want to start typing. For example, `Summary: {{cursor}}` places the cursor after the space that follows the colon. The marker disappears when you load the template in desktop or mobile quick input, create a note from it, or insert it into an existing note. Without a marker, the cursor goes to the end of the template text, immediately before the original body if you insert at the start.

Saving a registered template with multiple markers shows a reminder to remove the extras. If you use it before correcting it, the first marker sets the cursor and all markers in the body are removed. Markers in filenames and YAML properties stay as literal text.

### Manage templates

The template’s menu edits the file, renames the template, changes its note folder or date and time formats, and deletes it. **Delete template** uses Obsidian’s normal delete flow; cancelling keeps the template.

All template files live in **Template storage folder** under **Settings → Card Workspace → New notes and templates**, `Card Workspace Templates` by default. Choose another folder and select **Apply** to move every template there, keeping filenames and content. A missing folder is created; if a file is missing or a name conflicts, nothing is overwritten and the move stops. Template files are ordinary Markdown notes, so they also appear in cards, search, and Obsidian’s file explorer.

## Find a missing note

Check the path in the confirmation first. If the file exists, clear card search and temporary filters, then compare the tags with the box rules. To keep an exception, select the box before sending as in [Capture ideas](../workflows/capture-ideas.md). If drafts consistently land in an unexpected folder, check the default template and hidden fields in [Quick input settings](../reference/settings.md#quick-input).
