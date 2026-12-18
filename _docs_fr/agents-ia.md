---
title: Comment utiliser Claude Code ou Codex avec vos notes
nav: Claude Code et Codex
group: À votre goût
en: ai-agents
order: 21
description: 'Laissez un agent d’IA comme Claude Code ou Codex lire, chercher et écrire vos notes sur votre Mac avec la commande moss. À configurer dans les Réglages.'
---

Moss est livré avec un outil en ligne de commande appelé `moss`. Grâce à lui, un agent d’IA sur votre Mac, comme Claude Code ou Codex, peut lire, chercher et écrire vos notes. C’est facultatif, et rien n’est configuré tant que vous ne le faites pas.

## Le configurer

1. Ouvrez **Réglages › Agents** dans Moss.
2. Cliquez sur **Installer la commande**. Cela place `moss` dans `~/.local/bin` et ne demande pas votre mot de passe.
3. Installez le skill, qui apprend à votre agent à se servir de la commande. La même page contient une ligne à coller à votre agent.

Demandez ensuite à votre agent quelque chose comme « Qu’est-ce qu’il me reste à faire dans mes notes d’analyse ? ».

## Essayer la commande vous-même

```sh
moss ls                  # les dossiers que vous avez ouverts
moss find dérivée        # les notes qui contiennent un mot
moss read "Analyse/Cours 9"
```

Lancez `moss help` pour le reste.

## Ce que l’agent peut faire

Il peut trouver et lire des notes, en écrire de nouvelles, modifier une section, rassembler les cases à cocher, remplir des bases de données et répondre aux commentaires. Quand il remplace du texte, Moss garde l’ancienne version. Si vous avez modifié la note entre-temps, il n’écrase pas votre changement.

## Mon texte est-il envoyé à une entreprise d’IA ?

Moss lui-même ne contient pas d’IA et n’envoie vos notes à personne. Si vous utilisez un agent, les notes qu’il lit vont à l’entreprise qui le fait tourner, selon ses conditions. Ne lui montrez que les notes que vous acceptez de partager.
