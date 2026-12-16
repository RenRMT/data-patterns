---
title: Fossil values
plain: A calculated result stored without its ingredients or a refresh
icon: fossil-values
category: hazard
order: 27
symptom: The total was right when I typed it.
search: [asking for the answer, derived data, stale aggregates, stale pivot table, atomic data, disaggregation, computed column, materialised view, cache invalidation, denormalisation]
patterns: [data-here-logic-there, push-button-rerun]
---

## Signs and symptoms

- An `age` column, in a dataset that is two years old.
- A total that no longer matches the parts beside or above it.
- A form that asks for totals or percentages instead of the numbers behind them.
- A pivot table or chart showing last month's figures.

## Why it hurts

The stored value looks as trustworthy as the rest, and it disagrees with the data it came from. Nobody can tell when it was calculated or with which rule.

If only the result was collected, the ingredients are gone. You cannot split a total by sex or average percentages correctly, and each respondent may have applied the rule differently.

## Treatment

Collect the ingredients and calculate the rest when reading, in one place and with one rule. Ask for the date of birth instead of the age, and for the numerator and denominator instead of the percentage. If respondents need to see a total, let the form calculate it.

Where storing the result is necessary for speed, treat it as a copy with an agreed refresh, and record when it was last calculated.

## Code Examples

{% include stack-switch.html %}

<div class="stack" data-stack="excel" markdown="1">

Keep formulas as formulas: `=DATEDIF([@birth_date], TODAY(), "y")`. In an entry template, lock the calculated cells.

Set pivot tables to refresh on opening (*PivotTable Options > Data > Refresh data when opening the file*).

</div>

<div class="stack" data-stack="powerbi" markdown="1">

Aggregates belong in measures, which are calculated at query time. Divide there too, so a ratio is right at every level of the report:

```
Coverage = DIVIDE ( SUM ( Reports[people_reached] ), SUM ( Reports[people_targeted] ) )
```

A calculated column or imported table is only as fresh as the last refresh, so schedule the refresh and show its time on the report.

</div>

<div class="stack" data-stack="databricks" markdown="1">

Use a view when the calculation is cheap, and a materialised view or scheduled table when it is not.

```sql
CREATE OR REPLACE VIEW gold.person_current AS
SELECT person_key,
       floor(months_between(current_date(), birth_date) / 12) AS age_years
FROM silver.dim_person;
```

For stored results, keep a `_calculated_at` column and alert when it is older than agreed.

</div>

## When it is fine

Snapshots are stored values on purpose: they record what was true on a date, and say so.

Collecting only the result is fine when the ingredients are too sensitive or too costly to collect. An age band is a reasonable trade for not holding dates of birth.
