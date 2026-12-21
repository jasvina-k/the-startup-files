# The database

Each company's research lives in its own file: `db/companies/<id>.json`. The id is the company's URL slug (`/companies/<id>`).
These files are the source of truth. `node build.js` turns them into what the browser loads (`data/gen/`, never edit that by hand).

Fund membership (which fund backs which company) is still in `data/companies.js`. Investigation cases stay in `data/cases/` (see `data/cases/SPEC.md`).

## A company file

```json
{
  "founded": 2018,                       // year, or null
  "hq": "Bengaluru",
  "founders": [{ "name": "…", "role": "…" }],
  "summary": "One or two plain sentences. Optional: the page falls back to the fund's description.",
  "milestones": [{ "date": "2020-12", "text": "…", "src": "<source key>", "label": "reported" }],
  "funding":    [{ "date": "2025-06", "round": "Series G", "amount": "$72 million", "lead": ["GIC"], "src": "<source key>", "label": "reported" }],
  "kamath": { "text": "How the Kamath-linked vehicle is involved.", "src": "<source key>", "label": "verified" },
  "financials": { "fy": "FY25", "revenue": "₹2,735 crore", "profit": "Loss of ₹298 crore", "src": "<source key>", "label": "reported" },
  "view": "Our interpretation, labelled analysis on the page.",
  "sources": { "<source key>": { "title": "…", "publisher": "…", "url": "https://…", "date": "2026-01-15" } }
}
```

Rules, checked by `node tools/check.js` (the build stops if any fail):
- Every `src` must be a key in that file's `sources`, and every source needs an http(s) url.
- Dates are `YYYY`, `YYYY-MM`, `YYYY-MM-DD`, or a financial year like `FY25`.
- Labels are verified, reported, estimated, analysis or nd.
- No em or en dashes.

## Adding a funding round (what the tracker will do)

1. Add the round to `funding` and its article to `sources` in that company's file.
2. Run `node build.js`. The check runs first.
3. Deploy.
