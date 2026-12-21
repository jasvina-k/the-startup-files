/* Site settings. Edit freely; nothing else needs to change. */
window.TSF = window.TSF || {};
TSF.config = {
  // Shown in the footer and on the final briefing. Leave empty to show "Independent research".
  author: "",
  authorLine: "Independent research into India's startup ecosystem.",

  // Published writing. Each item appears on the Research Desk under "Published elsewhere".
  // Leave the list empty and the section hides itself. Example:
  // { title: "Why Ather's cash flow turned", platform: "Substack", url: "https://...", date: "2026-10-01" }
  publications: [],

  // Fund reference pages used as the primary source for portfolio membership.
  fundSources: {
    Rainmatter: { url: "https://rainmatter.com/portfolio", label: "rainmatter.com/portfolio", checked: "2026-10-23" },
    Gruhas: { url: "https://www.gruhas.com/portfolio-companies", label: "gruhas.com/portfolio-companies", checked: "2026-10-23" },
    WTFund: { url: "https://fund.allthingswtf.com/portfolio", label: "fund.allthingswtf.com/portfolio", checked: "2026-10-23" },
    NKSquared: { url: "https://tracxn.com/d/private-equity/nksquared-global/__XGjONfnaWucIq3nbizT79-Z2GDfsSaGtyf0pWxetY40", label: "Tracxn investor profile (NKSquared has no live portfolio page)", checked: "2026-10-23" }
  }
};
