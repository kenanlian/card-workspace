---
title: Settings
description: Card Workspace settings for appearance, cards and previews, navigation, tasks, new notes, quick input, and icons.
tags: [card-workspace, reference/settings]
workflow: [organize]
---

<!-- knowledge:settings -->

**Want different defaults?** Adjust opening and insertion in Card Workspace settings. You can still choose where to open a file from its menu. Desktop quick input requires the Obsidian frame or Hidden window style. Restart Obsidian fully after changing it.

<!-- /knowledge:settings -->

Open **Settings → Card Workspace** in Obsidian. The tab is a list of eight pages; select one to open it, and use **Back** to return:

1. [Interface appearance](#interface-appearance) — fonts, spacing, card styles, and colors
2. [Cards and previews](#cards-and-previews) — file types, excerpts, images, and hover previews
3. [Navigation](#navigation) — sections, item counts, and hidden entries
4. [Default icons](#default-icons) — icons for navigation entries and file cards
5. [Opening and insertion](#opening-and-insertion) — card opening, link locations, and editor insertion
6. [New notes and templates](#new-notes-and-templates) — initial content, destinations, and template storage
7. [Quick input](#quick-input) — saving rules, input fields, window, and shortcut
8. [Tasks](#tasks) — task cards, editing, copying, and date colors

The interface follows Obsidian’s language: Simplified Chinese for `zh`, Russian for `ru` (including regional variants), and English otherwise. Obsidian 1.13 or later finds these options through settings search and uses native confirmation dialogs. Obsidian 1.11.4 through 1.12 shows the same pages and uses the plugin’s compatible dialogs. See [Limits and privacy](./limits-and-privacy.md) for the version requirement.

Active filters, visible properties, expanded rows, section order, folder and navigation sort order, search history, boxes, favorites, pins, and pane size are remembered where relevant. Settings marked **This device only** stay local to the device. For details, see [Device-local settings](./limits-and-privacy.md#device-local-settings). On phones and tablets, settings that only apply to desktop are hidden.

## Interface appearance

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| Font size | `uiFontSize` | `default` | Text and spacing |
| Density | `uiDensity` | `default` | Text and spacing |
| Card view | `viewModeColors.cards` | `orange` | View switcher |
| Task view | `viewModeColors.tasks` | `green` | View switcher |
| Query view | `viewModeColors.query` | `purple` | View switcher |
| Card style | `cardStyle` | `default` | Card style |
| Card corner radius | `cardCornerRadius` | `rounded` | Card style |
| Default card background color | `cardBackgroundColor` | `theme` | Card style |

Under **View switcher**, choose a color for each view. Changes apply to all open streams. Select a dot in **View switcher preview** to try the color without changing your current view.

- **Font size** — **Small**, **Default**, **Large**, or **Extra large**, relative to Obsidian’s interface font size. Applies to cards, the toolbar, and navigation.
- **Density** — **Compact**, **Default**, or **Comfortable** spacing between and inside cards, and for navigation rows and the search box.
- **Card style** — **Default cards**, **Minimal outline**, **List**, **Flat**, or **Accent bar**.
- **Card corner radius** — **Compact**, **Softer**, or **Rounded**. Hidden for the List style.
- **Default card background color** — **Follow theme**, or one of eight presets (red, orange, yellow, green, cyan, blue, purple, pink) that adapt to light and dark themes. Applies to cards without their own color.

See [Appearance and icons](../guides/appearance.md).

## Cards and previews

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| Show file types | `fileVisibility` | `supported` | Displayed content |
| Body preview lines | `previewLines` | `5` (min 0, max 8) | Displayed content |
| Skip leading tags | `skipLeadingTags` | `false` | Displayed content |
| Card images | `cardImageMode` | `right` | Images |
| Image fit | `cardImageFit` | `cover` | Images |
| Backlink snippets | `backlinkSnippetCount` | `3` | References and search |
| Search hit snippets | `searchPreviewSnippetCount` | `2` (min 1, max 5) | References and search |
| Card hover preview width | `hoverPreviewWidth` | `600` (min 320, max 1600) | Hover preview |
| Card hover preview height | `hoverPreviewHeight` | `400` (min 200, max 1200) | Hover preview |

### Show file types

- **Notes and canvases** (`documents`) — Markdown, Base, Canvas, and Excalidraw
- **Supported by Obsidian** (`supported`) — default; documents plus formats registered by Obsidian and installed plugins
- **All files** (`all`) — every file in the vault; formats Obsidian cannot open use an external app

Applies to folders, card boxes, and linked-note sources. Refresh Card Workspace after changing plugins that register file types. See [File types](../guides/browsing-cards.md#file-types).

<a id="preview-lines"></a>

### Body preview lines

Choose 0–8 normalized excerpt lines per Markdown card. The default is `5`. **0** hides the ordinary excerpt. Images still follow **Card images**, and search hits still show snippets. See [Browsing cards](../guides/browsing-cards.md).

### Skip leading tags

Off by default. When enabled, tag-only lines at the start of a note are skipped in card previews, leaving more room for the body. It does not change the note.

<a id="default-backlink-reference-snippets"></a>

### Backlink snippets

Choose how many backlink contexts a card shows before you expand the rest:

- **1**, **2**, or **3** — **3** is the default
- **All** (`all`) — show every reference context

Each card can still expand or collapse the remaining contexts. See [Linked notes](../guides/linked-notes.md).

<a id="maximum-search-hit-snippets-in-each-card-preview"></a>

<a id="default-search-hit-snippets-in-each-card-preview"></a>

### Search hit snippets

Choose 1–5 body hit snippets to show by default per card during search. The default is `2`. Each snippet uses two display lines; expand a card to see its remaining snippets. See [Search](../guides/browsing-cards.md#search).

### Card images

- **Off** (`off`) — keep the text-only layout.
- **Right thumbnail** (`right`) — default; an 88 × 88 CSS-pixel image beside the excerpt.
- **Below title** (`inline`) — an image spanning the card body, 160 CSS pixels high, above the excerpt.

Markdown cards use the first supported local image embedded in the note body; image files use their own thumbnail. Notes without one keep their normal text layout. Canvas and Excalidraw diagrams are not affected by this setting. See [Card images](../guides/browsing-cards.md#card-images) for supported formats and loading behavior.

Diagram previews are separate from **Card images**: diagrams appear below titles while browsing folders and card boxes, regardless of this setting. Search results hide both image and diagram previews. With zero body lines, choose **Off** for titles only or **Below title** for a gallery. See [Diagram previews](../guides/browsing-cards.md#diagram-previews).

**Image fit** chooses **Crop to fill** (`cover`, default) or **Show whole image** (`contain`). It applies to both image layouts and is hidden while **Card images** is **Off**. Changing layout or fit reuses cached thumbnails without regenerating them.

### Card hover preview size

- **Card hover preview width** — 320–1600 pixels, in steps of 10. The default is `600`.
- **Card hover preview height** — 200–1200 pixels, in steps of 10. The default is `400`.

These sizes apply to page previews opened from cards and shrink to fit the window. They require Obsidian’s **Page preview** core plugin. See [Hover preview and editor sync](../guides/browsing-cards.md#hover-preview-and-editor-sync).

## Navigation

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| Show Favorites, Folders, Tags, Properties, Card boxes, Links, Templates | `hiddenNavSections` | all shown | Visible sections |
| Show item counts in navigation | `showNavItemCounts` | `false` | Navigation entries |
| Hidden folders | `hiddenFolderPaths` | none | Navigation entries |
| Hidden tags | `hiddenTagPaths` | none | Navigation entries |
| Ignore tags from selected folders | `ignoredTagSourceFolders` | none | Navigation entries |

Tags found only in the selected folders and their subfolders disappear from the tag list. Counts and filters still include notes there. You can also choose **Ignore tags from this folder** in a folder menu.

This page hides entries in the navigation column only. Cards, search, filters, and existing favorites stay available.

- **Show …** — one switch per section, on by default. Turning one off writes that section into `hiddenNavSections`.
- **Show item counts in navigation** — show counts beside navigation rows. Folder counts follow the include-subfolders choice, tag counts include descendants, and property counts describe the current unfiltered source.
- **Hidden folders** and **Hidden tags** — **Manage** opens a vault-wide list. Search it, hide or restore matches, or restore everything. A child hidden by its parent asks you to restore the parent first. Entries the vault no longer contains stay listed until you restore them.

The rules are shared by every Card Workspace view, saved across restarts, and follow folder moves, folder renames, and tag renames made inside the plugin. Right-click menus can hide a single folder, tag, or section; this page is where you restore them. Section order is changed from each section header’s right-click menu. See [Hide navigation entries](../guides/navigation.md#hide-navigation-entries).

## Default icons

This page has two groups. **Default navigation icons** covers folders, tags, property names, property values, card boxes, backlinks, outgoing links, and templates. **Default card icons** covers Markdown, Base, Canvas, Excalidraw, image, PDF, audio, video, and other file cards.

Select a category’s button to choose a Lucide icon, an emoji, or **No icon**. The reset button beside a customized category restores its built-in icon. Icons chosen directly on an entry or card take priority over these defaults. Defaults are stored in `iconDefaults`. See [Custom icons](../guides/appearance.md#custom-icons).

<a id="opening-and-dragging"></a>

## Opening and insertion

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| Default card open behavior | `defaultCardOpenBehavior` | `smart` | Card opening |
| Jump to link location when opening a link card | `locateLinkCardOnOpen` | `false` | Card opening |
| Card drag insert behavior | `dragInsertAction` | `ask` | Content insertion |
| Enable section drag insertion | `enableHeadingDragInsert` | `false` | Content insertion |

On phones and tablets, the same section setting is called **Insert or copy a section**. Enable it to choose a heading from a Markdown card’s menu.

### Default card open behavior

- **Current pane / current tab** (`smart`) — default
- **Open in new tab** (`new-tab`)
- **Open to the right** (`split-right`)
- **Open in new window** (`new-window`) — desktop only

These options affect direct card clicks. Explicit destinations in the card menu are always available; see [Writing and organizing](../guides/writing-and-organizing.md).

### Jump to link location when opening a link card

Off by default. Enable it to open Markdown cards from a [linked-note source](../guides/linked-notes.md) at the link location shown in their excerpt. Backlinks jump to the reference to the source note; outgoing links with a heading or block reference jump to that target. An active search in a linked-note source takes priority and jumps to the matching text.

Folder and card-box cards are unaffected. If no usable location exists, the note opens normally.

With Remember Cursor Position enabled, an older position may appear briefly before the link location is restored. Other cursor-restoring plugins depend on their implementation. The jump may also become the position restored the next time you open that note.

### Card drag insert behavior

- **Ask every time** (`ask`) — default
- **Insert wiki link** (`wiki`)
- **Insert embed link** (`embed`)
- **Insert card content** (`content`)
- **Insert card title & content** (`title-content`)

Desktop only; on phones and tablets, the card menu offers each action directly.

### Enable section drag insertion

Off by default. Turn it on to choose a heading section when dropping a Markdown card. The drop uses the selected drag insert behavior, and whole-note insertion stays available. Section content includes nested headings and stops at the next heading of the same or higher level; the inserted Markdown is copied as written. See [Insert a heading section](../guides/writing-and-organizing.md#insert-a-heading-section).

## New notes and templates

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| New note content | `newNoteTemplate` | `blank` | New notes |
| Folder for new notes in card boxes | `boxNewNoteFolderPath` | vault root | New notes |
| Template storage folder | `templateStorageFolder` | `Card Workspace Templates` | Template files |

- **New note content** — what the toolbar **New** button writes into a new note: **Start blank** (`blank`, default) or **Start with a tags property** (`tags-frontmatter`).
- **Folder for new notes in card boxes** — notes created from a card box are saved here and added to that box. Leave empty or enter `/` for the vault root.
- **Template storage folder** — holds every template file. Choose a folder and select **Apply** or press Enter to move existing templates there, keeping their filenames and content. A missing folder is created; conflicting files are never overwritten.

See [Quick input and templates](../guides/quick-input-and-templates.md).

## Quick input

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| Default quick input template | `quickInputTemplateId` | No template | New drafts |
| Quick input folder | `quickInput.folderPath` | vault root | New drafts |
| When the title already exists | `quickInput.duplicateTitle` | `ask` | Same title |
| Append position | `quickInput.insertPosition` | `end` | Same title |
| Show title, Show folder selector, Show card box selector, Show add tags, Show add property, Show template selector | `quickInputVisibility` | title, folder, boxes, tags, and properties on; template off | Input fields |
| Quick input width | `quickInputWidth` | `480` (min 320, max 1200) | Window appearance |
| Quick input height | `quickInputHeight` | `400` (min 200, max 800) | Window appearance |
| Quick input frame color | `quickInputColor` | `random` | Window appearance |
| Quick input corner radius | `quickInputCornerRadius` | `rounded` | Window appearance |
| Global quick input shortcut | `quickInputGlobalShortcut` | none | Shortcut |

- **Quick input folder** — where new notes are saved unless a draft picks another folder. Without a title, each send creates a separate note such as `quick-note 2026-10-17 14-30-05.md`.
- **Default quick input template** — choose **No template** (the default) or a saved template. New drafts use its title, content, properties, and save folder. Choosing a template in an open draft replaces those draft fields.
- **When the title already exists** — **Ask each time** (`ask`, default), **Append to the existing note** (`append`), or **Create a new note with a number** (`number`). Appending adds only the draft body; the note keeps its own properties.
- **Append position** — **Start of body (after properties)** (`start`) or **End of note** (`end`, default). Hidden when same-title notes are always numbered.
- **Input fields** — six switches for new drafts: title, folder selector, card box selector, add tags, add property, and template selector. The first five are shown by default; **Show template selector** is off. Hiding a control only hides its entry point; it does not disable the capability. **Ctrl+;** still adds a property.
- **Width** and **height** — the size of each new draft in pixels. Resizing a draft only affects that draft.
- **Frame color** — **Random** (a different theme color for each new draft), **Accent color**, **Theme primary background**, **Theme secondary background**, or one of eight fixed colors.
- **Corner radius** — **Compact**, **Softer**, or **Rounded**.
- **Global quick input shortcut** — empty by default. Press a combination or enter an Electron accelerator such as `Control+Shift+Q`, then select **Apply**. **Clear** removes it.

Width, height, frame color, and the global shortcut are desktop only. The page is hidden where quick input is unavailable. See [Quick input](../guides/quick-input-and-templates.md#quick-input).

<a id="task-view"></a>

## Tasks

Enhanced editing and both automatic dates are independent switches, all off by default. Existing saved choices still apply. Use **Sort & group** in the task toolbar to arrange a stream.

| Setting | Key | Default | Group |
| --- | --- | --- | --- |
| Completed task appearance | `taskCompletedStyle` | `none` | Task cards |
| Show source note on task cards | `taskCardShowFile` | `false` | Task cards |
| Add created date to new tasks | `autoCreatedDate` | `false` | Automatic dates |
| Add completion date when checking off tasks | `autoDoneDate` | `false` | Automatic dates |
| Enhanced task editing | `enhancedTaskEditing` | `false` | Editor enhancements |
| Task date buttons | `taskDateButtons` | `compact` | Editor enhancements |
| Task date button style | `taskDateButtonStyle` | `chips` | Editor enhancements |
| Hide task date text | `taskDateHideSource` | `false` | Editor enhancements |
| Created date color | `taskDateColors.created` | `blue` | Date colors |
| Completed date color | `taskDateColors.done` | `green` | Date colors |
| Due date color | `taskDateColors.due` | `yellow` | Date colors |
| Overdue color | `taskDateColors.overdue` | `red` | Date colors |
| Preserve original task information | `taskCopyPreserveOriginal` | `false` | Copy tasks |

- **Completed task appearance** — **No style** (`none`), **Strikethrough**, or **Muted text** on task cards.
- **Show source note on task cards** — show the task’s note name at the bottom of each card. Subtask progress is shown either way.
- **Preserve original task information** — controls all three copy formats. Off, the default, copies readable descriptions without inline Markdown or task dates. On, it keeps inline Markdown and dates; trailing block IDs are always removed.
- **Enhanced task editing** — in Live Preview, adds created, completed, and due date buttons to task lines. This is off by default. **Task date buttons**, **Task date button style**, and **Hide task date text** appear only while this is on. The buttons do not appear in source mode, reading view, frontmatter, fenced code, or display math.
- **Add created date to new tasks** — the **Insert task or convert lines to tasks** command adds today’s created date when it creates or converts a task. With enhanced editing on, eligible checkboxes created in the editor also receive the date immediately. This setting remains available when enhanced editing is off.
- **Add completion date when checking off tasks** — adds today’s completion date when checking a task card or an eligible editor task, and removes it when unchecked. In the editor it requires enhanced editing. An existing completion date is kept. This setting remains available when enhanced editing is off because task cards still use it.
- **Task date buttons** — **Compact** shows unset dates on the hovered or current line; **Full** always shows all three date buttons. Visible buttons remain usable in either mode.
- **Task date button style** — **Chips** matches the task-card date chips and shows dates when their text is hidden; **Dots** shows one colored dot per date.
- **Hide task date text** — in Live Preview, hides valid date text except on the line being edited. The note’s Markdown is unchanged.
- **Date colors** — each date type can use red, orange, yellow, green, cyan, blue, purple, or pink. The theme colors adapt to light and dark themes and also apply to date controls in the editor.

See [Task view](../guides/task-view.md) for how to browse, filter, sort, group, copy, and edit tasks.
