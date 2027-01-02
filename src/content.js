export const links = {
  getInTouch: 'https://drive.google.com/drive/folders/1RZEFbbhnMr_p1m9fetlFrH8FXoJAxm39',
  linkedin: 'https://www.linkedin.com/in/mehul-dehury-925ba2220/',
}

export const hero = {
  eyebrow: 'mehul dehury — designer',
  // *word* = set in the serif italic
  title: 'designing *products* and *campaigns*, starting with the people who use them.',
  headline: 'passionate about crafting meaningful digital interactions and elevating user experiences.',
  highlight: ['meaningful', 'digital', 'interactions'],
  meta: [
    { k: 'discipline', v: 'product & communication design' },
    { k: 'based in', v: 'new delhi, india' },
    { k: 'latest', v: 'head of communication design, coca-cola ahm ’26' },
    { k: 'status', v: 'available for work' },
  ],
}

export const approach = {
  text: 'designing at the intersection of user behavior and business outcomes',
  left: 'user behavior',
  right: 'business outcomes',
}

export const clients = {
  heading: 'designed solutions built for users — and used by thousands.',
  // crop = visible-ink box inside the file (x0, y0, x1, y1); aspect/density of that box drive optical sizing
  logos: [
    { name: '91 Astrology', via: '91wheels · 2024', note: 'redesigned the app and site — the revamped prediction widgets lifted engagement by 200%.', image: 'logo-91.png', width: 54, crop: [0.118, 0.026, 0.872, 0.989], aspect: 0.83, density: 0.52 },
    { name: 'Internshala', via: 'teaching assistant · 2023', note: 'founding teaching assistant for ui/ux — 500+ student projects reviewed, 12 students placed.', image: 'logo-internshala.png', width: 102, crop: [0.053, 0.165, 0.938, 0.68], aspect: 4.04, density: 0.23 },
    { name: 'Morris Garages', via: 'verdis · 2024', note: 'a client of the b2b supply chain platform i designed screens for at verdis.', href: '#/work/verdis', image: 'logo-mg.svg', width: 50, aspect: 1.07, density: 0.51 },
    { name: 'Honda', via: 'verdis · 2024', note: 'another client of the verdis platform — modular ui built to one system.', href: '#/work/verdis', image: 'logo-honda.svg', width: 58, aspect: 1.14, density: 0.41 },
    { name: 'Binge Networks', via: 'client work', note: 'a creator dashboard — titles, earnings and reporting — with its own design system.', href: '#/work/binge-networks', image: 'logo-binge.png', width: 60, aspect: 1.1, density: 0.28 },
    { name: 'Foreantech', via: 'ux intern · 2022', note: 'my first design internship — research and brainstorms turned into wireframes.', image: 'logo-foreantech.png', width: 70, aspect: 1.77, density: 0.23 },
  ],
}

export const experience = {
  heading: 'recent frequencies',
  lead: 'worked as the',
  role: 'head – communication design (perfect pitch)',
  body: 'for the coca-cola all hands meet 2026 in udaipur, overseeing the project’s design and communication requirements from concept to execution.',
  // creatives delivered for the campaign, as on linkedin
  designed: 162,
  stats: [
    { value: '03', label: 'campaign phases' },
    { value: '11', label: 'finals shown here' },
    { value: '04', label: 'formats — emailers, posters, gifs, guides' },
    { value: '02', label: 'days in udaipur' },
  ],
  // finalised graphics only (no caricatures of colleagues) from the AHM '26 "Gameplan" campaign, told in the order employees saw it
  // highlight: one of the four shown before 'see all' (at least one from every phase)
  phases: [
    {
      id: 'buildup',
      label: 'build-up',
      note: 'building excitement in the weeks before the event.',
      items: [
        { highlight: true, src: 'coke/theme-launch.gif', w: 1200, h: 1500, title: 'what does gameplan mean to you?', kind: 'theme launch', motion: true },
        { src: 'coke/playlist.gif', w: 1200, h: 1500, title: 'every great gameplan starts with the right soundtrack', kind: 'playlist emailer', motion: true },
        { src: 'coke/know-before.jpg', w: 1600, h: 1037, title: 'know before you go', kind: 'destination emailer', wide: true },
        { src: 'coke/emcee.jpg', w: 1515, h: 1600, title: 'ready for your mic drop moment?', kind: 'emcee call-out' },
        { highlight: true, src: 'coke/app-download.jpg', w: 993, h: 1600, title: '#ahm26goesviral', kind: 'event app launch' },
      ],
    },
    {
      id: 'lineup',
      label: 'line-up reveals',
      note: 'silhouette teasers that turned the speaker and artist line-up into a guessing game.',
      items: [
        { src: 'coke/speakers-day1.jpg', w: 659, h: 1600, title: 'the stars of indian cricket & indie pop', kind: 'speaker teaser · day 1' },
        { src: 'coke/speakers-day2.jpg', w: 822, h: 1600, title: 'two icons. one stage.', kind: 'speaker teaser · day 2' },
        { src: 'coke/lineup.jpg', w: 791, h: 1600, title: 'crack the line-up', kind: 'performer teaser' },
        { highlight: true, src: 'coke/kakkar-teaser.jpg', w: 1200, h: 1600, title: 'guess who’s performing at ahm’26?', kind: 'artist teaser' },
      ],
    },
    {
      id: 'wrap',
      label: 'wrap-up',
      note: 'closing the loop after the event — results and the moments people talked about.',
      items: [
        { src: 'coke/face-off-results.jpg', w: 735, h: 1600, title: 'winner announcement', kind: 'results mailer' },
        { highlight: true, src: 'coke/manganiyar.jpg', w: 1082, h: 1600, title: 'the manganiyar seduction', kind: 'performance recap' },
      ],
    },
  ],
}

export const work = {
  caseStudies: {
    id: 'work',
    label: 'case studies',
    heading: 'pixels with purpose',
    sub: 'four projects taken end to end — the research, the strategy and the screens that came out of it.',
    projects: [
      {
        slug: 'better-place',
        title: 'better place',
        description: 'Better Place is UX research and a final app design that helps people find NGOs to volunteer with, and uses rewards and friends to keep them coming back.',
        href: '#/work/better-place',
        kind: 'phones',
        images: [],
        codedScreens: ['home', 'ngo', 'done'],
        tint: '#f29bb9',
        tags: ['ux research', 'mobile app'],
      },
      {
        slug: 'nyay-setu',
        title: 'nyay setu',
        description: 'Field research with families of undertrials at Saket court and Tihar, and a redesign of the eCourts Services app tested through a cognitive walkthrough.',
        href: '#/work/nyay-setu',
        kind: 'phones',
        frame: true,
        images: ['ecourts-v2-case.jpg', 'ecourts-v2-home.jpg', 'ecourts-v2-today.jpg'],
        tint: '#8fb0ff',
        tags: ['ux research', 'app redesign'],
      },
      {
        slug: 'premium-ullu',
        title: 'premium ullu',
        description: 'Premium Ullu is a hemp and CBD brand and online store that explains the science, the dosage and the law before it asks for a sale.',
        href: 'https://www.figma.com/design/Pd9zv6wajGXdsIoDtqV8Oo/Premium-Ullu?node-id=0-1&t=Wl1giNBSHBxrlBzi-1',
        kind: 'laptop',
        frame: true,
        images: ['ullu-home.jpg'],
        tint: '#8fbf9f',
        tags: ['branding', 'e-commerce'],
      },
      {
        slug: 'woodpickers',
        title: 'woodpicker’s',
        description: 'Woodpicker’s is an innovative app that lets you easily purchase wood customized to your preferred type and dimensions.',
        href: 'https://www.figma.com/design/yL7m0RCJEz8L1aLTxqzJO0/Woodpicker-s-Design-File?node-id=0-1&t=lHcPXG5EOyznj7rV-1',
        kind: 'phones',
        images: ['wp-welcome.png', 'wp-home.png', 'wp-product.png'],
        tint: '#c0793a',
        tags: ['e-commerce', 'mobile app'],
      },
    ],
  },
  realWork: {
    id: 'real-work',
    label: 'real work',
    heading: 'shipped for clients',
    sub: 'interfaces designed with real teams, for real users — b2b platforms and dashboards.',
    projects: [
      {
        slug: 'verdis',
        title: 'verdis',
        description: 'Contributed to a B2B SaaS platform for clients like MG and Honda by implementing modular UI and standardized design systems for consistency.',
        href: 'https://www.figma.com/design/R4x7Mop3foAAKd6a5uOxSb/Verdis-Design---MG-Module-s?node-id=1-2017&t=wp1N9uqXBRjpuPGj-1',
        kind: 'laptop',
        images: ['verdis.png'],
        screen: 'verdis', // redrawn in code (Screens.jsx)
        tint: '#3b82f6',
        // card colours, taken from the product's own blue
        theme: { ink2: '#0a1120', line: '#7aa5ff' },
        // pieces of the real interface that float around the laptop
        chips: [
          { kind: 'select', text: 'Select Model' },
          { kind: 'button', text: 'Raise Request', color: '#1463ff' },
        ],
        tags: ['b2b saas', 'modular ui'],
        client: 'for mg & honda',
        url: 'verdis · planning',
        reel: [
          { src: 'rw/verdis-dashboard.jpg', label: 'planning home' },
          { src: 'rw/verdis-demand-analysis.jpg', label: 'demand analysis & trending' },
          { src: 'rw/verdis-distribution.jpg', label: 'distribution & replenishment' },
          { src: 'rw/verdis-config.jpg', label: 'configuration & schedule' },
        ],
      },
      {
        slug: 'binge-networks',
        title: 'binge networks',
        description: 'The Binge Networks Client Earnings Dashboard streamlines client interactions with tools for deal memos, licensing management, earnings reports, and content uploads.',
        href: 'https://www.figma.com/design/yd20zjnArTFwp9NXEOqqX7/Binge-Networks?node-id=0-1&t=igC8f3LZl7sIq7v8-1',
        kind: 'laptop',
        images: ['binge.png'],
        screen: 'binge',
        tint: '#ec1c8c',
        // card colours, taken from the dashboard's magenta
        theme: { ink2: '#120a0f', line: '#ff5cae' },
        chips: [
          { kind: 'upload', text: 'Drag And Drop Files To Upload' },
          { kind: 'button', text: 'Video', color: '#ec008c' },
        ],
        tags: ['dashboard', 'media'],
        client: 'for binge networks',
        url: 'binge · client earnings',
        reel: [
          { src: 'rw/binge-titles.jpg', label: 'title library' },
          { src: 'rw/binge-deals.jpg', label: 'my deals' },
          { src: 'rw/binge-memo-sign.jpg', label: 'deal memo & signing' },
          { src: 'rw/binge-reporting.jpg', label: 'reporting' },
        ],
      },
    ],
  },
}

export const services = {
  heading: 'services that shape digital experiences,',
  sub: 'practical design services to build, improve, and scale digital experiences.',
  items: [
    { title: 'product strategy', icon: 'strategy', line: 'aligning what users need with where the business is headed.' },
    { title: 'interface design', icon: 'interface', line: 'clear, considered screens that feel effortless to use.' },
    { title: 'branding', icon: 'branding', line: 'visual identities that stay consistent across every touchpoint.' },
    { title: 'product research', icon: 'research', line: 'understanding behavior before pushing a single pixel.' },
  ],
}

export const educationHeading = 'shaped by design school'
export const education = [
  {
    years: '2020 – 2024',
    degree: 'bachelor of design,',
    field: 'multi- disciplinary design',
    school: 'design Discipline, IIIT Jabalpur',
    image: 'iiit-jabalpur.jpg',
  },
  {
    years: '2025 – 2027',
    degree: 'master of design,',
    field: 'industrial design',
    school: 'Department Of Design, Delhi Technological University',
    image: 'dtu.jpg',
  },
]

// From LinkedIn → licences & certifications, newest first. Logos: Wikimedia Commons / Wikipedia; Internshala's plane is cut from logo-internshala.png.
export const certifications = [
  { title: 'strategies for sustainable design', issuer: 'department of design, IIT hyderabad', date: 'may 2024', logo: 'cert-iit-hyderabad.svg' },
  { title: 'figma', issuer: 'internshala', date: 'jul 2023', logo: 'cert-internshala.png' },
  { title: 'IITB DSCE — understanding incubation and entrepreneurship', issuer: 'IIT bombay', date: 'may 2023', logo: 'cert-iit-bombay.svg' },
  { title: 'IITB IDC — design, technology and innovation', issuer: 'IIT bombay', date: 'apr 2023', logo: 'cert-iit-bombay.svg' },
  { title: 'complete web and mobile designer 2022: UI/UX, figma + more', issuer: 'udemy', date: 'sep 2022', logo: 'cert-udemy.svg' },
  { title: 'fundamentals of digital marketing', issuer: 'google digital garage', date: 'jul 2022', credential: 'L4D 4MJ CD6', logo: 'cert-google.svg' },
]

export const contact = {
  heading: 'let’s build better, together',
  body: 'i believe great design doesn’t just look good — it works, it feels right, and it solves real problems. Whether it’s refining an interaction or shaping a complete product journey, I’m here to design with purpose and precision.',
}

export const nav = [
  { label: 'work', href: '#work' },
  { label: 'experience', href: '#career' },
  { label: 'services', href: '#services' },
  { label: 'education', href: '#education' },
  { label: 'contact', href: '#contact' },
]

/* experience, from linkedin (and the resume where linkedin is cut short): start/end are months counted from jan 2022 (0) */
export const career = {
  heading: 'where i’ve worked',
  sub: 'six teams since 2022 — drag along the timeline, or pick a company.',
  roles: [
    {
      company: 'Higlent Ventures',
      logo: 'logo-higlent.png',
      full: true,
      fit: '#24352e',
      tone: '#24463a',
      role: 'design consultant',
      dates: 'nov 2026 – present',
      now: true,
      start: 58,
      end: 60,
      place: 'bangalore · remote',
      kind: 'freelance',
      summary: 'freelance design consulting for higlent ventures llp, working remotely. i designed and built their whole website, higlent.com, on my own.',
      points: [],
      tags: ['design consulting', 'web design', 'website build', 'remote'],
      link: { label: 'visit higlent.com', href: 'https://higlent.com/' },
    },
    {
      company: 'Perfect Pitch',
      logo: 'logo-perfectpitch.png',
      fit: '#020913',
      tone: '#a3121a',
      role: 'communication graphics head — coca-cola all hands meet 2026',
      dates: 'jul 2026 – aug 2026',
      start: 54,
      end: 55,
      place: 'new delhi · hybrid',
      kind: 'freelance',
      summary:
        'led design and communication for the coca-cola all hands meet 2026 in udaipur, from concept to execution — working with the coca-cola project lead and a multidisciplinary design team.',
      points: [
        { n: 162, suffix: '', text: 'creative assets delivered by the team, motion graphics included' },
        { n: 3, suffix: '', text: 'campaign phases, from build-up to the live event' },
      ],
      extra: 'emailers, internal communications, on-site creatives, spatial applications and motion graphics — with revisions, timelines and cross-team coordination kept in one place.',
      tags: ['campaign design', 'motion', 'spatial', 'creative direction'],
      link: { label: 'see the campaign', href: '#experience' },
    },
    {
      company: '91Wheels',
      logo: 'logo-91wheels.png',
      tone: '#0b6cff',
      role: 'associate interface designer',
      dates: 'jul 2024 – jan 2025',
      start: 30,
      end: 36,
      place: 'gurugram · on-site',
      kind: 'full-time',
      summary: 'built the aid and heal mental well-being website from scratch, and revamped the key widgets on 91 astrology.',
      points: [
        { n: 200, suffix: '%', text: 'lift in engagement after analysing and revamping the marriage and career prediction widgets' },
        { n: 2, suffix: 'nd', text: 'highest revenue generator in the product after the revamp' },
      ],
      extra: 'clearer type hierarchy, stronger affordances on ui elements, and design changes driven by user feedback.',
      tags: ['app & web redesign', 'widget analysis', 'typography', 'design systems'],
    },
    {
      company: 'Verdis',
      logo: 'logo-verdis.png',
      fit: '#00253d',
      tone: '#005c9f',
      role: 'user interface designer',
      dates: 'mar 2024 – may 2024',
      start: 26,
      end: 28,
      place: 'gurugram · on-site',
      kind: 'internship',
      summary: 'worked on an advanced b2b saas platform for supply chain management, used by clients like morris garages and honda.',
      points: [],
      tags: ['b2b saas', 'supply chain', 'figma', 'design thinking'],
      link: { label: 'see the screens', href: '#/work/verdis' },
    },
    {
      company: 'Internshala',
      logo: 'logo-internshala-color.jpg',
      zoom: 1.5,
      tone: '#008bdc',
      role: 'ui/ux design — founding teaching assistant',
      dates: 'jun 2023 – jan 2024',
      start: 17,
      end: 24,
      place: 'gurugram · on-site',
      kind: 'internship',
      summary: 'a founding teaching assistant for the ui/ux course: reviews, live sessions, and a curriculum shaped with the placements team.',
      points: [
        { n: 500, suffix: '+', text: 'student projects reviewed' },
        { n: 10, suffix: '+', text: 'live sessions led' },
        { n: 200, suffix: '+', text: 'student queries resolved' },
        { n: 40, suffix: '+', text: 'mcqs written on ux research' },
        { n: 12, suffix: '', text: 'mentored students placed' },
      ],
      tags: ['mentoring', 'ux research', 'curriculum'],
    },
    {
      company: 'Foreantech Labs',
      logo: 'logo-foreantech.png',
      darken: true,
      tone: '#e0732b',
      role: 'user experience design intern',
      dates: 'may 2022 – jul 2022',
      start: 4,
      end: 6,
      place: 'gurgaon',
      kind: 'internship',
      summary: 'research and brainstorming that turned a problem statement into solutions and wireframes.',
      points: [],
      tags: ['research', 'brainstorming', 'wireframes'],
    },
  ],
}
