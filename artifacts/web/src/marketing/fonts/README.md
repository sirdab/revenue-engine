# Fonts on the marketing pages

Self-hosted so the public pages make no third-party request. All are under the
SIL Open Font License 1.1; the notices are in `licenses/`. The files are the
unmodified WOFF2 subsets published by [Fontsource](https://fontsource.org)
(version 5.2.8 of the Albert Sans and Almarai packages, 5.3.0 of Geist Mono).

| File | Family | Used for | Package |
|---|---|---|---|
| `albert-sans-latin-wght-normal.woff2` | Albert Sans (variable, 100–900) | All Latin text: headlines (300), body (400), labels (500) | `@fontsource-variable/albert-sans` |
| `geist-mono-latin-wght-normal.woff2` | Geist Mono (variable) | IDs, code, keyboard keys | `@fontsource-variable/geist-mono` |
| `almarai-arabic-{400,700}-normal.woff2` | Almarai | All Arabic text: body and UI (400) and headlines (700). The family has no 500 or 600, so those resolve to 400 and 700 | `@fontsource/almarai` |

Albert Sans and Almarai are Sirdab's brand typefaces. The brand has no
monospace face, so Geist Mono stays.

The Arabic faces are declared with an Arabic `unicode-range`, so an English
page never downloads them. To update a font, replace the file with the same
subset from a newer package version and keep its licence file in step.
