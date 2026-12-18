---
title: Comment utiliser Moss avec un coffre Obsidian
nav: Avec Obsidian
group: Vos fichiers
en: obsidian
order: 17
description: 'Ouvrez votre coffre Obsidian dans Moss et les deux apps modifient les mêmes fichiers Markdown. Voyez ce qui passe, ce qui ne passe pas et comment faire une copie.'
---

Moss peut ouvrir un coffre Obsidian là où il est. Les deux apps travaillent alors sur les mêmes fichiers Markdown : vous pouvez écrire dans l’une ou dans l’autre. Moss ne touche jamais aux réglages d’Obsidian.

## Ouvrir votre coffre

1. Appuyez sur <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd> dans Moss, ou cliquez sur **Ajouter un dossier** en haut de la barre latérale.
2. Choisissez le dossier de votre coffre.

Pour travailler sur une copie sans toucher au coffre, choisissez **Fichier › Importer depuis une autre app…**, puis Obsidian, puis **Importer une copie**.

## Ce qui fonctionne dans les deux apps

- **Liens :** renommez ou déplacez une note dans Moss et les `[[liens]]` vers elle sont mis à jour.
- **Images :** les pièces jointes vont dans le dossier choisi dans Obsidian.
- **Front matter :** il apparaît sous le titre, sous forme de propriétés.
- **Nouvelles notes :** dans un coffre, <kbd>⌘</kbd> <kbd>N</kbd> crée un fichier Markdown.
- **Équations et diagrammes Mermaid :** Moss les affiche aussi. Les principaux raccourcis de LaTeX Suite sont [intégrés](/fr/docs/tableaux-equations-code/).

Moss ne réécrit que les parties du fichier que vous modifiez. Le reste ne change pas.

## Ce que Moss affiche en texte brut

Moss ne connaît pas toute la syntaxe d’Obsidian. Les `==surlignages==`, les `#tags`, les `%%commentaires%%` et les notes intégrées s’affichent en texte brut. Ils restent dans le fichier, donc Obsidian les lit toujours. Les plugins d’Obsidian ne fonctionnent pas dans Moss.

## Ce que Moss ajoute au coffre

Moss range ses propres données, comme les notes épinglées et l’historique des versions, dans un dossier caché `.quiet`. Si vous synchronisez le coffre avec Git, les fichiers propres à un seul ordinateur sont laissés de côté.

## Pourquoi utiliser les deux ?

Dans Moss, vous avez votre emploi du temps, vos calendriers Google et iCloud et vos tâches à côté des mêmes notes. Vous pouvez continuer à utiliser Obsidian sur votre téléphone.
