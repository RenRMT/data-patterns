---
title: Naked number
plain: A number or time without its unit, basis or time zone
icon: naked-number
category: meaning
order: 11
symptom: Is that in thousands?
search: [which clock, missing unit, units of measure, currency conversion, column naming convention, data dictionary, ambiguous timestamp, time zone, UTC, daylight saving time]
patterns: [data-map, define-once]
---

## Signs and symptoms

- Column names are bare nouns: `amount`, `weight`, `budget`, `date`.
- Values from different sources differ by a factor of 1,000, 1.21 or 2.2.
- Units appear inside cells for some rows (`25 kg`) and not others.
- Daily totals shift by a day depending on who runs the report, or events from two offices appear in the wrong order.
- Someone has to ask "is that in thousands?" or "was that our time or theirs?".

## Why it hurts

This is an expensive error because nothing fails: the arithmetic works. NASA lost the Mars Climate Orbiter in 1999 when one team's software produced impulse in pound-force seconds and another's read it as newton-seconds.

Times have the same problem. A late-evening event in one time zone falls on the next day in another, and the date something was *entered* can be weeks after it *happened*.

## Treatment

Put the unit and basis in the column name (`revenue_eur_excl_vat`, `weight_kg`), or in a separate column when they vary per row. Do the same for times: say what the moment is and in which time zone (`occurred_at_utc`, `submitted_at_utc`). Record it in the data dictionary.

Convert to one standard in the clean layer, such as euros and UTC, and keep the original beside it.

## Code Examples

{% include stack-switch.html %}

<div class="stack" data-stack="excel" markdown="1">

Rename the header and keep units out of the cells. If rows mix currencies, add a `currency` column and convert with a rates table:

```
=[@amount] * XLOOKUP([@currency], Rates[currency], Rates[eur_per_unit])
```

Use a number format to *show* a unit (`0 "kg"`) without storing it.

Excel dates carry no time zone, so state it in the header or add a `timezone` column.

</div>

<div class="stack" data-stack="powerbi" markdown="1">

Rename columns in the query and put the unit in the measure name and description: `Budget (EUR, excl. VAT)`. Set the format string on the measure, and strip units from cells before typing:

```
Number = Table.TransformColumns(Source,
           {% raw %}{{"weight", each Number.FromText(Text.Trim(Text.Replace(_, "kg", ""))), type number}}{% endraw %})
```

For refresh times, use `DateTimeZone.UtcNow()`: `DateTime.LocalNow()` differs between Desktop and the service.

</div>

<div class="stack" data-stack="databricks" markdown="1">

```sql
SELECT r.record_id,
       r.amount                    AS amount_original,
       r.currency                  AS currency_original,
       r.amount * x.eur_per_unit   AS amount_eur
FROM silver.grants r
JOIN ref.exchange_rates x
  ON x.currency = r.currency AND x.rate_date = r.booking_date;
```

Add the unit to the column comment as well: catalog search then finds it.

Convert local times on purpose, with `to_utc_timestamp(local_time, 'Europe/Amsterdam')`. Use region names instead of fixed offsets, so daylight saving is handled.

</div>

## When it is fine

Plain counts of things named in the column (`people`, `visits`) carry their unit already. A time zone can be left out when everything happens in one zone and only dates matter. Say so in the data dictionary.
