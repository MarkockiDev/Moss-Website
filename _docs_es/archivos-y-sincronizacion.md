---
title: Cómo sincronizar tus notas y hacer copias de seguridad
nav: Archivos, sincronización y copias
group: Tus archivos
en: files-sync-backup
order: 16
description: 'Moss guarda tus notas como archivos en una carpeta del Mac. Mira dónde están, cómo usarlas en dos Mac con iCloud Drive o Git y cómo hacer copias de seguridad.'
---

Tus notas son archivos en una carpeta de tu Mac: `~/Documents/Moss`, salvo que hayas elegido otra. Moss no tiene nube propia. Para usar tus notas en dos Mac, pon esa carpeta en iCloud Drive, Dropbox o Git.

## Qué hay en la carpeta

Cada nota es un archivo con el nombre de su título. Lo que ves en el Finder es lo que ves en la barra lateral.

| Archivo | Qué es |
|---|---|
| `.md` | Una nota Markdown, que se abre con cualquier editor de texto |
| `.xml` | Un documento de Moss, que además puede tener colores, columnas y destacados |
| `.excalidraw` | Una pizarra |
| `.sqlite` | Una base de datos |
| `Tasks.sqlite` | Tus tareas |
| `.assets` | Imágenes y adjuntos (oculta) |
| `.quiet` | Elementos fijados, historial de versiones, papelera y temas (oculta) |

Para ver dónde está la carpeta, abre **Ajustes › Carpetas**.

## ¿Markdown o documento de Moss?

Elige Markdown si quieres abrir la nota en otras apps. Elige un documento de Moss si quieres texto en color, columnas, destacados o portadas. <kbd>⌘</kbd> <kbd>N</kbd> crea el tipo que usaste la última vez, y puedes fijar uno en **Ajustes › Edición**.

## Sincroniza las notas entre dos Mac

1. Sal de Moss.
2. Mueve tu carpeta de notas a iCloud Drive o a la carpeta de otro servicio de sincronización.
3. Abre Moss y añade la carpeta desde su nuevo sitio con <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>O</kbd>.
4. En el otro Mac, espera a que lleguen los archivos y abre la misma carpeta en Moss.

No edites la misma nota en los dos Mac a la vez. Si una nota cambió en otro sitio mientras la tenías abierta, Moss no sobrescribe la versión más reciente.

Así se sincronizan tus notas y tus tareas. Las suscripciones también, porque cada una es un archivo.

## Haz copias de seguridad

Sincronizar no es hacer una copia de seguridad, porque lo que borras también se sincroniza. Time Machine guarda la carpeta siempre que Documentos esté incluido. También puedes copiar la carpeta entera a otro disco. Incluye las carpetas ocultas, porque guardan tus imágenes y el historial de versiones.

## Pásate a un Mac nuevo

1. Sal de Moss en el Mac antiguo.
2. Copia la carpeta de notas entera al mismo sitio del nuevo.
3. [Instala Moss](/es/docs/primeros-pasos/) allí y ábrelo.

## Recupera algo

Moss guarda versiones anteriores de cada nota. Ábrelas desde el menú <kbd>⋯</kbd> de la nota. Las notas eliminadas se quedan en **Ajustes › Papelera** durante 30 días.
