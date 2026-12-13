---
title: Jak używać Moss z vaultem Obsidiana
nav: Moss i Obsidian
group: Twoje pliki
order: 17
en: obsidian
description: 'Otwórz vault Obsidiana w Moss, a obie aplikacje będą edytować te same pliki Markdown. Zobacz, co działa, co nie i jak zrobić kopię.'
---

Moss może otworzyć vault Obsidiana tam, gdzie jest. Obie aplikacje pracują wtedy na tych samych plikach Markdown, więc możesz pisać w dowolnej z nich. Moss nigdy nie zmienia ustawień Obsidiana.

## Otwórz vault

1. Naciśnij w Moss <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd> albo kliknij **Dodaj folder** u góry panelu bocznego.
2. Wybierz folder vaulta.

Jeśli wolisz pracować na kopii i nie ruszać vaulta, wybierz **Plik › Importuj z innej aplikacji…**, potem Obsidian i **Importuj kopię**.

## Co działa w obu aplikacjach

- **Linki:** gdy zmienisz nazwę notatki w Moss albo ją przeniesiesz, prowadzące do niej `[[linki]]` się zaktualizują.
- **Obrazy:** załączniki trafiają do folderu ustawionego w Obsidianie.
- **Front matter:** widać go jako właściwości pod tytułem.
- **Nowe notatki:** w vaulcie <kbd>⌘</kbd> <kbd>N</kbd> tworzy plik Markdown.
- **Równania i diagramy Mermaid:** Moss też je rysuje. Główne skróty LaTeX Suite są już [wbudowane](/Moss-Website/pl/docs/tabele-rownania-kod/).

Moss zapisuje na nowo tylko te fragmenty pliku, które zmienisz. Reszta zostaje dokładnie taka, jaka była.

## Co Moss pokazuje jako zwykły tekst

Moss nie zna całej składni Obsidiana. `==Wyróżnienia==`, `#tagi`, `%%komentarze%%` i osadzone notatki widać jako zwykły tekst. Zostają w pliku, więc Obsidian nadal je odczyta. Wtyczki Obsidiana nie działają w Moss.

## Co Moss dodaje do vaulta

Moss trzyma własne dane, takie jak przypięcia i historia wersji, w ukrytym folderze `.quiet`. Jeśli synchronizujesz vault przez Git, pliki dotyczące tylko jednego komputera są pomijane.

## Po co używać obu?

W Moss obok tych samych notatek masz plan zajęć, kalendarze Google i iCloud oraz zadania. Na telefonie możesz dalej korzystać z Obsidiana.
