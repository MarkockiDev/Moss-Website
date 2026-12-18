---
title: How to make a database in your notes
nav: Databases
group: Writing
pl: bazy-danych
it: database
es: bases-de-datos
fr: bases-de-donnees
order: 12
description: 'Keep a reading list, sources or anything with the same fields in a database in Moss. Filter, sort and group it, and import it from a CSV file.'
---

A database is a table where every column has a type, such as a date, a checkbox, a rating or a choice from a list. Use one for a reading list, sources for a thesis or applications you've sent.

## Make a database

- **On its own:** click the plus beside a folder and choose **Database**.
- **In a note:** type `/data` and choose **Database**.
- **From a spreadsheet:** save it as CSV, then choose **Import › New Database from CSV…** in the plus menu. The first row becomes the column names.

## Add records and fields

Click **Add record** for a new row. Click the plus after the last column for a new field, then choose its type:

- Text, number, currency, progress
- Single or multi select, person
- Date, checkbox, rating
- Link, email, phone, attachment
- Formula, worked out from other fields
- Note, where each cell is a page of its own

## Find what you need

Filter, sort and group with the tools at the top right, or use the menu on a column's header. This changes what you see, not the records.

## Link records to notes

A **Note** field connects a row to a note in your library. A reading list can open the notes for each book this way. If you rename or move the note, the link still works.

## Take your data elsewhere

Each database is an ordinary SQLite file in your notes folder, so other programs can open it. You can also export it as CSV or copy it as a Markdown table.
