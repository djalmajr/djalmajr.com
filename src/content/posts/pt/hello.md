---
title: "Olá, mundo"
date: "2026-05-20"
author: "Djalma Jr."
description: "Um pequeno post de exemplo que mostra como este blog exibe o conteúdo traduzido por idioma."
tags: ["astro", "i18n"]
---

> Este é o único post de exemplo enquanto o blog engata. O mesmo post está
> disponível em inglês, português e espanhol — experimente o seletor de idioma
> no cabeçalho.

## Bem-vindo

Olá! Este é um post de exemplo. O conteúdo é totalmente traduzido para cada
idioma, então ao trocar de língua o título, a descrição e o corpo mudam todos
juntos — não só a interface ao redor.

## Como funciona

Cada post vive em uma pasta por idioma em `src/content/posts/<locale>/`. O
segmento de idioma é removido do slug, então toda tradução compartilha a mesma
URL:

- Inglês: `/posts/hello`
- Português: `/pt/posts/hello`
- Espanhol: `/es/posts/hello`

Quando falta a tradução de um idioma, o blog cai na versão em inglês — nada dá 404.

## O que vem a seguir

Mais posts estão a caminho — este aqui é só para testar o blog.
