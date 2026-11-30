#!/usr/bin/env node
// WhatsApp display-name alignment: validate the JSON-LD on the rendered site.
//
// Usage: node scripts/whatsapp-alignment/check-jsonld.mjs [BASE_URL]
//   BASE_URL defaults to http://localhost:3000.
//   Optional env VERCEL_BYPASS=<secret> for a protected preview deploy.
//
// For each page: every <script type="application/ld+json"> block must parse,
// and the Organization node must carry the registered name, phone and address.
// Exits non-zero on any failure.

const BASE_URL = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const PAGES = ["/", "/about", "/contact", "/privacy", "/terms"];
const EXPECT = {
  name: "Intelliforge Digital Services",
  alternateName: "IntelliForge",
  url: "https://www.intelliforge.tech",
  email: "contact@intelliforge.tech",
  telephone: "+918555960837",
  addressLocality: "Hyderabad",
  addressCountry: "IN",
  streetIncludes: "Kondapur",
};

const headers = process.env.VERCEL_BYPASS
  ? { "x-vercel-protection-bypass": process.env.VERCEL_BYPASS }
  : {};

let failed = false;
const pass = (m) => console.log(`  PASS  ${m}`);
const fail = (m) => {
  console.log(`  FAIL  ${m}`);
  failed = true;
};

/** Flatten top-level objects, arrays and @graph into a list of nodes. */
function nodes(value) {
  if (Array.isArray(value)) return value.flatMap(nodes);
  if (value && typeof value === "object") {
    return [value, ...(value["@graph"] ? nodes(value["@graph"]) : [])];
  }
  return [];
}

console.log(`Base URL: ${BASE_URL}`);
for (const page of PAGES) {
  console.log(`[${page}]`);
  let html;
  try {
    const res = await fetch(BASE_URL + page, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    html = await res.text();
  } catch (err) {
    fail(`fetch failed: ${err.message}`);
    continue;
  }

  const blocks = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ].map((m) => m[1]);
  if (blocks.length === 0) {
    fail("no JSON-LD blocks");
    continue;
  }

  const parsed = [];
  blocks.forEach((raw, i) => {
    try {
      parsed.push(JSON.parse(raw));
    } catch (err) {
      fail(`block ${i + 1} does not parse: ${err.message}`);
    }
  });
  if (parsed.length === blocks.length) pass(`${blocks.length} JSON-LD block(s) parse`);

  const org = parsed.flatMap(nodes).find((n) => n["@type"] === "Organization" && n.address);
  if (!org) {
    fail("no Organization node");
    continue;
  }
  const alt = [].concat(org.alternateName ?? []);
  const checks = [
    ["name", org.name === EXPECT.name, org.name],
    ["legalName", org.legalName === EXPECT.name, org.legalName],
    ["alternateName has IntelliForge", alt.includes(EXPECT.alternateName), alt.join(", ")],
    ["url", org.url === EXPECT.url, org.url],
    ["email", org.email === EXPECT.email, org.email],
    ["telephone", org.telephone === EXPECT.telephone, org.telephone],
    ["address.addressLocality", org.address?.addressLocality === EXPECT.addressLocality, org.address?.addressLocality],
    ["address.addressCountry", org.address?.addressCountry === EXPECT.addressCountry, org.address?.addressCountry],
    ["address.streetAddress has Kondapur", String(org.address?.streetAddress).includes(EXPECT.streetIncludes), org.address?.streetAddress],
    ["sameAs present", Array.isArray(org.sameAs) && org.sameAs.length > 0, (org.sameAs || []).join(", ")],
  ];
  for (const [label, ok, actual] of checks) {
    (ok ? pass : fail)(`Organization.${label} = ${JSON.stringify(actual)}`);
  }

  const ogSite = html.match(/<meta property="og:site_name" content="([^"]*)"/)?.[1];
  (ogSite === EXPECT.name ? pass : fail)(`og:site_name = ${JSON.stringify(ogSite)}`);
}

console.log(failed ? "\nSOME CHECKS FAILED" : "\nALL CHECKS PASSED");
process.exit(failed ? 1 : 0);
