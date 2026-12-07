// Korean / English switch (Korean by default). English is the source text. In Korean mode every
// text node and label that has an entry in window.KO (ko.js) is shown in Korean.
// Typed-in content (contacts, drafts) is never translated.
(() => {
    const KEY = 'fieldwork-lang';
    // Korean is the default; the header button switches to English and the choice is remembered.
    let lang = 'ko';
    try { lang = localStorage.getItem(KEY) || 'ko'; } catch {}
    const norm = s => s.replace(/\s+/g, ' ').trim();
    const ATTRS = ['placeholder', 'aria-label', 'title'];
    function tr(text) {
        const k = norm(text);
        if (!k) return null;
        const dict = window.KO || {};
        if (dict[k]) return dict[k];
        for (const [re, fn] of window.KO_PATTERNS || []) {
            const m = k.match(re);
            if (m) return fn(...m.slice(1));
        }
        return null;
    }
    function apply(root) {
        if (lang !== 'ko' || !root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: n => n.parentElement && !n.parentElement.closest('textarea,script,style,[data-no-i18n]') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        for (const n of nodes) {
            const t = tr(n.nodeValue);
            if (t) n.nodeValue = n.nodeValue.replace(/\S[\s\S]*\S|\S/, t);
        }
        const els = root.querySelectorAll ? [root, ...root.querySelectorAll('[placeholder],[aria-label],[title]')] : [];
        for (const el of els) for (const a of ATTRS) {
            const v = el.getAttribute?.(a);
            const t = v && tr(v);
            if (t) el.setAttribute(a, t);
        }
    }
    window.fieldworkI18n = { apply, get lang() { return lang; } };
    document.documentElement.lang = lang;

    // Toggle button in the header.
    const bar = document.querySelector('header .bar');
    const btn = document.createElement('button');
    btn.className = 'langtoggle';
    btn.type = 'button';
    btn.setAttribute('data-no-i18n', '');
    btn.textContent = lang === 'ko' ? 'English' : '한국어';
    btn.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 보기');
    btn.onclick = () => {
        try { localStorage.setItem(KEY, lang === 'ko' ? 'en' : 'ko'); } catch {}
        location.reload();
    };
    bar?.insertBefore(btn, bar.querySelector('.ask'));

    if (lang === 'ko') {
        const run = () => apply(document.body);
        new MutationObserver(muts => {
            for (const m of muts) {
                if (m.type === 'characterData') continue;
                m.addedNodes.forEach(n => n.nodeType === 1 ? apply(n) : n.nodeType === 3 && n.parentElement && apply(n.parentElement));
            }
        }).observe(document.body, { childList: true, subtree: true });
        document.addEventListener('DOMContentLoaded', run);
        run();
        const titleObs = () => { const t = tr(document.title.replace(/ · Fieldwork$/, '')); if (t) document.title = t + ' · Fieldwork'; };
        window.addEventListener('hashchange', () => setTimeout(titleObs, 0));
        setTimeout(titleObs, 0);
    }
})();
