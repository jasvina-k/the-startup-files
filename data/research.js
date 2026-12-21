/*
  RESEARCH DESK
  Each report: question, summary, dataset (computed live from data/companies.js, or a dossier),
  methodology, findings, limitations, sources, interpretation.
  Counts below were computed from the dataset on 23 Oct 2026. If you add companies,
  the charts update automatically; update the findings text by hand.
*/
window.TSF = window.TSF || {};

TSF.research = [
  {
    id: "four-vehicles", no: "R-01", kind: "Portfolio comparison", accent: "var(--rm)",
    title: "Four vehicles, four theses",
    question: "Do the four Kamath-linked vehicles back the same kinds of companies, or does each have a distinct thesis?",
    summary: "They barely overlap. Rainmatter is a broad, impact-led book where climate now outnumbers fintech. Gruhas leans to consumer brands. NKSquared writes later, larger cheques. WTFund backs deep tech and health at the earliest stage.",
    dataset: "sectorByFund",
    method: "Each company is assigned one unified sector from the fund's own category label, with manual overrides where the label was too broad (for example, food brands Rainmatter files under Health are counted as Consumer). Companies backed by two vehicles count once per vehicle.",
    findings: [
      { label: "verified", text: "Rainmatter lists 161 companies. Climate is its largest group (43), ahead of fintech (38), even though it began as Zerodha's fintech fund." },
      { label: "verified", text: "Consumer is Gruhas's largest group: 12 of 43 companies, about 28%." },
      { label: "verified", text: "WTFund's 26 grantees cluster in AI and deep tech (7) and health (7): together 54% of the programme." },
      { label: "reported", text: "NKSquared's 11 known holdings split evenly between mobility (3) and consumer (3), mostly Series B or later." }
    ],
    limits: "Sector assignment is a judgement call and a different scheme would move some companies. Fund pages may omit exits or quiet investments. NKSquared publishes no portfolio, so its list is incomplete.",
    sources: [["Rainmatter portfolio", "https://rainmatter.com/portfolio"], ["Gruhas portfolio", "https://www.gruhas.com/portfolio-companies"], ["WTFund portfolio", "https://fund.allthingswtf.com/portfolio"], ["NKSquared on Tracxn", "https://tracxn.com/d/private-equity/nksquared-global/__XGjONfnaWucIq3nbizT79-Z2GDfsSaGtyf0pWxetY40"]],
    view: "Read together, the four vehicles look less like one investor and more like a ladder: WTFund at the idea stage, Rainmatter and Gruhas at seed to growth, NKSquared at late stage. The interesting test is how often a company climbs the ladder. So far, the overlap data says rarely."
  },
  {
    id: "overlap", no: "R-02", kind: "Network study", accent: "var(--gr)",
    title: "The eight shared bets",
    question: "Which companies are backed by more than one Kamath-linked vehicle, and what do they have in common?",
    summary: "Only 8 of 233 companies (3.4%) appear under two vehicles. Five are shared by Rainmatter and Gruhas; three involve NKSquared. None involve WTFund.",
    dataset: "overlap",
    method: "Companies were matched by name across the four portfolio lists, with manual checks for naming differences (for example, Ossus Bio and Ossus Biorenewables).",
    findings: [
      { label: "verified", text: "Rainmatter and Gruhas share five companies: Emoha, MProfit, Ossus Bio, Smarter Dharma and SolarSquare." },
      { label: "reported", text: "NKSquared co-invests with Gruhas in House of Rare and PMI Electro Mobility, and with Rainmatter in Biopeak." },
      { label: "analysis", text: "Four of the eight sit in climate or mobility, which fits Rainmatter's stated climate commitment of $200 million through the Rainmatter Foundation." }
    ],
    limits: "Name matching can miss a company listed under a different brand. A shared name does not tell us the size, timing or terms of each vehicle's cheque.",
    sources: [["Rainmatter portfolio", "https://rainmatter.com/portfolio"], ["Gruhas portfolio", "https://www.gruhas.com/portfolio-companies"], ["NKSquared on Tracxn", "https://tracxn.com/d/private-equity/nksquared-global/__XGjONfnaWucIq3nbizT79-Z2GDfsSaGtyf0pWxetY40"]],
    view: "Low overlap suggests the vehicles run separate pipelines rather than one coordinated book. The shared bets are worth watching because a second vehicle joining is a signal of conviction, or of a follow-on need."
  },
  {
    id: "wtfund-cohorts", no: "R-03", kind: "Cohort analysis", accent: "var(--wt)",
    title: "Three cohorts of under-25 founders",
    question: "How has WTFund's selection changed across its three cohorts?",
    summary: "26 grants across three cohorts (9, 9 and 8 companies). Consumer ideas fell from three in the first cohort to none in the third, while health and AI held steady.",
    dataset: "cohorts",
    method: "Cohort membership and descriptions come from WTFund's own portfolio page. Sectors use the same unified scheme as the rest of the site.",
    findings: [
      { label: "verified", text: "Cohort C1/24 had 9 grantees, C2/24 had 9, and C1/25 had 8." },
      { label: "verified", text: "Consumer companies went from 3 in C1/24 (Oh! Nuts, Urban Animal, Pixa AI) to 1 in C2/24 and none in C1/25." },
      { label: "verified", text: "C1/25 is the most technical cohort: 3 health, 3 AI and deep tech, 1 fintech, 1 security." },
      { label: "analysis", text: "WTFund's website now describes the programme in the past tense, which suggests no fourth cohort is planned." }
    ],
    limits: "Three cohorts is a small sample. The shift could reflect who applied rather than a change in selection criteria.",
    sources: [["WTFund portfolio", "https://fund.allthingswtf.com/portfolio"], ["WTFund home", "https://fund.allthingswtf.com/"]],
    view: "The drift toward hardware, health and security suggests the jury came to value defensible technology over brand-led ideas. That is a sensible fit for a grant: ₹20 lakh goes further in a lab than in a marketing budget."
  },
  {
    id: "structures", no: "R-04", kind: "Explainer", accent: "var(--accent)",
    title: "Grant, fund, partnership, family office",
    question: "How do different investment structures support an early-stage business?",
    summary: "The four vehicles use four different structures, and each changes what a founder gives up and what they receive.",
    dataset: "structures",
    method: "Terms come from each vehicle's own public description. Interpretation of trade-offs is analysis.",
    findings: [
      { label: "verified", text: "WTFund gave up to ₹20 lakh with no equity taken." },
      { label: "verified", text: "Rainmatter invests ₹50 lakh to ₹100 crore, does not take board seats and says it does not invest by stage." },
      { label: "reported", text: "NKSquared describes itself as investing from Series A through to pre-IPO." },
      { label: "analysis", text: "Gruhas positions itself as a seed-to-growth partner with an accelerator, so it can stay with a company across rounds." }
    ],
    limits: "Self-descriptions show intent, not practice. Actual terms vary deal by deal and are rarely published.",
    sources: [["Rainmatter", "https://rainmatter.com/"], ["WTFund", "https://fund.allthingswtf.com/"], ["NKSquared on LinkedIn", "https://in.linkedin.com/company/nksquare"], ["Gruhas", "https://www.gruhas.com/"]],
    view: "For a founder, the cheapest money is the grant and the most flexible is a perennial fund with no board seat. For the investor, each structure buys a different thing: goodwill, impact, optionality or ownership."
  },
  {
    id: "money-makers", no: "R-05", kind: "Financials scan", accent: "var(--gr)",
    title: "Who actually makes money?",
    question: "Among the researched companies, which ones report a profit, and how big are they?",
    summary: "Of 32 researched companies with a reported revenue figure, 8 report a full-year profit and one is near breakeven. The profitable ones are mostly older or asset-heavy businesses, plus three small fintech and edtech firms that run lean.",
    dataset: "briefsFinancials",
    method: "Latest full-year revenue and profit or loss as reported in company filings or press reports of filings, collected from the 222 company research files. Years differ by company, so this is a snapshot, not a like-for-like comparison.",
    findings: [
      { label: "reported", text: "Infra.Market is the largest by far, with ₹14,530 crore revenue and a ₹378 crore profit in FY24." },
      { label: "reported", text: "Profitable in their latest year: Infra.Market, House of Rare, Ultrahuman, PMI Electro Mobility, Ditto, BlueStone, Kalvium, Sensibull and, near breakeven, Akshayakalpa. Greenvironment describes itself as operationally profitable but gives no full-year figure." },
      { label: "reported", text: "CRED has the biggest revenue among the loss makers (₹2,735 crore in FY25), with an operating loss of ₹298 crore and a total loss of ₹1,457 crore." },
      { label: "analysis", text: "The Rainmatter fintechs that are profitable (Ditto, Sensibull) are small and commission or subscription led. The large loss makers are consumer platforms still buying growth." }
    ],
    limits: "Profit definitions vary (operating, PAT, EBITDA) and are shown as each source reports them, and years differ. Eight companies in the table report revenue but no profit figure, and most researched companies have no public financials at all.",
    sources: [["CRED FY25, Entrackr", "https://entrackr.com/news/cred-reports-rs-2735-cr-revenue-in-fy25-operating-losses-fall-51-11058243"], ["Ditto financials, Inc42 Datalabs", "https://inc42.com/company/ditto-insurance/financials/"]],
    view: "The profitable names are not the famous ones. If you were ranking these by quality of business rather than brand, a jewellery chain, a construction supplier and a bus maker would sit near the top."
  },
  {
    id: "co-investors", no: "R-06", kind: "Network study", accent: "var(--rm)",
    title: "Who else is on the cap table",
    question: "Which other investors keep turning up next to the Kamath vehicles?",
    summary: "A handful of names recur. Blume Ventures appears in five researched companies, Inflection Point Ventures and Avaana Capital in four each, and Speciale Invest in three, including both space companies.",
    dataset: "coinvestors",
    method: "Lead and named investors in each reported funding round across the 222 company research files were tallied. Only investors appearing in two or more companies are shown. Kamath vehicles themselves are excluded.",
    findings: [
      { label: "reported", text: "Blume Ventures appears in smallcase, Wint Wealth, Ultrahuman, Procol and Rotoris." },
      { label: "reported", text: "Speciale Invest backs both space startups in the set, Agnikul and GalaxEye, plus the AI drug discovery company Peptris. Avaana Capital, a climate fund, appears in Climes, Dharaksha, Terra.do and Wastelink." },
      { label: "reported", text: "Deepinder Goyal, Zomato's founder, invested personally in Ultrahuman and BlueStone." },
      { label: "analysis", text: "The overlap is with early-stage Indian funds rather than global growth funds, which fits Rainmatter's habit of coming in early and staying small." }
    ],
    limits: "Only reported rounds are counted, and many reports name just the lead. Absence from this table does not mean an investor is not on the cap table.",
    sources: [["Wint Wealth Series B, Vertex Ventures", "https://www.vertexventures.sg/news/wint-wealth-secures-rs-250-crore-in-series-b-funding/"]],
    view: "If you want to see Rainmatter's next bet early, watching what Blume and Speciale lead is a decent proxy."
  },
  {
    id: "founding-years", no: "R-07", kind: "Timeline", accent: "var(--wt)",
    title: "Twenty-six years of founding dates",
    question: "When were the researched companies founded, and does the age of a company line up with the vehicle that backs it?",
    summary: "Founding dates run from 1999 (Nazara) to 2025. Three in four Rainmatter companies with a known year were founded between 2015 and 2021. NKSquared's holdings skew older and WTFund's are almost all from 2023 onwards.",
    dataset: "briefsFounded",
    method: "Founding years from company sites and press profiles for the researched companies that have one on record.",
    findings: [
      { label: "reported", text: "Of the six oldest companies, three are NKSquared holdings: Nazara (1999), CtrlS (2007) and BlueStone (2011). Spirit Media (2005) and Hatti Kaapi (2009) are Gruhas companies." },
      { label: "reported", text: "2019 was the busiest single year, with 18 companies founded, among them Jupiter, Ultrahuman, The Whole Truth and Emoha." },
      { label: "analysis", text: "NKSquared buys into established companies, while Rainmatter backs firms in their first few years. That fits the ladder described in R-01." }
    ],
    limits: "Founding dates differ between sources for a few companies (Ditto, Sarla Aviation). The set covers the 156 researched companies with a founding year on record, not the full portfolio of 233.",
    sources: [["Rainmatter portfolio", "https://rainmatter.com/portfolio"]],
    view: "Company age is a quick tell for what kind of investor you are looking at. The family capital goes into businesses that have already survived."
  }
];


TSF.structures = [
  { fund: "WTFund", form: "Grant", cheque: "Up to ₹20 lakh", equity: "None", stage: "Idea to pre-seed", control: "Mentorship, no board role", label: "verified" },
  { fund: "Rainmatter", form: "Perennial fund", cheque: "₹50 lakh to ₹100 crore", equity: "Minority", stage: "Stage-agnostic", control: "No board seats", label: "verified" },
  { fund: "Gruhas", form: "VC and PE partnership", cheque: "Not disclosed", equity: "Minority", stage: "Seed to growth", control: "Accelerator support", label: "reported" },
  { fund: "NKSquared", form: "Investment firm (family capital)", cheque: "Not disclosed", equity: "Minority, primary and secondary", stage: "Series A to pre-IPO", control: "Not disclosed", label: "reported" }
];
