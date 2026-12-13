import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.BASE_URL || "http://localhost:3100";
const output = "artifacts/responsive";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = { base, checks: [], status: "running" };
const check = (name, value) => { assert.ok(value, name); report.checks.push(name); console.log(`PASS ${name}`); };
const viewports = [
    [320, 740], [390, 844], [636, 984], [768, 1024],
    [820, 1180], [1024, 768], [1180, 820], [1280, 800], [1440, 1000],
];

try {
    for (const [width, height] of viewports) {
        const compact = width < 1280;
        const context = await browser.newContext({ viewport: { width, height }, isMobile: compact, hasTouch: compact, reducedMotion: "reduce" });
        await context.addCookies([{ name: "portfolio_cookie_consent", value: "rejected", url: base }]);
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        await page.goto(`${base}/en`, { waitUntil: "networkidle" });
        check(`${width}: hero lettering stays inside the screen`, await page.evaluate(() => {
            const elements = [document.querySelector("#home h1"), document.querySelector('#home span[aria-hidden="true"].brand-gradient')];
            return elements.every(element => {
                if (!element) return false;
                const range = document.createRange();
                range.selectNodeContents(element);
                return [...range.getClientRects()].every(rect => rect.left >= -1 && rect.right <= innerWidth + 1);
            });
        }));
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        if (compact) {
            check(`${width}: header occupies document flow`, await nav.evaluate(element => getComputedStyle(element).position === "relative" && element.getBoundingClientRect().height <= 66));
            for (const name of ["Switch Language", "Toggle theme", "Open menu"]) {
                const rect = await nav.getByRole("button", { name, exact: true }).boundingBox();
                check(`${width}: ${name} has a 44px touch target`, rect.width >= 44 && rect.height >= 44);
            }
        }
        await page.screenshot({ path: `${output}/${width}-home.png` });
        await page.getByRole("tab").nth(1).click();
        const card = page.locator('article[aria-labelledby="project-corked"]');
        await card.locator("img").evaluateAll(images => Promise.all(images.map(image => image.decode())));
        await page.getByRole("tablist").evaluate(element => element.scrollIntoView({ block: "start" }));
        await page.waitForTimeout(150);
        const boxes = await page.locator("article.project-card").evaluateAll(cards => cards.slice(0, 3).map(card => card.getBoundingClientRect().toJSON()));
        const columns = width < 768 ? 1 : width < 1280 ? 2 : 3;
        check(`${width}: ${columns} readable project column(s)`, columns === 1 ? boxes[1].y > boxes[0].y : boxes[1].x > boxes[0].x && (columns === 2 ? boxes[2].y > boxes[0].y : Math.abs(boxes[2].y - boxes[0].y) < 2));
        if (compact) {
            check(`${width}: header never covers scrolled project content`, (await nav.boundingBox()).y + (await nav.boundingBox()).height <= 1);
            check(`${width}: cookie shortcut does not cover card actions`, !await page.getByRole("button", { name: "Open cookie settings", exact: true }).isVisible());
            check(`${width}: cookie preferences remain available in the footer`, await page.locator("footer").getByRole("button", { name: "Cookie settings", exact: true }).count() === 1);
            const preview = await card.locator("[data-project-preview]").boundingBox();
            check(`${width}: preview is at most 224px high`, preview.height <= 225);
            check(`${width}: project card fits within one screen`, (await card.boundingBox()).height < height);
        }
        check(`${width}: app screenshots remain uncropped`, await card.locator("img").evaluateAll(images => images.length === 3 && images.every(image => getComputedStyle(image).objectFit === "contain")));
        await page.screenshot({ path: `${output}/${width}-projects.png` });
        for (const link of [card.getByRole("link", { name: "View Project: Corked", exact: true }), card.getByRole("link", { name: /^Private repository:/ })]) {
            const rect = await link.boundingBox();
            check(`${width}: card action has a 44px touch target`, rect.height >= 44);
        }
        await card.getByRole("link", { name: "View Project: Corked", exact: true }).click();
        await page.waitForURL("**/en/projects/corked");
        await page.waitForFunction(() => {
            const title = document.querySelector("main h1");
            const description = document.querySelector("main h1 + p");
            return title && description && getComputedStyle(title).opacity === "1" && getComputedStyle(description).opacity === "1";
        });
        const gallery = page.locator("[data-project-gallery]");
        await gallery.locator("img").evaluate(element => element.decode());
        if (compact) check(`${width}: complete portrait gallery fits screen height`, (await gallery.boundingBox()).height <= height * 0.74);
        await page.screenshot({ path: `${output}/${width}-case-study.png` });
        await gallery.scrollIntoViewIfNeeded();
        await page.screenshot({ path: `${output}/${width}-gallery.png` });
        check(`${width}: page has no horizontal overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        check(`${width}: no runtime errors`, errors.length === 0);
        await context.close();
    }
    report.status = "passed";
} catch (error) {
    report.status = "failed";
    report.error = error.message;
    throw error;
} finally {
    await writeFile(`${output}/verification.json`, JSON.stringify(report, null, 2));
    await browser.close();
}
