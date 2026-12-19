// Serve frontend/ on 127.0.0.1:8765 and run with Chrome and playwright-core.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const out = process.env.REPORT_DIR || '_bmad-output/initiative-portfolio-2-0/tickets/epic-productos/evidencia';
const root = (process.env.TEST_SITE || 'http://127.0.0.1:8765') + '/';
fs.mkdirSync(out, {recursive:true});

async function products(browser) {
    const report = [];
    for (const width of [390, 1440]) {
        const page = await browser.newPage({viewport:{width,height:900}});
        await page.route('**/*', route => {
            const url = route.request().url();
            return url === root+'filo/download-count' || !url.startsWith(root) ? route.abort() : route.continue();
        });
        // Upper bounds in bytes with every lazy image decoded, at DPR 1.
        const routes = [
            ['filo/es.html','filo/',1600000],
            ['brasa/es.html','brasa/',width === 390 ? 220000 : 1150000],
            ['temple/es.html','temple/',width === 390 ? 220000 : 800000],
            ['firulet-map/','firulet-map/en.html',250000],
            ['/audio-dsp-lab/index.html','/audio-dsp-lab/en.html',50000]
        ];
        for (const [es,en,budget] of routes) for (const path of [es,en]) {
            const spanish = path === es;
            await page.goto(spanish ? root : root+'en.html');
            const link = page.locator('a[href="'+path+'"]');
            if (width === 390) await link.click();
            else await link.press('Enter');
            await page.waitForURL(new URL(path, root).href);
            await page.evaluate(async () => {
                const imgs = [...document.images];
                imgs.forEach(img => img.loading = 'eager');
                await Promise.all(imgs.map(img => img.decode()));
            });
            const bytes = await page.evaluate(() => performance.getEntriesByType('navigation')[0].encodedBodySize +
                performance.getEntriesByType('resource').reduce((n,r)=>n+r.encodedBodySize,0));
            assert.equal(await page.locator('html').getAttribute('lang'), spanish ? 'es' : 'en');
            assert(bytes > 0 && bytes <= budget, path+' '+bytes+' / '+budget);
            report.push({width,path,bytes});
        }
        await page.close();
    }
    return report;
}

async function measurementsTest(browser) {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const results = [];
    for (const file of ['pruebas','testing']) {
        await page.goto(root+'audio-dsp-lab/');
        await page.locator('a[href="/filo/'+file+'.html"]').press('Enter');
        await page.waitForURL(root+'filo/'+file+'.html');
        const readings = await page.evaluate(() => {
            const values = [];
            const tone = document.querySelector('#tone');
            const drive = document.querySelector('#drive');
            for (const t of tone.options) for (const d of drive.options) {
                tone.value = t.value;
                drive.value = d.value;
                drive.dispatchEvent(new Event('change'));
                for (const b of document.querySelectorAll('[data-mode]')) {
                    b.click();
                    const plot = document.querySelector('#plot');
                    const result = document.querySelector('output').textContent.replace(',', '.');
                    const row = measurements.find(r => r[0] === +tone.value && r[2] === +drive.value && r[3] === +b.dataset.mode);
                    if (!plot.querySelector('circle') || !result.endsWith(row[8].toFixed(2)+' dBc')) throw Error(result);
                    values.push([tone.value,drive.value,b.dataset.mode,result,plot.innerHTML.replaceAll(',','.')]);
                }
            }
            return values;
        });
        assert.equal(readings.length,24);
        results.push(readings);
        const unavailable = async () => {
            assert.equal(await page.locator('#plot > *').count(),0);
            assert.equal(await page.locator('#compare').textContent(),'');
            assert.equal(await page.locator('output').textContent(),file==='testing'?'Measurement unavailable':'Medición no disponible');
        };
        await page.evaluate(() => { delete spectra['1493-2-4']; });
        await page.click('[data-mode="4"]');
        await unavailable();
        await page.click('[data-mode="8"]');
        assert.equal(await page.locator('#plot circle').count(),1);
        await page.route('**/filo-110-data.js*', r => r.abort());
        await page.reload();
        await page.selectOption('#tone','2261');
        await unavailable();
        await page.unroute('**/filo-110-data.js*');
    }
    assert.deepEqual(errors,[]);
    assert(results[0].every((r,i)=>JSON.stringify(r)===JSON.stringify(results[1][i])), 'ES/EN mismatch');
    await page.close();
    return results[0].map(r=>r.slice(0,4));
}

async function counterTest(browser) {
    for (const path of ['filo/', 'filo/es.html']) {
        const online = await browser.newPage();
        await online.route(root+'filo/download-count', r => r.fulfill(
            r.request().method() === 'HEAD'
                ? {status:200, headers:{'content-type':'application/octet-stream','content-length':'42'}}
                : {status:405}));
        await online.goto(root+path);
        await online.waitForSelector('#download-count:not([hidden])',{timeout:3000});
        assert.equal(await online.innerText('#download-count'),'21');
        await online.close();
    }
    const page = await browser.newPage({acceptDownloads:true});
    await page.addInitScript(() => { window.fetch = async () => { throw Error('offline'); }; });

    await page.goto(root+'filo/');
    const badge = page.locator('#download-count');
    assert(await badge.isHidden());
    const link = page.locator('a[download]:has(#download-count)').first();
    await link.evaluate(a => a.href = 'guides/README.md');
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    assert.equal(download.url(), root+'filo/guides/README.md');
    assert.equal(await download.failure(),null);
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('frontend/filo/guides/README.md'));
    await page.evaluate(async () => {
        const response = size => new Response(null,{headers:{'content-type':'application/octet-stream','content-length':size}});
        let resolve;
        window.fetch = () => new Promise(done=>{resolve=done;});
        const slow = showDownloads();
        window.fetch = async () => response('42');
        await showDownloads();
        resolve(response('20'));
        await slow;
    });
    assert.equal(await badge.innerText(),'21');
    assert(await badge.isVisible());
    await page.evaluate(async () => {
        window.fetch = async () => new Response(null,{headers:{'content-type':'application/octet-stream','content-length':'3'}});
        await showDownloads();
    });
    assert(await badge.isHidden());
    await page.clock.install();
    await page.evaluate(() => {
        window.fetch = (_, {signal}) => new Promise((resolve,reject) =>
            signal.addEventListener('abort', () => reject(signal.reason)));
        window.pendingCount = showDownloads();
    });
    await page.clock.fastForward(8100);
    await page.evaluate(() => window.pendingCount);
    assert(await badge.isHidden());
    assert(await link.isEnabled());
    await page.close();
}

(async () => {
    const browser = await chromium.launch({channel:'chrome', downloadsPath:require('node:path').resolve('.local/e04-downloads')});
    try {
        const report = await products(browser);
        const readings = await measurementsTest(browser);
        await counterTest(browser);
        console.log('Products, measurements and counter passed');
        fs.writeFileSync(out+'/mediciones.json', JSON.stringify(readings,null,2)+'\n');
        fs.writeFileSync(out+'/productos.json', JSON.stringify(report,null,2)+'\n');
    } finally { await browser.close(); }
})();
