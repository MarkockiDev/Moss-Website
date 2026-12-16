---
title: Come aggiungere attività e scadenze in una riga
nav: Attività e scadenze
group: La tua settimana
en: tasks
order: 4
description: 'Scrivi “Tesina venerdì 17:00” e Moss imposta data e ora. Una sola lista di cose da fare sul Mac, in ordine di scadenza e collegata a note e lezioni.'
---

Apri **Attività**, scrivi cosa devi fare con il giorno o l’ora alla fine e premi Invio. “Tesina venerdì 17:00” diventa un’attività che si chiama Tesina e scade venerdì alle 17:00.

![La lista delle attività in Moss, divisa in attività in ritardo, di oggi, di domani e successive, ognuna con il conto alla rovescia](/images/moss-tasks.webp)

## Date e orari che puoi scrivere

Metti la data alla fine della riga.

| Scrivi | Moss imposta |
|---|---|
| Tesina venerdì 17:00 | Venerdì, 17:00 |
| Chiamare la mamma domani alle 9:30 | Domani, 9:30 |
| Relazione di laboratorio entro il 3.12 | 3 dicembre |
| Dentista 26 novembre | 26 novembre |
| Pagare l’affitto alle 18:00 | Oggi, 18:00 |
| Esercizi 7 | Nessuna data |

Moss capisce le date nella lingua dell’interfaccia e anche in inglese: “Essay friday 5pm” funziona lo stesso.

## Come è ordinata la lista

Le attività sono raggruppate per scadenza: In ritardo, Oggi, Domani, Prossimi 7 giorni, Più avanti e Senza data. Ognuna mostra quanto tempo resta. Spunta un’attività per completarla: quelle finite si raccolgono in fondo.

## Collega un’attività a un corso o a un evento

- **Una cartella:** l’attività compare anche in cima alla pagina di quella cartella, sopra le note. Così vedi tutto quello che resta da fare per un corso.
- **Una lezione o un evento:** l’attività compare sulla scheda di quella lezione nell’orario.

![La cartella di un corso in Moss, con le attività aperte elencate sopra le note](/images/moss-folders.webp)

## Attività e cose da fare in una nota

Un’attività sta nella lista Attività e può avere una scadenza. Una cosa da fare è una casella dentro una nota, comoda per la lista delle cose da mettere in valigia o per i passaggi di una consegna. Per crearne una, scrivi `[]` e uno spazio in una nota.

## Ricevi un promemoria

Moss può avvisarti la mattina in cui scade un’attività e di nuovo un’ora prima, se ha un orario. Vedi [Promemoria](/it/docs/promemoria/).

## Dove si trovano le attività

Le attività sono in un unico file SQLite, `Tasks.sqlite`, al primo livello della cartella delle note. Puoi aprirle come tabella in Moss, e anche altri programmi possono leggere il file.
