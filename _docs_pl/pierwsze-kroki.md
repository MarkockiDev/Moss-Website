---
title: Jak zainstalować Moss na Macu
nav: Pierwsze kroki
group: Na początek
order: 1
en: getting-started
description: 'Pobierz Moss, przeciągnij do Aplikacji i napisz pierwszą notatkę. Za darmo, bez konta, w około dwie minuty na Macu z Apple silicon.'
---

Moss to darmowa aplikacja do notatek na Maca, z kalendarzem i listą zadań w środku. Żeby ją zainstalować, pobierz plik, otwórz go i przeciągnij Moss do Aplikacji. Nie potrzebujesz konta.

## Czego potrzebujesz

- Maca z Apple silicon (M1 lub nowszy)
- macOS 13 Ventura lub nowszego

Używasz Windowsa? Zobacz [Moss na Windowsie](#windows), a na Linuksie [Moss na Linuksie](#linux). Nie ma jeszcze wersji na iPhone'a ani iPada.

## Zainstaluj Moss

1. [Pobierz Moss](/downloads/Moss.dmg).
2. Otwórz pobrany plik i przeciągnij Moss do folderu Aplikacje.
3. Otwórz Moss z Aplikacji.

Plik jest podpisany i sprawdzony przez Apple, więc otworzy się bez ostrzeżenia, które trzeba obchodzić.

## Zainstaluj Moss na Windowsie (beta) {#windows}

Potrzebujesz 64-bitowego komputera z Windowsem 10 lub 11.

1. [Pobierz instalator](/downloads/Moss-Setup-x64.exe) i otwórz go.
2. Windows może napisać „System Windows ochronił ten komputer”, bo Moss nie jest jeszcze podpisany. Kliknij **Więcej informacji**, a potem **Uruchom mimo to**.
3. Wybierz folder albo zostaw proponowany. Gdy instalacja się skończy, Moss się otworzy.

Tam, gdzie w poradniku jest <kbd>⌘</kbd>, na Windowsie naciśnij <kbd>Ctrl</kbd>. Synchronizacja kalendarza i kilka innych rzeczy działa na razie tylko na Macu. Żeby zaktualizować Moss, pobierz nowy instalator i uruchom go jeszcze raz. To wersja beta: jeśli coś nie działa, [daj nam znać](https://give-feedback-to-adam.canny.io/moss).

## Zainstaluj Moss na Linuksie (beta) {#linux}

Potrzebujesz komputera z 64-bitowym procesorem Intel lub AMD i systemu Ubuntu 22.04, Debian 12 albo równie nowego.

- **Ubuntu i Debian:** [pobierz plik .deb](/downloads/moss_amd64.deb) i w folderze, w którym jest, uruchom `sudo apt install ./moss_amd64.deb`.
- **Inne systemy:** [pobierz AppImage](/downloads/Moss-x86_64.AppImage), pozwól go uruchomić poleceniem `chmod +x Moss-x86_64.AppImage` i otwórz.

Tam, gdzie w poradniku jest <kbd>⌘</kbd>, na Linuksie naciśnij <kbd>Ctrl</kbd>. Synchronizacja kalendarza, skróty działające z każdej aplikacji, dźwięki maszyny do pisania, drukowanie i eksport do PDF są na razie tylko na Macu. Żeby zaktualizować Moss, pobierz nowy plik i zainstaluj go tak samo.

To wersja beta: jeśli coś nie działa, [daj nam znać](https://give-feedback-to-adam.canny.io/moss).

## Wybierz miejsce na notatki

Przy pierwszym uruchomieniu Moss zapyta, gdzie trzymać notatki. Domyślnie jest to `~/Documents/Moss`, czyli folder Moss w Dokumentach. Możesz też wskazać folder, który już masz, na przykład [vault Obsidiana](/pl/docs/obsidian/). Moss będzie z niego korzystać tam, gdzie jest.

Na tych samych ekranach przeniesiesz notatki z innej aplikacji i wybierzesz tło. Żeby zobaczyć je ponownie, naciśnij <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>O</kbd>.

## Pierwsze pięć minut

1. Naciśnij <kbd>⌘</kbd> <kbd>N</kbd>, żeby utworzyć notatkę, i nadaj jej tytuł.
2. Wpisz `/` w pustym wierszu, żeby zobaczyć wszystko, co możesz wstawić.
3. Otwórz **Zadania** w panelu bocznym i wpisz „Esej piątek 17:00”. Moss sam ustali datę. [Więcej o zadaniach](/pl/docs/zadania/).
4. Otwórz **Plan** i wybierz **Połącz kalendarze**, żeby zobaczyć [wydarzenia z Google i iCloud](/pl/docs/kalendarz-google/).
5. Naciśnij <kbd>⌘</kbd> <kbd>J</kbd>, żeby przeszukać notatki.

Zmiany zapisują się same, chwilę po tym, jak przestaniesz pisać.

## Zaktualizuj Moss

Gdy pojawi się nowa wersja, Moss pokaże wiadomość na dole okna i zielony przycisk przy panelu bocznym. Kliknij jedno z nich, żeby ją pobrać, a potem znów przeciągnij Moss do Aplikacji. Notatki zostają na swoim miejscu.

Żeby sprawdzić samodzielnie, otwórz **Ustawienia › O aplikacji**.

## Zmień język aplikacji

Moss działa po polsku, angielsku, hiszpańsku, francusku, włosku, turecku, arabsku, chińsku, japońsku i koreańsku. Język zmienisz w **Ustawienia › Ogólne › Język interfejsu**. W tym poradniku podajemy polskie nazwy przycisków i menu.
