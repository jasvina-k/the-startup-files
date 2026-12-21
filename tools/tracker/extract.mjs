/*
  Turns one article into a structured funding proposal.

  Two modes:
  - claude: Claude reads the article and fills a fixed JSON schema (structured outputs). Used when
    credentials are available (ANTHROPIC_API_KEY, or an `ant auth login` profile).
  - rules:  free fallback with regular expressions. Never auto-approved; always needs a person.

  Either way, nothing is trusted on its word: checks() confirms the quoted evidence and the amount
  really appear in the article, and flags rounds the company file already has.
*/
import Anthropic from "@anthropic-ai/sdk";
import crypto from "node:crypto";
import { amountKey, norm, noDash, readJSON, slug } from "./lib.mjs";

export const MODEL = process.env.TRACKER_MODEL || "claude-opus-5-5";

const nullable = t => ({ anyOf: [{ type: t }, { type: "null" }] });
const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["is_new_funding_round", "same_company", "company_name_in_article", "round", "amount", "announced_date", "lead_investors", "other_investors", "evidence_quote", "confidence", "reason"],
  properties: {
    is_new_funding_round: { type: "boolean", description: "True only if the article reports money the tracked company itself has raised or closed. False for rumours, 'in talks', investments the company made, debt for customers, fund launches, or old rounds mentioned in passing." },
    same_company: { type: "boolean", description: "True only if the company in the article is the tracked company described in the profile, not a different company with a similar name." },
    company_name_in_article: { type: "string" },
    round: { ...nullable("string"), description: "Round name as the article states it, e.g. 'Seed', 'Pre-Series A', 'Series B', 'Debt'. Null if not stated." },
    amount: { ...nullable("string"), description: "Amount exactly as the article states it, e.g. '$8 million' or 'Rs 50 crore'. Null if not stated." },
    announced_date: { ...nullable("string"), description: "YYYY-MM-DD the round was announced, from the article. Null if unclear." },
    lead_investors: { type: "array", items: { type: "string" } },
    other_investors: { type: "array", items: { type: "string" } },
    evidence_quote: { type: "string", description: "One sentence copied word for word from the article that states the round. Empty string if none." },
    confidence: { type: "string", enum: ["high", "medium", "low"] },
    reason: { type: "string", description: "One short sentence explaining the decision, especially any doubt." }
  }
};

const SYSTEM = `You verify funding news for The Startup Files, a research site about Indian startups where every fact must be traceable to a source.
You will get a profile of one company we follow and the text of one news article. Decide whether the article reports a new funding round raised by that exact company, and if so extract the details.
Rules:
- Copy facts only from the article. Never fill a field from general knowledge. If the article does not state something, use null or an empty list.
- Keep amounts and round names in the article's own words.
- Similar names are common. Use the profile (description, founders, city) to decide same_company, and say so in reason if unsure.
- Rumours, "in talks", "set to raise" and term sheets are not new rounds.
- Do not use em dashes or en dashes anywhere.`;

let client = null;

export async function extractWithClaude(company, article) {
  try { client = client || new Anthropic(); } catch { throw new Error("NO_CREDENTIALS"); }
  const profile = [
    `Name: ${company.name}`, `Also known as: ${company.names.join(", ")}`, `What it does: ${company.desc}`,
    company.founders.length ? `Founders: ${company.founders.join(", ")}` : "", company.hq ? `City: ${company.hq}` : "",
    `Backed by: ${company.funds.join(", ")}`
  ].filter(Boolean).join("\n");
  const user = `<company_profile>\n${profile}\n</company_profile>\n\n<article>\nHeadline: ${article.title}\nPublisher: ${article.publisher}\nPublished: ${article.date || "unknown"}\nURL: ${article.url}\n\n${article.body}\n</article>`;

  let res;
  try {
    res = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 8000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: "user", content: user }],
    });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError || /resolve authentication/i.test(e.message)) throw new Error("NO_CREDENTIALS");
    if (e instanceof Anthropic.RateLimitError) return { error: "rate limited, try the next run" };
    if (e instanceof Anthropic.BadRequestError) return { error: `bad request: ${e.message}` };
    if (e instanceof Anthropic.APIError) return { error: `API error ${e.status}: ${e.message}` };
    throw e;
  }
  if (res.stop_reason === "refusal") return { error: "the model declined this article" };
  if (res.stop_reason === "max_tokens") return { error: "reply was cut off" };
  const text = res.content.filter(b => b.type === "text").map(b => b.text).join("");
  let x; try { x = JSON.parse(text); } catch { return { error: "reply was not valid JSON" }; }
  for (const k of SCHEMA.required) if (!(k in x)) return { error: `reply missing ${k}` };
  return { extracted: x, model: res.model, usage: { input: res.usage.input_tokens, output: res.usage.output_tokens } };
}

/* Free fallback: good enough to surface a lead for a person to check, never to publish on its own. */
export function extractWithRules(company, article) {
  const t = `${article.title}. ${article.body}`;
  const sentences = t.split(/(?<=[.!?])\s+/);
  const hit = sentences.find(s => company.names.some(n => s.includes(n)) && /rais|fund|series|seed|secur|bag/i.test(s)) || "";
  const amount = (hit.match(/(?:\$|US\$|USD|Rs\.?|INR|₹)\s?\d[\d,.]*\s?(?:million|mn|crore|cr|lakh|billion|bn|Mn|Cr)?/i) || [null])[0];
  const round = (hit.match(/\b(pre-seed|seed|angel|pre-series [a-f]|series [a-f]\d?|bridge|debt)\b/i) || [null])[0];
  const lead = (hit.match(/led by ([^,.;]+?)(?:,| with| and participation|\.|$)/i) || [null, null])[1];
  return {
    extracted: {
      is_new_funding_round: !!hit, same_company: !company.ambiguous, company_name_in_article: company.name,
      round: round ? round.replace(/\b\w/g, c => c.toUpperCase()) : null, amount, announced_date: article.date,
      lead_investors: lead ? [lead.trim()] : [], other_investors: [], evidence_quote: hit, confidence: "low",
      reason: "Found by keyword rules without a model. Check the article before approving."
    }, model: "rules"
  };
}

/* Checks we never delegate to the model. */
export function checks(x, article, existingFunding) {
  const body = norm(`${article.title}. ${article.body}`);
  const quote = norm(x.evidence_quote).replace(/[.!?"']+$/, "");
  const quote_found = quote.length > 20 && body.includes(quote.slice(0, Math.min(quote.length, 160)));
  const ak = amountKey(x.amount);
  const amount_found = !x.amount || (!!ak && body.includes(ak));
  const month = (x.announced_date || "").slice(0, 7);
  const dup = (existingFunding || []).find(r =>
    (ak && amountKey(r.amount) === ak && norm(r.round) === norm(x.round)) || (month && (r.date || "").startsWith(month) && norm(r.round) === norm(x.round)));
  const date_ok = !x.announced_date || /^\d{4}-\d{2}-\d{2}$/.test(x.announced_date);
  return { quote_found, amount_found, date_ok, possible_duplicate: dup ? `${dup.date} ${dup.round} ${dup.amount}` : null };
}

/* Safe to apply without a person reading the article first? Only for model output that passed every check. */
export function autoApprovable(p) {
  const x = p.extracted, c = p.checks;
  return p.mode === "claude" && p.article.read_full_text && x.is_new_funding_round && x.same_company && x.confidence === "high"
    && c.quote_found && c.amount_found && c.date_ok && !c.possible_duplicate && !!x.amount && !!x.announced_date;
}

export const clean = x => JSON.parse(JSON.stringify(x, (k, v) => noDash(v)));

/* The proposal file: what was found, what was checked, and exactly what approving it would write. */
export function buildProposal(company, item, article, r, mode, urlKey) {
  const x = r.extracted;
  const ck = checks(x, article, readJSON(company.file, {}).funding || []);
  const date = x.announced_date || item.date || new Date().toISOString().slice(0, 10);
  const pub = item.publisher || item.via;
  const srcKey = `${company.id}-${slug(pub).slice(0, 20)}-${date.replace(/-/g, "")}`;
  const leads = x.lead_investors.length ? ` led by ${x.lead_investors.join(", ").replace(/, ([^,]*)$/, " and $1")}` : "";
  /* "an $80 million", "a $50 million": English goes by how the number is said */
  const num = (String(x.amount || "").match(/\d+/) || [""])[0];
  const an = num ? /^(8|11|18)/.test(num) && !(/^1[18]/.test(num) && num.length % 3 !== 2) : /^[aeiou]/i.test(x.amount || "");
  const amt = x.amount ? `${an ? "an" : "a"} ${x.amount}` : "an undisclosed";
  const id = `${company.id}__${date.replace(/-/g, "")}__${crypto.createHash("sha1").update(urlKey || article.url).digest("hex").slice(0, 8)}`;
  return clean({
    id, company: company.id, company_name: company.name, mode, model: r.model, created: new Date().toISOString(),
    article: { title: item.title, url: article.url, publisher: pub, date: item.date, via: item.via, read_full_text: article.body.length > 300 && article.body !== `${item.title}. ${item.summary}` },
    extracted: x, checks: ck,
    apply: {
      funding: { date, round: x.round || "Undisclosed", amount: x.amount || "Undisclosed", lead: x.lead_investors, src: srcKey, label: "reported" },
      milestone: { date, text: `Raised ${amt} ${x.round || "round"}${leads}.`, src: srcKey, label: "reported" },
      source: { key: srcKey, title: item.title, publisher: pub, url: article.url, date }
    }
  });
}
