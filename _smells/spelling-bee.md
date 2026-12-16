---
title: Spelling bee
plain: One category spelled many ways
icon: spelling-bee
category: meaning
order: 13
symptom: Finance, finance, FIN, Fin. and Finance dept are all the same.
search: [free-text free-for-all, inconsistent categories, data validation, dropdown list, controlled vocabulary, reference data, mapping table, fuzzy matching, trim and clean]
patterns: [master-list, data-here-logic-there]
---

## Signs and symptoms

- A pivot table or slicer shows near-duplicates, and counts per category look too small.
- A category column has far more distinct values than there are real categories.
- A lookup fails on values that look identical: one has a trailing space, a non-breaking space or a different case.
- The entry field is an open text box: no dropdown, no validation rule, no error message.

## Why it hurts

Grouping produces seven lines where there should be one, and each line understates the truth. The usual repair is a manual tidy-up before each report, redone next month.

It usually means that nobody owns the list, so each person spells the answer their own way.

## Treatment

Start where the data is entered, because that is the cheapest place to fix it. Offer a dropdown fed from a managed list, with a clear error message.

For what is already there, keep a mapping table that translates each variant to the allowed value. That makes the repair visible and reusable.

## Code Examples

{% include stack-switch.html %}

<div class="stack" data-stack="excel" markdown="1">

Normalise the invisible differences first: `=TRIM(CLEAN(SUBSTITUTE(A2, CHAR(160), " ")))`. Then map:

```
=XLOOKUP([@department_raw], Map[variant], Map[department], "NO MATCH")
```

List the `NO MATCH` values and add them to `Map`.

To prevent new variants, use *Data > Data Validation > List* with the managed list as source: `=INDIRECT("Departments[department]")`. Set the *Error Alert* to Stop. Pasting over a cell bypasses validation, so keep the check as well.

</div>

<div class="stack" data-stack="powerbi" markdown="1">

```
Clean  = Table.TransformColumns(Source,
           {% raw %}{{"department_raw", each Text.Lower(Text.Trim(Text.Clean(_))), type text}}{% endraw %}),
Joined = Table.NestedJoin(Clean, {"department_raw"}, Map, {"variant"}, "m", JoinKind.LeftOuter),
Mapped = Table.ExpandTableColumn(Joined, "m", {"department"})
```

Add a check query for rows where `department` is null. Fuzzy merge can suggest candidates for the mapping table; do not let it decide matches unseen. Show the number of unmapped values in the report, so the problem stays visible to the people who enter the data.

</div>

<div class="stack" data-stack="databricks" markdown="1">

```sql
SELECT r.*, m.department
FROM (SELECT *, lower(trim(department_raw)) AS department_key FROM bronze.requests) r
LEFT JOIN ref.department_map m ON m.variant = r.department_key;

-- New variants to add to the map
SELECT department_key, count(*) FROM mapped WHERE department IS NULL GROUP BY ALL;
```

For a short, fixed list, let the table refuse anything else: `CHECK (status IN ('open', 'in progress', 'closed'))`.

</div>

## When it is fine

For names, descriptions and explanations, where the answer really is open. Not in anything you group by.
