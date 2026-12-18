---
title: Cómo usar Claude Code o Codex con tus notas
nav: Claude Code y Codex
group: A tu manera
en: ai-agents
order: 21
description: 'Deja que un agente de IA como Claude Code o Codex lea, busque y escriba tus notas en el Mac con el comando moss. Se configura en los Ajustes de Moss.'
---

Moss incluye una herramienta de línea de comandos llamada `moss`. Con ella, un agente de IA en tu Mac, como Claude Code o Codex, puede leer, buscar y escribir tus notas. Es opcional y no se configura nada a menos que lo hagas tú.

## Configúralo

1. Abre **Ajustes › Agentes** en Moss.
2. Haz clic en **Instalar comando**. Esto pone `moss` en `~/.local/bin` y no pide tu contraseña.
3. Instala la skill, que enseña a tu agente a usar el comando. En la misma página hay una línea para pegarle a tu agente.

Luego pregúntale algo como «¿Qué me queda por hacer en mis apuntes de Cálculo?».

## Prueba el comando tú mismo

```sh
moss ls                  # las carpetas que tienes abiertas
moss find derivada       # las notas que contienen una palabra
moss read "Cálculo/Clase 9"
```

Ejecuta `moss help` para ver el resto.

## Qué puede hacer el agente

Puede encontrar y leer notas, escribir notas nuevas, cambiar una sección, reunir tareas pendientes, rellenar bases de datos y responder comentarios. Cuando sustituye texto, Moss guarda la versión anterior. Si cambiaste la nota mientras tanto, no sobrescribe tu cambio.

## ¿Se envía mi texto a una empresa de IA?

Moss no lleva IA y no envía tus notas a nadie. Si usas un agente, las notas que lee van a la empresa que lo gestiona, según sus condiciones. Dale acceso solo a las notas que no te importe compartir.
