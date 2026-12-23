# Contract Builder

Creates Ortiz&Co. proposals and agreements from a shared clause library, with PDF and Word downloads.

Live app: https://claude.ai/artifact/U7PREztdKVb7FUbah13CFU

## Status

Everything except `logo.png` is here. Without it the app still runs, but contracts show the company name as text where the logo goes.

`index.html` matches the live app except for one thing: the default references (names and phone numbers) are placeholders here. **Do not publish this copy over the live app without putting the real references back.**

| File | What it is | Status |
| --- | --- | --- |
| `index.html` | The whole app: markup, styles and script | Matches the live app, with placeholder references |
| `logo.png` | Company logo used on contracts | **Missing** |
| `brand.css` | The Ortiz&Co. design system applied to the app. Loads after the page's own styles and leaves contract pages alone | Matches the live app |
| `theme.js` | Light/dark switch, and tab scrolling on phones | Matches the live app |
| `ortiz-and-co-logo*.svg` | Header logos from Ortiz-Co/design-system | Matches the live app |
| `fonts.css`, `fonts/` | Inter, Crimson Pro and JetBrains Mono for the app; Carlito, IBM Plex Sans and Source Serif 4 for contracts | Matches the live app |
| `jspdf.umd.min.js` | jsPDF 2.5.1, builds the PDFs | Matches the live app |

SHA-256 of `logo.png` in the live app:

```
9f6cd880db445aa9df19c1d15f8d80227d9bf86c916c98019bddd4dcc9d2e3a3  logo.png
```

## Good to know

- Sign-in, storage and downloads come from Claude's artifact runtime (`window.claude`). Hosting the app elsewhere means replacing them.
- Contracts, clauses, templates, services and company settings live in the artifact's database, not in this repo.
- Pushing here does not update the live app.
- Keep this repo private: `index.html` contains default pricing.
