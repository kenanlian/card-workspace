---
title: Property filters
description: Choose useful frontmatter properties, filter folder and card-box cards, and group cards by property values.
tags: [card-workspace, guides/navigation, features/properties]
workflow: [gather, organize]
---

<!-- knowledge:properties -->

**How can I narrow an existing query by status?** Right-click **Properties**, choose **Choose visible properties**, and enable `status`. Ctrl-click a value (Cmd-click on macOS) to require it alongside the entire [query](./query-view.md). A plain click on a new value replaces the filters. When selecting multiple values in navigation, any value within a property can match, and every selected property must match. Filters work in folders and boxes. In Links, use property grouping instead.

<!-- /knowledge:properties -->

## Choose visible properties

Right-click the **Properties** header and choose **Choose visible properties**. Search the vault-wide list, enable the keys you want, and select **Done**. Newly enabled keys open immediately to show the values found in the current card source.

The documentation vault includes a small `workflow` property with the values `capture`, `gather`, `organize`, and `reframe`, which makes a useful first example after [Getting started](./getting-started.md).

## Filter by values

Click a new value to replace the browse filters, including tags and edited query conditions. Click the sole selected value again to clear it. Ctrl-click (Cmd-click on macOS) or press Space to toggle a value while keeping the other filters. The context menu also offers **Add to filter**.

- Values inside one property use **OR**: `workflow = gather OR organize`.
- Different properties use **AND**: `workflow = gather AND status = active`.
- **Unassigned** matches notes without a supported value for that key.

These OR choices apply to values selected together in navigation. If you already edited a query, new navigation filters apply with AND to the whole query. For example, adding `status = active` to `#atlas OR #orion` requires active status for either project.

Text, finite numbers, booleans, and arrays containing those scalar values are supported. Keys come only from top-level Markdown frontmatter; nested objects are not expanded into dotted properties. Non-Markdown cards have no property values and therefore match only an active **Unassigned** choice.

## Group by a property

1. Enable a key such as `status` in **Choose visible properties**.
2. Open **Sort & group → Group by → Property** on the toolbar and choose that key.
3. Cards form groups by the complete set of values. For example, `status: [draft, review]` and `status: draft` form different groups; array order does not affect membership.

Headers show the property name, values, and card count. Text, numbers, and booleans keep their type distinctions; cards without supported values enter **Unassigned**.

Property grouping works in folder, card-box, and linked-note sources, including linked-note sources where property filters are paused. Hiding a property used for grouping resets the affected global or card-box arrangement to **None**.

Right-click a property name to sort its values by **Name (A to Z)**, **Name (Z to A)**, or **Manual sorting**. **Unassigned** stays last. The Properties header sorts the property names themselves. See [Arrange folders, tags, and properties](./navigation.md#arrange-folders-tags-and-properties).

## Counts and navigation search

Property facets are calculated from the unfiltered source, so choosing one value does not erase its siblings. Turn on navigation counts in [Settings](../reference/settings.md) to show how many source cards contribute to each key and value.

**Filter navigation…** matches both enabled property names and their displayed values. A matching value temporarily expands its property, making it useful in a longer property list.

## Availability by source

Property filters work in folder and [card-box](./card-boxes.md) sources. In a box they only narrow what you see; the box’s rules, members, and member count stay the same.

Switching to a different folder or card box clears tag and property browse filters. Linked notes pause these filters. Returning from links to a folder or box clears them, even if you revisit the previous source.

A card box’s membership rules can also include property clauses; those rules decide its members rather than acting as a temporary browse filter. When you save or add a folder view to a box, its active property clauses become part of the new rule along with the folder scope.

**New** takes the first selected non-missing value in navigation order for each simple property filter. From an edited query it copies positive tags and unambiguous single values (equality or single-item any/all) in AND groups. It skips OR and None groups, ranges, exclusions, and repeated property requirements. If the query does not identify a single current destination folder, choose one when prompted. In a box, the configured destination and temporary filters apply.

Right-click the Properties header to clear navigation property filters. Edit conditions in Query view to remove them from a saved rule. Hiding a navigation key leaves card box rules intact.

## Recover missing stages

If you see only one stage when [comparing project progress](../workflows/organize-without-moving.md), check whether you filtered and grouped by `status` at the same time. Remove the status condition and keep the project scope and grouping. For notes still under **Unassigned**, check that the status is a [top-level property](../reference/limits-and-privacy.md#metadata-and-links).
