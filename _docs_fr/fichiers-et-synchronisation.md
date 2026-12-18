---
title: Comment synchroniser et sauvegarder vos notes
nav: Fichiers, synchronisation et sauvegarde
group: Vos fichiers
en: files-sync-backup
order: 16
description: 'Moss garde vos notes comme fichiers dans un dossier de votre Mac. Voyez où elles sont, comment les avoir sur deux Mac avec iCloud Drive ou Git, et les sauvegarder.'
---

Vos notes sont des fichiers dans un dossier de votre Mac : `~/Documents/Moss`, sauf si vous en avez choisi un autre. Moss n’a pas de cloud à lui. Pour utiliser vos notes sur deux Mac, placez ce dossier dans iCloud Drive, Dropbox ou Git.

## Ce que contient le dossier

Chaque note est un fichier qui porte son titre. Ce que vous voyez dans le Finder est ce que vous voyez dans la barre latérale.

| Fichier | Ce que c’est |
|---|---|
| `.md` | Une note Markdown, que tout éditeur de texte peut ouvrir |
| `.xml` | Un document Moss, qui peut aussi contenir des couleurs, des colonnes et des encadrés |
| `.excalidraw` | Un tableau blanc |
| `.sqlite` | Une base de données |
| `Tasks.sqlite` | Vos tâches |
| `.assets` | Images et pièces jointes (masqué) |
| `.quiet` | Épinglés, historique des versions, corbeille et thèmes (masqué) |

Pour voir où se trouve le dossier, ouvrez **Réglages › Dossiers**.

## Markdown ou document Moss ?

Choisissez Markdown si vous voulez ouvrir la note dans d’autres apps. Choisissez un document Moss si vous voulez du texte en couleur, des colonnes, des encadrés ou des couvertures. <kbd>⌘</kbd> <kbd>N</kbd> crée le type que vous avez utilisé en dernier, et vous pouvez en imposer un dans **Réglages › Édition**.

## Synchroniser vos notes entre deux Mac

1. Quittez Moss.
2. Déplacez votre dossier de notes dans iCloud Drive, ou dans le dossier d’un autre service de synchronisation.
3. Ouvrez Moss et ajoutez le dossier depuis son nouvel emplacement avec <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>.
4. Sur l’autre Mac, attendez que les fichiers arrivent et ouvrez le même dossier dans Moss.

Ne modifiez pas la même note sur les deux Mac en même temps. Si une note a changé ailleurs pendant que vous l’aviez ouverte, Moss n’écrase pas la version plus récente.

Vos notes et vos tâches se synchronisent ainsi. Les abonnements aussi, puisque chacun est un fichier.

## Sauvegarder vos notes

La synchronisation n’est pas une sauvegarde, car une suppression se synchronise aussi. Time Machine sauvegarde le dossier tant que Documents est inclus. Vous pouvez aussi copier tout le dossier sur un autre disque. Incluez les dossiers masqués : ils contiennent vos images et votre historique des versions.

## Passer à un nouveau Mac

1. Quittez Moss sur l’ancien Mac.
2. Copiez tout le dossier de notes au même endroit sur le nouveau.
3. [Installez Moss](/fr/docs/premiers-pas/) dessus et ouvrez-le.

## Récupérer quelque chose

Moss garde les versions précédentes de chaque note. Ouvrez-les depuis le menu <kbd>⋯</kbd> de la note. Les notes supprimées restent 30 jours dans **Réglages › Corbeille**.
