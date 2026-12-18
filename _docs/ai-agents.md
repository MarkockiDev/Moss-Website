---
title: How to use Claude Code or Codex with your notes
nav: Claude Code and Codex
group: Make it yours
pl: agenci-ai
it: agenti-ai
es: agentes-ia
fr: agents-ia
order: 21
description: 'Let an AI agent such as Claude Code or Codex read, search and write your notes on your Mac with the moss command. Set it up in Moss’s Settings.'
---

Moss comes with a command-line tool called `moss`. With it, an AI agent on your Mac, such as Claude Code or Codex, can read, search and write your notes. It's optional, and nothing is set up unless you do it.

## Set it up

1. Open **Settings › Agent** in Moss.
2. Click **Install Command**. This puts `moss` in `~/.local/bin` and doesn't need your password.
3. Install the skill, which teaches your agent how to use the command. The same page has a line to paste to your agent.

Then ask your agent something like "What's left to do in my Calculus notes?"

## Try the command yourself

```sh
moss ls                  # the folders you have open
moss find derivative     # notes that contain a word
moss read "Calculus/Lecture 9"
```

Run `moss help` for the rest.

## What the agent can do

It can find and read notes, write new ones, change a section, collect to-dos, fill in databases and answer comments. When it replaces text, Moss keeps the old version. If you changed the note in the meantime, it won't overwrite your change.

## Is my text sent to an AI company?

Moss itself has no AI in it and sends your notes to nobody. If you use an agent, the notes it reads go to the company that runs it, under that company's terms. Point it only at notes you're happy to share.
