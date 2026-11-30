#!/usr/bin/env node
// WhatsApp display-name alignment: capture review screenshots.
//
// Usage: node scripts/whatsapp-alignment/screenshots.mjs [BASE_URL] [OUT_DIR]
//   BASE_URL defaults to http://localhost:3000;
//   OUT_DIR defaults to scripts/whatsapp-alignment/screenshots (git-ignored).
// Captures the footer, the Contact page and the Privacy page at desktop
// (1440x900) and mobile (390x844) widths, with reduced motion so the
// scroll-reveal animations don't leave sections blank.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE_URL = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const OUT_DIR = process.argv[3] || "scripts/whatsapp-alignment/screenshots";
mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

// Fall back to the installed Chrome when this Playwright version's bundled
// browser has not been downloaded (`npx playwright install`).
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
const saved = [];
for (const [label, viewport] of Object.entries(VIEWPORTS)) {
  const context = await browser.newContext({
    viewport,
    reducedMotion: "reduce",
    deviceScaleFactor: label === "mobile" ? 2 : 1,
  });
  const page = await context.newPage();

  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  const footer = join(OUT_DIR, `footer-${label}.png`);
  await page.locator("footer").screenshot({ path: footer });
  saved.push(footer);

  for (const route of ["contact", "privacy"]) {
    await page.goto(`${BASE_URL}/${route}`, { waitUntil: "networkidle" });
    // Fixed widgets (WhatsApp button, voice assistant) get stamped mid-page in
    // a full-page capture; hide them for these shots only.
    await page.evaluate(() => {
      for (const el of document.querySelectorAll("body *")) {
        if (getComputedStyle(el).position === "fixed" && !el.closest("header")) el.style.visibility = "hidden";
      }
    });
    const file = join(OUT_DIR, `${route}-${label}.png`);
    await page.screenshot({ path: file, fullPage: true });
    saved.push(file);
  }

  // Close-up of the Contact Information card (business name + WhatsApp link).
  await page.goto(`${BASE_URL}/contact`, { waitUntil: "networkidle" });
  const card = page.locator("div.glass-card", { hasText: "Contact Information" });
  const cardFile = join(OUT_DIR, `contact-card-${label}.png`);
  await card.screenshot({ path: cardFile });
  saved.push(cardFile);

  await context.close();
}
await browser.close();
console.log(saved.join("\n"));
