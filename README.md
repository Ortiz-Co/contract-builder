# Contract Builder

Creates Ortiz&Co. proposals and agreements from a shared clause library, with PDF and Word downloads.

Live app: https://claude.ai/artifact/U7PREztdKVb7FUbah13CFU

## Branches

- `main` is the original design, which is what the live app uses.
- `redesign` has the December 23, 2026 redesign: Ortiz&Co. branding, dark mode, phone layout, filters, and the reorganized settings and clause library pages. It is not live.

## Files

`index.html` matches the live app except for one thing: the default references (names and phone numbers) are placeholders here. **Do not publish this copy over the live app without putting the real references back.**

| File | What it is |
| --- | --- |
| `index.html` | The whole app: markup, styles and script |
| `logo.png` | Logo on contracts. This is the brand logo added December 23, 2026, not the original file |
| `fonts.css`, `fonts/` | Carlito, IBM Plex Sans and Source Serif 4 |
| `jspdf.umd.min.js` | jsPDF 2.5.1, builds the PDFs |

## Good to know

- Sign-in, storage and downloads come from Claude's artifact runtime (`window.claude`). Hosting the app elsewhere means replacing them.
- Contracts, clauses, templates, services and company settings live in the artifact's database, not in this repo.
- Pushing here does not update the live app.
- Keep this repo private: `index.html` contains default pricing.
