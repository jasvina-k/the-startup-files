/*
  INVESTIGATION SCRIPT
  The game runs on this file. Each chapter has a type the game engine knows how to render.
  Facts reference source ids from the dossier named in `dossier`.
  Points: `points` per correct answer; `reasoningBonus` rewards evidence-based answers.
*/
window.TSF = window.TSF || {};

TSF.investigation = {
  id: "case-001",
  caseNo: "Case 001",
  slug: "the-scooter-bet",
  dossier: "ather-energy",
  teaser: "Two engineering graduates set out to build a better battery and ended up building the whole vehicle. A decade later, the stock market got its say.",
  hook: "Built a battery, ended up with a scooter.", icon: "bolt",
  sector: "Mobility", fund: "NKSquared", difficulty: "Starter",
  reportLink: "#/company/ather-energy",
  title: "The Scooter Bet",
  dek: "An IIT Madras project becomes a listed company. Work out who it is, who paid for it, and whether the numbers have turned.",

  chapters: [
    {
      n: 1, slug: "identify", type: "identify", title: "Identify the Business", accent: "#2747c9",
      intro: "A company file lands on your desk with the name blacked out. Read the clues, then name the company.",
      clues: [
        { k: "Founded", v: "April 2013, by two IIT Madras graduates", label: "reported", src: "gic" },
        { k: "Problem", v: "Started on EV battery packs, then decided the whole vehicle needed rethinking", label: "reported", src: "gic" },
        { k: "Customers", v: "Everyday two-wheeler commuters in Indian cities", label: "analysis" },
        { k: "Milestone", v: "Unveiled its first scooter at a Bengaluru tech conference in February 2016", label: "reported", src: "wiki" },
        { k: "Milestone", v: "Built its own public charging network, announced in 2018", label: "reported", src: "et2018grid" },
        { k: "Visual clue", v: "A factory in Hosur, Tamil Nadu, and a stock market debut in May 2025", label: "reported", src: "ndtvlist" }
      ],
      question: "Which company is this?",
      options: ["Ola Electric", "Ather Energy", "Ultraviolette", "Simple Energy"],
      answer: 1, points: 100,
      explain: "Ather Energy was founded in April 2013 by Tarun Mehta and Swapnil Jain, both IIT Madras alumni. It unveiled the S340 in February 2016, announced Ather Grid in 2018 and listed on NSE and BSE in May 2025."
    },
    {
      n: 2, slug: "founders", type: "founders", title: "Meet the Founders", accent: "#c9461f",
      intro: "Reveal the founders' files one at a time, then rebuild the company's early story in the right order.",
      originQ: {
        question: "What did the founders originally set out to build?",
        options: ["A ride-hailing app for scooters", "Battery packs for electric vehicles", "A charging network for cars", "A scooter rental fleet"],
        answer: 1, points: 50,
        explain: "Tarun Mehta left Ashok Leyland in 2012 to work on battery packs. The team later concluded the whole vehicle needed designing, not only the battery.",
        src: "gic"
      },
      orderQ: {
        question: "Put these milestones in the order they happened.",
        items: [
          { id: "a", text: "Ather Energy founded", date: "2013-04", src: "gic" },
          { id: "b", text: "Flipkart's founders invest $1M seed", date: "2014-12", src: "tc2014" },
          { id: "c", text: "S340 scooter unveiled in Bengaluru", date: "2016-02", src: "wiki" },
          { id: "d", text: "Hosur plant agreement with Tamil Nadu", date: "2019-12", src: "toi2019" },
          { id: "e", text: "Draft IPO papers filed with SEBI", date: "2024-09", src: "entrackr" }
        ],
        points: 100
      }
    },
    {
      n: 3, slug: "money", type: "money", title: "Follow the Money", accent: "#a8842f",
      intro: "Eleven years of funding, from a $1M seed to the stock exchange. Rebuild the sequence, match the backers, and test a claim.",
      orderQ: {
        question: "Arrange these funding events from earliest to latest.",
        ids: ["r2015", "r2016", "r2019", "r2020b", "rkamath"],
        points: 120
      },
      matchQ: {
        question: "Match each round to its lead backer.",
        pairs: [
          { round: "r2015", answer: "Tiger Global" },
          { round: "r2016", answer: "Hero MotoCorp" },
          { round: "r2019", answer: "Sachin Bansal" }
        ],
        choices: ["Tiger Global", "Hero MotoCorp", "Sachin Bansal", "NIIF"],
        points: 30
      },
      sleuthQ: {
        question: "One of these statements is an estimate from a newspaper, not a disclosed figure. Which one?",
        options: [
          { text: "Hero MotoCorp invested ₹420 crore in January 2022.", label: "reported" },
          { text: "Nikhil Kamath paid about $40 million for about 5% of Ather.", label: "estimated" },
          { text: "Ather's IPO price band was ₹304 to ₹321 per share.", label: "reported" },
          { text: "Flipkart's founders invested $1 million in December 2014.", label: "reported" }
        ],
        answer: 1, points: 80,
        explain: "The Economic Times described the Kamath figure as an estimate: he 'is estimated to have spent around $40 million for a 5% stake'. The other three were announced or reported as specific transactions.",
        src: "etipo"
      },
      gapQ: {
        question: "Which detail about the Kamath investment remains undisclosed in the sources reviewed?",
        options: ["The year he invested", "Whose shares he bought", "The legal entity holding the shares", "The company's IPO date"],
        answer: 2, points: 60,
        explain: "The year (2024) and seller (Sachin Bansal) were reported. Whether NKSquared, another family entity or Kamath personally holds the shares was not stated in that report. The prospectus shareholding table is where to check."
      }
    },
    {
      n: 4, slug: "model", type: "model", title: "Understand the Business Model", accent: "#2f8f6b",
      intro: "How does a scooter company make money, and where does it go? Sort what is disclosed from what is inference.",
      customerQ: {
        question: "Who is Ather's paying customer?",
        options: ["Fleet operators and delivery companies", "Individual two-wheeler buyers", "State transport corporations", "Car owners who need charging"],
        answer: 1, points: 40,
        explain: "Ather sells scooters to individual buyers through its own retail network. Fleet sales may exist, but the reporting reviewed centres on retail."
      },
      classifyQ: {
        question: "Label each statement. Is it disclosed or reported, or is it analysis?",
        items: [
          { text: "Rizta made up about 75% of FY26 sales.", answer: "reported", src: "scanx26" },
          { text: "Ather earns meaningful revenue from software subscriptions.", answer: "analysis" },
          { text: "FY26 revenue from operations was ₹3,671.76 crore.", answer: "verified", src: "ar26" },
          { text: "Charging fees will become a major profit pool.", answer: "analysis" },
          { text: "Management took price increases of about ₹4,000 to offset commodity inflation.", answer: "reported", src: "scanx26" }
        ],
        choices: ["verified", "reported", "analysis"],
        points: 20
      },
      driversQ: {
        question: "Pick the two factors most likely to swing Ather's profitability.",
        options: ["Battery cell and commodity prices", "Government EV incentives", "The founders' social media following", "Share price movements"],
        correct: [0, 1], points: 60,
        explain: "Battery and commodity costs set gross margin, and incentives shape the price customers pay. The share price affects the cost of raising capital, not day-to-day profit."
      }
    },
    {
      n: 5, slug: "financials", type: "financials", title: "Read the Financials", accent: "#7d3561",
      intro: "Five years of numbers. Switch between years, then answer three questions. Two of them reward reasoning, not a single right answer.",
      growthQ: {
        question: "Using revenue from operations, roughly how fast did Ather grow in FY26?",
        options: ["About 29%", "About 45%", "About 63%", "About 88%"],
        answer: 2, points: 60,
        explain: "₹3,671.76 crore over ₹2,255.01 crore is 62.8% growth. Some headlines said 66%: that used total income, which includes other income. Always check which line a growth figure uses."
      },
      reasonQ: {
        question: "In FY23, revenue grew more than four times, but the loss grew about two and a half times. What would you want to know before judging the company's health?",
        options: [
          { text: "Gross margin per scooter: is each sale making or losing money?", good: true },
          { text: "How much cash is left and how long it lasts at the current burn", good: true },
          { text: "Whether the loss includes one-off costs such as capacity build-out", good: true },
          { text: "How many followers the brand has on Instagram", good: false },
          { text: "What the share price did last week", good: false }
        ],
        points: 30, bonus: 40,
        explain: "Unit margin, cash runway and one-off costs separate a business losing money to grow from one losing money on every sale. Social reach and short-term share moves say little about financial health."
      },
      cashQ: {
        question: "Operating cash flow went from an outflow of ₹720.70 crore in FY25 to an inflow of ₹31.89 crore in FY26. What is the most careful reading?",
        options: [
          { text: "Ather is now profitable.", score: 0, note: "No: it still reported a ₹517 crore loss. Cash flow and profit differ." },
          { text: "Operations roughly funded themselves this year, but one year is not a trend and working capital can flatter it.", score: 2, note: "This is the careful reading. Check receivables, payables and inventory movements next." },
          { text: "Cash flow does not matter for a listed company.", score: 0, note: "It matters a great deal: it decides how often a company must raise money." },
          { text: "The business no longer needs any outside capital.", score: 1, note: "Partly fair, but Factory 3.0 and capital spending sit outside operating cash flow." }
        ],
        points: 40
      }
    },
    {
      n: 6, slug: "market", type: "market", title: "Investigate the Market", accent: "#0f6b78",
      intro: "Ather does not compete alone. Compare the business models and find the tension in its own shareholder register.",
      compareQ: {
        question: "What advantage do incumbent makers such as TVS and Bajaj most plausibly bring to electric scooters?",
        options: ["Lower battery chemistry costs from in-house cell invention", "Established dealer, service and financing networks", "Exclusive government contracts", "No exposure to commodity prices"],
        answer: 1, points: 60, label: "analysis",
        explain: "Incumbents already have nationwide dealers, service bays and lender relationships. That is analysis based on how the industry is structured, not a disclosed fact about any one company."
      },
      tensionQ: {
        question: "Ather's largest shareholder before the IPO was also building a rival scooter. Who?",
        options: ["Bajaj Auto", "TVS Motor", "Hero MotoCorp", "Ola Electric"],
        answer: 2, points: 60,
        explain: "Hero MotoCorp invested repeatedly from 2016 and sells its own Vida electric scooters. Reports on the 2024 draft prospectus said Hero would not sell shares in the IPO.",
        src: "entrackr"
      }
    },
    {
      n: 7, slug: "thesis", type: "thesis", title: "Make the Investment Case", accent: "#b8442a",
      intro: "You have seen the evidence. Would you investigate Ather further? Choose a position and write your reasoning. The best answers name evidence and a risk.",
      positions: [
        { id: "further", label: "Investigate further", note: "The evidence supports a closer look." },
        { id: "questions", label: "Interested, but significant questions remain", note: "Promising, with gaps to close first." },
        { id: "insufficient", label: "Not enough evidence to form a view", note: "The record is too thin to judge." }
      ],
      minChars: 120,
      evidenceWords: ["cash", "loss", "revenue", "margin", "ebitda", "rizta", "hero", "subsid", "commodity", "factory", "growth", "unit"],
      riskWords: ["risk", "concentrat", "depend", "compet", "subsid", "commodity", "inflation", "conflict", "uncertain", "dilut"],
      points: 60, bonus: 60,
      placeholder: "Example: Operating cash flow turned positive in FY26, but the business still lost ₹517 crore and depends heavily on one model...",
      brief: [
        { big: "₹3,671.76 cr", text: "FY26 revenue from operations", label: "verified", src: "ar26" },
        { big: "−₹517.17 cr", text: "FY26 loss, down from ₹812.28 cr", label: "verified", src: "ar26", neg: true },
        { big: "+₹31.89 cr", text: "FY26 operating cash flow", label: "reported", src: "scanx26" },
        { big: "~75%", text: "Share of FY26 sales from Rizta", label: "reported", src: "scanx26" }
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
};
TSF.caseList = TSF.caseList || [];
TSF.caseList.unshift(TSF.investigation);
