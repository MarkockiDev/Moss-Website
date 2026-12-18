---
title: How to add LaTeX equations, tables and code to notes
nav: Tables, equations and code
group: Writing
pl: tabele-rownania-kod
it: tabelle-equazioni-codice
es: tablas-ecuaciones-codigo
fr: tableaux-equations-code
order: 10
description: 'Write LaTeX equations between dollar signs, build tables, add code in over 70 languages and draw Mermaid diagrams in your notes in Moss.'
---

Type `$a^2+b^2=c^2$` in a note and Moss shows the equation when you type the last dollar sign. Tables, code and diagrams have their own blocks, which you add with the slash menu.

## LaTeX equations

Put LaTeX between dollar signs, or type `/` and choose **Equation**. Click an equation to edit it again and press <kbd>Esc</kbd> when you're done.

| LaTeX | What it's for |
|---|---|
| `\frac{a}{b}` | A fraction |
| `\sqrt{x}` | A square root |
| `x_1, x^2` | Index and power |
| `\sum_{i=1}^{n} i` | A sum |
| `\int_0^1 x^2 \, dx` | An integral |
| `\lim_{x \to 0}` | A limit |
| `\alpha, \beta, \Delta` | Greek letters |

Equations work in a sentence, on their own line and in table cells. When you export to Markdown they stay as LaTeX, so other apps can read them.

### Type equations faster

If you know LaTeX Suite from Obsidian, the main shortcuts work here too. They turn into LaTeX while you write an equation.

| Type | You get |
|---|---|
| `mk` | An equation in the sentence |
| `dm` or `$$` at the end of a line | An equation on its own line |
| `@a`, `@b` | α, β |
| `x1` | x₁ |
| `a/b` | A fraction |
| `sum`, then <kbd>Tab</kbd> | A sum with its limits |
| `pmat` | A matrix |

<kbd>Tab</kbd> goes to the next blank, and from the last one back to your text. If you meant the letters `mk` or `dm`, press <kbd>Space</kbd> or <kbd>Esc</kbd>.

To write plain LaTeX only, turn off **Fast math typing** in **Settings › Editing › Typing**.

## Tables

Press <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>A</kbd> for a 3 × 3 table, or type `/table` to pick a size. You can also paste a table from a web page, Excel or Markdown.

- **Add a row or column:** point between two of them and click the plus.
- **Change a width:** drag the line between columns.
- **Merge cells:** select them and use the toolbar.
- **Continue a series:** drag the small square at the corner of the selection. Numbers, weekdays and months carry on.

If you need sorting, filters and dates, use a [database](/docs/databases/) instead.

## Code

Type three backticks and a space, or press <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>C</kbd>. Choose from more than 70 languages to get the right colours. The copy button leaves out the line numbers.

For a short piece of code in a sentence, put it between single backticks.

## Mermaid diagrams

Type three backticks, `mermaid` and a space. Moss draws the diagram while you write it:

```
flowchart LR
  A[Write] --> B{Ready?}
  B -- Yes --> C[Hand in]
  B -- No --> A
```

Moss draws 13 kinds, including flowcharts, sequence diagrams, Gantt charts, mind maps and timelines. If you'd rather draw by hand, use a [whiteboard](/docs/whiteboards/).
