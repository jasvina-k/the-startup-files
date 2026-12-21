/*
  CASE 007: The Whole Truth (dossier + investigation)
  Every fact carries a label and a source id.
  Labels: verified | reported | estimated | analysis | nd (not disclosed)
  Figures in ₹ crore unless stated. Indian financial year: FY25 = April 2024 to March 2025.
*/
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["the-whole-truth"] = {
  id: "the-whole-truth",
  name: "The Whole Truth",
  tagline: "A packaged food brand that bets honest labels can beat big FMCG at its own game.",
  hq: "Mumbai, Maharashtra",
  founded: 2019,
  listed: null,
  vehicle: "Rainmatter (Rainmatter Health) / Nithin Kamath",
  accent: "#b5652b",
  updated: "2026-12-02",
  originSrc: "site",

  sources: {
    site: { title: "About us", publisher: "The Whole Truth (Fitshit Health Solutions)", url: "https://thewholetruthfoods.com/pages/about-us", date: "2026", kind: "primary" },
    z47d: { title: "Z47-backed The Whole Truth raises $51 million in Series D funding", publisher: "Z47", url: "https://www.z47.com/news/z47-backs-whole-truth-raises-51m-series-d-funding", date: "2026-02-04", kind: "primary" },
    z47pod: { title: "Podcast: The Whole Truth, and nothing else", publisher: "Z47 (formerly Matrix Partners India)", url: "https://z47.com/podcast/the-whole-truth-and-nothing-else", date: "2020", kind: "primary" },
    inc42a21: { title: "Clean food label The Whole Truth raises $6 Mn Series A led by Sequoia Capital", publisher: "Inc42", url: "https://inc42.com/buzz/clean-food-label-the-whole-truth-raises-6-mn-series-a-led-by-sequoia-capital", date: "2021-07-28", kind: "secondary" },
    inc42b22: { title: "The Whole Truth bags $11 Mn funding from Sequoia Capital, others", publisher: "Inc42", url: "https://inc42.com/buzz/the-whole-truth-bags-11-mn-funding-from-sequoia-capital-others", date: "2022-12-29", kind: "secondary" },
    inc42b23: { title: "Sequoia-backed The Whole Truth secures $15 Mn funding", publisher: "Inc42", url: "https://inc42.com/buzz/sequoia-backed-the-whole-truth-secures-15-mn-funding", date: "2023-01-09", kind: "secondary" },
    inc42c25: { title: "D2C startup The Whole Truth bags $15 Mn to expand into new categories", publisher: "Inc42", url: "https://inc42.com/buzz/d2c-startup-the-whole-truth-bags-15-mn-to-expand-into-new-categories", date: "2025-02-20", kind: "secondary" },
    isn25: { title: "Mumbai-based health food brand The Whole Truth raises USD 15 million in a Series C round", publisher: "Indian Startup News", url: "https://indianstartupnews.com/funding/mumbai-based-health-food-brand-the-whole-truth-raises-usd-15-million-in-a-series-c-round-8743025", date: "2025-02-21", kind: "secondary" },
    outlook25: { title: "The Whole Truth (TWT) secures $15M in Series C funding", publisher: "Outlook Business", url: "https://www.outlookbusiness.com/news/the-whole-truth-twt-secures-15m-in-series-c-funding", date: "2025-02-20", kind: "secondary" },
    irsd: { title: "The Whole Truth eyes ₹304 crore funding, valuation tops ₹3,600 crore", publisher: "Indian Retailer", url: "https://www.indianretailer.com/news/funding-alert-whole-truth-eyes-rs-304-cr-funding-valuation-tops-rs-3600-cr", date: "2026-01-20", kind: "secondary" },
    entfy25: { title: "The Whole Truth records 3.3x revenue growth to ₹216 crore in FY25", publisher: "Entrackr", url: "https://entrackr.com/fintrackr/the-whole-truth-records-33x-revenue-growth-to-rs-216-cr-in-fy25-11032738", date: "2026-01-27", kind: "secondary" },
    spfy25: { title: "The Whole Truth Foods crosses ₹200 crore revenue mark in FY25", publisher: "Startuppedia", url: "https://startuppedia.in/trending/startup-news/founded-by-a-former-unilever-executive-and-iim-lucknow-alumnus-the-whole-truth-foods-crosses-rs-200-cr-revenue-mark-in-fy25-11125477", date: "2026-02-19", kind: "secondary" },
    entd: { title: "The Whole Truth raises $51 Mn in Series D funding", publisher: "Entrackr", url: "https://entrackr.com/news/the-whole-truth-raises-51-mn-in-series-d-funding-11074658", date: "2026-02-04", kind: "secondary" },
    entd2: { title: "Clean-label food startup The Whole Truth secures USD 51 Mn funding", publisher: "Entrepreneur India", url: "https://india.entrepreneur.com/news-and-trends/clean-label-food-startup-the-whole-truth-secures-usd-51-mn/502423", date: "2026-02-04", kind: "secondary" },
    entscr: { title: "When trust faces scrutiny: The Whole Truth's clean labels put to the test", publisher: "Entrepreneur India", url: "https://india.entrepreneur.com/business-news/when-trust-faces-scrutiny-the-whole-truths-clean-labels-put-to-the-test", date: "2026-05-18", kind: "secondary" },
    entitc: { title: "ITC buys remaining Yoga Bar stake for INR 645 crore", publisher: "Entrepreneur India", url: "https://india.entrepreneur.com/business-news/itc-buys-remaining-yoga-bar-stake-for-inr-645-cr", date: "2026-09-30", kind: "secondary" },
    amazon: { title: "Know how Shashank Mehta is rebuilding trust in packaged food", publisher: "About Amazon India", url: "https://www.aboutamazon.in/news/amazon-india-news/know-how-shashank-mehta-is-rebuilding-trust-in-packaged-food", date: "2022-10-22", kind: "secondary" },
    mu: { title: "The whole truth behind your favourite clean label food brand's founding story", publisher: "Masters' Union", url: "https://mastersunion.org/blog/the-whole-truth-behind-your-favorite-clean-label-food-brands-founding-story", date: "2025-02-14", kind: "secondary" },
    inc42fin: { title: "The Whole Truth: financials", publisher: "Inc42 company database", url: "https://inc42.com/company/the-whole-truth/financials/", date: "2026", kind: "tertiary" }
  },

  company: {
    summary: "The Whole Truth makes clean-label packaged foods such as protein bars, protein powders, muesli, nut spreads and dark cocoa bars, and prints every ingredient on the front of the pack. It sells mainly through its own website, plus online marketplaces and some offline retail. The operating company is Fitshit Health Solutions Pvt Ltd.",
    facts: [
      { k: "What it sells", v: "Protein powders, protein and energy bars, muesli, nut spreads and dark cocoa bars", label: "verified", src: "site" },
      { k: "Whom it serves", v: "Health-minded shoppers buying online; the company said 80 to 85% of sales came from its own website in early 2025", label: "reported", src: "isn25" },
      { k: "Problem it set out to solve", v: "Food labels that are hard to read and 'guilt-free' snacks whose ingredients do not add up", label: "verified", src: "site" },
      { k: "Signature move", v: "Lists every ingredient on the front of the pack", label: "reported", src: "amazon" },
      { k: "Manufacturing", v: "Runs an in-house bean-to-bar chocolate factory and is expanding in-house manufacturing", label: "reported", src: "inc42b23" }
    ],
    model: {
      note: "Product sales are the only disclosed revenue line. The split between the website, marketplaces, quick commerce and offline shelves is company-claimed or not disclosed.",
      customer: "Individual shoppers, mostly buying on its website",
      customerLabel: "reported",
      customerSrc: "isn25",
      streams: [
        { name: "Own website (D2C)", detail: "Company said 80 to 85% of sales came from its site, with subscription options", label: "reported", src: "isn25" },
        { name: "Online marketplaces", detail: "Sold on ecommerce platforms alongside its site", label: "reported", src: "inc42b22" },
        { name: "Offline retail", detail: "Offline presence in 10 cities by January 2023", label: "reported", src: "inc42b23" },
        { name: "New categories", detail: "Protein powders and more launches promised after the Series D", label: "analysis" }
      ],
      costs: [
        { name: "Ingredients and materials", detail: "Cost of materials ₹131 crore in FY25, 53% of total expenses", label: "reported", src: "entfy25" },
        { name: "Advertising and marketing", detail: "₹41 crore in FY25, more than doubled, 16.5% of expenses", label: "reported", src: "entfy25" },
        { name: "Employees", detail: "₹29.65 crore in FY25, up from ₹14.41 crore", label: "reported", src: "spfy25" },
        { name: "Marketplace fees and transport", detail: "About ₹9 crore each in FY25", label: "reported", src: "entfy25" }
      ]
    }
  },

  founders: [
    { name: "Shashank Mehta", role: "Founder and CEO", bio: "Former Unilever executive and IIM Lucknow alumnus. Began his own fitness journey at over 100 kg, lost 40 kg and writes the free fitness blog FITSHIT, from which the company grew.", label: "reported", src: "spfy25" }
  ],
  origin: "Shashank Mehta spent years asking why food labels were so hard to read and fact-checking nutrition claims on his free blog, FITSHIT. With a few like-minded people he set out to make food so clean it could declare every ingredient upfront. Matrix Partners India (now Z47) backed the idea before there was a product. The brand launched as And Nothing Else and was renamed The Whole Truth in the early weeks of the 2020 lockdown.",

  timeline: [
    { date: "2019", title: "Company founded", detail: "Started by former Unilever marketer Shashank Mehta, first under the brand name And Nothing Else.", label: "reported", src: "inc42b22" },
    { date: "2020", title: "Renamed The Whole Truth", detail: "Brand renamed in the early weeks of the pandemic lockdown; sold over 3 lakh bars in its first 9 months.", label: "reported", src: "z47pod" },
    { date: "2021-07", title: "Series A of $6M", detail: "Led by Sequoia Capital India. Company claimed 12x growth in 18 months and half of sales from its own site.", label: "reported", src: "inc42a21" },
    { date: "2022-12", title: "₹90.2 crore allotted", detail: "Sequoia (₹64.84 crore) and Matrix (₹25.37 crore) put in fresh money, part of the Series B.", label: "reported", src: "inc42b22" },
    { date: "2023-01", title: "Series B of about $15M", detail: "Led by Sequoia Capital India. Offline in 10 cities, with its own bean-to-bar chocolate factory.", label: "reported", src: "inc42b23" },
    { date: "2025-02", title: "Series C of $15M", detail: "Led by European investment firm Sofina, with Z47, Peak XV Partners and Sauce.vc.", label: "reported", src: "inc42c25" },
    { date: "2026-01", title: "FY25 numbers filed", detail: "Revenue from operations ₹216 crore, up 232%; loss ₹28 crore, up 17%.", label: "reported", src: "entfy25" },
    { date: "2026-02", title: "Series D of about $51M", detail: "Led by Sofina and Sauce.vc, with Peak XV, Rainmatter Health and AYRA Ventures. Pitched as the start of an IPO journey.", label: "verified", src: "z47d" },
    { date: "2026-05", title: "Label claims under scrutiny", detail: "FSSAI reportedly issued a show-cause notice over 'no added sugar' on date-sweetened chocolates; the label now says 'sweetened with dates'.", label: "reported", src: "entscr" }
  ],

  capital: [
    { id: "rseed", date: "2019", round: "Pre-seed and early angels", amount: "$1.5M (total before Series A)", investors: ["Matrix Partners India (now Z47)", "Sauce.vc", "Angels incl. Nithin Kamath, Sriharsha Majety, Jaydeep Burman"], label: "reported", src: "inc42a21", note: "Inc42 says $1.5M was raised before the Series A and lists Kamath as an existing angel by July 2021. Z47 says Matrix invested pre-product, pre-launch. The exact date and split of this early money are not disclosed; 2019 is the founding year." },
    { id: "ra", date: "2021-07", round: "Series A", amount: "$6M", investors: ["Sequoia Capital India (lead)", "Matrix Partners India", "Sauce.vc", "Kalyan Krishnamurthy", "Sujeet Kumar", "Ashneer Grover", "Shashvat Nakrani"], label: "reported", src: "inc42a21" },
    { id: "rb", date: "2023-01", round: "Series B", amount: "About $15M", investors: ["Sequoia Capital India (lead)", "Matrix Partners India", "Sauce.vc", "Angels Nithin Kamath, Sriharsha Majety, Jaydeep Burman"], label: "reported", src: "inc42b23", note: "Filings reported in December 2022 showed ₹90.2 crore ($11M) allotted to Sequoia and Matrix as part of this round." },
    { id: "rc", date: "2025-02", round: "Series C", amount: "$15M (about ₹129 cr)", investors: ["Sofina (lead)", "Z47", "Peak XV Partners", "Sauce.vc"], label: "reported", src: "inc42c25", note: "Indian Retailer put the Series C post-money valuation at ₹2,135 crore ($254M)." },
    { id: "rd", date: "2026-02", round: "Series D", amount: "About $51M (primary and secondary)", investors: ["Sofina (co-lead)", "Sauce.vc (co-lead)", "Peak XV Partners", "Rainmatter Health", "AYRA Ventures"], label: "verified", src: "z47d", note: "A January 2026 report said post-money valuation was expected to reach ₹3,604 crore ($400M). That is an expected figure, not a confirmed one." }
  ],
  capitalNote: {
    know: "Nithin Kamath was an angel investor by July 2021 and was named again in the 2023 Series B. Rainmatter Health, the Kamath-backed health fund, took part in the February 2026 Series D and was described as an existing investor.",
    unclear: "When Rainmatter Health first came onto the cap table, how much it paid, what stake it holds, and whether it is separate from Kamath's personal angel holding. None of the reports reviewed say.",
    question: "Which RoC filing, such as a share allotment return or the annual return shareholder list, would show Rainmatter Health's shares and when they were allotted?"
  },

  financials: {
    unit: "₹ crore",
    note: "All figures are press reports of RoC filings, not audited statements we have seen. FY24 and FY25 from Startuppedia (Entrackr rounds them to ₹65 crore and ₹216 crore). FY23 from Inc42. FY22 was not found in any source we could open, so it is left out. FY21: operating revenue ₹4.8 crore and net loss ₹3.8 crore (Inc42, citing Tofler). FY25 EBITDA margin was minus 13.43% per Entrackr; the rupee EBITDA was not disclosed. FY26 figures were not yet reported in sources found.",
    years: [
      { fy: "FY23", revenue: 35.9, loss: 35.4, expenses: null, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42c25" },
      { fy: "FY24", revenue: 65.32, loss: 23.81, expenses: 95.91, ebitda: null, ocf: null, cash: 72, units: null, label: "reported", src: "spfy25" },
      { fy: "FY25", revenue: 215.83, loss: 28.15, expenses: 247.98, ebitda: null, ocf: null, cash: 141, units: null, label: "reported", src: "spfy25" }
    ],
    latestQuarter: null
  },

  market: {
    context: "Protein and 'better for you' snacks are crowded: venture-backed brands compete with FMCG giants that own shelf space and distribution. Trust in labels is the product, so any regulatory question about a claim hits the brand directly.",
    contextLabel: "analysis",
    peers: [
      { name: "The Whole Truth", type: "Clean-label D2C brand", notes: "FY25 revenue from operations ₹216 crore, loss ₹28 crore. Mostly sold on its own website.", label: "reported", src: "entfy25" },
      { name: "Yoga Bar (ITC)", type: "Brand owned by an FMCG giant", notes: "ITC took full ownership of parent Sproutlife Foods on 28 Sept 2026; Sproutlife's FY26 revenue was ₹452 crore.", label: "reported", src: "entitc" },
      { name: "SuperYou", type: "Protein snack brand", notes: "Named by Inc42 as a competitor.", label: "reported", src: "inc42c25" },
      { name: "RiteBite Max Protein", type: "Protein bar brand", notes: "Named by Inc42 as a competitor.", label: "reported", src: "inc42c25" },
      { name: "Nestle, Britannia, Amul", type: "Large FMCG incumbents", notes: "Named as the bigger players the brand takes on.", label: "reported", src: "mu" }
    ],
    risks: [
      "Regulators and ad watchdogs have questioned label claims, which strikes at a brand built on honesty.",
      "Ingredient costs such as cocoa, nuts and whey drive gross margin.",
      "Big FMCG owners, such as ITC with Yoga Bar, can outspend a startup on distribution.",
      "Heavy reliance on its own website may get harder as it moves into mass retail."
    ]
  },

  view: {
    strengths: [
      "Revenue from operations grew about 3.3 times in FY25, from ₹65.32 crore to ₹215.83 crore.",
      "Spending per rupee earned fell from ₹1.48 in FY24 to ₹1.15 in FY25, per Entrackr.",
      "Repeat backers: Sofina led both the Series C and Series D, and existing investors kept investing."
    ],
    risks: [
      "It is still loss-making: the FY25 loss was ₹28.15 crore and grew 17% even as sales tripled.",
      "A show-cause notice over 'no added sugar' tests the core honesty promise.",
      "Rivals with deep pockets, including ITC-owned Yoga Bar at ₹452 crore of FY26 revenue, compete for the same buyer."
    ],
    questions: [
      "What is the gross margin per pack after materials, marketplace fees and shipping?",
      "How much of the claimed 3x growth since the Series C came from quick commerce and offline shelves?",
      "Can it turn profitable before an IPO, as the Series D announcement implies?"
    ],
    verdict: "This is a fast-growing brand whose losses grew far slower than sales in FY25. The question is whether honest labelling stays a moat as regulators test its claims and FMCG giants copy the clean-label pitch."
  },

  related: []
};

TSF.caseList.push({
  id: "case-007",
  caseNo: "Case 007",
  slug: "ingredients-up-front",
  dossier: "the-whole-truth",
  title: "Ingredients Up Front",
  dek: "A fitness blogger quits a big FMCG job to print every ingredient on a snack's front pack. Work out who it is, who paid for it, and why losses grew while sales tripled.",
  teaser: "A protein bar brand born from a fitness blog, selling honesty on its packs. Sales tripled in a year, so why did losses grow?",
  hook: "Honest labels, rising losses.", icon: "leaf",
  sector: "Consumer foods",
  fund: "Rainmatter",
  difficulty: "Starter",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "2019 in Mumbai, by a former Unilever marketer", label: "reported", src: "isn25" },
        { k: "Origin", v: "Grew out of a free fitness blog the founder wrote for years", label: "verified", src: "site" },
        { k: "Promise", v: "Prints every single ingredient on the front of the pack", label: "reported", src: "amazon" },
        { k: "Products", v: "Protein bars, protein powders, muesli, nut spreads and dark cocoa bars", label: "verified", src: "site" },
        { k: "Milestone", v: "Renamed itself in 2020. Its first brand name was 'And Nothing Else'", label: "reported", src: "z47pod" },
        { k: "Visual clue", v: "A courtroom oath: think of what comes before 'and nothing but'", label: "analysis" }
      ],
      question: "Which company is this?",
      options: ["Yoga Bar", "The Whole Truth", "SuperYou", "RiteBite Max Protein"],
      answer: 1, points: 100,
      explain: "The Whole Truth was founded in 2019 by ex-Unilever marketer Shashank Mehta, grew out of his FITSHIT blog and launched as And Nothing Else before renaming in 2020. The name echoes the oath 'the truth, the whole truth and nothing but the truth'."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founder", accent: "#c9461f",
      intro: "Reveal the founder's file, then rebuild the company's story in the right order.",
      originQ: {
        question: "What did the founder run before the company that shaped its idea?",
        options: ["A chain of gyms in Mumbai", "A free fitness blog that fact-checked food and nutrition claims", "A protein powder import business", "A health food cafe"],
        answer: 1, points: 50,
        explain: "The company says it was born from Shashank Mehta's blog FITSHIT, where he busted myths and fact-checked packaging claims. That habit of reading labels became the brand's promise.",
        src: "amazon"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Raises a $6M Series A, claiming 12x growth in 18 months", date: "2021-07", src: "inc42a21" },
          { id: "b", text: "Sells offline in 10 cities and runs its own bean-to-bar chocolate factory", date: "2023-01", src: "inc42b23" },
          { id: "c", text: "A European investment firm leads its Series C", date: "2025-02", src: "inc42c25" },
          { id: "d", text: "Filings show FY25 revenue above ₹200 crore", date: "2026-01", src: "entfy25" },
          { id: "e", text: "A regulator questions the 'no added sugar' label on its chocolates", date: "2026-05", src: "entscr" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "From a pre-product cheque to a $51M round in seven years. Rebuild the sequence, match the backers, and test a valuation claim.",
      orderQ: {
        question: "Arrange these funding events from earliest to latest.",
        ids: ["rseed", "ra", "rb", "rc", "rd"],
        points: 120
      },
      matchQ: {
        question: "Match each round to its lead (or first institutional) backer.",
        pairs: [
          { round: "rseed", answer: "Matrix Partners India" },
          { round: "ra", answer: "Sequoia Capital India" },
          { round: "rc", answer: "Sofina" }
        ],
        choices: ["Matrix Partners India", "Sequoia Capital India", "Sofina", "Rainmatter Health"],
        points: 30
      },
      sleuthQ: {
        question: "One of these statements is an expected figure, not a confirmed one. Which one?",
        options: [
          { text: "The Series C of $15M was led by Sofina.", label: "reported" },
          { text: "The Series D would value the company at ₹3,604 crore.", label: "estimated" },
          { text: "FY25 revenue from operations was about ₹216 crore.", label: "reported" },
          { text: "The Series A of $6M was led by Sequoia Capital India.", label: "reported" }
        ],
        answer: 1, points: 80,
        explain: "Indian Retailer wrote in January 2026 that the post-money valuation was 'expected to jump' to ₹3,604 crore, before the round had fully closed, and warned more capital could change it. The other three are completed rounds or filed numbers.",
        src: "irsd"
      },
      gapQ: {
        question: "Which detail about the Kamath link remains undisclosed in the sources reviewed?",
        options: ["That Rainmatter Health joined the Series D", "When Rainmatter Health first invested and what stake it holds", "Who led the Series D", "That Nithin Kamath was an early angel"],
        answer: 1, points: 60,
        explain: "Z47 and Entrackr name Rainmatter Health in the Series D and call it an existing investor, and Inc42 lists Kamath as an angel by 2021. No report says when Rainmatter Health first came in, what it paid or what it owns. The RoC allotment filings are where to check."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "How does a snack brand make money, and where does it go? Sort what is disclosed from what is inference.",
      customerQ: {
        question: "Who mainly pays this company?",
        options: ["Gyms that resell its bars", "Individual shoppers, mostly on its own website", "Hospitals and dieticians", "Large FMCG companies that buy its recipes"],
        answer: 1, points: 40,
        explain: "In February 2025 the company said 80 to 85% of its sales came from its own website, with subscriptions on offer. It also sells on marketplaces and in some offline stores."
      },
      classifyQ: {
        question: "Label each statement. Is it disclosed, reported, or our analysis?",
        items: [
          { text: "Its range includes protein powders, bars, muesli, nut spreads and dark cocoa bars.", answer: "verified", src: "site" },
          { text: "Cost of materials was ₹131 crore in FY25.", answer: "reported", src: "entfy25" },
          { text: "Shoppers will keep paying a premium for clean labels as rivals copy the idea.", answer: "analysis" },
          { text: "80 to 85% of sales came from its own website, per the company.", answer: "reported", src: "isn25" },
          { text: "Front-of-pack ingredient lists are a moat no rival can match.", answer: "analysis" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing profitability.",
        options: ["Cost of ingredients such as cocoa, nuts and whey", "Advertising and marketing spend to win buyers", "How many marathons the founder runs", "What Rainmatter invests in elsewhere"],
        correct: [0, 1], points: 60,
        explain: "Materials were 53% of FY25 expenses and advertising another 16.5%, per Entrackr. Those two lines decide whether each pack makes money. The founder's hobbies and a backer's other bets do not."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Three years of numbers from filings. Switch between years, then answer three questions. Two reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using revenue from operations, how fast did the company grow in FY25?",
        options: ["About 82%", "About 130%", "About 230%", "About 330%"],
        answer: 2, points: 60,
        explain: "₹215.83 crore over ₹65.32 crore is 3.3 times, which is growth of about 230%. A '3.3x' headline and a '232%' headline describe the same jump: 3.3x means the new number is 3.3 times the old, so the increase is 2.3 times the old."
      },
      reasonQ: {
        question: "In FY25 revenue more than tripled, yet the loss still grew 17%. What would you want to know before judging the company's health?",
        options: [
          { text: "Gross margin per pack after ingredients, marketplace fees and shipping", good: true },
          { text: "How much of the growth was bought with marketing and discounts", good: true },
          { text: "How many buyers come back to order again", good: true },
          { text: "How many followers the brand has on Instagram", good: false },
          { text: "How many kilos the founder has lost", good: false }
        ],
        points: 30, bonus: 40,
        explain: "Unit margin, the cost of winning growth and repeat buying separate a brand losing money to grow from one losing money on every pack. Spending per rupee earned fell from ₹1.48 to ₹1.15, a good sign, but not yet below ₹1."
      },
      cashQ: {
        question: "Cash and bank balances rose from ₹72 crore to ₹141 crore by March 2025, in a year with a ₹28 crore loss. What is the most careful reading?",
        options: [
          { text: "The business is now generating cash on its own.", score: 0, note: "No: it still lost money. The rise lines up with the $15M (about ₹129 crore) Series C in early 2025." },
          { text: "Most of the rise likely came from new funding, so check the cash flow statement for operating cash flow before calling it self-funding.", score: 2, note: "This is the careful reading. Operating cash flow was not disclosed in the reports reviewed." },
          { text: "Cash does not matter while it is private.", score: 0, note: "It matters: cash decides how long it can grow before raising again." },
          { text: "It will not need to raise money again.", score: 1, note: "Partly fair on runway, but it did raise again in February 2026, partly for working capital and manufacturing." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "Honest snacks are not a lonely shelf. Compare the rivals and find the tension in the brand's own promise.",
      compareQ: {
        question: "What advantage does a rival owned by an FMCG giant, such as ITC's Yoga Bar, most plausibly bring?",
        options: ["Exclusive rights to protein ingredients", "Nationwide distribution and deep marketing budgets", "Freedom from food labelling rules", "No exposure to cocoa or nut prices"],
        answer: 1, points: 60, label: "analysis",
        explain: "A parent like ITC already reaches lakhs of shops and can fund big campaigns. That is analysis about how FMCG works, not a disclosed fact about Yoga Bar's plans."
      },
      tensionQ: {
        question: "The brand sells honesty. In 2026, which label claim reportedly drew a show-cause notice from the food regulator?",
        options: ["'No added sugar' on chocolates sweetened with dates", "The grams of protein printed on bars", "The country of origin of its cocoa", "A vegan claim on whey protein"],
        answer: 0, points: 60,
        explain: "Entrepreneur India reported that FSSAI issued a show-cause notice over 'no added sugar' on date-sweetened chocolates. The company changed the label to 'sweetened with dates' while saying it still believes its claim is right.",
        src: "entscr"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate this company further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      brief: [
        { big: "₹215.83 cr", text: "FY25 revenue from operations, up from ₹65.32 crore", label: "reported", src: "spfy25" },
        { big: "₹28.15 cr", text: "FY25 net loss, up from ₹23.81 crore", label: "reported", src: "spfy25", neg: true },
        { big: "₹141 cr", text: "Cash and bank balances, March 2025", label: "reported", src: "entfy25" },
        { big: "~$51M", text: "Series D, February 2026, led by Sofina and Sauce.vc", label: "verified", src: "z47d" }
      ],
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["revenue", "loss", "cash", "margin", "material", "marketing", "website", "label", "ingredient", "protein", "sofina", "growth", "manufactur", "fssai"],
      riskWords: ["risk", "compet", "regulat", "fssai", "notice", "depend", "margin", "dilut", "itc", "scrutin", "uncertain"],
      points: 60, bonus: 60
    },
    { n: 8, slug: "briefing", type: "briefing", title: "The Final Briefing", accent: "#a8842f" }
  ],

  badges: [
    { id: "investigator", name: "The Investigator", desc: "Completed a full company investigation.", glyph: "I" },
    { id: "money", name: "Follow the Money", desc: "Rebuilt the funding timeline in order.", glyph: "₹" },
    { id: "numbers", name: "Numbers Person", desc: "Completed the financial analysis challenge.", glyph: "%" },
    { id: "sleuth", name: "Source Sleuth", desc: "Spotted the expected figure among reported facts.", glyph: "§" },
    { id: "mapper", name: "Market Mapper", desc: "Completed the market comparison.", glyph: "◇" },
    { id: "diligence", name: "Due Diligence", desc: "Wrote an investment case citing evidence and risk.", glyph: "✓" }
  ]
});
