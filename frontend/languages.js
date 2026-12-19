// Product pages keep their anchor. The homepage also tracks scrolling and native disclosures.
const languageLink = document.querySelector('a.language');
const openJobs = new Set();
function syncLanguageLink(event) {
    const job = event?.target;
    if (job instanceof HTMLDetailsElement) {
        openJobs.delete(job);
        if (job.open) openJobs.add(job);
    }
    const current = document.querySelector('.nav-link[aria-current]');
    const section = current && document.getElementById(decodeURIComponent(current.hash.slice(1)));
    const target = document.querySelector(':target');
    const latest = [...openJobs].at(-1);
    let hash = current?.hash || location.hash;
    const inView = node => {
        const rect = node?.getBoundingClientRect();
        return rect && rect.bottom > 0 && rect.top < innerHeight;
    };
    if (latest && (section?.contains(latest) || inView(latest.querySelector('summary')))) {
        const readingCase = latest.contains(target) && inView(target);
        hash = readingCase ? location.hash : latest.querySelector('summary').id;
    }
    languageLink.hash = hash;
}
for (const name of ['hashchange', 'pageshow', 'scroll', 'resize']) {
    window.addEventListener(name, syncLanguageLink, {passive:true});
}
document.addEventListener('toggle', syncLanguageLink, true);
syncLanguageLink();
