---
title: Jak dodać zadanie z terminem jednym zdaniem
nav: Zadania i terminy
group: Twój tydzień
order: 4
en: tasks
description: 'Wpisz „Esej piątek 17:00”, a Moss ustali datę i godzinę. Jedna lista zadań na Macu, ułożona według terminów i połączona z notatkami i zajęciami.'
---

Otwórz **Zadania**, wpisz, co masz zrobić, na końcu dodaj dzień lub godzinę i naciśnij Enter. „Esej piątek 17:00” zmieni się w zadanie Esej z terminem w piątek o 17:00.

![Lista zadań w Moss z podziałem na zaległe, dzisiejsze, jutrzejsze i późniejsze, każde z odliczaniem](/Moss-Website/images/moss-tasks.webp)

## Jakie daty i godziny możesz wpisać

Datę dodaj na końcu.

| Wpisujesz | Moss ustawia |
|---|---|
| Esej piątek 17:00 | Piątek, 17:00 |
| Telefon do mamy jutro o 9:30 | Jutro, 9:30 |
| Raport z laboratorium do 3.12 | 3 grudnia |
| Dentysta 26 listopada | 26 listopada |
| Zapłacić czynsz 18:00 | Dziś, 18:00 |
| Zestaw zadań 7 | Bez daty |

Działa też bez polskich znaków („piatek”) i w odmianie („w środę”). Moss rozpoznaje polskie daty, gdy jego język to polski.

## Jak ułożona jest lista

Zadania są pogrupowane według terminu: Po terminie, Dziś, Jutro, Następne 7 dni, Później i Bez daty. Przy każdym widać, ile zostało czasu. Zaznacz zadanie, żeby je zakończyć. Ukończone chowają się na dole.

## Połącz zadanie z przedmiotem lub wydarzeniem

- **Z folderem:** zadanie widać też u góry strony folderu, nad notatkami. Tak zobaczysz wszystko, co zostało do zrobienia z jednego przedmiotu.
- **Z zajęciami lub wydarzeniem:** zadanie widać na karcie tych zajęć w planie.

![Folder przedmiotu w Moss z otwartymi zadaniami nad notatkami](/Moss-Website/images/moss-folders.webp)

## Zadanie a rzecz do zrobienia w notatce

Zadanie ma swoje miejsce na liście zadań i może mieć termin. Rzecz do zrobienia to pole do zaznaczenia w notatce, dobre na listę rzeczy do spakowania albo etapy pracy. Żeby ją dodać, wpisz w notatce `[]` i spację.

## Ustaw przypomnienie

Moss może powiadomić Cię rano w dniu terminu, a jeśli zadanie ma godzinę, także godzinę przed. Zobacz [Przypomnienia](/Moss-Website/pl/docs/przypomnienia/).

## Gdzie są zadania

Zadania są w jednym pliku SQLite, `Tasks.sqlite`, w głównym folderze z notatkami. W Moss otworzysz je jako tabelę, a plik odczytają też inne programy.
