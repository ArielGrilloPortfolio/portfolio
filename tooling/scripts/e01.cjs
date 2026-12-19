/* Run from repo root with playwright-core, Chrome and Python available. */
const { chromium } = require('playwright-core');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const out = process.env.REPORT_DIR || '_bmad-output/initiative-portfolio-2-0/tickets/epic-identidad/evidencia';
fs.mkdirSync(out, { recursive: true });
const server = spawn('python', ['-m', 'http.server', '8764', '--bind', '127.0.0.1', '--directory', 'frontend'], {stdio:'ignore'});
const url = 'http://127.0.0.1:8764/';
const report = [];
async function thumbnails(page, extension, large = false) {
    const names = ['filo','temple','brasa','firulet-map','trama-laboratorio','goal-tracker'];
    const images = await page.locator('picture img').all();
    assert.equal(images.length, 6);
    for(const [index,img] of images.entries()) {
        await img.scrollIntoViewIfNeeded();
        const src = await img.evaluate(async el => {
            await el.decode();
            if(getComputedStyle(el).objectFit !== 'cover') throw Error(el.src);
            return el.currentSrc;
        });
        const ext = extension === '.webp' && names[index] === 'goal-tracker' ? '.png' : extension;
        const base = url+'images/'+names[index]+'-portada';
        assert(src === base+ext || (!large && src === base+'-420'+ext), src);
    }
}

async function verify(browser) {
    for (let i = 0; i < 3; i++) {
        const page = await browser.newPage({viewport:{width:390,height:844}});
        const failures = [];
        const cdp = await page.context().newCDPSession(page);
        await cdp.send('Network.enable');
        await cdp.send('Network.setCacheDisabled', {cacheDisabled:true});
        const requests = new Map();
        cdp.on('Network.requestWillBeSent', ({requestId,request,type}) => {
            if (/^https?:/.test(request.url)) requests.set(requestId,{url:request.url,type});
        });
        cdp.on('Network.responseReceived', ({requestId,response}) => {
            const item = requests.get(requestId);
            if(item) item.status = response.status;
        });
        cdp.on('Network.loadingFinished', ({requestId,encodedDataLength}) => {
            const item = requests.get(requestId);
            if(item) item.bytes = encodedDataLength;
        });
        page.on('requestfailed', r => failures.push(r.url()));
        page.on('response', r => { if (!r.ok()) failures.push(r.url()); });
        await page.goto(url, {waitUntil:'networkidle'});
        // Allow Chrome to start lazy image requests after the first layout.
        await page.waitForTimeout(1000);
        await page.waitForLoadState('networkidle');
        const data = await page.evaluate(() => ({
            html: performance.getEntriesByType('navigation')[0].transferSize,
            resources: performance.getEntriesByType('resource').map(r => [r.name,r.transferSize])
        }));
        data.bytes = data.resources.reduce((sum,r) => sum + r[1],0);
        data.network = [...requests.values()];
        assert.deepEqual(failures, []);
        for(const item of data.network) {
            assert.equal(item.status,200,item.url);
            assert(item.bytes>0,item.url);
            assert(item.url.startsWith(url),item.url);
        }
        data.cdpHtml = data.network.find(item=>item.type==='Document').bytes;
        data.cdpBytes = data.network.reduce((sum,item)=>sum+item.bytes,0)-data.cdpHtml;
        report.push({...data, failures});
        console.log(data.bytes,data.html,failures);
        await page.close();
    }
    fs.writeFileSync(out+'/transfer.json', JSON.stringify(report,null,2));
    assert(report.map(r=>r.bytes).sort((a,b)=>a-b)[1]<1000000);
    assert(report.map(r=>r.cdpBytes).sort((a,b)=>a-b)[1]<1000000);
    const jpg = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});
    await jpg.goto(url);

    await jpg.locator('picture source').evaluateAll(nodes=>nodes.forEach(node=>node.remove()));
    await thumbnails(jpg,'.jpg');
    await jpg.close();
    const retina = await browser.newPage({viewport:{width:1440,height:844},deviceScaleFactor:2});
    await retina.goto(url);
    await thumbnails(retina,'.webp',true);
    await retina.close();
    for (const width of [320,390,768,1440]) {
        const viewport = {width,height:844};
        const page = await browser.newPage({viewport,reducedMotion:'reduce'});
        page.setDefaultTimeout(4000);
        await page.goto(url);
        const menu = page.locator('.nav-toggle');
        const contact = page.locator('.nav-link').last();
        const shot = name => page.screenshot({path:out+'/'+width+'-'+name+'.png'});
        console.log(width,await page.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('h1').getBoundingClientRect().top]));
        assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth &&
            document.querySelector('h1').getBoundingClientRect().top>=document.querySelector('nav').getBoundingClientRect().bottom &&
            !document.getAnimations().length));
        await shot('inicio');
        if(width<1024) await menu.press('Enter');
        const box = await contact.boundingBox();
        assert(box.x>=0 && box.x+box.width<=width && box.y+box.height<=844);
        if(width<1024) {
            await shot('menu');
            await contact.press('Escape');
            assert(await menu.evaluate(b=>b===document.activeElement));
        }
        async function check(id) {
            await page.waitForFunction(id=>{
                const heading = document.getElementById(id).querySelector('h1,h2').getBoundingClientRect();
                const header = document.querySelector('nav').getBoundingClientRect();
                return document.activeElement.id===id &&
                    document.querySelector(':target')?.id===id &&
                    document.querySelector('[aria-current]')?.getAttribute('href')==='#'+id &&
                    document.activeElement.getBoundingClientRect().top>=header.bottom &&
                    heading.height>0 && heading.top>=header.bottom && heading.bottom<=innerHeight &&
                    heading.left>=0 && heading.right<=innerWidth;
            },id);
        }
        async function go(id) {
            if(width<1024) await menu.click();
            await page.locator('.nav-link[href="#'+id+'"]').click();
            await check(id);
        }
        const exp='experiencia_compañias';
        const [first, second] = await Promise.all((await page.locator('.cta-button').all()).map(a=>a.boundingBox()));
        assert(first.x+first.width < second.x || first.y+first.height < second.y);
        for (const id of ['proyectos_personales',exp]) {
            for (const keyboard of [false,true]) {
                await go('inicio');
                const action = page.locator('.cta-button[href="#'+id+'"]');
                if (keyboard) {
                    await page.keyboard.press('Tab');
                    if(id===exp) await page.keyboard.press('Tab');
                    assert(await action.evaluate(a=>a.matches(':focus-visible')));
                    await shot('foco-'+id);
                    await page.keyboard.press('Enter');
                } else await action.click();
                await check(id);
            }
        }
        assert.equal(await page.locator('details').count(),6);
        const job=page.locator('summary').first();
        await job.press('Enter');
        assert.equal(await page.locator('details[open]').count(),1);
        await shot('experiencia');
        await job.press('Enter');
        await go('acerca');
        await go('contacto');
        await shot('contacto');
        await go(exp);
        await go('proyectos_personales');
        await page.goBack();
        await check(exp);
        await page.reload();
        await check(exp);
        await thumbnails(page,'.webp');
        await go('proyectos_personales');
        await shot('proyectos');
        assert.deepEqual(await page.locator('.product').evaluateAll(as=>as.slice(4).map(a=>a.getAttribute('href'))),
            ['https://trama.arielgrillo.es','https://www.goaltracker.es']);
        await page.locator('.lab').press('Enter');
        await page.waitForURL(url+'audio-dsp-lab/index.html');
        assert((await page.title()).startsWith('Audio DSP Lab'));
        await page.goBack();
        for(const path of ['filo/es.html','temple/es.html','brasa/es.html','firulet-map/']) {
            const a = page.locator('.product[href="'+path+'"]');
            for(const keyboard of [false,true]) {
                const response = page.waitForResponse(r=>r.url()===url+path && r.request().isNavigationRequest());
                if(keyboard) await a.press('Enter');
                else await a.click();
                await page.waitForURL(url+path);
                assert.equal((await response).status(),200);
                assert((await page.title()).toLowerCase().startsWith(path.split('/')[0].replace('-', ' ')));
                await page.goBack();
            }
        }
        await page.close();
        const fallback = await browser.newPage({viewport,javaScriptEnabled:false});
        await fallback.goto(url);
        await fallback.locator('.nav-link').last().click();
        await fallback.waitForURL(url+'#contacto');
        assert.deepEqual(await fallback.locator('.social-icon').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),
            ['https://github.com/arielgrillo','https://www.linkedin.com/in/arielgrillo/','mailto:info@arielgrillo.es']);
        assert(await fallback.getByText('info@arielgrillo.es').isVisible());
        await fallback.close();
        fs.writeFileSync(out+'/'+width+'-recorridos.json',JSON.stringify({width,first,second,keyboard:true,mouse:true,history:true,contactWithoutJS:true},null,2));
    }
}
(async()=>{
    const browser = await chromium.launch({channel:'chrome'});
    try { await verify(browser); }
    finally { await browser.close(); }
})().finally(()=>server.kill());
