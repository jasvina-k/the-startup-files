/*
  CASE 009: smallcase (CASE Platforms Pvt Ltd, formerly Smallcase Technologies Pvt Ltd)
  Dossier plus 8-chapter investigation. Every fact carries a label and a source id.
  Labels: verified | reported | estimated | analysis | nd (not disclosed)
  Figures in ₹ crore unless stated. Indian financial year: FY25 = April 2024 to March 2025.
*/
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["smallcase"] = {
  id: "smallcase",
  name: "smallcase",
  tagline: "Ready-made stock baskets sold through other people's brokers, paid for by the brokers.",
  hq: "Bengaluru, Karnataka",
  founded: 2015,
  listed: null,
  vehicle: "Rainmatter",
  accent: "#1f7a8c",
  updated: "2026-12-02",

  sources: {
    rainmatter: { title: "Portfolio (Fintech)", publisher: "Rainmatter", url: "https://rainmatter.com/portfolio", date: "2026-12", kind: "primary" },
    rmblog: { title: "Approaching a decade", publisher: "Rainmatter (Zerodha Z-Connect)", url: "https://zerodha.com/z-connect/rainmatter/approaching-a-decade", date: "2025-01-07", kind: "primary" },
    zc2016: { title: "Introducing smallcase: invest in ideas", publisher: "Zerodha Z-Connect", url: "https://zerodha.com/z-connect/featured/introducing-smallcase%E2%80%8A-%E2%80%8Ainvest-in-ideas", date: "2016-07-13", kind: "primary" },
    scblog19: { title: "smallcase raises $8M to build an ecosystem", publisher: "smallcase", url: "https://www.smallcase.com/blog/smallcase-raises-8m-to-build-an-ecosystem/", date: "2019-02-13", kind: "primary" },
    scblog21: { title: "smallcase raises $40M in Series C round to scale portfolio investing ecosystem", publisher: "smallcase", url: "https://www.smallcase.com/blog/smallcase-raises-40m-in-series-c-round-to-scale-portfolio-investing-ecosystem/", date: "2021-08-18", kind: "primary" },
    entrackr19: { title: "Sequoia India leads $8 Mn Series A round in Smallcase", publisher: "Entrackr", url: "https://entrackr.com/2019/02/sequoia-leads-fund-smallcase", date: "2019-02-12", kind: "secondary" },
    entre2020: { title: "These founders want to reduce risk in stock investing", publisher: "Entrepreneur India", url: "https://india.entrepreneur.com/entrepreneurs/smallcase-is-a-new-way-of-investing-in-stock-market/345821", date: "2020-02-03", kind: "secondary" },
    inc42b: { title: "Exclusive: Investment tech startup Smallcase bags INR 99 Cr in Series B", publisher: "Inc42", url: "https://inc42.com/buzz/exclusive-investment-tech-startup-smallcase-bags-inr-99-cr-in-series-b", date: "2020-09-25", kind: "secondary" },
    bt2021: { title: "Fintech Smallcase raises $40 mn from Faering, Amazon, Premji Invest, Sequoia, others", publisher: "Business Today", url: "https://www.businesstoday.in/latest/corporate/story/fintech-smallcase-raises-40-mn-from-faering-amazon-premji-invest-sequoia-others-304470-2021-08-18", date: "2021-08-18", kind: "secondary" },
    entrackr23: { title: "Smallcase spends Rs 176 Cr to earn Rs 31 Cr in FY23", publisher: "Entrackr", url: "https://entrackr.com/2024/02/smallcase-spends-rs-176-cr-to-earn-rs-31-cr-in-fy23", date: "2024-02-22", kind: "secondary" },
    entrackr24: { title: "Smallcase revenue soars over 2X in FY24, losses down 74%", publisher: "Entrackr", url: "https://entrackr.com/fintrackr/smallcase-revenue-soars-over-2x-in-fy24-losses-down-74-7602261", date: "2024-11-23", kind: "secondary" },
    inc42d: { title: "smallcase bags $50 Mn to expand its investment product offerings", publisher: "Inc42", url: "https://inc42.com/buzz/smallcase-bags-50-mn-to-expand-its-investment-product-offerings", date: "2025-03-28", kind: "secondary" },
    entrackr25: { title: "Exclusive: Smallcase crosses Rs 100 Cr revenue mark in FY25", publisher: "Entrackr", url: "https://entrackr.com/exclusive/exclusive-smallcase-crosses-rs-100-cr-revenue-mark-in-fy25-9493192", date: "2025-07-14", kind: "secondary" },
    hnt25: { title: "Smallcase operating revenue jumps 57% to Rs 106 crore in FY25", publisher: "The Head and Tale", url: "https://theheadandtale.com/news/smallcase-operating-revenue-jumps-57--to-rs-106-crore-in-fy25/", date: "2025-07-14", kind: "secondary" },
    elev8: { title: "Why we backed smallcase", publisher: "Elev8 Venture Partners", url: "https://elev8vp.com/resources/blogs/why-we-backed-smallcase/", date: "2025", kind: "secondary" },
    igi2026: { title: "Smallcase Technologies introduces CASE Platforms as new corporate identity for its businesses", publisher: "Investment Guru India (company press release)", url: "https://investmentguruindia.com/newsdetail/smallcase-technologies-introduces-case-platforms-as-new-corporate-identity-for-its-businesses456943", date: "2026-08-20", kind: "secondary" },
    inc42zfh: { title: "Zerodha Fund House FY26: revenue up 79% YoY to ₹17 Cr, loss narrows", publisher: "Inc42", url: "https://inc42.com/buzz/zerodha-fund-house-fy26-revenue-up-79-yoy-to-%E2%82%B917-cr-loss-narrows/", date: "2026-08-26", kind: "secondary" },
    bt2026: { title: "Zerodha Fund House becomes Zerodha CASE Funds as investor base crosses 12 lakh in three years", publisher: "Business Today", url: "https://www.businesstoday.in/personal-finance/story/zerodha-fund-house-becomes-zerodha-case-funds-as-investor-base-crosses-12-lakh-in-three-years-566285-2026-11-06", date: "2026-11-06", kind: "secondary" }
  },

  company: {
    summary: "smallcase lets individual investors buy ready-made baskets of stocks and ETFs, called smallcases, built around a theme or strategy, and hold them in their own demat account at a broker they already use. Brokers pay smallcase transaction fees. In August 2026 the company adopted CASE Platforms as its corporate name, which also houses Windmill Capital, Tickertape, creditcase and a fund house run jointly with Zerodha.",
    facts: [
      { k: "What it sells", v: "Model portfolios of stocks and ETFs, bought through the investor's existing broker", label: "reported", src: "entrackr19" },
      { k: "Who pays", v: "Mainly broker partners, through transaction fees", label: "reported", src: "elev8" },
      { k: "Reach", v: "Distribution across 18 brokers; over 10 million investors and ₹1.2 lakh crore transacted, per its Series D lead investor", label: "reported", src: "elev8" },
      { k: "Problem it set out to solve", v: "A middle ground between picking single stocks and buying a fund: portfolio-based stock investing for individuals", label: "reported", src: "entre2020" },
      { k: "Group businesses", v: "smallcase, Windmill Capital (portfolio management), Tickertape, creditcase and the Zerodha CASE fund house joint venture", label: "reported", src: "igi2026" }
    ],
    model: {
      customer: "Broker partners, who pay transaction fees", customerLabel: "reported", customerSrc: "elev8",
      note: "Broker transaction fees are reported as the main revenue line. The press reports reviewed do not split revenue by stream, so the size of each other line is unknown.",
      streams: [
        { name: "Broker transaction fees", detail: "Fees paid by brokers when their customers transact in smallcases", label: "reported", src: "elev8" },
        { name: "Publisher platform", detail: "A business-in-a-box for research analysts and advisors; 125+ managers by August 2021", label: "verified", src: "scblog21" },
        { name: "Gateway API", detail: "Used by 50+ digital wealth and distribution platforms by August 2021", label: "verified", src: "scblog21" },
        { name: "Loans against securities", detail: "Loans against mutual funds and stocks at about 9 to 10% through bank partners", label: "reported", src: "elev8" },
        { name: "Fund house joint venture", detail: "Co-owns Zerodha CASE Funds; ownership split not disclosed", label: "reported", src: "igi2026" }
      ],
      costs: [
        { name: "Employees", detail: "Employee cost rose to ₹83 crore in FY23 from ₹49 crore in FY22", label: "reported", src: "entrackr23" },
        { name: "Advertising", detail: "₹66 crore in FY23, then cut by 75.8% in FY24", label: "reported", src: "entrackr24" },
        { name: "Technology and overheads", detail: "Technology, legal, rent and maintenance; total spending was ₹108 crore in FY24", label: "reported", src: "entrackr24" },
        { name: "Fair value of shares under buyback", detail: "A ₹141 crore non-cash charge in FY24 that Entrackr kept out of its loss figure", label: "reported", src: "entrackr24" }
      ]
    }
  },

  founders: [
    { name: "Vasanth Kamath", role: "Founder and CEO", bio: "IIT Kharagpur alumnus. Worked at the startup data platform Tracxn before starting smallcase. Not to be confused with Zerodha's Kamath brothers; no family link is stated in the sources.", label: "reported", src: "elev8" },
    { name: "Anugrah Shrivastava", role: "Co-founder", bio: "IIT Kharagpur alumnus. Built stock portfolios for institutional investors at Nomura.", label: "reported", src: "entre2020" },
    { name: "Rohan Gupta", role: "Co-founder", bio: "IIT Kharagpur alumnus. Worked in technology at Goldman Sachs.", label: "reported", src: "entre2020" }
  ],
  originSrc: "entre2020",
  origin: "Three friends from IIT Kharagpur began brainstorming a financial product in 2015. Their idea was portfolio-based stock investing: a basket of stocks around one idea, sitting between single-stock picking and a mutual fund. The product went live in July 2016 on Zerodha's Kite APIs with over 40 themed baskets. By February 2019 it was live with five brokers.",

  timeline: [
    { date: "2015", title: "Founded in Bengaluru", detail: "Vasanth Kamath, Anugrah Shrivastava and Rohan Gupta, all IIT Kharagpur alumni, start the company.", label: "reported", src: "bt2021" },
    { date: "2016-07", title: "Launch on Zerodha", detail: "Goes live on Zerodha's Kite APIs with over 40 themed baskets and a one-time ₹100 fee per purchase.", label: "verified", src: "zc2016" },
    { date: "2019-02", title: "Series A", detail: "$8 million led by Sequoia India; live with five brokers including Zerodha and HDFC Securities.", label: "verified", src: "scblog19" },
    { date: "2020-09", title: "Series B", detail: "₹99 crore from DSP entities, Sequoia and others, per filings.", label: "reported", src: "inc42b" },
    { date: "2021-08", title: "Series C", detail: "$40 million led by Faering Capital, with Amazon Smbhav Venture Fund and Premji Invest; over 3 million users.", label: "verified", src: "scblog21" },
    { date: "2023-07", title: "Fund house cleared", detail: "The Zerodha joint venture fund house receives SEBI's final approval and starts operating.", label: "reported", src: "inc42zfh" },
    { date: "2025-03", title: "Series D", detail: "$50 million led by Elev8 Venture Partners.", label: "reported", src: "inc42d" },
    { date: "2025-07", title: "FY25 numbers", detail: "Operating revenue ₹106 crore, EBITDA loss about ₹9 crore, net loss ₹34 crore.", label: "reported", src: "entrackr25" },
    { date: "2026-08", title: "CASE Platforms", detail: "Adopts CASE Platforms as its corporate identity and moves to raise its stake in the fund house.", label: "reported", src: "igi2026" },
    { date: "2026-11", title: "Zerodha CASE Funds", detail: "The fund house is renamed, with over 12 lakh investors.", label: "reported", src: "bt2026" }
  ],

  capital: [
    { id: "ra", date: "2019-02", round: "Series A", amount: "$8M (about ₹56 cr)", investors: ["Sequoia India (lead)", "Blume Ventures", "Straddle Capital", "Beenext", "WEH Ventures", "DSP Adiko"], label: "verified", src: "scblog19" },
    { id: "rb", date: "2020-09", round: "Series B", amount: "₹99 cr", investors: ["DSP entities (DSP Adiko, DSP Investment Managers, DSP HMK)", "Sequoia (SCI Investment V)", "Beenext", "Unitary Funds", "Milestone Trusteeship", "QED Innovation Labs", "Tanmay Bhat"], label: "reported", src: "inc42b", note: "Inc42 read this from MCA filings. Press reports used different dollar figures; the rupee amount is used here." },
    { id: "rc", date: "2021-08", round: "Series C", amount: "$40M", investors: ["Faering Capital (lead)", "Amazon Smbhav Venture Fund", "Premji Invest", "Sequoia Capital India", "Blume Ventures", "Beenext", "DSP Group", "Arkam Ventures", "WEH Ventures", "HDFC Bank"], label: "verified", src: "scblog21" },
    { id: "rd", date: "2025-03", round: "Series D", amount: "$50M (₹428.1 cr)", investors: ["Elev8 Venture Partners (lead)", "State Street Global Advisors", "Niveshaay AIF", "Faering Capital", "Arkam Ventures"], label: "reported", src: "inc42d", note: "No valuation was announced. TheKredible's estimate of about $285 to 290 million was cited by Entrackr." },
    { id: "rjv", date: "2026-08", round: "Strategic (outbound)", amount: null, investors: ["CASE Platforms, raising its stake in the Zerodha CASE fund house"], label: "nd", src: "igi2026", note: "Money moving out of the company into the joint venture. Amount and new stake not disclosed." }
  ],
  capitalNote: {
    know: "Rainmatter, Zerodha's investment arm, lists smallcase in its fintech portfolio and calls it one of its early fintech investments. Zerodha was smallcase's launch broker in July 2016, and the two run a fund house together that began operating in 2023.",
    unclear: "When Rainmatter invested, how much it paid and what stake it holds. Neither the Series B filings reported by Inc42 nor the 2025 shareholding figures cited by Entrackr (Peak XV 16.2%, Faering 9.67%, Blume 7.67%) name Rainmatter. The ownership split of the fund house is also not disclosed.",
    question: "Which MCA filings, such as share allotment returns or the annual return's shareholder list, would show the entity holding the Rainmatter stake and its size?"
  },

  financials: {
    unit: "₹ crore",
    note: "All years from Entrackr reports of regulatory filings. Entrackr's loss figures exclude fair value changes on shares subject to buyback. Inc42 reported FY24 differently (revenue ₹56.34 crore, net loss ₹163.96 crore); the reports do not reconcile the two bases. Operating cash flow was not reported for any year.",
    years: [
      { fy: "FY22", revenue: 29, loss: 95, expenses: 131, ebitda: null, ocf: null, units: null, label: "reported", src: "entrackr23" },
      { fy: "FY23", revenue: 31, loss: 133, expenses: 176, ebitda: null, ocf: null, units: null, label: "reported", src: "entrackr23" },
      { fy: "FY24", revenue: 67.4, loss: 34, lossNote: "Excludes a ₹141 crore fair value loss on shares subject to buyback. Total income ₹75 crore. EBITDA margin reported as negative 41.3%.", expenses: 108, ebitda: null, ocf: null, units: null, label: "reported", src: "entrackr24" },
      { fy: "FY25", revenue: 106, loss: 34, expenses: null, ebitda: -9, ocf: null, units: null, label: "reported", src: "entrackr25" }
    ],
    latestQuarter: null
  },

  market: {
    context: "Retail investors in India can pick single stocks, buy mutual funds, or use a curated basket. smallcase sells baskets through brokers rather than competing with them, so it rises and falls with how actively retail investors trade.",
    contextLabel: "analysis",
    peers: [
      { name: "smallcase", type: "Model portfolio platform", notes: "Sells baskets through 18 broker partners; brokers pay the fees.", label: "reported", src: "elev8" },
      { name: "Univest", type: "Investment app", notes: "Named by Inc42 as a competitor.", label: "reported", src: "inc42d" },
      { name: "Dhan", type: "Broker with its own investing tools", notes: "Named by Inc42 as a competitor.", label: "reported", src: "inc42d" },
      { name: "Fisdom", type: "Wealth platform", notes: "Named by Inc42 as a competitor.", label: "reported", src: "inc42d" },
      { name: "Index and active mutual funds", type: "Category alternative", notes: "The default ready-made basket for most investors; smallcase's own fund house plays here too.", label: "analysis" }
    ],
    risks: [
      "Fee income depends on retail trading activity, which drops in weak markets.",
      "Brokers are both distribution and paying customer, so a large broker building its own baskets could hurt.",
      "SEBI is formalising the model portfolio category, which could change what can be sold and how.",
      "New products such as credit and funds need capital and may raise losses before they pay off."
    ]
  },

  view: {
    strengths: [
      "Operating revenue grew from ₹31 crore in FY23 to ₹106 crore in FY25, more than three times in two years.",
      "The EBITDA loss narrowed to about ₹9 crore in FY25, close to break-even on an operating basis.",
      "A broker-neutral model: investors keep their existing demat account, and 18 brokers distribute the product."
    ],
    risks: [
      "The net loss stayed at ₹34 crore in FY25, the same as FY24 on Entrackr's basis.",
      "Revenue rides on market activity and broker fees, both outside the company's control.",
      "Large fair value charges on buyback shares make headline losses hard to compare across reports."
    ],
    questions: [
      "What explains the gap between the ₹9 crore EBITDA loss and the ₹34 crore net loss in FY25?",
      "How much revenue does any single broker, especially Zerodha, account for?",
      "What will the larger fund house stake cost, and when will that business turn profitable?"
    ],
    verdict: "smallcase looks like infrastructure that has found its business model: revenue tripled in two years and operating losses are nearly gone. The harder questions are concentration on brokers and market cycles, and whether the new group businesses add profit or add burn."
  },

  related: ["sensibull", "streak", "cred", "wint-wealth", "capitalmind"]
};

TSF.caseList.push({
  id: "case-009",
  caseNo: "Case 009",
  slug: "the-ready-made-basket",
  dossier: "smallcase",
  title: "The Ready-made Basket",
  dek: "Three hostel friends found a middle path between picking stocks and buying a fund, then got brokers to pay for it. Work out who it is, who funded it, and how close it is to profit.",
  teaser: "A startup that sells baskets of stocks it never holds, through brokers it does not own. The brokers pay the bill.",
  hook: "Sells stock baskets it never holds.", icon: "basket",
  sector: "Fintech", fund: "Rainmatter", difficulty: "Intermediate",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "2015 in Bengaluru, by three IIT Kharagpur alumni", label: "reported", src: "bt2021" },
        { k: "Problem", v: "Wanted a middle ground between buying single stocks and buying a mutual fund", label: "reported", src: "entre2020" },
        { k: "Launch", v: "Went live in July 2016 on a discount broker's trading APIs with over 40 themed baskets", label: "verified", src: "zc2016" },
        { k: "Milestone", v: "One of its first baskets bet on companies that would gain from India's new goods and services tax", label: "reported", src: "elev8" },
        { k: "Money", v: "Investors use their own broker; the brokers pay this company transaction fees", label: "reported", src: "elev8" },
        { k: "Visual clue", v: "In August 2026 its group took a new four-letter corporate name lifted from its own brand", label: "reported", src: "igi2026" }
      ],
      question: "Which company is this?",
      options: ["Groww", "smallcase", "INDmoney", "Sensibull"],
      answer: 1, points: 100,
      explain: "smallcase was founded in 2015 by IIT Kharagpur alumni Vasanth Kamath, Anugrah Shrivastava and Rohan Gupta. It launched on Zerodha's Kite APIs in July 2016 with themes such as The GST Opportunity, earns mainly from broker fees, and in August 2026 named its group CASE Platforms. Groww and INDmoney run their own apps, and Sensibull is an options trading tool."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founders", accent: "#c9461f",
      intro: "Reveal the founders' files one at a time, then rebuild the company's story in the right order.",
      originQ: {
        question: "What did the founders set out to bring to individual investors?",
        options: ["Cheaper futures and options trading", "Portfolio-based stock investing", "A rewards app for credit card bills", "Fixed deposits from small banks"],
        answer: 1, points: 50,
        explain: "Entrepreneur India reported that the trio wanted to use technology to bring portfolio-based stock investing to individuals. Their backgrounds fit: one built institutional portfolios at Nomura and another worked in technology at Goldman Sachs.",
        src: "entre2020"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Product goes live on Zerodha with over 40 themed baskets", date: "2016-07", src: "zc2016" },
          { id: "b", text: "Live with five brokers as it closes its Series A", date: "2019-02", src: "scblog19" },
          { id: "c", text: "Fund house joint venture with Zerodha gets SEBI's final approval", date: "2023-07", src: "inc42zfh" },
          { id: "d", text: "Group adopts the CASE Platforms name", date: "2026-08", src: "igi2026" },
          { id: "e", text: "Fund house renamed Zerodha CASE Funds", date: "2026-11", src: "bt2026" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "Four priced rounds over six years, then money starts flowing the other way. Rebuild the sequence, match the backers, and test a claim.",
      orderQ: {
        question: "Arrange these capital events from earliest to latest.",
        ids: ["ra", "rb", "rc", "rd", "rjv"],
        points: 120
      },
      matchQ: {
        question: "Match each round to its lead backer.",
        pairs: [
          { round: "ra", answer: "Sequoia India" },
          { round: "rc", answer: "Faering Capital" },
          { round: "rd", answer: "Elev8 Venture Partners" }
        ],
        choices: ["Sequoia India", "Faering Capital", "Elev8 Venture Partners", "Amazon Smbhav Venture Fund"],
        points: 30
      },
      sleuthQ: {
        question: "One of these figures is a database's estimate, not an announced deal term or filed number. Which one?",
        options: [
          { text: "The Series D raised $50 million, led by Elev8 Venture Partners.", label: "reported" },
          { text: "The company was valued at about $285 to 290 million.", label: "estimated" },
          { text: "The Series A raised $8 million, led by Sequoia India.", label: "verified" },
          { text: "Peak XV held about 16.2% of the company in 2025.", label: "reported" }
        ],
        answer: 1, points: 80,
        explain: "No valuation was announced with the Series D. Entrackr cited the $285 to 290 million figure from TheKredible, a data service that works it out from filings. The round sizes were announced, and the stake comes from the shareholding table.",
        src: "entrackr25"
      },
      gapQ: {
        question: "Which detail about Rainmatter's investment is not disclosed in the sources reviewed?",
        options: ["Whether Rainmatter invested at all", "How much it invested and the stake it holds", "Which broker smallcase launched on", "Who its fund house partner is"],
        answer: 1, points: 60,
        explain: "Rainmatter's own blog calls smallcase one of its early fintech investments, and Zerodha's 2016 post shows it was the launch broker and is now the fund house partner. The amount, date and stake are not stated anywhere reviewed, and Rainmatter does not appear in the published lists of major holders."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "The investor gets the basket, the broker gets the trade. Who pays smallcase, and what else is in the group? Sort what is disclosed from what is inference.",
      customerQ: {
        question: "Who pays most of smallcase's revenue?",
        options: ["Investors, through monthly subscriptions", "Broker partners, through transaction fees", "Listed companies whose shares go into baskets", "Advertisers on its apps"],
        answer: 1, points: 40,
        explain: "Entrackr and Elev8 both say most income is transaction fees from brokers. At launch in 2016 investors paid a one-time ₹100 fee per basket, but the model has since shifted to brokers paying."
      },
      classifyQ: {
        question: "Label each statement. Is it disclosed or reported, or is it analysis?",
        items: [
          { text: "smallcase raised $40 million in a Series C led by Faering Capital.", answer: "verified", src: "scblog21" },
          { text: "FY25 revenue from operations was ₹106 crore.", answer: "reported", src: "entrackr25" },
          { text: "The fund house will one day be worth more than the baskets business.", answer: "analysis" },
          { text: "Advertising spending fell by 75.8% in FY24.", answer: "reported", src: "entrackr24" },
          { text: "Rising markets explain most of the FY25 revenue growth.", answer: "analysis" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing smallcase's revenue.",
        options: ["How actively retail investors trade", "How many brokers distribute its baskets", "The founders' social media following", "The Sensex level on any single day"],
        correct: [0, 1], points: 60,
        explain: "Fees come from transactions, so trading activity sets volume, and every new broker adds a new pool of customers. A single day's index level says little about a year of fee income."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Four years of numbers from filings reported in the press. Switch between years, then answer three questions. Two of them reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using revenue from operations, roughly how fast did smallcase grow in FY25?",
        options: ["About 37%", "About 57%", "About 87%", "About 117%"],
        answer: 1, points: 60,
        explain: "₹106 crore over ₹67.4 crore is about 57% growth. The year before was faster: ₹67.4 crore over ₹31 crore is about 117%, a more than doubling."
      },
      reasonQ: {
        question: "In FY25 the EBITDA loss shrank to about ₹9 crore, yet the net loss stayed at ₹34 crore. What would you check to explain the gap?",
        options: [
          { text: "Depreciation and amortisation of software and other assets", good: true },
          { text: "Fair value charges on shares subject to buyback, which hit FY24 by ₹141 crore", good: true },
          { text: "Its share of losses in the fund house joint venture", good: true },
          { text: "How many baskets carry a GST theme", good: false },
          { text: "Which city the head office is in", good: false }
        ],
        points: 30, bonus: 40,
        explain: "EBITDA leaves out depreciation, and the net loss can include non-cash items such as fair value changes and losses from joint ventures (the fund house lost ₹8.2 crore in FY25). Basket themes and office location do not move the accounts."
      },
      cashQ: {
        question: "smallcase raised $50 million (₹428.1 crore) in March 2025 and lost ₹34 crore in FY25. What is the most careful reading?",
        options: [
          { text: "It has decades of runway, so cash is no concern.", score: 0, note: "Too quick: cash flow was not reported, and the money is earmarked for new products that may raise spending." },
          { text: "At the FY25 loss rate the new money goes a long way, but cash flow is not disclosed and expansion into funds, fixed income and credit could raise the burn.", score: 2, note: "This is the careful reading. Look for the cash flow statement and spending plans in the filings." },
          { text: "A company that raises money must be in trouble.", score: 0, note: "No: growth companies raise to expand, not only to survive." },
          { text: "The round means it will soon list on the stock market.", score: 1, note: "Possible one day, but nothing in the sources reviewed says so." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "smallcase sits between investors and brokers. Compare the models and find the tension in its closest relationship.",
      compareQ: {
        question: "What advantage does a broker-neutral basket platform most plausibly have over an investing app that is also the broker?",
        options: ["It can guarantee higher returns", "Investors keep their existing demat account and broker", "It pays no regulatory fees", "It never depends on market activity"],
        answer: 1, points: 60, label: "analysis",
        explain: "smallcase plugs into 18 brokers, so an investor does not need to open a new account to use it. That is analysis based on how the model works, not a disclosed fact about any rival."
      },
      tensionQ: {
        question: "Which company was smallcase's launch broker, is linked to an early backer through its investment arm, and co-owns its fund house?",
        options: ["HDFC Securities", "Zerodha", "Groww", "Angel One"],
        answer: 1, points: 60,
        explain: "smallcase launched on Zerodha's Kite APIs in July 2016, Zerodha's Rainmatter lists it as an early investment, and the two run Zerodha CASE Funds together. A partner that is distributor, investor and fellow fund house owner is valuable, but it also concentrates the relationship.",
        src: "zc2016"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate smallcase further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["revenue", "loss", "ebitda", "broker", "fee", "fund house", "zerodha", "series d", "growth", "fair value", "advertis", "transaction", "investor"],
      riskWords: ["risk", "depend", "concentrat", "compet", "regulat", "sebi", "cycl", "downturn", "uncertain", "burn"],
      points: 60, bonus: 60,
      placeholder: "Example: Revenue tripled from FY23 to FY25 and the EBITDA loss is down to ₹9 crore, but fees depend on brokers and on how much retail investors trade...",
      brief: [
        { big: "₹106 cr", text: "FY25 revenue from operations, up from ₹67.4 cr", label: "reported", src: "entrackr25" },
        { big: "−₹34 cr", text: "FY25 net loss", label: "reported", src: "entrackr25", neg: true },
        { big: "−₹9 cr", text: "FY25 EBITDA loss", label: "reported", src: "entrackr25", neg: true },
        { big: "$50M", text: "Series D, March 2025, led by Elev8", label: "reported", src: "inc42d" }
      ]
    },
    { n: 8, slug: "briefing", type: "briefing", title: "The Final Briefing", accent: "#a8842f" }
  ],

  badges: [
    { id: "investigator", name: "The Investigator", desc: "Completed a full company investigation.", glyph: "I" },
    { id: "money", name: "Follow the Money", desc: "Rebuilt the funding timeline in order.", glyph: "₹" },
    { id: "numbers", name: "Numbers Person", desc: "Completed the financial analysis challenge.", glyph: "%" },
    { id: "sleuth", name: "Source Sleuth", desc: "Spotted the estimate among reported facts.", glyph: "§" },
    { id: "mapper", name: "Market Mapper", desc: "Completed the market comparison.", glyph: "◇" },
    { id: "diligence", name: "Due Diligence", desc: "Wrote an investment case citing evidence and risk.", glyph: "✓" }
  ]
});
