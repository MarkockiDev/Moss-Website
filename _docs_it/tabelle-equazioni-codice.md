---
title: Equazioni LaTeX, tabelle e codice nelle note
nav: Tabelle, equazioni e codice
group: Scrittura
en: tables-equations-code
order: 10
description: 'Scrivi equazioni LaTeX tra due segni di dollaro, crea tabelle, aggiungi codice in oltre 70 linguaggi e disegna diagrammi Mermaid nelle note di Moss.'
---

Scrivi `$a^2+b^2=c^2$` in una nota e Moss mostra l’equazione appena digiti l’ultimo segno di dollaro. Tabelle, codice e diagrammi hanno blocchi propri, che aggiungi con il menu /.

## Equazioni LaTeX

Metti il LaTeX tra due segni di dollaro, oppure scrivi `/` e scegli **Equazione**. Fai clic su un’equazione per modificarla di nuovo e premi <kbd>Esc</kbd> quando hai finito.

| LaTeX | A cosa serve |
|---|---|
| `\frac{a}{b}` | Una frazione |
| `\sqrt{x}` | Una radice quadrata |
| `x_1, x^2` | Indice e potenza |
| `\sum_{i=1}^{n} i` | Una sommatoria |
| `\int_0^1 x^2 \, dx` | Un integrale |
| `\lim_{x \to 0}` | Un limite |
| `\alpha, \beta, \Delta` | Lettere greche |

Le equazioni funzionano in una frase, su una riga a parte e nelle celle di una tabella. Quando esporti in Markdown restano in LaTeX, quindi le leggono anche altre app.

### Scrivi le equazioni più in fretta

Se conosci LaTeX Suite di Obsidian, le abbreviazioni principali funzionano anche qui. Diventano LaTeX mentre scrivi un’equazione.

| Scrivi | Ottieni |
|---|---|
| `mk` | Un’equazione nella frase |
| `dm` o `$$` alla fine di una riga | Un’equazione su una riga a parte |
| `@a`, `@b` | α, β |
| `x1` | x₁ |
| `a/b` | Una frazione |
| `sum`, poi <kbd>Tab</kbd> | Una sommatoria con i suoi estremi |
| `pmat` | Una matrice |

<kbd>Tab</kbd> porta allo spazio vuoto successivo, e dall’ultimo torna al testo. Se volevi proprio le lettere `mk` o `dm`, premi <kbd>Spazio</kbd> o <kbd>Esc</kbd>.

Per scrivere solo in LaTeX, disattiva **Scrittura rapida delle equazioni** in **Impostazioni › Modifica › Digitazione**.

## Tabelle

Premi <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>A</kbd> per una tabella 3 × 3, oppure scrivi `/tabella` per scegliere le dimensioni. Puoi anche incollare una tabella da una pagina web, da Excel o da Markdown.

- **Aggiungere una riga o una colonna:** porta il puntatore tra due di esse e fai clic sul più.
- **Cambiare una larghezza:** trascina la linea tra le colonne.
- **Unire le celle:** selezionale e usa la barra degli strumenti.
- **Continuare una serie:** trascina il quadratino nell’angolo della selezione. Numeri, giorni della settimana e mesi proseguono da soli.

Se ti servono ordinamento, filtri e date, usa invece un [database](/it/docs/database/).

## Codice

Scrivi tre apici inversi e uno spazio, oppure premi <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>C</kbd>. Scegli tra oltre 70 linguaggi per avere i colori giusti. Il pulsante per copiare lascia fuori i numeri di riga.

Per un pezzetto di codice in una frase, mettilo tra due apici inversi singoli.

## Diagrammi Mermaid

Scrivi tre apici inversi, `mermaid` e uno spazio. Moss disegna il diagramma mentre lo scrivi:

```
flowchart LR
  A[Scrivere] --> B{Pronto?}
  B -- Sì --> C[Consegnare]
  B -- No --> A
```

Moss ne disegna 13 tipi, tra cui diagrammi di flusso, di sequenza e di Gantt, mappe mentali e linee del tempo. Se preferisci disegnare a mano, usa una [lavagna](/it/docs/lavagne/).
