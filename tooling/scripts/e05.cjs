// Serve frontend/ on 127.0.0.1:8765. Requires playwright-core, Chrome and axe-core.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const root = process.env.TEST_SITE || 'http://127.0.0.1:8765';
const origin = 'https://www.arielgrillo.es';
const out = process.env.REPORT_DIR || '_bmad-output/initiative-portfolio-2-0/tickets/epic-idiomas/evidencia';
const paths = [...fs.readFileSync('frontend/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const pages = fs.readdirSync('frontend',{recursive:true}).filter(f=>f.endsWith('.html'))
    .map(f=>origin+'/'+f.replaceAll('\\','/').replace(/index\.html$/,''));
assert.deepEqual(paths.toSorted(),pages.toSorted());

(async()=>{
    const browser = await chromium.launch({channel:'chrome'});
    const report = [];
    try {
        for (const width of [320,390,768,1440]) {
            const page = await browser.newPage({viewport:{width,height:900}});
            await page.route('**/download-count', r=>r.abort());
            for (const url of paths) {
                const path = new URL(url).pathname;
                await page.goto(root+path);
                await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
                const audit = await page.evaluate(async()=>{
                    const meta = selector=>document.querySelector(selector)?.content;
                    const lang = document.documentElement.lang;
                    return {
                        downloads:[...document.links].filter(a=>a.pathname.startsWith('/downloads/')).map(a=>a.pathname),
                        lang, title:document.title, description:meta('meta[name=description]'),
                        canonical:document.querySelector('link[rel=canonical]')?.href,
                        og:['title','description','image','url'].map(k=>meta('meta[property="og:'+k+'"]')),
                        alternatives:[...document.querySelectorAll('link[hreflang]')].map(a=>[a.hreflang,a.href]),
                        violations:(await axe.run()).violations.map(v=>v.id)
                    };
                });
                assert.equal(audit.alternatives.length,2,path);
                assert(['es','en'].includes(audit.lang));
                assert(audit.alternatives.some(([l,u])=>l===audit.lang && u===url),path);
                assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),path);
                assert(!/[ÃÂ�]/.test(await page.locator('body').innerText()),path);
                assert(audit.title && audit.description && audit.og.every(Boolean), path);
                assert.equal(audit.canonical,url);
                assert.equal(audit.og[3],url);
                assert(fs.existsSync('frontend'+new URL(audit.og[2]).pathname),audit.og[2]);
                assert.deepEqual(audit.violations,[],path);
                await page.keyboard.press('Tab');
                assert(await page.locator('a:focus[href^="#"]').count(),path);
                await page.keyboard.press('Enter');
                await page.waitForSelector('main:focus',{timeout:2000}).catch(()=>assert.fail(path+' skip'));
                assert((await page.locator('main').ariaSnapshot()).includes('main'),path);
                const alternate = audit.alternatives.find(([l])=>l!==audit.lang);
                const switcher = page.locator('a.language, header a[lang="'+alternate[0]+'"]').first();
                assert.equal(new URL(await switcher.getAttribute('href'),url).pathname,new URL(alternate[1]).pathname);
                report.push({width,path,lang:audit.lang,alternatives:audit.alternatives,downloads:audit.downloads,violations:audit.violations});
            }
            await page.close();
        }
        for (const item of report) for (const [lang,url] of item.alternatives) {
            const other = report.find(r=>origin+r.path===url);
            assert.deepEqual(other?.downloads,item.downloads);
            assert(other && other.lang===lang && other.alternatives.some(([l,u])=>l===item.lang && u===origin+item.path));
        }
        const page = await browser.newPage();
        for (const path of ['/', '/en.html']) {
            await page.goto('about:blank');
            await page.goto(root+path+'#experiencia_compañias');
            await page.setViewportSize({width:1440,height:844});
            await page.locator('.nav-link').first().focus();
            await page.setViewportSize({width:390,height:844});
            await page.waitForSelector('.nav-toggle:focus',{timeout:3000});
            await page.setViewportSize({width:1440,height:844});
            await page.waitForSelector('.nav-link:focus',{timeout:3000});
            for (const id of ['globant','adevinta','adevinta']) await page.locator('#'+id).click();
            await page.waitForFunction(()=>document.querySelector('.language').hash==='#globant',null,{timeout:3000});
            await page.locator('.language').press('Enter');
            await page.waitForSelector('details[open] > #globant',{timeout:3000});
            await page.locator('#contacto').scrollIntoViewIfNeeded();
            await page.waitForFunction(()=>document.querySelector('.language').hash==='#contacto',null,{timeout:3000});
            await page.goto(root+path+'#datos-deportivos');
            await page.locator('a.language').press('Enter');
            await page.waitForSelector('details[open] #datos-deportivos:focus',{timeout:3000});
            assert.notEqual(new URL(page.url()).pathname,path);
        }
        await page.goto(root+'/filo/pruebas.html#alias');
        await page.selectOption('#tone','1493');
        await page.selectOption('#drive','2');
        await page.click('[data-mode="4"]');
        const measurement = await page.innerText('output');
        await page.reload();
        assert.equal(await page.innerText('output'),measurement);
        await page.locator('header a[lang=en]').press('Enter');
        await page.waitForSelector('html[lang=en] [data-mode="4"][aria-pressed=true]',{timeout:3000});
        assert.equal(await page.inputValue('#tone'),'1493');
        assert.equal(await page.inputValue('#drive'),'2');
        assert(page.url().endsWith('#alias'));
        await page.goto(root+'/audio-dsp-lab/index.html?lang=en#simd');
        await page.waitForURL('**/en.html#simd',{timeout:3000});
        await page.locator('#offset').press('ArrowLeft');
        await page.click('#step');
        const status = page.locator('[role=status]');
        assert.equal(await status.getAttribute('aria-live'),'polite');
        assert.equal(await status.innerText(),'Step 1 of 16');
        const groups = page.locator('#lanes [role=img]');
        assert.equal(await groups.count(),3);
        assert.match(await groups.first().getAttribute('aria-label'),/^Samples: 3, 3,/);
        await page.locator('nav a[lang=es]').press('Enter');
        await page.waitForSelector('html[lang=es] #offset',{timeout:3000});
        assert.equal(await page.inputValue('#offset'),'2');
        assert.equal(await status.innerText(),'Paso 1 de 16');
        assert.match(await groups.first().getAttribute('aria-label'),/^Muestras: 3, 3,/);
        await page.locator('#step').press('Enter');
        assert.equal(await status.innerText(),'Paso 2 de 16');
        await page.locator('#run').press('Enter');
        assert.equal(await status.getAttribute('aria-live'),'off');
        await page.locator('#run').press('Enter');
        assert.equal(await status.getAttribute('aria-live'),'polite');
        assert(page.url().endsWith('#simd'));
        fs.mkdirSync(out,{recursive:true});
        fs.writeFileSync(out+'/auditoria.json',JSON.stringify(report.filter(r=>r.width===320).map(({path,lang,downloads,violations})=>({path,lang,downloads:downloads.length,widths:report.filter(r=>r.path===path).map(r=>r.width),violations})),null,2)+'\n');
        console.log(report.length+' audits passed');
    } finally {await browser.close();}
})();
