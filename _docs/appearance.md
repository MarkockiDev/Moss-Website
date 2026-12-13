---
title: How to change backgrounds, themes and fonts
nav: Backgrounds, themes and fonts
group: Make it yours
pl: wyglad
order: 19
description: 'Pick one of 34 moving pixel-art backgrounds, switch between light and dark, change the text size or use the OpenDyslexic font in your notes.'
---

Everything about how Moss looks is in **Settings › Appearance**. You can change the background, the colours, the page style, the text size and the font.

![Choosing a pixel-art background in Moss](/Moss-Website/images/moss-scenes.webp)

## Backgrounds

There are 34 pixel-art scenes: landscapes, from a forest clearing to a coral reef, and places, from Kraków to Tokyo and Venice. Pick one under **Scene**. If the movement distracts you, **Wallpaper** holds it still or turns it off.

Each [space](/Moss-Website/docs/folders-and-spaces/) can have its own scene.

## Light and dark

Press <kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>D</kbd> to switch. Moss can also follow your Mac.

## Use the OpenDyslexic font

OpenDyslexic is a typeface made for readers with dyslexia, and it comes with Moss. Choose it as the **Document font** for your notes, as the **Interface font** for the rest of the app, or both.

## Text size

Press <kbd>⌘</kbd> <kbd>+</kbd> and <kbd>⌘</kbd> <kbd>−</kbd> to change the size of the note's text, and <kbd>⌘</kbd> <kbd>0</kbd> to go back. To change it for good, use **Text size** in Settings. You can set the line height and the space between paragraphs there too.

## Page themes

A theme changes the note itself: its fonts, headings, links and quotes. Choose a theme under **Document theme**. Point at one to see it before you pick it.

If you know CSS, click **Edit CSS** to change a theme. The page redraws when you save the file:

```css
.page { font-size: 17px; line-height: 1.6; max-width: 720px; }
h1 { font-weight: 600; margin-top: 32px; }
blockquote { border-left: 3px solid #5f8a3f; }
```

## The page itself

**Floating page** shows the note as a card on the background. Choose **Edge to edge** and the note fills the window. The default page width is on the **Document** tab.
