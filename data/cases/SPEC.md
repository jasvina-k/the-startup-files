# Case file spec (one file per case)

Each case is ONE file: `data/cases/<company-id>.js`. It defines a full company dossier and an 8-chapter investigation.
The working example is Case 001: read `data/dossiers/ather-energy.js` (dossier) and `data/investigation.js` (investigation) in full.
Your file must follow the SAME shape and field names exactly, with these differences only:

```js
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["<company-id>"] = {
  // exactly the Ather dossier shape: id, name, tagline, hq, founded, listed (or null), vehicle, accent, updated,
  // sources{key:{title,publisher,url,date,kind:"primary"|"secondary"|"tertiary"}}, company{summary,facts[],model{note,streams[],costs[]}},
  // founders[ {name,role,bio,label,src} ] (1 to 3), origin, timeline[], capital[ {id,date,round,amount,investors[],label,src,note?} ],
  // capitalNote{know,unclear,question}, financials{unit,note,years[ {fy,revenue,loss,expenses,ebitda,ocf,units,label,src} ] (3 to 5 years, oldest first), latestQuarter or null},
  // market{context,contextLabel,peers[] (4 to 5, the company itself first),risks[]}, view{strengths[3],risks[3],questions[3],verdict}, related[]
  // PLUS these three fields, which the engine now reads instead of Ather-specific text:
  originSrc: "<source key backing the origin paragraph>",
  model: undefined, // (no top-level model; keep company.model as in Ather)
};
// In company.model ALSO add: customer: "Who pays, in a few words", customerLabel: "reported"|"verified"|"analysis", customerSrc: "<key or null>"
// In financials, a year's `loss` is a POSITIVE number for a loss. For a PROFIT year set loss: null and add profit: <positive number>.
//   expenses, ebitda, ocf may be null when not disclosed. revenue must be a number (₹ crore). Use null, never a guess.

TSF.caseList.push({
  id: "case-0NN",            // given to you
  caseNo: "Case 0NN",
  slug: "<url-slug-of-title>", // e.g. "the-rewards-club"; lowercase, hyphens, must NOT equal any chapter slug
  dossier: "<company-id>",
  title: "The Rewards Club",  // short case title that does NOT name the company
  dek: "One or two sentences, like Ather's, that hint at the story without naming the company.",
  teaser: "A 1 to 2 sentence hint for the case picker. No company name, no founder names, no brand names.",
  sector: "Fintech", fund: "Rainmatter" | "Gruhas" | "NKSquared" | "WTFund",
  difficulty: "Starter" | "Intermediate" | "Advanced",
  chapters: [ /* EXACTLY the 8 chapters of data/investigation.js, same n, slug, type, question keys and counts:
     1 identify: clues[6 {k,v,label,src}], question, options[4], answer, points 100, explain
     2 founders: originQ{question,options[4],answer,points 50,explain,src}, orderQ{question, items[5 {id,text,date "YYYY-MM",src}], points 100}
     3 money: orderQ{question, ids[5 capital ids in your dossier], points 120}, matchQ{question, pairs[3 {round: capital id, answer}], choices[4], points 30},
               sleuthQ{question, options[4 {text,label}] exactly one with label "estimated" or the odd one out, answer, points 80, explain, src},
               gapQ{question, options[4], answer, points 60, explain}
     4 model: customerQ{question,options[4],answer,points 40,explain}, classifyQ{question, items[5 {text, answer:"verified"|"reported"|"analysis", src?}], choices:["verified","reported","analysis"], points 20},
              driversQ{question, options[4], correct:[2 indexes], points 60, explain}
     5 financials: growthQ{question, options[4], answer, points 60, explain}, reasonQ{question, options[5 {text,good}] EXACTLY 3 good, points 30, bonus 40, explain},
              cashQ{question, options[4 {text, score 0|1|2, note}] exactly one score 2, points 40}
     6 market: compareQ{question,options[4],answer,points 60,label,explain}, tensionQ{question,options[4],answer,points 60,explain,src?}
     7 thesis: positions[3 same as Ather], minChars 120, evidenceWords[10+ lowercase stems relevant to THIS company], riskWords[8+], points 60, bonus 60,
              brief: [4 {big:"₹3,671.76 cr", text:"FY26 revenue from operations", label, src, neg?:true}]   // the 4 headline figures shown above the thesis box
     8 briefing: { n: 8, slug: "briefing", type: "briefing", title: "The Final Briefing", accent: "#a8842f" } */ ],
  badges: [ /* the same 6 ids and glyphs as Ather: investigator, money, numbers, sleuth, mapper, diligence; you may reword name/desc */ ]
});
```

Rules
- Every fact needs `label` and a `src` that exists in this dossier's `sources`. Labels: verified (company filing, annual report, the company's own site, a fund's own page), reported (press, databases), estimated (the source says it is an estimate), analysis (our interpretation; no src needed), nd (not disclosed).
- Every number must come from a page you actually opened. Never invent figures, dates, quotes or investors. Prefer annual reports, prospectuses (DRHP/RHP), stock exchange filings, Entrackr/Inc42/ET/Mint/Moneycontrol reports of MCA filings.
- Questions must be answerable from the clues, the dossier panels or the chapter text, and each `explain` must say why. Order puzzles: items must have distinct dates.
- No em dashes or en dashes anywhere. Plain English. ₹ for rupees, figures in ₹ crore.
- Validate with: `node data/cases/validate.js data/cases/<company-id>.js` and fix every error it prints.
