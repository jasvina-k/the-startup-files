# Funding tracker

A background agent that watches Indian startup news every morning, finds new funding rounds at the 222 companies The Startup Files follows, and proposes them for a person to approve. Nothing reaches the site without that approval.

## What it does

```
feeds (Inc42, YourStory, ET Tech, Google News)
   │  about 180 to 450 headlines a day
   ▼
match: a followed company's name + money words, minus known noise
   │  usually 0 to 5 a day
   ▼
read the article  ──►  Claude extracts the round into a fixed JSON schema
   │                   (or free keyword rules when there is no API key)
   ▼
checks the model is not trusted with:
   evidence quote really appears in the article, amount appears,
   date is valid, round is not already in the company file
   ▼
db/tracker/pending/<id>.json  ──►  person approves or rejects
   ▼
db/companies/<company>.json gets the round, the milestone and the source,
then tools/check.js runs; if it fails, the change is rolled back
```

Every day at 8 AM IST a GitHub Action runs it and opens a pull request. Merging the pull request is the approval.

## Files

| File | Job |
| --- | --- |
| `config.json` | Feeds, name aliases, names too generic to match alone, noise words, skipped publishers |
| `lib.mjs` | Company list (read from `data/companies.js` and `db/companies/`), feed reading, matching, article text |
| `extract.mjs` | The Claude call, the free rules fallback, the checks, the auto-approve rule, the proposal format |
| `run.mjs` | One run, start to finish. Writes proposals, `seen.json` and `runs.json` in `db/tracker/` |
| `review.mjs` | The human step: `list`, `show`, `approve`, `reject`, `approve-checked`, `report` |
| `../../.github/workflows/funding-tracker.yml` | The daily schedule and the pull request |

## Running it

```
cd tools/tracker
npm install
node run.mjs                 # auto: Claude if credentials exist, rules otherwise
node run.mjs --mode rules    # free, no API calls
node run.mjs --dry           # write nothing
node review.mjs list
node review.mjs approve <id>
```

Claude credentials: `ant auth login` on your own machine, or set `ANTHROPIC_API_KEY`. In GitHub, add `ANTHROPIC_API_KEY` as a repository secret. Without it the Action still runs in rules mode.

## Choices and trade-offs

**A workflow with one model step, not an open-ended agent.** The steps are known in advance (fetch, filter, read, extract, check, propose), so code controls the order and the model does the one thing code is bad at: reading an article and deciding whether it reports a real round for this exact company. That keeps runs cheap, predictable and easy to debug.

**Cheap filters before the model.** The first test run, with only "name + funding word" matching, pulled 442 headlines, matched 32 and proposed 12 rounds. All 12 were wrong: "Jupiter woman raises concerns after voting machine...", "Adesanya's 5-fight losing streak raises retirement questions", "Citigroup upgrades PPG Indus... raises price target to $140". Three fixes took it to 1 match out of 181 headlines with nothing false proposed:
- money words must sit near an amount or a round name ("raises $8 million", "Series A"), not just "raises"
- a noise list drops headlines about price targets, losing streaks, IPOs and acquisitions
- names that are ordinary words (Jupiter, Streak, Indus, Strata, The Bridge, Even, Fold and others) only match when a founder's surname is also in the text

The filters cut what the model has to read by about 95%, which is most of the cost. They are tuned to miss little rather than to be exact, because the model and the person after it catch the rest.

**Structured outputs, then checks the model never does.** Claude fills a strict JSON schema, so the code never parses free text. But a well-formed answer can still be wrong, so code verifies it: the quoted sentence must appear word for word in the article, the amount's digits must appear, and a round already in the company file (same round and amount, or same round and month) is flagged as a likely duplicate. This catches the two failures that matter for a research site: invented facts and double counting.

**Human approval by default, narrow auto-approval.** `approve-checked` applies a proposal only when it came from the model, the full article was read, confidence is high, every check passed, there is no possible duplicate and both amount and date are stated. Everything else waits for a person. Rules mode is never auto-approved. Each approval reruns the site's own data checker and rolls back the edit if it fails.

**Labelled "reported", never "verified".** A news report of a round is not a filing. The site's label system already separates the two, so tracker entries start as "reported" until someone checks a regulatory filing.

**Free fallback.** The site runs on free tiers. Without an API key the tracker still runs with keyword rules and surfaces leads for a person to check, so the pipeline never depends on paying.

**Model choice.** Default is `claude-opus-5-5` at low effort. Set `TRACKER_MODEL=claude-haiku-5-5` for about 40 times less cost. At about 5 articles a day (12,000 characters each), the rough monthly cost is about $5 on Opus 5.5 and about $0.15 on Haiku 5.5. The right choice is an accuracy question: run both on the same month of articles and compare before switching.

## Known limits

- Google News links are script redirects, so for those results the model sees only the headline. Such proposals are never auto-approved.
- Google News rate limits back-to-back runs (HTTP 429). The tracker waits and retries, and the daily schedule is far below the limit.
- Debt rounds and term loans are filtered out as noise for now. If the site starts covering venture debt, remove "term loan" from `noiseWords`.
- Coverage is limited to what the four feeds report. Small seed rounds that only appear on LinkedIn will be missed.
