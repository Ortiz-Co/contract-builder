# Contract Builder

Creates Ortiz&Co. proposals and agreements from a shared clause library, with PDF and Word downloads.

`main` is the website on Vercel: the original design, with its own database and Microsoft 365 sign-in. The earlier version inside Claude is separate and the two do not share data: https://claude.ai/artifact/U7PREztdKVb7FUbah13CFU

The `redesign` branch holds the December 23, 2026 redesign of the Claude version. It is not live.

## Set up

1. **Database.** In the Vercel project, open Storage, add Neon (Postgres) and connect it to this project. That fills in `DATABASE_URL`. The tables are created on first use.
2. **Sign-in.** In the Microsoft Entra admin center, register an app for this organization only, with the Web redirect address `https://<your site>/api/auth/callback`, then create a client secret.
3. **Settings.** In Vercel, under Settings, Environment Variables, add:

| Name | Value |
| --- | --- |
| `ENTRA_TENANT_ID` | Directory (tenant) ID, not the domain name |
| `ENTRA_CLIENT_ID` | Application (client) ID |
| `ENTRA_CLIENT_SECRET` | The secret's Value. Mark it Sensitive |
| `ADMIN_EMAILS` | Microsoft sign-in addresses of the people who can edit the clause library and settings, separated by commas |

4. **Redeploy**, sign in as an administrator, open Data and import the data file.

Until every setting is there, the site shows a setup page and nothing else.

## Who can do what

Anyone who can sign in to the organization's Microsoft 365 can create, edit and delete contracts. Administrators can also edit clauses, templates, services, company settings and the sample contracts, import data and download backups. To limit who can sign in, turn on "Assignment required" for the app in Entra.

## Where things are

| Path | What it is |
| --- | --- |
| `index.html` | The app |
| `cloud.js` | Connects the app to this site's database, in place of Claude's `window.claude` |
| `middleware.js` | Blocks every page and file until someone signs in |
| `api/` | Sign-in, reading, saving, import and backup |
| `lib/` | Sessions, database, permission rules and the sign-in screen (`screen.js`) |
| `import/` | The Data page |

- The site is always light, whatever the device is set to. There are no dark styles.
- Search engines are told not to list any page (`X-Robots-Tag` in `vercel.json`, `middleware.js` and `api/auth.js`, plus a tag in each page).
- Never commit a data file or backup: they hold client details. `.gitignore` skips the usual names.
- The references in `index.html` are placeholders. The real ones arrive with the data file, in Company settings.
- Earlier versions of library items and settings, and anything deleted, are kept in the `doc_history` table.
- Changing the client secret signs everyone out. Microsoft secrets expire, so note the date.
