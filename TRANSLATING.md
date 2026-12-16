# The homepage in other languages

`index.html` is the English page and the source for all the others. `/pl/`, `/es/`, `/ja/` and the rest are
built from it: `_layouts/translated.html` takes `index.html` and swaps each English text for the one in
`_data/i18n/<language>.json`.

- **Changing an English text:** change it in `index.html`, then change the same English text in every
  `_data/i18n/*.json` file and give it a new translation. Until then the other pages show that text in English.
- **The version number and the download links** are not part of any translation. Change them only in `index.html`.
- **Keep `{{` and `{%` out of `index.html`.** The other pages use its text as it is.
- **Adding a language:** copy a folder such as `pl/`, set its two codes, add `_data/i18n/<folder>.json`, then add it to
  the menu, the footer and the `hreflang` links in `index.html`, and to `lang.js`, which picks the language.
- German and Russian are left out on purpose.
