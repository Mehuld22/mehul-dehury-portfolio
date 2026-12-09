// Long-form case study content. Survey numbers come straight from the original
// Woodpicker's case study (Behance, 2023); the surrounding analysis expands on them.

export const woodpickers = {
  slug: 'woodpickers',
  title: 'woodpicker’s',
  tagline: 'handpicked for you',
  intro:
    'a mobile app to buy wood your way — the right species, cut to size, priced up front and delivered in six steps.',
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
      'A conceptual e-commerce app for people who want affordable, made-to-measure wood for furniture at home.',
      'A survey of 30 stakeholders came first. Every screen traces back to one of its findings, built on four principles: consistency, predictability, responsiveness and usability.',
    ],
  },

  problem: {
    heading: 'the timber yard problem',
    sub: 'buying wood is slow, opaque and full of middlemen. here’s where it breaks.',
    journey: [
      { step: 'find a supplier', pain: 'word of mouth and yard visits; nowhere to compare stock.' },
      { step: 'pick the wood', pain: 'grades and treatments are rarely explained.' },
      { step: 'work out quantity', pain: 'cubic-foot maths leads to over- or under-ordering.' },
      { step: 'negotiate price', pain: 'no published rates — price depends on who bargains.' },
      { step: 'arrange transport', pain: 'delivery is a separate deal and a separate delay.' },
      { step: 'wait & chase', pain: 'no updates after paying, only phone calls.' },
    ],
  },

  goals: {
    heading: 'what the product had to fix',
    items: [
      { title: 'addressing inefficiencies', body: 'finding, pricing and delivery in one guided flow.' },
      { title: 'direct delivery', body: 'straight to the door, with no middlemen.' },
      { title: 'transparency & reliability', body: 'trusted suppliers with visible prices.' },
      { title: 'customisation', body: 'choose species, grade, size and treatment.' },
      { title: 'customer satisfaction', body: 'convenient and trustworthy, end to end.' },
    ],
  },

  method: {
    heading: 'research approach',
    body: 'a survey of 30 people who buy, specify, sell and work with wood, asking:',
    questions: [
      'would people buy wood on a phone?',
      'what makes them pick one source over another?',
      'how much do security, contact and tracking matter?',
      'does visual consistency build confidence?',
    ],
    stats: [
      { value: 30, label: 'stakeholders surveyed' },
      { value: 6, label: 'user groups' },
      { value: 8, label: 'questions charted' },
    ],
  },

  stakeholders: {
    heading: 'six groups, one spectrum',
    sub: 'from first-time diy buyers to architects — each needed something different.',
    groups: [
      { name: 'homeowners & diy enthusiasts', need: 'plain guidance on which wood to use, and a price up front.' },
      { name: 'construction professionals', need: 'accurate quantities, reliable delivery and quick re-orders.' },
      { name: 'woodworking hobbyists', need: 'species detail and small custom cuts.' },
      { name: 'retailers & suppliers', need: 'a direct channel with clear orders.' },
      { name: 'interior designers', need: 'to see finishes in context and share options.' },
      { name: 'architects', need: 'spec-level detail that matches what arrives.' },
    ],
  },

  survey: {
    heading: 'what the survey said',
    sub: 'eight questions on how people want to buy wood.',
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
    sub: 'each finding became a design decision.',
    rows: [
      {
        stat: '85%',
        finding: 'prefer an app to traditional buying',
        meaning: 'the demand is there.',
        decision: 'a mobile-first, native flow.',
      },
      {
        stat: '88%',
        finding: 'rate security as very important',
        meaning: 'trust comes before the first order.',
        decision: 'familiar payments and a clear confirm step.',
      },
      {
        stat: '33.5%',
        finding: 'pick convenience as the deciding factor',
        meaning: 'every extra step is a reason to leave.',
        decision: 'swipe-to-browse and a built-in cost calculator.',
      },
      {
        stat: '76%',
        finding: 'say order tracking is very important',
        meaning: 'doubt after paying erodes trust fastest.',
        decision: 'a five-stage order timeline and one-tap re-order.',
      },
      {
        stat: '72%',
        finding: 'want a personalised experience',
        meaning: 'people buy for a specific project.',
        decision: 'custom sizes, favourites and a wishlist.',
      },
      {
        stat: '70%',
        finding: 'want to reach the seller directly',
        meaning: 'buyers need a human fallback.',
        decision: 'a contact link on every order.',
      },
      {
        stat: '85%',
        finding: 'prefer a consistent visual style',
        meaning: 'consistency reads as reliability.',
        decision: 'one palette, one type system, one component library.',
      },
    ],
  },

  archetypes: {
    heading: 'who we designed for',
    sub: 'three archetypes from the six survey groups.',
    items: [
      {
        name: 'the weekend maker',
        from: 'homeowners, diy enthusiasts & hobbyists',
        goal: 'build one good piece without overpaying.',
        friction: 'doesn’t know grades or quantities.',
        answer: 'properties as icons and a size-to-price calculator.',
      },
      {
        name: 'the site lead',
        from: 'construction professionals & suppliers',
        goal: 'the right quantity on site, on time.',
        friction: 'chasing deliveries and re-ordering by phone.',
        answer: 'a delivery timeline and one-tap re-order.',
      },
      {
        name: 'the specifier',
        from: 'interior designers & architects',
        goal: 'match material to the design.',
        friction: 'can’t see the wood in a finished space.',
        answer: 'in-context imagery and shortlists.',
      },
    ],
  },

  whyApp: {
    heading: 'why an app?',
    pillars: ['user convenience', 'secure transactions', 'accessibility', 'personalisation'],
    body: '85% preferred mobile, and wanted secure, personal, well-tracked orders — so a focused mobile app was the clear choice.',
  },

  flow: {
    heading: 'six steps to the doorstep',
    sub: 'one linear purchase flow, with order tracking around it.',
    steps: [
      { title: 'log in', body: 'one-tap google sign in.' },
      { title: 'choose your wood', body: 'swipe through large wood swatches.' },
      { title: 'refine the type', body: 'narrow down to a species.' },
      { title: 'configure & price', body: 'enter the size, see the cost instantly.' },
      { title: 'review & pay', body: 'confirm, then pay by wallet or card.' },
      { title: 'track delivery', body: 'follow the order to your door.' },
    ],
  },

  system: {
    heading: 'design specification',
    sub: 'a small token-based system, so every screen behaves the same.',
    font: {
      name: 'Satoshi',
      family: "'Satoshi', system-ui, sans-serif",
      note: 'a clean geometric sans for the ui, paired with fraunces for headings and prices.',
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
    sub: 'the same flow, rebuilt in 2026 across 32 screens.',
    items: [
      { image: 'wp-welcome.png', title: 'welcome', body: 'a warm welcome and one-tap sign in.' },
      { image: 'wp-home.png', title: 'home', body: 'greeting, search, categories and a featured species.' },
      { image: 'wp-variety.png', title: 'choose variety', body: 'species, with price per cubic foot up front.' },
      { image: 'wp-product.png', title: 'product details', body: 'grain, key properties and stock at a glance.' },
      { image: 'wp-configure.png', title: 'configure & price', body: 'set the size; the cost updates live.' },
      { image: 'wp-payment.png', title: 'payment', body: 'familiar wallets and cards, with a clear confirm step.' },
      { image: 'wp-confirmed.png', title: 'order confirmed', body: 'order number and estimated delivery.' },
      { image: 'wp-status.png', title: 'order status', body: 'a five-stage timeline, with a contact route.' },
      { image: 'wp-profile.png', title: 'profile', body: 'addresses, orders, favourites and wishlist.' },
    ],
  },

  reflection: {
    heading: 'reflection & next steps',
    learned:
      'grounding every choice in research kept the product honest — and consistency stayed central because users asked for it.',
    next: [
      { title: 'test the calculator', body: 'usability-test the configure step, where drop-off is likeliest.' },
      { title: 'widen the sample', body: 'survey more people to separate pro and diy needs.' },
      { title: 'help with quantities', body: 'a “what are you building?” mode that suggests sizes.' },
      { title: 'supplier trust', body: 'supplier profiles and reviews.' },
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
    'a hemp and cbd store that explains the science, the dose and the law before it asks for a sale.',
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
      'A design-management brief: find an opportunity, build a brand, make it accessible. We chose hemp — rooted in Indian food, fibre and Ayurveda, yet still confused with marijuana.',
      'The 2026 redesign keeps the research and brand, and rebuilds the website around one idea: earn trust before the cart.',
    ],
  },

  problem: {
    heading: 'buying hemp today is a leap of faith',
    sub: 'how a curious first-timer gets from hearing about cbd to using it — and where they give up.',
    journey: [
      { step: 'hear about it', pain: 'hemp gets lumped in with marijuana; the first reaction is suspicion.' },
      { step: 'check if it’s legal', pain: 'no plain source on the law, so people assume it’s illegal.' },
      { step: 'find a seller', pain: 'scattered social sellers, no way to judge who’s credible.' },
      { step: 'choose a product', pain: 'milligrams and spectrums mean nothing to a beginner.' },
      { step: 'trust the contents', pain: 'labels rarely show thc levels or lab results.' },
      { step: 'use it well', pain: 'dosing is guesswork; a bad first dose loses the customer.' },
    ],
  },

  goals: {
    heading: 'three opportunity areas',
    items: [
      { title: 'dispel myths regarding hemp', body: 'separate hemp from marijuana, everywhere it matters.' },
      { title: 'make hemp an essential', body: 'an everyday product for young people, through wellness and sustainability.' },
      { title: 'a hassle-free access cycle', body: 'learn, verify, buy and re-order in one place, across india.' },
      { title: 'a brand people can trust', body: 'as considered as a pharmacy, as warm as a lifestyle brand.' },
      { title: 'responsible by design', body: 'age checks, honest labels and clear disclaimers in the flow.' },
    ],
  },

  method: {
    heading: 'research approach',
    body: 'surveys, interviews and desk research into the market and the law, asking:',
    questions: [
      'what do people believe about hemp, and why?',
      'who is curious, and what stops them?',
      'what would make them trust a product enough to try it?',
      'can a brand feel premium and essential at once?',
    ],
    stats: [
      { value: 3, label: 'opportunity areas' },
      { value: 4, label: 'customer segments' },
      { value: 9, label: 'canvas blocks mapped' },
    ],
  },

  stakeholders: {
    heading: 'who the brand serves',
    sub: 'four customer segments, plus the supply side that shaped what the brand could promise.',
    groups: [
      { name: 'stressed youngsters', need: 'gentle help for stress and sleep, and a clear first dose.' },
      { name: 'curious youngsters', need: 'straight answers on what cbd is and whether it’s legal.' },
      { name: 'glam users', need: 'clean skin and lifestyle products that look good on a shelf.' },
      { name: 'adults & older people', need: 'relief for anxiety or arthritis, explained for sceptical families.' },
      { name: 'farmers & extractors', need: 'a reliable buyer for legal, low-thc hemp.' },
      { name: 'labs & formulators', need: 'clear specs so every batch is tested and labelled the same.' },
    ],
  },

  landscape: {
    label: 'secondary research',
    heading: 'what the law actually says',
    sub: 'legality was the biggest doubt, so the redesign explains it plainly.',
    items: [
      { year: '1985', title: 'the ndps act', body: 'defines “ganja” as the flowering tops of cannabis — leaving out seeds and leaves.' },
      { year: '2018', title: 'hemp farming begins', body: 'uttarakhand allows industrial, low-thc hemp farming.' },
      { year: '2021', title: 'hemp becomes food', body: 'fssai approves hemp seed, oil and flour as food.' },
      { year: 'today', title: 'cbd as wellness', body: 'leaf-derived cbd is sold as ayurvedic formulations.' },
    ],
    note: 'general information, not legal advice. the design rule: every product shows its thc level, source and lab certificate.',
  },

  insights: {
    heading: 'from findings to decisions',
    sub: 'each finding became a design decision.',
    rows: [
      {
        stat: '58%',
        finding: 'of daily symptom sufferers report anxiety (49% depression, 39% arthritis)',
        meaning: 'people shop for an outcome, not a category.',
        decision: '“shop by need” leads the home page and filters.',
      },
      {
        stat: 'hemp ≠ weed',
        finding: 'many people confuse hemp with marijuana',
        meaning: 'every page needs some myth-busting.',
        decision: 'myth vs fact on home, hemp 101 in the nav.',
      },
      {
        stat: '1985',
        finding: 'no credible source on whether hemp is legal',
        meaning: 'legal doubt blocks the sale before price does.',
        decision: 'an “is it legal?” guide in the header.',
      },
      {
        stat: '0.3%',
        finding: 'no way to verify thc levels',
        meaning: 'claims need proof for the exact batch.',
        decision: 'thc and cbd on every card, a lab report on every product.',
      },
      {
        stat: 'day 1',
        finding: 'first-timers don’t know how much to take',
        meaning: 'a bad first dose loses a customer.',
        decision: 'a “start low, go slow” ladder and dose reminders.',
      },
      {
        stat: '18+',
        finding: 'no sales to minors, no overstated claims',
        meaning: 'compliance is part of trust.',
        decision: 'an age gate, a cart check and plain disclaimers.',
      },
    ],
  },

  archetypes: {
    heading: 'who we designed for',
    sub: 'the original persona plus two archetypes.',
    answerLabel: 'how the site answers',
    items: [
      {
        name: 'the eco-conscious professional',
        from: 'rajiv kumar, 26 · software engineer, bengaluru',
        goal: 'use hemp regularly for health and sustainability.',
        friction: 'no credible information; sellers feel unreliable.',
        answer: 'hemp 101, the legal guide, lab reports and subscriptions.',
      },
      {
        name: 'the curious student',
        from: 'stressed & curious youngsters',
        goal: 'try cbd for exam stress, cheaply and safely.',
        friction: 'unsure where to start; worried about family.',
        answer: 'shop by need, a quick quiz and plain packaging.',
      },
      {
        name: 'the caregiver',
        from: 'adults buying for older parents',
        goal: 'relief for a parent’s arthritis or sleep.',
        friction: 'the parent refuses anything “cannabis”.',
        answer: 'shareable myth vs fact, lab certificates and reviews.',
      },
    ],
  },

  canvas: {
    heading: 'business model canvas',
    sub: 'mapped to test whether the brand could stand on its own.',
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
    body: 'black, white and deep forest green — a vintage aesthetic in a minimal layout, unmistakable on a shelf and calm enough to trust.',
  },

  flow: {
    heading: 'learn first, then buy',
    sub: 'answers first, checkout second, help after the order.',
    steps: [
      { title: 'arrive & verify age', body: 'a friendly 18+ check sets the tone.' },
      { title: 'learn first', body: 'myth vs fact, hemp 101 and the law, one click away.' },
      { title: 'shop by need', body: 'start from sleep, stress, pain or nutrition — or a quiz.' },
      { title: 'check the batch', body: 'thc, cbd and the lab report on every product.' },
      { title: 'checkout with confidence', body: 'upi, cards or cash on delivery, in plain packaging.' },
      { title: 'dose & refill', body: 'dose reminders, then subscriptions you can pause.' },
    ],
  },

  system: {
    heading: 'design specification',
    sub: 'logo and palette kept; type modernised — a bookish serif for the brand, a clean sans for reading.',
    font: {
      name: 'Newsreader',
      family: "'Newsreader', Georgia, serif",
      bodyFamily: "'DM Sans', system-ui, sans-serif",
      note: 'an old-style serif for headlines and prices, with dm sans for the interface.',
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
    sub: 'the 2026 website — six core pages, seven supporting screens.',
    items: [
      { image: 'ullu-home.jpg', path: '/', title: 'home', body: 'hero, collection, dosage ritual, myths and the law in four numbers.', scroll: 9 },
      { image: 'ullu-product.jpg', path: '/shop/cbd-relief-oil', title: 'product', body: 'sizes, subscriptions, a dosage ladder and the lab report.', scroll: 6 },
      { image: 'ullu-shop.jpg', path: '/shop', title: 'shop', body: 'filter by need, format and strength — or take the quiz.', scroll: 5 },
      { image: 'ullu-learn.jpg', path: '/learn/hemp-101', title: 'hemp 101', body: 'hemp vs marijuana, and common myths checked.', scroll: 5 },
      { image: 'ullu-legal.jpg', path: '/is-it-legal', title: 'is it legal?', body: 'the law as a timeline, and what you can and can’t do.', scroll: 5 },
      { image: 'ullu-about.jpg', path: '/our-story', title: 'our story', body: 'himalayan origin and a traceable supply chain.', scroll: 5 },
    ],
    supporting: {
      heading: 'supporting screens',
      sub: 'checkout, accounts and the edges where trust is won or lost.',
      items: [
        { image: 'ullu-agegate.jpg', path: '/', title: 'age gate', body: 'a warm 18+ check.' },
        { image: 'ullu-signin.jpg', path: '/sign-in', title: 'sign in', body: 'google or phone otp.' },
        { image: 'ullu-cart.jpg', path: '/cart', title: 'cart', body: 'free-delivery progress and an 18+ check.', scroll: 4 },
        { image: 'ullu-checkout.jpg', path: '/checkout', title: 'checkout', body: 'upi first, plain packaging by default.' },
        { image: 'ullu-confirmed.jpg', path: '/order/UL-48213', title: 'order confirmed', body: 'tracking and optional dose reminders.' },
        { image: 'ullu-account.jpg', path: '/account', title: 'account', body: 'refills, a dosage log and one-tap reorders.', scroll: 3 },
        { image: 'ullu-empty.jpg', path: '/cart', title: 'empty cart', body: 'a nudge to the quiz and beginner picks.', scroll: 3 },
      ],
    },
  },

  reflection: {
    heading: 'reflection & next steps',
    highlight: ['trust', 'checkout'],
    learned:
      'branding got people to look; explanation got them to trust. the store’s best feature is the answer it gives before the checkout.',
    next: [
      { title: 'test with sceptics', body: 'see if the legal guide changes sceptics’ minds.' },
      { title: 'mobile-first pass', body: 'most visitors arrive from instagram, on a phone.' },
      { title: 'expert review', body: 'a lawyer and a pharmacologist check the advice.' },
      { title: 'packaging qr', body: 'an on-pack qr that opens the batch certificate.' },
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
    'field research with families of undertrials, and a redesign of the ecourts app tested through their eyes.',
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
      'Two projects, one question. Nyay Setu began at Saket court and Tihar, with families of undertrials, legal aid lawyers and court staff: what does it take to follow a case when no one in the family has been to court?',
      'The answer kept pointing at eCourts, the official app. I audited it, redesigned it, then walked it through as Savitri, our persona. The walkthrough showed my first pass still spoke court language, so a second pass speaks hers.',
    ],
  },

  problem: {
    heading: 'six stages, and a family left guessing at each',
    sub: 'a family’s journey from arrest to verdict.',
    journey: [
      { step: 'arrest', pain: 'no one explains what’s next; few know free legal aid (15100) exists.' },
      { step: 'remand', pain: '128 courtrooms in three blocks — 4 of 5 families went to the wrong one.' },
      { step: 'custody', pain: 'set visit days and paperwork; every family made wasted trips.' },
      { step: 'bail', pain: 'the most confusing document — 10–20 minutes for a lawyer to explain.' },
      { step: 'hearing', pain: 'codes like senp mean nothing, so families call the lawyer weekly.' },
      { step: 'verdict', pain: '60–70% of hearings are adjourned; cases drag on for years.' },
    ],
  },

  method: {
    heading: 'two methods, one thread',
    body: 'interviews, court and prison visits and desk research — then a heuristic review of the live ecourts app and a cognitive walkthrough. we asked:',
    questions: [
      'where do first-time families get lost?',
      'what do they need explained?',
      'does the official app help, or add confusion?',
      'can the first step be obvious for a slow hindi reader?',
    ],
    stats: [
      { value: 5, label: 'families followed' },
      { value: 6, label: 'usability issues rated' },
      { value: 10, label: 'screens redesigned' },
    ],
  },

  stakeholders: {
    heading: 'the people around a case',
    sub: 'families first; everyone else holds or translates what they need.',
    groups: [
      { name: 'first-time litigants', need: 'what’s next, where to go and what papers mean — in their language.' },
      { name: 'undertrial families', need: 'visit days, the right papers, and hearings without calling the lawyer.' },
      { name: 'legal aid lawyers (dlsa)', need: 'less time re-explaining, more time for cases.' },
      { name: 'court staff & paralegals', need: 'fewer people asking for directions.' },
      { name: 'police & prison', need: 'families with the right papers on the right day.' },
      { name: 'ngos & judges', need: 'measurable access to justice, and fewer adjournments.' },
    ],
  },

  landscape: {
    label: 'secondary research',
    heading: 'the scale of waiting',
    sub: 'desk research set the stakes.',
    items: [
      { year: '77%', title: 'are undertrials', body: 'of delhi’s prisoners are still waiting for trial.' },
      { year: '13k+', title: 'in a jail built for 6,250', body: 'more than double capacity, so visits are rationed.' },
      { year: '128', title: 'courtrooms at saket', body: 'across three blocks; legal aid is in block b.' },
      { year: '60–70%', title: 'hearings adjourned', body: 'so undertrials wait two to three years.' },
    ],
    note: 'public figures; field numbers come from five families and three legal aid lawyers.',
  },

  insights: {
    heading: 'five things the fieldwork made obvious',
    sub: 'three of them pointed straight at the ecourts app.',
    rows: [
      { stat: '4/5', finding: 'families went to the wrong block at saket.', meaning: 'the building is the first barrier.', decision: 'show block and room with the case; never ask twice.' },
      { stat: '10–20m', finding: 'is how long a lawyer spends explaining one bail order.', meaning: 'documents are written for lawyers.', decision: 'plain help beside every term, in six languages.' },
      { stat: '5/5', finding: 'families made two or more wasted trips to tihar.', meaning: 'visit rules are learnt by failing.', decision: 'a visit guide linked from the case.' },
      { stat: '3/3', finding: 'lawyers would share a dlsa-backed guide on whatsapp.', meaning: 'trust travels through legal aid.', decision: 'shareable screens; legal aid one tap away.' },
      { stat: '0/5', finding: 'could explain what “senp” means on their case status.', meaning: 'ecourts shows data, not meaning.', decision: 'decode every status; show the next date first.' },
    ],
  },

  archetypes: {
    heading: 'who we designed for',
    sub: 'two personas; the walkthrough follows savitri.',
    answerLabel: 'what the app must do',
    items: [
      { name: 'savitri devi, 42', from: 'domestic worker · govindpuri', goal: 'follow her husband’s case and visit him in tihar without losing a day’s wage.', friction: 'reads hindi slowly, no english; never used ecourts.', answer: 'one obvious action, in hindi, explaining the slip she holds.' },
      { name: 'mohammed irfan, 55', from: 'retired tailor · okhla', goal: 'know his son’s next hearing and what happened last.', friction: 'reads urdu, not english.', answer: 'urdu, big targets and a case that updates itself.' },
    ],
  },

  audit: {
    heading: 'six problems in the official app',
    sub: 'ecourts ios v4.1.2, rated 0–4 against nielsen’s heuristics.',
    items: [
      { title: 'repeated location dropdowns', severity: 4, body: 'location asked again on every screen.', change: 'set location once.', heuristics: [3, 5, 6] },
      { title: 'overloaded home', severity: 3, body: 'everything on one flat page, plus a stray “b2”.', change: 'find my case first.', heuristics: [2, 8] },
      { title: 'unexplained legal terms', severity: 3, body: 'nine search types, none explained.', change: 'plain help, six languages.', heuristics: [2, 10] },
      { title: 'cause list friction', severity: 3, body: 'four required fields; buttons that look disabled.', change: 'fewer fields, one action.', heuristics: [3, 5] },
      { title: 'silent empty state', severity: 3, body: 'one grey line; import hidden in the menu.', change: 'explain it; offer next steps.', heuristics: [1, 9] },
      { title: 'flat menu', severity: 2, body: 'ten items in one list.', change: 'four clear groups.', heuristics: [4, 6] },
    ],
    note: 'kept: four-tab navigation, qr scan and import / export.',
  },

  whyApp: {
    label: 'design principles',
    pillars: ['one clear start', 'plain language', 'choose once', 'show status'],
    highlight: ['one', 'clear', 'start', 'plain', 'language', 'choose', 'once', 'show', 'status'],
    body: 'one clear start on every screen. plain language before legal language. choose your court once. always show status — what’s saved, what’s next.',
  },

  system: {
    heading: 'design specification',
    sub: 'calm and official, with colour saved for case status.',
    font: {
      name: 'Satoshi',
      family: "'Satoshi', system-ui, sans-serif",
      note: 'a friendly geometric sans, with noto sans for indian scripts — set large for people new to smartphones.',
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
    sub: 'the second pass, redrawn around savitri, against the live app.',
    items: [
      { title: 'language: asked first, in her script', before: 'ecourts-home-before.jpg', after: ['ecourts-v2-language.jpg'], was: ['english only, everywhere', 'nothing for hindi or urdu readers'], now: ['six languages, each in its own script', 'a listen button', 'switchable from every screen'] },
      { title: 'home: one clear starting point', before: 'ecourts-home-before.jpg', after: ['ecourts-v2-home.jpg'], was: ['everything on one flat page', 'a stray “b2” and two disclaimers', 'court type hidden in the title'], now: ['find your case first, explained in one line', '“no number?” → search by name or fir', 'today’s list, one tap away', 'free legal aid and plain guides'] },
      { title: 'find & read your case', before: 'ecourts-find-before.jpg', after: ['ecourts-v2-find.jpg', 'ecourts-v2-case.jpg'], was: ['nine search types in one grid', 'legal terms with no explanation', 'raw status codes like senp'], now: ['a drawing shows where the cnr is', 'a live length check and audio captcha', 'next hearing first: date and room', 'status codes in plain words, in hindi too'] },
      { title: 'cause list: choose once, then just look', before: 'ecourts-cause-before.jpg', after: ['ecourts-v2-court.jpg', 'ecourts-v2-today.jpg'], was: ['four required fields', 'buttons that look disabled', 'court chosen again every visit'], now: ['court picked once, remembered', 'a today tab — no form', '“your case is listed today”, with number and room', 'your case highlighted in the list'] },
      { title: 'my cases: guidance instead of silence', before: 'ecourts-cases-before.jpg', after: ['ecourts-v2-cases-empty.jpg', 'ecourts-v2-cases.jpg'], was: ['one grey line', 'no explanation, no action', 'import hidden in the menu'], now: ['an empty state that previews a saved case', 'find a case and import, right below', 'next date, room and last update in plain words', 'reminders and tihar visit days'] },
    ],
  },

  walkthrough: {
    heading: 'walking it through as savitri',
    sub: 'three tasks, four questions at every step — old app vs redesign.',
    persona: 'savitri has a court slip, reads hindi slowly and has never used ecourts. she wants to find the case, know if it’s listed today, and keep following it.',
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
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'asked first, in her script, with a listen button.' },
          },
          {
            action: 'find where to search',
            old: { marks: ['pass', 'pass', 'fail', 'pass'], note: 'nothing says the cnr is the number on her slip.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: '“use the 16-character number on your court slip.”' },
          },
          {
            action: 'type the 16-character number',
            old: { marks: ['pass', 'pass', 'pass', 'fail'], note: 'no format hint; typos show only after failing.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'a drawing shows where it is; a live “16 of 16” check.' },
          },
          {
            action: 'read the result',
            old: { marks: ['pass', 'pass', 'fail', 'fail'], note: 'raw codes like senp — no family could explain them.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'senp becomes “hearing moved to the next date — nothing to do.”' },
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
            old: { marks: ['risk', 'pass', 'risk', 'pass'], note: '“cause list” is jargon she’s never heard.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'a today tab, in words she’d use.' },
          },
          {
            action: 'choose the court and date',
            old: { marks: ['risk', 'pass', 'fail', 'fail'], note: 'four fields; she must know the court complex and number.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'nothing to fill — court and date are known.' },
          },
          {
            action: 'pick criminal',
            old: { marks: ['pass', 'fail', 'pass', 'fail'], note: 'the civil and criminal buttons are grey and look disabled.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'not needed — it comes from her case.' },
          },
          {
            action: 'spot her case in the list',
            old: { marks: ['pass', 'pass', 'fail', 'fail'], note: 'she has to spot her case number by eye.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: '“your case is listed today” — 12 of 38, room b-47.' },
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
            old: { marks: ['risk', 'fail', 'fail', 'fail'], note: 'no way to keep the case from the result.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'one big “save to my cases” button.' },
          },
          {
            action: 'open my cases',
            old: { marks: ['pass', 'pass', 'pass', 'fail'], note: 'the tab opens to one grey line and nothing else.' },
            new: { marks: ['pass', 'pass', 'pass', 'pass'], note: 'her case, with date and room.' },
          },
          {
            action: 'check what happens next',
            old: { marks: ['pass', 'fail', 'fail', 'fail'], note: 'nothing to check — the case was never saved.' },
            new: { marks: ['pass', 'pass', 'pass', 'risk'], note: '“in 12 days” and a reminder — but she must trust the refresh.' },
          },
        ],
      },
    ],
    note: 'an expert walkthrough using the research persona, not a user test. “redesign” is the second pass — made after the walkthrough found gaps in the first.',
  },

  reflection: {
    heading: 'reflection & next steps',
    highlight: ['explained', 'plain'],
    learned:
      'families don’t need more data — they need it explained. my first pass cleaned up the screens; the second answers in plain words: when, where, and what to do.',
    next: [
      { title: 'test with 5–8 people', body: 'run the three tasks with first-time litigants; measure success and sus.' },
      { title: 'test it in hindi first', body: 'write and test in hindi and urdu before english.' },
      { title: 'trust the refresh', body: 'show when a case last synced, and what if ecourts is down.' },
      { title: 'measure contrast', body: 'check wcag aa contrast on a low-end phone.' },
    ],
  },
}

export const caseStudies = { woodpickers, 'premium-ullu': premiumUllu, 'nyay-setu': nyaySetu }
