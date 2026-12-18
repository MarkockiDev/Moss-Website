---
title: Cómo añadir ecuaciones LaTeX, tablas y código
nav: Tablas, ecuaciones y código
group: Escritura
en: tables-equations-code
order: 10
description: 'Escribe ecuaciones LaTeX entre signos de dólar, crea tablas, añade código en más de 70 lenguajes y dibuja diagramas Mermaid en tus notas de Moss.'
---

Escribe `$a^2+b^2=c^2$` en una nota y Moss muestra la ecuación al escribir el último signo de dólar. Las tablas, el código y los diagramas tienen sus propios bloques, que añades con el menú /.

## Ecuaciones LaTeX

Pon LaTeX entre signos de dólar, o escribe `/` y elige **Ecuación**. Haz clic en una ecuación para volver a editarla y pulsa <kbd>Esc</kbd> cuando termines.

| LaTeX | Para qué sirve |
|---|---|
| `\frac{a}{b}` | Una fracción |
| `\sqrt{x}` | Una raíz cuadrada |
| `x_1, x^2` | Subíndice y potencia |
| `\sum_{i=1}^{n} i` | Un sumatorio |
| `\int_0^1 x^2 \, dx` | Una integral |
| `\lim_{x \to 0}` | Un límite |
| `\alpha, \beta, \Delta` | Letras griegas |

Las ecuaciones funcionan dentro de una frase, en una línea propia y en las celdas de una tabla. Al exportar a Markdown se quedan en LaTeX, así otras apps pueden leerlas.

### Escribe ecuaciones más rápido

Si conoces LaTeX Suite de Obsidian, los atajos principales también funcionan aquí. Se convierten en LaTeX mientras escribes una ecuación.

| Escribe | Obtienes |
|---|---|
| `mk` | Una ecuación dentro de la frase |
| `dm` o `$$` al final de una línea | Una ecuación en una línea propia |
| `@a`, `@b` | α, β |
| `x1` | x₁ |
| `a/b` | Una fracción |
| `sum` y luego <kbd>Tab</kbd> | Un sumatorio con sus límites |
| `pmat` | Una matriz |

<kbd>Tab</kbd> pasa al siguiente hueco, y desde el último vuelve a tu texto. Si querías escribir las letras `mk` o `dm`, pulsa <kbd>Espacio</kbd> o <kbd>Esc</kbd>.

Para escribir solo LaTeX, desactiva **Escritura rápida de ecuaciones** en **Ajustes › Edición › Escritura**.

## Tablas

Pulsa <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>A</kbd> para una tabla de 3 × 3, o escribe `/tabla` para elegir el tamaño. También puedes pegar una tabla de una página web, de Excel o de Markdown.

- **Añadir una fila o columna:** lleva el puntero entre dos de ellas y haz clic en el más.
- **Cambiar un ancho:** arrastra la línea entre las columnas.
- **Combinar celdas:** selecciónalas y usa la barra de herramientas.
- **Continuar una serie:** arrastra el cuadradito de la esquina de la selección. Los números, los días de la semana y los meses siguen solos.

Si necesitas ordenar, filtrar y usar fechas, usa una [base de datos](/es/docs/bases-de-datos/).

## Código

Escribe tres comillas invertidas y un espacio, o pulsa <kbd>⌘</kbd> <kbd>⌥</kbd> <kbd>C</kbd>. Elige entre más de 70 lenguajes para tener los colores correctos. El botón de copiar deja fuera los números de línea.

Para un trozo corto de código dentro de una frase, ponlo entre comillas invertidas simples.

## Diagramas Mermaid

Escribe tres comillas invertidas, `mermaid` y un espacio. Moss dibuja el diagrama mientras lo escribes:

```
flowchart LR
  A[Escribir] --> B{¿Listo?}
  B -- Sí --> C[Entregar]
  B -- No --> A
```

Moss dibuja 13 tipos, entre ellos diagramas de flujo, de secuencia y de Gantt, mapas mentales y líneas de tiempo. Si prefieres dibujar a mano, usa una [pizarra](/es/docs/pizarras/).
