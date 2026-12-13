---
title: Jak dodać równania LaTeX, tabele i kod do notatek
nav: Tabele, równania i kod
group: Pisanie
order: 10
en: tables-equations-code
description: 'Wpisuj równania LaTeX między znakami dolara, twórz tabele, dodawaj kod w ponad 70 językach i rysuj diagramy Mermaid w notatkach w Moss.'
---

Wpisz w notatce `$a^2+b^2=c^2$`, a Moss pokaże równanie, gdy wpiszesz ostatni znak dolara. Tabele, kod i diagramy mają własne bloki, które wstawisz ukośnikiem.

## Równania LaTeX

Wpisz LaTeX między znakami dolara albo wpisz `/` i wybierz **Równanie**. Kliknij równanie, żeby je zmienić, i naciśnij <kbd>Esc</kbd>, gdy skończysz.

| LaTeX | Do czego służy |
|---|---|
| `\frac{a}{b}` | Ułamek |
| `\sqrt{x}` | Pierwiastek |
| `x_1, x^2` | Indeks i potęga |
| `\sum_{i=1}^{n} i` | Suma |
| `\int_0^1 x^2 \, dx` | Całka |
| `\lim_{x \to 0}` | Granica |
| `\alpha, \beta, \Delta` | Litery greckie |

Równania działają w zdaniu, w osobnym wierszu i w komórkach tabeli. Przy eksporcie do Markdowna zostają w LaTeX-u, więc odczytają je inne aplikacje.

### Szybsze pisanie równań

Jeśli znasz LaTeX Suite z Obsidiana, główne skróty działają też tutaj. Zamieniają się w LaTeX, gdy piszesz równanie.

| Wpisz | Otrzymasz |
|---|---|
| `mk` | Równanie w zdaniu |
| `dm` lub `$$` na końcu wiersza | Równanie w osobnym wierszu |
| `@a`, `@b` | α, β |
| `x1` | x₁ |
| `a/b` | Ułamek |
| `sum`, potem <kbd>Tab</kbd> | Suma z granicami |
| `pmat` | Macierz |

<kbd>Tab</kbd> przechodzi do następnego pustego miejsca, a z ostatniego wraca do tekstu. Jeśli chodziło Ci o same litery `mk` lub `dm`, naciśnij <kbd>spację</kbd> albo <kbd>Esc</kbd>.

Jeśli wolisz pisać czysty LaTeX, wyłącz **Szybkie pisanie równań** w **Ustawienia › Edycja › Pisanie**.

## Tabele

Naciśnij <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>A</kbd>, żeby wstawić tabelę 3 × 3, albo wpisz `/table`, żeby wybrać rozmiar. Możesz też wkleić tabelę ze strony internetowej, Excela lub Markdowna.

- **Dodaj wiersz lub kolumnę:** najedź między dwie z nich i kliknij plus.
- **Zmień szerokość:** przeciągnij linię między kolumnami.
- **Scal komórki:** zaznacz je i użyj paska narzędzi.
- **Kontynuuj serię:** przeciągnij mały kwadrat w rogu zaznaczenia. Liczby, dni tygodnia i miesiące ułożą się dalej same.

Jeśli potrzebujesz sortowania, filtrów i dat, użyj [bazy danych](/Moss-Website/pl/docs/bazy-danych/).

## Kod

Wpisz trzy znaki `` ` `` i spację albo naciśnij <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>C</kbd>. Wybierz jeden z ponad 70 języków, żeby kod miał właściwe kolory. Przycisk kopiowania pomija numery wierszy.

Krótki fragment kodu w zdaniu umieść między pojedynczymi znakami `` ` ``.

## Diagramy Mermaid

Wpisz trzy znaki `` ` ``, słowo `mermaid` i spację. Moss rysuje diagram, gdy go piszesz:

```
flowchart LR
  A[Pisz] --> B{Gotowe?}
  B -- Tak --> C[Oddaj]
  B -- Nie --> A
```

Moss rysuje 13 rodzajów, w tym schematy blokowe, diagramy sekwencji, wykresy Gantta, mapy myśli i osie czasu. Jeśli wolisz rysować ręcznie, użyj [tablicy](/Moss-Website/pl/docs/tablice/).
