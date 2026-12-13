import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({ headless: true });
await mkdir("artifacts/approved-projects", { recursive: true });
const report = [];
const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, colorScheme: "light", reducedMotion: "reduce" });
await context.route("**/*", route => {
  const host = new URL(route.request().url()).hostname;
  if (["127.0.0.1", "localhost", "fonts.googleapis.com", "fonts.gstatic.com", "www.gstatic.com"].includes(host) || route.request().url().startsWith("data:")) return route.continue();
  return route.abort();
});
const page = await context.newPage();
page.setDefaultTimeout(30000);
const capture = async (name, notes) => {
  await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/projects/${name}.png` });
  report.push({ name, url: page.url(), title: await page.title(), notes });
  console.log(`Captured ${name}`);
};

try {
  await page.goto("http://127.0.0.1:3223/", { waitUntil: "networkidle", timeout: 90000 });
  await page.getByRole("heading", { name: "Franka Mavriček", exact: true }).waitFor();
  await capture("franka-home", "Unchanged historical Next.js homepage and original project photograph.");

  await page.goto("http://127.0.0.1:3224/", { waitUntil: "networkidle", timeout: 90000 });
  await page.getByRole("heading", { name: "Hoppe Architekten", exact: true }).waitFor();
  await capture("hoppe-home", "Actual development frontend with an empty local CMS response; no architectural projects invented.");

  const user = { id: "11111111-1111-4111-8111-111111111111", aud: "authenticated", role: "authenticated", email: "preview@example.test", app_metadata: {}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z" };
  const b64 = value => Buffer.from(JSON.stringify(value)).toString("base64url");
  const token = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: user.id, aud: "authenticated", role: "authenticated", exp: Math.floor(Date.now() / 1000) + 86400 })}.local-preview-only`;
  await context.addCookies([{ url: "http://127.0.0.1:3222", name: "sb-127-auth-token", value: "base64-" + b64({ access_token: token, refresh_token: "local-preview-only", token_type: "bearer", expires_in: 86400, expires_at: Math.floor(Date.now() / 1000) + 86400, user }) }]);
  await page.goto("http://127.0.0.1:3222/dashboard", { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(1500);
  assert.ok(page.url().includes("/dashboard"), "Budgette must render its actual dashboard");
  await capture("budgette-dashboard", "Actual dashboard with synthetic category, salary, and fixed-cost records served only from local fixtures.");

  await page.goto("http://127.0.0.1:3225/admin/login/?next=/dashboard/invoices/", { waitUntil: "networkidle" });
  await page.locator('[name="username"]').fill("portfolio-preview");
  await page.locator('[name="password"]').fill("Local-Portfolio-Preview-Only!");
  await page.locator('input[type="submit"],button[type="submit"]').first().click();
  await page.waitForURL("**/dashboard/invoices/");
  await page.getByRole("heading", { name: "Invoices", exact: true }).waitFor();
  await capture("django-invoices", "Actual Django invoice view with three fictional clients/invoices in a separate local SQLite database; PDF-native dependency not exercised.");

  await page.setViewportSize({ width: 1000, height: 600 });
  await page.goto("http://127.0.0.1:3226/wp-login.php", { waitUntil: "networkidle" });
  await page.locator('[name="log"]').fill("portfolio-preview");
  await page.locator('[name="pwd"]').fill("Local-Portfolio-Preview-Only!");
  await page.locator('#wp-submit').click();
  await page.waitForURL("**/wp-admin/**");
  await page.goto("http://127.0.0.1:3226/wp-admin/admin.php?page=my-plugin-license-key", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "WP-CustomGPT Settings", exact: true }).waitFor();
  await page.addStyleTag({ content: 'img[src*="path_to_your_logo"], #wp-admin-bar-my-account img { visibility: hidden; }' });
  await capture("wp-customgpt-settings", "Original plugin settings inside isolated WordPress/SQLite. Missing placeholder logo/avatar hidden. No real license, external HTTP, or mail.");

  await context.clearCookies();
  await page.setViewportSize({ width: 540, height: 1212 });
  await page.goto("http://127.0.0.1:3227/", { waitUntil: "networkidle", timeout: 90000 });
  await page.locator("flt-glass-pane").waitFor({ state: "attached" });
  await page.waitForTimeout(2500);
  await capture("widgeter-login", "Original Flutter login screen and theme, running through a local-only entry point.");
  await page.goto("http://127.0.0.1:3227/#/send-widget", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await capture("widgeter-compose", "Original Flutter message composer opened through its existing route. No message sent and no hosted account connected.");
} finally {
  await writeFile("artifacts/approved-projects/captures.json", JSON.stringify(report, null, 2));
  await browser.close();
}
