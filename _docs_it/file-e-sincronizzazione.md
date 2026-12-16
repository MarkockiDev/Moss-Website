---
title: Come sincronizzare le note e farne il backup
nav: File, sincronizzazione e backup
group: I tuoi file
en: files-sync-backup
order: 16
description: 'Moss conserva le note come file in una cartella del Mac. Scopri dove sono, come usarle su due Mac con iCloud Drive o Git e come farne il backup.'
---

Le note sono file in una cartella del tuo Mac: `~/Documents/Moss`, a meno che tu non ne abbia scelta un’altra. Moss non ha un cloud proprio. Per usare le note su due Mac, metti quella cartella in iCloud Drive, Dropbox o Git.

## Cosa c’è nella cartella

Ogni nota è un file che prende il nome dal titolo. Quello che vedi nel Finder è quello che vedi nella barra laterale.

| File | Che cos’è |
|---|---|
| `.md` | Una nota Markdown, che si apre con qualsiasi editor di testo |
| `.xml` | Un documento Moss, che può contenere anche colori, colonne e riquadri evidenziati |
| `.excalidraw` | Una lavagna |
| `.sqlite` | Un database |
| `Tasks.sqlite` | Le tue attività |
| `.assets` | Immagini e allegati (nascosta) |
| `.quiet` | Elementi fissati, cronologia delle versioni, cestino e temi (nascosta) |

Per vedere dove si trova la cartella, apri **Impostazioni › Cartelle**.

## Meglio Markdown o un documento Moss?

Scegli Markdown se vuoi aprire la nota in altre app. Scegli un documento Moss se vuoi testo colorato, colonne, riquadri evidenziati o copertine. <kbd>⌘</kbd> <kbd>N</kbd> crea il tipo che hai usato per ultimo, e puoi fissarne uno in **Impostazioni › Modifica**.

## Sincronizza le note tra due Mac

1. Esci da Moss.
2. Sposta la cartella delle note in iCloud Drive, o nella cartella di un altro servizio di sincronizzazione.
3. Apri Moss e aggiungi la cartella dalla nuova posizione con <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>.
4. Sull’altro Mac, aspetta che arrivino i file e apri la stessa cartella in Moss.

Non modificare la stessa nota su entrambi i Mac nello stesso momento. Se una nota è cambiata altrove mentre l’avevi aperta, Moss non sovrascrive la versione più recente.

In questo modo si sincronizzano note e attività. Anche gli abbonamenti, perché ognuno è un file.

## Fai il backup delle note

La sincronizzazione non è un backup, perché si sincronizzano anche le eliminazioni. Time Machine salva la cartella, purché Documenti sia incluso. Puoi anche copiare l’intera cartella su un altro disco. Includi le cartelle nascoste, che contengono le immagini e la cronologia delle versioni.

## Passa a un nuovo Mac

1. Esci da Moss sul vecchio Mac.
2. Copia l’intera cartella delle note nella stessa posizione sul nuovo.
3. [Installa Moss](/it/docs/primi-passi/) lì e aprilo.

## Recupera qualcosa

Moss conserva le versioni precedenti di ogni nota. Le apri dal menu <kbd>⋯</kbd> della nota. Le note eliminate restano in **Impostazioni › Cestino** per 30 giorni.
