---
title: Impostor value
plain: A made-up value standing in for "unknown"
icon: impostor-value
category: meaning
order: 8
symptom: Just put 9999 if you don't know.
search: [forced guess, sentinel value, magic value, dummy value, placeholder value, missing data encoding, null handling, required fields, forced response]
patterns: [handshake-agreement, tripwire]
---

## Signs and symptoms

- The minimum or maximum of a column is suspiciously round or extreme.
- One value is far more common than the rest: age 0 or 99, birthdays on 1 January, the first option in the dropdown.
- Phone numbers like `0000000000`, or `n/a` in a column of numbers.
- No missing values at all in a field that cannot realistically be complete.

## Why it hurts

Sums and averages include the impostor and come out wrong without any error. A blank can be counted and handled, but a plausible guess cannot be told apart from real data. Zero is the worst choice, because it is also a legitimate answer: "none" and "not known" become the same thing.

Often the form is the cause: a required field with no way to say "I don't know".

## Treatment

Start with the form. Offer an explicit way out, such as "unknown" or "not applicable", and make a field required only when the process cannot continue without it.

In the data, leave the value truly empty, and if the reason matters, record it in a separate column. Add a check for the known impostors, so new ones are caught on arrival.

## Code Examples

{% include stack-switch.html %}

<div class="stack" data-stack="excel" markdown="1">

Leave the cell empty. `AVERAGE` skips empty cells and includes zeros, which is exactly the distinction you need. To find impostors, look at `=MIN()`, `=MAX()` and a pivot table of counts per value.

On an entry sheet, include `Unknown` and `Not applicable` in the dropdown list, or allow an empty cell and ask for the reason in the next column.

</div>

<div class="stack" data-stack="powerbi" markdown="1">

```
NoImpostors = Table.ReplaceValue(Source, 9999, null, Replacer.ReplaceValue, {"age"}),
NoDummy     = Table.ReplaceValue(NoImpostors, #date(1900, 1, 1), null, Replacer.ReplaceValue, {"birth_date"})
```

Turn on *View > Column distribution* to see the spike.

</div>

<div class="stack" data-stack="databricks" markdown="1">

```sql
SELECT nullif(age, 9999)                        AS age,
       nullif(birth_date, DATE'1900-01-01')     AS birth_date,
       CASE WHEN age = 9999 THEN 'not recorded' END AS age_missing_reason
FROM bronze.persons;
```

Follow it with a constraint: `CHECK (age BETWEEN 0 AND 120)`.

</div>

## When it is fine

A coded value in a category column (`unknown` as one of the allowed answers) is honest. The smell is a fake number or date in a column that gets calculated with.
