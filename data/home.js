/*
  HOMEPAGE FEATURE
  ----------------
  The homepage opens on one real company file. `id` must be a company with a research file in db/companies/.
  The card beside the headline is built from that file, so its figures always match the file.
  Keep the headline and dek consistent with the file's figures, and avoid companies that are game cases.
*/
window.TSF = window.TSF || {};
TSF.home = {
  featured: {
    id: "pmi-electro-mobility",
    kicker: "From the files",
    headline: "A Haryana bus maker earned a ₹50.82 crore profit. Then KKR agreed to invest up to $310 million.",
    dek: "Every company on this site gets a file like this one, with specific numbers, each linked to its source and labelled by how well it is supported."
  }
};
