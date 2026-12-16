---
title: What are data smells and patterns?
lead: A smell is a sign that something may be wrong with your data. A pattern is a reusable way to prevent or repair it.
guide: true
order: 0
---

## Data smells

A data smell is the counterpart of a code smell: a surface-level sign that something may be wrong. It does not immediately break a database, pipeline or spreadsheet, but it indicates an increased risk of tech debt or silent failures later on.

**The earlier you fix it, the cheaper it is.** A problem fixed at data entry is fixed once. The same problem fixed in a report has to be fixed again in every report, by people who need to know about it.

**The cause is often organisational.** While a code smell points at a design problem, a data smell often points at who does what. If department names are entered as free text, it usually means that nobody is responsible for the department list. The right approach is then a conversation about data ownership, not a script.

**A smell is not always a mistake.** It is a reason to look closer. Each smell page also says when it is fine.

[Browse the data smells]({{ site.baseurl }}/smells/)

## Why this is important

Spreadsheet errors are frequent, silent and unrelated to skill:

- 91% of 54 real-world spreadsheets audited since 1997 contained errors ([Panko, 2008](https://arxiv.org/abs/0802.3457)).
- 15,841 COVID-19 cases went missing from daily reporting in England, cut off by a row limit ([The Register, 2020](https://www.theregister.com/2020/10/05/test_and_trace/)).
- About 1 in 5 genomics papers with Excel gene lists had gene names converted to dates or numbers ([Ziemann et al., 2016](https://genomebiology.biomedcentral.com/articles/10.1186/s13059-016-1044-7)).

Most errors are made by very careful people, so the remedy is not to ask people to pay more attention. Instead, add structure and checks. That is what the patterns are for.

## Data patterns

A data pattern is a named, reusable solution to a recurring problem in how data is structured, moved, trusted or looked after.

**Data outlives the code around it.** A poor code pattern can often be refactored in a short time. A poor data pattern can spread into every table, report and integration. Picking the right one early can prevent this.

**Patterns are not recipes.** Do not copy all of them into your datasets. Apply them in proportion to what is at stake: [How much is enough?]({{ site.baseurl }}/guides/self-assessment/) says which ones you need for a one-off analysis and which ones for a donor report.

[Browse the data patterns]({{ site.baseurl }}/patterns/)

## Where the terms come from

Kent Beck coined "code smell" in the 1990s and Martin Fowler's *Refactoring* made it standard: a surface sign that usually points to a deeper problem in the design. "Design patterns" are the named, reusable solutions catalogued by Gamma, Helm, Johnson and Vlissides in 1994.

The idea has been carried over to data before. Felienne Hermans and colleagues applied code smells to spreadsheet formulas (2012). Harald Foidl, Michael Felderer and Rudolf Ramler published a catalogue of 36 data smells for tabular data (2022). The smells on this site overlap with theirs where the subject is the values in a column; this site adds the smells of process and collection, and pairs each with the habits that treat it. See [Sources]({{ site.baseurl }}/sources/).
