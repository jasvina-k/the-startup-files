# The Startup Files

An interactive investigation and research portfolio covering companies backed by Rainmatter, Gruhas, NKSquared and WTFund.

## Open it

Double-click `index.html`. No install, no server. Game progress saves in the browser you use.

## How it is organised

Data and design are separate. You only need to edit files in `data/` to add research.

| File | What it holds |
|---|---|
| `data/config.js` | Your name, tagline, links to Substack and X posts, fund source pages |
| `data/companies.js` | Every portfolio company, one row per fund. Plus founding year, stage and latest round where known |
| `data/dossiers/ather-energy.js` | The full Ather Energy dossier: facts, founders, timeline, funding, financials, market, view, sources |
| `data/investigation.js` | The 8-chapter game: questions, answers, points, badges |
| `data/research.js` | Research Desk reports |
| `css/styles.css` | All visual design |
| `js/` | The engine: router, game, directory, dossier and research views |

## Common tasks

**Add your name and published writing.** Edit `data/config.js`: set `author`, and add items to `publications`:

```js
publications: [
  { title: "Why Ather's cash flow turned", platform: "Substack", url: "https://...", date: "2026-10-01" }
]
```

The "Published writing" section on the Research Desk appears once the list has an entry.

**Add a company.** Add a row to the right fund list in `data/companies.js`:

```js
["Company Name", "Fund's own category", "Short description", "Round or cohort", "", "Unified sector"]
```

Companies with the same name (or the same 5th-column key) across funds merge automatically.

**Add a full dossier.** Copy `data/dossiers/ather-energy.js`, rename it to the company's id (lowercase, hyphens, for example `solarsquare.js`), fill it in, and add a `<script>` line for it in `index.html` next to the Ather one. Then set `status: "researched", financials: true` for that id in `TSF.companyFacts` in `data/companies.js`.

## Evidence rules

Every fact carries one label:

- `verified`: a primary source (company filing, the fund's own page)
- `reported`: a press or database report
- `estimated`: described by the source as an estimate, or derived by a stated method
- `analysis`: our interpretation
- `nd`: not disclosed

Never enter a figure without a source id. If a number cannot be sourced, use `nd`.

## Data as of

Portfolio lists checked 23 October 2026. Ather Energy financials through Q1 FY27.
