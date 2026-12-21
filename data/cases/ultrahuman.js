/*
  CASE 006 DOSSIER AND INVESTIGATION: Ultrahuman
  Every fact carries a label and a source id.
  Labels: verified | reported | estimated | analysis | nd (not disclosed)
  Figures in ₹ crore unless stated. Indian financial year: FY25 = April 2024 to March 2025.
*/
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["ultrahuman"] = {
  id: "ultrahuman",
  name: "Ultrahuman",
  tagline: "A Bengaluru health wearable that earns most of its money in America, and had to fight its way back in.",
  hq: "Bengaluru, Karnataka",
  founded: 2019,
  listed: null,
  vehicle: "Rainmatter / Nithin Kamath",
  accent: "#3d6fb0",
  updated: "2026-12-02",

  sources: {
    wiki: { title: "Ultrahuman", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ultrahuman", date: "2026-11", kind: "tertiary" },
    prfy25: { title: "Ultrahuman Delivers Record FY25 Profits as Subscription Engine Accelerates", publisher: "Ultrahuman (press release)", url: "https://cyborg.ultrahuman.com/press-releases/ultrahuman-delivers-record-fy25-profits-as-subscription-engine-accelerates", date: "2025-09-22", kind: "primary" },
    nasdaq22: { title: "Funding update: Marquee tech founders and investors join Ultrahuman's Series A", publisher: "Nasdaq (News Direct press release)", url: "https://www.nasdaq.com/press-release/funding-update:-marquee-tech-founders-and-investors-join-ultrahumans-series-a-2022-05", date: "2022-05-12", kind: "primary" },
    rm: { title: "Rainmatter portfolio: health", publisher: "Rainmatter", url: "https://rainmatter.com/health/", date: "2026-12-02", kind: "primary" },
    tc2021: { title: "Ultrahuman raises $17.5M, touting a wearable blood glucose tracker", publisher: "TechCrunch", url: "https://techcrunch.com/?p=2190036", date: "2021-08-16", kind: "secondary" },
    inc17: { title: "Zomato Acquires Runnr To Boost Food Delivery", publisher: "Inc42", url: "https://inc42.com/?p=102898", date: "2017-09-14", kind: "secondary" },
    ent24: { title: "Ultrahuman raises $35 Mn in Series B round", publisher: "Entrackr", url: "https://entrackr.com/2024/03/ultrahuman-raises-35-mn-in-series-b-round/", date: "2024-03-20", kind: "secondary" },
    ent24b: { title: "Decoding Ultrahuman's Series B: Deepinder Goyal pumped in $10 Mn", publisher: "Entrackr", url: "https://entrackr.com/2024/05/decoding-ultrahumans-series-b-deepinder-goyal-pumped-in-10-mn/", date: "2024-05-28", kind: "secondary" },
    ent25: { title: "Ultrahuman income jumps 15x to Rs 107 Cr in two fiscal years", publisher: "Entrackr", url: "https://entrackr.com/fintrackr/ultrahuman-income-jumps-15x-to-rs-107-cr-in-two-fiscal-years-8645920", date: "2025-01-23", kind: "secondary" },
    entfy25: { title: "Ultrahuman reports Rs 565 Cr revenue and Rs 73 Cr profit in FY25", publisher: "Entrackr", url: "https://entrackr.com/fintrackr/ultrahuman-reports-rs-565-cr-revenue-and-rs-73-cr-profit-in-fy25-10485974", date: "2025-09-22", kind: "secondary" },
    incfy25: { title: "Ultrahuman Rings In INR 73 Cr Profit On 5X Revenue Surge", publisher: "Inc42", url: "https://inc42.com/?p=532444", date: "2025-09-22", kind: "secondary" },
    entint: { title: "Ultrahuman projects Rs 1,100 Cr revenue in FY26, eyes deeper international expansion", publisher: "Entrackr", url: "https://entrackr.com/interview/ultrahuman-projects-rs-1100-cr-revenue-in-fy26-eyes-deeper-international-expansion-10543504", date: "2025-10-09", kind: "secondary" },
    debt25: { title: "Ultrahuman Raises ₹100 Cr in Debt from Alteria Capital", publisher: "Entrepreneur India", url: "https://india.entrepreneur.com/news-and-trends/ultrahuman-raises-rs100-cr-in-debt-from-alteria-capital/499866", date: "2025-11-20", kind: "secondary" },
    tg25: { title: "Oura lawsuit bans rival Ultrahuman in the US: what that means for your smart ring", publisher: "Tom's Guide", url: "https://www.tomsguide.com/wellness/smart-rings/oura-lawsuit-bans-rival-ultrahuman-in-the-us-what-that-means-for-your-smart-ring-and-the-best-alternatives", date: "2025-10-23", kind: "secondary" },
    aa25: { title: "One smart ring brand is gone from the US, and another just cut a deal", publisher: "Android Authority", url: "https://www.androidauthority.com/ultrahuman-us-ban-3609467/", date: "2025-10-22", kind: "secondary" },
    bw26: { title: "Ultrahuman Raises Rs 400 Cr Series C To Expand Global Wearables Business", publisher: "BW Disrupt", url: "https://www.bwdisrupt.com/article/ultrahuman-raises-rs-400-cr-series-c-to-expand-global-wearables-business-598408", date: "2026-03-20", kind: "secondary" },
    ent26: { title: "Ultrahuman raises $70 Mn from Qualcomm, Alpha Wave, Nexus and others", publisher: "Entrackr", url: "https://entrackr.com/news/ultrahuman-raises-70-mn-from-qualcomm-alpha-wave-nexus-and-others-12489004", date: "2026-09-03", kind: "secondary" },
    inc26: { title: "Ultrahuman Bags $70 Mn To Build An Integrated Healthtech Platform", publisher: "Inc42", url: "https://inc42.com/buzz/ultrahuman-bags-70-mn-to-build-an-integrated-healthtech-platform/", date: "2026-09-03", kind: "secondary" }
  },

  company: {
    summary: "Ultrahuman designs and sells health wearables: the Ring Air and Ring PRO smart rings, the M1 continuous glucose monitor, an indoor air monitor called Ultrahuman Home and a blood testing service called Blood Vision. Most of its revenue comes from ring sales, with paid software add-ons layered on top. The US is its biggest market.",
    facts: [
      { k: "What it sells", v: "Smart rings (Ring Air, Ring PRO), the M1 glucose monitor, Ultrahuman Home and Blood Vision tests", label: "reported", src: "wiki" },
      { k: "Biggest product", v: "Smart rings were 91.3% of FY25 operating revenue", label: "verified", src: "prfy25" },
      { k: "Where it sells", v: "US 61.4% of FY25 revenue, Middle East 5.9%, UK 4.5%, India 2.7%", label: "reported", src: "entfy25" },
      { k: "Users", v: "Over 500,000 users, adding about 70,000 a month (founder, October 2025)", label: "reported", src: "entint" },
      { k: "Manufacturing", v: "First UltraFactory in Bengaluru (2022); a factory in Plano, Texas with partner SVTronics", label: "reported", src: "wiki" },
      { k: "Legal setback", v: "A US trade ruling for rival Oura stopped imports of its Ring Air from October 2025", label: "reported", src: "tg25" }
    ],
    model: {
      customer: "Individual consumers, mostly in the US", customerLabel: "reported", customerSrc: "entfy25",
      note: "Ring sales dominate. The company's own FY25 release puts subscriptions at only $3.2M of $64M, while the founder later said subscriptions were 16% of revenue. The two figures cover different periods and should be checked against the FY26 filing.",
      streams: [
        { name: "Smart rings", detail: "₹516 crore in FY25, 91.3% of operating revenue", label: "verified", src: "prfy25" },
        { name: "Subscriptions and PowerPlugs", detail: "₹28.9 crore in FY25: paid add-ons such as Cycle and Ovulation Pro and AFib detection", label: "reported", src: "incfy25" },
        { name: "Other devices and services", detail: "About ₹20 crore in FY25: M1 glucose monitor, Ultrahuman Home, Blood Vision", label: "reported", src: "entfy25" },
        { name: "Retail partnerships", detail: "Selling through big-box US stores after the Ring PRO launch", label: "analysis" }
      ],
      costs: [
        { name: "Materials", detail: "Cost of materials consumed ₹175.4 crore in FY25", label: "reported", src: "incfy25" },
        { name: "Selling and distribution", detail: "₹98.4 crore in FY25, up from ₹15 crore in FY24", label: "reported", src: "incfy25" },
        { name: "People", detail: "Employee benefit expenses ₹51.6 crore in FY25", label: "reported", src: "incfy25" },
        { name: "Legal and redesign", detail: "Patent litigation with Oura and the cost of redesigning the ring for the US", label: "analysis" }
      ]
    }
  },

  founders: [
    { name: "Mohit Kumar", role: "Co-founder and CEO", bio: "Founded the Bengaluru delivery startup Runnr in 2015 and stayed on as its CEO after Zomato acquired it in September 2017.", label: "reported", src: "inc17" },
    { name: "Vatsal Singhal", role: "Co-founder", bio: "Co-founded Runnr with Mohit Kumar in 2015, then co-founded Ultrahuman with him in 2019.", label: "reported", src: "wiki" }
  ],
  originSrc: "tc2021",
  origin: "The founders started in 2019 with a fitness app offering workouts, mindfulness and sleep content. In 2021 they added their first hardware: a skin patch that tracks blood glucose, sold with a paid coaching subscription and pitched as a 'metabolic fitness platform'. The smart ring came next, after the April 2022 purchase of LazyCo, a company that had built one.",

  timeline: [
    { date: "2019", title: "Ultrahuman founded", detail: "Started in Bengaluru by Mohit Kumar and Vatsal Singhal, who earlier built Runnr.", label: "reported", src: "wiki" },
    { date: "2021-01", title: "App launch at CES", detail: "The Ultrahuman app is launched at CES.", label: "reported", src: "wiki" },
    { date: "2021-06", title: "M1 glucose monitor", detail: "Launches the M1 continuous glucose monitor, first called Cyborg.", label: "reported", src: "wiki" },
    { date: "2021-08", title: "$17.5M round", detail: "Alpha Wave Incubation, Steadview, Nexus, Blume and iSeed invest.", label: "reported", src: "tc2021" },
    { date: "2022-04", title: "Buys LazyCo", detail: "Acquires a wearables company that had developed an AI smart ring.", label: "reported", src: "wiki" },
    { date: "2022-05", title: "Angels join, including Rainmatter", detail: "Nithin Kamath (via Rainmatter), Balaji Srinivasan and Groww's founders invest an undisclosed sum.", label: "verified", src: "nasdaq22" },
    { date: "2024-03", title: "$35M Series B", detail: "Blume, Steadview, Nexus, Alpha Wave and Deepinder Goyal back a mix of equity and debt.", label: "reported", src: "ent24" },
    { date: "2025-09", title: "First profitable year", detail: "FY25 operating revenue $64M, up 5.4 times; net profit $8.2M.", label: "verified", src: "prfy25" },
    { date: "2025-10", title: "US import ban takes effect", detail: "The US International Trade Commission's ruling for Oura stops Ring Air imports into the US.", label: "reported", src: "tg25" },
    { date: "2026-03", title: "Series C and US return", detail: "Reported ₹400 crore Series C; redesigned Ring PRO re-enters the US.", label: "reported", src: "bw26" },
    { date: "2026-09", title: "$70M led by Qualcomm Ventures", detail: "Labcorp, Alpha Wave, Blume, Nexus and Alteria also join.", label: "reported", src: "ent26" }
  ],

  capital: [
    { id: "r2021", date: "2021-08", round: "Series A", amount: "$17.5M", investors: ["Alpha Wave Incubation (lead)", "Steadview Capital", "Nexus Venture Partners", "Blume Ventures", "iSeed"], label: "reported", src: "tc2021", note: "TechCrunch called this a Series B; Entrackr and the company call it the Series A. Total raised to date was $25M." },
    { id: "r2022", date: "2022-05", round: "Angel extension to Series A", amount: null, investors: ["Nithin Kamath (via Rainmatter)", "Balaji Srinivasan", "Groww founders", "Harshil Mathur", "Tanmay Bhat"], label: "verified", src: "nasdaq22", note: "The company's release called the amount undisclosed." },
    { id: "r2024", date: "2024-03", round: "Series B", amount: "$35M (about $25M equity, rest debt)", investors: ["Deepinder Goyal (₹83 cr)", "Alpha Wave (₹66.34 cr)", "Blume Ventures (₹29.86 cr)", "Steadview Capital (₹13.77 cr)", "Nexus Venture Partners (₹12.42 cr)"], label: "reported", src: "ent24b", note: "RoC filing: 6,979 Series B CCPS at ₹3,00,170 each, raising ₹209.4 crore. TheKredible estimated the post-money valuation at about ₹1,039 crore ($125M)." },
    { id: "r2025", date: "2025-11", round: "Venture debt", amount: "₹100 cr", investors: ["Alteria Capital"], label: "reported", src: "debt25" },
    { id: "r2026a", date: "2026-03", round: "Series C", amount: "About ₹400 cr ($48M)", investors: ["Not disclosed"], label: "reported", src: "bw26", note: "Reports said Premji Invest may have led; the founder denied its participation and did not name investors." },
    { id: "r2026b", date: "2026-09", round: "Growth round", amount: "$70M", investors: ["Qualcomm Ventures (lead)", "Labcorp", "Alpha Wave", "Blume Ventures", "Nexus Venture Partners", "Alteria"], label: "reported", src: "ent26", note: "Entrackr's own estimate put the post-money valuation at about $363M." }
  ],
  capitalNote: {
    know: "Nithin Kamath invested through Rainmatter in May 2022, as part of a group of angels who joined after the Series A, according to the company's own release. Rainmatter lists the company in its health portfolio, and 2026 coverage names Rainmatter Capital among its equity investors.",
    unclear: "How much Rainmatter paid, what stake it holds, and whether it put money into the 2024 or 2026 rounds. At the Series A, Entrackr reported Nexus at 20.12%, Alpha Wave at 11.14%, Blume at 8.89% and the two founders at 38.27%, but did not list Rainmatter.",
    question: "Which company filing, such as the shareholder list in the annual return, would show Rainmatter's exact holding?"
  },

  financials: {
    unit: "₹ crore",
    note: "All years from press reports of RoC filings; the FY25 headline also matches the company's own release in dollars. Sources differ slightly: Entrackr gave FY25 profit as ₹73 crore and Inc42 as ₹71.5 crore; an early Entrackr piece put FY24 operating revenue at ₹80 crore, later reports used ₹104.6 crore. The FY22 loss and all operating cash flows were not found in the sources reviewed. FY26 actuals had not been reported; the founder projected about ₹1,100 crore of revenue.",
    years: [
      { fy: "FY22", revenue: 7.38, loss: null, lossNote: "Not disclosed in the sources reviewed", expenses: null, ebitda: null, ocf: null, units: null, label: "reported", src: "ent24" },
      { fy: "FY23", revenue: 30, loss: 71, expenses: 101, ebitda: null, ocf: null, units: null, label: "reported", src: "ent24", srcExp: "ent25" },
      { fy: "FY24", revenue: 104.6, loss: 37.7, expenses: 146.4, ebitda: null, ocf: null, units: null, label: "reported", src: "incfy25" },
      { fy: "FY25", revenue: 564.7, loss: null, profit: 71.5, profitNote: "Includes a ₹32.7 crore tax credit gain; EBITDA margin 8.76%", expenses: 535.1, ebitda: null, ocf: null, units: null, label: "reported", src: "incfy25" }
    ],
    latestQuarter: null
  },

  market: {
    context: "Smart rings track sleep, heart rate and activity from the finger. The category is led by a few global brands, and patents on ring design and sensors have become a weapon: a US trade ruling can shut a company out of its largest market.",
    contextLabel: "analysis",
    peers: [
      { name: "Ultrahuman", type: "Smart ring and health platform", notes: "Profitable in FY25; most revenue from the US; returned there with the redesigned Ring PRO.", label: "reported", src: "entfy25" },
      { name: "Oura", type: "Smart ring leader", notes: "The ring maker that won the US patent case.", label: "reported", src: "tg25" },
      { name: "RingConn", type: "Smart ring challenger", notes: "Also sued by Oura, but settled with a licensing deal and kept selling in the US.", label: "reported", src: "aa25" },
      { name: "Samsung (Galaxy Ring)", type: "Big tech with a ring", notes: "Can bundle a ring with phones and watches.", label: "analysis" },
      { name: "Indian audio and wearable brands", type: "Low-price local rivals", notes: "Compete on price in India, a small market for Ultrahuman.", label: "analysis" }
    ],
    risks: [
      "Patent rulings can close a market overnight, as the US ban showed.",
      "Revenue leans on one product line: rings were over 90% of FY25 sales.",
      "Big technology companies can bundle rings with phones and watches.",
      "A March 2026 data breach exposed some users' personal data, which matters for a health company."
    ]
  },

  view: {
    strengths: [
      "Operating revenue grew about 5.4 times in FY25, to ₹564.7 crore, and the company turned a profit.",
      "Rare for an Indian hardware startup: it earns most of its money abroad, with the US at 61.4% of FY25 revenue.",
      "Raised fresh capital after the ban, including $70M led by Qualcomm Ventures in September 2026."
    ],
    risks: [
      "About ₹32.7 crore of the FY25 profit came from a tax credit, not from selling rings.",
      "The US import ban hit its biggest market for months; FY26 numbers will show the damage.",
      "Rings were 91.3% of FY25 revenue, so one product and one patent fight carry the business."
    ],
    questions: [
      "How much did FY26 revenue and profit fall, or not, during the US ban?",
      "Can subscriptions grow large enough to cushion ring sales?",
      "Does the redesigned Ring PRO hold up against any further patent claims?"
    ],
    verdict: "Ultrahuman proved that an Indian company can build a global health gadget and make money doing it. The FY25 profit is real but flattered by a tax credit, and the US ban tested the business at its peak. FY26 filings are the next thing to read."
  },

  related: []
};

TSF.caseList.push({
  id: "case-006",
  caseNo: "Case 006",
  slug: "the-ring-leader",
  dossier: "ultrahuman",
  title: "The Ring Leader",
  dek: "Two delivery-app founders build a health gadget you wear on a finger, sell most of it in America, then lose a patent fight. Work out who they are, who paid for it, and whether the profit is real.",
  teaser: "A Bengaluru wearable earns six of every ten rupees in the US, turns a profit, then gets shut out by a rival's patent. Can you name it?",
  hook: "A wearable locked out of its biggest market.", icon: "ring",
  sector: "Healthtech and wearables",
  fund: "Rainmatter",
  difficulty: "Intermediate",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "2019 in Bengaluru, by two founders whose earlier delivery startup was bought by Zomato", label: "reported", src: "wiki" },
        { k: "First hardware", v: "A skin patch that tracks blood glucose, launched in 2021", label: "reported", src: "tc2021" },
        { k: "Milestone", v: "Bought a company that had built an AI smart ring, in April 2022", label: "reported", src: "wiki" },
        { k: "Customers", v: "61.4% of FY25 revenue came from the US; India was only 2.7%", label: "reported", src: "entfy25" },
        { k: "Setback", v: "A US trade ruling won by a rival ring maker stopped imports of its ring in October 2025", label: "reported", src: "tg25" },
        { k: "Visual clue", v: "Listed in Rainmatter's health portfolio as 'CGM and Smart Rings for athletes'", label: "verified", src: "rm" }
      ],
      question: "Which company is this?",
      options: ["Oura", "Ultrahuman", "Noise", "RingConn"],
      answer: 1, points: 100,
      explain: "Ultrahuman was founded in 2019 by Mohit Kumar and Vatsal Singhal, who earlier built Runnr, which Zomato bought in 2017. It launched the M1 glucose patch in 2021, bought ring maker LazyCo in 2022, and lost a US patent case to Oura. RingConn, another ring maker, settled with Oura instead."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founders", accent: "#c9461f",
      intro: "Reveal the founders' files one at a time, then rebuild the company's story in the right order.",
      originQ: {
        question: "Before the smart ring, what was the company's first hardware product?",
        options: ["A fitness tracker for the wrist", "A skin patch that tracks blood glucose", "A smart weighing scale", "A home air purifier"],
        answer: 1, points: 50,
        explain: "In 2021 it launched a wearable patch that reads glucose in the fluid under the skin, sold with a paid coaching plan. The ring came after it bought LazyCo in 2022. An air monitor followed much later, in 2025.",
        src: "tc2021"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Zomato acquires the founders' earlier startup, Runnr", date: "2017-09", src: "inc17" },
          { id: "b", text: "The company's app is launched at CES", date: "2021-01", src: "wiki" },
          { id: "c", text: "Acquires LazyCo, a smart ring developer", date: "2022-04", src: "wiki" },
          { id: "d", text: "US import ban on its Ring Air takes effect", date: "2025-10", src: "tg25" },
          { id: "e", text: "Redesigned Ring PRO opens US pre-orders", date: "2026-03", src: "wiki" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "Five years of funding, from a glucose-patch pitch to a chipmaker-led round. Rebuild the sequence, match the backers, and test a claim.",
      orderQ: {
        question: "Arrange these funding events from earliest to latest.",
        ids: ["r2021", "r2022", "r2024", "r2025", "r2026b"],
        points: 120
      },
      matchQ: {
        question: "Match each round to the backer that defined it: the lead, or the biggest single cheque.",
        pairs: [
          { round: "r2021", answer: "Alpha Wave Incubation" },
          { round: "r2024", answer: "Deepinder Goyal" },
          { round: "r2026b", answer: "Qualcomm Ventures" }
        ],
        choices: ["Alpha Wave Incubation", "Deepinder Goyal", "Qualcomm Ventures", "Alteria Capital"],
        points: 30
      },
      sleuthQ: {
        question: "One of these statements is an estimate, not a disclosed figure. Which one?",
        options: [
          { text: "The 2024 round raised ₹209.4 crore through 6,979 preference shares.", label: "reported" },
          { text: "After the 2024 round the company was worth about ₹1,039 crore.", label: "estimated" },
          { text: "Alteria Capital lent ₹100 crore in November 2025.", label: "reported" },
          { text: "The September 2026 round raised $70 million.", label: "reported" }
        ],
        answer: 1, points: 80,
        explain: "Entrackr said the ₹1,039 crore valuation was based on TheKredible's estimates. The share allotment came from a filing with the Registrar of Companies, and the debt and the $70M round were announced deals.",
        src: "ent24b"
      },
      gapQ: {
        question: "Which detail about Rainmatter's investment is still undisclosed in the sources reviewed?",
        options: ["The year it invested", "Whose money it represents", "How much it invested and the stake it holds", "Which other angels invested alongside it"],
        answer: 2, points: 60,
        explain: "The company's May 2022 release names Nithin Kamath investing via Rainmatter, alongside Balaji Srinivasan and Groww's founders, but calls the amount undisclosed. No source reviewed gives the stake. The shareholder list in the company's annual return is where to check."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "How does a ring company make money, and where does it go? Sort what is disclosed from what is inference.",
      customerQ: {
        question: "Who is the company's main paying customer?",
        options: ["Hospitals buying devices for patients", "Individual consumers, mostly in the US", "Insurance companies in India", "Professional sports teams"],
        answer: 1, points: 40,
        explain: "Rings sold to individuals made up 91.3% of FY25 operating revenue, and the US accounted for 61.4% of revenue. Sports partnerships exist, but the money comes from consumers."
      },
      classifyQ: {
        question: "Label each statement. Is it verified, reported, or analysis?",
        items: [
          { text: "FY25 operating revenue was $64 million, per the company's release.", answer: "verified", src: "prfy25" },
          { text: "The US made up 61.4% of FY25 revenue.", answer: "reported", src: "entfy25" },
          { text: "Subscriptions will become the main profit engine.", answer: "analysis" },
          { text: "Selling and distribution costs were ₹98.4 crore in FY25.", answer: "reported", src: "incfy25" },
          { text: "The redesigned ring is safe from any future patent claim.", answer: "analysis" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing the company's profitability.",
        options: ["Access to the US market, which patent rulings decide", "How many rings it sells and what each costs to make", "The founders' social media following", "Festive season sales in India"],
        correct: [0, 1], points: 60,
        explain: "The US was 61.4% of revenue, so a ban there hits hardest, and rings were 91.3% of sales, so volume and materials cost set the margin. India was only 2.7% of FY25 revenue, so Indian festive sales barely move the total."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Four years of numbers, from a ₹7 crore startup to a profitable one. Switch between years, then answer three questions. Two of them reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using operating revenue, roughly how much did the company grow in FY25?",
        options: ["About 2 times", "About 3 times", "About 5.4 times", "About 10 times"],
        answer: 2, points: 60,
        explain: "₹564.7 crore over ₹104.6 crore is 5.4 times, matching the company's own $64M against $12M. One early report put FY24 revenue at ₹80 crore, which would make growth look bigger. Always check which base a growth figure uses."
      },
      reasonQ: {
        question: "FY25 was the first profitable year, with ₹71.5 crore of profit. What would you check before calling that profit durable?",
        options: [
          { text: "How much of the profit came from one-off items such as the ₹32.7 crore tax credit", good: true },
          { text: "How sales held up during the US import ban that began in October 2025", good: true },
          { text: "Whether cash from operations matched the profit, or got tied up in unsold stock", good: true },
          { text: "How many celebrities wear the ring", good: false },
          { text: "The ring's rating in app stores", good: false }
        ],
        points: 30, bonus: 40,
        explain: "One-off gains, a shock to the biggest market and cash conversion separate a lasting profit from a lucky year. Celebrity users and app ratings say little about whether the business earns money."
      },
      cashQ: {
        question: "Inc42 reported a ₹71.5 crore FY25 profit that included a ₹32.7 crore tax credit gain. What is the most careful reading?",
        options: [
          { text: "The business is hugely profitable and the tax credit does not matter.", score: 0, note: "No: the credit is close to half of the reported profit." },
          { text: "The operations made money, but a large part of the headline profit came from a tax item that may not repeat.", score: 2, note: "This is the careful reading. Total income of ₹580.8 crore minus ₹535.1 crore of expenses leaves about ₹46 crore before tax." },
          { text: "The company actually lost money in FY25.", score: 0, note: "No: income exceeded expenses even before the tax credit." },
          { text: "Profit will double again in FY26 because the founder projected it.", score: 1, note: "A projection made before the US ban bit is not a result. Wait for the filing." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "The company does not compete alone. Compare the business models and find the fight that shaped its year.",
      compareQ: {
        question: "What is the most plausible advantage a big phone maker such as Samsung brings to smart rings?",
        options: ["It cannot be sued over patents", "It can bundle a ring with phones and watches people already own", "Rings cost it nothing to make", "It has exclusive rights to sleep tracking"],
        answer: 1, points: 60, label: "analysis",
        explain: "A phone maker already sits in the customer's pocket and on their wrist, so a ring can plug into that system and its stores. That is analysis based on how the industry works, not a disclosed fact."
      },
      tensionQ: {
        question: "Which rival's patent win forced the company to stop selling its Ring Air in the US?",
        options: ["Samsung", "Oura", "RingConn", "Apple"],
        answer: 1, points: 60,
        explain: "The US International Trade Commission ruled for Oura, and its exclusion orders took effect in October 2025. RingConn, also sued, settled with a licensing deal and kept selling.",
        src: "aa25"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate this company further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["profit", "revenue", "ring", "subscri", "us ", "america", "export", "tax", "growth", "margin", "qualcomm", "oura", "patent"],
      riskWords: ["risk", "patent", "ban", "concentrat", "depend", "compet", "one-off", "tax", "breach", "uncertain", "dilut"],
      points: 60, bonus: 60,
      placeholder: "Example: Revenue grew 5.4 times to ₹564.7 crore in FY25 and the company turned a profit, but a tax credit flattered that profit and the US ban hit its biggest market...",
      brief: [
        { big: "₹564.7 cr", text: "FY25 operating revenue, up from ₹104.6 cr", label: "reported", src: "incfy25" },
        { big: "₹71.5 cr", text: "FY25 profit, the first profitable year", label: "reported", src: "incfy25" },
        { big: "₹32.7 cr", text: "Tax credit gain inside that FY25 profit", label: "reported", src: "incfy25", neg: true },
        { big: "61.4%", text: "Share of FY25 revenue from the US", label: "reported", src: "entfy25" }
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
