// Long-form case study content. Survey numbers come straight from the original
// Woodpicker's case study (Behance, 2023); the surrounding analysis expands on them.

export const woodpickers = {
  slug: 'woodpickers',
  title: 'woodpicker’s',
  tagline: 'handpicked for you',
  intro:
    'a mobile app that lets anyone buy wood the way they need it — the right species, cut to their dimensions, priced up front and delivered to the door in six straightforward steps.',
  tint: '#c0793a',
  brand: '#551e19',
  hero: ['wp-welcome.png', 'wp-product.png', 'wp-status.png'],
  meta: [
    { label: 'role', value: 'ux research & ui design' },
    { label: 'type', value: 'conceptual e-commerce app' },
    { label: 'platform', value: 'android & ios' },
    { label: 'tools', value: 'figma, photoshop' },
    { label: 'year', value: '2023 · redesigned 2026' },
  ],
  links: {
    behance: 'https://www.behance.net/gallery/167189649/Woodpickers-User-Interface-Project',
    figma: 'https://www.figma.com/design/yL7m0RCJEz8L1aLTxqzJO0/Woodpicker-s-Design-File?node-id=0-1&t=lHcPXG5EOyznj7rV-1',
  },

  overview: {
    heading: 'buying wood shouldn’t need a middleman',
    body: [
      'Woodpicker’s is a conceptual user interface project for an e-commerce app aimed at people who want affordable, made-to-measure wood for furniture and installations at home.',
      'The project was led by research: before drawing a single screen, a survey of 30 stakeholders mapped how people buy wood today, what they distrust about it, and what an app would have to get right to earn the order. Every screen that followed traces back to one of those findings, built on four interface principles — consistency, predictability, responsiveness and usability — with auto layout keeping the system adaptive.',
    ],
  },

  problem: {
    heading: 'the timber yard problem',
    sub: 'traditional wood procurement is slow, opaque and built around intermediaries. mapping the journey shows where it breaks.',
    journey: [
      { step: 'find a supplier', pain: 'word of mouth and repeated yard visits; no single place to compare species or stock.' },
      { step: 'pick the wood', pain: 'grades and treatments are explained verbally, if at all — buyers guess at durability.' },
      { step: 'work out quantity', pain: 'converting a project into cubic feet is error-prone, so people over- or under-order.' },
      { step: 'negotiate price', pain: 'no published rates; the final price depends on who is asking and how hard they bargain.' },
      { step: 'arrange transport', pain: 'delivery is a separate deal with a separate party, and a separate delay.' },
      { step: 'wait & chase', pain: 'no visibility once paid — status comes from phone calls, not updates.' },
    ],
  },

  goals: {
    heading: 'what the product had to fix',
    items: [
      { title: 'addressing inefficiencies', body: 'collapse finding suppliers, negotiating prices and managing logistics into one guided flow.' },
      { title: 'direct delivery', body: 'ship straight to the doorstep and remove the intermediaries between buyer and supplier.' },
      { title: 'transparency & reliability', body: 'connect customers to trusted suppliers with visible pricing and sourcing.' },
      { title: 'customisation', body: 'let users specify species, grade, dimensions and treatment to match the project.' },
      { title: 'customer satisfaction', body: 'make the whole purchase feel convenient, efficient and trustworthy end to end.' },
    ],
  },

  method: {
    heading: 'research approach',
    body: 'a structured survey was run with 30 stakeholders spread across the people who buy, specify, sell and work with wood. it was designed to answer four questions:',
    questions: [
      'would people actually move this purchase onto a phone?',
      'what drives the decision to buy wood from one source over another?',
      'how much do trust signals — security, communication, order tracking — matter?',
      'does visual consistency affect confidence in a shopping app?',
    ],
    stats: [
      { value: 30, label: 'stakeholders surveyed' },
      { value: 6, label: 'user groups' },
      { value: 8, label: 'questions charted' },
    ],
  },

  stakeholders: {
    heading: 'six groups, one spectrum',
    sub: 'the survey spanned everyone from first-time diy buyers to the people who specify wood for a living. each group needed something different from the app.',
    groups: [
      { name: 'homeowners & diy enthusiasts', need: 'plain-language guidance on which wood suits the job, and a price they can see before committing.' },
      { name: 'construction professionals', need: 'accurate quantities, dependable delivery dates and fast re-ordering for the next site.' },
      { name: 'woodworking hobbyists', need: 'species detail — durability, strength, pest resistance — and small custom cuts.' },
      { name: 'retailers & suppliers', need: 'a direct channel to buyers with clear orders and fewer back-and-forth calls.' },
      { name: 'interior designers', need: 'to see the finish in context and save options to share with clients.' },
      { name: 'architects', need: 'specification-level information and confidence that the delivered material matches it.' },
    ],
  },

  survey: {
    heading: 'what the survey said',
    sub: 'eight questions on preferences, behaviours and expectations around buying wood and furniture materials.',
    charts: [
      { title: 'purchase preference', data: [{ label: 'mobile app', value: 85 }, { label: 'traditional method', value: 15 }] },
      {
        title: 'deciding factor when buying wood',
        data: [
          { label: 'convenience', value: 33.5 },
          { label: 'variety of options', value: 25.8 },
          { label: 'speed of purchase', value: 21.5 },
          { label: 'competitive pricing', value: 19.3 },
        ],
      },
      { title: 'security', data: [{ label: 'very important', value: 88 }, { label: 'somewhat', value: 10 }, { label: 'not important', value: 2 }] },
      { title: 'consistent visual style', data: [{ label: 'yes', value: 85 }, { label: 'no', value: 15 }] },
      { title: 'order management', data: [{ label: 'very important', value: 76 }, { label: 'somewhat', value: 18 }, { label: 'not important', value: 6 }] },
      { title: 'direct communication', data: [{ label: 'very important', value: 70 }, { label: 'somewhat', value: 25 }, { label: 'not important', value: 5 }] },
    ],
  },

  insights: {
    heading: 'from findings to decisions',
    sub: 'each finding became a design requirement, and each requirement has a home in the final flow.',
    rows: [
      {
        stat: '85%',
        finding: 'prefer a mobile app over traditional buying',
        meaning: 'the demand is there — the job is to make the app feel as certain as a yard visit.',
        decision: 'mobile-first, native flow; no desktop compromise.',
      },
      {
        stat: '88%',
        finding: 'rate security as very important',
        meaning: 'trust is the gate to the first order, not an afterthought at checkout.',
        decision: 'familiar wallets and card options, an explicit confirm-and-pay step and a visible cancel route.',
      },
      {
        stat: '33.5%',
        finding: 'name convenience as the deciding factor — the top answer',
        meaning: 'every extra step or calculation the user does themselves is a reason to leave.',
        decision: 'swipe-to-browse catalogue and an in-app cost calculator that does the cubic-foot maths.',
      },
      {
        stat: '76%',
        finding: 'say order management is very important',
        meaning: 'the experience doesn’t end at payment — uncertainty after paying erodes trust fastest.',
        decision: 'a five-stage order timeline with estimated delivery, plus a my orders hub with re-order.',
      },
      {
        stat: '72%',
        finding: 'find personalised experiences very important',
        meaning: 'people buy for a specific project, not from a generic catalogue.',
        decision: 'custom dimensions, saved favourites and a wishlist tied to the profile.',
      },
      {
        stat: '70%',
        finding: 'want direct communication with the seller',
        meaning: 'buyers need a human fallback when something goes wrong.',
        decision: 'a persistent “trouble with order? contact us” on order status.',
      },
      {
        stat: '85%',
        finding: 'prefer a consistent visual style',
        meaning: 'visual consistency reads as reliability in a high-value purchase.',
        decision: 'a warm walnut-and-oak palette, one paired type system and a shared component library across every screen.',
      },
    ],
  },

  archetypes: {
    heading: 'who we designed for',
    sub: 'three archetypes synthesised from the six survey groups, used to pressure-test the flow.',
    items: [
      {
        name: 'the weekend maker',
        from: 'homeowners, diy enthusiasts & hobbyists',
        goal: 'build one piece of furniture well, without being overcharged.',
        friction: 'doesn’t know grades or how much wood to order.',
        answer: 'wood properties as icons, and a calculator that turns dimensions into a price.',
      },
      {
        name: 'the site lead',
        from: 'construction professionals & suppliers',
        goal: 'get the right quantity on site on the day it’s needed.',
        friction: 'chasing deliveries and re-placing the same orders by phone.',
        answer: 'order status timeline, estimated delivery and one-tap re-order.',
      },
      {
        name: 'the specifier',
        from: 'interior designers & architects',
        goal: 'match material to a design intent and a client’s expectations.',
        friction: 'can’t see how a species looks in a finished space.',
        answer: 'in-context product imagery and favourites to shortlist options.',
      },
    ],
  },

  whyApp: {
    heading: 'why an app?',
    pillars: ['user convenience', 'secure transactions', 'accessibility', 'personalisation'],
    body: 'the overwhelming preference for mobile, combined with the need for personalised, intuitive, secure and well-managed experiences, made a focused mobile app the clear choice over a website or marketplace listing.',
  },

  flow: {
    heading: 'six steps to the doorstep',
    sub: 'the research collapsed into a single, linear purchase flow — with order management wrapped around it.',
    steps: [
      { title: 'log in', body: 'one-tap sign in with google opens the hub every journey starts from.' },
      { title: 'choose your wood', body: 'swipe through wood categories as large, tactile swatches.' },
      { title: 'refine the type', body: 'narrow a category to a specific species — american or european beech, for example.' },
      { title: 'configure & price', body: 'see properties at a glance, enter length, width and height, and get the cost calculated instantly.' },
      { title: 'review & pay', body: 'confirm the order summary and address, then pay by wallet or card — or cancel cleanly.' },
      { title: 'track delivery', body: 'follow the order from confirmed to delivered, with an estimated date and a contact route.' },
    ],
  },

  system: {
    heading: 'design specification',
    sub: 'the 2026 redesign rebuilt the ui on a small token-based system, so every screen behaves the same way.',
    font: {
      name: 'Satoshi',
      family: "'Satoshi', system-ui, sans-serif",
      note: 'a clean geometric sans for every ui label and paragraph, paired with fraunces for display headings and prices.',
    },
    scale: [30, 24, 17, 15, 12],
    weights: [
      { label: 'regular', weight: 400 },
      { label: 'medium', weight: 500 },
      { label: 'bold', weight: 700 },
    ],
    colors: [
      { group: 'surface', hex: '#F6F0E8', name: 'paper' },
      { group: 'surface', hex: '#EFE5D8', name: 'sand' },
      { group: 'brand', hex: '#551E19', name: 'walnut' },
      { group: 'brand', hex: '#3A120F', name: 'walnut deep' },
      { group: 'brand', hex: '#C0793A', name: 'oak' },
      { group: 'brand', hex: '#F3E3D1', name: 'oak soft' },
      { group: 'status', hex: '#2F7D4F', name: 'success' },
      { group: 'status', hex: '#B3261E', name: 'danger' },
    ],
    principles: ['consistency', 'predictability', 'responsiveness', 'usability'],
  },

  screens: {
    heading: 'final designs',
    sub: 'redesigned in 2026 — the same research-led flow, rebuilt on the new system across 32 screens.',
    items: [
      { image: 'wp-welcome.png', title: 'welcome', body: 'a warm brand moment and one-tap google sign in, so the shop is a single step away.' },
      { image: 'wp-home.png', title: 'home', body: 'a personal greeting, search, category chips and a featured species to start every journey.' },
      { image: 'wp-variety.png', title: 'choose variety', body: 'narrow a category to a specific species, with price per cubic foot visible up front.' },
      { image: 'wp-product.png', title: 'product details', body: 'grain imagery, key properties as icons and stock status before committing to dimensions.' },
      { image: 'wp-configure.png', title: 'configure & price', body: 'steppers for length, width and height, with the cost calculated live as you adjust.' },
      { image: 'wp-payment.png', title: 'payment', body: 'familiar wallets and cards with an explicit confirm-and-pay step to build trust.' },
      { image: 'wp-confirmed.png', title: 'order confirmed', body: 'a clear moment of reassurance with the order number and estimated delivery.' },
      { image: 'wp-status.png', title: 'order status', body: 'a five-stage timeline from confirmed to delivered, with a contact route if anything goes wrong.' },
      { image: 'wp-profile.png', title: 'profile', body: 'saved home and work addresses, plus quick access to orders, favourites and the wishlist.' },
    ],
  },

  reflection: {
    heading: 'reflection & next steps',
    learned:
      'grounding every design choice in research kept the product honest: the features that made it in were the ones users asked for, and the visual system stayed small because consistency itself was a user need.',
    next: [
      { title: 'test the calculator', body: 'run moderated usability tests on the configure-and-price step, the moment most likely to cause drop-off.' },
      { title: 'widen the sample', body: '30 responses set direction; a larger, segmented survey would separate professional and diy needs.' },
      { title: 'help with quantities', body: 'explore a guided “what are you building?” mode that suggests dimensions for common projects.' },
      { title: 'supplier trust', body: 'add supplier profiles and reviews to extend transparency beyond price.' },
    ],
  },
}

// Premium Ullu: a college design-management project (hemp e-commerce brand), redesigned in 2026.
// Research facts come from the original presentation; the legal timeline is secondary research added for the redesign.
export const premiumUllu = {
  slug: 'premium-ullu',
  title: 'premium ullu',
  tagline: 'hemp, honestly',
  intro:
    'a hemp and cbd brand built to undo a nation’s worth of myths — an online store that explains the science, the dosage and the law before it ever asks for a sale.',
  tint: '#8fbf9f',
  brand: '#114027',
  tones: ['#8fbf9f', '#cfd9d4', '#3f7a57', '#b39457'],
  device: 'desktop',
  domain: 'premiumullu.in',
  cover: 'ullu-cover.png',
  hero: [],
  meta: [
    { label: 'role', value: 'research, branding & ui design' },
    { label: 'type', value: 'd2c e-commerce brand' },
    { label: 'platform', value: 'web, desktop-first' },
    { label: 'tools', value: 'figma, html & css' },
    { label: 'year', value: '2022 · redesigned 2026' },
  ],
  links: {
    figma: 'https://www.figma.com/design/Pd9zv6wajGXdsIoDtqV8Oo/Premium-Ullu?node-id=0-1&t=Wl1giNBSHBxrlBzi-1',
  },

  overview: {
    heading: 'the plant india misunderstood',
    highlight: ['misunderstood'],
    body: [
      'For a design management project we were asked to find an opportunity area, build a brand around it and work out how to make it accessible to the public. We chose hemp — a crop with deep roots in Indian food, fibre and Ayurveda, and one most people still confuse with marijuana.',
      'Premium Ullu is the result: a brand identity, a business model and an e-commerce website for hemp and CBD products. The 2026 redesign keeps the original research and brand, and rebuilds the website around the one thing the research kept pointing to — trust has to be earned before the cart, not after it.',
    ],
  },

  problem: {
    heading: 'buying hemp today is a leap of faith',
    sub: 'interviews and surveys mapped how a curious first-timer gets from hearing about cbd to using it. every step had a reason to give up.',
    journey: [
      { step: 'hear about it', pain: 'hemp is lumped in with marijuana, so the first reaction — often from family — is suspicion, not curiosity.' },
      { step: 'check if it’s legal', pain: 'no plain-language source explains the law, so people assume it’s illegal or risky to own.' },
      { step: 'find a seller', pain: 'products are scattered across social media sellers with no way to tell who is credible.' },
      { step: 'choose a product', pain: 'milligrams, spectrums and formats mean nothing to a beginner, and nobody says where to start.' },
      { step: 'trust the contents', pain: 'labels rarely show thc levels or lab results, so buyers can’t verify what they’re putting in their body.' },
      { step: 'use it well', pain: 'dosing is guesswork; a wrong first dose turns a curious buyer into a one-time buyer.' },
    ],
  },

  goals: {
    heading: 'three opportunity areas',
    items: [
      { title: 'dispel myths regarding hemp', body: 'separate hemp from marijuana clearly, everywhere it matters — before, during and after a purchase.' },
      { title: 'make hemp an essential', body: 'position hemp as an everyday product for young people, through sustainability and wellness rather than novelty.' },
      { title: 'a hassle-free access cycle', body: 'one credible place to learn, verify, buy and re-order, delivered anywhere in india.' },
      { title: 'a brand people can trust', body: 'a premium, consistent identity that feels as considered as a pharmacy and as warm as a lifestyle brand.' },
      { title: 'responsible by design', body: 'age checks, honest labels and clear disclaimers built into the flow, not hidden in the footer.' },
    ],
  },

  method: {
    heading: 'research approach',
    body: 'user surveys and in-person interviews with potential stakeholders were combined with desk research into the market and the law. the work set out to answer four questions:',
    questions: [
      'what do people believe about hemp, and where do those beliefs come from?',
      'who is already curious about hemp and cbd, and what is stopping them?',
      'what would a buyer need to see to trust a product enough to try it?',
      'how can a brand look premium and essential at the same time?',
    ],
    stats: [
      { value: 3, label: 'opportunity areas' },
      { value: 4, label: 'customer segments' },
      { value: 9, label: 'canvas blocks mapped' },
    ],
  },

  stakeholders: {
    heading: 'who the brand serves',
    sub: 'the business model canvas named four customer segments; the supply side shaped what the brand could honestly promise.',
    groups: [
      { name: 'stressed youngsters', need: 'something gentle for stress and sleep that doesn’t feel like medicine — and a clear first dose.' },
      { name: 'curious youngsters', need: 'straight answers on what cbd is, what it isn’t and whether it’s legal, before spending money.' },
      { name: 'glam users', need: 'skin and lifestyle products that look as good on a shelf as they work, with clean ingredient lists.' },
      { name: 'adults & older people', need: 'relief for conditions like anxiety and arthritis, explained in a way a sceptical family will accept.' },
      { name: 'farmers & extractors', need: 'a reliable buyer for low-thc hemp leaves and seeds, and recognition for traceable, legal sourcing.' },
      { name: 'labs & formulators', need: 'clear specifications so every batch can be tested, certified and labelled the same way.' },
    ],
  },

  landscape: {
    label: 'secondary research',
    heading: 'what the law actually says',
    sub: 'legality was the single biggest source of doubt. for the redesign, the legal landscape was traced so the site could explain it in plain words.',
    items: [
      { year: '1985', title: 'the ndps act', body: 'defines “ganja” as the flowering or fruiting tops of cannabis, and explicitly leaves out the seeds and leaves when they are not accompanied by the tops.' },
      { year: '2018', title: 'hemp farming begins', body: 'uttarakhand becomes the first state to permit industrial hemp cultivation, for low-thc varieties.' },
      { year: '2021', title: 'hemp becomes food', body: 'fssai allows hemp seed, hemp seed oil and hemp seed flour to be sold as food, within set thc limits.' },
      { year: 'today', title: 'cbd as wellness', body: 'leaf-derived cbd products are sold as ayurvedic formulations — which is why every label and lab report matters.' },
    ],
    note: 'general information gathered for the redesign, not legal advice. it shaped one design rule: every product must show its thc level, its plant source and its lab certificate.',
  },

  insights: {
    heading: 'from findings to decisions',
    sub: 'each finding became a design requirement, and each requirement has a home on the site.',
    rows: [
      {
        stat: '58%',
        finding: 'of daily symptom sufferers in the desk research report anxiety — 49% depression, 39% arthritis',
        meaning: 'people come to cbd for an outcome, not for a product category.',
        decision: '“shop by need” — sleep, stress, pain, nutrition — leads the home page and the shop filters.',
      },
      {
        stat: 'hemp ≠ weed',
        finding: 'many people confuse hemp with marijuana, which creates negative perceptions and hesitation',
        meaning: 'every page has to do some myth-busting, not just one blog post.',
        decision: 'a myth vs fact module on the home page and a side-by-side hemp 101 guide in the main navigation.',
      },
      {
        stat: '1985',
        finding: 'the persona couldn’t find a credible source on whether hemp is legal',
        meaning: 'legal doubt blocks the purchase before price or product ever do.',
        decision: 'an “is it legal?” guide in the header, with a timeline and clear can / can’t lists.',
      },
      {
        stat: '0.3%',
        finding: 'buyers had no way to verify thc levels or what a product actually contains',
        meaning: 'claims are worthless without proof attached to the exact batch.',
        decision: 'cbd and thc badges on every card, and a batch lab report on every product page and pack.',
      },
      {
        stat: 'day 1',
        finding: 'first-timers didn’t know how much to take or how long to wait',
        meaning: 'a bad first dose loses a customer for good.',
        decision: 'a “start low, go slow” dosage ladder, plus optional dose reminders after the first order.',
      },
      {
        stat: '18+',
        finding: 'a responsible brand must not sell to minors or overstate medical claims',
        meaning: 'compliance is part of trust, not a legal footnote.',
        decision: 'an age gate on entry, a confirmation at the cart and plain disclaimers in the footer.',
      },
    ],
  },

  archetypes: {
    heading: 'who we designed for',
    sub: 'the original persona, rajiv, plus two archetypes drawn from the customer segments.',
    answerLabel: 'how the site answers',
    items: [
      {
        name: 'the eco-conscious professional',
        from: 'rajiv kumar, 26 · software engineer, bengaluru',
        goal: 'use hemp oil, protein and clothing regularly for health and sustainability.',
        friction: 'can’t find credible information on benefits or legality, and existing sellers feel unreliable.',
        answer: 'hemp 101, the legal guide and batch lab reports — then subscriptions so refills are automatic.',
      },
      {
        name: 'the curious student',
        from: 'stressed & curious youngsters',
        goal: 'try cbd for exam stress without a big spend or a big risk.',
        friction: 'doesn’t know what format or dose to start with, and worries about what family will think.',
        answer: 'shop by need, low-dose edibles, a 60-second quiz and discreet, plain packaging.',
      },
      {
        name: 'the caregiver',
        from: 'adults buying for older parents',
        goal: 'find relief for a parent’s arthritis or sleeplessness.',
        friction: 'the parent refuses anything “cannabis” and wants proof it’s safe and legal.',
        answer: 'myth vs fact content to share, lab certificates, a dosage ladder and verified reviews from other families.',
      },
    ],
  },

  canvas: {
    heading: 'business model canvas',
    sub: 'mapped in the original project to test whether the brand could stand on its own.',
    blocks: {
      partners: { title: 'key partners', items: ['cannabis farmers', 'hemp extraction technicians', 'cbd lab analysts', 'formulation scientists'] },
      activities: { title: 'key activities', items: ['a wide range of cbd and hemp products', 'medicinal and lifestyle lines', 'online sales, delivery and support'] },
      resources: { title: 'key resources', items: ['fresh hemp', 'skilled labour', 'social media marketing', 'production sensors'] },
      value: { title: 'value proposition', items: ['cbd for lifestyle and medical purposes', 'online access with flexible payment methods', 'a range of doses, ratios, terpene profiles and flavours', 'delivery throughout india'] },
      relations: { title: 'customer relations', items: ['quality, efficacy, safety', 'brand appeal and reliability', 'privacy and ethics'] },
      channels: { title: 'channels', items: ['a responsive, aesthetic website', 'instagram, facebook and twitter', 'digital advertising'] },
      segments: { title: 'customer segments', items: ['stressed youngsters', 'curious youngsters', 'glam users', 'adults and older people'] },
      costs: { title: 'cost structure', items: ['innovation and r&d', 'fulfilment centres', 'customer service', 'software development'] },
      revenue: { title: 'revenue streams', items: ['e-commerce products', 'e-commerce services', 'advertising', 'affiliate marketing'] },
    },
  },

  whyApp: {
    label: 'the brand',
    heading: 'hemp, honestly',
    pillars: ['vintage', 'premium', 'essential', 'clean'],
    highlight: ['vintage', 'minimal'],
    body: 'black, white and a deep forest green. the identity mixes a black-and-white vintage aesthetic with modern minimal layout — the owl and the wave-striped packaging make it unmistakable on a shelf, and calm enough to trust.',
  },

  flow: {
    heading: 'learn first, then buy',
    sub: 'the redesigned journey puts the answers a first-timer needs ahead of the checkout, then keeps helping after the order.',
    steps: [
      { title: 'arrive & verify age', body: 'a short, friendly age gate sets the tone: legal, adult and responsible.' },
      { title: 'learn first', body: 'myth vs fact on the home page, hemp 101 and the legal guide one click away in the header.' },
      { title: 'shop by need', body: 'start from sleep, stress, pain or nutrition, with first-timer friendly picks and a quick quiz.' },
      { title: 'check the batch', body: 'thc and cbd on every card; full lab report, dosage and legal status on every product page.' },
      { title: 'checkout with confidence', body: 'upi, cards or cash on delivery, an 18+ confirmation and plain, unbranded packaging.' },
      { title: 'dose & refill', body: 'dose reminders for the first two weeks, then subscriptions you can skip or pause anytime.' },
    ],
  },

  system: {
    heading: 'design specification',
    sub: 'the original logo, renders and palette kept; the type modernised — a bookish serif for the brand voice, a clean sans for everything you read.',
    font: {
      name: 'Newsreader',
      family: "'Newsreader', Georgia, serif",
      bodyFamily: "'DM Sans', system-ui, sans-serif",
      note: 'a bookish, old-style serif for headlines and prices, paired with dm sans for interface text — replacing poppins and montserrat from the first version.',
    },
    scale: [48, 30, 18, 15, 12],
    weights: [
      { label: 'dm sans 400', weight: 400 },
      { label: 'dm sans 500', weight: 500 },
      { label: 'dm sans 700', weight: 700 },
    ],
    colors: [
      { group: 'brand', hex: '#114027', name: 'forest' },
      { group: 'brand', hex: '#0B2C1B', name: 'deep forest' },
      { group: 'brand', hex: '#CFD9D4', name: 'mint' },
      { group: 'accent', hex: '#B39457', name: 'brass' },
      { group: 'surface', hex: '#F5F2EA', name: 'paper' },
      { group: 'surface', hex: '#FFFFFF', name: 'white' },
      { group: 'text', hex: '#121212', name: 'ink' },
      { group: 'text', hex: '#5D6A63', name: 'moss grey' },
    ],
    principles: ['honest', 'consistent', 'educational', 'responsible'],
  },

  screens: {
    heading: 'final designs',
    sub: 'the 2026 redesign of the website — six core pages and seven supporting screens.',
    items: [
      { image: 'ullu-home.jpg', path: '/', title: 'home', body: 'an editorial landing page: the hero render and its batch certificate, the collection, a start-low dosage ritual, myths struck through and the law in four numbers.', scroll: 9 },
      { image: 'ullu-product.jpg', path: '/shop/cbd-relief-oil', title: 'product', body: 'sizes, subscribe & save, a dosage ladder and the batch lab report — every question answered on one page.', scroll: 6 },
      { image: 'ullu-shop.jpg', path: '/shop', title: 'shop', body: 'filters by need, format, strength and spectrum, plus a quiz for anyone new to cbd.', scroll: 5 },
      { image: 'ullu-learn.jpg', path: '/learn/hemp-101', title: 'hemp 101', body: 'hemp and marijuana side by side, and the most common myths checked one by one.', scroll: 5 },
      { image: 'ullu-legal.jpg', path: '/is-it-legal', title: 'is it legal?', body: 'a timeline of the law, what you can and can’t do, and the questions people actually ask.', scroll: 5 },
      { image: 'ullu-about.jpg', path: '/our-story', title: 'our story', body: 'the himalayan origin, a traceable farm-to-you supply chain and the values behind the brand.', scroll: 5 },
    ],
    supporting: {
      heading: 'supporting screens',
      sub: 'the states around the main flow — checkout, accounts and the edges where trust is won or lost.',
      items: [
        { image: 'ullu-agegate.jpg', path: '/', title: 'age gate', body: 'a warm, on-brand 18+ check on first visit.' },
        { image: 'ullu-signin.jpg', path: '/sign-in', title: 'sign in', body: 'google or phone otp, with the age confirmation built in.' },
        { image: 'ullu-cart.jpg', path: '/cart', title: 'cart', body: 'free-delivery progress, an 18+ confirmation and lab reports promised up front.', scroll: 4 },
        { image: 'ullu-checkout.jpg', path: '/checkout', title: 'checkout', body: 'upi first, cards, netbanking or cash on delivery, with plain packaging by default.' },
        { image: 'ullu-confirmed.jpg', path: '/order/UL-48213', title: 'order confirmed', body: 'tracking, plus optional dose reminders for the first two weeks.' },
        { image: 'ullu-account.jpg', path: '/account', title: 'account', body: 'refills, a personal dosage log, loyalty points and one-tap reorders.', scroll: 3 },
        { image: 'ullu-empty.jpg', path: '/cart', title: 'empty cart', body: 'a gentle nudge to the quiz and beginner-friendly bestsellers.', scroll: 3 },
      ],
    },
  },

  reflection: {
    heading: 'reflection & next steps',
    highlight: ['trust', 'checkout'],
    learned:
      'branding got people to look; it was explanation that got them to trust. the redesign treats education as part of the shopping flow — the most important feature of this store is the answer it gives before the checkout.',
    next: [
      { title: 'test with sceptics', body: 'run usability sessions with people who think hemp is illegal, and measure whether the legal guide changes their mind.' },
      { title: 'mobile-first pass', body: 'most of the young audience will arrive from instagram on a phone; the next pass designs those screens first.' },
      { title: 'expert review', body: 'have the legal guide and dosage advice reviewed by a lawyer and a pharmacologist before any launch.' },
      { title: 'packaging qr', body: 'prototype the on-pack qr code that opens the exact batch certificate.' },
    ],
  },
}

// Combines two projects: "Nyay Setu" (field research at Saket District Court and Tihar,
// for families of undertrials) and a heuristic redesign of the eCourts Services app (iOS v4.1.2).
// The cognitive walkthrough is an expert review using the research persona, not a usability test.
export const nyaySetu = {
  slug: 'nyay-setu',
  title: 'nyay setu',
  tagline: 'the court, in plain words',
  intro:
    'field research with families of undertrials at saket court and tihar, and a redesign of the ecourts services app — tested, step by step, through the eyes of the people the research met.',
  tint: '#8fb0ff',
  brand: '#14213D',
  tones: ['#8fb0ff', '#f4d27a', '#5b7be0', '#9fdcb0'],
  hero: ['ecourts-v2-case.jpg', 'ecourts-v2-home.jpg', 'ecourts-v2-today.jpg'],
  meta: [
    { label: 'role', value: 'ux research, heuristic review & ui design' },
    { label: 'type', value: 'service design · app redesign' },
    { label: 'platform', value: 'ios & android' },
    { label: 'tools', value: 'figma, field interviews' },
    { label: 'year', value: '2026' },
  ],
  links: {},

  overview: {
    heading: 'who is the court actually for?',
    highlight: ['court', 'for?'],
    body: [
      'Two pieces of work, one question. Nyay Setu began at Saket District Court and Tihar Jail, talking to the families of undertrials, legal aid lawyers and court staff about what it takes to follow a criminal case when nobody in the family has been to court before.',
      'The research kept pointing at the same tool: eCourts Services, the official app every family is told to use. So the second project audited it against Nielsen’s ten heuristics and redesigned ten screens. A cognitive walkthrough then put the app in the hands of Savitri, the research’s primary persona. It showed the first redesign still spoke in court language, so a second pass redrew the core screens around her: in her language, with the next hearing, the room and what to do next in plain words.',
    ],
  },

  problem: {
    heading: 'six stages, and a family left guessing at each',
    sub: 'the journey map from nyay setu: what happens to a family from the night of the arrest to the verdict.',
    journey: [
      { step: 'arrest', pain: 'no one explains what happens next, which police station, or that free legal aid exists — the dlsa helpline 15100 is rarely known.' },
      { step: 'remand', pain: 'the family reaches saket, a complex of 128 courtrooms across three blocks, and four of the five we followed went to the wrong block.' },
      { step: 'custody', pain: 'tihar visits run on set days and need proof of relation; every family we met had made two or more wasted trips.' },
      { step: 'bail', pain: 'the bail order is the most confusing document in the case. legal aid lawyers spend 10–20 minutes explaining a single one.' },
      { step: 'hearing', pain: 'case status codes like senp, sw and nad mean nothing to a family, so they phone the lawyer every week to ask.' },
      { step: 'verdict', pain: 'with 60–70% of hearings adjourned, cases drag on for years and families lose track of what is still pending.' },
    ],
  },

  method: {
    heading: 'two methods, one thread',
    body: 'nyay setu used interviews, court and prison visits, desk research and affinity mapping. the ecourts redesign captured nine screens of the live ios app (v4.1.2), rated every issue against nielsen’s ten heuristics on a 0–4 severity scale, then ran a cognitive walkthrough on the old and new designs. the work set out to answer:',
    questions: [
      'where does a first-time family get lost between the arrest and the verdict?',
      'which documents and terms do they need someone else to explain?',
      'does the official app help them, or add another layer to decode?',
      'can a redesign make the first step obvious for someone who reads hindi slowly?',
    ],
    stats: [
      { value: 5, label: 'families followed' },
      { value: 6, label: 'usability issues rated' },
      { value: 10, label: 'screens redesigned' },
    ],
  },

  stakeholders: {
    heading: 'the people around a case',
    sub: 'families come first; everyone else either holds information they need or spends time translating it for them.',
    groups: [
      { name: 'first-time litigants', need: 'to know what happens next, where to go and what each document says — in their own language.' },
      { name: 'undertrial families', need: 'visit days, the right gate, the right papers, and a way to follow hearings without calling the lawyer.' },
      { name: 'legal aid lawyers (dlsa)', need: 'less time re-explaining bail orders and dates, so they can take on more cases.' },
      { name: 'court staff & paralegals', need: 'fewer people asking for directions and case numbers at the counter.' },
      { name: 'police & prison', need: 'families who arrive with the right documents on the right day.' },
      { name: 'ngos & judges', need: 'groups like daksh, hrln and tiss want access to justice to be measurable; judges want fewer avoidable adjournments.' },
    ],
  },

  landscape: {
    label: 'secondary research',
    heading: 'the scale of waiting',
    sub: 'desk research set the stakes before the fieldwork began.',
    items: [
      { year: '77%', title: 'are undertrials', body: 'of the prisoners in delhi have not been convicted of anything — they are waiting for trial.' },
      { year: '13k+', title: 'in a jail built for 6,250', body: 'tihar holds more than twice its capacity, which is why visits are rationed by day and by ward.' },
      { year: '128', title: 'courtrooms at saket', body: 'spread across three blocks; the legal services office is on the ground floor of block b.' },
      { year: '60–70%', title: 'hearings adjourned', body: 'most hearings are pushed to another date, so undertrials can wait two to three years for a verdict.' },
    ],
    note: 'figures gathered from public reports for the nyay setu research; field numbers come from our own small sample of five families and three legal aid lawyers.',
  },

  insights: {
    heading: 'five things the fieldwork made obvious',
    sub: 'each finding became an opportunity area — and three of them pointed straight at the ecourts app.',
    rows: [
      { stat: '4/5', finding: 'families went to the wrong block at saket.', meaning: 'the court building itself is the first barrier, long before any legal step.', decision: 'show the court, block and floor with the case — and reuse that location everywhere instead of asking again.' },
      { stat: '10–20m', finding: 'is how long a lawyer spends explaining one bail order.', meaning: 'legal documents are written for lawyers; families need them read out to them.', decision: 'plain-language help next to every legal term, in six languages.' },
      { stat: '5/5', finding: 'families made two or more wasted trips to tihar.', meaning: 'visit rules (days, relation proof) are scattered and only learnt by failing.', decision: 'a visit guide with days and documents, linked from the case itself.' },
      { stat: '3/3', finding: 'lawyers would share a dlsa-backed guide on whatsapp.', meaning: 'trust travels through legal aid, not app stores.', decision: 'make every screen shareable and keep dlsa contacts one tap away.' },
      { stat: '0/5', finding: 'could explain what “senp” means on their case status.', meaning: 'ecourts shows the data but not what it means, so families phone the lawyer weekly.', decision: 'decode every status into a plain sentence and show the next date first.' },
    ],
  },

  archetypes: {
    heading: 'who we designed for',
    sub: 'two personas from the interviews. savitri is the one the walkthrough follows.',
    answerLabel: 'what the app must do',
    items: [
      { name: 'savitri devi, 42', from: 'domestic worker · govindpuri', goal: 'follow her husband’s case (ipc 304a, held in tihar no. 8) and visit him without losing another day’s wage.', friction: 'reads hindi slowly and no english; a redmi 9a, whatsapp voice notes, never used ecourts.', answer: 'start with one obvious action, speak hindi, and explain the court slip she already holds.' },
      { name: 'mohammed irfan, 55', from: 'retired tailor · okhla', goal: 'know when his son’s next hearing is and what was decided at the last one.', friction: 'reads urdu, not english; his son used to operate the phone for him.', answer: 'urdu support, big clear targets and a saved case that updates itself.' },
    ],
  },

  audit: {
    heading: 'six problems in the official app',
    sub: 'an expert review of ecourts services (ios v4.1.2), rated 0–4 for severity against nielsen’s ten heuristics.',
    items: [
      { title: 'repeated location dropdowns', severity: 4, body: 'state, district, complex and court are asked for again on every screen.', change: 'court type and location set once at the top; one court list.', heuristics: [3, 5, 6] },
      { title: 'overloaded home', severity: 3, body: 'cnr search, qr, six service tiles, three help tiles and a stray “b2” on one flat page.', change: 'find my case first; services as a described list.', heuristics: [2, 8] },
      { title: 'unexplained legal terms', severity: 3, body: 'nine search types — fir, act, caveat — with no explanation.', change: 'plain-language help and six languages.', heuristics: [2, 10] },
      { title: 'cause list friction', severity: 3, body: 'four required fields; civil and criminal buttons that look disabled.', change: 'civil / criminal toggle, a details list and one action.', heuristics: [3, 5] },
      { title: 'silent empty state', severity: 3, body: 'my cases shows one grey line; import is hidden in the side menu.', change: 'an explanation plus find a case and import.', heuristics: [1, 9] },
      { title: 'flat menu', severity: 2, body: 'ten items in one list, with a hand icon for help.', change: 'four groups, with the court type shown inline.', heuristics: [4, 6] },
    ],
    note: 'kept from the original: the four-tab navigation, qr scan, court type and import / export.',
  },

  whyApp: {
    label: 'design principles',
    pillars: ['one clear start', 'plain language', 'choose once', 'show status'],
    highlight: ['one', 'clear', 'start', 'plain', 'language', 'choose', 'once', 'show', 'status'],
    body: 'four principles drawn from both projects: one clear start on every screen, plain language before legal language, choose your court once and never again, and always show status — what was saved, when it was updated, what happens next.',
  },

  system: {
    heading: 'design specification',
    sub: 'a calm, official palette that still feels approachable, with colour reserved for case status.',
    font: {
      name: 'Satoshi',
      family: "'Satoshi', system-ui, sans-serif",
      note: 'a clean, friendly geometric sans for every label, paired with noto sans for hindi, punjabi, bengali and urdu — set large, with generous tap targets for people new to smartphones.',
    },
    scale: [24, 18, 16, 14, 12],
    weights: [
      { label: 'regular', weight: 400 },
      { label: 'medium', weight: 500 },
      { label: 'bold', weight: 700 },
    ],
    colors: [
      { group: 'brand', hex: '#14213D', name: 'navy' },
      { group: 'brand', hex: '#1D4ED8', name: 'royal blue' },
      { group: 'surface', hex: '#F6F5F1', name: 'mist' },
      { group: 'surface', hex: '#FFFFFF', name: 'white' },
      { group: 'status', hex: '#FEF3C7', name: 'pending' },
      { group: 'status', hex: '#DCFCE7', name: 'disposed' },
    ],
    principles: ['hindi', 'english', 'punjabi', 'bengali', 'marathi', 'urdu'],
  },

  compare: {
    heading: 'before & after',
    sub: 'the second pass, against the live app. the first redesign fixed the structure; the walkthrough showed what it still missed, so this pass was redrawn around savitri.',
    items: [
      { title: 'language: asked first, in her script', before: 'ecourts-home-before.jpg', after: ['ecourts-v2-language.jpg'], was: ['english only, everywhere', 'nothing a hindi or urdu reader can start from'], now: ['six languages, each written in its own script', 'a listen button that reads the options aloud', 'switchable later from the top bar of every screen'] },
      { title: 'home: one clear starting point', before: 'ecourts-home-before.jpg', after: ['ecourts-v2-home.jpg'], was: ['cnr search, qr, six service tiles and three help tiles on one flat page', 'stray “b2” text and two disclaimer links', 'court type visible only in the header title'], now: ['find your case first, with the number explained in one line', '“no number?” leads to name or fir search', 'is your case listed today, one tap away', 'free legal aid (15100) and plain guides to bail orders and tihar visits'] },
      { title: 'find & read your case', before: 'ecourts-find-before.jpg', after: ['ecourts-v2-find.jpg', 'ecourts-v2-case.jpg'], was: ['nine search types in one icon grid', 'fir number, act and caveat with no explanation', 'results shown as raw status codes like senp'], now: ['a picture of the court slip showing where the cnr is', 'a live “16 of 16 characters” check and an audio captcha', 'the next hearing first: date, block and room', 'every status code decoded into a plain sentence, in hindi too'] },
      { title: 'cause list: choose once, then just look', before: 'ecourts-cause-before.jpg', after: ['ecourts-v2-court.jpg', 'ecourts-v2-today.jpg'], was: ['four required fields before anything happens', 'civil and criminal buttons that look disabled', 'court complex and court chosen again on every visit'], now: ['the court is picked once from one list and remembered', 'a today tab in the bar — no form at all', '“your case is listed today” with its number in the list and the room', 'your case highlighted in the full list'] },
      { title: 'my cases: guidance instead of silence', before: 'ecourts-cases-before.jpg', after: ['ecourts-v2-cases-empty.jpg', 'ecourts-v2-cases.jpg'], was: ['one grey line: “my cases related to district court”', 'no explanation and no action', 'import reachable only from the side menu'], now: ['an empty state that shows what a saved case will look like', 'find a case and import, right under it', 'each case shows the next date, room and last update in plain words', 'reminders the day before, and tihar visit days'] },
    ],
  },

  walkthrough: {
    heading: 'walking it through as savitri',
    sub: 'a cognitive walkthrough: for every step of three real tasks, the same four questions, asked of the old app and the redesign.',
    persona: 'savitri has the court slip her husband’s legal aid lawyer gave her. she reads hindi slowly, has never used ecourts, and wants three things: find the case, know if it is listed today, and keep following it.',
    questions: [
      { short: 'goal', text: 'will she try to do the right thing here?' },
      { short: 'notice', text: 'will she notice the control that does it?' },
      { short: 'connect', text: 'will she link that control to what she wants?' },
      { short: 'feedback', text: 'will she see that it worked?' },
    ],
    tasks: [
      {
        title: 'find her husband’s case',
        goal: 'look up the case from the number printed on her court slip.',
        before: 'ecourts-find-before.jpg',
        after: 'ecourts-v2-find.jpg',
        steps: [
          {
            action: 'switch the app to hindi',
            old: { marks: ['pass', 'fail', 'fail', 'fail'], note: 'the app is english-only, so there is nothing to find.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'the first screen asks, with every language in its own script and a listen button.' },
          },
          {
            action: 'find where to search',
            old: { marks: ['pass', 'pass', 'fail', 'pass'], note: '“search by cnr number” is at the top, but nothing says the cnr is the number on her slip.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: '“find your case — use the 16-character number printed on your court slip.”' },
          },
          {
            action: 'type the 16-character number',
            old: { marks: ['pass', 'pass', 'pass', 'fail'], note: 'no hint about length or format; a typo shows up only after the search fails.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'a drawing of the slip shows where the number is; a live “16 of 16 — looks right” check.' },
          },
          {
            action: 'read the result',
            old: { marks: ['pass', 'pass', 'fail', 'fail'], note: 'status codes like senp are shown raw — none of the five families could explain them.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'the next hearing comes first; senp becomes “the hearing was moved to the next date — nothing to do.”' },
          },
        ],
      },
      {
        title: 'check if it is listed today',
        goal: 'see whether the case is on today’s cause list before travelling to saket.',
        before: 'ecourts-cause-before.jpg',
        after: 'ecourts-v2-today.jpg',
        steps: [
          {
            action: 'open the cause list',
            old: { marks: ['risk', 'pass', 'risk', 'pass'], note: 'it has its own tab, but “cause list” is court jargon she has never heard.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'a today tab, and “is your case listed today?” on home — the words she would use.' },
          },
          {
            action: 'choose the court and date',
            old: { marks: ['risk', 'pass', 'fail', 'fail'], note: 'four required fields; she has to know the court complex and court number, and type the date by hand.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'nothing to fill: the court is remembered from her case and the date is already today.' },
          },
          {
            action: 'pick criminal',
            old: { marks: ['pass', 'fail', 'pass', 'fail'], note: 'the civil and criminal buttons are grey and look disabled.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'not needed — the case type comes from her saved case, shown in the context line.' },
          },
          {
            action: 'spot her case in the list',
            old: { marks: ['pass', 'pass', 'fail', 'fail'], note: 'the list has no link to cases she follows, so she has to recognise her case number by eye.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: '“your case is listed today” — number 12 of 38, room b-47, court starts at 10:00.' },
          },
        ],
      },
      {
        title: 'keep following the case',
        goal: 'save the case so the next hearing date is there without calling the lawyer.',
        before: 'ecourts-cases-before.jpg',
        after: 'ecourts-v2-cases.jpg',
        steps: [
          {
            action: 'save the case',
            old: { marks: ['risk', 'fail', 'fail', 'fail'], note: 'nothing on the result offers to keep the case; import lives in the side menu.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'one big “save to my cases” button at the bottom of the result.' },
          },
          {
            action: 'open my cases',
            old: { marks: ['pass', 'pass', 'pass', 'fail'], note: 'the tab opens to one grey line and nothing else.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'her case is there, with the next date, block and room.' },
          },
          {
            action: 'check what happens next',
            old: { marks: ['pass', 'fail', 'fail', 'fail'], note: 'nothing to check — the case was never saved.' },
            new: { marks: ['pass', 'pass', 'pass', 'risk'], note: '“in 12 days”, the last update in plain words and a reminder set — but she must trust the app to refresh.' },
          },
        ],
      },
    ],
    note: 'an expert walkthrough i ran using the research persona — not a test with real users. “redesign” here is the second pass; the first redesign is what the walkthrough originally found gaps in, like cause list missing from the tab bar and status codes left unexplained. the validation plan below is how these marks get checked.',
  },

  reflection: {
    heading: 'reflection & next steps',
    highlight: ['explain', 'plain'],
    learned:
      'the research said families don’t need more data — they need someone to explain it. the first redesign cleaned up the screens; walking it through as savitri showed it still spoke in court language. the second pass answers in plain words: when, where, and whether she needs to do anything.',
    next: [
      { title: 'test with 5–8 people', body: 'run the three walkthrough tasks with first-time litigants and measure success, time, errors and sus.' },
      { title: 'test it in hindi first', body: 'write and test every screen in hindi and urdu before english, with someone like savitri reading aloud.' },
      { title: 'trust the refresh', body: 'show clearly when a case was last synced with ecourts, and what happens when the court site is down.' },
      { title: 'measure contrast', body: 'check every colour pair against wcag aa and test the type sizes on a low-end android phone.' },
    ],
  },
}

export const caseStudies = { woodpickers, 'premium-ullu': premiumUllu, 'nyay-setu': nyaySetu }
