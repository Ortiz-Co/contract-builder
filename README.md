# Contract Builder

Creates Ortiz&Co. proposals and agreements from a shared clause library, with PDF and Word downloads.

Live app: https://claude.ai/artifact/U7PREztdKVb7FUbah13CFU
Source version: `1796938563-0bcc`

## Status

`index.html` (the app itself) and `logo.png` have not been added yet. The app does not run from this repo until they are.

| File | What it is | Status |
| --- | --- | --- |
| `index.html` | The whole app: markup, styles and script | **Missing** |
| `logo.png` | Company logo | **Missing** |
| `fonts.css`, `fonts/` | Carlito, IBM Plex Sans, Source Serif 4 | Matches the live app |
| `jspdf.umd.min.js` | jsPDF 2.5.1, builds the PDFs | Matches the live app |

SHA-256 of the missing files in the live app:

```
5ea43f5afb0032a1a705d0809ae0a39b78f1668c2608268148c4e9319966a4a9  index.html
9f6cd880db445aa9df19c1d15f8d80227d9bf86c916c98019bddd4dcc9d2e3a3  logo.png
```

## Good to know

- Sign-in, storage and downloads come from Claude's artifact runtime (`window.claude`). Hosting the app elsewhere means replacing them.
- Contracts, clauses, templates, services and company settings live in the artifact's database, not in this repo.
- Pushing here does not update the live app.
- Keep this repo private: `index.html` contains default pricing.
