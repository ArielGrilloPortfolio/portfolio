const navbar = document.querySelector('.navbar');
const toggle = navbar.querySelector('.nav-toggle');
const links = [...navbar.querySelectorAll('.nav-link')];
const sections = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))));
const compact = matchMedia('(max-width: 64rem)');

function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
}

function syncLayout() {
    const focused = document.activeElement;
    closeMenu();
    toggle.hidden = !compact.matches;
    if (compact.matches && links.includes(focused)) toggle.focus({preventScroll:true});
    navbar.classList.toggle('compact', compact.matches);
    if (!compact.matches && focused === toggle) {
        (links.find(link => link.hasAttribute('aria-current')) || links[0]).focus({preventScroll:true});
    }
}

navbar.classList.add('interactive');
syncLayout();
compact.addEventListener('change', syncLayout);
toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
    }
});
document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) closeMenu();
});
navbar.addEventListener('focusout', event => {
    if (!navbar.contains(event.relatedTarget)) closeMenu();
});

function updateCurrent() {
    const target = document.querySelector('section:target');
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const index = end && target && target.getBoundingClientRect().top >= 0
        ? sections.indexOf(target)
        : end ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= navbar.offsetHeight + 20);
    links.forEach((link, i) => {
        if (i === Math.max(index, 0)) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}

function syncFragment() {
    closeMenu();
    const target = document.querySelector('section:target, .case:target, summary:target');
    const job = target?.closest('details');
    if (job && !job.open) {
        job.open = true;
        target.scrollIntoView();
    }
    // A quick keyboard action can move focus into the section before hashchange.
    const scope = target?.matches('summary') ? job : target;
    if (target && !scope.contains(document.activeElement)) {
        target.focus({ preventScroll: true });
    }
    updateCurrent();
}

window.addEventListener('hashchange', syncFragment);
window.addEventListener('pageshow', event => {
    if (event.persisted) updateCurrent();
    else syncFragment();
});
window.addEventListener('scroll', updateCurrent, { passive: true });
window.addEventListener('resize', updateCurrent);
updateCurrent();
