---
title: Cómo crear una base de datos en tus notas
nav: Bases de datos
group: Escritura
en: databases
order: 12
description: 'Guarda una lista de lecturas, tus fuentes o cualquier cosa con los mismos campos en una base de datos de Moss. Filtra, ordena, agrupa e importa desde un CSV.'
---

Una base de datos es una tabla en la que cada columna tiene un tipo, como una fecha, una casilla, una valoración o una opción de una lista. Úsala para una lista de lecturas, las fuentes de un trabajo de fin de grado o las solicitudes que has enviado.

## Crea una base de datos

- **Sola:** haz clic en el más junto a una carpeta y elige **Base de datos**.
- **En una nota:** escribe `/data` y elige **Base de datos**.
- **Desde una hoja de cálculo:** guárdala como CSV y elige **Importar › Nueva base de datos desde CSV…** en el menú del más. La primera fila se convierte en los nombres de las columnas.

## Añade registros y campos

Haz clic en **Añadir registro** para una fila nueva. Haz clic en el más que hay tras la última columna para un campo nuevo y elige su tipo:

- Texto, número, moneda, progreso
- Selección única o múltiple, persona
- Fecha, casilla, valoración
- Enlace, correo electrónico, teléfono, adjunto
- Fórmula, calculada a partir de otros campos
- Nota, donde cada celda es una página propia

## Encuentra lo que necesitas

Filtra, ordena y agrupa con las herramientas de arriba a la derecha, o usa el menú del encabezado de una columna. Esto cambia lo que ves, no los registros.

## Vincula registros con notas

Un campo **Nota** conecta una fila con una nota de tu biblioteca. Así, una lista de lecturas puede abrir los apuntes de cada libro. Si cambias el nombre de la nota o la mueves, el vínculo sigue funcionando.

## Lleva tus datos a otro sitio

Cada base de datos es un archivo SQLite normal en tu carpeta de notas, así que otros programas pueden abrirlo. También puedes exportarla como CSV o copiarla como tabla Markdown.
