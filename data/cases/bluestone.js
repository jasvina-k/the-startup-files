/*
  CASE 003: BlueStone Jewellery and Lifestyle
  Every fact carries a label and a source id.
  Labels: verified | reported | estimated | analysis | nd (not disclosed)
  Figures in ₹ crore unless stated. Indian financial year: FY26 = April 2025 to March 2026.
  FY25 and FY26 are consolidated figures from the FY26 annual report (reported there in ₹ million, converted to ₹ crore by dividing by 10).
*/
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["bluestone"] = {
  id: "bluestone",
  name: "BlueStone",
  tagline: "An online jewellery shop that learned to sell in stores, now tested by gold prices and public markets.",
  hq: "Bengaluru, Karnataka",
  founded: 2011,
  listed: "NSE and BSE, August 2025",
  vehicle: "NKSquared / Nikhil Kamath",
  accent: "#3a5bbf",
  updated: "2026-12-02",

  sources: {
    ar26: { title: "Annual Report 2025-26", publisher: "BlueStone Jewellery and Lifestyle Ltd", url: "https://kinclimg1.bluestone.com/static/ir/msf/files/af/BlueStone-Annual-Report-FY25-26.pdf", date: "2026", kind: "primary" },
    chitt: { title: "BlueStone Jewellery IPO: dates, price, subscription and restated financials", publisher: "Chittorgarh", url: "https://www.chittorgarh.com/ipo/bluestone-jewellery-ipo/2059/", date: "2025-08", kind: "secondary" },
    icici: { title: "BlueStone Jewellery and Lifestyle: Q4FY26 result update", publisher: "ICICI Securities (ICICI Direct Research)", url: "https://www.icicidirect.com/mailcontent/idirect_bluestone_q4fy26.pdf", date: "2026-04-25", kind: "secondary" },
    inc42fy23: { title: "Ratan Tata-backed BlueStone earned ₹771 crore by selling jewellery in FY23", publisher: "Inc42", url: "https://inc42.com/buzz/ratan-tata-backed-bluestone-earned-inr-771-cr-by-selling-jewellery-in-fy23/amp", date: "2023-11-01", kind: "secondary" },
    inc42fy24: { title: "BlueStone FY24: revenue surpasses ₹1,000 crore, loss narrows 15% to ₹142.2 crore", publisher: "Inc42", url: "https://inc42.com/buzz/bluestone-fy24-revenue-surpasses-inr-1000-cr-mark-loss-narrows-15-to-inr-142-2-cr", date: "2024-09-20", kind: "secondary" },
    inc42fy25: { title: "BlueStone sees FY25 losses soar 56% on offline push", publisher: "Inc42", url: "https://inc42.com/buzz/bluestone-sees-fy25-losses-soar-56-on-offline-push", date: "2025-08-05", kind: "secondary" },
    inc42jun26: { title: "One year after its discounted IPO, why is the market cheering for BlueStone?", publisher: "Inc42", url: "https://inc42.com/features/one-year-after-its-discounted-ipo-why-is-the-market-cheering-for-bluestone", date: "2026-06-22", kind: "secondary" },
    inc42q2: { title: "BlueStone slips into ₹4.4 crore loss in Q2, revenue jumps 45% YoY", publisher: "Inc42", url: "https://inc42.com/buzz/bluestone-slips-into-₹4-4-cr-loss-in-q2-revenue-jumps-45-yoy/", date: "2026-10-22", kind: "secondary" },
    indret: { title: "BlueStone raises ₹60 crore", publisher: "Indian Retailer", url: "https://www.indianretailer.com/news/BlueStone-raises-Rs-60-crore.n6223/", date: "2014-03-18", kind: "secondary" },
    vcpost: { title: "Indian jewelry e-tailer BlueStone bags $10M in Series B round", publisher: "VC Post", url: "https://www.vcpost.com/articles/22618/20140318/indian-jewelry-e-tailer-bluestone-bags-10m-in-series-b-round.htm", date: "2014-03-18", kind: "secondary" },
    inc42c: { title: "BlueStone raises $16 million from IvyCap, Accel and Dragoneer", publisher: "Inc42", url: "https://inc42.com/?p=24105", date: "2015-07-09", kind: "secondary" },
    inc42d: { title: "BlueStone raises $30 million from IIFL, Accel and others", publisher: "Inc42", url: "https://inc42.com/?p=52014", date: "2016-07-18", kind: "secondary" },
    inc42hero: { title: "Hero Enterprise backs jewellery startup BlueStone with $30 million; valuation reaches $410 million", publisher: "Inc42", url: "https://inc42.com/buzz/hero-enterprise-backs-jewellery-startup-bluestone-with-30-mn-funding-valuation-reaches-410-mn", date: "2022-03-15", kind: "secondary" },
    bt2023: { title: "Bluestone to raise ₹550 crore; Nikhil Kamath, Deepinder Goyal, IIFL among investors", publisher: "Business Today", url: "https://www.businesstoday.in/latest/corporate/story/bluestone-to-raise-rs-550-cr-nikhil-kamath-deepinder-goyal-iifl-among-investors-in-latest-funding-round-399455-2023-09-23", date: "2023-09-23", kind: "secondary" },
    inc42pre: { title: "BlueStone snags ₹900 crore from Peak XV, Prosus, others in pre-IPO funding", publisher: "Inc42", url: "https://inc42.com/buzz/bluestone-snags-inr-900-cr-from-peak-xv-prosus-others-in-pre-ipo-funding/amp", date: "2024-08-22", kind: "secondary" },
    entre2023: { title: "The Jewelry Man", publisher: "Entrepreneur India", url: "https://india.entrepreneur.com/en-in/entrepreneurs/the-jewelry-man/452883", date: "2023-05-26", kind: "secondary" }
  },

  company: {
    summary: "BlueStone designs, makes and sells fine jewellery in diamond, gold, platinum and gemstones under its own brand. It began as an online shop in 2011, opened its first store in 2018 and had 340 stores across 134 cities by March 2026.",
    facts: [
      { k: "What it sells", v: "Its own designs of fine jewellery: 15,000+ designs across 20 product categories", label: "verified", src: "ar26" },
      { k: "Whom it serves", v: "Individual shoppers buying everyday and occasion jewellery, online and in its own stores", label: "verified", src: "ar26" },
      { k: "Problem it set out to solve", v: "Jewellery was a traditional, offline category with limited choice, so it started as a purely online brand", label: "reported", src: "entre2023" },
      { k: "Manufacturing", v: "More than 95% of its jewellery is made in-house", label: "verified", src: "ar26" },
      { k: "Footprint in FY26", v: "340 stores in 134 cities at 31 March 2026, after adding 65 stores in the year", label: "verified", src: "ar26" }
    ],
    model: {
      note: "Almost all revenue comes from selling jewellery. The split between online and store sales was disclosed in the IPO papers for FY25; other streams below are hypotheses to check in the annual report notes.",
      customer: "Individual jewellery shoppers",
      customerLabel: "verified",
      customerSrc: "ar26",
      streams: [
        { name: "Store sales", detail: "About 93% of FY25 revenue came from offline and other channels", label: "reported", src: "inc42fy25" },
        { name: "Online sales", detail: "About 6.7% of FY25 revenue, down from about 15.6% in FY23", label: "reported", src: "inc42fy25" },
        { name: "Franchise stores", detail: "A small franchise commission line appears in analyst models; scale not established", label: "analysis" },
        { name: "Repeat buyers", detail: "Repeat customers drove more than half of FY26 revenue, per the chairman's letter", label: "verified", src: "ar26" }
      ],
      costs: [
        { name: "Gold, diamonds and gems", detail: "Cost of materials consumed was ₹2,204.35 crore in FY26 (consolidated), the largest cost by far", label: "verified", src: "ar26" },
        { name: "People", detail: "Employee benefits expense of ₹282.44 crore in FY26, including a front-loaded ESOP charge of about ₹92.7 crore", label: "verified", src: "ar26" },
        { name: "Stores and leases", detail: "Depreciation and amortisation rose to ₹209.93 crore in FY26 from ₹147.49 crore as stores were added", label: "verified", src: "ar26" },
        { name: "Advertising", detail: "6.6% of sales in FY26, down from 9.0% in FY25", label: "verified", src: "ar26" },
        { name: "Interest", detail: "Finance costs of ₹210.41 crore in FY26", label: "verified", src: "ar26" }
      ]
    }
  },

  founders: [
    { name: "Gaurav Singh Kushwaha", role: "Founder, Chairman and Managing Director", bio: "B.Tech in computer science and engineering from IIT Delhi. Worked at Amazon before founding BlueStone in 2011. Held 16% of equity shares at 31 March 2026 after the IPO.", label: "verified", src: "ar26" },
    { name: "Vidya Nataraj", role: "Co-founder", bio: "Named as co-founder in 2014 and 2016 funding reports. Her background is not described in the sources reviewed.", label: "reported", src: "vcpost" }
  ],
  origin: "BlueStone started in 2011 as a purely online jewellery brand, betting that shoppers who had grown comfortable buying electronics and fashion online would do the same for jewellery. It built its own manufacturing early, and in 2018 opened its first store in New Delhi to become an omnichannel retailer.",
  originSrc: "entre2023",

  timeline: [
    { date: "2011", title: "Founded in Bengaluru", detail: "First office in Bangalore; launched as an online jewellery brand.", label: "verified", src: "ar26" },
    { date: "2014-03", title: "Second funding round", detail: "₹60 crore ($10 million) led by Kalaari Capital, with Accel and Saama Capital.", label: "reported", src: "vcpost" },
    { date: "2015", title: "Second manufacturing unit", detail: "Another manufacturing unit set up in Mumbai.", label: "verified", src: "ar26" },
    { date: "2018", title: "First store", detail: "First exclusive brand outlet opens in New Delhi, starting the omnichannel model.", label: "verified", src: "ar26" },
    { date: "2022-03", title: "Hero Enterprise round", detail: "$30 million from Sunil Kant Munjal at a reported $410 million valuation; about 70 stores.", label: "reported", src: "inc42hero" },
    { date: "2023-09", title: "₹550 crore round", detail: "Nikhil Kamath, Ranjan Pai and Info Edge reported at about ₹100 crore each; 175 stores.", label: "reported", src: "bt2023" },
    { date: "2024-08", title: "Pre-IPO round", detail: "₹900 crore from Prosus, Peak XV, Steadview and others at a reported $970 million valuation.", label: "reported", src: "inc42pre" },
    { date: "2025-08", title: "Listed on NSE and BSE", detail: "₹1,540.65 crore IPO at ₹517 a share, subscribed 1.94 times; opened at ₹510 on NSE.", label: "reported", src: "chitt" },
    { date: "2026-04", title: "First full-year profit", detail: "FY26 consolidated revenue ₹2,436.42 crore and profit ₹13.18 crore.", label: "verified", src: "ar26" },
    { date: "2026-10", title: "Q2 FY27 results", detail: "Revenue up 45% to ₹745 crore; consolidated loss of ₹4.4 crore; 379 stores in 146 cities.", label: "reported", src: "inc42q2" }
  ],

  capital: [
    { id: "r2012", date: "2012", round: "Series A", amount: "₹30 cr", investors: ["Accel", "Saama Capital"], label: "reported", src: "indret", note: "Indian Retailer said ₹30 crore was raised about two years before March 2014. Investors are inferred from the Series A holders listed in the FY26 annual report." },
    { id: "r2014", date: "2014-03", round: "Series B", amount: "$10M (₹60 cr)", investors: ["Kalaari Capital (lead)", "Accel", "Saama Capital"], label: "reported", src: "vcpost" },
    { id: "r2015", date: "2015-07", round: "Series C", amount: "$16M (₹100 cr)", investors: ["IvyCap Ventures", "Accel", "Dragoneer", "Kalaari Capital", "Saama Capital"], label: "reported", src: "inc42c", note: "Inc42 also listed Ratan Tata among the company's investors; his amount and timing were not given." },
    { id: "r2016", date: "2016-07", round: "Series D", amount: "$30M (₹200 cr)", investors: ["IIFL", "Accel", "Kalaari Capital", "RB Investments", "IvyCap Ventures"], label: "reported", src: "inc42d" },
    { id: "r2020", date: "2020-07", round: "Series E", amount: "~$2M", investors: ["Accel (lead)"], label: "reported", src: "inc42hero" },
    { id: "r2022", date: "2022-03", round: "Series F", amount: "$30M", investors: ["Sunil Kant Munjal (Hero Enterprise)"], label: "reported", src: "inc42hero", note: "Reported valuation $410 million. The FY26 annual report lists Munjal and other Hero partners as the only Series F holder." },
    { id: "r2023", date: "2023-09", round: "Series G", amount: "₹550 cr ($65M)", investors: ["Nikhil Kamath (~₹100 cr)", "Ranjan Pai (~₹100 cr)", "Info Edge Ventures (~₹100 cr)", "IIFL / 360 One", "Deepinder Goyal", "Amit Jain"], label: "reported", src: "bt2023", note: "Reported valuation about ₹3,600 crore ($440 million). The FY26 annual report lists NKSquared and a Kamath associate as Series G holders." },
    { id: "r2024", date: "2024-08", round: "Series H (pre-IPO)", amount: "₹900 cr", investors: ["Prosus (~₹350 cr)", "Peak XV Partners (₹200 cr+)", "Steadview Capital (₹200 cr+)", "Think Investments", "Pratithi Investments"], label: "reported", src: "inc42pre", note: "₹600 crore was new capital and the rest a secondary sale by earlier investors. Reported valuation $970 million." },
    { id: "ripo", date: "2025-08", round: "IPO", amount: "₹1,540.65 cr at ₹517 per share", investors: ["Public markets"], label: "reported", src: "chitt", note: "₹820 crore fresh issue and ₹720.65 crore offer for sale by existing shareholders." }
  ],
  capitalNote: {
    know: "The FY26 annual report lists NKSquared and a 'Kamath Associate' each holding 14,76,706 Series G preference shares at 31 March 2025. Business Today reported in September 2023 that Nikhil Kamath would invest about ₹100 crore in that round.",
    unclear: "The exact rupee amount each Kamath entity paid, the price per share, and whether either sold shares in the IPO's offer for sale. The ₹100 crore figure was reported before the round closed.",
    question: "Which RHP tables (pre-issue shareholding and the selling shareholders' cost of acquisition) would confirm the price NKSquared paid and whether it sold?"
  },

  financials: {
    unit: "₹ crore",
    note: "FY25 and FY26 are consolidated figures from the FY26 annual report. FY22 to FY24 come from press reports of regulatory filings and the IPO papers; treat them as reported. EBITDA is as reported under Ind AS, which adds back store lease costs; the company's own pre-Ind AS EBITDA is lower. FY22 to FY24 operating cash flow was not found in the sources reviewed.",
    years: [
      { fy: "FY22", revenue: 461.3, loss: 1268.4, lossNote: "Includes a one-time non-cash charge of about ₹1,209 crore from a change in the fair value of shares; excluding it the loss was about ₹59 crore", expenses: 1739, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42fy23" },
      { fy: "FY23", revenue: 770.7, loss: 167.24, expenses: 955.1, ebitda: -56.03, ocf: null, units: null, label: "reported", src: "inc42fy23", srcEbitda: "chitt" },
      { fy: "FY24", revenue: 1265.8, loss: 142.24, expenses: 1445.7, ebitda: 53.05, ocf: null, units: null, stores: 192, label: "reported", src: "inc42fy24", srcEbitda: "chitt" },
      { fy: "FY25", revenue: 1770.0, loss: 221.84, expenses: 2049.93, ebitda: 73.16, ocf: -665.83, units: null, stores: 275, label: "verified", src: "ar26" },
      { fy: "FY26", revenue: 2436.42, loss: null, profit: 13.18, expenses: 2467.27, ebitda: 383.94, ocf: -199.09, units: null, stores: 340, label: "verified", src: "ar26" }
    ],
    latestQuarter: { period: "Q2 FY27 (Jul to Sep 2026)", revenue: 745, loss: 4.4, lossPrior: 52.1, label: "reported", src: "inc42q2" }
  },

  market: {
    context: "Indian jewellery is a large market long dominated by family jewellers and big gold chains. The company bets on everyday and studded jewellery, which management says is growing faster than wedding gold. Gold prices rose nearly 80% over the 18 months to mid 2026, which pushes up ticket sizes and squeezes entry price points.",
    contextLabel: "reported",
    peers: [
      { name: "BlueStone", type: "Digital-first omnichannel jeweller", notes: "Makes 95%+ of its jewellery in-house; claims a 28 to 32% share among omnichannel jewellery players in 2024 (Redseer).", label: "verified", src: "ar26" },
      { name: "CaratLane (Titan)", type: "Digital-first omnichannel jeweller", notes: "The closest like-for-like rival, backed by the balance sheet of Titan.", label: "analysis" },
      { name: "Tanishq (Titan)", type: "National jewellery chain", notes: "The largest organised brand, strong in wedding and gold jewellery.", label: "analysis" },
      { name: "Kalyan Jewellers (Candere)", type: "Listed jewellery chain with an online brand", notes: "Gold-heavy chain that owns the online brand Candere.", label: "analysis" },
      { name: "Senco Gold", type: "Listed regional chain", notes: "East India focused chain; a listed comparison for store economics.", label: "analysis" }
    ],
    risks: [
      "Sharp gold price moves raise ticket sizes, can push shoppers out of entry price points and change the value of inventory.",
      "A falling share of studded jewellery lowers gross margin, because plain gold carries thinner margins.",
      "Heavy inventory ties up cash: closing inventory was about ₹2,672 crore in FY26, roughly 400 days, per ICICI Securities.",
      "Larger, richer rivals such as Titan's brands can match designs and spend more on stores."
    ]
  },

  view: {
    strengths: [
      "Revenue from operations more than tripled from ₹770.7 crore in FY23 to ₹2,436.42 crore in FY26.",
      "FY26 was the first full year of profit (₹13.18 crore consolidated) and Ind AS EBITDA rose to ₹383.94 crore from ₹73.16 crore.",
      "Advertising fell to 6.6% of sales from 9.0% while more than half of revenue came from returning customers."
    ],
    risks: [
      "Operating cash flow was still negative ₹199.09 crore in FY26, because jewellery stock soaks up cash as stores open and gold gets dearer.",
      "The profit is thin and fragile: Q2 FY27 slipped back to a ₹4.4 crore consolidated loss.",
      "Studded share fell to about 60% of FY26 sales from 68%, pulling gross margin down."
    ],
    questions: [
      "How much of FY26 profit came from inventory gains on rising gold (about ₹150 crore per ICICI Securities) rather than the core business?",
      "When ESOP charges fall from about ₹92.7 crore, how much of that reaches profit?",
      "Will the 65 stores opened in FY26 mature as fast as the older cohorts management highlights?"
    ],
    verdict: "BlueStone has shown that an online jeweller can scale stores and reach a reported profit. The open questions are cash and quality of earnings: inventory keeps cash flow negative, and gold price gains flattered FY26. Watch whether profit holds when gold stops rising."
  },

  related: ["house-of-rare-rare-rabbit", "subko-coffee", "infra-market", "nazara-technologies"]
};

TSF.caseList.push({
  id: "case-003",
  caseNo: "Case 003",
  slug: "the-sparkle-test",
  dossier: "bluestone",
  title: "The Sparkle Test",
  dek: "An online shop for diamonds decides it needs hundreds of real stores. Work out who it is, who paid for the shelves, and whether the profit is real.",
  teaser: "A jeweller born on the internet, now with stores in over a hundred cities and a fresh stock listing. Did gold prices make or break its first profit?",
  hook: "A web jeweller takes on the stock market.", icon: "gem",
  sector: "Consumer retail",
  fund: "NKSquared",
  difficulty: "Intermediate",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "2011 in Bengaluru, by an IIT Delhi computer science graduate who had worked at Amazon", label: "verified", src: "ar26" },
        { k: "Problem", v: "Saw jewellery as an old-fashioned, offline category with little choice, and started as a purely online brand", label: "reported", src: "entre2023" },
        { k: "Customers", v: "Shoppers buying everyday diamond and gold jewellery, with more than half of revenue from returning buyers", label: "verified", src: "ar26" },
        { k: "Milestone", v: "Opened its first store in New Delhi in 2018, seven years after launching online", label: "verified", src: "ar26" },
        { k: "Milestone", v: "The chairman of Hero Enterprise put in $30 million in 2022; Ratan Tata was an earlier backer", label: "reported", src: "inc42hero" },
        { k: "Visual clue", v: "A stock market debut in August 2025 at ₹517 a share, opening slightly below the issue price", label: "reported", src: "chitt" }
      ],
      question: "Which company is this?",
      options: ["CaratLane", "BlueStone", "Candere", "Melorra"],
      answer: 1, points: 100,
      explain: "BlueStone was founded in 2011 by Gaurav Singh Kushwaha, an IIT Delhi graduate who had worked at Amazon. It opened its first store in New Delhi in 2018, took $30 million from Sunil Kant Munjal of Hero Enterprise in 2022 and listed in August 2025 at ₹517. CaratLane is owned by Titan and is not separately listed."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founders", accent: "#c9461f",
      intro: "Reveal the founders' files one at a time, then rebuild how an online shop grew into a store chain.",
      originQ: {
        question: "How did the company first sell its jewellery?",
        options: ["Through a chain of wedding jewellery showrooms", "As a purely online brand", "Wholesale to family jewellers", "Through a gold loan and exchange business"],
        answer: 1, points: 50,
        explain: "The founder has said the company started as a purely online brand, betting that shoppers who trusted the internet for electronics and fashion would buy jewellery too. Its first store came only in 2018.",
        src: "entre2023"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Still online only, raises ₹60 crore led by Kalaari Capital", date: "2014-03", src: "vcpost" },
          { id: "b", text: "Raises about ₹200 crore in a Series D led by IIFL and Accel", date: "2016-07", src: "inc42d" },
          { id: "c", text: "Runs about 70 stores and takes $30 million from Hero Enterprise's chairman", date: "2022-03", src: "inc42hero" },
          { id: "d", text: "Reaches 175 stores as a ₹550 crore round comes together", date: "2023-09", src: "bt2023" },
          { id: "e", text: "Ends the year with 340 stores across 134 cities", date: "2026-03", src: "ar26" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "Thirteen years of funding, from a small online start to a ₹1,540 crore IPO. Rebuild the sequence, match the backers, and test a claim.",
      orderQ: {
        question: "Arrange these funding events from earliest to latest.",
        ids: ["r2014", "r2016", "r2022", "r2023", "r2024"],
        points: 120
      },
      matchQ: {
        question: "Match each round to its lead or largest named backer.",
        pairs: [
          { round: "r2014", answer: "Kalaari Capital" },
          { round: "r2022", answer: "Sunil Kant Munjal" },
          { round: "r2024", answer: "Prosus" }
        ],
        choices: ["Kalaari Capital", "Sunil Kant Munjal", "Prosus", "Iron Pillar"],
        points: 30
      },
      sleuthQ: {
        question: "One of these statements was an estimate made before the numbers were final. Which one?",
        options: [
          { text: "Kalaari Capital led a $10 million round in March 2014.", label: "reported" },
          { text: "Revenue for FY22 would be about ₹500 crore (said in March 2022).", label: "estimated" },
          { text: "The August 2024 round was ₹900 crore, of which ₹600 crore was new capital.", label: "reported" },
          { text: "The IPO was priced at ₹517 a share.", label: "reported" }
        ],
        answer: 1, points: 80,
        explain: "In March 2022 the financial year had not closed, and Inc42 described ₹500 crore as an estimate. The filed figure later came in at ₹461.3 crore of operating revenue. The other three describe completed transactions.",
        src: "inc42hero"
      },
      gapQ: {
        question: "Which detail about the Kamath investment is NOT confirmed in the sources reviewed?",
        options: ["That NKSquared held Series G shares", "The number of Series G shares NKSquared held", "The exact rupee amount NKSquared paid", "The year of the Series G round"],
        answer: 2, points: 60,
        explain: "The annual report names NKSquared and lists 14,76,706 Series G shares, and the round was reported in September 2023. The ₹100 crore figure came from a press report before the round closed and covers Kamath overall, not NKSquared alone. The IPO prospectus cost-of-acquisition table is where to check."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "How does a jeweller make money, and where does it go? Sort what is disclosed from what is inference.",
      customerQ: {
        question: "Who is the company's paying customer?",
        options: ["Wholesale jewellers who resell its pieces", "Individual shoppers, online and in its own stores", "Banks that lend against gold", "Overseas diamond buyers"],
        answer: 1, points: 40,
        explain: "It designs, makes and sells its own jewellery directly to consumers. In FY25 about 93% of revenue came through stores and other offline channels and about 6.7% online."
      },
      classifyQ: {
        question: "Label each statement. Is it disclosed or reported, or is it analysis?",
        items: [
          { text: "FY26 consolidated revenue from operations was ₹2,436.42 crore.", answer: "verified", src: "ar26" },
          { text: "Nikhil Kamath was to invest about ₹100 crore in the 2023 round.", answer: "reported", src: "bt2023" },
          { text: "Older stores will keep getting more profitable as they age.", answer: "analysis" },
          { text: "More than 95% of the company's jewellery is made in-house.", answer: "verified", src: "ar26" },
          { text: "Online sales will become the main channel again.", answer: "analysis" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing the company's profitability.",
        options: ["The price of gold", "The share of studded (diamond and gemstone) pieces in sales", "Number of app downloads", "The level of the Nifty index"],
        correct: [0, 1], points: 60,
        explain: "Materials are by far the biggest cost, so gold prices move costs, ticket sizes and inventory values. Studded pieces carry higher margins than plain gold: when the studded share fell to about 60% in FY26, gross margin slipped. App downloads and the index level do not set day-to-day profit."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Five years of numbers. Switch between years, then answer three questions. Two of them reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using consolidated revenue from operations, roughly how fast did the company grow in FY26?",
        options: ["About 22%", "About 38%", "About 48%", "About 66%"],
        answer: 1, points: 60,
        explain: "₹2,436.42 crore over ₹1,770.00 crore is 37.7% growth. Revenue in the March 2026 quarter alone grew about 48%, but one quarter is not the full year. Always check which period a growth figure uses."
      },
      reasonQ: {
        question: "The FY22 loss was ₹1,268 crore and the FY23 loss ₹167 crore, an 86% drop. What would you want to know before calling that a turnaround?",
        options: [
          { text: "Whether FY22 included a one-time, non-cash charge", good: true },
          { text: "What the loss was in each year once one-off items are removed", good: true },
          { text: "Whether costs grew faster or slower than revenue", good: true },
          { text: "How many followers the brand has on Instagram", good: false },
          { text: "What the gold price was on the day results came out", good: false }
        ],
        points: 30, bonus: 40,
        explain: "FY22 carried a one-time charge of about ₹1,209 crore from a change in the fair value of shares. Without it, the FY22 loss was about ₹59 crore, so the underlying loss actually grew in FY23. Social reach and a single day's gold price say little about financial health."
      },
      cashQ: {
        question: "FY26 showed a profit of ₹13.18 crore, but operating cash flow was an outflow of ₹199.09 crore. What is the most careful reading?",
        options: [
          { text: "The profit must be an accounting error.", score: 0, note: "No: profit and cash flow often differ. The gap has a clear cause in working capital." },
          { text: "The business is profitable on paper, but cash is going into jewellery stock for new stores and dearer gold. Watch inventory and whether gold gains flattered profit.", score: 2, note: "This is the careful reading. Closing inventory was about ₹2,672 crore, roughly 400 days, and inventory gains were about ₹150 crore in FY26, per ICICI Securities." },
          { text: "Cash flow does not matter once a company is listed.", score: 0, note: "It matters a great deal: negative operating cash flow means borrowing or raising more money." },
          { text: "The company should stop opening stores immediately.", score: 1, note: "Partly fair as a worry, but new stores drive growth. The question is how fast they turn stock into sales." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "The company does not compete alone, and the price of gold shapes everyone's shelves. Compare the models and find the squeeze.",
      compareQ: {
        question: "Why might a jeweller focused on everyday studded pieces earn a higher gross margin than one selling mostly plain gold?",
        options: ["Gold is exempt from tax", "Design and stones add value beyond the metal, while plain gold is priced close to its metal value", "Studded jewellery needs no inventory", "Diamond prices are fixed by the government"],
        answer: 1, points: 60, label: "analysis",
        explain: "Shoppers can compare plain gold almost gram for gram, so margins are thin. Design, diamonds and gemstones are harder to compare. This is analysis, supported by ICICI Securities noting that a lower studded mix cut gross margin in FY26."
      },
      tensionQ: {
        question: "Gold prices rose sharply during FY26. What did the company have to do at the cheaper end of its range?",
        options: ["Stop selling gold altogether", "Redesign and refill its entry-level price points", "Close its online store", "Cut prices on all diamond pieces by half"],
        answer: 1, points: 60,
        explain: "The annual report says high gold prices pushed products out of entry-level price points across the industry. Because it designs and makes in-house, the company redesigned those pieces, and expects the benefit to show in FY27.",
        src: "ar26"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate this jeweller further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["cash", "profit", "revenue", "margin", "ebitda", "store", "inventor", "gold", "studded", "repeat", "growth", "esop", "advertis"],
      riskWords: ["risk", "gold", "inventor", "compet", "titan", "depend", "fragile", "uncertain", "dilut", "debt"],
      points: 60, bonus: 60,
      brief: [
        { big: "₹2,436.42 cr", text: "FY26 consolidated revenue from operations, up 37.7%", label: "verified", src: "ar26" },
        { big: "₹13.18 cr", text: "FY26 consolidated profit, the first full-year profit", label: "verified", src: "ar26" },
        { big: "-₹199.09 cr", text: "FY26 operating cash flow, still an outflow", label: "verified", src: "ar26", neg: true },
        { big: "340", text: "Stores across 134 cities at 31 March 2026", label: "verified", src: "ar26" }
      ]
    },
    { n: 8, slug: "briefing", type: "briefing", title: "The Final Briefing", accent: "#a8842f" }
  ],

  badges: [
    { id: "investigator", name: "The Investigator", desc: "Completed a full company investigation.", glyph: "I" },
    { id: "money", name: "Follow the Money", desc: "Rebuilt the funding timeline in order.", glyph: "₹" },
    { id: "numbers", name: "Numbers Person", desc: "Saw the gap between profit and cash.", glyph: "%" },
    { id: "sleuth", name: "Source Sleuth", desc: "Spotted the estimate among reported facts.", glyph: "§" },
    { id: "mapper", name: "Market Mapper", desc: "Worked out how gold prices squeeze a jeweller.", glyph: "◇" },
    { id: "diligence", name: "Due Diligence", desc: "Wrote an investment case citing evidence and risk.", glyph: "✓" }
  ]
});
