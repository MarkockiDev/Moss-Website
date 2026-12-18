---
title: How to sync and back up your notes
nav: Files, sync and backup
group: Your files
pl: pliki-i-synchronizacja
it: file-e-sincronizzazione
es: archivos-y-sincronizacion
fr: fichiers-et-synchronisation
order: 16
description: 'Moss keeps notes as files in a folder on your Mac. See where they are, how to use them on two Macs with iCloud Drive or Git, and how to back them up.'
---

Your notes are files in a folder on your Mac: `~/Documents/Moss`, unless you chose another. Moss has no cloud of its own. To use your notes on two Macs, put that folder in iCloud Drive, Dropbox or Git.

## What's in the folder

Each note is a file named after its title. What you see in the Finder is what you see in the sidebar.

| File | What it is |
|---|---|
| `.md` | A Markdown note, which any text editor can open |
| `.xml` | A Moss document, which can also hold colours, columns and callouts |
| `.excalidraw` | A whiteboard |
| `.sqlite` | A database |
| `Tasks.sqlite` | Your tasks |
| `.assets` | Pictures and attachments (hidden) |
| `.quiet` | Pins, version history, trash and themes (hidden) |

To see where the folder is, open **Settings › Folders**.

## Should I use Markdown or a Moss document?

Choose Markdown if you want to open the note in other apps. Choose a Moss document if you want coloured text, columns, callouts or covers. <kbd>⌘</kbd> <kbd>N</kbd> makes the kind you used last, and you can fix it to one kind in **Settings › Editing**.

## Sync notes between two Macs

1. Quit Moss.
2. Move your notes folder into iCloud Drive, or into the folder of another sync service.
3. Open Moss and add the folder from its new place with <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>.
4. On the other Mac, wait for the files to arrive and open the same folder in Moss.

Don't edit the same note on both Macs at once. If a note changed elsewhere while you had it open, Moss won't overwrite the newer version.

Your notes and tasks sync this way. Subscriptions do too, because each one is a file.

## Back up your notes

Syncing isn't a backup, because a deletion syncs too. Time Machine backs up the folder as long as Documents is included. You can also copy the whole folder to another disk. Include the hidden folders, since they hold your pictures and version history.

## Move to a new Mac

1. Quit Moss on the old Mac.
2. Copy the whole notes folder to the same place on the new one.
3. [Install Moss](/docs/getting-started/) there and open it.

## Get something back

Moss keeps earlier versions of each note. Open them from the note's <kbd>⋯</kbd> menu. Deleted notes stay in **Settings › Trash** for 30 days.
