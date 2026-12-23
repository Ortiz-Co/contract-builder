# Contract Builder

Creates Ortiz&Co. proposals and agreements from a shared clause library, with PDF and Word downloads.

Live app: https://claude.ai/artifact/U7PREztdKVb7FUbah13CFU

## Status

`index.html` matches the live app except for one thing: the default references (names and phone numbers) are placeholders here. **Do not publish this copy over the live app without putting the real references back.**

| File | What it is | Status |
| --- | --- | --- |
| `index.html` | The whole app: markup, styles and script | Matches the live app, with placeholder references |
| `logo.png` | Logo on contracts, made from `ortiz-and-co-stacked-black.svg` in Ortiz-Co/design-system | Matches the live app |
| `brand.css` | The Ortiz&Co. design system applied to the app. Loads after the page's own styles and leaves contract pages alone | Matches the live app |
| `theme.js` | Light/dark switch, and tab scrolling on phones | Matches the live app |
| `ortiz-and-co-logo*.svg` | Header logos from Ortiz-Co/design-system | Matches the live app |
| `fonts.css`, `fonts/` | Inter, Crimson Pro and JetBrains Mono for the app; Carlito, IBM Plex Sans and Source Serif 4 for contracts | Matches the live app |
| `jspdf.umd.min.js` | jsPDF 2.5.1, builds the PDFs | Matches the live app |

## Good to know

- Sign-in, storage and downloads come from Claude's artifact runtime (`window.claude`). Hosting the app elsewhere means replacing them.
- Contracts, clauses, templates, services and company settings live in the artifact's database, not in this repo.
- Pushing here does not update the live app.
- Keep this repo private: `index.html` contains default pricing.
