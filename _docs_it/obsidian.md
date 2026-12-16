---
title: Come usare Moss con un vault di Obsidian
nav: Usare Moss con Obsidian
group: I tuoi file
en: obsidian
order: 17
description: 'Apri il tuo vault di Obsidian in Moss: le due app modificano gli stessi file Markdown. Cosa funziona, cosa no e come lavorare invece su una copia.'
---

Moss può aprire un vault di Obsidian dove si trova. Le due app lavorano così sugli stessi file Markdown e puoi scrivere in una o nell’altra. Moss non cambia mai le impostazioni di Obsidian.

## Apri il vault

1. Premi <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd> in Moss, oppure fai clic su **Aggiungi cartella** in cima alla barra laterale.
2. Scegli la cartella del tuo vault.

Per lavorare su una copia e lasciare stare il vault, scegli **File › Importa da un’altra app…**, poi Obsidian, poi **Importa una copia**.

## Cosa funziona in entrambe le app

- **Link:** rinomina o sposta una nota in Moss e i `[[link]]` che portano a lei vengono aggiornati.
- **Immagini:** gli allegati finiscono nella cartella che hai impostato in Obsidian.
- **Front matter:** appare come proprietà sotto il titolo.
- **Nuove note:** in un vault, <kbd>⌘</kbd> <kbd>N</kbd> crea un file Markdown.
- **Equazioni e diagrammi Mermaid:** li disegna anche Moss. Le abbreviazioni principali di LaTeX Suite sono [già incluse](/it/docs/tabelle-equazioni-codice/).

Moss riscrive solo le parti di un file che modifichi. Il resto rimane esattamente com’era.

## Cosa Moss mostra come testo semplice

Moss non conosce tutta la sintassi di Obsidian. `==evidenziazioni==`, `#tag`, `%%commenti%%` e note incorporate appaiono come testo semplice. Restano nel file, quindi Obsidian continua a leggerli. I plugin di Obsidian non funzionano in Moss.

## Cosa Moss aggiunge al vault

Moss tiene i suoi dati, come gli elementi fissati e la cronologia delle versioni, in una cartella nascosta `.quiet`. Se sincronizzi il vault con Git, i file che riguardano un solo computer restano fuori.

## Perché usarle entrambe?

In Moss hai l’orario delle lezioni, i calendari di Google e iCloud e le attività accanto alle stesse note. Sul telefono puoi continuare a usare Obsidian.
