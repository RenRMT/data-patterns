---
title: The ten-minute scan
lead: Seven quick looks at a dataset you have not seen before, and the smells they reveal.
guide: true
order: 3
---

Work through the table from top to bottom. Each smell page explains why it matters, how to treat it and when it is fine.

| Look at | If you see | It may be |
| --- | --- | --- |
| **The whole sheet** | Titles above the header, merged cells | [Report in disguise]({{ site.baseurl }}/smells/report-in-disguise/) |
| | Colours that carry meaning | [Colour code]({{ site.baseurl }}/smells/colour-code/) |
| | Total rows among the records | [Totals in the crowd]({{ site.baseurl }}/smells/totals-in-the-crowd/) |
| **The column names** | Months or years as columns | [Calendar columns]({{ site.baseurl }}/smells/calendar-columns/) |
| | `phone_1`, `phone_2`, `phone_3` | [Numbered twins]({{ site.baseurl }}/smells/numbered-twins/) |
| | `amount` or `weight` without a unit | [Naked number]({{ site.baseurl }}/smells/naked-number/) |
| **The category values** | One name spelled several ways | [Spelling bee]({{ site.baseurl }}/smells/spelling-bee/) |
| | Several values in one cell | [Suitcase cell]({{ site.baseurl }}/smells/suitcase-cell/) |
| | "Other" as the largest group | [The "other" bucket]({{ site.baseurl }}/smells/the-other-bucket/) |
| **The lowest and highest values** | 9999, or 1 January 1900 | [Impostor value]({{ site.baseurl }}/smells/impostor-value/) |
| | Numbers or dates that do not sort properly | [Everything is text]({{ site.baseurl }}/smells/everything-is-text/) |
| **The empty cells** | Gaps in one period, office or source | [Many-faced blank]({{ site.baseurl }}/smells/many-faced-blank/) |
| **The ID column** | The same ID more than once | [Seeing double]({{ site.baseurl }}/smells/seeing-double/) |
| | Names used as IDs | [Name tag key]({{ site.baseurl }}/smells/name-tag-key/) |
| **The rows per month or source** | A sudden jump or drop | [Silent shift]({{ site.baseurl }}/smells/silent-shift/) |

## Code Examples

The first two looks need only your eyes. These are for the other five.

{% include stack-switch.html %}

<div class="stack" data-stack="excel" markdown="1">

Make the range a Table (`Ctrl+T`) and name it `Data`. Then add a few check cells:

```
Category values =SORT(UNIQUE(Data[department]))
Lowest          =MIN(Data[people])
Highest         =MAX(Data[people])
Stored as text  =SUMPRODUCT(--ISTEXT(Data[people]))
Empty           =COUNTBLANK(Data[people])
Repeated IDs    =ROWS(Data[record_id]) - ROWS(UNIQUE(Data[record_id]))
```

For the rows per month or source, use a pivot table that counts `record_id`.

</div>

<div class="stack" data-stack="powerbi" markdown="1">

In the Power Query editor, switch on *View > Column quality*, *Column distribution* and *Column profile*, and set profiling to the entire dataset in the status bar (the default is the first 1,000 rows). Or get the profile as a table, with the minimum, maximum, null count and distinct count per column:

```
Profile = Table.Profile(Source)
```

An ID column without repeats has as many distinct values as rows. For the rows per month or source, use *Group By* with *Count Rows*.

</div>

<div class="stack" data-stack="databricks" markdown="1">

```sql
-- Lowest and highest values, empty cells, repeated IDs
SELECT min(people), max(people),
       min(report_date), max(report_date),
       count_if(people IS NULL)                     AS people_empty,
       count(record_id) - count(DISTINCT record_id) AS repeated_ids
FROM bronze.partner_reports;

-- Values in a category column
SELECT department, count(*) AS row_count
FROM bronze.partner_reports GROUP BY ALL ORDER BY row_count DESC;

-- Rows per month
SELECT date_trunc('month', report_date) AS month, count(*) AS row_count
FROM bronze.partner_reports GROUP BY ALL ORDER BY month;
```

In a notebook, the data profile tab on a displayed table gives most of this without code.

</div>

## After the scan

A smell means "ask why", not "repair". Take the findings to the person who supplies the data before you write any cleaning: a fix at the source is made once.
