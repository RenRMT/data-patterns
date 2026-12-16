---
title: Name tag key
plain: Records identified by a name, a code or another detail that can change
icon: name-tag-key
category: identity
order: 16
symptom: She got married, so now she's in there twice.
search: [key with a backstory, smart key, composite code, natural key, surrogate key, primary key, unique identifier, UUID, entity resolution]
patterns: [master-list]
---

## Signs and symptoms

- There is no ID column, or the "ID" is a name.
- A person appears twice after a change of name, address or employer.
- Two people share a name and their records merge.
- The ID has facts built into it, such as `UG-SALES-2024-017`, and formulas cut it into pieces to read them.
- After a reorganisation, the ID says SALES and the record belongs to MARKETING.

## Why it hurts

An ID must never change, and the facts in it do. People marry, organisations merge, departments are renamed. Then either the ID changes, which breaks the link to everything recorded under the old one, or it stays and starts lying.

Names and phone numbers are also personal data, which then gets copied into every table that needs to refer to the person.

## Treatment

Give each record a meaningless ID, assigned once and never changed or reused. Names, e-mail, country and department become ordinary columns in the master list, free to change.

An existing code with meaning built in can stay as a label that people recognise. Stop deriving anything from it.

## Code Examples

{% include stack-switch.html %}

<div class="stack" data-stack="excel" markdown="1">

Add an `id` column filled with a running code typed as a value (`P-00042`), never `=ROW()`, which changes when the sheet is sorted. Check uniqueness: `=ROWS(UNIQUE(People[person_id])) = ROWS(People[person_id])`.

To retire a code with meaning built in, split it once with *Data > Text to Columns*, and maintain the resulting columns from then on.

</div>

<div class="stack" data-stack="powerbi" markdown="1">

Do not create the key in the report: `Table.AddIndexColumn` hands out different numbers when the source order changes, so it is only safe for a single refresh. The ID has to come from the source or from a maintained master list. Test it:

```
IsUnique = Table.IsDistinct(People, {"person_id"})
```

</div>

<div class="stack" data-stack="databricks" markdown="1">

```sql
CREATE TABLE silver.dim_person (
  person_key BIGINT GENERATED ALWAYS AS IDENTITY,
  source_person_ref STRING,
  full_name STRING,
  email STRING,
  CONSTRAINT pk_person PRIMARY KEY (person_key)
);
```

Insert new people with `MERGE` on the source reference, so an existing person keeps their key. `monotonically_increasing_id()` is not stable between runs.

</div>

## When it is fine

Codes that are designed to be stable and are maintained by an authority work well as keys: ISO country codes, P-codes, IBANs, IATI organisation identifiers. So do prefixes that only say what kind of thing the ID refers to.
