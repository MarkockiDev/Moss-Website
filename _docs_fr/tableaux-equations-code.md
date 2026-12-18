---
title: Comment ajouter équations LaTeX, tableaux et code
nav: Tableaux, équations et code
group: Écrire
en: tables-equations-code
order: 10
description: 'Écrivez des équations LaTeX entre signes dollar, créez des tableaux, ajoutez du code dans plus de 70 langages et dessinez des diagrammes Mermaid dans Moss.'
---

Tapez `$a^2+b^2=c^2$` dans une note et Moss affiche l’équation dès que vous tapez le dernier signe dollar. Les tableaux, le code et les diagrammes ont leurs propres blocs, que vous ajoutez avec le menu /.

## Équations LaTeX

Mettez du LaTeX entre signes dollar, ou tapez `/equation` et choisissez **Équation**. Cliquez sur une équation pour la modifier à nouveau et appuyez sur <kbd>Échap</kbd> quand vous avez fini.

| LaTeX | À quoi ça sert |
|---|---|
| `\frac{a}{b}` | Une fraction |
| `\sqrt{x}` | Une racine carrée |
| `x_1, x^2` | Indice et puissance |
| `\sum_{i=1}^{n} i` | Une somme |
| `\int_0^1 x^2 \, dx` | Une intégrale |
| `\lim_{x \to 0}` | Une limite |
| `\alpha, \beta, \Delta` | Lettres grecques |

Les équations fonctionnent dans une phrase, sur une ligne à part et dans les cellules d’un tableau. À l’export en Markdown, elles restent en LaTeX, pour que d’autres apps puissent les lire.

### Taper les équations plus vite

Si vous connaissez LaTeX Suite dans Obsidian, ses principaux raccourcis fonctionnent ici aussi. Ils se transforment en LaTeX pendant que vous écrivez une équation.

| Tapez | Vous obtenez |
|---|---|
| `mk` | Une équation dans la phrase |
| `dm` ou `$$` en fin de ligne | Une équation sur une ligne à part |
| `@a`, `@b` | α, β |
| `x1` | x₁ |
| `a/b` | Une fraction |
| `sum`, puis <kbd>Tab</kbd> | Une somme avec ses bornes |
| `pmat` | Une matrice |

<kbd>Tab</kbd> passe au champ vide suivant et, depuis le dernier, revient à votre texte. Si vous vouliez vraiment les lettres `mk` ou `dm`, appuyez sur <kbd>Espace</kbd> ou <kbd>Échap</kbd>.

Pour écrire uniquement du LaTeX brut, désactivez **Saisie rapide des équations** dans **Réglages › Édition › Saisie**.

## Tableaux

Appuyez sur <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>A</kbd> pour un tableau de 3 × 3, ou tapez `/tableau` pour choisir la taille. Les noms anglais comme `/table` fonctionnent aussi. Vous pouvez également coller un tableau depuis une page web, Excel ou du Markdown.

- **Ajouter une ligne ou une colonne :** placez le pointeur entre deux d’entre elles et cliquez sur le plus.
- **Changer une largeur :** faites glisser la ligne entre les colonnes.
- **Fusionner des cellules :** sélectionnez-les et utilisez la barre d’outils.
- **Prolonger une série :** faites glisser le petit carré au coin de la sélection. Les nombres, les jours de la semaine et les mois se poursuivent.

S’il vous faut des tris, des filtres et des dates, utilisez plutôt une [base de données](/fr/docs/bases-de-donnees/).

## Code

Tapez trois accents graves et une espace, ou appuyez sur <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>C</kbd>. Choisissez parmi plus de 70 langages pour avoir les bonnes couleurs. Le bouton de copie laisse de côté les numéros de ligne.

Pour un court morceau de code dans une phrase, mettez-le entre deux accents graves simples.

## Diagrammes Mermaid

Tapez trois accents graves, `mermaid` et une espace. Moss dessine le diagramme pendant que vous l’écrivez :

```
flowchart LR
  A[Écrire] --> B{Prêt ?}
  B -- Oui --> C[Rendre]
  B -- Non --> A
```

Moss dessine 13 types de diagrammes, dont les organigrammes, les diagrammes de séquence, les diagrammes de Gantt, les cartes mentales et les frises chronologiques. Si vous préférez dessiner à main levée, utilisez un [tableau blanc](/fr/docs/tableaux-blancs/).
