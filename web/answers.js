// Match only complete questions. A shared keyword is insufficient evidence
// that an answer applies to a question about an individual transaction.
const answerTopics = [
    ['first', /what should i do first|where (?:do|should) i (?:start|begin)|how (?:do|can|should) (?:i|we) (?:get|find|meet) (?:my |our |a |the )?(?:first |new )?(?:clients?|leads?)/, 'How do I find my first client?'],
    ['host', /how (?:do|can|should) (?:i|we) (?:prepare for|host|set up|plan|find) (?:my |our |a |an |the )?(?:first )?open house/, 'How do I prepare for an open house?'],
    ['follow', /how (?:do|should|can) (?:i|we) follow up(?: (?:with (?:a |an )?(?:visitor|open house visitor)|after (?:an? |the )?open house))?/, 'How do I follow up?'],
    ['korean', /(?:how|where) (?:do|can|should) (?:i|we) (?:find|meet|reach) (?:korean(?: speaking)? (?:clients|buyers)|clients who prefer korean)(?: in (?:georgia|atlanta))?/, 'Where can I meet Korean-speaking clients in Georgia?'],
    ['comps', /what (?:are|is) (?:a |real estate )?(?:comp|comps|comparable sales)/, 'What are comps?'],
    ['offers', /how (?:should|do|can) (?:i|we) compare (?:multiple |two |competing )?offers/, 'How do I compare offers?'],
    ['mortgage', /what (?:is|does) (?:a |mortgage )?pre ?approval(?: letter| mean)?|does (?:a |mortgage )?pre ?approval guarantee (?:the |a )?loan/, 'What is preapproval?'],
    ['walk', /what (?:should|do) (?:i|we) (?:check|look for) (?:at|in|during|on) (?:a |the )?(?:final )?walk ?through/, 'What should I check at a final walk-through?'],
    ['fee', /(?:are|is) (?:real estate |buyer agent |agent )?(?:fees?|compensation|commissions?) negotiable/, 'Are buyer-agent fees negotiable?']
];
const normalizeQuestion = value => value.toLowerCase().replace(/[-‐‑–—]/g, ' ').replace(/[’']/g, '').replace(/[?!.]+$/, '').trim().replace(/\s+/g, ' ');

function routeQuestion(question) {
    const q = normalizeQuestion(question);
    for (const [id, pattern] of answerTopics) {
        if (new RegExp('^(?:' + pattern.source + ')$').test(q)) return {
            id
        };
    }
    if (/deadline|when.*due|how many days|cancel.*contract|terminate|penalty/.test(q)) return {
        text: 'I can’t confirm that for this transaction. Ask your broker to check the signed contract and amendments before you act.'
    };
    if (/event|workshop|festival/.test(q)) return {
        text: 'I can’t confirm that event’s details. Ask the organizer for the current date, cost, or permission to participate.'
    };
    if (/rate|commission|fee|how much|price|worth/.test(q)) return {
        text: 'I can’t verify that figure. Get a written quote, the signed agreement, or current comparable sales for this specific question.'
    };
    return {
        text: 'I don’t have a verified answer to that question.'
    };
}
async function checkedAnswer(question) {
    const route = routeQuestion(question);
    if (!route.id) return route;
    try {
        const response = await fetch('/api/answer/' + route.id, {
            cache: 'no-store',
            signal: AbortSignal.timeout(9000)
        });
        if (response.ok) return await response.json();
    } catch {}
    return {
        text: 'I couldn’t confirm the source just now. Please try again later.'
    };
}
async function suggestQuestion(q, container) {
    if (!window.LanguageModel) return;
    let session;
    try {
        if (await LanguageModel.availability() !== 'available') return;
        session = await LanguageModel.create({
            initialPrompts: [{
                role: 'system',
                content: 'Suggest one related question from the provided list. Return only its ID, or NONE.'
            }]
        });
        const id = (await session.prompt(JSON.stringify({
            question: q,
            choices: answerTopics.map(([id, , question]) => ({
                id,
                question
            }))
        }))).trim();
        const match = answerTopics.find(row => row[0] === id);
        if (match && container.isConnected) {
            const button = document.createElement('button');
            button.className = 'secondary';
            button.dataset.question = match[2];
            button.textContent = match[2];
            container.append(button);
        }
    } catch {} finally {
        session?.destroy()
    }
}