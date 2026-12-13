import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.BASE_URL || "https://my-portfolio-rust-eight-12.vercel.app";
const browser = await chromium.launch({ headless: true });
const report = { base, authStatuses: [], checks: [], status: "running" };
const check = (name, value) => { assert.ok(value, name); report.checks.push(name); console.log(`PASS ${name}`); };
const count = async page => {
    const label = await page.locator('nav [data-slot="badge"][aria-label]').getAttribute("aria-label");
    return Number(label?.match(/^\d+/)?.[0]);
};
const waitForCount = async (page, minimum) => {
    await page.waitForFunction(minimum => {
        const label = document.querySelector('nav [data-slot="badge"][aria-label]')?.getAttribute("aria-label") || "";
        return Number(label.match(/^\d+/)?.[0]) >= minimum;
    }, minimum, { timeout: 30000 });
};

try {
    const firstContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const first = await firstContext.newPage();
    first.on("response", response => { if (response.url().endsWith("/api/pusher/auth")) report.authStatuses.push(response.status()); });
    const websockets = [];
    first.on("websocket", socket => {
        const state = { closed: false };
        socket.on("close", () => { state.closed = true; });
        websockets.push(state);
    });
    await first.goto(`${base}/en`, { waitUntil: "networkidle" });
    check("no realtime socket before consent", websockets.length === 0);
    await first.getByRole("button", { name: "Allow counter", exact: true }).click();
    await waitForCount(first, 1);
    const initial = await count(first);
    check("first production session connects to presence", initial >= 1);

    const secondContext = await browser.newContext();
    const second = await secondContext.newPage();
    await second.goto(`${base}/en`, { waitUntil: "networkidle" });
    await second.getByRole("button", { name: "Allow counter", exact: true }).click();
    await waitForCount(second, 2);
    await waitForCount(first, initial + 1);
    const joined = await count(first);
    check("another browser session increments the live count", joined >= initial + 1);
    check("both sessions see the same visitor count", joined === await count(second));

    await first.setViewportSize({ width: 1024, height: 1000 });
    await first.screenshot({ path: "artifacts/production/presence-1024.png" });
    const navigation = await first.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Samy Hajar", exact: true }).boundingBox();
    const counter = await first.locator('nav [data-slot="badge"][aria-label]').boundingBox();
    check("live counter does not overlap compact tablet navigation", navigation.x + navigation.width <= counter.x && await first.getByRole("button", { name: "Open menu", exact: true }).isVisible());

    await secondContext.close();
    await first.waitForFunction(joined => {
        const label = document.querySelector('nav [data-slot="badge"][aria-label]')?.getAttribute("aria-label") || "";
        const value = Number(label.match(/^\d+/)?.[0]);
        return value >= 1 && value < joined;
    }, joined, { timeout: 30000 });
    check("closing the second session decrements the count", true);
    check("presence authorization returns 200", report.authStatuses.length > 0 && report.authStatuses.every(status => status === 200));

    await first.locator("footer").getByRole("button", { name: "Cookie settings", exact: true }).click();
    await first.getByRole("button", { name: "Only necessary", exact: true }).click();
    await first.locator('nav [data-slot="badge"][aria-label]').waitFor({ state: "detached" });
    check("revoking consent removes the counter", true);
    await first.waitForTimeout(1000);
    check("revoking consent closes the realtime socket", websockets.length > 0 && websockets.every(socket => socket.closed));
    await firstContext.close();
    report.status = "passed";
} catch (error) {
    report.status = "failed";
    report.error = error.message;
    throw error;
} finally {
    await mkdir("artifacts/production", { recursive: true });
    await writeFile("artifacts/production/presence.json", JSON.stringify(report, null, 2));
    await browser.close();
}
