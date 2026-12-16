---
title: Come usare Claude Code o Codex con le tue note
nav: Claude Code e Codex
group: Su misura
en: ai-agents
order: 21
description: 'Lascia che un agente AI come Claude Code o Codex legga, cerchi e scriva le note sul tuo Mac con il comando moss. Si configura nelle Impostazioni.'
---

Moss include uno strumento da riga di comando che si chiama `moss`. Con questo, un agente AI sul tuo Mac, come Claude Code o Codex, può leggere, cercare e scrivere le tue note. È facoltativo e non si attiva niente se non lo fai tu.

## Configuralo

1. Apri **Impostazioni › Agenti** in Moss.
2. Fai clic su **Installa comando**. `moss` finisce in `~/.local/bin` e non serve la password.
3. Installa la skill, che insegna all’agente a usare il comando. Nella stessa pagina c’è una riga da incollare all’agente.

Poi chiedi all’agente qualcosa come “Cosa mi resta da fare negli appunti di Analisi?”.

## Prova il comando da te

```sh
moss ls                  # le cartelle che hai aperte
moss find derivata       # le note che contengono una parola
moss read "Analisi/Lezione 9"
```

Scrivi `moss help` per vedere il resto.

## Cosa può fare l’agente

Può trovare e leggere le note, scriverne di nuove, cambiare una sezione, raccogliere le cose da fare, compilare database e rispondere ai commenti. Quando sostituisce del testo, Moss conserva la versione precedente. Se nel frattempo hai cambiato la nota, non sovrascrive la tua modifica.

## Il mio testo viene inviato a un’azienda di AI?

Moss non contiene AI e non invia le note a nessuno. Se usi un agente, le note che legge vanno all’azienda che lo gestisce, secondo le sue condizioni. Fagli leggere solo le note che ti va di condividere.
