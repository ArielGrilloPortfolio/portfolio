// Serve frontend/ on 127.0.0.1:8765 and run with playwright-core and Chrome.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const dir = '_bmad-output/initiative-portfolio-2-0/tickets/epic-trayectoria';
const url = (process.env.TEST_SITE || 'http://127.0.0.1:8765') + '/';
const cases = [
    ['accesos-futbol', 'globant', 'globant'],
    ['datos-deportivos', 'globant', 'datos-deportivos'],
    ['coches-motos', 'adevinta', 'adevinta']
];
const normalize = text => text.replace(/\s+/g, ' ').trim();

(async () => {
    const browser = await chromium.launch({ channel: 'chrome' });
    const report = [];
    try {
        for (const width of [320, 390, 768, 1440]) {
            const page = await browser.newPage({ viewport: { width, height: 844 } });
            await page.goto(url);
            // Native fragment focus can happen before the page's hashchange handler.
            await page.evaluate(() => window.addEventListener('hashchange', event => {
                document.documentElement.dataset.fragment = new URL(event.newURL).hash;
            }));
            const jobs = page.locator('details');
            assert.equal(await jobs.count(), 6);
            for (const job of await jobs.all()) {
                const summary = job.locator('summary');
                for (const open of [true, false]) {
                    await summary.press('Enter');
                    assert.equal(await job.evaluate(el => el.open), open);
                }
            }
            assert(await page.evaluate(() => [...document.querySelectorAll('details a')].every(a =>
                a.hash && document.getElementById(a.hash.slice(1)))));
            for (const [id, job, source] of cases) {
                await page.goto(url + '#' + id);
                await page.waitForSelector('#' + id + ':focus', { timeout: 3000 });
                const article = page.locator('#' + id);
                assert(await article.evaluate(el => el.getBoundingClientRect().top >= 60 &&
                    el.getBoundingClientRect().top < innerHeight && document.documentElement.scrollWidth <= innerWidth));
                const approved = normalize(fs.readFileSync(dir + '/borrador-' + source + '.md', 'utf8').split('## Nota interna')[0]);
                for (const text of await article.locator('h3,h4,p:not(.case-date)').allTextContents()) {
                    assert(approved.includes(normalize(text)), text);
                }
                await article.locator('a[href="#' + job + '"]').press('Enter');
                await page.waitForSelector('details[open] > #' + job + ':focus', { timeout: 3000 });
                await page.waitForFunction(hash => document.documentElement.dataset.fragment === hash, '#'+job, {timeout:3000});
                assert((await page.locator('#' + job).boundingBox()).y >= 60);
                if (job === 'globant') {
                    await page.locator('.case-links a[href="#' + id + '"]').press('Enter');
                    await page.waitForSelector('#' + id + ':focus', { timeout: 3000 });
                    await page.waitForFunction(hash => document.documentElement.dataset.fragment === hash, '#'+id, {timeout:3000});
                }
                await article.locator('a[href="#contacto"]').press('Enter');
                await page.waitForSelector('#contacto:focus a[href^="mailto:"]', { timeout: 3000 });
                report.push({ width, id, job, contact: true });
            }
            await page.close();
        }
        fs.writeFileSync((process.env.REPORT_DIR || dir + '/evidencia') + '/casos.json', JSON.stringify(report, null, 2) + '\n');
        console.log(report.length + ' checks passed');
    } finally {
        await browser.close();
    }
})();
