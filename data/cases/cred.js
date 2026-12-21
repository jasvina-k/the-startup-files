/*
  CASE 002: CRED (Dreamplug Technologies Pvt Ltd)
  Dossier plus 8-chapter investigation. Every fact carries a label and a source id.
  Labels: verified | reported | estimated | analysis | nd (not disclosed)
  Figures in ₹ crore unless stated. Indian financial year: FY25 = April 2024 to March 2025.
*/
window.TSF = window.TSF || {};
TSF.dossiers = TSF.dossiers || {};
TSF.caseList = TSF.caseList || [];

TSF.dossiers["cred"] = {
  id: "cred",
  name: "CRED",
  tagline: "A members-only payments app that charges its members nothing and earns from the lenders and brands that want to reach them.",
  hq: "Bengaluru, Karnataka",
  founded: 2018,
  listed: null,
  vehicle: "Rainmatter",
  accent: "#3a4bb0",
  updated: "2026-12-02",

  sources: {
    rainmatter: { title: "Portfolio (Fintech)", publisher: "Rainmatter", url: "https://rainmatter.com/portfolio", date: "2026-12", kind: "primary" },
    tnm2018: { title: "Freecharge founder Kunal Shah unveils his new startup Cred", publisher: "The News Minute", url: "https://www.thenewsminute.com/atom/freecharge-founder-kunal-shah-unveils-his-new-startup-cred-91151", date: "2018-11-06", kind: "secondary" },
    tnm2019: { title: "Fintech startup Cred raises $120 mn in Series B round as valuation jumps to $450 mn", publisher: "The News Minute", url: "https://www.thenewsminute.com/atom/fintech-startup-cred-raises-120-mn-series-b-round-valuation-jumps-450-mn-107931", date: "2019-08-27", kind: "secondary" },
    inc42c: { title: "CRED raises $80 Mn in Series C funding, valuation doubles to $800 Mn", publisher: "Inc42", url: "https://inc42.com/buzz/cred-raises-80-mn-in-series-c-funding-valuation-doubles-to-800-mn/", date: "2020-12-01", kind: "secondary" },
    tc2021d: { title: "India's CRED valued at $2.2 billion in new $215 million fundraise", publisher: "TechCrunch", url: "https://techcrunch.com/2021/04/06/indias-cred-valued-at-2-2-billion-in-new-215-million-fundraise/", date: "2021-04-06", kind: "secondary" },
    tc2021e: { title: "Indian fintech CRED valued at $4 billion following $251 million fundraise", publisher: "TechCrunch", url: "https://techcrunch.com/2021/10/18/indian-fintech-cred-valued-at-4-billion-following-251-million-fundraise/", date: "2021-10-18", kind: "secondary" },
    bt2022: { title: "CRED's valuation jumps to $6.4 bn with new funding round led by Singapore's GIC", publisher: "Business Today", url: "https://www.businesstoday.in/entrepreneurship/news/story/creds-valuation-jumps-to-64-bn-with-new-funding-round-led-by-singapores-gic-337024-2022-06-09", date: "2022-06-09", kind: "secondary" },
    entrackr25: { title: "CRED raises $72 Mn from Lathe, Kunal Shah's QED and others", publisher: "Entrackr", url: "https://entrackr.com/news/cred-raises-72-mn-from-lathe-kunal-shahs-qed-and-others-9349417", date: "2025-06-09", kind: "secondary" },
    theprint26: { title: "Meta to invest Rs 8,550 cr in CRED, appoints founder Kunal Shah as global WhatsApp head", publisher: "ThePrint", url: "https://theprint.in/economy/meta-to-invest-rs-8550-cr-in-cred-appoints-founder-kunal-shah-as-global-whatsapp-head/2967112/", date: "2026-06-22", kind: "secondary" },
    inc42fy22: { title: "CRED's FY22 loss surges 2.4X YoY to INR 1,279 Cr led by rise in marketing expenses", publisher: "Inc42", url: "https://inc42.com/buzz/creds-fy22-loss-surges-2-4x-yoy-to-inr-1279-cr-led-by-rise-in-marketing-expenses/", date: "2023-02-10", kind: "secondary" },
    entrackr23: { title: "CRED's revenue spikes 3.5X to Rs 1,400 Cr in FY23", publisher: "Entrackr", url: "https://entrackr.com/2023/10/creds-revenue-spikes-3-5x-to-rs-1400-cr-in-fy23", date: "2023-10-05", kind: "secondary" },
    inc42fy24: { title: "CRED's FY24 revenue zooms 66% to INR 2,473 Cr, operating loss down 41%", publisher: "Inc42", url: "https://inc42.com/buzz/creds-fy24-revenue-zooms-66-to-inr-2473-cr-operating-loss-down-41/", date: "2024-09-30", kind: "secondary" },
    entrackr24: { title: "CRED nears Rs 2,500 Cr revenue in FY24, cuts operating losses by 41%", publisher: "Entrackr", url: "https://entrackr.com/2024/09/cred-nears-rs-2500-cr-revenue-in-fy24-cuts-operating-losses-by-41", date: "2024-09-30", kind: "secondary" },
    entrackrfy25: { title: "CRED reports Rs 2,735 Cr revenue in FY25; operating losses fall 51%", publisher: "Entrackr", url: "https://entrackr.com/news/cred-reports-rs-2735-cr-revenue-in-fy25-operating-losses-fall-51-11058243", date: "2026-01-30", kind: "secondary" },
    inc42wall: { title: "CRED after Kunal Shah: can the walled garden business model pay for itself?", publisher: "Inc42", url: "https://inc42.com/features/cred-after-kunal-shah-can-the-walled-garden-business-model-pay-for-itself/", date: "2026-07-31", kind: "secondary" },
    wikiks: { title: "Kunal Shah", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kunal_Shah", date: "2026", kind: "tertiary" },
    wiki: { title: "Cred (company)", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Cred_(company)", date: "2026", kind: "tertiary" }
  },

  company: {
    summary: "CRED, run by Dreamplug Technologies in Bengaluru, began in 2018 as an app that rewarded people with good credit scores for paying their credit card bills on time. It has since added UPI payments, loans through partner lenders, motor insurance, investments through Kuvera and a shopping store. Membership is free: CRED earns from the lenders, merchants and brands that want to reach its affluent members.",
    facts: [
      { k: "What it sells", v: "Credit card bill payments, UPI, loans through partner banks and NBFCs, insurance, investments and a store", label: "reported", src: "inc42wall" },
      { k: "Whom it serves", v: "About 1.7 crore monthly active members, chosen for their credit records", label: "reported", src: "theprint26" },
      { k: "Problem it set out to solve", v: "To 'celebrate and reward the most creditworthy people of India' for paying card bills on time", label: "reported", src: "tnm2018" },
      { k: "Market position", v: "Says it processes over 40% of credit card bill payments in India", label: "reported", src: "theprint26" },
      { k: "Main earner", v: "Lending, which Inc42 calls the main revenue engine; managed lending assets of ₹24,000 crore by June 2026", label: "reported", src: "inc42wall" }
    ],
    model: {
      customer: "Lenders, merchants and brands paying to reach its members",
      customerLabel: "reported",
      customerSrc: "inc42wall",
      note: "CRED does not publish a revenue split by stream. The streams below are named in press reports of its filings; their relative sizes are not disclosed.",
      streams: [
        { name: "Lending", detail: "Fees from personal loans (CRED Cash), loans against mutual funds and other credit, disbursed by more than 12 partner banks and NBFCs", label: "reported", src: "inc42wall" },
        { name: "Payments", detail: "Commissions on bill, card and rent payments, payment aggregator income and merchant QR or POS fees", label: "reported", src: "inc42wall" },
        { name: "Garage", detail: "Commissions on motor insurance and FASTag payments; not disclosed separately", label: "reported", src: "inc42wall" },
        { name: "Advertising and listing fees", detail: "Brands paying for space and listings in front of members", label: "reported", src: "entrackr23" }
      ],
      costs: [
        { name: "Marketing", detail: "About ₹975 crore on marketing and promotion in FY22, including IPL ads; marketing fell 36% in FY24", label: "reported", src: "inc42fy22" },
        { name: "Employees and ESOPs", detail: "Employee costs of ₹789 crore in FY23, including ₹300 crore of non-cash ESOP cost", label: "reported", src: "entrackr23" },
        { name: "Member rewards", detail: "Coins and offers handed to members for paying on time", label: "analysis" },
        { name: "Technology", detail: "Building and running a many-product app", label: "analysis" }
      ]
    }
  },

  founders: [
    { name: "Kunal Shah", role: "Founder; CEO until June 2026", bio: "Studied philosophy at Wilson College, Mumbai, and left a part-time MBA at NMIMS in 2004. Co-founded Freecharge with Sandeep Tandon in 2010 and sold it to Snapdeal in 2015. Left the CEO role in June 2026 to lead WhatsApp at Meta.", label: "reported", src: "wikiks" },
    { name: "Miten Sampat", role: "Interim CEO from June 2026", bio: "Has headed strategy and finance at CRED since 2020; took over as interim CEO with immediate effect when Kunal Shah moved to Meta. Not a founder.", label: "reported", src: "theprint26" }
  ],
  originSrc: "tnm2018",
  origin: "Kunal Shah sold his first payments company, Freecharge, to Snapdeal in 2015. In November 2018 he unveiled CRED, an app on which credit card holders pay their bills and earn coins redeemable with premium brands. Entry was limited to people with high incomes and strong credit scores. He had reportedly raised about $30 million, with Sequoia Capital among the investors.",

  timeline: [
    { date: "2018-11", title: "CRED unveiled", detail: "Kunal Shah announces an app to reward the most creditworthy people of India for paying card bills.", label: "reported", src: "tnm2018" },
    { date: "2019-08", title: "Series B", detail: "Raises $120 million at a valuation of about $450 million.", label: "reported", src: "tnm2019" },
    { date: "2020", title: "IPL sponsor", detail: "Becomes an official IPL sponsor, a deal that runs to 2023.", label: "reported", src: "wiki" },
    { date: "2021-04", title: "Becomes a unicorn", detail: "$215 million Series D at a $2.2 billion post-money valuation.", label: "reported", src: "tc2021d" },
    { date: "2022-06", title: "Peak valuation", detail: "$140 million Series F led by GIC at $6.4 billion.", label: "reported", src: "bt2022" },
    { date: "2024-02", title: "Buys Kuvera", detail: "Acquires the wealth and mutual fund platform for an undisclosed amount.", label: "reported", src: "wiki" },
    { date: "2024-11", title: "Sells Happay", detail: "Sells expense management startup Happay, bought in 2021, to MakeMyTrip.", label: "reported", src: "wiki" },
    { date: "2025-06", title: "Down round", detail: "Raises $72 million at an estimated $3.64 billion, about 43% below 2022.", label: "reported", src: "entrackr25" },
    { date: "2026-01", title: "FY25 results", detail: "Operating revenue ₹2,735 crore; operating loss cut 51% to ₹298 crore; total loss ₹1,457 crore.", label: "reported", src: "entrackrfy25" },
    { date: "2026-06", title: "Meta invests, founder leaves", detail: "Meta invests about $900 million at a $4.5 billion valuation; Kunal Shah leaves to head WhatsApp.", label: "reported", src: "theprint26" }
  ],

  capital: [
    { id: "rseed", date: "2018-11", round: "Seed", amount: "~$30M (reported)", investors: ["Sequoia Capital", "others"], label: "reported", src: "tnm2018", note: "Reported at the launch; the company did not confirm the amount in that report." },
    { id: "rb", date: "2019-08", round: "Series B", amount: "$120M", investors: ["Ribbit Capital", "Gemini Investments", "Sequoia Capital", "Tiger Global", "Hillhouse Capital", "General Catalyst", "Greenoaks Capital", "Dragoneer"], label: "reported", src: "tnm2019", note: "Valued at about $450 million, up from $75 million a year earlier." },
    { id: "rc", date: "2020-12", round: "Series C", amount: "$80M", investors: ["Ribbit Capital", "Sequoia Capital", "Tiger Global", "Partners of DST Global"], label: "reported", src: "inc42c", note: "Post-money valuation about $800 million. TechCrunch later described it as $81 million." },
    { id: "rd", date: "2021-04", round: "Series D", amount: "$215M", investors: ["Falcon Edge Capital (co-lead)", "Coatue (co-lead)", "Insight Partners", "DST Global", "RTP Global", "Tiger Global", "Greenoaks", "Dragoneer", "Sofina"], label: "reported", src: "tc2021d", note: "Post-money valuation $2.2 billion." },
    { id: "re", date: "2021-10", round: "Series E", amount: "$251M", investors: ["Tiger Global (co-lead)", "Falcon Edge Capital (co-lead)", "Marshall Wace", "Steadfast", "DST Global", "Insight Partners", "Coatue", "Sofina", "RTP", "Dragoneer"], label: "reported", src: "tc2021e", note: "Post-money valuation $4.01 billion." },
    { id: "rf", date: "2022-06", round: "Series F", amount: "$140M", investors: ["GIC (lead)", "Sofina", "Tiger Global", "Falcon Edge", "Dragoneer"], label: "reported", src: "bt2022", note: "Valuation $6.4 billion; mix of primary and secondary shares, split not disclosed." },
    { id: "rg", date: "2025-06", round: "Series G (down round)", amount: "$72M (₹617 cr)", investors: ["Lathe Investment (GIC)", "QED Innovation Labs (Kunal Shah's family office)", "RTP Global", "Sofina Ventures"], label: "reported", src: "entrackr25", note: "Post-money valuation of $3.64 billion is Entrackr's estimate, about 43% below 2022." },
    { id: "rh", date: "2026-06", round: "Series H", amount: "$900M (₹8,550 cr)", investors: ["Meta"], label: "reported", src: "theprint26", note: "Valuation $4.5 billion (₹43,239 crore); a mix of primary and secondary purchases. Meta's stake percentage was not given in this report." }
  ],
  capitalNote: {
    know: "Rainmatter, the fund set up by the people behind Zerodha, lists CRED in its published fintech portfolio.",
    unclear: "The amount Rainmatter invested, when it invested, which round it joined and what stake it holds are not disclosed on the portfolio page or in the funding reports reviewed.",
    question: "Which MCA share allotment filing would show Rainmatter's entry date, price and number of shares?"
  },

  financials: {
    unit: "₹ crore",
    note: "CRED is unlisted, so these figures come from press reports of its annual filings, not an annual report we could open. Revenue is revenue from operations. Loss is the reported net or total loss, which includes ESOP costs. opLoss is the company's own 'operating loss' measure. FY25 growth was reported as 16%, which implies a FY24 base near ₹2,357 crore rather than the ₹2,397 crore reported a year earlier; the bases may differ (for example consolidated versus standalone). Operating cash flow and EBITDA were not found for any year.",
    years: [
      { fy: "FY21", revenue: 88.6, loss: 524, expenses: 619, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42fy22" },
      { fy: "FY22", revenue: 393.5, loss: 1279.5, expenses: 1702, ebitda: null, ocf: null, units: null, label: "reported", src: "entrackr23", srcExp: "inc42fy22" },
      { fy: "FY23", revenue: 1400.6, loss: 1347, expenses: 2832, opLoss: 1024, ebitda: null, ocf: null, units: null, label: "reported", src: "entrackr23", srcOp: "inc42fy24" },
      { fy: "FY24", revenue: 2397, loss: 1644, expenses: null, opLoss: 609, ebitda: null, ocf: null, units: null, label: "reported", src: "inc42fy24", lossNote: "Total revenue including other income was ₹2,473 crore." },
      { fy: "FY25", revenue: 2735, loss: 1457, expenses: null, opLoss: 298, ebitda: null, ocf: null, units: null, label: "reported", src: "entrackrfy25", lossNote: "Gross margin about 70%; company said it was aiming for full profitability in FY26." }
    ],
    latestQuarter: null
  },

  market: {
    context: "UPI payments in India are free to users, so payment apps compete on reach and then try to earn from loans, insurance and merchant services. CRED chose a small, affluent slice of users rather than the mass market, betting that lenders will pay more to reach people who repay.",
    contextLabel: "analysis",
    peers: [
      { name: "CRED", type: "Members-only fintech app", notes: "Average UPI payment about ₹3,881 in June 2026, far above mass-market apps.", label: "reported", src: "inc42wall" },
      { name: "PhonePe", type: "Mass-market UPI app", notes: "Average UPI ticket about ₹1,354 in June 2026.", label: "reported", src: "inc42wall" },
      { name: "Google Pay", type: "Big Tech UPI app", notes: "Average UPI ticket about ₹1,304 in June 2026.", label: "reported", src: "inc42wall" },
      { name: "WhatsApp (Meta)", type: "Messaging app with UPI", notes: "More UPI transactions than CRED in June 2026 (15.1 crore vs 14.2 crore) but an average ticket of about ₹754. Owned by CRED's newest investor.", label: "reported", src: "inc42wall" },
      { name: "Paytm", type: "Listed payments and lending distributor", notes: "Closest listed comparison for a payments app that earns from loan distribution.", label: "analysis" }
    ],
    risks: [
      "Lending income depends on partner banks and NBFCs staying willing to lend, and on the loans being repaid.",
      "Regulatory changes to digital lending, default loss guarantees or card payments can change the economics quickly.",
      "ESOP costs keep the total loss far above the operating loss.",
      "The founder has left and the newest large investor owns a competing payments product."
    ]
  },

  view: {
    strengths: [
      "Operating revenue grew from ₹88.6 crore in FY21 to ₹2,735 crore in FY25.",
      "The operating loss fell from ₹1,024 crore in FY23 to ₹298 crore in FY25, with gross margin around 70%.",
      "Its members are affluent: average UPI payments are nearly three times those on PhonePe or Google Pay."
    ],
    risks: [
      "The total loss was still ₹1,457 crore in FY25, mostly from items such as ESOPs that the operating measure leaves out.",
      "Lending is the main engine, so a credit downturn or tighter rules on digital lending would hit hardest.",
      "Valuation fell from $6.4 billion in 2022 to an estimated $3.64 billion in 2025 before Meta's $4.5 billion round."
    ],
    questions: [
      "How much of revenue comes from lending, and how much risk does CRED or its NBFC affiliate carry on those loans?",
      "Did CRED reach the full profitability in FY26 that it said it was aiming for?",
      "How will Meta's stake, and its founder now running WhatsApp, shape CRED's strategy?"
    ],
    verdict: "CRED proved that a free app for a narrow, creditworthy audience can earn real revenue, mostly by sending its members to lenders. The operating loss is shrinking fast, but the total loss is not, and the business now has to stand without its founder while its new investor runs a rival payments product."
  },

  related: ["smallcase", "jupiter", "wint-wealth", "sensibull", "ditto"]
};

TSF.caseList.push({
  id: "case-002",
  caseNo: "Case 002",
  slug: "the-members-club",
  dossier: "cred",
  title: "The Members' Club",
  dek: "A payments app that only lets in people who pay on time. Work out who it is, who paid for it, and whether a fast-shrinking operating loss means it has finally worked.",
  teaser: "An exclusive app for people with spotless borrowing records. Its valuation doubled, halved and recovered, and then its founder left to run a messaging giant.",
  hook: "An app only good borrowers can join.", icon: "card",
  sector: "Fintech",
  fund: "Rainmatter",
  difficulty: "Intermediate",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "Unveiled in November 2018 by a founder who had sold his first payments company in 2015", label: "reported", src: "tnm2018" },
        { k: "Problem", v: "Reward people for paying their credit card bills on time", label: "reported", src: "tnm2018" },
        { k: "Customers", v: "Members only: at launch, people with high incomes and strong credit scores", label: "reported", src: "tnm2018" },
        { k: "Milestone", v: "Became a unicorn in April 2021 at a $2.2 billion valuation", label: "reported", src: "tc2021d" },
        { k: "Milestone", v: "Says it handles over 40% of India's credit card bill payments", label: "reported", src: "theprint26" },
        { k: "Visual clue", v: "In June 2026 a social media giant invested about $900 million and hired the founder to run its messaging app", label: "reported", src: "theprint26" }
      ],
      question: "Which company is this?",
      options: ["Paytm", "slice", "CRED", "OneCard"],
      answer: 2, points: 100,
      explain: "CRED was unveiled in November 2018 by Kunal Shah, who had sold Freecharge to Snapdeal in 2015. It rewards members for paying card bills, became a unicorn in April 2021 and in June 2026 took about $900 million from Meta, which hired Shah to lead WhatsApp."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founders", accent: "#c9461f",
      intro: "Reveal the founder's file, and the file of the person now running the company, then rebuild the story in the right order.",
      originQ: {
        question: "What did the app do when it launched in 2018?",
        options: ["Gave small loans to first-time borrowers", "Let credit card holders pay their bills and earn reward coins", "Issued its own credit cards", "Ran a UPI app for street vendors"],
        answer: 1, points: 50,
        explain: "At launch, CRED let card holders pay their bills and earn coins redeemable with premium brands. Lending, UPI and a co-branded card came later. It deliberately avoided first-time borrowers: entry needed a strong credit score.",
        src: "tnm2018"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Founder's first company, Freecharge, is sold to Snapdeal", date: "2015-04", src: "wikiks" },
          { id: "b", text: "The members-only bill payment app is unveiled", date: "2018-11", src: "tnm2018" },
          { id: "c", text: "$120 million Series B at about $450 million", date: "2019-08", src: "tnm2019" },
          { id: "d", text: "Wealth platform Kuvera is acquired", date: "2024-02", src: "wiki" },
          { id: "e", text: "Founder leaves to lead WhatsApp at Meta", date: "2026-06", src: "theprint26" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "Eight years of funding: a run to $6.4 billion, a painful reset and a $900 million rescue by a tech giant. Rebuild the sequence, match the backers, and test a claim.",
      orderQ: {
        question: "Arrange these funding events from earliest to latest.",
        ids: ["rb", "rd", "re", "rg", "rh"],
        points: 120
      },
      matchQ: {
        question: "Match each round to its lead backer.",
        pairs: [
          { round: "rd", answer: "Falcon Edge and Coatue" },
          { round: "rf", answer: "GIC" },
          { round: "rh", answer: "Meta" }
        ],
        choices: ["Falcon Edge and Coatue", "GIC", "Meta", "Rainmatter"],
        points: 30
      },
      sleuthQ: {
        question: "One of these figures is a publication's own estimate, not a disclosed number. Which one?",
        options: [
          { text: "Meta invested about $900 million at a $4.5 billion valuation in June 2026.", label: "reported" },
          { text: "The 2025 round valued CRED at $3.64 billion.", label: "estimated" },
          { text: "The Series D raised $215 million at a $2.2 billion post-money valuation.", label: "reported" },
          { text: "GIC led a $140 million Series F at $6.4 billion in June 2022.", label: "reported" }
        ],
        answer: 1, points: 80,
        explain: "Entrackr worked out the $3.64 billion figure itself from the share allotment and called it an estimated post-money valuation. CRED did not announce a valuation for that round. The other three were announced with the rounds.",
        src: "entrackr25"
      },
      gapQ: {
        question: "Rainmatter lists CRED in its portfolio. What about that investment remains undisclosed in the sources reviewed?",
        options: ["That Rainmatter backs CRED at all", "Which sector Rainmatter files CRED under", "How much Rainmatter invested and when", "Who founded CRED"],
        answer: 2, points: 60,
        explain: "Rainmatter's own portfolio page confirms the holding and lists CRED under fintech. It gives no amount, date or stake, and none of the funding reports reviewed name Rainmatter in a round. MCA allotment filings are where to look."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "Members pay nothing to join. So who pays? Sort what is reported from what is inference.",
      customerQ: {
        question: "Who is CRED's main paying customer?",
        options: ["Members, through a monthly subscription fee", "Banks, lenders and brands that pay to reach its members", "The government, through UPI subsidies", "Credit card networks, through a fixed licence fee"],
        answer: 1, points: 40,
        explain: "Reports of CRED's filings list loan processing fees, interest on peer-to-peer loans, advertising and listing fees, and payment commissions. Lending through partner banks and NBFCs is the main engine. The audience is the product: lenders pay to reach people who repay."
      },
      classifyQ: {
        question: "Label each statement. Is it verified, reported, or is it analysis?",
        items: [
          { text: "CRED appears in Rainmatter's published fintech portfolio.", answer: "verified", src: "rainmatter" },
          { text: "CRED's FY24 net loss was ₹1,644 crore.", answer: "reported", src: "inc42fy24" },
          { text: "CRED will turn profitable as soon as ESOP costs fade.", answer: "analysis" },
          { text: "Lending is CRED's main revenue engine.", answer: "reported", src: "inc42wall" },
          { text: "Meta's money will turn CRED into WhatsApp's payments arm.", answer: "analysis" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing CRED's profitability.",
        options: ["How well the loans it distributes are repaid, and whether partner lenders keep lending", "How much it spends on marketing and member rewards", "The number of brands on its store, which pays no commission", "The founder's follower count on social media"],
        correct: [0, 1], points: 60,
        explain: "Lending is the main revenue line, so loan quality and partner appetite matter most. Marketing was about ₹975 crore in FY22 and its 36% cut in FY24 helped shrink the operating loss. The store takes no commission, so more brands there does not add revenue directly."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Five years of numbers from press reports of CRED's filings. Switch between years, then answer three questions. Two of them reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using revenue from operations, roughly how fast did CRED grow in FY24?",
        options: ["About 16%", "About 41%", "About 71%", "About 3.5 times"],
        answer: 2, points: 60,
        explain: "₹2,397 crore over ₹1,400.6 crore is 71% growth. Headlines said 66%: that used total revenue (₹2,473 crore), which includes other income. 41% was the fall in operating loss, and 3.5 times was FY23's growth."
      },
      reasonQ: {
        question: "In FY25 the operating loss fell 51% to ₹298 crore, yet the total loss was ₹1,457 crore. What would you want to know before calling the business nearly profitable?",
        options: [
          { text: "How big the ESOP charge is, and whether it will keep recurring", good: true },
          { text: "What else sits between the two numbers, such as depreciation and one-off items", good: true },
          { text: "Whether CRED carries losses on the loans it arranges, for example through guarantees to lenders", good: true },
          { text: "How many celebrities appeared in its ads", good: false },
          { text: "How many app downloads it had last month", good: false }
        ],
        points: 30, bonus: 40,
        explain: "The operating loss is a company-chosen measure that leaves out costs such as ESOPs, which are real dilution for shareholders. Depreciation, one-offs and any credit risk on guaranteed loan pools also decide whether the business truly earns money. Ads and downloads say little about that."
      },
      cashQ: {
        question: "Total loss narrowed only 11.5% in FY25 while the operating loss halved. What is the most careful reading?",
        options: [
          { text: "CRED is effectively profitable already.", score: 0, note: "No: it still lost ₹1,457 crore on a total basis." },
          { text: "The core business is improving, but a large gap of non-operating costs, mostly ESOPs, remains, and operating cash flow was not reported.", score: 2, note: "This is the careful reading. Get the cash flow statement and ESOP note from the filing next." },
          { text: "ESOP costs are not real, so the total loss can be ignored.", score: 0, note: "They do not use cash, but they dilute shareholders, so they are a real cost." },
          { text: "The figures are meaningless because the company is private.", score: 1, note: "Private figures deserve care, but these come from annual filings with the registrar." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "CRED shares the UPI rails with much bigger apps. Compare who uses them and find the tension in its newest shareholder.",
      compareQ: {
        question: "In June 2026 CRED's average UPI payment was about ₹3,881, against about ₹1,354 on PhonePe and ₹1,304 on Google Pay. What does that most plausibly signal?",
        options: ["CRED has more users than both", "CRED's members are fewer but more affluent, spending more per payment", "CRED charges higher fees per payment", "UPI caps payments on the larger apps"],
        answer: 1, points: 60, label: "analysis",
        explain: "A higher average ticket fits a smaller, wealthier audience making larger payments such as rent and card bills. That is our interpretation of the ticket-size figures, not a disclosed fact about CRED's users."
      },
      tensionQ: {
        question: "CRED's newest large investor also owns a messaging app with its own UPI payments, and hired CRED's founder to run it. Who?",
        options: ["Google", "Meta", "Walmart", "GIC"],
        answer: 1, points: 60,
        explain: "Meta invested about $900 million in June 2026 and named Kunal Shah head of WhatsApp. WhatsApp processed more UPI transactions than CRED that month, at a much lower average ticket.",
        src: "theprint26"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate CRED further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["revenue", "loss", "operating", "esop", "lend", "loan", "margin", "member", "meta", "valuation", "growth", "upi", "marketing"],
      riskWords: ["risk", "depend", "regulat", "default", "credit", "compet", "dilut", "founder", "uncertain", "conflict"],
      points: 60, bonus: 60,
      placeholder: "Example: The operating loss fell to ₹298 crore in FY25, but the total loss was still ₹1,457 crore and lending depends on partner banks...",
      brief: [
        { big: "₹2,735 cr", text: "FY25 revenue from operations, up 16%", label: "reported", src: "entrackrfy25" },
        { big: "−₹1,457 cr", text: "FY25 total loss; operating loss ₹298 cr", label: "reported", src: "entrackrfy25", neg: true },
        { big: "$900M", text: "Meta's June 2026 investment at a $4.5 bn valuation", label: "reported", src: "theprint26" },
        { big: "40%+", text: "Share of India's credit card bill payments it says it processes", label: "reported", src: "theprint26" }
      ]
    },
    { n: 8, slug: "briefing", type: "briefing", title: "The Final Briefing", accent: "#a8842f" }
  ],

  badges: [
    { id: "investigator", name: "The Investigator", desc: "Completed a full company investigation.", glyph: "I" },
    { id: "money", name: "Follow the Money", desc: "Rebuilt the funding timeline in order.", glyph: "₹" },
    { id: "numbers", name: "Numbers Person", desc: "Read past the operating loss to the total loss.", glyph: "%" },
    { id: "sleuth", name: "Source Sleuth", desc: "Spotted the estimate among reported facts.", glyph: "§" },
    { id: "mapper", name: "Market Mapper", desc: "Completed the market comparison.", glyph: "◇" },
    { id: "diligence", name: "Due Diligence", desc: "Wrote an investment case citing evidence and risk.", glyph: "✓" }
  ]
});
