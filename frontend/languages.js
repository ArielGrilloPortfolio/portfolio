// Mirror the active section or the last job the visitor opened.
const languageLink = document.querySelector('a.language');
function syncLanguageLink(event) {
    const target = document.querySelector(':target');
    const job = event?.target;
    if (job instanceof HTMLDetailsElement && job.open && !job.contains(target)) {
        languageLink.hash = job.querySelector('summary').id;
    } else if (target?.closest('details:not([open])')) {
        languageLink.hash = target.closest('section').id;
    } else {
        languageLink.hash = location.hash;
    }
}
window.addEventListener('hashchange', syncLanguageLink);
document.addEventListener('toggle', syncLanguageLink, true);
syncLanguageLink();
