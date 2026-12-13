---
title: Jak używać Claude Code lub Codex z notatkami
nav: Claude Code i Codex
group: Po swojemu
order: 21
en: ai-agents
description: 'Pozwól agentowi AI, takiemu jak Claude Code lub Codex, czytać, przeszukiwać i pisać notatki na Macu poleceniem moss. Włączysz to w Ustawieniach.'
---

Moss ma narzędzie wiersza poleceń o nazwie `moss`. Dzięki niemu agent AI na Twoim Macu, na przykład Claude Code lub Codex, może czytać, przeszukiwać i pisać notatki. To dodatek dla chętnych i nic się nie włączy bez Twojej decyzji.

## Skonfiguruj

1. Otwórz w Moss **Ustawienia › Agent**.
2. Kliknij **Zainstaluj polecenie**. `moss` trafi do `~/.local/bin` i nie będzie potrzebne hasło.
3. Zainstaluj skill, który uczy agenta korzystania z polecenia. Na tej samej stronie jest wiersz do wklejenia agentowi.

Potem zapytaj agenta na przykład: „Co zostało mi do zrobienia w notatkach z analizy?”.

## Wypróbuj polecenie samodzielnie

```sh
moss ls                  # otwarte foldery
moss find pochodna       # notatki z danym słowem
moss read "Analiza/Wykład 9"
```

Resztę pokaże `moss help`.

## Co może agent

Może znajdować i czytać notatki, pisać nowe, zmieniać fragmenty, zbierać rzeczy do zrobienia, wypełniać bazy danych i odpowiadać na komentarze. Gdy zastępuje tekst, Moss zachowuje starą wersję. Jeśli w międzyczasie zmienisz notatkę, agent nie nadpisze Twojej zmiany.

## Czy mój tekst trafia do firmy od AI?

Sam Moss nie ma w sobie AI i nikomu nie wysyła notatek. Jeśli używasz agenta, notatki, które przeczyta, trafią do jego dostawcy, na zasadach tego dostawcy. Wskazuj mu tylko te, którymi chcesz się podzielić.
