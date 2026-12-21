/*
  CASE 008: SolarSquare (SolarSquare Energy Pvt Ltd)
  Dossier plus 8-chapter investigation. Every fact carries a label and a source id.
  Labels: verified | reported | estimated | analysis | nd (not disclosed)
  Figures in ₹ crore unless stated. Indian financial year: FY25 = April 2024 to March 2025.
*/
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["solarsquare"] = {
  id: "solarsquare",
  name: "SolarSquare",
  tagline: "A profitable rooftop installer for factories that bet everything on Indian homes, and is now trying to make that bet pay.",
  hq: "Mumbai, Maharashtra",
  founded: 2015,
  listed: null,
  vehicle: "Gruhas (also Rainmatter)",
  accent: "#c98a1b",
  updated: "2026-12-02",

  sources: {
    tofler: { title: "SolarSquare Energy Private Limited: company profile", publisher: "Tofler (MCA data)", url: "https://www.tofler.in/solarsquare-energy-private-limited/company/U40104MH2015PTC264250", date: "2026", kind: "secondary" },
    gruhas: { title: "Gruhas | Venture Capital", publisher: "Gruhas", url: "https://www.gruhas.com/", date: "2026", kind: "primary" },
    tbi: { title: "IIT Bombay grads' rooftop solar startup SolarSquare", publisher: "The Better India", url: "https://thebetterindia.com/344429/solar-square-rooftop-panel-installation-iit-bombay-grads-neeraj-jain-shreya-mishra-nikhil-nahar", date: "2024-03-08", kind: "secondary" },
    tc2022: { title: "Good Capital, Chris Sacca's Lowercarbon back India's SolarSquare", publisher: "TechCrunch", url: "https://techcrunch.com/2022/06/09/good-capital-chris-saccas-lowercarbon-back-indias-solarsquare", date: "2022-06-09", kind: "secondary" },
    inc42a: { title: "SolarSquare bags INR 100 Cr to build consumer-centric solar solutions", publisher: "Inc42", url: "https://inc42.com/?p=365815", date: "2022-11-03", kind: "secondary" },
    eqmaga: { title: "SolarSquare raises Rs 100 Cr Series A round led by Elevation Capital (from Entrackr)", publisher: "EQ Mag Pro", url: "https://www.eqmagpro.com/solarsquare-raises-rs-100-cr-series-a-round-led-by-elevation-capital/", date: "2022-11-04", kind: "secondary" },
    inc42fs: { title: "How SolarSquare is helping Indians harvest solar power with its full-stack solutions", publisher: "Inc42", url: "https://inc42.com/?p=447723", date: "2024-03-15", kind: "secondary" },
    inc42bridge: { title: "SolarSquare nets $4.2 Mn to scale up its solar tech portfolio", publisher: "Inc42", url: "https://inc42.com/buzz/solarsquare-nets-4-2-mn-to-scale-up-its-solar-tech-portfolio/", date: "2024-05-16", kind: "secondary" },
    entrackrb: { title: "SolarSquare raises $40 Mn in Series B led by Lightspeed", publisher: "Entrackr", url: "https://entrackr.com/news/solarsquare-raises-40-mn-in-series-b-led-by-lightspeed-8431566", date: "2024-12-12", kind: "secondary" },
    entrackr24: { title: "SolarSquare bleeds in FY24 as losses surge 2.3X", publisher: "Entrackr", url: "https://entrackr.com/fintrackr/solarsquare-bleeds-in-fy24-as-losses-surge-23x-8742621", date: "2025-02-21", kind: "secondary" },
    decodeb: { title: "Decoding SolarSquare's Series B round, valuation and captable", publisher: "Entrackr", url: "https://entrackr.com/decoding/decoding-solarsquares-series-b-round-valuation-and-captable-9424228", date: "2025-06-26", kind: "secondary" },
    pvm2026: { title: "SolarSquare raises $53 million to scale residential solar platform", publisher: "pv magazine India", url: "https://www.pv-magazine-india.com/2026/06/16/solarsquare-raises-53-million-to-scale-residential-solar-platform/", date: "2026-06-16", kind: "secondary" },
    decodec: { title: "Decoding: SolarSquare valued at $470 Mn after Series C; co-founders retain 27.5% stake", publisher: "Entrackr", url: "https://entrackr.com/decoding/decoding-solarsquare-valued-at-470-mn-after-series-c-co-founders-retain-275-stake-12130732", date: "2026-07-03", kind: "secondary" },
    inc42fin: { title: "SolarSquare financials", publisher: "Inc42 company database", url: "https://inc42.com/company/solarsquare/financials/", date: "2026", kind: "tertiary" }
  },

  company: {
    summary: "SolarSquare, run by SolarSquare Energy Pvt Ltd in Mumbai, designs, installs, helps finance and maintains rooftop solar systems for Indian homes and housing societies. It does not make panels: it buys them from manufacturers and sells a finished, guaranteed system with EMI options and a five-year maintenance package. It began in 2015 selling rooftop solar to companies and turned to homes in late 2020.",
    facts: [
      { k: "What it sells", v: "Complete rooftop solar systems: consultation, 3D design, installation, financing help and maintenance", label: "reported", src: "pvm2026" },
      { k: "Whom it serves", v: "Homeowners and housing societies, about 80% of the business; the rest is commercial and industrial", label: "reported", src: "tbi" },
      { k: "Problem it set out to solve", v: "Rooftop solar in India was sold by scattered local installers; fewer than 1% of homes had it in 2022", label: "reported", src: "tc2022" },
      { k: "Scale", v: "Around 50,000 homes and a claimed annualised revenue run rate above ₹1,000 crore by June 2026", label: "reported", src: "pvm2026" },
      { k: "The subsidy", v: "Under PM Surya Ghar, a 3 kW home system gets ₹78,000 of central support on a kit costing about ₹2 lakh", label: "reported", src: "tbi" }
    ],
    model: {
      customer: "Homeowners and housing societies", customerLabel: "reported", customerSrc: "tbi",
      note: "Filings split revenue only into product sales and services. Financing and maintenance income are not broken out, so their size is our inference.",
      streams: [
        { name: "System sales", detail: "Installed rooftop systems: about ₹173 crore of FY24's ₹175 crore", label: "reported", src: "entrackr24" },
        { name: "Services", detail: "About ₹2 crore in FY24, down a third from FY23", label: "reported", src: "entrackr24" },
        { name: "Maintenance after year five", detail: "Five years of cleaning and checks are bundled; after that the fee is ₹10,000 a year", label: "reported", src: "inc42fs" },
        { name: "Financing", detail: "50 to 60% of buyers choose EMI through partner banks; any referral income is not disclosed", label: "analysis" }
      ],
      costs: [
        { name: "Materials", detail: "Panels and parts bought from makers such as Premier, Navitas, Adani and Rayzon: ₹134 crore in FY24", label: "reported", src: "entrackr24" },
        { name: "People", detail: "Employee costs doubled to ₹37 crore in FY24", label: "reported", src: "entrackr24" },
        { name: "Other overheads", detail: "₹50 crore of other expenses in FY24, which include operating overheads", label: "reported", src: "entrackr24" },
        { name: "Finance and rent", detail: "₹8 crore combined in FY24", label: "reported", src: "entrackr24" }
      ]
    }
  },

  founders: [
    { name: "Neeraj Jain", role: "Co-founder", bio: "Engineer with a banking background. Co-founded SolarSquare in 2015 at 26.", label: "reported", src: "tbi" },
    { name: "Nikhil Nahar", role: "Co-founder and whole-time director", bio: "Pune University graduate. Co-founded SolarSquare in 2015 at 27.", label: "reported", src: "tbi" },
    { name: "Shreya Mishra", role: "Co-founder and CEO", bio: "IIT Bombay graduate. Founded the fashion rental startup Flyrobe in 2015 and sold it in 2019, then joined SolarSquare in 2020.", label: "reported", src: "tbi" }
  ],
  originSrc: "tbi",
  origin: "Neeraj Jain and Nikhil Nahar started SolarSquare in 2015 to put solar panels on the roofs of large companies. The business was bootstrapped and profitable. In late 2020, after Shreya Mishra joined, the founders switched to selling rooftop solar to households, a move many in the industry thought risky because homes are small orders that need trust, financing and service.",

  timeline: [
    { date: "2015-05", title: "Company incorporated", detail: "SolarSquare Energy Pvt Ltd registered in Mumbai on 8 May 2015.", label: "reported", src: "tofler" },
    { date: "2020", title: "Turn to homes", detail: "Shreya Mishra joins; in late 2020 the company moves from corporate rooftops to households.", label: "reported", src: "tbi" },
    { date: "2022-06", title: "First institutional round", detail: "$4 million led by Good Capital. It was Lowercarbon Capital's first investment in India. More than 3,000 homes served.", label: "reported", src: "tc2022" },
    { date: "2022-11", title: "Series A", detail: "₹100 crore led by Elevation Capital and Lowercarbon Capital. Close to 5,000 homes installed.", label: "reported", src: "inc42a" },
    { date: "2024", title: "Buys PV Diagnostics", detail: "Acquires a solar consultancy to put service teams in more cities.", label: "reported", src: "inc42fs" },
    { date: "2024-05", title: "Gruhas comes in", detail: "$4.2 million in convertible debentures from Lowercarbon, Gruhas, Zerodha and Good Capital.", label: "reported", src: "inc42bridge" },
    { date: "2024-12", title: "Series B", detail: "$40 million led by Lightspeed. Over 20,000 homes and 200 housing societies served.", label: "reported", src: "entrackrb" },
    { date: "2026-06", title: "Series C", detail: "$53 million led by B Capital. Around 50,000 homes; claimed run rate above ₹1,000 crore.", label: "reported", src: "pvm2026" },
    { date: "2026-07", title: "Cap table decoded", detail: "Filings show the three co-founders together hold 27.54% after the Series C.", label: "reported", src: "decodec" }
  ],

  capital: [
    { id: "rseed", date: "2022-06", round: "Seed", amount: "$4M", investors: ["Good Capital (lead)", "Lowercarbon Capital", "Symphony Asia", "Rainmatter", "Better Capital", "Climate Angels"], label: "reported", src: "tc2022", note: "Entrackr put this round at ₹30 crore. Before it, the company was bootstrapped." },
    { id: "rseriesa", date: "2022-11", round: "Series A", amount: "₹100 cr ($12M)", investors: ["Elevation Capital (lead, ₹50 cr)", "Lowercarbon Capital (co-lead)", "Good Capital", "Rainmatter", "Zerodha"], label: "reported", src: "eqmaga", note: "Fintrackr estimated the post-allotment valuation at about ₹420 crore ($52M)." },
    { id: "rgruhas", date: "2024-05", round: "Bridge (convertible debentures)", amount: "$4.2M (about ₹35 cr)", investors: ["Lowercarbon Capital (₹20.74 cr)", "Gruhas Proptech (₹6.22 cr)", "Zerodha (₹3.98 cr)", "Good Capital (₹3.32 cr)"], label: "reported", src: "inc42bridge", note: "7,589 compulsorily convertible debentures that convert in the next qualified round. Entrackr later folded this into the early phase of the Series B." },
    { id: "rseriesb", date: "2024-12", round: "Series B", amount: "$40M", investors: ["Lightspeed (lead)", "Lightrock", "Elevation Capital", "Lowercarbon Capital", "Rainmatter", "Gruhas Proptech"], label: "reported", src: "entrackrb", note: "Entrackr estimated the post-round valuation at ₹1,772 crore (about $209M) in June 2025, but its July 2026 report put the Series B valuation at about $253M." },
    { id: "rseriesc", date: "2026-06", round: "Series C", amount: "$53M (₹510 cr)", investors: ["B Capital (lead, ₹287.7 cr)", "Lightspeed (₹79.85 cr)", "Lowercarbon Capital (₹65.83 cr)", "Good Capital (₹40.73 cr)", "Mangum LLC (₹21.94 cr)", "Rainmatter (₹11 cr)", "Elevation Capital"], label: "reported", src: "decodec", note: "Post-money valuation of about ₹4,500 crore ($470M) is an Entrackr estimate." }
  ],
  capitalNote: {
    know: "Gruhas Proptech, the fund co-founded by Nikhil Kamath and Abhijeet Pai, put ₹6.22 crore into SolarSquare in May 2024 through convertible debentures and was named again in the December 2024 Series B. Rainmatter, Zerodha's climate fund, has backed the company since 2022 and held 2.69% after the Series C.",
    unclear: "Gruhas's current stake. Entrackr's post-Series C cap table lists holders down to Rainmatter's 2.69% and does not name Gruhas, and Gruhas is not named among Series C investors.",
    question: "Which filing would show Gruhas Proptech's shareholding today: the allotment returns for each round, or the shareholder list in the company's latest annual return?"
  },

  financials: {
    unit: "₹ crore",
    note: "All years are press readings of SolarSquare's filings with the Registrar of Companies, so they are labelled reported. FY26 accounts had not been reported in the sources reviewed by December 2026. Reports disagree on FY23's loss (₹30 crore per Inc42, ₹35 crore per Entrackr) and FY25 revenue (₹355 crore operating revenue per Entrackr, ₹364.3 crore total revenue per Inc42).",
    years: [
      { fy: "FY21", revenue: 87, loss: 1.7, expenses: null, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42a", lossNote: "Inc42 citing Tofler" },
      { fy: "FY22", revenue: 81, loss: 8, expenses: null, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42bridge" },
      { fy: "FY23", revenue: 107, loss: 30, lossNote: "Entrackr's December 2024 report put it at ₹35 crore", expenses: 138, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42bridge", srcExp: "entrackr24" },
      { fy: "FY24", revenue: 175, loss: 69, expenses: 229, ebitda: null, ebitdaNote: "EBITDA margin reported as -35.96%", ocf: null, cash: 60, units: null, label: "reported", src: "entrackr24" },
      { fy: "FY25", revenue: 355, loss: 37, expenses: 401.2, ebitda: null, ocf: null, units: null, label: "reported", src: "decodec", srcExp: "inc42fin" }
    ],
    latestQuarter: null
  },

  market: {
    context: "Rooftop solar for homes is pushed by the PM Surya Ghar scheme, which aims to help up to 1 crore families and pays a fixed subsidy per system. Most installations are still done by small local firms, so the contest is about trust, speed, financing and after-sales service rather than the panels themselves, which every installer buys from the same makers.",
    contextLabel: "analysis",
    peers: [
      { name: "SolarSquare", type: "Full-stack home solar brand", notes: "Designs, installs, finances and maintains; around 50,000 homes by June 2026.", label: "reported", src: "pvm2026" },
      { name: "Tata Power Solar (rooftop)", type: "Incumbent utility brand", notes: "One-stop rooftop solar using satellite imagery to assess roofs, and maintains panels.", label: "reported", src: "inc42fs" },
      { name: "Zunroof", type: "Venture-backed rival", notes: "Backed by Godrej's investment office; rooftop design and installation using AI and VR.", label: "reported", src: "inc42fs" },
      { name: "Freyr Energy, Oorjan, Mysun", type: "Smaller rooftop specialists", notes: "Named by Inc42 as competitors in home rooftop solar.", label: "reported", src: "inc42bridge" },
      { name: "Local installers", type: "Unorganised channel", notes: "Battery and panel sellers working through many channel partners; the CEO calls this part of the market unorganised.", label: "reported", src: "inc42fs" }
    ],
    risks: [
      "Demand leans on a government subsidy; a change in the scheme changes what each home pays.",
      "Panels are bought from the same makers as rivals, so the margin has to come from service and brand.",
      "Large incumbents such as Tata Power can bring utility relationships and a known name.",
      "Each new city needs installers and service crews before it earns, which costs cash up front."
    ]
  },

  view: {
    strengths: [
      "Revenue roughly doubled in FY25 to about ₹355 crore while the loss fell 46% to about ₹37 crore.",
      "Homes served grew from about 5,000 in late 2022 to around 50,000 by June 2026.",
      "It has raised more than $100 million, and repeat backers (Lowercarbon, Elevation, Lightspeed, Rainmatter) kept writing cheques."
    ],
    risks: [
      "The company has lost money every year in the record, peaking at ₹69 crore in FY24.",
      "The pitch to homeowners rests on the PM Surya Ghar subsidy covering the down payment.",
      "The founders' combined stake fell from 38.85% after the Series B to 27.54% after the Series C."
    ],
    questions: [
      "Did the FY26 accounts, still unreported in the sources reviewed, keep the loss shrinking as revenue grew?",
      "How much of the margin comes from installation, and how much from maintenance and financing?",
      "What happens to demand if the subsidy is cut or changed?"
    ],
    verdict: "SolarSquare looks like a company that proved Indian households will buy rooftop solar from a national brand, and is now proving it can do so without large losses. FY25 was the first year the loss shrank sharply while revenue doubled. The open question is how much of that demand is the subsidy talking."
  },

  related: ["pmi-electro-mobility", "agnikul", "galaxeye", "emoha", "akshayakalpa"]
};

TSF.caseList.push({
  id: "case-008",
  caseNo: "Case 008",
  slug: "the-rooftop-switch",
  dossier: "solarsquare",
  title: "The Rooftop Switch",
  dek: "A bootstrapped firm that sold solar to factories turns to ordinary Indian homes. Work out who it is, who paid for the switch, and whether the losses are closing.",
  teaser: "A profitable business putting panels on factory roofs threw out its playbook to chase homeowners. Five years and tens of thousands of roofs later, is the bet paying off?",
  hook: "From factory roofs to family homes.", icon: "sun",
  sector: "Climate", fund: "Gruhas", difficulty: "Intermediate",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "May 2015 in Mumbai, by two engineers aged 26 and 27", label: "reported", src: "tbi" },
        { k: "Problem", v: "Spent five profitable years selling to corporations, then bet on households in late 2020", label: "reported", src: "tbi" },
        { k: "Customers", v: "Homeowners and housing societies, about 80% of the business", label: "reported", src: "tbi" },
        { k: "Milestone", v: "Its June 2022 round was a US climate fund's first ever investment in India", label: "reported", src: "tc2022" },
        { k: "Milestone", v: "In May 2024 a fund co-founded by Nikhil Kamath and Abhijeet Pai put in ₹6.22 crore", label: "reported", src: "inc42bridge" },
        { k: "Visual clue", v: "Panels, a mounting frame and an EMI plan on around 50,000 roofs by June 2026", label: "reported", src: "pvm2026" }
      ],
      question: "Which company is this?",
      options: ["Tata Power Solar", "Zunroof", "SolarSquare", "Freyr Energy"],
      answer: 2, points: 100,
      explain: "SolarSquare was incorporated in Mumbai in May 2015 by Neeraj Jain and Nikhil Nahar. It sold rooftop solar to companies until late 2020, then switched to homes. Lowercarbon Capital made its first Indian investment in its June 2022 round, Gruhas came in during May 2024, and it reached around 50,000 homes by June 2026. Tata Power is a large incumbent, not a 2015 startup."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founders", accent: "#c9461f",
      intro: "Reveal the founders' files one at a time, then rebuild how fast the company spread across Indian rooftops.",
      originQ: {
        question: "What did the company sell before it turned to households?",
        options: ["Solar panels it manufactured itself", "Rooftop solar systems for large companies", "Electricity from a solar farm to the grid", "Home inverters and batteries"],
        answer: 1, points: 50,
        explain: "From 2015 to late 2020 it installed rooftop solar for corporations and ran profitably without outside money. It has never made its own panels: it buys them from makers such as Adani and Rayzon.",
        src: "tbi"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Company incorporated in Mumbai", date: "2015-05", src: "tofler" },
          { id: "b", text: "More than 3,000 homes served as the first institutional round closes", date: "2022-06", src: "tc2022" },
          { id: "c", text: "Close to 5,000 homes installed at the Series A", date: "2022-11", src: "inc42a" },
          { id: "d", text: "Over 20,000 homes and 200 housing societies served", date: "2024-12", src: "entrackrb" },
          { id: "e", text: "Around 50,000 homes powered", date: "2026-06", src: "pvm2026" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "Seven bootstrapped years, then more than $100 million in four. Rebuild the sequence, match the backers, and test a claim.",
      orderQ: {
        question: "Arrange these funding events from earliest to latest.",
        ids: ["rseriesb", "rseed", "rseriesc", "rgruhas", "rseriesa"],
        points: 120
      },
      matchQ: {
        question: "Match each round to its lead backer.",
        pairs: [
          { round: "rseed", answer: "Good Capital" },
          { round: "rseriesb", answer: "Lightspeed" },
          { round: "rseriesc", answer: "B Capital" }
        ],
        choices: ["Good Capital", "Lightspeed", "B Capital", "Gruhas Proptech"],
        points: 30
      },
      sleuthQ: {
        question: "One of these statements is an estimate, not a figure taken from a filing or announcement. Which one?",
        options: [
          { text: "B Capital put ₹287.7 crore into the Series C.", label: "reported" },
          { text: "Gruhas Proptech invested ₹6.22 crore in May 2024.", label: "reported" },
          { text: "SolarSquare was worth about ₹4,500 crore after the Series C.", label: "estimated" },
          { text: "The Series B raised $40 million, led by Lightspeed.", label: "reported" }
        ],
        answer: 2, points: 80,
        explain: "Entrackr worked out the ₹4,500 crore ($470M) valuation itself from the share price in the allotment filing; the company did not announce it. The other three are amounts named in announcements or filings. Entrackr's own Series B estimate shows why care is needed: it said about $209M in 2025 and about $253M in 2026.",
        src: "decodec"
      },
      gapQ: {
        question: "Which detail about Gruhas's investment is NOT disclosed in the sources reviewed?",
        options: ["How much Gruhas put in during May 2024", "Who co-founded Gruhas", "Gruhas's stake after the Series C", "Whether Gruhas joined the Series B"],
        answer: 2, points: 60,
        explain: "Inc42 reported the ₹6.22 crore from filings, Gruhas names Nikhil Kamath and Abhijeet Pai as co-founders, and Entrackr named Gruhas Proptech in the Series B. But Entrackr's post-Series C cap table does not list Gruhas, so its current stake is unknown."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "SolarSquare buys the same panels as everyone else. So what is it actually selling? Sort what is disclosed from what is inference.",
      customerQ: {
        question: "Who is SolarSquare's main paying customer today?",
        options: ["Electricity distribution companies", "Homeowners and housing societies", "Panel manufacturers", "Large factories and offices"],
        answer: 1, points: 40,
        explain: "About 80% of the business is residential, homes and housing societies, with about 20% still commercial and industrial. Factories were the original customer before the 2020 switch."
      },
      classifyQ: {
        question: "Label each statement. Is it verified, reported, or analysis?",
        items: [
          { text: "FY24 revenue from operations was about ₹175 crore.", answer: "reported", src: "entrackr24" },
          { text: "Gruhas's co-founders are Abhijeet Pai and Nikhil Kamath.", answer: "verified", src: "gruhas" },
          { text: "Maintenance contracts will become SolarSquare's main profit pool.", answer: "analysis" },
          { text: "About 50 to 60% of customers choose to pay by EMI.", answer: "reported", src: "inc42fs" },
          { text: "Home batteries will double the average order size.", answer: "analysis" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing SolarSquare's profitability.",
        options: ["The government rooftop subsidy that sets what each home pays", "The cost of panels and materials, ₹134 crore of FY24 spending", "The CEO's earlier fashion startup", "The valuation in the latest funding round"],
        correct: [0, 1], points: 60,
        explain: "The subsidy covers a large part of a home's bill (₹78,000 on a 3 kW kit of about ₹2 lakh), so it drives demand. Materials were the biggest cost line in FY24. A valuation affects how much the founders are diluted, not the profit on each roof."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Five years of numbers from the company's filings. Switch between years, then answer three questions. Two of them reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using revenue from operations, roughly how fast did SolarSquare grow in FY25?",
        options: ["About 48%", "About 63%", "About 103%", "About 155%"],
        answer: 2, points: 60,
        explain: "₹355 crore over ₹175 crore is about 103%, so revenue roughly doubled. Inc42 shows 104.6% because it compares total revenue (₹364.3 crore against ₹178.1 crore), which includes other income. 63% was FY24's growth."
      },
      reasonQ: {
        question: "In FY24 revenue grew 63% but the loss grew 2.3 times to ₹69 crore, and the company spent ₹1.31 to earn each ₹1. What would you want to know before judging that year?",
        options: [
          { text: "The margin on each installed system after panels, mounting and labour", good: true },
          { text: "How much of the spending went into opening new cities and hiring ahead of sales", good: true },
          { text: "How much cash was left and how long it would last at that loss rate", good: true },
          { text: "How many followers the brand had on Instagram", good: false },
          { text: "What the next funding round's valuation would be", good: false }
        ],
        points: 30, bonus: 40,
        explain: "Unit margin tells you if each roof makes money; expansion spending tells you whether the loss is an investment that should pay back; cash tells you how long the company can wait. Employee costs doubled that year, a sign of building ahead. Followers and future valuations say little about whether the business works."
      },
      cashQ: {
        question: "At the end of FY24 SolarSquare had about ₹60 crore in cash and bank balances, after a ₹69 crore loss that year. What is the most careful reading?",
        options: [
          { text: "The company was about to run out of money.", score: 0, note: "Too strong: it raised $4.2M in May 2024 and $40M in December 2024, and a loss is not the same as cash spent." },
          { text: "At FY24's loss rate the cash covered less than a year, which fits the raises that followed; the cash flow statement would show the real burn.", score: 2, note: "This is the careful reading. Losses include non-cash items, and working capital such as subsidy receivables can move cash either way." },
          { text: "Cash does not matter while revenue is growing.", score: 0, note: "Growth that costs more than it earns needs cash to fund it." },
          { text: "The company never needs to raise again because FY25's loss was smaller.", score: 1, note: "The loss did shrink to about ₹37 crore, but it went on to raise a $53M Series C in 2026." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "SolarSquare competes with a famous utility, funded startups and thousands of local installers. Compare the models and find the dependency.",
      compareQ: {
        question: "Every installer buys panels from the same makers. Where can a national brand like this most plausibly win against local installers?",
        options: ["Cheaper panels from in-house manufacturing", "Trust: standard installs, financing and guaranteed after-sales service", "An exclusive government licence", "No exposure to the subsidy rules"],
        answer: 1, points: 60, label: "analysis",
        explain: "The panels are a commodity, so the difference is in how the system is sold and looked after: quick standard installs, EMI options, a five-year maintenance package and repairs within 48 hours. That is our analysis of the industry, not a disclosed fact."
      },
      tensionQ: {
        question: "On SolarSquare's 60-month EMI plan, what pays for the customer's down payment?",
        options: ["The company's own investors", "A partner bank's cashback", "The government subsidy", "The electricity distribution company"],
        answer: 2, points: 60,
        explain: "The PM Surya Ghar subsidy covers the down payment and the monthly EMI is meant to match the electricity savings. That makes the sales pitch work, but also ties demand to a government scheme the company does not control.",
        src: "tbi"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate SolarSquare further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["revenue", "loss", "home", "roof", "subsid", "emi", "financ", "margin", "growth", "cash", "maint", "doubl", "valuation", "series"],
      riskWords: ["risk", "subsid", "depend", "compet", "tata", "dilut", "uncertain", "commodit", "polic", "cash", "estimate"],
      points: 60, bonus: 60,
      placeholder: "Example: Revenue doubled in FY25 and the loss fell to about ₹37 crore, but demand leans on the government subsidy...",
      brief: [
        { big: "₹355 cr", text: "FY25 revenue from operations, about double FY24", label: "reported", src: "decodec" },
        { big: "−₹37 cr", text: "FY25 loss, down from ₹69 cr in FY24", label: "reported", src: "decodec", neg: true },
        { big: "~50,000", text: "Homes with its rooftop systems by June 2026", label: "reported", src: "pvm2026" },
        { big: "~₹4,500 cr", text: "Post-money valuation after the 2026 Series C (Entrackr estimate)", label: "estimated", src: "decodec" }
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
