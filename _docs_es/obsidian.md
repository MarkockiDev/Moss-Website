---
title: Cómo usar Moss con una bóveda de Obsidian
nav: Usar con Obsidian
group: Tus archivos
en: obsidian
order: 17
description: 'Abre tu bóveda de Obsidian en Moss y las dos apps editan los mismos archivos Markdown. Mira qué funciona, qué no y cómo trabajar con una copia en su lugar.'
---

Moss puede abrir una bóveda de Obsidian donde está. Las dos apps trabajan entonces con los mismos archivos Markdown, así que puedes escribir en cualquiera de ellas. Moss nunca cambia los ajustes de Obsidian.

## Abre tu bóveda

1. Pulsa <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd> en Moss, o haz clic en **Añadir carpeta** arriba en la barra lateral.
2. Elige la carpeta de tu bóveda.

Para trabajar con una copia y dejar la bóveda como está, elige **Archivo › Importar desde otra app…**, luego Obsidian y luego **Importar una copia**.

## Qué funciona en las dos apps

- **Enlaces:** cambia el nombre de una nota o muévela en Moss y los `[[enlaces]]` a ella se actualizan.
- **Imágenes:** los adjuntos van a la carpeta que configuraste en Obsidian.
- **Front matter:** aparece como propiedades bajo el título.
- **Notas nuevas:** en una bóveda, <kbd>⌘</kbd> <kbd>N</kbd> crea un archivo Markdown.
- **Ecuaciones y diagramas Mermaid:** Moss también los dibuja. Los atajos principales de LaTeX Suite [vienen incluidos](/es/docs/tablas-ecuaciones-codigo/).

Moss solo reescribe las partes de un archivo que cambias. El resto se queda exactamente como estaba.

## Qué muestra Moss como texto sin formato

Moss no conoce toda la sintaxis de Obsidian. `==resaltados==`, `#etiquetas`, `%%comentarios%%` y las notas incrustadas aparecen como texto sin formato. Se quedan en el archivo, así que Obsidian los sigue leyendo. Los plugins de Obsidian no funcionan en Moss.

## Qué añade Moss a la bóveda

Moss guarda sus propios datos, como los elementos fijados y el historial de versiones, en una carpeta oculta `.quiet`. Si sincronizas la bóveda con Git, los archivos que solo pertenecen a un ordenador se quedan fuera.

## ¿Por qué usar las dos?

En Moss tienes tu horario de clases, tus calendarios de Google e iCloud y tus tareas junto a las mismas notas. En el móvil puedes seguir usando Obsidian.
