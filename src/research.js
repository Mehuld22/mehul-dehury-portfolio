/**
 * The research thread for each case study: questions → answers → a journey → the tension → pain points
 * → principles → a check against the goals → what changes for each person.
 * Everything here restates facts already in caseStudies.js; nothing is measured that isn't marked there.
 * In `principles.items`, `from` lists the pain points (p1…) and insights (i1…) each principle answers.
 */
export const research = {
  woodpickers: {
    answers: {
      heading: 'four questions, answered',
      sub: 'what the survey said back, in one line each.',
      items: [
        { q: 'would people buy wood on a phone?', a: 'yes — 85% would rather use an app than the traditional way.', source: 'survey' },
        { q: 'what makes them pick one source over another?', a: 'convenience first (78%), then variety (60%) and pricing (45%).', source: 'survey' },
        { q: 'how much do security, contact and tracking matter?', a: 'a lot: 88% rate security very important, 76% tracking and 70% reaching the seller.', source: 'survey' },
        { q: 'does visual consistency build confidence?', a: 'yes, for 85% of the people asked.', source: 'survey' },
      ],
      sources: [{ title: 'user survey', body: '30 stakeholders in six groups, from diy homeowners to architects.' }],
      limits: 'thirty people told us what they prefer, not what they do — and the sample is too small to separate professional from diy needs.',
    },
    journeyMap: {
      heading: 'one table, six hurdles',
      sub: 'the weekend maker buying wood today.',
      persona: 'the weekend maker',
      scenario: 'wants to build one good piece without overpaying, and doesn’t know grades or quantities.',
      phases: [
        { mood: 3, doing: 'asks around and visits yards.', opening: 'browse every species in one place.' },
        { mood: 2, doing: 'picks between grades nobody explains.', opening: 'show properties as icons.' },
        { mood: 2, doing: 'works out cubic feet by hand.', opening: 'enter a size, see the cost.' },
        { mood: 1, doing: 'bargains without a reference price.', opening: 'publish the price per cubic foot.' },
        { mood: 2, doing: 'finds a separate delivery deal.', opening: 'make delivery part of the order.' },
        { mood: 1, doing: 'pays, then calls for news.', opening: 'a five-stage order timeline.' },
      ],
      takeaway: 'the two lowest points are about not knowing: the real price, and where the order is.',
    },
    tension: {
      heading: 'simple for a first-timer, exact for a professional',
      body: 'a weekend maker needs the wood explained. a site lead or an architect needs the right quantity and spec, quickly. too much help slows one down; too little loses the other.',
      left: { title: 'guidance', body: 'plain words, icons and a price that works itself out.', who: 'the weekend maker' },
      right: { title: 'precision', body: 'exact sizes, grades and treatments, and fast re-orders.', who: 'the site lead · the specifier' },
      answer: 'one six-step flow',
      resolve: 'both take the same path. the calculator guides the first-timer, and the same fields give the professional an exact cut.',
    },
    pains: {
      heading: 'three problems worth solving',
      sub: 'the hurdles that kept coming back across the journey and the survey.',
      items: [
        { title: 'no price to trust', body: 'no published rates, and cubic-foot maths that leads to over- or under-ordering.' },
        { title: 'no help choosing', body: 'grades and treatments are rarely explained, so buyers guess.' },
        { title: 'silence after paying', body: 'no updates, only phone calls — and 76% call tracking very important.' },
      ],
    },
    principles: {
      heading: 'four principles, each with a reason',
      sub: 'every principle answers a pain point or a finding.',
      insights: [
        { title: '88% rate security as very important' },
        { title: '85% say a consistent look builds confidence' },
      ],
      items: [
        { title: 'predictability', from: ['p1', 'i1'], body: 'the price is visible from the species list, updates with the size, and is confirmed before paying.' },
        { title: 'usability', from: ['p2'], body: 'one decision at a time, large swatches, and properties as icons.' },
        { title: 'responsiveness', from: ['p3'], body: 'the order keeps talking: a five-stage timeline and a contact link.' },
        { title: 'consistency', from: ['i2'], body: 'one palette, one type system and one component library.' },
      ],
    },
    coverage: {
      heading: 'every goal, checked',
      sub: 'the five goals from the brief, and where the design answers them.',
      ask: 'the goal',
      items: [
        { ask: 'addressing inefficiencies', answer: 'finding, pricing and delivery sit in one six-step flow.', key: 'flow' },
        { ask: 'direct delivery', answer: 'delivery is part of the order, with a five-stage timeline to the door.', key: 'screens' },
        { ask: 'transparency & reliability', answer: 'price per cubic foot up front and a live total. supplier profiles are still to come.', key: 'screens', open: true },
        { ask: 'customisation', answer: 'species, then an exact size, in the configure step.', key: 'flow' },
        { ask: 'customer satisfaction', answer: 'designed for, not proven — the flow still needs a usability test.', key: 'reflection', open: true },
      ],
    },
    impact: {
      heading: 'what changes for each buyer',
      sub: 'what the design sets out to change. it hasn’t been measured.',
      items: [
        { who: 'the weekend maker', from: 'guessing at grades and bargaining blind.', to: 'reads the properties and sees the cost before paying.' },
        { who: 'the site lead', from: 'chasing deliveries and re-ordering by phone.', to: 'checks a timeline and re-orders in one tap.' },
        { who: 'the specifier', from: 'can’t picture the wood in a finished space.', to: 'sees it in context and keeps a shortlist.' },
      ],
    },
  },

  'premium-ullu': {
    answers: {
      heading: 'four questions, answered',
      sub: 'what the surveys, interviews and desk research said back.',
      items: [
        { q: 'what do people believe about hemp, and why?', a: 'many take it for marijuana, and there is no plain source on the law to correct them.', source: 'surveys & interviews' },
        { q: 'who is curious, and what stops them?', a: 'four segments, from stressed youngsters to older people. legal doubt and not knowing the dose stop them.', source: 'surveys & interviews' },
        { q: 'what would make them trust a product enough to try it?', a: 'proof they can check: thc levels, a lab report and a clear legal answer.', source: 'interviews & law' },
        { q: 'can a brand feel premium and essential at once?', a: 'our answer is the brand itself: a vintage look in a minimal layout. it still needs testing with buyers.', source: 'design', open: true },
      ],
      sources: [
        { title: 'surveys & interviews', body: 'beliefs about hemp, and what holds people back.' },
        { title: 'the law', body: 'the ndps act, state farming rules and fssai approvals, 1985 to today.' },
        { title: 'segment research', body: 'secondary figures on anxiety, depression and arthritis.' },
      ],
      limits: 'the segment figures are secondary, and the presentation doesn’t name the original study. nobody sceptical has tested the site yet.',
    },
    journeyMap: {
      heading: 'from curious to unsure',
      sub: 'a curious student trying to buy cbd today.',
      persona: 'the curious student',
      scenario: 'wants to try cbd for exam stress, cheaply and safely, and worries what family will say.',
      phases: [
        { mood: 3, doing: 'hears cbd might help.', opening: 'separate hemp from marijuana at once.' },
        { mood: 1, doing: 'looks for a straight legal answer.', opening: 'an “is it legal?” guide in the header.' },
        { mood: 2, doing: 'scrolls through social sellers.', opening: 'show who grows it and who tests it.' },
        { mood: 2, doing: 'compares milligrams and spectrums.', opening: 'shop by need, or take a quiz.' },
        { mood: 1, doing: 'checks the label for proof.', opening: 'a lab report on every product.' },
        { mood: 2, doing: 'guesses a first dose.', opening: 'a “start low, go slow” ladder.' },
      ],
      takeaway: 'the lowest points aren’t about price. they’re the two moments a buyer needs proof and finds none.',
    },
    tension: {
      heading: 'as warm as a lifestyle brand, as careful as a pharmacy',
      body: 'hemp has to feel like an everyday essential to win people over. it also needs age checks, honest labels and no overstated claims. lean too far one way and it looks careless; too far the other and it looks like medicine.',
      left: { title: 'warmth', body: 'an inviting, everyday product that looks good on a shelf.', who: 'youngsters · glam users' },
      right: { title: 'care', body: 'proof, age checks and plain disclaimers.', who: 'caregivers · older people' },
      answer: 'learn first, then buy',
      resolve: 'the checks become part of the welcome: a friendly age gate, myths answered up front, and the proof beside the product.',
    },
    pains: {
      heading: 'three doubts that stop the sale',
      sub: 'each one blocks the sale before price does.',
      items: [
        { title: 'is it even legal?', body: 'no plain source on the law, so people assume it isn’t.' },
        { title: 'what’s in the bottle?', body: 'labels rarely show thc levels or lab results, so nothing can be checked.' },
        { title: 'how much do i take?', body: 'dosing is guesswork, and a bad first dose loses the customer.' },
      ],
    },
    principles: {
      heading: 'four principles, each with a reason',
      sub: 'every principle answers a doubt or a finding.',
      insights: [
        { title: 'many people confuse hemp with marijuana' },
        { title: 'people shop for an outcome, not a category' },
      ],
      items: [
        { title: 'answer before selling', from: ['p1', 'i1'], body: 'myth vs fact on the home page, with hemp 101 and the legal guide in the header.' },
        { title: 'proof on every product', from: ['p2'], body: 'thc and cbd on every card, and a certificate for every batch.' },
        { title: 'guide the first dose', from: ['p3'], body: 'a dosage ladder on the product page, then optional reminders.' },
        { title: 'start from the need', from: ['i2'], body: 'sleep, stress, pain or nutrition first. the format comes later.' },
      ],
    },
    coverage: {
      heading: 'every goal, checked',
      sub: 'three opportunities and two ground rules, and where the site answers them.',
      ask: 'the goal',
      items: [
        { ask: 'dispel myths regarding hemp', answer: 'myth vs fact on home, hemp 101 and a journal.', key: 'ia' },
        { ask: 'make hemp an essential', answer: 'shop by everyday need, then refills you can pause.', key: 'flow' },
        { ask: 'a hassle-free access cycle', answer: 'four journeys, from a first visit to a one-tap refill.', key: 'userFlows' },
        { ask: 'a brand people can trust', answer: 'the trust layer is on every page. whether it changes a sceptic’s mind is untested.', key: 'ia', open: true },
        { ask: 'responsible by design', answer: 'an 18+ gate and clear claims are in. a lawyer and a pharmacologist still need to review the advice.', key: 'reflection', open: true },
      ],
    },
    impact: {
      heading: 'what changes for each buyer',
      sub: 'what the design sets out to change. it hasn’t been measured.',
      items: [
        { who: 'the eco-conscious professional', from: 'no credible information and sellers that feel unreliable.', to: 'reads the law and the lab report, then subscribes.' },
        { who: 'the curious student', from: 'unsure where to start, and worried about family.', to: 'takes a quiz, starts low and gets a plain box.' },
        { who: 'the caregiver', from: 'a parent who refuses anything “cannabis”.', to: 'shares myth vs fact and a certificate.' },
      ],
    },
  },

  'nyay-setu': {
    answers: {
      heading: 'four questions, answered',
      sub: 'what the families, the lawyers and the app itself told us.',
      items: [
        { q: 'where do first-time families get lost?', a: 'at every stage, starting with the building: 128 courtrooms in three blocks. all five families made wasted trips to tihar.', source: 'interviews & visits' },
        { q: 'what do they need explained?', a: 'papers and status codes. one bail order takes a lawyer 10–20 minutes, and no family could explain “senp”.', source: 'interviews' },
        { q: 'does the official app help, or add confusion?', a: 'it adds to it. we rated six problems; the worst asks for the location again on every screen.', source: 'heuristic review' },
        { q: 'can the first step be obvious to someone who reads no english?', a: 'in the walkthrough, yes: language is asked first, in her own script. it still needs testing with real families.', source: 'walkthrough', open: true },
      ],
      sources: [
        { title: 'interviews', body: 'five families of undertrials and three dlsa lawyers at saket.' },
        { title: 'visits', body: 'the saket court complex and a prison.' },
        { title: 'desk research', body: 'the india justice report 2025 and tihar’s headcount.' },
        { title: 'expert review', body: 'ecourts ios v4.1.2 against nielsen’s heuristics.' },
      ],
      limits: 'five families and three lawyers around one court complex. the walkthrough is an expert review through a persona, not a user test.',
    },
    journeyMap: {
      heading: 'savitri, from arrest to verdict',
      sub: 'the six stages through one person’s eyes.',
      persona: 'savitri devi, 42',
      scenario: 'wants to follow her husband’s case and visit him without losing a day’s wage. reads no english.',
      phases: [
        { mood: 1, doing: 'looks for anyone who can say what’s next.', opening: 'free legal aid, one tap away.' },
        { mood: 2, doing: 'searches three blocks for the room.', opening: 'block and room with the case.' },
        { mood: 1, doing: 'makes trips to tihar that come to nothing.', opening: 'visit days and a checklist.' },
        { mood: 2, doing: 'waits for a lawyer to explain the order.', opening: 'a plain guide to each paper.' },
        { mood: 2, doing: 'calls the lawyer every week.', opening: 'the next date first, status decoded.' },
        { mood: 2, doing: 'keeps coming back after adjournments.', opening: 'reminders, and what comes after.' },
      ],
      takeaway: 'the line never climbs. her lowest points are the arrest and the wasted trips — moments when nobody tells her what to do next.',
    },
    tension: {
      heading: 'exact enough for the court, plain enough for a family',
      body: 'a court record has to be precise, so it speaks in codes and legal terms. a family needs to know when, where and what to do. simplify too far and it stops being accurate; leave it alone and it means nothing.',
      left: { title: 'the court’s words', body: 'case numbers, status codes and orders.', who: 'lawyers · court staff' },
      right: { title: 'the family’s words', body: 'when, where, and what happens next.', who: 'savitri · irfan' },
      answer: 'the meaning beside the term',
      resolve: 'the record stays official. plain help sits beside every term, in six languages, and the next date comes first.',
    },
    pains: {
      heading: 'three problems worth solving',
      sub: 'where the fieldwork and the app review met.',
      items: [
        { title: 'no clear first step', body: 'nobody explains what’s next, and the app puts everything on one flat page.' },
        { title: 'written for lawyers', body: 'orders, search types and status codes come with no explanation.' },
        { title: 'asked again and again', body: 'the app wants the location on every screen, and four fields for a cause list.' },
      ],
    },
    principles: {
      heading: 'four principles, each with a reason',
      sub: 'every principle answers a pain point or something a family told us.',
      insights: [
        { title: '0 of 5 families could explain “senp”' },
        { title: '5 of 5 made wasted trips to tihar' },
      ],
      items: [
        { title: 'one clear start', from: ['p1'], body: 'find your case first, explained in one line.' },
        { title: 'plain language', from: ['p2', 'i1'], body: 'everyday words before legal ones, in six languages.' },
        { title: 'choose once', from: ['p3'], body: 'the court is picked once and remembered.' },
        { title: 'show status', from: ['i2'], body: 'the next date, the room and the visit days, before she travels.' },
      ],
    },
    coverage: {
      heading: 'every stage, checked',
      sub: 'the six stages where families were left guessing, and where the design answers them.',
      ask: 'the stage',
      items: [
        { ask: 'arrest', answer: 'free legal aid (15100) sits on the home screen.', key: 'ia' },
        { ask: 'remand', answer: 'the date, block and room appear with the case.', key: 'compare' },
        { ask: 'custody', answer: 'tihar visit days sit with the saved case.', key: 'compare' },
        { ask: 'bail', answer: 'guides to your papers, under help.', key: 'ia' },
        { ask: 'hearing', answer: 'status in plain words, and a today tab for the cause list.', key: 'walkthrough' },
        { ask: 'verdict', answer: 'mapped as a user flow. adjournments themselves are beyond an app.', key: 'userFlows', open: true },
      ],
    },
    impact: {
      heading: 'what changes for each person',
      sub: 'what the design sets out to change. it hasn’t been measured with families.',
      items: [
        { who: 'savitri devi', from: 'an english slip she can’t read and a trip that may be wasted.', to: 'hears it in hindi, and knows the date and room before she leaves.' },
        { who: 'mohammed irfan', from: 'an app that doesn’t show it has other languages.', to: 'picks urdu first, and the case updates itself.' },
        { who: 'legal aid lawyers', from: '10–20 minutes explaining each bail order.', to: 'a guide they can share on whatsapp.' },
      ],
    },
  },
  'better-place': {
    answers: {
      heading: 'four questions, answered',
      sub: 'what the survey, the interviews and the ngo research said back.',
      items: [
        { q: 'how did volunteers find their opportunity, and through what medium?', a: 'often through people: 1 in 4 found theirs through friends — yet 10 of 11 would look online.', source: 'survey' },
        { q: 'what problems did they face while searching?', a: '8 of 10 had trouble with search engines, 5 with volunteer websites and 4 with social media.', source: 'survey' },
        { q: 'why do people volunteer?', a: 'values, understanding, satisfaction and social recognition — and career, time and rewards.', source: 'interviews' },
        { q: 'what stops the rest from volunteering?', a: 'lack of time, cost and needing experience; unclear roles, paperwork, no feedback and no trust.', source: 'interviews' },
      ],
      sources: [
        { title: 'survey', body: '11 people: 4 who have volunteered, 7 who left or never started.' },
        { title: 'interviews & task analysis', body: 'with the people who agreed to share their experience.' },
        { title: 'ngo research', body: 'how ngos work, and what ngo darpan, goonj and donate my time offer.' },
      ],
      limits: 'eleven people over three days — enough to find the pain points, not to size them. nothing has been tested with users yet.',
    },
    journeyMap: {
      heading: 'one weekend, six hurdles',
      sub: 'a first-time volunteer trying to help today.',
      persona: 'the first-time volunteer',
      scenario: 'wants to give time to a cause, has never volunteered, and doesn’t know where to start.',
      phases: [
        { mood: 2, doing: 'hears about a drive from a friend.', opening: 'recommendations based on your likes.' },
        { mood: 1, doing: 'searches and gets lost in the results.', opening: 'ngos listed by level, near you or anywhere.' },
        { mood: 2, doing: 'scrolls long pages full of links.', opening: 'the same page layout for every ngo.' },
        { mood: 1, doing: 'fills in a long form, again.', opening: 'one-time registration, minimum steps.' },
        { mood: 3, doing: 'shows up, unsure who else is coming.', opening: 'see the ngo, other volunteers and how many signed up.' },
        { mood: 1, doing: 'hears nothing afterwards.', opening: 'a thank-you, a reward and a monthly goal.' },
      ],
      takeaway: 'the lowest points are searching, registering and the silence afterwards — all three are things an app can fix.',
    },
    tension: {
      heading: 'everything the ngo wants to say, nothing the volunteer has to dig for',
      body: 'an ngo wants reach, commitment and room to explain its cause. a volunteer wants precise information and the fewest steps. give the ngo free rein and pages turn into walls of text; strip it back and people can’t tell what they’re signing up for.',
      left: { title: 'the ngo’s story', body: 'its cause, its work and the people it needs.', who: 'ngos · abhinav' },
      right: { title: 'the volunteer’s time', body: 'what, where, when, and one registration.', who: 'group a · group b' },
      answer: 'one uniform ngo page',
      resolve: 'every ngo fills the same structure — highlights, roles, location, dates, schedule, accommodation and fees — and a personalised message carries the rest.',
    },
    pains: {
      heading: 'three problems worth solving',
      sub: 'from the five pain points the research turned up.',
      items: [
        { title: 'unaware', body: 'people are confused and unaware about opportunities around them.' },
        { title: 'information overload', body: 'long descriptions, poor interfaces and many steps to register on every website.' },
        { title: 'lack of motivation', body: 'people don’t get the driving force to sign up for a volunteer role.' },
      ],
    },
    principles: {
      heading: 'four principles, each with a reason',
      sub: 'the design direction, traced back to the pain points and findings.',
      insights: [{ title: '8 of 10 had trouble with search engine results' }, { title: '1 in 4 found their opportunity through friends' }],
      items: [
        { title: 'listed by level', from: ['p1', 'i1'], body: 'ngos by level, with updates on availability, type and how many volunteers are needed.' },
        { title: 'one page, one structure', from: ['p2'], body: 'the same information architecture for every ngo, precise information and one-time registration.' },
        { title: 'a reason to return', from: ['p3'], body: 'rewards, monthly goals and a personalised message from the ngo.' },
        { title: 'volunteer together', from: ['i2'], body: 'connect with friends, see their progress and share on social media.' },
      ],
    },
    coverage: {
      heading: 'every goal, checked',
      sub: 'the four goals from the brief, and where the design answers them.',
      ask: 'the goal',
      items: [
        { ask: 'discover causes', answer: 'recommendations sorted by level, and location on every ngo page.', key: 'flowMap' },
        { ask: 'understand the opportunity', answer: 'one ngo page layout: highlights, roles, location, dates, schedule, accommodation and fees.', key: 'flowMap' },
        { ask: 'register easily', answer: 'one-time registration; saved ngos become permanent enrolments, with dates in a calendar.', key: 'wireframes' },
        { ask: 'encourage participation', answer: 'rewards, monthly goals and friends are designed in. whether they raise participation is untested.', key: 'storyboard', open: true },
      ],
    },
    impact: {
      heading: 'what changes for each person',
      sub: 'what the design sets out to change. it hasn’t been measured.',
      items: [
        { who: 'the first-time volunteer', from: 'doesn’t know where to start, and gives up at the form.', to: 'finds a cause through recommendations and signs up once.' },
        { who: 'the regular volunteer', from: 'finds the next opportunity through friends or a search engine.', to: 'gets recommendations, and volunteers alongside friends.' },
        { who: 'the ngo', from: 'slow reach, and hard to convince people.', to: 'a clear page, and a personalised message to every volunteer.' },
      ],
    },
  },
}
