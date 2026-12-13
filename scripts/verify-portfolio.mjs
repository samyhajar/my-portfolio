import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.BASE_URL || "http://localhost:3100";
const output = path.resolve("artifacts/after");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const checks = [];
const runtimeErrors = [];
const check = (name, condition) => { assert.ok(condition, name); checks.push(name); console.log(`PASS ${name}`); };
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: "light", reducedMotion: "reduce" });
const page = await context.newPage();
page.on("pageerror", error => runtimeErrors.push(error.message));
page.on("console", message => { if (message.type() === "error") runtimeErrors.push(message.text()); });
const optionalRequests = [];
page.on("request", request => { if (/pusher|\/api\/pusher\/auth/.test(request.url())) optionalRequests.push(request.url()); });
const goto = async route => {
    const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    check(`${route} returns 200`, response.status() === 200);
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Samy Hajar", exact: true }).waitFor();
};
const noOverflow = async name => {
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth + 1, null, { timeout: 5000 });
    check(`${name} has no horizontal overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
};
const loadedImages = async selector => {
    const images = page.locator(selector);
    for (let index = 0; index < await images.count(); index++) {
        const image = images.nth(index);
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(element => element.decode());
    }
    check(`${selector} images load`, await images.evaluateAll(elements => elements.every(element => element.complete && element.naturalWidth > 0)));
};
const capture = async name => page.screenshot({ path: path.join(output, `${name}.png`) });
const openCookieSettings = async () => {
    const floating = page.getByRole("button", { name: "Open cookie settings", exact: true });
    if (await floating.isVisible()) await floating.click();
    else await page.locator("footer").getByRole("button", { name: "Cookie settings", exact: true }).click();
};
const completedSlugs = ["arbeit-plus-crm", "payload-ai-assistant", "werkzeugkiste", "osfs-formation", "liemarie", "lenus-pharma", "besho-tattoo", "django-invoice-generator", "wp-customgpt", "ortho-schuh", "franka-mavricek"];
const developmentSlugs = ["corked", "uppilot", "payload-ai-platform", "mia-cms", "bigboss", "widgeter", "homelab-platform", "hoppe-architekten", "budgette", "thoughts"];
const groups = [completedSlugs, developmentSlugs];
const selectStage = async index => {
    await page.getByRole("tab").nth(index).click();
    await page.locator(`[data-project-stage="${index === 0 ? "completed" : "development"}"]`).waitFor();
};
const cardSlugs = () => page.locator("article.project-card").evaluateAll(elements => elements.map(element => element.getAttribute("aria-labelledby").replace("project-", "")));

try {
    await goto("/en");
    check("consent is initially offered", await page.getByRole("button", { name: "Only necessary", exact: true }).isVisible());
    await page.getByRole("button", { name: "Only necessary", exact: true }).click();
    check("rejecting optional storage persists", (await context.cookies()).some(cookie => cookie.name === "portfolio_cookie_consent" && cookie.value === "rejected"));
    check("no realtime requests before consent", optionalRequests.length === 0);
    check("green theme matches deployed palette", await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--brand").trim() === "#5e7563"));
    await page.locator('img[alt="SH logo"]').evaluate(element => element.decode());
    await capture("desktop-home-light");
    await page.getByRole("link", { name: "View Projects", exact: true }).click();
    await page.waitForFunction(() => { const rect = document.getElementById("projects").getBoundingClientRect(); return rect.top < 150 && rect.bottom > 100; });
    check("hero CTA reaches featured work", true);
    check("completed work is the default pill tab", await page.getByRole("tab", { name: /^Completed/ }).getAttribute("aria-selected") === "true");
    check("completed projects are newest first", JSON.stringify(await cardSlugs()) === JSON.stringify(completedSlugs));
    await page.getByRole("tab").first().focus();
    await page.keyboard.press("ArrowRight");
    await page.locator('[data-project-stage="development"]').waitFor();
    check("pill tabs support keyboard navigation", await page.getByRole("tab").nth(1).getAttribute("aria-selected") === "true");
    check("Corked leads development projects", JSON.stringify(await cardSlugs()) === JSON.stringify(developmentSlugs));
    check("Corked is marked in development", await page.locator('article[aria-labelledby="project-corked"]').getByText("In development", { exact: true }).isVisible());
    await selectStage(0);
    check("fictional projects are absent", !/AI Recipe Generator|Mining Operations Dashboard/.test(await page.locator("#projects").innerText()));
    check("retired and excluded projects are absent", !/Foodish|Lullabee|Kosmas/i.test(await page.locator("#projects").innerText()));
    check("OSFS uses its real interface screenshot", (await page.locator('article[aria-labelledby="project-osfs-formation"] img').getAttribute("src")).includes("osfs-hero"));
    const expectedLinks = {
        "osfs-formation": "https://formation.osfs.world/",
        "ortho-schuh": "https://app.orthopaede-drschuh.at/",
        "werkzeugkiste": "https://werkzeugkiste.arbeitplus.at/",
        corked: "https://github.com/samyhajar/corked",
        liemarie: "https://lisa-blue.vercel.app/",
        "payload-ai-assistant": "https://github.com/samyhajar/payload-report-ai-demo",
        "arbeit-plus-crm": "https://crm.arbeitplus-noe.at/admin",
        uppilot: "https://uppilot.vercel.app/",
        "besho-tattoo": "https://besho-tattoo.vercel.app/",
        "lenus-pharma": "https://lenus-farma-quiz.vercel.app/",
        "mia-cms": "https://mia-cms.vercel.app/",
        "payload-ai-platform": "https://payload-ai-assistant-staging.vercel.app/",
        bigboss: "https://github.com/samyhajar/bigboss",
        thoughts: "https://github.com/samyhajar/thoughts",
        "homelab-platform": "mailto:samy.hajar@gmail.com?subject=Request%20a%20demo%3A%20Homelab%20-%20AI%20Workspace",
    };
    Object.assign(expectedLinks, {
        widgeter: "https://github.com/samyhajar/widgeter",
        "django-invoice-generator": "https://github.com/samyhajar/django-invoice-generator",
        "hoppe-architekten": "https://github.com/samyhajar/hoppe-architekten",
        budgette: "https://github.com/samyhajar/budgette",
        "wp-customgpt": "https://github.com/samyhajar/WP-CustomGPT",
        "franka-mavricek": "https://github.com/samyhajar/frankamavricek",
    });
    check("WP-CustomGPT is released", await page.locator('article[aria-labelledby="project-wp-customgpt"]').getByText("Released", { exact: true }).count() === 1);
    check("Franka is past work", await page.locator('article[aria-labelledby="project-franka-mavricek"]').getByText("Past work", { exact: true }).count() === 1);
    let privateSources = 0;
    for (const [index, slugs] of groups.entries()) {
        await selectStage(index);
        check(`${index === 0 ? "completed" : "development"} pill shows its project count`, (await page.getByRole("tab").nth(index).innerText()).includes(String(slugs.length)));
        check(`home stage ${index} excludes retired projects`, !/Foodish|Lullabee|Kosmas/i.test(await page.locator("#projects").innerText()));
        for (const slug of slugs) {
            const link = page.locator(`article[aria-labelledby="project-${slug}"] [data-project-links] a`);
            check(`${slug} card has its labelled destination`, await link.count() === 1 && await link.getAttribute("href") === expectedLinks[slug] && (await link.innerText()).trim().length > 0);
        }
        privateSources += await page.locator("#projects [data-project-links]").getByRole("link", { name: /^Private repository:/ }).count();
        await loadedImages("#projects article img");
    }
    check("all twenty-one projects have distinct card destinations", Object.keys(expectedLinks).length === completedSlugs.length + developmentSlugs.length);
    check("private source links are clearly labelled", privateSources === 9);
    const corkedCard = page.locator('article[aria-labelledby="project-corked"]');
    const corkedSources = await Promise.all(["corked-home-full.png", "corked-recipes.png", "corked-create.png"].map(name => readFile(`public/projects/${name}`)));
    check("Corked screenshot sources are full device resolution", corkedSources.every(bytes => bytes.readUInt32BE(16) === 1080 && bytes.readUInt32BE(20) === 2424));
    check("Corked card shows three complete screens", await corkedCard.locator("img").evaluateAll(images => images.length === 3 && images.every(image => {
        const frame = image.getBoundingClientRect();
        return image.naturalHeight > image.naturalWidth * 2 && getComputedStyle(image).objectFit === "contain" && Math.abs(frame.width / frame.height - image.naturalWidth / image.naturalHeight) < 0.02;
    })));
    await corkedCard.scrollIntoViewIfNeeded();
    await corkedCard.screenshot({ path: path.join(output, "corked-card-complete-screens.png") });
    await page.getByRole("tablist").scrollIntoViewIfNeeded();
    await capture("project-tabs-development");
    await selectStage(0);
    await page.getByRole("tablist").scrollIntoViewIfNeeded();
    await capture("project-tabs-completed");
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await noOverflow("desktop home");
    await capture("desktop-projects-light");
    await page.locator('article[aria-labelledby="project-payload-ai-assistant"]').scrollIntoViewIfNeeded();
    await capture("desktop-real-projects-light");
    const detailLink = page.getByRole("link", { name: "View Project: OSFS Formation Portal", exact: true });
    await detailLink.focus();
    check("project links support keyboard focus", await detailLink.evaluate(element => element === document.activeElement));
    await page.keyboard.press("Enter");
    await page.waitForURL("**/en/projects/osfs-formation");
    check("keyboard activation opens case study", await page.getByRole("heading", { level: 1 }).innerText() === "OSFS Formation Portal");
    await page.getByRole("button", { name: "Next screenshot", exact: true }).click();
    await page.getByAltText("OSFS Formation Portal screenshot 2").waitFor();
    check("case-study carousel advances", true);
    await capture("desktop-case-study");
    await goto("/en/projects/liemarie");
    const gallery = page.locator("[data-project-gallery]");
    const galleryImage = gallery.locator("img");
    await galleryImage.evaluate(element => element.decode());
    check("case-study image fills its preview without padding", await galleryImage.evaluate(element => {
        const image = element.getBoundingClientRect();
        const frame = element.closest("[data-project-gallery]").getBoundingClientRect();
        return Math.abs(image.width - frame.width) <= 2 && Math.abs(image.height - frame.height) <= 2 && Math.abs(image.left - frame.left) <= 1 && Math.abs(image.top - frame.top) <= 1 && getComputedStyle(element).objectFit === "cover";
    }));
    check("case-study website link is beside its content", await page.locator("main [data-project-links]").getByRole("link", { name: /^Visit Site:/ }).getAttribute("href") === expectedLinks.liemarie);
    await gallery.scrollIntoViewIfNeeded();
    await gallery.screenshot({ path: path.join(output, "liemarie-full-card.png") });
    await goto("/en/projects/corked");
    const corkedGallery = page.locator('[data-project-gallery][data-image-layout="portrait"]');
    const verifyCorkedImage = async name => {
        const image = corkedGallery.locator("img").last();
        await image.evaluate(element => element.decode());
        check(name, await image.evaluate(element => {
            const frame = element.closest("[data-project-gallery]").getBoundingClientRect();
            return getComputedStyle(element).objectFit === "contain" && Math.abs(frame.width / frame.height - element.naturalWidth / element.naturalHeight) < 0.02;
        }));
    };
    await verifyCorkedImage("Corked detail shows the complete portrait screen without zoom");
    await corkedGallery.screenshot({ path: path.join(output, "corked-detail-complete-screen.png") });
    await page.getByRole("button", { name: "Next screenshot", exact: true }).click();
    await page.getByAltText("Corked screenshot 2").waitFor();
    await verifyCorkedImage("Corked carousel retains complete screens after advancing");
    await page.setViewportSize({ width: 390, height: 844 });
    await verifyCorkedImage("Corked mobile gallery preserves the full screen");
    await noOverflow("Corked mobile detail");
    await corkedGallery.screenshot({ path: path.join(output, "corked-mobile-complete-screen.png") });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await goto("/en/projects/homelab-platform");
    check("undeployed Homelab has an honest contact action", await page.locator("main [data-project-links] a").getAttribute("href") === expectedLinks["homelab-platform"] && await page.getByText("In development", { exact: true }).count() === 1);

    const slugs = [...completedSlugs, ...developmentSlugs];
    for (const locale of ["en", "de", "fr", "es"]) {
        await goto(`/${locale}/projects`);
        check(`${locale} archive has exactly two pill tabs`, await page.getByRole("tab").count() === 2);
        for (const [index, expected] of groups.entries()) {
            await selectStage(index);
            check(`${locale} archive stage ${index} has the correct projects newest first`, JSON.stringify(await cardSlugs()) === JSON.stringify(expected));
            check(`${locale} stage ${index} card URLs retain locale`, (await page.locator("article h3 a").evaluateAll(elements => elements.map(element => element.getAttribute("href")))).every(href => href.startsWith(`/${locale}/projects/`)));
            await noOverflow(`${locale} archive stage ${index}`);
            if (locale === "en") await loadedImages("article.project-card img");
        }
        await selectStage(0);
        if (locale === "en") {
            await page.evaluate(() => window.scrollTo(0, 0));
            await capture("desktop-archive-light");
        }
        for (const slug of slugs) {
            const response = await context.request.get(`${base}/${locale}/projects/${slug}`);
            check(`${locale}/${slug} case study renders`, response.status() === 200 && (await response.text()).includes("<h1"));
        }
        for (const slug of ["foodish-admin", "lullabee", "kosmas-cms"]) {
            const removed = await context.request.get(`${base}/${locale}/projects/${slug}`);
            check(`${locale}/${slug} is excluded from the portfolio`, removed.status() === 404);
        }
        await page.setViewportSize({ width: 320, height: 844 });
        await noOverflow(`${locale} pill tabs at 320px`);
        await selectStage(1);
        await noOverflow(`${locale} development pill tabs at 320px`);
        await page.setViewportSize({ width: 1440, height: 1000 });
    }

    await goto("/en/projects");
    await page.getByRole("button", { name: "Switch Language", exact: true }).click();
    await page.getByRole("menuitem", { name: /Deutsch/ }).click();
    await page.waitForURL("**/de/projects");
    check("language switching preserves current page", true);
    await page.getByRole("button", { name: "Toggle theme", exact: true }).click();
    await page.waitForFunction(() => document.documentElement.classList.contains("dark"));
    await capture("desktop-archive-dark");
    await page.reload({ waitUntil: "networkidle" });
    check("theme choice persists after reload", await page.locator("html").evaluate(element => element.classList.contains("dark")));
    await page.getByRole("button", { name: "Toggle theme", exact: true }).click();

    await page.setViewportSize({ width: 390, height: 844 });
    await goto("/en");
    check("consent choice survives navigation", await page.getByRole("button", { name: "Only necessary", exact: true }).count() === 0);
    await noOverflow("mobile home");
    await capture("mobile-home-light");
    await page.locator("#projects article").first().scrollIntoViewIfNeeded();
    await loadedImages("#projects article img");
    await page.locator("#projects article").first().scrollIntoViewIfNeeded();
    await capture("mobile-projects-light");
    await selectStage(1);
    await loadedImages("#projects article img");
    await noOverflow("mobile development tab");
    await page.getByRole("tablist").scrollIntoViewIfNeeded();
    await capture("mobile-project-tabs-development");
    await goto("/de/projects");
    await page.getByRole("button", { name: "Open menu", exact: true }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Projekte", exact: true }).click();
    await page.waitForURL(url => url.pathname.replace(/\/$/, "") === "/de" && url.hash === "#projects");
    check("mobile archive navigation returns to localized homepage", true);
    check("mobile menu closes on navigation", await page.getByRole("dialog").count() === 0);

    await goto("/en");
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Get In Touch", exact: true }).click();
    await page.getByRole("dialog").waitFor();
    check("contact dialog opens", await page.getByRole("dialog").getByRole("heading", { name: "Get in touch", exact: true }).isVisible());
    check("email action remains available", await page.getByRole("dialog").getByRole("link", { name: /Email me/ }).count() === 1);
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "detached" });
    check("contact dialog closes with Escape", await page.getByRole("dialog").count() === 0);
    await page.getByRole("button", { name: "Open menu", exact: true }).click();
    await page.getByRole("dialog").getByRole("button", { name: "Book a Call", exact: true }).click();
    await page.getByRole("heading", { name: "Get in touch", exact: true }).waitFor();
    check("mobile menu can open contact dialog", true);
    await capture("mobile-contact");
    await page.keyboard.press("Escape");
    await page.getByRole("heading", { name: "Get in touch", exact: true }).waitFor({ state: "detached" });
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "detached" });
    await openCookieSettings();
    check("cookie preferences can be reopened", await page.getByRole("button", { name: "Only necessary", exact: true }).isVisible());
    await page.getByRole("button", { name: "Allow counter", exact: true }).click();
    check("optional consent can be accepted", (await context.cookies()).some(cookie => cookie.name === "portfolio_cookie_consent" && cookie.value === "accepted"));
    await openCookieSettings();
    await page.getByRole("button", { name: "Only necessary", exact: true }).click();
    check("optional consent can be revoked", (await context.cookies()).some(cookie => cookie.name === "portfolio_cookie_consent" && cookie.value === "rejected"));

    for (const route of ["/en/resume", "/en/privacy", "/en/imprint"]) await goto(route);
    const resume = await context.request.get(`${base}/Samy_Hajar_Lebenslauf.pdf`);
    check("resume PDF remains accessible", resume.status() === 200 && resume.headers()["content-type"].includes("application/pdf"));
    const digest = bytes => createHash("sha256").update(bytes).digest("hex");
    check("served CV exactly matches the new supplied PDF", digest(await resume.body()) === digest(await readFile("public/Samy_Hajar_Lebenslauf.pdf")));
    const legacyResume = await context.request.get(`${base}/SamyHajar_resume_2025_Deutsch.pdf`, { maxRedirects: 0 });
    check("old CV URL redirects to the new CV", legacyResume.status() === 308 && new URL(legacyResume.headers().location, base).pathname === "/Samy_Hajar_Lebenslauf.pdf");
    for (const locale of ["en", "de", "fr", "es"]) {
        await goto(`/${locale}/resume`);
        check(`${locale} resume embeds the new CV`, (await page.locator('object[type="application/pdf"]').getAttribute("data")).startsWith("/Samy_Hajar_Lebenslauf.pdf#"));
        check(`${locale} resume provides a direct PDF action`, await page.locator('a[href="/Samy_Hajar_Lebenslauf.pdf"]').count() >= 1);
    }
    const missing = await context.request.get(`${base}/en/projects/does-not-exist`);
    check("unknown project returns 404", missing.status() === 404);
    for (const slug of ["ai-recipe-generator", "mining-dashboard", "foodish-admin", "lullabee", "kosmas-cms"]) {
        const removed = await context.request.get(`${base}/en/projects/${slug}`);
        check(`${slug} is no longer a published project`, removed.status() === 404);
    }

    for (const width of [320, 768, 1024]) {
        await page.setViewportSize({ width, height: 1000 });
        await goto("/en/projects");
        await noOverflow(`archive at ${width}px`);
        await selectStage(1);
        await noOverflow(`development archive at ${width}px`);
        await goto("/en");
        await noOverflow(`home at ${width}px`);
    }
    await context.close();
    const systemContext = await browser.newContext({ colorScheme: "dark", reducedMotion: "reduce" });
    const systemPage = await systemContext.newPage();
    await systemPage.goto(`${base}/en`, { waitUntil: "networkidle" });
    check("fresh session follows dark system theme", await systemPage.locator("html").evaluate(element => element.classList.contains("dark")));
    await systemPage.getByRole("button", { name: "Toggle theme", exact: true }).click();
    await systemPage.waitForFunction(() => document.documentElement.classList.contains("light"));
    check("first theme click switches resolved system theme", true);
    await systemContext.close();
    check("no browser runtime or console errors", runtimeErrors.length === 0);
    await writeFile(path.join(output, "verification.json"), JSON.stringify({ base, checks, runtimeErrors, optionalRequests, status: "passed" }, null, 2));
    console.log(`Verified ${checks.length} checks. Screenshots: ${output}`);
} catch (error) {
    if (!page.isClosed()) await capture("failure");
    await writeFile(path.join(output, "verification.json"), JSON.stringify({ base, checks, runtimeErrors, status: "failed", error: error.message }, null, 2));
    throw error;
} finally {
    await browser.close();
}
