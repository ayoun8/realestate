// Illustrations load from art/, or from window.ART when the site is bundled into one file.
const artSrc = name => (window.ART && window.ART[name]) || 'art/' + name + '.svg';
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
} [c]));
const paths = {
    home: 'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',
    book: 'M2 4q6-2 10 2 4-4 10-2v15q-6-2-10 2-4-4-10-2z M12 6v15',
    people: 'M14 21H2v-2a6 6 0 0 1 12 0z M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 5a3 3 0 0 1 0 6 M17 15q5 0 5 6',
    mail: 'M2 5h20v14H2z M2 6l10 7 10-7',
    sources: 'M5 3h11l4 4v14H5z M15 3v5h5 M8 12h9 M8 16h7',
    spark: 'm12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z M20 1v4 M18 3h4',
    calendar: 'M3 5h18v16H3z M7 3v5 M17 3v5 M3 10h18',
    leaf: 'M4 19Q1 4 20 4q0 16-14 14 M4 20 15 9',
    flag: 'M5 21V3q4-2 8 0t7 0v10q-4 2-8 0t-7 0',
    send: 'm4 3 17 9-17 9 3-9z M7 12h10',
    sun: 'M8 14a5 5 0 1 1 8 0 M2 16h20 M5 20h14 M12 2v2 M3 6l2 2 M21 6l-2 2'
};
const icon = n => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[n] + '"/></svg>';
document.querySelectorAll('[data-icon]').forEach(e => e.innerHTML = icon(e.dataset.icon));
const G = window.guides || [],
    app = $('#app'),
    modal = $('#modal');
const nav = [
    ['today', 'home', 'Today'],
    ['playbooks', 'book', 'Guides'],
    ['contacts', 'people', 'Contacts'],
    ['outreach', 'mail', 'Email'],
    ['sources', 'sources', 'Sources']
];
const daykey = () => new Date().toLocaleDateString('sv-SE');
const defaults = {
    start: daykey(),
    contacts: [],
    done: {},
    steps: {},
    calc: {
        goal: 100000,
        gross: 10000,
        split: 70,
        fee: 500,
        fixed: 4000
    }
};
let state;
try {
    state = {
        ...defaults,
        ...JSON.parse(window.__fieldworkState || localStorage.getItem('fieldwork-v1') || '{}')
    }
} catch {
    state = structuredClone(defaults)
}

// Lessons gained a new first lesson (broker setup); shift earlier progress by one.
if (state.saleDone && !state.saleV) {
    state.saleDone = Object.fromEntries(Object.entries(state.saleDone).map(([k, v]) => [Number(k) + 1, v]));
}
state.saleV = 2;

function notice(text) {
    let n = document.getElementById('notice');
    if (!n) {
        n = document.createElement('div');
        n.id = 'notice';
        n.className = 'notice';
        n.setAttribute('role', 'status');
        document.body.append(n);
    }
    n.textContent = text;
    n.hidden = false;
    clearTimeout(notice.t);
    notice.t = setTimeout(() => n.hidden = true, 6000);
}

function save() {
    if (window.fieldworkLock?.enabled()) {
        window.fieldworkLock.persist(state).catch(() => notice('This browser could not save your changes.'));
        return;
    }
    try {
        localStorage.setItem('fieldwork-v1', JSON.stringify(state))
    } catch {
        notice('This browser could not save your changes. Use “Where is my progress saved?” at the bottom of the page to copy a backup.')
    }
}
save();
const day = () => Math.max(1, Math.floor((Date.parse(daykey()) - Date.parse(state.start)) / 86400000) + 1);
const findGuide = pattern => {
    const i = G.findIndex(g => pattern.test(g.title));
    return i < 0 ? 0 : i
};
const head = (k, t, p = '') => '<div class="eyebrow">' + esc(k) + '</div><h1>' + esc(t) + '</h1>' + (p ? '<p class="pagelead">' + esc(p) + '</p>' : '');
const featured = () => [findGuide(/first real estate clients/i), findGuide(/open house/i), findGuide(/prefer Korean/i)];
const arts = ['rolodex', 'sign', 'desk'];

function card(i, n) {
    let g = G[i];
    if (!g) return '';
    return '<a class="guide" href="#guide/' + i + '"><div class="thumb t' + n % 3 + '"><img alt="" src="' + artSrc(arts[n % 3]) + '"></div><div class="cardtext"><div class="eyebrow">' + esc(g.category) + '</div><h3>' + esc(g.title) + '</h3><p>' + esc(g.summary) + '</p></div></a>'
}
const dailyTasks = () => day() === 1 ? [
    ['Ask your office about shadowing an open house', '15 min', '#sale/1'],
    ['Draft a professional introduction', '10 min', '#outreach'],
    ['Plan your first open house', '20 min', '#guide/' + featured()[1]]
] : [
    ['Review follow-ups due today', '10 min', '#contacts'],
    ['Send a personal follow-up', '10 min', '#outreach'],
    ['Work on your current milestone', '20 min', '#plan']
];

function today() {
    const tasks = dailyTasks();
    const done = state.done[daykey()] || [];
    const count = done.filter(Boolean).length;
    const lessonIndex = saleLessons.findIndex((_, i) => !state.saleDone?.[i]);
    const next = lessonIndex < 0 ? tasks.find((_, i) => !done[i]) : [saleLessons[lessonIndex].action, '', '#sale/' + lessonIndex];
    const taskRows = tasks.map(([title, time, link], i) =>
        `<div class="taskrow"><input type="checkbox" data-task="${i}" aria-label="Complete ${esc(title)}" ${done[i] ? 'checked' : ''}><button data-go="${link.slice(1)}">${esc(title)}</button><small>${time}</small></div>`
    ).join('');
    const prompts = day() === 1 ?
        ['You can start without a personal network.', 'Ask your office who needs help hosting.', 'Choose one local event or community group.'] :
        ['See who you promised to contact.', 'Write the message you agreed to send.', 'Find the next step in your 90-day plan.'];
    app.innerHTML = `<div class="intro"><h1>Today</h1><button class="secondary" data-tour="start">Show me around</button></div>
    <section class="hero"><img class="heroart" src="${artSrc('hero')}" alt=""><div class="copy">
    <span class="pill">${next ? 'Your next step' : 'Day complete'}</span>
    <h2>${next ? esc(next[0]) : 'You’re finished for today.'}</h2>
    <p>${next ? (lessonIndex>=0 ? 'First-sale lesson '+(lessonIndex+1)+' of '+saleLessons.length+' · '+saleLessons[lessonIndex].title : prompts[tasks.indexOf(next)]) : 'Your progress is saved on this device.'}</p>
    <button class="primary" data-go="${next ? next[2].slice(1) : 'plan'}">${next ? 'Start this step' : 'See my 90-day plan'}</button></div></section>
    <div class="actions"><a href="#sale/5">Practice a contract</a><a href="#sale/4">Help a seller</a><a href="#sale/8">Prepare for closing</a></div>
    <section class="panel daily"><div class="panelhead"><h2>Today’s checklist</h2><span class="count">${count} of 3 done</span></div>
    ${taskRows}</section>
    <details class="moretools"><summary>My plan and starter guides</summary>
    <div class="actions"><a href="#plan">90-day plan & income calculator</a><a href="#playbooks">All guides</a></div>
    <div class="cards">${featured().map(card).join('')}</div></details>`;
}
const allSources = () => [...new Map([...Object.values(saleSources).map(s => [s.url, s]), ...G.flatMap((g, i) => g.sources.map(s => [s.url, {
    ...s,
    guide: i
}]))]).values()];

function sourceItem(s) {
    return '<div class="source"><div class="eyebrow">' + esc(s.kind || new URL(s.url).hostname) + '</div><h3><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + '</a></h3>' + (s.note ? '<p>' + esc(s.note) + '</p>' : '') + '<span class="meta">' + esc([new URL(s.url).hostname, s.juris, s.checked ? 'Checked ' + s.checked : ''].filter(Boolean).join(' · ')) + '</span></div>'
}
const field = (label, name, value = '', type = 'text', extra = '') => '<label class="field">' + esc(label) + '<input name="' + name + '" type="' + type + '" value="' + esc(value) + '" ' + extra + '></label>';
const opts = (items, sel) => items.map(x => '<option ' + (sel === x ? 'selected' : '') + '>' + esc(x) + '</option>').join('');

function library(mode) {
    let sources = mode === 'sources',
        items = sources ? allSources() : G,
        cats = [...new Set(items.map(g => sources ? (g.kind || new URL(g.url).hostname) : g.category))];
    app.innerHTML = head(sources ? 'Reference library' : 'Field guides', sources ? 'Sources & research' : 'Your playbooks', sources ? 'Trace each guide to its original material. Forum accounts describe individual experiences. Our checklists, scripts and suggested time blocks are practice exercises.' : 'Choose a guide, follow its steps, and pick up where you left off.') + '<div class="toolbar"><input id="filterText" type="search" placeholder="Search ' + (sources ? 'sources' : 'playbooks') + '" aria-label="Search"><select id="filterCat" aria-label="Filter by category">' + opts(['All categories', ...cats]) + '</select></div><p id="total" class="meta"></p><div id="results"></div>';

    function update() {
        const q = $('#filterText').value.trim().toLowerCase(),
            cat = $('#filterCat').value;
        const hits = items.map((o, i) => ({
            o,
            i
        })).filter(({
            o
        }) => (cat === 'All categories' || (sources ? (o.kind || new URL(o.url).hostname) : o.category) === cat) && JSON.stringify(o).toLowerCase().includes(q));
        $('#total').textContent = hits.length + ' ' + (sources ? 'sources' : 'playbooks');
        $('#results').className = sources ? '' : 'cards';
        $('#results').style.marginTop = '12px';
        $('#results').innerHTML = hits.map(({
            o,
            i
        }) => sources ? sourceItem(o) : card(i, i)).join('') || '<p class="empty">No matches. Try a broader search or another category.</p>'
    }
    $('#filterText').oninput = update;
    $('#filterCat').onchange = update;
    update()
}

function guideAction(i) {
    const g = G[i];
    if (!g) return '';
    let route = 'outreach',
        label = 'Draft a message';
    if (/contact list/i.test(g.title)) {
        route = 'contacts';
        label = 'Open your contact list'
    } else if (/90 days|100,000/.test(g.title)) {
        route = 'plan';
        label = 'Open your income plan'
    } else if (!/Korean|follow up|introduction|broker|open house|seller/i.test(g.title)) return '';
    return '<div class="actions"><button class="primary" data-go="' + route + '">' + label + '</button></div>';
}

function reader(i) {
    let g = G[i];
    if (!g) return library('playbooks');
    let marked = state.steps[i] || [];
    app.innerHTML = '<article class="reader"><a class="back" href="#playbooks">All playbooks</a>' + head(g.category, g.title, g.summary) + '<section class="panel"><div class="panelhead"><h2>Your checklist</h2><span class="count" id="stepCount">' + marked.filter(Boolean).length + ' of ' + g.steps.length + ' complete</span></div>' + g.steps.map((s, j) => '<label class="step"><input data-guide="' + i + '" data-step="' + j + '" type="checkbox" ' + (marked[j] ? 'checked' : '') + '><span><strong>Step ' + (j + 1) + '</strong>' + esc(s) + '</span></label>').join('') + guideAction(i) + '</section><div class="sectionTitle"><h2>Sources for this guide</h2></div><p>' + esc(g.evidence || 'These materials informed the checklist above.') + '</p>' + g.sources.map(sourceItem).join('') + '</article>'
}
const milestones = [
    ['Days 1–14', 'Set up your practice', 'Work through a sample transaction with your broker. Build a permission-based contact list and write your first introductions.', /contact list/i],
    ['Days 15–30', 'Start real conversations', 'Offer to host a colleague’s open house. Ask visitors what information they want and agree on the next contact.', /open house/i],
    ['Days 31–60', 'Practice consultations', 'Prepare a buyer meeting and a listing appointment. Record each client’s timeline, decision and next action.', /buyer consult|buyer meeting|buyer conversation/i],
    ['Days 61–90', 'Move active deals forward', 'Review every live file with your broker. Calendar actual contract deadlines and compare closed income with your target.', /closing|contract to close/i]
];

function plan() {
    app.innerHTML = head('Business planning', 'Your 90-day launch plan', 'A suggested schedule for two agents starting together. Adjust the pace with your managing broker.') + '<div class="two"><div>' + milestones.map(([k, t, p, re], i) => '<div class="phase"><div class="eyebrow">' + k + (i === (day() <= 14 ? 0 : day() <= 30 ? 1 : day() <= 60 ? 2 : 3) ? ' · Current phase' : '') + '</div><h3>' + t + '</h3><p>' + p + '</p><a href="#guide/' + findGuide(re) + '">Open related playbook</a></div>').join('') + '</div><section class="panel" style="align-self:start;margin-top:12px"><div class="eyebrow">Illustrative scenario</div><h2>Income planner</h2><p class="summary">Model a combined household target before taxes and fixed business expenses. Replace every example with your own figures.</p><form id="calculator">' + field('90-day household target ($)', 'goal', state.calc.goal, 'number', 'min="1" step="any" required') + field('Negotiated gross fee per closed side ($)', 'gross', state.calc.gross, 'number', 'min="0.01" step="any" required') + field('Household share after brokerage split (%)', 'split', state.calc.split, 'number', 'min="0.01" max="100" step="any" required') + field('Other costs per closed side ($)', 'fee', state.calc.fee, 'number', 'min="0" step="any" required') + field('Fixed costs for the 90 days: dues, MLS, insurance, marketing ($)', 'fixed', state.calc.fixed ?? 4000, 'number', 'min="0" step="any" required') + '</form><div class="note" id="estimate" aria-live="polite"></div><p class="meta">One side means representing one party in one completed sale. Count a shared side once.</p><p class="note">For perspective, NAR’s 2025 Member Profile reported $8,100 in annual income for members with two years or less of experience. A six-figure quarter is an ambitious stretch goal. <a target="_blank" rel="noopener" href="https://www.nar.realtor/agent-income">Read NAR’s data</a>.</p></section></div>';
    const form = $('#calculator');

    function calc() {
        if (!form.checkValidity()) {
            $('#estimate').textContent = 'Enter valid positive figures and a share up to 100%.';
            return
        }
        let v = Object.fromEntries([...new FormData(form)].map(([k, n]) => [k, +n]));
        state.calc = v;
        save();
        const usd = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
        let net = v.gross * v.split / 100 - v.fee;
        const sides = Math.ceil((v.goal + v.fixed) / net);
        $('#estimate').innerHTML = net <= 0 ? 'This scenario produces no positive income per side. Review the fee and costs.' : '<div class="metrics">' + sides + ' paid closed sides in 90 days</div>' +
            '<p>About ' + Math.ceil(sides / 3) + ' per month, paid at closing. A sale usually needs weeks between contract and closing, so most of these would have to be under contract early in the period.</p>' +
            '<ol class="math"><li>Your share per side: ' + usd(v.gross) + ' × ' + v.split + '% = ' + usd(v.gross * v.split / 100) + '</li>' +
            '<li>Less per-side costs: ' + usd(v.gross * v.split / 100) + ' − ' + usd(v.fee) + ' = ' + usd(net) + '</li>' +
            '<li>Target plus fixed costs: ' + usd(v.goal) + ' + ' + usd(v.fixed) + ' = ' + usd(v.goal + v.fixed) + '</li>' +
            '<li>' + usd(v.goal + v.fixed) + ' ÷ ' + usd(net) + ' = ' + ((v.goal + v.fixed) / net).toFixed(1) + ', rounded up to ' + sides + '</li></ol>' +
            '<p class="meta">Before income taxes. All figures are your assumptions, not data. $100,000 in 90 days is a stretch goal, not a promise.</p>'
    }
    form.oninput = calc;
    calc()
}
const stages = ['New contact', 'Conversation', 'Consultation booked', 'Working together', 'Under contract', 'Closed', 'Do not contact'];

function dialog(title, inner) {
    $('#dialogBody').innerHTML = '<div class="dialoghead"><h2>' + esc(title) + '</h2><button class="close" aria-label="Close" data-act="close">×</button></div>' + inner;
    if (!modal.open) modal.showModal()
}

function contacts() {
    app.innerHTML = head('Relationship manager', 'Your contacts', 'Keep the next conversation, its owner, and its due date together. Saved in this browser on this device.') + '<div class="toolbar"><input type="search" id="peopleQ" aria-label="Search contacts" placeholder="Search contacts"><select aria-label="Filter contacts" id="peopleF">' + opts(['All contacts', 'Follow-up due', ...stages]) + '</select><button class="primary" data-act="newcontact">Add contact</button></div><div id="peopleList"></div>';

    function list() {
        const q = $('#peopleQ').value.toLowerCase(),
            f = $('#peopleF').value;
        let rows = state.contacts.filter(c => (c.name + ' ' + c.owner + ' ' + c.next).toLowerCase().includes(q) && (f === 'All contacts' || (f === 'Follow-up due' ? c.stage !== 'Do not contact' && c.date && c.date <= daykey() : c.stage === f))).sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
        $('#peopleList').innerHTML = rows.map(c => '<article class="contact"><div class="panelhead"><div><span class="chip">' + esc(c.stage) + '</span><h3 style="margin-top:8px">' + esc(c.name) + '</h3><small>' + esc(c.email) + '</small></div><button class="linkBtn" data-edit="' + esc(c.id) + '">Edit contact</button></div><p>' + esc(c.next || 'No next action recorded.') + '</p><div class="meta">' + esc([c.owner, c.date, c.language === 'Ask at next conversation' ? '' : c.language].filter(Boolean).join(' · ')) + '</div>' + (c.stage !== 'Do not contact' ? '<button class="secondary" style="margin-top:10px" data-draft="' + esc(c.id) + '">Draft follow-up</button>' : '') + '</article>').join('') || '<div class="empty"><h3>' + (state.contacts.length ? 'No matching contacts' : 'No contacts yet') + '</h3><p>' + (state.contacts.length ? 'Try another search or filter.' : 'Add a person only after they ask for follow-up.') + '</p></div>'
    }
    $('#peopleQ').oninput = list;
    $('#peopleF').onchange = list;
    list()
}

function editContact(id) {
    let c = state.contacts.find(c => c.id === id) || {};
    dialog(c.id ? 'Edit contact' : 'Add a contact', '<form id="person">' + field('Name', 'name', c.name, 'text', 'required maxlength="100"') + field('Email', 'email', c.email, 'email') + '<div class="two"><label class="field">Stage<select name="stage">' + opts(stages, c.stage) + '</select></label>' + field('Who will follow up?', 'owner', c.owner) + '</div>' + '<label class="field">Preferred service language<select name="language">' + opts(['Ask at next conversation', 'Korean', 'English', 'Both', 'Other'], c.language) + '</select></label>' + field('Next agreed action', 'next', c.next) + field('Follow-up date', 'date', c.date, 'date') + '<button class="primary">Save contact</button></form>');
    $('#person').onsubmit = e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        if (!data.name.trim()) return;
        const result = {
            ...data,
            id: c.id || crypto.randomUUID()
        };
        if (c.id) state.contacts[state.contacts.findIndex(x => x.id === c.id)] = result;
        else state.contacts.push(result);
        save();
        modal.close();
        contacts()
    }
}
const templates = {
    'Professional introduction': ['An introduction from [Your name], [Brokerage]', 'I hope this note finds you well. I am writing to introduce myself as a licensed real estate agent with [Brokerage], serving buyers and sellers in [service area].\n\nBuying or selling a home is one of the most significant decisions a family makes, and I would be honored to help you through each step with care: planning, finding or pricing a home, and every stage from contract to closing. I am glad to assist in English or Korean.\n\nIf you or someone close to you is considering a move, I would welcome the opportunity to talk, with no obligation. You may reply to this email or call me at [phone].\n\nIf you would prefer not to receive messages from me, simply let me know and I will respect your wishes.'],
    'Ask to help at an open house': ['A request to assist at an upcoming open house', 'I recently joined [Brokerage] and have great respect for the way you work with your clients. If it would be helpful, I would be grateful for the opportunity to assist at, or observe, one of your upcoming open houses.\n\nI would arrive early, follow your instructions and the seller’s wishes closely, and send you a written summary of visitors and their questions afterward. Thank you very much for considering it.'],
    'Community organizer request': ['A proposal: a free bilingual homebuying session for your members', 'Thank you for the work you do for our community. My name is [Your name], and I am a licensed real estate agent with [Brokerage].\n\nIf you feel it would serve your members, I would be honored to offer a short, free educational session in Korean and English on [specific topic]. The session would be informational only, with no sales presentation, and I would gladly invite a HUD-approved housing counselor to join. I would follow your event and promotion guidelines, and I would not collect anyone’s contact information unless they ask me to follow up.\n\nIf this is not a good fit at this time, I completely understand. Thank you for your time and consideration.'],
    'Community organizer request · 한국어': ['회원분들을 위한 무료 한·영 주택 구입 설명회를 제안드립니다', '늘 우리 한인 사회를 위해 애써 주셔서 진심으로 감사드립니다. 저는 [중개회사 이름] 소속 부동산 중개인 [이름]입니다.\n\n회원분들께 도움이 되리라 판단해 주신다면, [구체적인 주제]에 관해 한국어와 영어로 짧은 무료 설명회를 마련해 드리고 싶습니다. 설명회는 교육 목적으로만 진행하며 영업은 하지 않겠습니다. 원하시면 HUD 인증 주택 상담사도 함께 모시겠습니다. 행사 및 홍보 지침을 성실히 따르겠으며, 연락을 원하시는 분 외에는 개인 연락처를 받지 않겠습니다.\n\n지금 진행하기 어려우시더라도 충분히 이해합니다. 귀한 시간 내어 검토해 주셔서 감사합니다.',
        'Thank you sincerely for all you do for our Korean community. I am [name], a real estate agent with [brokerage name].\n\nIf you feel it would help your members, I would like to offer a short, free session in Korean and English on [specific topic]. It would be for education only, with no sales. If you wish, I will also invite a HUD-approved housing counselor. I will faithfully follow your event and promotion guidelines and will not take anyone’s contact information unless they ask to be contacted.\n\nIf now is not a good time, I fully understand. Thank you for taking the time to consider this.'],
    'Session announcement · 한국어': ['[날짜] 무료 주택 구입 기초 설명회 (한국어·영어)', '[단체 이름]의 승인을 받아 무료 주택 구입 기초 설명회를 안내해 드립니다. 내 집 마련을 준비하시는 분들께 작은 도움이 되기를 바랍니다.\n\n• 일시: [날짜], [시간]\n• 장소: [장소]\n• 내용: 주택 구입 절차, 대출 견적서(Loan Estimate) 읽는 법, 클로징 송금 사기 예방\n• 진행: [이름] ([중개회사 이름], 회사 전화 [회사 전화번호])\n\n이 설명회는 교육을 위한 자리이며, 참석하신다고 해서 어떤 서비스도 계약하실 필요가 없습니다. 연락처는 원하시는 분께만 받겠습니다. 편안한 마음으로 오셔서 궁금하신 점을 함께 나누어 주십시오.',
        'With the approval of [organization name], we are pleased to invite you to a free introductory homebuying session. We hope it is a small help to those preparing to buy a home.\n\n• Date and time: [date], [time]\n• Place: [location]\n• Topics: the steps of buying a home, how to read a Loan Estimate, and how to avoid closing wire-fraud scams\n• Presenter: [name] ([brokerage name], office phone [office phone])\n\nThis session is for education. Attending does not commit you to any service, and contact information will be taken only from those who ask. Please come at ease and bring your questions.'],
    'Follow-up after a session · 한국어': ['요청하신 주택 구입 자료를 보내드립니다', '[날짜] 설명회에 귀한 시간을 내어 참석해 주셔서 진심으로 감사드립니다. 요청하신 [자료 이름]을 첨부해 드립니다.\n\n더 궁금하신 점이 있으시면 언제든지 이 메일에 회신해 주시거나 [전화번호]로 편하게 연락 주십시오. 성심껏 도와드리겠습니다.\n\n앞으로 이런 안내를 받고 싶지 않으시면 회신으로 알려 주십시오. 더 이상 연락드리지 않겠습니다.',
        'Thank you sincerely for taking the time to attend the session on [date]. I have attached the [resource name] you requested.\n\nIf you have any other questions, please feel free to reply to this email or call me at [phone number] at any time. I will be glad to help in any way I can.\n\nIf you would prefer not to receive messages like this, please reply and I will not contact you again.'],
    'Open-house follow-up': ['Thank you for visiting [Property Address]', 'Thank you for taking the time to visit the open house at [property address]. It was a pleasure to meet you.\n\nYou asked about [specific question]. I confirmed the following with the listing agent: [verified information].\n\nIf any other questions come to mind, I would be glad to help. Should you prefer not to hear from me again, simply let me know.'],
    'Buyer consultation': ['An invitation to a home-buying consultation', 'Thank you for speaking with me about your home search. I enjoyed learning about your plans, and I would be glad to help.\n\nI would like to invite you to a consultation to discuss your priorities, timing and any questions about the buying process, including how I would work for you and how my compensation is agreed. Would [date and time] be convenient? I am also happy to meet at another time that suits you.'],
    'Seller update': ['This week’s update for [Property Address]', 'Thank you for your continued trust. Here is this week’s activity for your home: [verified showings and feedback]. [Add a relevant, verified market update.]\n\nI would welcome the chance to review this with you and discuss any next steps. Would [date and time] work for you?'],
    'Broker shadow request': ['A request to observe an upcoming appointment', 'Thank you for your guidance as I build my practice at [Brokerage]. I would be grateful for the opportunity to observe one of your upcoming appointments, with the client’s permission.\n\nI will prepare in advance and carefully follow your direction on confidentiality and office procedures. Please let me know if a suitable opportunity arises. Thank you very much.']
};

let draftContact = '',
    draftCache = null;

function outreach() {
    let c = state.contacts.find(c => c.id === draftContact && c.stage !== 'Do not contact');
    const draft = draftCache || {};
    app.innerHTML = head('Communication desk', 'Outreach studio', 'Select a message, personalize it, and review it before sending.') + '<div class="panel wide"><form id="compose"><div class="two"><label class="field">Message template<select name="template">' + opts(Object.keys(templates), draft.template || 'Professional introduction') + '</select></label><label class="field">Saved contact<select name="contact"><option value="">Enter recipient manually</option>' + state.contacts.filter(x => x.stage !== 'Do not contact').map(x => '<option value="' + esc(x.id) + '" ' + (x.id === (c?.id || draft.contact) ? 'selected' : '') + '>' + esc(x.name) + '</option>').join('') + '</select></label></div>' + field('Recipient email', 'email', c?.email || draft.email, 'email', 'required') + field('Subject', 'subject', draft.subject, 'text', 'required') + '<label class="field">Message<textarea name="body" rows="9" required></textarea></label><div class="translation" id="translation"></div><p class="muted">Use a personal or permission-based contact. Add your signature and the firm name and phone your broker requires. Nothing is sent automatically: your email app opens so you can review and send it yourself.</p><div class="actions"><button class="primary" name="via" value="mail">Open in email app</button><button class="secondary" name="via" value="gmail">Open in Gmail</button><button class="secondary" type="button" id="copyDraft">Copy message</button></div><p class="meta" id="draftStatus" aria-live="polite"></p></form></div>';
    const f = $('#compose'),
        el = f.elements;

    function fill() {
        const person = state.contacts.find(x => x.id === el.contact.value),
            t = templates[el.template.value];
        el.email.value = person?.email || '';
        el.subject.value = t[0];
        $('#translation').innerHTML = t[2] ? '<h3>English meaning</h3><p class="meta">For your review. Send the Korean version above.</p><p data-no-i18n>' + esc(t[2]).replace(/\n/g, '<br>') + '</p>' : '';
        if (el.template.value.endsWith('한국어')) {
            el.body.value = (person ? person.name + '님께' : '[성함]님께') + ',\n\n안녕하십니까.\n\n' + t[1] + '\n\n감사합니다.\n[이름] 드림\n[중개회사 이름] · [회사 전화번호]';
            return
        }
        el.body.value = (person ? 'Dear ' + person.name : 'Dear [Name]') + ',\n\n' + t[1] + '\n\nWith warm regards,\n[Your name]\n[Brokerage] · [Office phone]'
    }
    if (!draft.body || c) fill();
    else {
        el.body.value = draft.body;
        const t = templates[el.template.value];
        $('#translation').innerHTML = t && t[2] ? '<h3>English meaning</h3><p class="meta">For your review. Send the Korean version above.</p><p data-no-i18n>' + esc(t[2]).replace(/\n/g, '<br>') + '</p>' : '';
    }
    $('#copyDraft').onclick = async () => {
        const text = el.subject.value + '\n\n' + el.body.value;
        try {
            await navigator.clipboard.writeText(text);
            $('#draftStatus').textContent = 'Copied. Paste it into your email app.';
        } catch {
            el.body.select();
            $('#draftStatus').textContent = 'Select the message text and copy it.';
        }
    };

    function cache() {
        draftCache = Object.fromEntries(new FormData(f));
        draftContact = ''
    }
    el.template.onchange = el.contact.onchange = () => {
        fill();
        cache()
    };
    f.oninput = cache;
    f.onsubmit = e => {
        e.preventDefault();
        const addr = el.email.value.trim();
        if (state.contacts.some(x => x.email && x.email.toLowerCase() === addr.toLowerCase() && x.stage === 'Do not contact')) {
            $('#draftStatus').textContent = 'This recipient is marked Do not contact. The message was not opened.';
            return
        }
        cache();
        const u = new URLSearchParams({
            su: el.subject.value,
            body: el.body.value,
            to: addr,
            view: 'cm',
            fs: '1'
        });
        $('#draftStatus').textContent = 'Opening your email app. If nothing opens, use Copy message.';
        if (e.submitter.value === 'gmail') window.open('https://mail.google.com/mail/?' + u, '_blank', 'noopener');
        else location.href = 'mailto:' + encodeURIComponent(addr) + '?subject=' + encodeURIComponent(el.subject.value) + '&body=' + encodeURIComponent(el.body.value)
    }
}
const ignored = new Set('a an the to my i how do what should you can me with is are of for in as it this first help want about who where get have start make'.split(' '));

function rank(q) {
    let terms = q.toLowerCase().match(/[a-z0-9]+/g) || [];
    let extra = [];
    for (let [re, words] of [
            [/prospect|sphere|network|lead|client list/, 'contact list introduction'],
            [/showing|tour/, 'buyer meeting'],
            [/six figure|100k|money|income|commission/, '100000 income'],
            [/escrow|deadline/, 'signed contract deadlines'],
            [/begin|do first|start out|getting started/, 'set up broker'],
            [/listing price|comparables|cma/, 'seller pricing meeting']
        ])
        if (re.test(q.toLowerCase())) extra.push(...words.split(' '));
    terms = [...new Set([...terms, ...extra].filter(t => !ignored.has(t)))];
    return G.map((g, i) => {
        const title = g.title.toLowerCase(),
            summary = g.summary.toLowerCase(),
            body = g.steps.join(' ').toLowerCase();
        return {
            i,
            score: terms.reduce((s, t) => s + (title.includes(t) ? 8 : 0) + (summary.includes(t) ? 3 : 0) + (body.includes(t) ? 1 : 0), 0)
        }
    }).filter(x => x.score > 1).sort((a, b) => b.score - a.score).slice(0, 3)
}
let questionVersion = 0;

function coach(q = '') {
    dialog('Ask Fieldwork', '<p class="muted">Ask one question. Leave out names and client details.</p><form class="askform" style="margin-top:16px" id="askform"><input name="q" placeholder="How do I find my first client?" aria-label="Your question" required><button class="send" aria-label="Ask question">' + icon('send') + '</button></form><div class="actions"><button class="secondary" data-question="How do I prepare for an open house?">Prepare an open house</button><button class="secondary" data-question="How do I follow up?">Follow up</button></div><div id="answer" aria-live="polite"></div>');
    $('#askform').onsubmit = e => {
        e.preventDefault();
        answer(e.target.q.value)
    };
    if (q) {
        $('#askform').q.value = q;
        answer(q)
    }
}
async function answer(q) {
    const version = ++questionVersion;
    const out = $('#answer');
    out.textContent = 'Checking the source…';
    const result = await checkedAnswer(q);
    if (version !== questionVersion || !out.isConnected) return;
    out.innerHTML = '<div class="reply"><p class="short-answer">' + esc(result.text) + '</p>' +
        (result.source ? '<a class="sourceproof" target="_blank" rel="noopener noreferrer" href="' + esc(result.source.url) + '">' + esc(result.source.label) + '</a>' : '') +
        (result.note ? '<p class="meta">' + esc(result.note) + '</p>' : '') +
        '<details class="morehelp"><summary>More help</summary><div id="related"></div>' +
        '<p class="meta">For anything about a real contract, client or deadline, ask your broker or the right licensed professional.</p></details></div>';
    const guide = result.guide ?? rank(q)[0]?.i;
    if (!result.source) suggestQuestion(q, $('#related'));
    if (G[guide]) $('#related').innerHTML = '<a href="#guide/' + guide + '">Related guide: ' + esc(G[guide].title) + '</a>';
}

function progressDialog() {
    dialog('Where your progress is saved', '<p>Your lessons, checklists, contacts and calculator figures are saved <strong>in this web browser on this device only</strong>. They are not sent to us or to anyone else, and they do not appear on another computer or phone.</p>' +
        '<p>If you clear your browser data or switch devices, copy a backup first. To move your progress, paste the backup on the other device.</p>' +
        '<label class="field">Backup text<textarea id="backupText" rows="5"></textarea></label>' +
        '<div class="actions"><button class="secondary" type="button" id="backupCopy">Copy my backup</button><button class="secondary" type="button" id="backupLoad">Restore from pasted backup</button></div><p class="meta" id="backupStatus" aria-live="polite"></p>' +
        '<h3>Passcode for this device</h3>' + (window.fieldworkLock?.enabled() ?
            '<p>A passcode is on. Your saved progress and contacts on this device are encrypted and stay locked until the passcode is entered.</p><div class="actions"><button class="secondary" type="button" id="lockNow">Lock now</button><button class="secondary" type="button" id="lockOff">Turn off passcode</button></div>' :
            '<p>Set a passcode so no one else using this computer or phone can open your saved progress and contacts. Each device needs its own passcode. If the passcode is forgotten, the saved data cannot be recovered, so copy a backup first.</p><form id="lockForm"><label class="field">New passcode (at least 6 characters)<input id="lockCode" type="password" autocomplete="new-password" minlength="6" required></label><label class="field">Type it again<input id="lockCode2" type="password" autocomplete="new-password" minlength="6" required></label><button class="primary">Set passcode</button></form>') +
        '<p class="meta" id="lockStatus" aria-live="polite"></p>');
    $('#backupText').value = JSON.stringify(state);
    $('#backupCopy').onclick = async () => {
        try { await navigator.clipboard.writeText($('#backupText').value); $('#backupStatus').textContent = 'Copied. Save it somewhere safe, such as a note or an email to yourself.'; }
        catch { $('#backupText').select(); $('#backupStatus').textContent = 'Select the text above and copy it.'; }
    };
    if ($('#lockForm')) $('#lockForm').onsubmit = async e => {
        e.preventDefault();
        if ($('#lockCode').value !== $('#lockCode2').value) { $('#lockStatus').textContent = 'The two passcodes don’t match.'; return; }
        try { await window.fieldworkLock.set($('#lockCode').value, state); progressDialog(); $('#lockStatus').textContent = 'Passcode set. You will be asked for it the next time this page opens.'; }
        catch { $('#lockStatus').textContent = 'This browser could not set a passcode.'; }
    };
    if ($('#lockNow')) $('#lockNow').onclick = () => window.fieldworkLock.lockNow();
    if ($('#lockOff')) $('#lockOff').onclick = () => { window.fieldworkLock.remove(state); progressDialog(); $('#lockStatus').textContent = 'Passcode turned off.'; };
    $('#backupLoad').onclick = () => {
        try {
            const data = JSON.parse($('#backupText').value);
            if (typeof data !== 'object' || !data || !Array.isArray(data.contacts)) throw Error();
            state = { ...defaults, ...data };
            save();
            $('#backupStatus').textContent = 'Restored. Your progress is back.';
        } catch { $('#backupStatus').textContent = 'That text is not a Fieldwork backup. Nothing was changed.'; }
    };
}

function render() {
    if (modal.open) modal.close();
    const [view = 'today', id] = (location.hash.slice(1) || 'today').split('/');
    $('#nav').innerHTML = nav.map(([route, ic, label]) => '<a class="' + (route === view || route === 'playbooks' && view === 'guide' || route === 'today' && view === 'plan' ? 'active' : '') + '" href="#' + route + '">' + icon(ic) + label + '</a>').join('');
    if (view === 'sale') firstSalePage(id);
    else if (view === 'guide') reader(Number(id));
    else if (view === 'playbooks' || view === 'sources') library(view);
    else if (view === 'contacts') contacts();
    else if (view === 'outreach') outreach();
    else if (view === 'plan') plan();
    else today();
    document.title = (app.querySelector('h1')?.textContent || 'Agent workspace') + ' · Fieldwork';
    window.scrollTo(0, 0)
}
document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.go) location.hash = b.dataset.go;
    if (b.dataset.act === 'coach') coach();
    if (b.dataset.act === 'close') modal.close();
    if (b.dataset.act === 'progress') progressDialog();
    if (b.dataset.act === 'newcontact') editContact();
    if (b.dataset.edit) editContact(b.dataset.edit);
    if (b.dataset.draft) {
        draftContact = b.dataset.draft;
        draftCache = null;
        location.hash = 'outreach'
    }
    if (b.dataset.question) {
        $('#askform').q.value = b.dataset.question;
        answer(b.dataset.question)
    }
});
document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.task !== undefined) {
        let d = state.done[daykey()] ||= [];
        d[el.dataset.task] = el.checked;
        save();
        today();
        document.querySelector('[data-task="' + el.dataset.task + '"]')?.focus()
    }
    if (el.dataset.step !== undefined) {
        const d = state.steps[el.dataset.guide] ||= [];
        d[el.dataset.step] = el.checked;
        save();
        $('#stepCount').textContent = d.filter(Boolean).length + ' of ' + G[el.dataset.guide].steps.length + ' complete'
    }
});
document.addEventListener('submit', e => {
    if (e.target.id === 'quickask') {
        e.preventDefault();
        coach(e.target.q.value)
    }
});
window.addEventListener('hashchange', render);
render();