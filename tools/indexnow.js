/* Tells Bing, Yandex and other IndexNow search engines about every page in dist/sitemap.xml. Free, no account.
   Run after a production deploy: node tools/indexnow.js */
const fs = require("fs"), path = require("path");
const key = fs.readFileSync(path.join(__dirname, "indexnow-key"), "utf8").trim();
const urls = [...fs.readFileSync(path.join(__dirname, "..", "dist", "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
fetch("https://www.bing.com/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "startupfiles.in", key, keyLocation: `https://startupfiles.in/${key}.txt`, urlList: urls }) })
  .then(r => console.log(`IndexNow: sent ${urls.length} URLs, status ${r.status}`)).catch(e => console.log("IndexNow failed:", e.message));
