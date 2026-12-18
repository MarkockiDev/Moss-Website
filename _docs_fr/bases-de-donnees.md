---
title: Comment créer une base de données dans vos notes
nav: Bases de données
group: Écrire
en: databases
order: 12
description: 'Gardez une liste de lectures, des sources ou tout ce qui a les mêmes champs dans une base de données Moss. Filtrez, triez, groupez et importez un CSV.'
---

Une base de données est un tableau où chaque colonne a un type : une date, une case à cocher, une évaluation ou un choix dans une liste, par exemple. Utilisez-en une pour une liste de lectures, les sources d’un mémoire ou les candidatures que vous avez envoyées.

## Créer une base de données

- **Seule :** cliquez sur le plus à côté d’un dossier et choisissez **Base de données**.
- **Dans une note :** tapez `/base` et choisissez **Base de données**.
- **À partir d’un tableur :** enregistrez-le en CSV, puis choisissez **Importer › Nouvelle base de données depuis un CSV…** dans le menu du plus. La première ligne donne le nom des colonnes.

## Ajouter des enregistrements et des champs

Cliquez sur **Ajouter un enregistrement** pour une nouvelle ligne. Cliquez sur le plus après la dernière colonne pour un nouveau champ, puis choisissez son type :

- Texte, nombre, devise, progression
- Sélection unique ou multiple, personne
- Date, case à cocher, évaluation
- Lien, e-mail, téléphone, pièce jointe
- Formule, calculée à partir d’autres champs
- Note, où chaque cellule est une page à part entière

## Trouver ce qu’il vous faut

Filtrez, triez et groupez avec les outils en haut à droite, ou utilisez le menu de l’en-tête d’une colonne. Cela change ce que vous voyez, pas les enregistrements.

## Lier des enregistrements à des notes

Un champ **Note** relie une ligne à une note de votre bibliothèque. Une liste de lectures peut ainsi ouvrir les notes de chaque livre. Si vous renommez ou déplacez la note, le lien marche toujours.

## Emporter vos données ailleurs

Chaque base de données est un fichier SQLite ordinaire dans votre dossier de notes : d’autres programmes peuvent donc l’ouvrir. Vous pouvez aussi l’exporter en CSV ou la copier comme tableau Markdown.
