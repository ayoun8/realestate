// Suggested practice sequence. Guide references supply the underlying evidence.
// All names, terms and numbers in exercises are invented for rehearsal.
const saleSources = {
    forms: {
        title: 'Georgia REALTORS® · Official forms index',
        url: 'https://forms.garealtor.com/Downloads.aspx',
        note: 'Identifies F201, counteroffer forms and transaction exhibits.',
        kind: 'Published guidance'
    },
    access: {
        title: 'Georgia REALTORS® · Access contract forms',
        url: 'https://garealtor.com/law-ethics/contract-forms/',
        note: 'Publisher’s access and licensing instructions.',
        kind: 'Published guidance'
    },
    listing: {
        title: 'NAR · Listing agreements',
        url: 'https://www.nar.realtor/the-facts/consumer-guide-listing-agreements',
        note: 'Explains listing authority, services and negotiable pay.',
        kind: 'Published guidance'
    },
    market: {
        title: 'NAR · Marketing your home',
        url: 'https://www.nar.realtor/the-facts/consumer-guide-marketing-your-home?cid=sm_facts_92',
        note: 'Explains listing distribution, showings and promotion.',
        kind: 'Published guidance'
    },
    inspect: {
        title: 'CFPB · Schedule a home inspection',
        url: 'https://www.consumerfinance.gov/owning-a-home/close/schedule-a-home-inspection/',
        note: 'Covers scheduling an independent inspection and reviewing findings.',
        kind: 'Published guidance'
    }
};
const saleLessons = [{
        title: 'Find your first client without a personal network',
        guide: 17,
        action: 'Ask your office who needs help',
        link: 'outreach',
        button: 'Draft the request',
        template: 'Ask to help at an open house',
        steps: [
            'Start at your brokerage, even if you know zero buyers. Call the office administrator and ask which listing agent needs help at a public open house. A listing agent is the person representing the seller.',
            'Offer to shadow first. Ask the host to show you how they welcome visitors, describe whom they represent, and handle questions they cannot answer. Confirm the address, hours, and your role before going.',
            'If nobody needs help, use the Korean community route below. Ask one organizer whether members have homebuying questions they would like covered at a public session. Get permission before posting or contacting attendees.'
        ],
        script: '“Hi, I’m new at the office and would like to learn how an open house runs. Is there one I could help set up or shadow this weekend?”',
        finish: 'You have a host, time and place, or a named person to check back with.',
        extra: 16
    },
    {
        title: 'Approach a visitor',
        guide: 5,
        action: 'Start a conversation without a sales pitch',
        link: 'contacts',
        button: 'Save a promised follow-up',
        steps: [
            'Introduce yourself and explain your role using the wording your broker approved. Give the visitor room to look. Ask what brought them in.',
            'If they already have an agent, help with questions about this property and direct representation questions back to their agent. If they are browsing, let them browse. If they mention a need, ask one question about it.',
            'Offer one specific item. If they want it, ask where to send it and when. In Contacts, select Add contact. Put the promise under Next agreed action and enter the date. If they decline, thank them and let them go.'
        ],
        script: '“Welcome! What caught your eye about this house?” If they ask about the roof: “I don’t know the age. Would you like me to check with the listing agent and email you what they confirm?”',
        finish: 'You delivered the promised answer, or the visitor chose to leave without follow-up.'
    },
    {
        title: 'Hold the first buyer meeting',
        guide: 7,
        action: 'Turn interest into a clear next step',
        link: 'outreach',
        button: 'Draft a meeting invitation',
        template: 'Buyer consultation',
        steps: [
            'Ask what is prompting the move, when they need to move, what monthly payment feels comfortable, and which features matter most. Ask which language they prefer for explanations.',
            'Read the priorities back. For example: “You need two bedrooms and a short drive to work. A yard would be nice. Did I get that right?” Let the buyer correct you.',
            'Explain whom you represent, your services, and how compensation is agreed. Review the broker-approved buyer agreement and confirm when it is required before arranging a private tour. Agree on one next step and a date.'
        ],
        script: '“Would a short call help? We can talk through what you want, the costs you’re worried about, and how I would help if you decide to work with me.”',
        finish: 'The buyer confirmed the search criteria and knows what happens next.'
    },
    {
        title: 'Meet a seller and launch the listing',
        guide: 10,
        action: 'Prepare for a seller’s kitchen-table meeting',
        link: 'guide/11',
        button: 'See the seller update guide',
        refs: ['listing', 'market'],
        steps: [
            'Before the visit, ask your broker to help you find similar nearby homes that sold. Bring their sale prices, dates, photos and meaningful differences. Ask the owner when they want to move and what improvements they made.',
            'Walk the home together. Explain your price recommendation using specific comparisons. If the seller wants more, ask which sales they are comparing. Agree on a price and a date to review buyer response.',
            'Go through the listing agreement with your broker: property, owners, term, price, services, marketing permissions and negotiated fee. Verify who can sign. Confirm authority before advertising.',
            'Agree on photos, listing description, showing access and which belongings stay. Have the seller check the facts. Use the office listing process, preview what buyers will see, and give the seller a weekly update time.'
        ],
        script: '“This nearby home sold with a renovated kitchen. Yours has a larger lot. Let’s look at both differences before we choose a price.”',
        finish: 'The seller knows the launch date, how visits will work and when they will hear from you.'
    },
    {
        title: 'Prepare a purchase contract',
        guide: 9,
        action: 'Practice turning buyer instructions into an offer',
        link: 'guide/9',
        button: 'Open the offer checklist',
        refs: ['forms', 'access'],
        steps: [
            'Ask your broker to open a blank practice transaction in your office’s forms software. If you practice in Georgia and the office uses Georgia REALTORS® forms, find F201, Purchase and Sale Agreement, in the licensed library. Elsewhere, have your broker identify your local equivalent.',
            'Collect the buyer’s instructions before typing. Confirm names and property details from the transaction records. Ask about price, deposit, financing, inspections, requested seller contributions, closing, possession, and how long the offer stays open.',
            'Enter each agreed term in the corresponding field of the current form. Earnest money is the deposit specified in the contract. Verify its holder and delivery terms. A contingency is a condition affecting the deal. Ask your broker which financing or other exhibits belong with this offer.',
            'Read the draft alongside the buyer’s instructions, line by line. Flag missing information. Check names, amounts, dates, attachments and signature fields with your broker. Ask for help with custom language.',
            'After the buyer approves the terms, follow your office’s signature and delivery process. Keep the exact signed version, attachments, delivery record and response deadline in the file. An unsigned practice sheet is never sent as an offer.'
        ],
        script: '“I wrote down the purchase price and deposit separately. We still need your instructions on possession. When would you need the keys?”',
        finish: 'You can explain each field, identify what is missing, and hand your broker a draft for review.'
    },
    {
        title: 'Compare and negotiate offers',
        guide: 12,
        action: 'Help a seller choose what matters',
        link: 'guide/12',
        button: 'Open the comparison guide',
        refs: ['forms'],
        steps: [
            'For each offer copy the price, seller-paid amounts, financing, contingencies, deposit, closing date, possession and expiration into the same rows. Preserve the original documents.',
            'Practice: Offer A is $405,000 with $10,000 requested from the seller. Offer B is $400,000 with no seller contribution. Before other costs, A leaves $395,000 and B leaves $400,000. Now compare the timing and conditions before recommending a response.',
            'Ask for the seller’s instructions. If they want to change a term, use the office-approved counteroffer process. Track exactly which version is out, to whom, and until when. Have your broker confirm acceptance and delivery before calling the property under contract.'
        ],
        script: '“B leaves $5,000 more before other costs. A offers your preferred closing date. Which matters more to you?”',
        finish: 'The seller made the decision and you recorded their instructions and the controlling version.'
    },
    {
        title: 'Manage an accepted contract',
        guide: 13,
        action: 'Build the deadline list from the signed file',
        link: 'guide/13',
        button: 'Open the deadline checklist',
        refs: ['inspect'],
        steps: [
            'Sit with your broker and the signed agreement, exhibits and amendments. Find the effective or binding date using the actual form and delivery record. For every obligation write down the clause, responsible person, due date and time, and required delivery method.',
            'Confirm who delivers the deposit, to whom, and by when. Ask the holder for receipt confirmation. Coordinate inspection access and check lender progress. Record the owner and next check-in for each open item.',
            'If the inspection flags a leaking roof, send the report to the buyer and discuss options with your broker before the applicable deadline. If a change is agreed, document it through the approved process. A phone conversation alone is a poor basis for changing the calendar.',
            'If a deadline is unclear or might be missed, contact your broker immediately with the signed clause and delivery record. Update the calendar after the broker confirms the controlling documents.'
        ],
        script: '“The inspection identified a leak. Let’s review what you want to do and what the signed agreement allows before the deadline.”',
        finish: 'Every open obligation has an owner, a verified deadline, and a place to record completion.'
    },
    {
        title: 'Get from closing week to keys',
        guide: 14,
        action: 'Coordinate the final handoff',
        link: 'guide/14',
        button: 'Open the closing checklist',
        steps: [
            'Ask the closing office to confirm appointment details, identification, document needs, and the procedure for funds. Ask the lender about outstanding conditions. Give buyers and sellers their own short checklist.',
            'Before signing, walk through with the buyer. Compare the home to the agreement: agreed repairs, included items, and condition. If an appliance is gone or a repair is incomplete, document it and contact your broker and closing office before signing.',
            'Have the buyer verify payment instructions directly with the closing office using an independently verified phone number. Send document and settlement-figure questions to the lender or closing professional who prepared them.',
            'Confirm the closing status and possession terms before arranging keys. Save the final documents in the brokerage file, tell the client whom to contact afterward, and confirm the handoff.'
        ],
        script: '“The agreement says the refrigerator stays, and it’s missing. I’ll document that and contact the closing team now so you know your options before signing.”',
        finish: 'The closing office confirmed the status, possession followed the contract, and the brokerage file is complete.'
    }
];
saleLessons.unshift(setupLesson);

function lessonDetailHtml(lesson, index) {
    const d = lessonDetails[lesson.title];
    if (!d) return { pre: '', post: '' };
    const list = items => '<ul>' + items.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
    const practice = d.practice.map((p, k) => `<fieldset class="practice" data-practice="${index}-${k}"><legend>${esc(p.q)}</legend>${p.choices.map((c, j) => `<label class="choice"><input type="radio" name="p${index}-${k}" value="${j}"> ${esc(c)}</label>`).join('')}<button type="button" class="secondary" data-check="${index}-${k}">Check my answer</button><p class="practicefeedback" aria-live="polite"></p></fieldset>`).join('');
    return {
        pre: `<section class="panel lessondetail"><h2>Before you start</h2>${list(d.before)}
    <h2>Gather these first</h2>${list(d.gather)}
    <h2>Words to know</h2><dl class="terms">${d.terms.map(([t, def]) => '<dt>' + esc(t) + '</dt><dd>' + esc(def) + '</dd>').join('')}</dl></section>`,
        post: `<section class="panel lessondetail"><h2>A realistic example</h2><p>${esc(d.example)}</p><p class="meta">Names, addresses and figures are fictional.</p>
    <h2>Mistakes to avoid</h2>${list(d.mistakes)}
    <h2>When to bring in your broker or another professional</h2><p>${esc(d.broker)}</p></section>
    <section class="panel"><h2>Practice</h2><p class="meta">Practice questions are our own exercises.</p>${practice}</section>`
    };
}

function checkPractice(id) {
    const [i, k] = id.split('-').map(Number);
    const p = lessonDetails[saleLessons[i].title].practice[k];
    const box = document.querySelector('[data-practice="' + id + '"]');
    const picked = box.querySelector('input:checked');
    const out = box.querySelector('.practicefeedback');
    if (!picked) { out.textContent = 'Choose an answer first.'; return; }
    out.textContent = (Number(picked.value) === p.answer ? 'Correct. ' : 'Not quite. The best answer is: ' + p.choices[p.answer] + '. ') + p.why;
}

function firstSalePage(raw) {
    const index = Number(raw || 0);
    const lesson = saleLessons[index];
    if (!lesson) {
        location.hash = 'sale/0';
        return;
    }
    const done = state.saleDone || {};
    const sources = [...(lesson.refs || []).map(k => saleSources[k]), ...G[lesson.guide].sources].filter(Boolean);
    const route = lesson.link;
    const detail = lessonDetailHtml(lesson, index);
    app.innerHTML = `<article class="reader"><a class="back" href="#today">Today</a>
    <div class="eyebrow">Your first sale · Lesson ${index+1} of ${saleLessons.length}</div><h1>${esc(lesson.title)}</h1>
    <nav class="toolbar"><label class="field">Choose a lesson<select id="saleJump">${saleLessons.map((l,i)=>`<option value="${i}" ${i===index?'selected':''}>${i+1}. ${esc(l.title)}${done[i]?' ✓':''}</option>`).join('')}</select></label></nav>
    ${detail.pre}
    <section class="panel"><h2>Steps · ${esc(lesson.action)}</h2><ol class="lessonsteps">${lesson.steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>
    <div class="note"><strong>Try saying this</strong><p>${esc(lesson.script)}</p></div>
    ${lesson.title==='Prepare a purchase contract'?offerPractice():''}
    <p><strong>You are done when</strong> · ${esc(lesson.finish)}</p><div class="actions"><button class="primary" id="useLesson">${esc(lesson.button)}</button>
    <button class="secondary" id="finishLesson">${done[index]?'Continue': 'Mark practiced and continue'}</button></div>
    ${lesson.extra!==undefined?'<p class="actions"><a href="#guide/'+lesson.extra+'">Find a Korean-speaking community opportunity</a></p>':''}</section>
    ${detail.post}
    <details class="moretools"><summary>Sources and further reading</summary><p>The scripts and practice deals are original examples.</p>${sources.map(sourceItem).join('')}</details></article>`;
    $('#saleJump').onchange = e => location.hash = 'sale/' + e.target.value;
    $('#useLesson').onclick = () => {
        if (lesson.template) {
            draftCache = {
                template: lesson.template
            };
            draftContact = ''
        }
        location.hash = route
    };
    $('#finishLesson').onclick = () => {
        state.saleDone = {
            ...done,
            [index]: true
        };
        save();
        location.hash = index + 1 < saleLessons.length ? 'sale/' + (index + 1) : 'today'
    };
    if (lesson.title === 'Prepare a purchase contract') wirePractice();
    app.querySelectorAll('[data-check]').forEach(b => b.onclick = () => checkPractice(b.dataset.check));
}

function offerPractice() {
    return `<details class="moretools"><summary>Try filling in a practice offer</summary><p>Fictional buyer instructions: “Offer $390,000. I’ll deposit $4,000, use a conventional loan, and close August 20. I want an inspection.”</p>
  <form id="practiceOffer">${field('Purchase price ($)','price','','text','required')}${field('Earnest money ($)','deposit','','text','required')}
  <label class="field">Possession date<select name="possession"><option>Choose one</option><option>August 20</option><option>Ask the buyer</option></select></label>
  <button class="secondary">Check my draft</button><p aria-live="polite" id="practiceFeedback"></p></form></details>`;
}

function wirePractice() {
    $('#practiceOffer').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.target),
            amount = k => Number(f.get(k).replace(/[$,\s]/g, ''));
        const notes = [];
        if (amount('price') !== 390000) notes.push('Price is the full amount offered: $390,000.');
        if (amount('deposit') !== 4000) notes.push('Earnest money is the separate $4,000 deposit.');
        if (f.get('possession') !== 'Ask the buyer') notes.push('Ask about possession. The buyer gave a closing date but did not say when they need the keys.');
        $('#practiceFeedback').textContent = notes.join(' ') || 'Correct. Before drafting a real offer, also confirm the deposit holder and timing, inspection terms, and the offer expiration.';
    };
}