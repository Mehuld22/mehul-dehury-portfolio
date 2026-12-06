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

export const caseStudies = { woodpickers }
