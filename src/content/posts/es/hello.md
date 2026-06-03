---
title: "Hola, mundo"
date: "2026-05-20"
author: "Djalma Jr."
description: "Una breve entrada de ejemplo que muestra cómo este blog representa el contenido traducido por idioma."
tags: ["astro", "i18n"]
---

> Esta es la única entrada de ejemplo mientras el blog arranca. La misma entrada
> está disponible en inglés, portugués y español — prueba el selector de idioma
> en el encabezado.

## Bienvenido

¡Hola! Esta es una entrada de ejemplo. Su contenido está totalmente traducido
para cada idioma, así que al cambiar de lengua el título, la descripción y el
cuerpo cambian todos juntos — no solo la interfaz alrededor.

## Cómo funciona

Cada entrada vive en una carpeta por idioma en `src/content/posts/<locale>/`. El
segmento de idioma se elimina del slug, así que toda traducción comparte la
misma URL:

- Inglés: `/posts/hello`
- Portugués: `/pt/posts/hello`
- Español: `/es/posts/hello`

Cuando falta la traducción de un idioma, el blog recurre a la versión en inglés
— nada da 404.

## Qué viene después

Hay más entradas en camino — esta solo está aquí para probar el blog.
