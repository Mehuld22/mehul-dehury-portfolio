import { research } from './research.js'
import { betterPlace } from './betterPlace.js'

// Long-form case study content. Every number is traceable:
// - Woodpicker's survey: the original case study on Behance (2023), checked chart by chart.
// - Premium Ullu research: the 2022 presentation in its Figma file; the legal timeline is cited secondary research.
// - Nyay Setu: the compiled field research (5 families, 3 DLSA lawyers) and public reports named in the notes.
// - Design specifications: read from each project's Figma file (or, for Nyay Setu, the screens' source CSS).

export const woodpickers = {
  slug: 'woodpickers',
  title: 'woodpicker’s',
  tagline: 'handpicked for you',
  intro:
    'a mobile app to buy wood your way — the right species, cut to size, priced up front and delivered in six steps.',
  tint: '#c0793a',
  brand: '#551e19',
  // page colours, derived from the brand's primary (walnut)
  theme: { ink: '#150c0a', ink2: '#1c110d', ink3: '#251611', line: '#c0793a' },
  hero: ['wp-welcome.png', 'wp-product.png', 'wp-status.png'],
  meta: [
    { label: 'role', value: 'ux research & ui design' },
    { label: 'type', value: 'conceptual e-commerce app' },
    { label: 'platform', value: 'android & ios' },
    { label: 'tools', value: 'figma, photoshop' },
    { label: 'year', value: '2023 · redesigned 2026' },
  ],
  links: {
    figma: 'https://www.figma.com/design/yL7m0RCJEz8L1aLTxqzJO0/Woodpicker-s-Design-File?node-id=0-1&t=lHcPXG5EOyznj7rV-1',
  },

  // the one-screen version, for readers who skim first
  glance: {
    problem: 'buying wood is slow, opaque and full of middlemen: no published rates, and no updates after you pay.',
    did: ['survey of 30 stakeholders', '6 user groups', '3 archetypes', 'a six-step purchase flow', 'a token-based design system', '32 screens'],
    stats: [
      { value: '85%', label: 'would rather buy wood through an app' },
      { value: '88%', label: 'rate security as very important' },
      { value: '76%', label: 'say order tracking is very important' },
    ],
    outcome: 'an app that goes from choosing a species to tracking the delivery in six steps, with the price shown before you pay.',
  },

  process: [
    { stage: 'discover', title: 'survey', core: true, icon: 'search', did: 'surveyed 30 stakeholders across six user groups, from diy homeowners to architects.', keys: ['method', 'stakeholders', 'survey', 'answers'] },
    { stage: 'define', title: 'findings', icon: 'target', did: 'turned seven findings into design decisions and three archetypes.', keys: ['insights', 'archetypes', 'journeyMap', 'tension', 'pains', 'principles'] },
    { stage: 'ideate', title: 'six-step flow', icon: 'lightbulb', did: 'made the case for an app and mapped a six-step purchase flow.', keys: ['whyApp', 'flow'] },
    { stage: 'design', title: 'system & screens', icon: 'pen', did: 'built a token-based design system and 32 screens.', keys: ['system', 'screens'] },
    { stage: 'reflect', title: 'reflect', icon: 'quote', did: 'looked back at what worked and what comes next.', keys: ['coverage', 'impact', 'reflection'] },
  ],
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
      { value: 7, label: 'key findings' },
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
    sub: 'six questions, charted as in the original study — each titled with what it asked.',
    note: 'source: woodpicker’s user survey of 30 stakeholders (original case study, 2023). the deciding-factor chart shows each factor’s share of all answers; asked per person, 78% picked convenience, 60% variety and 45% pricing.',
    charts: [
      { title: 'would you buy wood through an app?', data: [{ label: 'mobile app', value: 85 }, { label: 'traditional method', value: 15 }] },
      {
        title: 'what decides where you buy wood?',
        data: [
          { label: 'convenience', value: 33.5 },
          { label: 'variety of options', value: 25.8 },
          { label: 'speed of purchase', value: 21.5 },
          { label: 'competitive pricing', value: 19.3 },
        ],
      },
      { title: 'how important is security when you pay?', data: [{ label: 'very important', value: 88 }, { label: 'somewhat', value: 10 }, { label: 'not important', value: 2 }] },
      { title: 'does a consistent look build your confidence in the app?', data: [{ label: 'yes', value: 85 }, { label: 'no', value: 15 }] },
      { title: 'how important is tracking your order?', data: [{ label: 'very important', value: 76 }, { label: 'somewhat', value: 18 }, { label: 'not important', value: 6 }] },
      { title: 'how important is reaching the seller directly?', data: [{ label: 'very important', value: 70 }, { label: 'somewhat', value: 25 }, { label: 'not important', value: 5 }] },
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
        stat: '78%',
        finding: 'name convenience as a deciding factor',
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
        finding: 'say a consistent look builds their confidence in the app',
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
    sub: 'a token-based system on a 4px grid, so every screen behaves the same.',
    source: 'read from the woodpicker’s figma file: 13 text styles, 26 variables and 11 components.',
    typefaces: [
      { name: 'Fraunces', family: "'Fraunces', Georgia, serif", weight: 600, role: 'display, headings & prices', styles: 'semibold' },
      { name: 'Satoshi', family: "'Satoshi', system-ui, sans-serif", weight: 500, role: 'interface: titles, body & labels', styles: 'regular · medium · bold' },
    ],
    type: [
      { token: 'display / large', font: 'Fraunces', family: "'Fraunces', Georgia, serif", weight: 600, size: 36, line: 40, sample: 'Wood, cut to your project' },
      { token: 'display / medium', font: 'Fraunces', family: "'Fraunces', Georgia, serif", weight: 600, size: 32, line: 36, sample: 'My orders' },
      { token: 'heading / large', font: 'Fraunces', family: "'Fraunces', Georgia, serif", weight: 600, size: 28, line: 32, sample: 'Choose a variety' },
      { token: 'price / large', font: 'Fraunces', family: "'Fraunces', Georgia, serif", weight: 600, size: 24, line: 28, sample: '₹22,500' },
      { token: 'heading / small', font: 'Fraunces', family: "'Fraunces', Georgia, serif", weight: 600, size: 20, line: 24, sample: 'Set your dimensions' },
      { token: 'title / large', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 20, line: 24, sample: 'Popular species' },
      { token: 'title / medium', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 16, line: 20, sample: 'Orders' },
      { token: 'body / large', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 400, size: 16, line: 24, sample: 'Mehul Dehury' },
      { token: 'body / medium', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 400, size: 16, line: 20, sample: 'Search beech, teak, walnut…' },
      { token: 'label / button', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 16, line: 20, sample: 'Confirm & pay ₹22,500' },
      { token: 'body / small', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 400, size: 12, line: 16, sample: '₹4,500 / cu ft' },
      { token: 'label / medium', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 500, size: 12, line: 16, sample: 'Hardwood' },
      { token: 'label / eyebrow', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 12, line: 16, tracking: '0.18em', upper: true, sample: 'Woodpicker design system · v2' },
    ],
    colors: [
      { group: 'background', hex: '#F6F0E8', name: 'paper' },
      { group: 'background', hex: '#FFFFFF', name: 'surface' },
      { group: 'background', hex: '#EFE5D8', name: 'sand' },
      { group: 'brand', hex: '#551E19', name: 'walnut' },
      { group: 'brand', hex: '#3A120F', name: 'walnut deep' },
      { group: 'brand', hex: '#C0793A', name: 'oak' },
      { group: 'brand', hex: '#F3E3D1', name: 'oak soft' },
      { group: 'text', hex: '#24140F', name: 'ink' },
      { group: 'text', hex: '#86716A', name: 'muted' },
      { group: 'line', hex: '#E7DBCD', name: 'line' },
      { group: 'status', hex: '#2F7D4F', name: 'success' },
      { group: 'status', hex: '#B3261E', name: 'danger' },
    ],
    contrast: [
      { fg: '#24140F', bg: '#F6F0E8', label: 'ink on paper' },
      { fg: '#FFFFFF', bg: '#551E19', label: 'white on walnut' },
      { fg: '#86716A', bg: '#FFFFFF', label: 'muted on surface' },
      { fg: '#551E19', bg: '#F3E3D1', label: 'walnut on oak soft' },
    ],
    spacing: [
      { name: '2xs', value: 4 },
      { name: 'xs', value: 8 },
      { name: 'sm', value: 12 },
      { name: 'md', value: 16 },
      { name: 'lg', value: 20 },
      { name: 'xl', value: 24 },
      { name: '2xl', value: 32 },
      { name: '3xl', value: 40 },
    ],
    radius: [
      { name: 'sm', value: 12 },
      { name: 'md', value: 16 },
      { name: 'lg', value: 20 },
      { name: 'xl', value: 28 },
      { name: 'full', value: 999 },
    ],
    components: [
      { name: 'button', variants: 3 },
      { name: 'chip', variants: 2 },
      { name: 'input', variants: 2 },
      { name: 'stepper' },
      { name: 'option card', variants: 2 },
      { name: 'address card', variants: 2 },
      { name: 'saved item card' },
      { name: 'top bar' },
      { name: 'bottom nav', variants: 4 },
      { name: 'snackbar' },
      { name: 'status bar' },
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
  // page colours, derived from the brand's primary (deep forest)
  theme: { ink: '#06130c', ink2: '#091a11', ink3: '#0e2418', line: '#b39457' },
  tones: ['#8fbf9f', '#cfd9d4', '#3f7a57', '#b39457'],
  device: 'desktop',
  domain: 'premiumullu.in',
  cover: {
    front: { image: 'ullu-home.jpg', path: '/' },
    left: { image: 'ullu-product.jpg', path: '/shop/cbd-relief-oil' },
    right: { image: 'ullu-learn.jpg', path: '/learn/hemp-101' },
  },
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

  glance: {
    problem: 'hemp is confused with marijuana, the law is unclear and dosing is guesswork, so buying it feels like a leap of faith.',
    did: ['surveys & interviews', 'legal desk research', '4 customer segments', 'a business model canvas', 'brand & website', '13 screens'],
    stats: [
      { value: '58%', label: 'of daily symptom sufferers in the segment research report anxiety' },
      { value: '1985', label: 'the law that still shapes what can be sold' },
      { value: '6', label: 'trust signals on every page, from the age gate to lab reports' },
    ],
    outcome: 'a store that explains the science, the dose and the law before the cart, with thc levels and a lab report on every product.',
  },

  process: [
    { stage: 'discover', title: 'research & the law', icon: 'search', did: 'ran surveys and interviews, and read what the law actually allows.', keys: ['method', 'stakeholders', 'landscape', 'answers'] },
    { stage: 'define', title: 'segments & business model', core: true, icon: 'target', did: 'named four customer segments and three archetypes, and mapped the business model.', keys: ['insights', 'archetypes', 'canvas', 'journeyMap', 'tension', 'pains', 'principles'] },
    { stage: 'ideate', title: 'journeys', icon: 'lightbulb', did: 'planned six pages with one trust layer and four journeys, from first visit to refill.', keys: ['ia', 'userFlows', 'whyApp'] },
    { stage: 'design', title: 'brand & screens', icon: 'pen', did: 'designed a learn-first buying flow, the brand and 13 screens.', keys: ['flow', 'system', 'screens'] },
    { stage: 'reflect', title: 'reflect', icon: 'quote', did: 'looked back at what worked and what comes next.', keys: ['coverage', 'impact', 'reflection'] },
  ],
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
    heading: 'three opportunities, two ground rules',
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
    note: 'sources: the 58 / 49 / 39% figures are secondary research quoted in the 2022 presentation (its customer-segment slide); the presentation does not name the original study. the other signals come from its surveys and interviews, and from the legal timeline above.',
    rows: [
      {
        stat: '58%',
        finding: 'of daily symptom sufferers in the segment research report anxiety (49% depression, 39% arthritis)',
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

  ia: {
    heading: 'six pages, one trust layer',
    sub: 'the header follows the buyer’s questions — what is it, is it legal, who makes it — before the bag.',
    root: 'premiumullu.in · past the 18+ gate',
    sections: [
      { title: 'collection', why: 'shop by need, not by category', nodes: ['shop by need: sleep, stress, pain, nutrition', 'filter by format & strength', 'first-timer friendly · thc-free', '60-second quiz', 'product page', 'dosage ladder', 'lab report (coa)'] },
      { title: 'hemp 101', why: 'myths answered before the sale', nodes: ['one plant, two crops', 'hemp vs marijuana', 'myths, checked', 'how cbd works', 'where to start', 'dosage guide', 'journal'] },
      { title: 'is it legal?', why: 'the doubt that blocks the sale', nodes: ['the short answer', 'the law, 1985 → today', 'what you can and can’t do', 'questions we get asked'] },
      { title: 'our story', why: 'who grows it, who tests it', nodes: ['himalayan origin', 'farmers → extraction → lab', 'our values'] },
      { title: 'bag & checkout', why: 'no surprises at the till', nodes: ['free-delivery progress', '18+ check', 'pairs well with', 'upi, card, netbanking, cod', 'plain packaging', 'order tracking'] },
      { title: 'account', why: 'refills without searching again', nodes: ['google or phone otp', 'orders · reorder', 'subscriptions', 'lab reports', 'dosage log', 'saved · addresses'] },
    ],
    global: {
      label: 'on every page — the trust layer',
      items: ['18+ age gate on arrival', 'thc & cbd on every product card', 'a certificate for every batch', 'legal status on every product', 'plain packaging by default', 'clear, non-medical claims'],
    },
  },

  userFlows: {
    heading: 'four journeys, start to refill',
    sub: 'from a first visit to a third bottle — each one answers a doubt before asking for a step.',
    items: [
      {
        title: 'first purchase',
        trigger: 'a student hears cbd might help with exam stress.',
        outcome: 'a first-timer product in the bag, with a dose they understand.',
        steps: [
          { kind: 'decision', title: 'are you 18 or older?', yes: { title: 'welcome in', body: 'the home page, myth vs fact up front.' }, no: { title: 'polite exit', body: 'no browsing — come back at 18.', end: true } },
          { kind: 'screen', title: 'shop by need', body: 'stress & mood, filtered to first-timer friendly.' },
          { kind: 'decision', title: 'knows what to pick?', yes: { title: 'product page', body: 'thc < 0.3%, cbd per ml, the batch certificate.' }, no: { title: '60-second quiz', body: 'a few questions → a gentle, low-dose pick.' } },
          { kind: 'screen', title: 'dosage ladder', body: 'start low, go slow — the first week in drops.' },
          { kind: 'screen', title: 'bag', body: 'an 18+ check and free-delivery progress.' },
        ],
      },
      {
        title: 'convincing family',
        trigger: 'a caregiver’s mother refuses anything that sounds like cannabis.',
        outcome: 'the family is convinced by evidence, not a sales pitch.',
        steps: [
          { kind: 'screen', title: 'hemp 101', body: 'one plant, two crops — hemp and marijuana side by side.' },
          { kind: 'screen', title: 'myths, checked', body: 'the common myths, answered in plain words.' },
          { kind: 'decision', title: 'still worried about the law?', yes: { title: 'is it legal?', body: 'the short answer, then the law from 1985 to today.' }, no: { title: 'straight to the product', body: 'legal status sits on every product page too.' } },
          { kind: 'screen', title: 'lab report (coa)', body: 'batch ul-2611: thc 0.08%, tested in dehradun.' },
          { kind: 'outcome', title: 'add to bag', body: 'a product with its proof attached.' },
        ],
      },
      {
        title: 'checkout',
        trigger: 'two products in the bag, ready to pay.',
        outcome: 'paid in a minute, delivered in a plain box, dose guided.',
        steps: [
          { kind: 'screen', title: 'bag', body: 'order summary, pairs well with, free delivery over ₹999.' },
          { kind: 'decision', title: 'signed in?', yes: { title: 'saved address', body: 'confirm it, or tap change.' }, no: { title: 'phone otp or google', body: 'or continue with email.' } },
          { kind: 'decision', title: 'how to pay?', yes: { label: 'upi', title: 'upi', body: 'instant, the most popular — shown first.' }, no: { label: 'other', title: 'card, netbanking or cod', body: 'cash on delivery adds a ₹49 fee.' } },
          { kind: 'screen', title: 'order confirmed', body: 'tracking: packed in a plain box, out for delivery.' },
          { kind: 'decision', title: 'turn on dose reminders?', yes: { title: 'reminders on', body: 'the first two weeks, guided.' }, no: { title: 'keep shopping', body: 'reminders stay in the account.' } },
        ],
      },
      {
        title: 'refill',
        trigger: 'two weeks in, the bottle is running low.',
        outcome: 'a refill in one tap, at a dose that works.',
        steps: [
          { kind: 'screen', title: 'account', body: 'orders, subscriptions and the dosage log.' },
          { kind: 'screen', title: 'dosage log', body: '10 drops a night — sleep rated 4/5.' },
          { kind: 'decision', title: 'is the dose working?', yes: { title: 'keep the dose', body: 'same strength, same drops.' }, no: { title: 'dosage guide', body: 'step up slowly, one rung at a time.' } },
          { kind: 'decision', title: 'reorder how?', yes: { label: 'once', title: 'reorder', body: 'one tap from past orders.' }, no: { label: 'regularly', title: 'subscribe', body: 'refills on a schedule you can pause.' } },
        ],
      },
    ],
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
    source: 'summarised from the text and colour styles of the 2026 screens in figma. the screens were built in html first, so the sizes are grouped into the tiers shown here rather than named tokens.',
    typefaces: [
      { name: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 300, italic: true, role: 'display, headings & prices', styles: 'light · light italic · regular' },
      { name: 'DM Sans', family: "'DM Sans', system-ui, sans-serif", weight: 500, role: 'interface & reading', styles: 'regular · medium · semibold · bold' },
    ],
    type: [
      { token: 'display / hero', font: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 300, size: 88, line: 88, sample: 'The plant India', italicTail: 'misunderstood.' },
      { token: 'display / numeral', font: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 300, size: 76, line: 76, sample: '1985' },
      { token: 'display / section', font: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 300, size: 68, line: 68, sample: 'Start low.', italicTail: 'Go slow.' },
      { token: 'heading / large', font: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 300, size: 56, line: 56, sample: 'What’s in the bottle.' },
      { token: 'heading / product', font: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 400, size: 32, line: 36, sample: 'CBD Relief Oil' },
      { token: 'price', font: 'Newsreader', family: "'Newsreader', Georgia, serif", weight: 400, size: 24, line: 32, sample: '₹1,499' },
      { token: 'body / large', font: 'DM Sans', family: "'DM Sans', sans-serif", weight: 400, size: 20, line: 32, sample: 'Do I need a prescription?' },
      { token: 'body', font: 'DM Sans', family: "'DM Sans', sans-serif", weight: 400, size: 16, line: 24, sample: 'Full spectrum · 500 mg · 30 ml' },
      { token: 'label', font: 'DM Sans', family: "'DM Sans', sans-serif", weight: 600, size: 16, line: 24, sample: 'Take the quiz' },
      { token: 'caption', font: 'DM Sans', family: "'DM Sans', sans-serif", weight: 500, size: 12, line: 20, sample: 'Batch UL-2611' },
      { token: 'navigation', font: 'DM Sans', family: "'DM Sans', sans-serif", weight: 400, size: 12, line: 20, tracking: '0.22em', upper: true, sample: 'Is it legal?' },
    ],
    colors: [
      { group: 'brand', hex: '#114027', name: 'forest' },
      { group: 'brand', hex: '#0B2C1B', name: 'deep forest' },
      { group: 'brand', hex: '#082215', name: 'night' },
      { group: 'brand', hex: '#CFD9D4', name: 'mint' },
      { group: 'accent', hex: '#B39457', name: 'brass' },
      { group: 'accent', hex: '#7A5A1F', name: 'bronze' },
      { group: 'surface', hex: '#F5F2EA', name: 'paper' },
      { group: 'surface', hex: '#FFFFFF', name: 'white' },
      { group: 'text', hex: '#121212', name: 'ink' },
      { group: 'text', hex: '#5D6A63', name: 'moss grey' },
      { group: 'status', hex: '#A5352B', name: 'brick' },
    ],
    contrast: [
      { fg: '#121212', bg: '#F5F2EA', label: 'ink on paper' },
      { fg: '#F5F2EA', bg: '#114027', label: 'paper on forest' },
      { fg: '#5D6A63', bg: '#F5F2EA', label: 'moss grey on paper' },
      { fg: '#B39457', bg: '#0B2C1B', label: 'brass on deep forest' },
    ],
    principles: ['honest', 'consistent', 'educational', 'responsible'],
  },

  liveProduct: {
    heading: 'pick it up and try it.',
    site: 'ullu-site/index.html',
    sub: 'the product page, built to work: drag the bottle to tilt it, switch oils, find your first dose on the ladder and fill the bag.',
  },
  screens: {
    heading: 'final designs',
    sub: 'the 2026 website — six core pages, eight supporting screens.',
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
        { image: 'ullu-quiz.jpg', path: '/quiz', title: '60-second quiz', body: 'four questions, one product and a starting dose.' },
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
  // page colours, derived from the brand's primary (navy)
  theme: { ink: '#090f1d', ink2: '#0c1426', ink3: '#121b33', line: '#8fb0ff' },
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

  glance: {
    problem: 'families of undertrials follow cases written for lawyers: 128 courtrooms, unexplained status codes and wasted trips to tihar.',
    did: ['5 family interviews', '3 legal aid lawyers', 'court & prison visits', 'a heuristic review of ecourts', 'a redesign in six languages', 'a cognitive walkthrough'],
    stats: [
      { value: '0/5', label: 'families could explain “senp” on their case status' },
      { value: '5/5', label: 'made two or more wasted trips to tihar' },
      { walkthrough: true, label: 'walkthrough checks passed: live app → redesign' },
    ],
    outcome: 'an ecourts redesign that asks your language first, decodes every status and puts the next date and room before anything else.',
  },

  process: [
    { stage: 'discover', title: 'fieldwork', core: true, icon: 'search', did: 'interviewed five families and three legal aid lawyers, and visited courts and a prison.', keys: ['method', 'stakeholders', 'landscape', 'answers'] },
    { stage: 'define', title: 'insights', icon: 'target', did: 'drew five insights from the fieldwork and two archetypes.', keys: ['insights', 'archetypes', 'journeyMap', 'tension', 'pains', 'principles'] },
    { stage: 'ideate', title: 'review & structure', icon: 'lightbulb', did: 'reviewed the ecourts app against the heuristics, then planned five sections and five key moments.', keys: ['audit', 'ia', 'userFlows'] },
    { stage: 'design', title: 'redesign', icon: 'pen', did: 'redesigned the app in six languages, and set it side by side with the original.', keys: ['whyApp', 'system', 'compare'] },
    { stage: 'test', title: 'walkthrough', icon: 'flask', did: 'walked three tasks through as savitri, old app against new.', keys: ['walkthrough'] },
    { stage: 'reflect', title: 'reflect', icon: 'quote', did: 'looked back at what worked and what comes next.', keys: ['coverage', 'impact', 'reflection'] },
  ],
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
      { step: 'remand', pain: '128 courtrooms in three blocks, and nothing tells a family which room is theirs.' },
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
      'can the first step be obvious to someone who reads no english?',
    ],
    stats: [
      { value: 5, label: 'families interviewed' },
      { value: 3, label: 'legal aid lawyers' },
      { value: 6, label: 'usability issues rated' },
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
      { year: '91%', title: 'are undertrials', body: 'of delhi’s prisoners are still waiting for trial.' },
      { year: '14k+', title: 'in a jail built for 5,200', body: 'tihar holds nearly three times its capacity, so visits are rationed.' },
      { year: '128', title: 'courtrooms at saket', body: 'across three blocks; legal aid is in block b.' },
      { year: '60–70%', title: 'hearings adjourned', body: 'so undertrials wait two to three years.' },
    ],
    note: 'public figures: india justice report 2025 (undertrials), tihar headcount as of dec 2023. field numbers come from five families and three legal aid lawyers.',
  },

  insights: {
    heading: 'five things the fieldwork made obvious',
    sub: 'three of them pointed straight at the ecourts app.',
    note: 'sources: interviews with 5 families and 3 dlsa saket lawyers, and the saket court layout (128 courtrooms, 3 blocks).',
    rows: [
      { stat: '128', finding: 'courtrooms across three blocks at saket — families need the block and room before they travel.', meaning: 'the building is the first barrier.', decision: 'show block and room with the case; never ask twice.' },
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
      { name: 'savitri devi, 42', from: 'domestic worker · govindpuri', goal: 'follow her husband’s case and visit him in tihar without losing a day’s wage.', friction: 'reads no english; every court paper she gets is in english. never used ecourts.', answer: 'one obvious action, in hindi, explaining the slip she holds.' },
      { name: 'mohammed irfan, 55', from: 'retired tailor · okhla', goal: 'know his son’s next hearing and what happened last.', friction: 'reads urdu, not english.', answer: 'urdu, big targets and a case that updates itself.' },
    ],
  },

  ia: {
    heading: 'five sections, five opportunities',
    sub: 'each top-level section answers one opportunity area from the research.',
    root: 'nyay setu · saket court support',
    sections: [
      { title: 'emergency guide', tab: 'home', why: 'the first 24 hours after an arrest', nodes: ['rights at arrest', 'first 24 hours', 'who to call', 'south delhi → saket', 'fir — your rights', 'dlsa saket contact', 'nalsa 15100'] },
      { title: 'case tracker', tab: 'my cases', why: 'hearings without calling the lawyer', nodes: ['add case', 'hearing date + block', 'status decoder', 'adjournment alerts', 'case history', 'verdict guide'] },
      { title: 'document guides', tab: 'help', why: 'papers written for lawyers, explained', nodes: ['bail order', 'remand order', 'charge sheet', 'court summons', 'ecourts decoder', 'glossary'] },
      { title: 'saket + tihar', tab: 'help', why: 'the right block, gate and day', nodes: ['saket court map', 'block a / b / c guide', 'dlsa office location', 'tihar jail no. 8', 'e-mulakat guide', 'visit checklist'] },
      { title: 'after verdict', tab: 'help', why: 'what to do once it ends', nodes: ['bail process', 'surety guide', 'your rights', 'nalsa scheme', 'after verdict'] },
    ],
    app: {
      label: 'how it lands in the ecourts redesign',
      tabs: [
        { title: 'home', color: '#8fb0ff', holds: 'find your case, free legal aid (15100) and guides to your papers.' },
        { title: 'my cases', color: '#9fdcb0', holds: 'the case tracker: next date, block and room, decoded status, reminders.' },
        { title: 'today', color: '#f3c97a', note: 'new · from the walkthrough', holds: 'the cause list — is your case listed, and where.' },
        { title: 'help', color: '#d7a6ff', holds: 'document guides, saket and tihar visits, and what to do after a verdict.' },
      ],
    },
  },

  userFlows: {
    heading: 'five moments that matter',
    sub: 'one flow per crisis point in the journey, in plain hindi by default.',
    items: [
      {
        title: 'arrest crisis',
        trigger: 'someone in the family has just been arrested.',
        outcome: 'the family knows their rights, has free legal help and the first court date.',
        steps: [
          { kind: 'screen', title: 'home', body: 'an emergency banner: “koi giraftaar hua?”' },
          { kind: 'screen', title: 'emergency guide', body: 'four steps in hindi, from arrest to saket court.' },
          { kind: 'decision', title: 'needs free legal help?', yes: { title: 'call dlsa', body: 'block b, ground floor · nalsa 15100, one tap.' }, no: { title: 'set up the case', body: 'name and district, optional; hearing reminders on.' } },
          { kind: 'screen', title: 'case tracker', body: '14 jan, 11 am · block b, room 47 · alert set.' },
          { kind: 'system', title: 'ecourts / njdg lookup', body: 'case found by name and district.' },
        ],
      },
      {
        title: 'case tracker',
        trigger: 'a returning family checks on the next hearing.',
        outcome: 'a wasted trip saved — or the right room, on the right day.',
        steps: [
          { kind: 'screen', title: 'home', body: 'case card: block b, room 47, in 4 days.' },
          { kind: 'screen', title: 'case tracker', body: 'full history, with “iska matlab?” beside every status.' },
          { kind: 'decision', title: 'status code clear?', yes: { title: 'reminder sent', body: 'a push the day before, with an sms fallback.' }, no: { title: 'status explainer', body: 'senp = hearing moved to the next date.' } },
          { kind: 'decision', title: 'hearing adjourned?', yes: { title: 'trip saved', body: '“don’t go today” — the new date updates itself.' }, no: { title: 'attend court', body: 'block b, room 47, with saket directions.' } },
          { kind: 'system', title: 'ecourts / njdg sync', body: 'status refreshed after every hearing.' },
        ],
      },
      {
        title: 'document guide',
        trigger: 'the family is handed an english legal document.',
        outcome: 'they understand what it says and what happens next.',
        steps: [
          { kind: 'screen', title: 'home', body: '“kaagaz samjhein?” quick access.' },
          { kind: 'screen', title: 'document selector', body: 'six types, bail order first.' },
          { kind: 'decision', title: 'which document?', yes: { label: 'bail order', title: 'bail order explainer', body: 'what “bail denied” means, the grounds, the 30-day re-apply rule.' }, no: { label: 'remand · status', title: 'remand or ecourts decoder', body: '14-day custody explained; 20 status codes in plain hindi.' } },
          { kind: 'screen', title: 'share on whatsapp', body: 'a lawyer can send any guide in one tap.' },
        ],
      },
      {
        title: 'tihar visit',
        trigger: 'the family wants to visit tihar jail no. 8.',
        outcome: 'a visit booked first time, with the right documents.',
        steps: [
          { kind: 'screen', title: 'home', body: 'a “tihar no. 8 visit plan” card.' },
          { kind: 'screen', title: 'tihar jail no. 8', body: 'mon · wed · fri, 10 am–12 pm, gate no. 8.' },
          { kind: 'decision', title: 'book online?', yes: { title: 'e-mulakat guide', body: 'step by step in hindi, with labelled screenshots.' }, no: { title: 'visit checklist', body: 'aadhaar + relation proof, no phone, gate 8.' } },
          { kind: 'decision', title: 'has all documents?', yes: { title: 'visit set', body: 'slot confirmed by sms.' }, no: { title: 'alternatives', body: 'voter id or ration card, then back to the checklist.' } },
        ],
      },
      {
        title: 'after the verdict',
        trigger: 'ecourts shows the case is decided — acquitted.',
        outcome: 'the family leaves with dignity, knowing about compensation; the case is archived.',
        steps: [
          { kind: 'system', title: 'status change detected', body: 'ecourts status → acquitted.' },
          { kind: 'screen', title: 'verdict card', body: '“bari ho gayi! aage kya karein?”' },
          { kind: 'screen', title: 'post-verdict guide', body: 'three parts: immediate steps, nalsa, support.' },
          { kind: 'decision', title: 'what do they need?', yes: { label: 'papers', title: 'documents & release', body: 'saket copy counter, block b; tihar release process.' }, no: { label: 'help', title: 'nalsa & support', body: 'compensation, who qualifies, 15100; ngo and counselling contacts.' } },
          { kind: 'outcome', title: 'case archived', body: 'with an anonymous feedback option.' },
        ],
      },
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
    sub: 'calm and official, with colour saved for case status — and room for six scripts.',
    source: 'read from the redesign’s source css: its colour variables, type sizes, radii and components.',
    typefaces: [
      { name: 'Satoshi', family: "'Satoshi', system-ui, sans-serif", weight: 600, role: 'latin interface', styles: 'medium · semibold · bold' },
      { name: 'Noto Sans', family: "'Noto Sans Devanagari', sans-serif", weight: 600, sample: 'अआ', role: 'devanagari, gurmukhi & bengali; noto naskh for urdu', styles: 'regular · semibold · bold' },
    ],
    type: [
      { token: 'language title', font: 'Noto Sans Devanagari', family: "'Noto Sans Devanagari', sans-serif", weight: 700, size: 32, line: 40, sample: 'अपनी भाषा चुनें' },
      { token: 'key date', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 26, sample: 'Wed, 14 January' },
      { token: 'page title', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 24, sample: 'Find your case' },
      { token: 'screen title · figure', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 22, sample: 'B-47' },
      { token: 'section heading', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 700, size: 17, sample: 'Free legal help' },
      { token: 'body · button · input', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 600, size: 16, sample: 'Find my case' },
      { token: 'list item', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 600, size: 15.5, sample: 'Saket District Court' },
      { token: 'small', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 400, size: 13, sample: 'South Delhi · Blocks A–C' },
      { token: 'eyebrow · pill', font: 'Satoshi', family: "'Satoshi', sans-serif", weight: 600, size: 12, tracking: '0.08em', upper: true, sample: 'Pending' },
    ],
    colors: [
      { group: 'brand', hex: '#14213D', name: 'navy' },
      { group: 'brand', hex: '#1E2F55', name: 'navy 2' },
      { group: 'brand', hex: '#1D4ED8', name: 'blue' },
      { group: 'brand', hex: '#E8EEFC', name: 'blue soft' },
      { group: 'surface', hex: '#F6F5F1', name: 'mist' },
      { group: 'surface', hex: '#FFFFFF', name: 'white' },
      { group: 'surface', hex: '#E7E5DF', name: 'line' },
      { group: 'text', hex: '#4B5468', name: 'ink 2' },
      { group: 'text', hex: '#7A8191', name: 'ink 3' },
      { group: 'status', hex: '#FEF3C7', name: 'pending', ink: '#8A5A00' },
      { group: 'status', hex: '#DCFCE7', name: 'decided', ink: '#166534' },
      { group: 'status', hex: '#DBEAFE', name: 'today', ink: '#1D4ED8' },
    ],
    contrast: [
      { fg: '#14213D', bg: '#F6F5F1', label: 'navy on mist' },
      { fg: '#FFFFFF', bg: '#1D4ED8', label: 'white on blue' },
      { fg: '#8A5A00', bg: '#FEF3C7', label: 'pending pill' },
      { fg: '#7A8191', bg: '#FFFFFF', label: 'ink 3 on white' },
    ],
    radius: [
      { name: 'icon button', value: 12 },
      { name: 'button · field', value: 16 },
      { name: 'card', value: 20 },
      { name: 'chip · pill', value: 999 },
    ],
    targets: [
      { name: 'icon button', value: 40 },
      { name: 'primary button', value: 54 },
      { name: 'text field', value: 56 },
    ],
    components: [
      { name: 'button', variants: 3, note: 'primary · dark · ghost' },
      { name: 'status pill', variants: 3, note: 'pending · decided · today' },
      { name: 'language card' },
      { name: 'segmented control' },
      { name: 'text field' },
      { name: 'chip' },
      { name: 'card' },
      { name: 'top bar' },
      { name: 'tab bar', variants: 4 },
    ],
    chipsLabel: 'six languages, each in its own script',
    principles: ['हिन्दी', 'english', 'ਪੰਜਾਬੀ', 'বাংলা', 'मराठी', 'اردو'],
  },

  compare: {
    heading: 'before & after',
    sub: 'the second pass, redrawn around savitri, against the live app.',
    items: [
      { title: 'language: asked first, in her script', before: 'ecourts-home-before.jpg', after: ['ecourts-v2-language.jpg'], was: ['several languages on offer, but nothing on the home screen points to them', 'the way in is labelled in english — the one language she can’t read'], now: ['six languages, each in its own script', 'a listen button', 'switchable from every screen'] },
      { title: 'home: one clear starting point', before: 'ecourts-home-before.jpg', after: ['ecourts-v2-home.jpg'], was: ['everything on one flat page', 'a stray “b2” and two disclaimers', 'court type hidden in the title'], now: ['find your case first, explained in one line', '“no number?” → search by name or fir', 'today’s list, one tap away', 'free legal aid and plain guides'] },
      { title: 'find & read your case', before: 'ecourts-find-before.jpg', after: ['ecourts-v2-find.jpg', 'ecourts-v2-case.jpg'], was: ['nine search types in one grid', 'legal terms with no explanation', 'raw status codes like senp'], now: ['a drawing shows where the cnr is', 'a live length check and audio captcha', 'next hearing first: date and room', 'status codes in plain words, in hindi too'] },
      { title: 'cause list: choose once, then just look', before: 'ecourts-cause-before.jpg', after: ['ecourts-v2-court.jpg', 'ecourts-v2-today.jpg'], was: ['four required fields', 'buttons that look disabled', 'court chosen again every visit'], now: ['court picked once, remembered', 'a today tab — no form', '“your case is listed today”, with number and room', 'your case highlighted in the list'] },
      { title: 'my cases: guidance instead of silence', before: 'ecourts-cases-before.jpg', after: ['ecourts-v2-cases-empty.jpg', 'ecourts-v2-cases.jpg'], was: ['one grey line', 'no explanation, no action', 'import hidden in the menu'], now: ['an empty state that previews a saved case', 'find a case and import, right below', 'next date, room and last update in plain words', 'reminders and tihar visit days'] },
    ],
  },

  walkthrough: {
    heading: 'walking it through as savitri',
    sub: 'three tasks, four questions at every step — old app vs redesign.',
    persona: 'savitri has a court slip, reads no english and has never used ecourts. she wants to find the case, know if it’s listed today, and keep following it.',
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
            old: { marks: ['pass', 'fail', 'fail', 'pass'], note: 'the app has a hindi option, but nothing on the home screen shows it, and the way in is labelled in english.' },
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

export const caseStudies = {
  woodpickers: { ...woodpickers, ...research.woodpickers },
  'premium-ullu': { ...premiumUllu, ...research['premium-ullu'] },
  'nyay-setu': { ...nyaySetu, ...research['nyay-setu'] },
  'better-place': { ...betterPlace, ...research['better-place'] },
}
