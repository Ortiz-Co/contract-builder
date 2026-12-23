# Contract Builder

Creates Ortiz&Co. proposals and agreements from a shared clause library, with PDF and Word downloads.

Live app: https://claude.ai/artifact/U7PREztdKVb7FUbah13CFU
Source version: `1798057287-5b86`

## Status

`index.html` (the app itself) and `logo.png` have not been added yet. The app does not run from this repo until they are.

| File | What it is | Status |
| --- | --- | --- |
| `index.html` | The whole app: markup, styles and script | **Missing** |
| `logo.png` | Company logo | **Missing** |
| `brand.css` | The Ortiz&Co. design system applied to the app. Loads after the page's own styles and leaves contract pages alone | Matches the live app |
| `ortiz-and-co-logo*.svg` | Header logos from Ortiz-Co/design-system | Matches the live app |
| `fonts.css`, `fonts/` | Inter, Crimson Pro and JetBrains Mono for the app; Carlito, IBM Plex Sans and Source Serif 4 for contracts | Matches the live app |
| `jspdf.umd.min.js` | jsPDF 2.5.1, builds the PDFs | Matches the live app |

SHA-256 of the missing files in the live app:

```
a95413699051795cbb59ee529f4bf30e4e26ab5cdd796dc86a6143be7c7e71de  index.html
9f6cd880db445aa9df19c1d15f8d80227d9bf86c916c98019bddd4dcc9d2e3a3  logo.png
```

## Good to know

- Sign-in, storage and downloads come from Claude's artifact runtime (`window.claude`). Hosting the app elsewhere means replacing them.
- Contracts, clauses, templates, services and company settings live in the artifact's database, not in this repo.
- Pushing here does not update the live app.
- Keep this repo private: `index.html` contains default pricing.
