// Run against a local production build. No requests are sent to Mailgun or Meta.
import assert from "node:assert/strict";
import { get, request as requestHttp } from "node:http";

const port = Number(process.env.PORT || 3000);
const site = "https://www.bysaether.com";
function request(path, host = "www.bysaether.com") {
  return new Promise((resolve, reject) => {
    const req = get({ hostname: "127.0.0.1", port, path, headers: { Host: host } }, res => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { body += chunk; });
      res.on("end", () => resolve({ body, status: res.statusCode, headers: res.headers }));
    });
    req.setTimeout(15000, () => req.destroy(new Error(`Timeout requesting ${path}`)));
    req.on("error", reject);
  });
}

function postChunked(path, body) {
  return new Promise((resolve, reject) => {
    const req = requestHttp({
      hostname: "127.0.0.1",
      port,
      path,
      method: "POST",
      headers: { Host: "www.bysaether.com", "Content-Type": "application/json", "Transfer-Encoding": "chunked" },
    }, res => {
      res.resume();
      res.on("end", () => resolve(res.statusCode));
    });
    req.on("error", reject);
    req.end(body);
  });
}

const sitemap = await request("/sitemap.xml");
assert.equal(sitemap.status, 200);
const paths = new Set([...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => {
  assert.equal(new URL(value).origin, site);
  return new URL(value).pathname;
}));
assert(paths.size >= 64, "Some pages are missing from the sitemap");
const roots = ["codecore", "codegrab", "ferne", "oneset", "recigrab"];
const documents = new Map();
let subdomainChecks = 0;

for (const path of paths) {
  const no = /^\/no(?:\/|$)/.test(path);
  const base = no ? path.slice(3) || "/" : path;
  const nb = base === "/" ? "/no" : "/no" + base;
  assert(paths.has(base) && paths.has(nb), `Missing language pair for ${path}`);
  assert(!/\/l\/|oembed-demo|^\/en\//.test(path), `Private or internal route in sitemap: ${path}`);
  const { body, status } = await request(path);
  assert.equal(status, 200, path);
  assert(body.includes(`<html lang="${no ? "nb" : "en"}"`), path);
  assert.equal((body.match(/<h1[ >]/g) || []).length, 1, path);
  assert(body.includes(`rel="canonical" href="${site}${path}"`), path);
  assert(body.includes(`hrefLang="en" href="${site}${base}"`), path);
  assert(body.includes(`hrefLang="nb" href="${site}${nb}"`), path);
  assert(body.includes('name="description"'), path);
  const anchors = [...body.matchAll(/<a [^>]*href="([^"]*)"[^>]*>/g)];
  const sections = [];
  for (const [tag, href] of anchors) {
    if (href.startsWith("#")) {
      assert(body.includes(`id="${href.slice(1)}"`), `Broken anchor ${path}${href}`);
      sections.push(href);
    }
    if (!href.startsWith("/")) continue;
    const target = new URL(href, site).pathname;
    if (/hreflang=/i.test(tag)) {
      assert.equal(target, no ? base : nb, `Language switch on ${path}`);
    } else {
      assert.equal(/^\/no(?:\/|$)/.test(target), no, `Wrong language on ${path} → ${target}`);
      assert(paths.has(target) || ["/home", "/no/home"].includes(target), `Unknown link on ${path} → ${target}`);
    }
  }
  documents.set(path, sections);

  const [, product, ...rest] = base.split("/");
  if (!roots.includes(product)) continue;
  const short = (no ? "/no" : "") + (rest.length ? "/" + rest.join("/") : "") || "/";
  const alias = await request(short, product + ".bysaether.com");
  assert.equal(alias.status, 200, short);
  assert(alias.body.includes(`rel="canonical" href="${site}${path}"`), short);
  subdomainChecks++;
}

for (const [path, anchors] of documents) {
  if (path.startsWith("/no/")) assert.deepEqual(anchors, documents.get(path.slice(3)), path);
}
for (const prefix of ["", "/no"]) {
  assert.equal((await request(prefix + "/missing-page")).status, 404);
  assert.equal((await request(prefix + "/projects/missing-project")).status, 404);
  const demo = await request(prefix + "/recigrab/oembed-demo");
  assert.equal(demo.status, 200);
  assert(demo.body.includes("noindex"));
  const book = await request(prefix + "/photobook");
  assert.equal(book.status, 200);
  assert(book.body.includes("noindex"));
  const redirect = await request(prefix + "/contact?topic=project", "ferne.bysaether.com");
  assert.equal(redirect.headers.location, site + prefix + "/contact?topic=project");
}
const printed = await request("/fotobok");
assert.equal(printed.status, 307, "The QR code in printed books must keep working and stay temporary");
assert.equal(new URL(printed.headers.location, site).pathname, "/no/photobook");
const association = await request("/.well-known/apple-app-site-association", "ferne.bysaether.com");
assert.equal(association.status, 200);
assert(JSON.parse(association.body).applinks.details.length);
assert((await request("/robots.txt")).body.includes(site + "/sitemap.xml"));
const oversized = JSON.stringify({ name: "A", email: "a@example.com", message: "x".repeat(65536) });
assert.equal(await postChunked("/api/contact", oversized), 413, "Chunked contact requests must respect the body limit");
console.log(`Verified ${paths.size} pages, ${subdomainChecks} product aliases, alternate languages, anchors, redirects, 404s and Apple association.`);
