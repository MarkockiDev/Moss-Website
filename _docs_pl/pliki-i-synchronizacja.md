---
title: Jak synchronizować notatki i robić ich kopię
nav: Pliki, synchronizacja i kopia
group: Twoje pliki
order: 16
en: files-sync-backup
description: 'Moss trzyma notatki jako pliki w folderze na Macu. Zobacz, gdzie są, jak używać ich na dwóch Macach przez iCloud Drive lub Git i jak zrobić kopię.'
---

Notatki to pliki w folderze na Twoim Macu: `~/Documents/Moss`, chyba że wybierzesz inny. Moss nie ma własnej chmury. Żeby używać notatek na dwóch Macach, umieść ten folder w iCloud Drive, Dropboxie lub Git.

## Co jest w folderze

Każda notatka to plik nazwany tak jak jej tytuł. W Finderze widzisz to samo co w panelu bocznym.

| Plik | Co to jest |
|---|---|
| `.md` | Notatka Markdown, którą otworzy każdy edytor tekstu |
| `.xml` | Dokument Moss, w którym mogą być też kolory, kolumny i wyróżnienia |
| `.excalidraw` | Tablica |
| `.sqlite` | Baza danych |
| `Tasks.sqlite` | Twoje zadania |
| `.assets` | Obrazy i załączniki (ukryty) |
| `.quiet` | Przypięcia, historia wersji, kosz i motywy (ukryty) |

Żeby sprawdzić, gdzie jest folder, otwórz **Ustawienia › Foldery**.

## Markdown czy dokument Moss?

Wybierz Markdown, jeśli chcesz otwierać notatkę w innych aplikacjach. Wybierz dokument Moss, jeśli chcesz mieć kolorowy tekst, kolumny, wyróżnienia lub okładki. <kbd>⌘</kbd> <kbd>N</kbd> tworzy notatkę ostatnio używanego rodzaju. Jeden rodzaj na stałe ustawisz w **Ustawienia › Edycja**.

## Synchronizuj notatki między dwoma Macami

1. Zamknij Moss.
2. Przenieś folder z notatkami do iCloud Drive albo do folderu innej usługi.
3. Otwórz Moss i dodaj folder z nowego miejsca skrótem <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>.
4. Na drugim Macu poczekaj, aż pliki się pobiorą, i otwórz ten sam folder w Moss.

Nie edytuj tej samej notatki na obu Macach naraz. Jeśli otwarta notatka zmieni się gdzie indziej, Moss nie nadpisze nowszej wersji.

Tak synchronizują się notatki i zadania. Subskrypcje też, bo każda jest osobnym plikiem.

## Zrób kopię notatek

Synchronizacja to nie kopia zapasowa, bo usunięcie też się synchronizuje. Time Machine zapisuje folder, jeśli obejmuje Dokumenty. Możesz też skopiować cały folder na inny dysk. Skopiuj go razem z ukrytymi folderami, bo są w nich obrazy i historia wersji.

## Przenieś się na nowego Maca

1. Zamknij Moss na starym Macu.
2. Skopiuj cały folder z notatkami w to samo miejsce na nowym.
3. [Zainstaluj tam Moss](/Moss-Website/pl/docs/pierwsze-kroki/) i otwórz go.

## Odzyskaj notatkę

Moss przechowuje wcześniejsze wersje każdej notatki. Otworzysz je z menu <kbd>⋯</kbd> notatki. Usunięte notatki czekają 30 dni w **Ustawienia › Kosz**.
