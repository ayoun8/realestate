/* Georgia and federal official sources, plus two added guides.
   Each source records its jurisdiction and the date it was checked.
   Georgia items are a local example for agents licensed in Georgia. */
(() => {
    const checked = "2026-12-06";
    const src = (kind, juris, title, url, note) => ({ kind, juris, checked, title, url, note });
    const off = (j, t, u, n) => src("Official guidance", j, t, u, n);
    const ga = {
        grec: off("Georgia", "Georgia Real Estate Commission · Home page", "https://grec.state.ga.us/", "Official regulator: license lookup, license law, rule changes, newsletters and investigations. Phone 404-656-3916."),
        postLicense: off("Georgia", "GREC Rule 520-1-.05 · Post-license course", "https://regulations.justia.com/states/georgia/department-520/chapter-520-1/rule-520-1-05/", "A new salesperson must complete a Commission-approved post-license course of at least 25 instructional hours within the period the rule sets (generally the first year of licensure)."),
        adRule: off("Georgia", "GREC Rule 520-1-.09 · Advertising", "https://www.law.cornell.edu/regulations/georgia/Ga-Comp-R-Regs-R-520-1-.09", "Advertise under your broker’s direct supervision and in the firm’s name; include the firm’s registered name and phone in property ads; get the owner’s written permission first; social media counts; update outdated web information within 30 days. The page shows the last amendment as May 2014; confirm the current text with GREC."),
        adNews: off("Georgia", "GREC REnews, October 2022 · Advertising", "https://dlg.usg.edu/record/dlg_ggpd_i-ga-bs720-pr4-bp1-br4-b18-s10-belec-p-btext", "The Commission’s newsletter says the broker must approve all advertising before it is posted."),
        earnest: off("Georgia", "GREC REnews, September 2021 · Timing of earnest money", "https://dlg.usg.edu/record/dlg_ggpd_i-ga-bs720-pr4-bp1-br4-b17-s9-belec-p-btext", "The contract must say when earnest money is collected. A salesperson gives earnest money to the broker as soon as practically possible."),
        trust: off("Georgia", "GREC Rule 520-1-.08 · Trust accounts and trust funds", "https://www.law.cornell.edu/regulations/georgia/Ga-Comp-R-Regs-R-520-1-.08", "How a broker holds and disburses earnest money and other trust funds."),
        brreta: off("Georgia", "O.C.G.A. Title 10, Chapter 6A · Brokerage Relationships in Real Estate Transactions Act", "https://law.justia.com/codes/georgia/title-10/chapter-6a/", "Georgia law on agency and non-agency relationships with buyers and sellers, including duties and dual agency (2025 Code)."),
        defs: off("Georgia", "O.C.G.A. § 10-6A-3 · Client and customer defined", "https://codes.findlaw.com/ga/title-10-commerce-and-trade/ga-code-sect-10-6a-3/", "A client is represented under a brokerage engagement; a customer is not represented but may receive ministerial help."),
        duties10: off("Georgia", "O.C.G.A. § 10-6A-10 · What a brokerage engagement must explain", "https://codes.findlaw.com/ga/title-10-commerce-and-trade/ga-code-sect-10-6a-10/", "Before a brokerage engagement, the prospective client is told the types of agency relationships available, known conflicts, the broker’s compensation and whether it is shared, and the duty of confidentiality. FindLaw marks the text current as of March 28, 2024."),
        exclusive: off("Georgia", "GREC Rule 520-1-.06 · Brokerage relationships", "https://regulations.justia.com/states/georgia/department-520/chapter-520-1/rule-520-1-06", "Every exclusive brokerage agreement must fully state its terms and have a definite expiration date."),
        gar2024: off("Georgia", "Georgia REALTORS® · Midyear changes to the 2024 forms", "https://garealtor.com/wp-content/uploads/Midyear-Changes-to-the-GAR-Contract-Forms-6.4.24-1.pdf", "Explains that Georgia brokers representing buyers as clients already needed written buyer brokerage agreements under BRRETA, and describes changes to the buyer brokerage form (F110)."),
        gar2026: off("Georgia", "Georgia REALTORS® · Guide to the 2026 forms revisions", "https://garealtor.com/wp-content/uploads/GAR-2026-Forms-Changes.pdf", "2026 changes to the Purchase and Sale Agreement (F201), counteroffer (F249), loan contingency (F404), seller listing agreement (F101) and Seller’s Property Disclosure Statement (F301)."),
        attorney: off("Georgia", "Supreme Court of Georgia · Formal Advisory Opinion 13-1 (2014)", "https://law.justia.com/cases/georgia/supreme-court/2014/s14u0705-0.html", "A Georgia lawyer may not conduct a “witness only” closing; the closing attorney is responsible for the closing. Send legal and settlement questions to the closing attorney."),
        inspectors: src("Industry reference", "Georgia", "ASHI · Home inspection requirements for Georgia", "https://www.homeinspector.org/?p=9024", "ASHI lists Georgia home inspection as not state-regulated. Licensing bills have been introduced, so check before relying on this."),
        dream: off("Georgia", "Georgia.gov · Georgia Dream Homeownership Program", "https://georgia.gov/apply-georgia-dream-homeownership-program", "State program with affordable financing, down payment assistance and homebuyer education for eligible buyers through participating lenders.")
    };
    const fed = {
        fha: off("United States", "HUD · Housing discrimination under the Fair Housing Act", "https://www.hud.gov/helping-americans/fair-housing-act-overview", "Protected characteristics: race, color, national origin, religion, sex, familial status and disability."),
        ads: off("United States", "HUD · Advertising and marketing", "https://hud.gov/program_offices/fair_housing_equal_opp/advertising_and_marketing", "Housing ads may not indicate a preference, limitation or discrimination based on a protected characteristic."),
        language: off("United States", "HUD FHEO · FAQ for housing providers", "https://www.hud.gov/sites/dfiles/FHEO/documents/General%20FAQ%20-%20Housing%20Providers%20and%20Fair%20Housing.pdf", "HUD says advertising in languages other than English is legal; content must not discriminate, and marketing aimed at one group should sit inside a broader, non-selective campaign."),
        counselor: off("United States", "CFPB · Find a housing counselor", "https://www.consumerfinance.gov/find-a-housing-counselor/", "Search HUD-approved housing counseling agencies by ZIP code; results show services and languages."),
        scams: off("United States", "CFPB · Beware of mortgage closing scams", "https://www.consumerfinance.gov/owning-a-home/beware-mortgage-closing-scams/", "Scammers send fake wiring instructions that look like they come from the agent or settlement agent. Confirm by phone with a trusted number."),
        dnc: off("United States", "NAR · Telemarketing and cold calling", "https://www.nar.realtor/telemarketing-cold-calling", "Cold calling must follow the National Do Not Call Registry (check at least every 31 days). Calling FSBO or expired-listing owners on the registry to solicit a listing is not allowed."),
        safety: off("United States", "NAR · 10 tips for holding a safe open house", "https://www.nar.realtor/safety/10-tips-for-holding-a-safe-open-house", "Bring a second person when possible, check phone signal, have visitors sign in, know your exits and walk behind visitors."),
        coe: off("REALTOR® members", "NAR · 2026 Code of Ethics", "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice", "Ethics duties effective January 1, 2026, including equal professional service (Article 10) and a true picture in advertising (Article 12)."),
        referralData: src("Member survey", "United States", "Virginia REALTORS® · Takeaways from NAR’s 2025 Profile of Home Buyers and Sellers", "https://virginiarealtors.org/2025/12/08/key-takeaways-from-nars-2025-profile-of-home-buyers-and-sellers/", "National survey (July 2024–June 2025): 43% of buyers found their agent through a referral. Context only; it does not mean you must start with people you know.")
    };
    const local = (title, url, note) => src("Community organization", "Metro Atlanta (local example)", title, url, note);
    const atl = {
        emory: local("Emory Language Center · Korean communities in Atlanta", "https://languagecenter.emory.edu/languages/korean.html", "Directory of Atlanta Korean organizations, including the Korean American Association of Greater Atlanta, KAC Metro Atlanta, the Korean-American Chamber of Commerce and CPACS."),
        kac: local("GPB · Community screening co-hosted by KAC Metro Atlanta", "https://www.gpb.org/node/1052591", "Describes KAC Metro Atlanta as a non-profit, non-partisan advocacy group that co-hosts free public events."),
        cpacs: local("Atlanta BeltLine directory · Center for Pan Asian Community Services", "https://beltline.org/live/resident-support/empowerment-providers/center-for-pan-asian-community-services-inc/", "CPACS offers advocacy, counseling, legal and immigration, senior and social services and community education."),
        library: local("Gwinnett County Public Library · Meeting rooms", "https://gwinnettlibrary.com/meetingrooms/", "Rooms require a library card; read the separate Meeting/Community Rooms Policy for eligibility before booking."),
        lilburn: local("City of Lilburn · City Hall meeting room rules (2017)", "https://www.cityoflilburn.com/DocumentCenter/View/4427/Policy-and-Procedures-for-City-Hall-Meeting-Room-Rental", "Example venue rule: for-profit sales seminars and solicitation are not allowed. Every venue sets its own rules."),
        festival: local("Discover Atlanta · 2026 Korean Festival in Atlanta (Sept. 20, 2026)", "https://discoveratlanta.com/event/detail/2026-korean-festival-in-atlanta/2026-09-20", "This date has passed. Use it to find the organizer and ask about next year’s participation rules.")
    };

    const more = {
        cfr: off("United States", "eCFR · 24 CFR Part 100 (includes § 100.75 on discriminatory ads and statements)", "https://www.ecfr.gov/current/title-24/subtitle-B/chapter-I/part-100", "The federal regulation describing discriminatory housing practices, including advertisements, statements and notices."),
        settlement: off("United States (NAR members and MLS participants)", "NAR · What the settlement means for buyers and sellers", "https://www.nar.realtor/the-facts/what-the-nar-settlement-means-for-home-buyers-and-sellers", "Since August 17, 2024, offers of compensation are no longer shown on REALTOR® MLSs, and buyers sign a written agreement before touring with an MLS participant."),
        consulate: local("Consulate General of Korea in Atlanta · Mobile consular services", "https://www.mofa.go.kr/us-atlanta-en/brd/m_24389/view.do?seq=33", "Notice dated Aug. 11, 2026: monthly consular services at the Korean American Association building in Norcross. It shows where the community gathers; it is not a place to solicit."),
        kagaa: local("Korean Association of the Greater Atlanta Area · Events", "https://www.kagaai.org/events", "Lists recent community events in Norcross (checked Dec. 6, 2026). Ask the association directly about future dates and participation rules."),
        bpOpen: src("Practitioner account", "Individual experience", "BiggerPockets · A newer agent’s open house routine", "https://www.biggerpockets.com/posts/1350773", "A newer agent reports holding 2–3 open houses a week to meet buyers, and suggests asking office agents with listings. One person’s experience; the site blocks automated checks, so it was confirmed through search results."),
        bpFirst: src("Practitioner account", "Individual experience", "BiggerPockets · How long until a new agent’s first deal?", "https://www.biggerpockets.com/forums/21/topics/798564-new-real-estate-agent-closing-deal", "The most popular reply says most new agents the writer met took at least 3–6 months to close a first deal. An anecdote, not data."),
        inman: src("Practitioner account", "Individual experience", "Inman · How one new agent built a business on open houses (2019)", "https://inman.com/2019/12/24/how-this-newbie-closed-30-deals-annually-in-first-2-years", "Profiles one agent whose savings ran low before his first deals and who built his early business on regular open houses with active follow-up. An exceptional result, not typical."),
        mega: src("Practitioner account", "Individual experience", "Reddit · r/realtors New Agent Megathread", "https://www.reddit.com/r/realtors/comments/6k5y3w/new_agent_megathread/", "A long-running collection of new-agent discussions, including requests for safety tips. Useful for perspective, not rules. Confirmed through a public mirror; Reddit blocks automated checks.")
    };
    const G = window.guides;
    const add = (title, list) => { const g = G.find(x => x.title === title); if (g) g.sources.push(...list); };
    add("Set up with your broker", [ga.grec, ga.postLicense, ga.adRule, ga.adNews, ga.brreta, fed.coe]);
    add("Find your first real estate clients", [fed.safety, more.bpOpen, more.mega, fed.referralData]);
    add("Plan your first 90 days", [more.bpFirst]);
    add("Work backward from $100,000", [more.bpFirst]);
    add("Host your first open house", [fed.safety, more.bpOpen, more.inman]);
    add("Follow up after a conversation", [fed.dnc]);
    add("Run a first buyer meeting", [ga.defs, ga.duties10, ga.gar2024, ga.exclusive, more.settlement, ga.dream, fed.counselor]);
    add("Build a fair home search", [fed.fha, fed.ads, more.cfr]);
    add("Prepare an offer with your broker", [ga.gar2026, ga.earnest, ga.trust]);
    add("Prepare a seller pricing meeting", [ga.exclusive, ga.duties10]);
    add("Turn a signed contract into deadlines", [ga.earnest, ga.trust, ga.inspectors]);
    add("Walk a buyer through closing week", [ga.attorney, fed.scams]);
    add("Meet clients who prefer Korean", [fed.language, fed.ads, fed.counselor, atl.emory, more.kagaa, more.consulate, atl.kac, atl.cpacs, atl.library, atl.lilburn, atl.festival]);

    // Broker-review list added to the existing setup guide.
    const setup = G.find(x => x.title === "Set up with your broker");
    if (setup) setup.steps.push(
        "Write down what always goes to your broker before you act: every advertisement or social post about property or your services, any contract or amendment you draft, earnest money you receive, disclosures, a client asking for legal or tax advice, a possible dual-agency situation, and any complaint or dispute. In Georgia, the Commission’s rules put advertising under the broker’s supervision and in the firm’s name.",
        "If you are licensed in Georgia, check when your 25-hour post-license course is due and put that date on your calendar today."
    );
    // Korean guide: a bilingual session that respects venue and permission rules.
    const korean = G.find(x => x.title === "Meet clients who prefer Korean");
    if (korean) korean.steps.splice(2, 0,
        "If the organizer welcomes a session, propose an education-first agenda: the steps of buying, what a Loan Estimate shows, and how to avoid closing-wire scams. Invite a HUD-approved housing counselor (search by ZIP on the CFPB tool and check the language column) so attendees hear from someone who isn’t selling. Read the venue’s rules first; many public rooms forbid sales or solicitation. Have your broker approve the flyer, which must show your firm’s name and phone."
    );

    G.push({
        title: "Reach people online the way your broker allows",
        category: "Finding clients",
        summary: "Post useful information under your firm’s name, follow calling and email rules, and measure what works.",
        evidence: "Rules come from the Georgia Real Estate Commission, the FTC, HUD and NAR. Georgia rules apply to Georgia licensees; ask your broker about other states. The weekly routine is our suggestion.",
        steps: [
            "Ask your broker for the written social media and advertising policy. Ask which accounts you may use, what must appear on each post, and how approval works. Many offices require approval before anything is posted.",
            "Set up a profile that names your brokerage and its phone number. Post only information you can support, such as a homebuying checklist or a link to an official guide, and show your firm’s name as the rules require.",
            "Never advertise a specific property without the owner’s written permission and your broker’s approval. If the listing belongs to another firm, say so.",
            "Write ads about the home and your services, never about who should live there. If you place a Korean-language post, keep the same offer available in English through your usual channels.",
            "Before you cold call anyone, follow your firm’s Do Not Call policy. Check the National Do Not Call Registry, and don’t call FSBO or expired-listing owners on it to ask for the listing. Text only people who agreed to receive texts.",
            "Send marketing email only with a truthful subject, your firm’s postal address and a working way to opt out. Honor every opt-out.",
            "Each Friday, count posts, replies, conversations and appointments for each channel. After six weeks, keep the channel that produced conversations and drop the one that didn’t."
        ],
        sources: [ga.adRule, ga.adNews, fed.dnc, {
            title: "FTC · CAN-SPAM Act compliance guide", url: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
            kind: "Official guidance", juris: "United States", checked, note: "Commercial email needs accurate headers and subject lines, a valid postal address and a clear opt-out."
        }, fed.ads, fed.language, fed.coe]
    });
})();
