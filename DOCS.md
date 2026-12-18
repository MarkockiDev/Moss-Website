# The docs and the Q&A

- **Docs:** each guide is one Markdown file in `_docs`. The file name is its address: `_docs/tasks.md` is `/docs/tasks/`.
  `title` is the heading and the name in search results (55 characters at most), `nav` the short name in the sidebar,
  `group` the section it sits in, `order` its place, `description` the line under it in search results (110–165 characters).
  The docs page, the sidebar, Previous and Next, and `sitemap.xml` fill in by themselves.
- **Q&A:** every question is in `_data/qa.yml`. The page and the data search engines read are both made from it.
- **Keep them true.** When something in the app changes (a menu's name, a shortcut, when a reminder comes), change it here too.
- One guide answers one thing people search for. Say the answer in the first two sentences, then the steps.
- Don't rename a file once it's live: links and search results point at its address.
- Links inside start with `/`. Write `{% raw %}` round any `{{ }}`.
- **Polish, Italian, Spanish and French:** `_docs_pl` and `_data/qa_pl.yml` say the same in Polish, at `/pl/docs/` and
  `/pl/qa/`; `_docs_it` and `_data/qa_it.yml` in Italian, `_docs_es` and `_data/qa_es.yml` in Spanish, `_docs_fr` and
  `_data/qa_fr.yml` in French, at `/it/…`, `/es/…` and `/fr/…`. Change all five languages together. `pl:`, `it:`, `es:` and `fr:`
  in an English guide name its translations, `en:` in a translated one names the English. Use the app's own names for buttons
  and menus (`src/l10n/pl.rs`, `it.rs`, `es.rs` and `fr.rs` in the app). The words around the pages (menu, footer, buttons) are in `_data/ui.yml`.
