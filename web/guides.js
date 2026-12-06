/* Readable source notes for the English edition. Numbers in suggested routines are planning choices. */
(() => {
    const thread = (title, url, note) => ({
        title,
        url,
        note,
        kind: "Practitioner account"
    });
    const guidance = (title, url, note) => ({
        title,
        url,
        note,
        kind: "Published guidance"
    });
    const survey = (title, url, note) => ({
        title,
        url,
        note,
        kind: "Member survey"
    });
    const bp = "https://www.biggerpockets.com/forums/21/topics/";
    const reddit = "https://www.reddit.com/r/";
    const nar = "https://www.nar.realtor/the-facts/";
    const cfpb = "https://www.consumerfinance.gov/";
    const sources = {
        sphere: thread("BiggerPockets · Marketing as a new agent", bp + "522356-how-do-i-market-myself-as-a-new-agent", "Agents describe working with people they know and recording the context of each conversation."),
        tips: thread("BiggerPockets · What agents would do first", bp + "917148-agents-whats-your-1-tip-plus-new-book", "Practitioners discuss learning contracts and strengthening existing relationships."),
        brokerage: thread("BiggerPockets · Choosing a brokerage", bp + "1289234-newly-licensed-salesperson-seeking-advice-on-brokerage-selection", "Agents describe different mentoring experiences and who owned their contact records."),
        first: thread("Reddit · Hosting office agents’ open houses as a new licensee", reddit + "realtors/comments/1c40epi/is_it_wise_of_me_to_host_other_agents_open_houses/", "A new licensee (April 2024) describes hosting colleagues’ open houses; replies say presenting yourself as knowledgeable helps you meet buyers. Individual experiences."),
        follow: thread("BiggerPockets · New agent, any tips?", "https://www.biggerpockets.com/forums/12/topics/1055993-new-agent-any-tips", "An agent suggests choosing at least three free lead-generation activities and blocking two hours every morning for them."),
        reset: thread("BiggerPockets · Advice for newer agents", bp + "718241-advice-for-newby-realtors", "An agent recommends choosing a plan and sticking with it for more than a year, and warns against chasing every new idea."),
        open: thread("RISMedia · A rookie agent’s 100 open houses in 100 days (2025)", "https://www.rismedia.com/2025/05/12/agent-attempts-100-open-houses-in-100-days-in-rookie-rat-race/", "One agent followed up with a text, then a thank-you note, then a personal message. He held 78 open houses, and some produced no leads. One person’s experience."),
        quiet: guidance("NAR · Don’t expect to sell the home at an open house", "https://www.nar.realtor/news/real-estate-news/sales-marketing/don-t-expect-to-sell-the-home-at-an-open-house", "NAR magazine article: hosting to find one on-the-spot buyer is the wrong goal."),
        network: thread("BiggerPockets · How to network as a new agent", bp + "1100063-how-to-network-as-new-agent", "A practicing agent suggests offering to run open houses or show houses for experienced colleagues."),
        broker: thread("RISMedia · How a broker helped a new agent hold open houses (2020)", "https://www.rismedia.com/2020/01/08/conversions-luxury-open-houses/", "The author recalls that, with no listings of her own, her broker arranged open houses other agents didn’t want to hold."),
        income: survey("NAR · Agent income and business expenses", "https://www.nar.realtor/agent-income", "The 2025 Member Profile summary reports $8,100 annually for members with two years of experience or less. This is national group data."),
        buyer: guidance("NAR · Written buyer agreements", nar + "consumer-guide-to-written-buyer-agreements", "Practice guidance covers timing, negotiable services and clearly defined compensation."),
        hosting: guidance("NAR · Open houses and buyer agreements", nar + "consumer-guide-to-open-houses-and-written-agreements", "Attending an open house independently differs from working with an agent who arranges a private tour."),
        price: guidance("NAR · What goes into pricing a home", nar + "consumer-guide-what-goes-into-pricing-your-home", "Condition, location, comparable properties and current market conditions inform an asking price."),
        contingencies: guidance("NAR · Contract contingencies", nar + "consumer-guide-real-estate-contract-contingencies", "Explains contract conditions, including inspection, financing and appraisal."),
        offers: guidance("NAR · Navigating multiple offers", nar + "consumer-guide-navigating-multiple-offers", "Price, financing, contingencies, deposits and timing can affect how a seller evaluates offers."),
        preapproval: guidance("CFPB · Understanding preapproval", cfpb + "owning-a-home/explore/get-a-preapproval-letter/", "A lender’s preapproval is conditional. The borrower decides how much feels affordable."),
        fairness: guidance("HUD · Sharing neighborhood information", "https://www.hud.gov/news/hud-no-26-028", "HUD explains how agents can consistently share objective information while avoiding discriminatory steering."),
        underContract: guidance("CFPB · Getting ready to close", cfpb + "owning-a-home/close/", "Covers lender requests, inspections, insurance, closing services and fraud awareness."),
        walkthrough: guidance("CFPB · Final walk-through and signing", cfpb + "owning-a-home/close/close-the-deal/", "Check agreed repairs and items before signing and raise discrepancies promptly."),
        disclosure: guidance("CFPB · When the Closing Disclosure arrives", cfpb + "ask-cfpb/what-should-i-do-if-i-do-not-get-a-closing-disclosure-three-days-before-my-mortgage-closing-en-1911/", "For covered mortgages the borrower must receive the disclosure at least three business days before closing."),
        wire: guidance("CFPB · Mortgage closing checklist", cfpb + "documents/5504/cfpb_buying-a-house_mortgage-closing_checklist.pdf#page=3", "Record trusted phone numbers in advance and verify payment instructions independently."),
        email: guidance("FTC · Commercial email requirements", "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business", "Commercial email rules include sender identification, accurate subjects, a valid postal address and an opt-out process."),
        referral: guidance("CFPB · Settlement-service referrals", cfpb + "compliance/compliance-resources/mortgage-resources/real-estate-settlement-procedures-act/real-estate-settlement-procedures-act-faqs/", "Explains restrictions on exchanging things of value for covered settlement-service referrals.")
    };
    const guide = (title, category, summary, evidence, steps, refs) => ({
        title,
        category,
        summary,
        evidence,
        steps,
        sources: refs.map(id => sources[id])
    });
    window.guides = [
        guide("Find your first real estate clients", "Finding clients", "You can start with no personal contacts. Meet people through your brokerage, public events, and helpful follow-through.", "Practitioners on BiggerPockets and Reddit describe helping experienced agents and hosting open houses. These are possible starting channels, not promised leads. The scripts are practice examples.", [
            "Call your office administrator. Say: “I’m newly licensed and ready to work. Which experienced agent could use help preparing for an open house this weekend?” Write down the name and time to follow up.",
            "Ask the agent if you may shadow first. If approved, confirm the address, hours, your role, what the seller permits, and who answers questions you cannot verify.",
            "At the event, greet visitors and ask what brought them in. Do not pressure someone who is browsing or already represented. If a visitor asks you to check something, repeat the question back and ask where to send the verified answer.",
            "If open houses are unavailable, choose a local public event or a Korean community organization. Ask its organizer whether a short homebuying Q&A or bilingual handout would help. Get permission before posting or collecting contact details.",
            "Track people only after they ask for information or agree to a follow-up. Write exactly what you promised and the date. If nobody responds, ask your mentor to review your approach and try another channel."
        ], ["brokerage", "broker", "network", "open", "quiet"]),
        guide("Set up with your broker", "Getting started", "Find the person who will review your first deal before a client needs an answer.", "Brokerage experiences in these threads vary. The questions below help you discover how your own office operates.", [
            "Ask your supervising broker to confirm your active affiliation, approved advertising identity, insurance arrangements, local form library and listing-system access before offering services.",
            "Ask for a real example: “If our buyer wants to submit an offer Saturday at six, who reviews it and how do we reach them?” Save the primary and backup contacts.",
            "Request a written fee schedule. Ask about monthly charges, per-deal fees, mentoring fees, commission splits, contact ownership and whether household partners may share work.",
            "Book a short teaching session using a blank sample agreement. Ask to observe a consultation with permission. Give your mentor a specific question to answer and schedule your next review."
        ], ["brokerage", "tips"]),
        guide("Plan your first 90 days", "Getting started", "Work through three phases and review the numbers together every Friday.", "The weekly routines and targets here are suggested experiments. Forum experiences vary and the income survey covers an entire year.", [
            "Days 1–7: confirm your broker’s support, enter your first contacts and rehearse a buyer conversation together. Schedule one practice file review and one listing visit with an experienced agent.",
            "Days 8–30: choose two ways to meet people, such as personal introductions and hosting a colleague’s open house. Start each workday with one promised follow-up. Count actual replies and appointments.",
            "Days 31–60: review what happened to every appointment. Did the client understand what you offered? Did they choose a next step? Have your mentor observe one consultation and help you change one part.",
            "Days 61–90: review pending files with your broker, keep prospecting while closings are in progress, and count income only when your brokerage confirms payment. Record one improvement for the next quarter.",
            "Each Friday, divide the number of appointments held by the number of real conversations. If you spoke with 12 people and held one meeting, the result is 1 out of 12. Record the counts alongside the percentage, especially with a small sample."
        ], ["first", "follow", "reset", "income"]),
        guide("Work backward from $100,000", "Getting started", "Estimate the closings your household would need in one quarter.", "The dollar figures below illustrate the arithmetic. Compensation is individually negotiated. NAR’s income data provides context, not a prediction for your household.", [
            "First choose what the number means: gross compensation earned by the brokerage, your combined share before expenses, or household profit before taxes. These produce different closing targets.",
            "Use your own brokerage agreement and client terms. For an arithmetic example only, $10,000 of flat compensation paid to the brokerage × a 70% agent share − $500 in transaction costs leaves $6,500 before fixed expenses and taxes.",
            "Suppose the goal is $100,000 of combined pre-tax profit and quarterly fixed costs are $4,000. Divide $104,000 by $6,500. That scenario requires 16 paid sides. Count a side the two of you share only once.",
            "Move every expected closing back two weeks on paper. Which receipts leave the quarter? Keep an unpaid pipeline separate from actual receipts and protect your budget if no sale closes in time.",
            "For perspective, NAR’s 2025 Member Profile summary gives an annual income figure of $8,100 for members with two years’ experience or less. Build your spending plan around money available today."
        ], ["income", "buyer"]),
        guide("Host your first open house", "Finding clients", "Prepare the home, welcome visitors and leave with specific promises to fulfill.", "Agents describe both first-client successes and events with few prospects. NAR explains how representation changes the agreement requirements.", [
            "Ask a listing agent for a broker-approved hosting opportunity. Confirm who you represent, permission to advertise, the seller’s rules, showing instructions and emergency contacts.",
            "Walk the home before the event. Verify property details against the listing and approved disclosures. Bring answers to likely questions and a list of things to verify later.",
            "Greet visitors with “What brought you in today?” and “Are you already working with an agent?” Give represented visitors the property information they request and coordinate further representation questions through your broker.",
            "When hosting solely for the listing side, a visitor attending independently generally need not sign a buyer agreement to enter. Before arranging a private tour as their buyer agent, check applicable rules with your broker.",
            "Ask permission before sending anything. Log the exact question, method and timing. Close up using the seller’s instructions and send the listing agent a factual recap of visits, questions and feedback."
        ], ["quiet", "open", "first", "hosting"]),
        guide("Follow up after a conversation", "Finding clients", "Turn “I’ll send that” into a useful message with a date.", "Several agents credit a consistent follow-up routine. Message frequency should reflect what the person requested.", [
            "Open the note you took together. Retrieve the specific item you promised and verify the details. If the answer is pending, send a short update by the time you agreed.",
            "Use their context: “You asked whether the monthly dues cover the roof. The listing doesn’t answer that. I’ve asked for the association documents and will update you Thursday.”",
            "Ask one question they can answer easily: “Would you like just the documents, or a short call to go through them?” Record the reply and next date.",
            "If they opt out, end promotional follow-ups. For commercial email, use your broker-approved process with truthful sender details, advertising identification, postal address and working opt-out as applicable."
        ], ["follow", "open", "email"]),
        guide("Ask for a warm introduction", "Finding clients", "Give someone a low-pressure way to introduce you.", "The forum examples describe referrals through existing relationships. CFPB guidance addresses payments and gifts tied to settlement-service referrals.", [
            "Start with someone you have helped. Catch up first and describe one specific service, such as explaining the buying process to someone considering a move.",
            "Try “If someone you know is already looking for help, you’re welcome to forward my details. They can decide whether to get in touch.” Let the interested person choose.",
            "If both people agree to an introduction, reply in the same conversation, thank the introducer, then arrange the client conversation privately.",
            "Keep a record of how the introduction happened. Run any paid referral or gift arrangement through the broker first. Trading gifts for covered settlement-service referrals can violate federal law."
        ], ["sphere", "tips", "referral"]),
        guide("Run a first buyer meeting", "Working with buyers", "Leave with a clear search, an agreed budget and one next step.", "NAR explains buyer agreements and CFPB explains what preapproval means. The meeting sequence is a suggested practice routine.", [
            "Ask “What would have to happen for this move to feel worthwhile?” Write the date they hope to move, what is flexible and the three features that matter most.",
            "Ask what monthly payment feels comfortable. If financing is involved, invite them to compare lenders and ask the lender about taxes, insurance and other costs. A preapproval is a lender’s preliminary assessment.",
            "Explain your services, how your compensation is negotiated, the agreement term, exclusivity and their options if it ends. Use current broker-approved paperwork and give them time to read it.",
            "Confirm which rules apply to you before touring. For agents covered by the NAR practice change, working with a buyer generally requires a written agreement before an in-person or live virtual tour.",
            "Read their requirements back in plain language. Agree on a next action everyone can see, such as reviewing three matching properties Wednesday evening."
        ], ["buyer", "preapproval", "hosting"]),
        guide("Build a fair home search", "Working with buyers", "Translate a buyer’s priorities into filters they can check.", "HUD addresses equal, consistent access to factual neighborhood information. The search and recap routine is our suggested workflow.", [
            "Ask for buyer-chosen criteria: price ceiling, travel time to a named destination, bedroom count, stairs, yard and preferred areas. Record which filters are essential.",
            "Use your authorized listing system. Keep the same search standards for every buyer. Language preferences can guide communication. They do not tell you where someone wishes to live.",
            "If asked about schools or safety, clarify which facts matter. Share comparable, dated objective sources consistently and let the buyer interpret them. Verify school assignment with the district.",
            "Show the full matching set, then let the buyer narrow it. After tours, ask what worked, what failed and which filter they want to change. Send back the revised criteria."
        ], ["fairness", "buyer"]),
        guide("Prepare an offer with your broker", "Working with buyers", "Put price, protections and deadlines on one page before anyone signs.", "NAR describes contingencies and offer terms. The signed local documents and your broker determine the actual transaction.", [
            "Ask the buyer what they are prepared to spend, which costs they can cover, and which protections they need. Ask the lender to confirm financing assumptions directly.",
            "Summarize price, deposit, financing, inspection rights, appraisal terms, requested seller contributions, expiry and possession. Explain each term using the broker-approved form.",
            "Ask your broker to review missing attachments, names, dates and delivery instructions. Explain the practical cost of waiving a protection and direct legal questions to an attorney.",
            "Have the buyer review and authorize the final version. Submit using the required method, retain delivery confirmation and calendar the offer expiry. Verify acceptance and delivery with your broker before treating the file as under contract."
        ], ["contingencies", "offers", "tips"]),
        guide("Prepare a seller pricing meeting", "Working with sellers", "Help an owner understand what comparable homes actually sold for.", "NAR explains the characteristics that matter to pricing. The meeting sequence is our suggested practice routine.", [
            "Ask when the seller needs to move, what price they have in mind and how they arrived at it. Visit the home and verify its size, condition and relevant improvements.",
            "Build a comparative market analysis using recent closed sales similar in location, type, condition and size. Keep active listings in a separate group to show what else buyers can choose today.",
            "Walk through each comparison in plain English. If a nearby sale included a renovation yours lacks, explain why that weakens the comparison. Tell the owner when the evidence is thin.",
            "Discuss an asking-price range and an estimated net sheet with stated assumptions. Explain that the seller chooses the price. Agree when you will review traffic and new competing listings."
        ], ["price"]),
        guide("Update a seller when traffic is quiet", "Working with sellers", "Give the owner evidence and one decision they can make this week.", "NAR explains what goes into a price. The reporting cadence and decision sequence are our suggested practices.", [
            "Agree on an update day and communication method at the listing appointment. Call on that day even if zero buyers visited.",
            "Report verified inquiries, completed showings, repeated feedback and new nearby sales. Label unavailable numbers as unknown. Separate an individual opinion from a pattern.",
            "Check the listing photos, showing access, property condition and price against current competition. If online attention is high but visits are low, first test whether the viewing instructions work.",
            "Present two concrete options with tradeoffs, such as improving access this week or discussing a revised price after a new comparable closes. Record the seller’s decision and next review date."
        ], ["price"]),
        guide("Compare offers side by side", "Working with sellers", "Help a seller see the money, timing and risk in each offer.", "NAR identifies several factors beyond the headline price. These examples illustrate how to make them visible.", [
            "Create one column per offer. Use the same rows for all: price, seller credits, financing, deposit, conditions, timelines, requested repairs and possession.",
            "Show one arithmetic example: $410,000 with $12,000 requested credits leaves $398,000 before other costs. A $400,000 offer with no credits leaves $400,000 on that same basis. Verify all other terms before comparing net proceeds.",
            "Explain timing and uncertainty. A larger deposit does not erase a financing or inspection condition. Ask the seller which tradeoff fits their own plans.",
            "Present offers and handle confidentiality according to local rules and your broker’s instructions. Record the seller’s authorized response, method of delivery and deadline."
        ], ["offers", "contingencies"]),
        guide("Turn a signed contract into deadlines", "Closing", "Use the signed agreement to give every important date an owner.", "CFPB describes closing tasks and NAR explains contingencies. An example checklist cannot determine a deadline in a particular contract.", [
            "With your broker, confirm the effective date and collect the fully signed agreement and amendments in the brokerage’s approved file.",
            "Read the contract line by line. For each deposit, inspection, financing, appraisal, notice and closing obligation, record the exact date, time, time zone, responsible person and delivery method.",
            "Ask the broker to verify how the document counts days and handles weekends. Set an early reminder and a due-time reminder. Send the client a short plain-English calendar.",
            "Schedule the inspection promptly. When the report arrives, ask which issues matter most, explain their contractual options with your broker, and involve qualified specialists as needed.",
            "Review pending items together until each has evidence of completion. If time is running short, contact the broker promptly. A proposed extension changes the deadline only when properly agreed and effective."
        ], ["contingencies", "underContract"]),
        guide("Walk a buyer through closing week", "Closing", "Verify documents, payment instructions and the home before handing over keys.", "These steps adapt the CFPB closing checklist. Your lender, closing professional and broker confirm the sequence for the specific transaction.", [
            "For a covered mortgage, confirm the buyer received the Closing Disclosure at least three business days before closing. Ask them to compare costs against their Loan Estimate and take questions to their lender.",
            "Have the buyer save the closing professional’s independently verified number before transferring funds. If an email changes payment instructions, pause and call that saved number.",
            "Schedule a final walk-through. Bring the agreement and repair items. Check that agreed property remains, requested work is complete and the home is in the agreed condition.",
            "If something differs, document it with permission and contact the broker before signing. Confirm completion, funding and authorized possession with the closing professional before releasing keys."
        ], ["disclosure", "wire", "walkthrough"]),
        guide("Stay helpful after closing", "Closing", "Finish the file and give former clients a reason to call again.", "Agents who rebuilt their routines describe losing touch with past clients. This suggested schedule starts with the client’s permission.", [
            "Confirm document delivery through the approved system. Ask the client which post-move information they want, such as appliance manuals or a copy of an agreed repair receipt.",
            "Arrange one move-in check-in at a time they choose. Try “How did the first week go? Is there a detail from the sale you’re still trying to track down?”",
            "When a client is satisfied, invite an honest review without scripting their opinion or making it a condition of service.",
            "Ask whether occasional local updates would be welcome and how often. Thank them even if they decline. Close out expenses and actual receipts with your broker, then write down one lesson for your next file."
        ], ["reset", "follow", "sphere"])
    ];
})();

window.guides.push({
    title: "Meet clients who prefer Korean",
    category: "Korean-language service",
    summary: "Find a local introduction, ask permission, and offer a useful first conversation in Korean or English.",
    evidence: "The organizations below publish community activities and contact information. Metro Atlanta is a worked example. The workshop, scripts and follow-up experiment are our suggestions. Participation and promotional permission must be confirmed with the organizer.",
    steps: [
        "Choose one place to listen first. If metro Atlanta is your licensed service area, check the Korean American Chamber of Commerce of Georgia’s events or the Korean Association of the Greater Atlanta Area’s event page. A past festival is a lead to an organizer, not a current invitation. Elsewhere, look for the equivalent organization in your own service area.",
        "Ask the organizer what members actually want to learn, whether agents may participate, and whether a public educational session is welcome. Offer one narrow topic such as reading a home loan estimate. In Outreach, choose Community organizer request for an English version or a Korean draft with its English meaning.",
        "For a KakaoTalk room or a community social-media group you already belong to, read its rules and ask the administrator before posting. If approved, offer one bilingual checklist and invite people to request it privately. Keep member lists out of your contact tracker.",
        "Describe the service plainly: ‘Homebuying questions welcome in Korean or English.’ Share any housing opportunity through your usual broad public channels with the same terms and access. Ask every buyer for their own budget, commute and property criteria. Avoid inferring neighborhood preferences from language or ancestry.",
        "At the event ask, ‘Would you like the checklist in Korean or English? How would you like me to send it?’ Add only the details the person volunteers. Record the promised item, preferred language, and agreed follow-up date. For technical terms, consult the CFPB glossary and refer document-specific questions to the appropriate professional.",
        "After two weeks, count invited conversations, requested resources and appointments separately for each activity. Keep the activity that led to useful conversations. Confirm costs before committing to a booth or sponsorship."
    ],
    sources: [{
            title: "Korean American Chamber of Commerce of Georgia",
            url: "https://kaccga.org/",
            kind: "Community organization",
            note: "The chamber’s own site lists events, membership and contact routes."
        },
        {
            title: "Korean Association of the Greater Atlanta Area · Events",
            url: "https://www.kagaai.org/events",
            kind: "Community organization",
            note: "The organizer documents past public events in Norcross. Confirm future dates and permission directly."
        },
        {
            title: "CFPB · Korean-English financial glossary",
            url: "https://files.consumerfinance.gov/f/documents/cfpb_adult-fin-ed_korean-style-guide-glossary.pdf#page=50",
            kind: "Official guidance",
            note: "Bilingual financial vocabulary, including mortgage terms. Use this for terminology."
        },
        ...window.guides.find(g => g.title === "Build a fair home search").sources.filter(s => s.url.includes("hud.gov"))
    ]
});
window.guides.find(g => g.title === "Host your first open house").sources.push({
    title: "BiggerPockets · How to network as a new agent",
    kind: "Practitioner account",
    url: "https://www.biggerpockets.com/forums/21/topics/1100063-how-to-network-as-new-agent",
    note: "A practicing agent suggests offering to host open houses for colleagues."
});