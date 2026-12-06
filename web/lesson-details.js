// Course details for each first-sale lesson: what to have first, what to gather,
// plain-language terms, a worked example, common mistakes, when to involve the
// broker or another professional, and a practice question with an explanation.
// All names, addresses and figures in examples and exercises are fictional.
// Georgia references are a local example; follow your own broker's procedures.
const setupLesson = {
    title: 'Set up with your broker before your first client',
    guide: 1,
    action: 'Learn who reviews what, and how your office works',
    link: 'guide/1',
    button: 'Open the broker setup guide',
    template: 'Broker shadow request',
    steps: [
        'Book 30 minutes with your managing broker. Ask four questions: who reviews contracts and advertising, how to reach a broker on a weekend, which forms and transaction software the office uses, and how earnest money is handed in.',
        'Ask your broker to name a mentor you can call with questions. Agree on how often you will meet for the first 90 days (for example, 20 minutes each Friday) and put it on both calendars.',
        'Log in to every office system while someone can help: email, the forms library, transaction management, the listing service and the shared calendar. Practice saving a blank file.',
        'Write a one-page “ask the broker first” list from the guide and keep it beside your desk. Confirm your post-license course deadline and add it to your calendar.'
    ],
    script: '“Before I work with anyone, I’d like to know exactly what you need to see first. Could you walk me through your review steps and who covers for you on weekends?”',
    finish: 'You have your broker’s and mentor’s contact numbers, access to every office system, a written review list and a standing check-in time.'
};

const lessonDetails = {
    'Set up with your broker before your first client': {
        before: ['An active license placed with a brokerage', 'A copy of your agreement with the brokerage (it covers splits, fees and who owns client records)'],
        gather: ['Office policy manual', 'Broker and mentor phone numbers, including a weekend backup', 'Logins for forms, transaction software and the listing service', 'Fee schedule: monthly, per-transaction, desk and association fees'],
        terms: [['Managing (qualifying) broker', 'The licensed broker who supervises your work and the firm’s trust account.'], ['Affiliated licensee', 'A salesperson or associate broker working under a firm’s license.'], ['Transaction file', 'The firm’s record of every document and message in one sale.']],
        example: 'Fictional: Grace and Daniel Park join Peachtree Pines Realty. In their first meeting the broker tells them all social posts go through the office manager, contracts go to the broker on duty, and earnest money checks go to the front desk the same day. They write it down and save the weekend number in both phones.',
        mistakes: ['Advertising yourself before the broker approves how your name and the firm appear', 'Assuming a mentor will call you; set the time yourself', 'Missing the post-license course deadline'],
        broker: 'Everything on your review list goes to the broker before you act. Questions about taxes go to a tax professional; questions about a client’s legal rights go to an attorney.',
        practice: [{ q: 'You want to post “Now helping buyers in Duluth!” on Facebook this afternoon. What comes first?', choices: ['Post it; it doesn’t mention a property', 'Get your broker’s approval and include the firm’s name as your office requires', 'Post it from a personal account so the rules don’t apply'], answer: 1, why: 'Advertising includes posts about your services, not only about property. In Georgia, licensees advertise under the broker’s supervision and in the firm’s name, and social media counts as media.' }]
    },
    'Find your first client without a personal network': {
        before: ['Broker setup lesson finished', 'Your firm’s open house rules and sign-in sheet'],
        gather: ['List of office listings that may need a host', 'Broker-approved business cards', 'Open house safety plan: a second person, charged phone, exits known'],
        terms: [['Listing agent', 'The agent who represents the seller.'], ['Open house', 'A scheduled time when the public may tour a home for sale.'], ['Lead', 'A person who has agreed to hear from you about a real estate need.']],
        example: 'Fictional: Grace asks the office administrator on Monday. By Wednesday a listing agent invites her to shadow a Sunday open house at 214 Maple Court. She arrives early with Daniel, walks every room and reads the listing sheet twice.',
        mistakes: ['Waiting for friends or family to call', 'Hosting alone in an empty house', 'Promising answers you can’t verify'],
        broker: 'Confirm with the listing agent and broker what you may say about the home and the seller. Ask before you advertise the open house anywhere.',
        practice: [{ q: 'No agent in your office needs an open house host this month. What is the most useful next step?', choices: ['Give up on open houses and buy online leads', 'Ask one community organizer whether members would value a short educational homebuying session, and follow their rules', 'Call homeowners from a list you found online'], answer: 1, why: 'An organizer’s permission gives you an honest way to meet people. Calling numbers you found online risks breaking Do Not Call rules.' }]
    },
    'Approach a visitor': {
        before: ['A confirmed hosting assignment', 'Answers to likely questions from the listing agent'],
        gather: ['Sign-in sheet or form approved by your office', 'Property facts sheet', 'A notebook for questions you promise to answer'],
        terms: [['Represented buyer', 'A buyer who already has a written agreement with another agent.'], ['Opt-in', 'The person clearly agreed to be contacted, and how.'], ['Customer', 'In Georgia, someone you help but do not represent as a client.']],
        example: 'Fictional: A visitor asks Daniel about the roof’s age. He doesn’t know. He asks, “Would you like me to check with the listing agent and email you what they confirm?” She says yes and writes her email. He saves the promise in Contacts with Thursday as the date.',
        mistakes: ['Opening with “Are you working with an agent?” before saying hello', 'Collecting phone numbers from people who didn’t ask for follow-up', 'Guessing about schools, safety or neighbors'],
        broker: 'If a visitor asks you to represent them, check with your broker about the agreement needed before you arrange a private tour.',
        practice: [{ q: 'A visitor says they already have an agent. What do you do?', choices: ['Ask them to switch to you', 'Answer questions about this property and let their agent handle representation', 'Refuse to answer questions'], answer: 1, why: 'Respect existing relationships. You can still share property facts.' }]
    },
    'Hold the first buyer meeting': {
        before: ['The buyer asked to meet', 'Your firm’s buyer agreement form and agency disclosure'],
        gather: ['Buyer brokerage agreement (Georgia REALTORS® members often use the Exclusive Buyer Brokerage Agreement, F110; check your office’s current version)', 'Lender contact list from your office, plus the CFPB housing counselor search', 'A printed one-page summary of the buying steps'],
        terms: [['Buyer brokerage agreement', 'A written contract stating the services you provide, how long it lasts and how you are paid. Pay is negotiable.'], ['Preapproval', 'A lender’s preliminary statement of how much it may lend; not a final loan approval.'], ['Client', 'In Georgia, a person you represent under a brokerage engagement.']],
        example: 'Fictional: The Kims want a three-bedroom home near Pleasant Hill Road under $420,000, Korean-language explanations, and a move by June. Grace reads their priorities back, explains the agreement in plain language, and they choose to sign next week after their lender appointment.',
        mistakes: ['Touring homes before the written agreement is signed', 'Choosing neighborhoods for the buyer', 'Quoting interest rates yourself'],
        broker: 'Have your broker review the agreement before you present it. Send loan questions to a lender and legal questions to an attorney.',
        practice: [{ q: 'A buyer you met yesterday asks you to show them a house tonight. You have no agreement yet. What do you do?', choices: ['Show it and sign later', 'Explain that a written buyer agreement comes before touring, and offer to review it first', 'Send them to the open house next week'], answer: 1, why: 'Since August 17, 2024, NAR requires MLS participants working with buyers to have a written agreement before a tour. In Georgia, representing a buyer as a client also requires a written brokerage engagement.' }]
    },
    'Meet a seller and launch the listing': {
        before: ['The seller asked for a listing consultation', 'Your broker reviewed your comparable sales'],
        gather: ['Comparable sales (closed, similar, recent, nearby)', 'Seller brokerage engagement agreement (GAR F101 if your office uses it)', 'Seller’s Property Disclosure Statement (GAR F301), if your office uses it', 'Owner names exactly as on the deed, from public records'],
        terms: [['Comparative market analysis (CMA)', 'A comparison of recent similar sales used to suggest a price range.'], ['Listing agreement', 'The seller’s written authorization to market the home. In Georgia an exclusive agreement must have a definite expiration date.'], ['Net sheet', 'An estimate of what the seller keeps after costs. The closing attorney prepares the actual figures.']],
        example: 'Fictional: Mr. Choi wants $520,000 for 88 Brookside Lane. Three similar homes sold for $478,000–$495,000 in the last four months. Daniel shows each one and explains the differences. Mr. Choi chooses $499,000 and a review date in two weeks.',
        mistakes: ['Agreeing to a price you can’t support to win the listing', 'Advertising before the agreement is signed and the broker approves', 'Missing an owner who must sign'],
        broker: 'The broker reviews the listing agreement, disclosures and marketing. Title questions go to the closing attorney.',
        practice: [{ q: 'Which sales belong in your main comparison?', choices: ['Active listings with the highest prices', 'Recently closed sales of similar homes nearby', 'Any home sold in the county last year'], answer: 1, why: 'Closed sales show what buyers actually paid. Active listings show the competition, so keep them in a separate group.' }]
    },
    'Prepare a purchase contract': {
        before: ['A signed buyer agreement', 'The buyer’s lender preapproval, if financing'],
        gather: ['Purchase and Sale Agreement (GAR F201, current year) and exhibits your broker names', 'Earnest money amount, holder and delivery date', 'Due diligence period length', 'Closing and possession dates'],
        terms: [['Earnest money', 'A good-faith deposit held in trust under the contract.'], ['Due diligence period', 'In the Georgia REALTORS® form, a set number of days in which the buyer may inspect and may end the contract as the form allows.'], ['Binding Agreement Date', 'The date the final accepted offer is delivered; many deadlines count from it.']],
        example: 'Fictional: The Kims offer $405,000 on 12 Laurel Way with $4,000 earnest money due within three days, a 10-day due diligence period and closing on May 30. Grace drafts it and sends it to her broker before the buyers sign.',
        mistakes: ['Leaving the earnest money due date blank', 'Writing custom clauses yourself', 'Keeping an earnest money check in your car'],
        broker: 'The broker reviews every offer before signature. Give earnest money to your broker as soon as practicable. Custom language goes to an attorney.',
        practice: [{ q: 'The buyer hands you an earnest money check at dinner on Friday. What do you do?', choices: ['Hold it until the offer is accepted next week', 'Follow your office’s procedure and deliver it to your broker as soon as practicable', 'Deposit it in your own account'], answer: 1, why: 'GREC’s newsletter says salespeople must give earnest money to their broker as soon as practically possible. Never mix it with your own funds.' }]
    },
    'Compare and negotiate offers': {
        before: ['A signed listing agreement', 'All offers received, unchanged'],
        gather: ['Side-by-side sheet: price, seller-paid costs, financing, earnest money, due diligence, closing, possession, expiration', 'Counteroffer form (GAR F249 if your office uses it)'],
        terms: [['Counteroffer', 'A response that changes terms; it rejects the original offer.'], ['Seller concession', 'Money the seller agrees to pay toward the buyer’s costs.'], ['Expiration', 'When an offer stops being open for acceptance.']],
        example: 'Fictional: Offer A is $505,000 with $8,000 in seller-paid costs; Offer B is $500,000 with none and closes two weeks sooner. Before other costs A nets $497,000 and B $500,000. Mr. Choi picks B because of the earlier move.',
        mistakes: ['Comparing only the headline price', 'Sharing one buyer’s terms with another without authorization', 'Losing track of which version was sent'],
        broker: 'Ask your broker how your office presents multiple offers and handles confidentiality. Legal questions about terms go to an attorney.',
        practice: [{ q: 'Offer A: $410,000 with $12,000 seller-paid costs. Offer B: $400,000 with none. Before other costs, which leaves more?', choices: ['Offer A: $410,000', 'Offer B: $400,000 versus A’s $398,000', 'They are equal'], answer: 1, why: '$410,000 − $12,000 = $398,000, which is less than $400,000. Then compare timing and conditions.' }]
    },
    'Manage an accepted contract': {
        before: ['A fully signed contract and the Binding Agreement Date', 'Your broker’s deadline checklist'],
        gather: ['Signed contract, exhibits and amendments', 'Earnest money receipt from the holder', 'Inspector, lender and closing attorney contacts'],
        terms: [['Amendment', 'A signed change to the contract.'], ['Contingency', 'A condition that must be met, such as financing.'], ['Closing attorney', 'In Georgia, the licensed attorney who conducts and is responsible for the closing.']],
        example: 'Fictional: Binding date April 2. Grace’s calendar shows earnest money due April 5, due diligence ending April 12 and closing May 30. The inspector finds a leaking water heater on April 8; the buyers decide on April 10 and the broker reviews the amendment.',
        mistakes: ['Counting days without checking how the form counts them', 'Agreeing to changes by phone only', 'Recommending one inspector as “the only option”'],
        broker: 'Your broker confirms deadlines and amendments. Georgia does not license home inspectors, so help buyers check credentials. Legal questions go to the closing attorney.',
        practice: [{ q: 'The due diligence period ends tomorrow and the buyer hasn’t decided about a repair. What do you do?', choices: ['Assume the seller will extend it', 'Call your broker today with the contract and options, and tell the buyer the exact deadline', 'Wait until the deadline passes'], answer: 1, why: 'Deadlines change only by a properly signed agreement. Bring the broker in early.' }]
    },
    'Get from closing week to keys': {
        before: ['Loan clear-to-close from the lender', 'Closing scheduled with the closing attorney'],
        gather: ['Closing Disclosure (the borrower receives it at least three business days before closing for most mortgages)', 'Walk-through checklist (GAR F252 if your office uses it)', 'Closing attorney’s phone number, verified independently'],
        terms: [['Closing Disclosure', 'The lender’s five-page statement of final loan terms and costs.'], ['Final walk-through', 'The buyer’s last check that the home is in the agreed condition.'], ['Possession', 'When the buyer may move in, as the contract states.']],
        example: 'Fictional: Two days before closing the Kims receive an email with “new wiring instructions.” Grace tells them not to use it and to call the closing attorney’s office at the number saved in March. The email was fake.',
        mistakes: ['Forwarding wiring instructions by email', 'Handing over keys before the attorney confirms closing and funding', 'Answering questions about loan figures yourself'],
        broker: 'Settlement questions go to the closing attorney, loan questions to the lender, and anything unusual to your broker.',
        practice: [{ q: 'The buyer gets an email changing where to wire funds. What should they do?', choices: ['Wire the money; the email has the attorney’s logo', 'Call the closing attorney at a number verified earlier, not one in the email', 'Reply to the email to confirm'], answer: 1, why: 'The CFPB warns that scammers send fake wiring instructions that look real. Confirm by phone with a trusted number.' }]
    }
};
