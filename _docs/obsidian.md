---
title: How to use Moss with an Obsidian vault
nav: Use with Obsidian
group: Your files
pl: obsidian
it: obsidian
es: obsidian
fr: obsidian
order: 17
description: 'Open your Obsidian vault in Moss and both apps edit the same Markdown files. See what carries over, what doesn’t, and how to make a copy instead.'
---

Moss can open an Obsidian vault where it is. Both apps then work on the same Markdown files, so you can write in either one. Moss never changes Obsidian's own settings.

## Open your vault

1. Press <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd> in Moss, or click **Add Folder** at the top of the sidebar.
2. Choose the folder of your vault.

To work on a copy and leave the vault alone, choose **File › Import from Another App…**, then Obsidian, then **Import a copy**.

## What works in both apps

- **Links:** rename or move a note in Moss and the `[[links]]` to it are updated.
- **Pictures:** attachments go into the folder you set in Obsidian.
- **Front matter:** it shows as properties under the title.
- **New notes:** <kbd>⌘</kbd> <kbd>N</kbd> makes a Markdown file when you're in a vault.
- **Equations and Mermaid diagrams:** Moss draws them too. The main LaTeX Suite shortcuts are [built in](/docs/tables-equations-code/).

Moss rewrites only the parts of a file you change. The rest stays exactly as it was.

## What Moss shows as plain text

Moss doesn't know all of Obsidian's syntax. `==highlights==`, `#tags`, `%%comments%%` and embedded notes show as plain text. They stay in the file, so Obsidian still reads them. Obsidian plugins don't run in Moss.

## What Moss adds to the vault

Moss keeps its own data, such as pins and version history, in a hidden `.quiet` folder. If you sync the vault with Git, the files that only belong to one computer are left out.

## Why use both?

In Moss you get your class schedule, your Google and iCloud calendars and your tasks next to the same notes. You can keep using Obsidian on your phone.
