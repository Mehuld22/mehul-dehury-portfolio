/* Better Place — a three-day ux research assignment. Every fact below comes from the original write-up
   ("Better place.docx"): the survey of 11 people, the ngo research, the existing-solution review, the
   storyboard, journey maps, user flow and low-fi wireframes. The ngo persona is kept to a first name. */

export const betterPlace = {
  slug: 'better-place',
  title: 'better place',
  tagline: 'volunteering, one level at a time',
  intro: 'ux research for an app that helps people find ngos to volunteer with — and makes coming back feel like a game.',
  tint: '#f29bb9',
  brand: '#4049b2',
  theme: { ink: '#140b12', ink2: '#1b0f18', ink3: '#241420', line: '#f29bb9' },
  tones: ['#f29bb9', '#f7d0de', '#b85d80', '#6fd3b8'],
  hero: ['bp-wire-2.jpg', 'bp-wire-3.jpg', 'bp-wire-5.jpg'],
  meta: [
    { label: 'role', value: 'ux research (solo)' },
    { label: 'type', value: 'ux research assignment' },
    { label: 'platform', value: 'mobile app' },
    { label: 'duration', value: '3 days · 22–24 sept' },
    { label: 'scope', value: 'research → low-fi wireframes' },
  ],
  links: {},
  glance: {
    problem: 'people who want to volunteer can’t find opportunities near them, get lost in long ngo pages and forms, and get little reason to come back.',
    did: ['a survey of 11 people', 'interviews & task analysis', 'ngo research', '3 existing solutions reviewed', 'a storyboard, journey maps & a user flow', 'low-fi wireframes'],
    stats: [
      { value: '10/11', label: 'would look for volunteering opportunities online' },
      { value: '8/10', label: 'of them had trouble with search engine results' },
      { value: '1 in 4', label: 'volunteers found their opportunity through friends' },
    ],
    outcome: 'a gamified volunteering app: ngos listed by level, one page layout for every ngo, one-time registration, and rewards, monthly goals and friends to keep people coming back.',
  },
  process: [
    { stage: 'discover', title: 'survey & interviews', core: true, icon: 'search', did: 'surveyed 11 people, interviewed those who agreed, and studied how ngos and existing apps work.', keys: ['method', 'stakeholders', 'survey', 'boards', 'existing', 'answers'] },
    { stage: 'define', title: 'pain points', icon: 'target', did: 'turned the findings into five pain points, a persona, an archetype and a design direction.', keys: ['insights', 'archetypes', 'journeyMap', 'tension', 'pains', 'principles'] },
    { stage: 'ideate', title: 'storyboard & flows', icon: 'lightbulb', did: 'sketched a storyboard, mapped the journey through the app and drew the user flow.', keys: ['storyboard', 'flow', 'appJourney', 'flowMap'] },
    { stage: 'design', title: 'wireframes', icon: 'pen', did: 'drew low-fidelity wireframes for one flow, with accessibility in mind.', keys: ['wireframes', 'a11y'] },
    { stage: 'reflect', title: 'reflect', icon: 'quote', did: 'checked the design against the brief and looked at what comes next.', keys: ['coverage', 'impact', 'reflection'] },
  ],
  overview: {
    heading: 'wanting to help shouldn’t be hard',
    highlight: ['help', 'hard'],
    body: [
      'A three-day UX research assignment: design a product where people can look for NGOs or causes to volunteer for, near them or anywhere.',
      'I surveyed and interviewed people who have volunteered and people who haven’t, studied how NGOs present themselves online, and landed on one idea: a gamified version of volunteering, with rewards and friends, so people take part more.',
    ],
  },
  problem: {
    heading: 'where volunteers drop off',
    sub: 'how someone goes from wanting to volunteer to doing it again — and where it breaks.',
    journey: [
      { step: 'hear about it', pain: 'people are unaware of opportunities around them; many hear through friends.' },
      { step: 'search online', pain: 'search engines, social media and volunteer sites all return overwhelming results.' },
      { step: 'read about the ngo', pain: 'long descriptions and embedded links, often on a poor interface.' },
      { step: 'register', pain: 'a long registration with lots of paperwork, different on every website.' },
      { step: 'volunteer', pain: 'no information about the ngo, other volunteers or how many have signed up.' },
      { step: 'come back', pain: 'no feedback, and no driving force to sign up again.' },
    ],
  },
  goals: {
    heading: 'what the brief asked for',
    items: [
      { title: 'discover causes', body: 'find organisations or causes to join — near you or in any location.' },
      { title: 'understand the opportunity', body: 'clear details about the organisation, the cause and the role.' },
      { title: 'register easily', body: 'sign up for one-time and long-term volunteering.' },
      { title: 'encourage participation', body: 'give volunteers a reason to take part more.' },
    ],
  },
  method: {
    heading: 'research approach',
    body: 'a screening survey for basic details, then interviews and task analysis with the people who agreed to share their experience. i asked:',
    questions: [
      'how did volunteers find their opportunity, and through what medium?',
      'what problems did they face while searching?',
      'why do people volunteer?',
      'what stops the rest from volunteering?',
    ],
    stats: [
      { value: 11, label: 'people surveyed' },
      { value: 4, label: 'have volunteered' },
      { value: 7, label: 'left or never started' },
    ],
  },
  stakeholders: {
    heading: 'two groups, and the ngos',
    sub: 'the survey split people by whether they had volunteered; ngo research added the other side.',
    groups: [
      { name: 'group a · have volunteered (4)', need: 'a faster way to find the next opportunity than friends and search engines.' },
      { name: 'group b · left or never started (7)', need: 'clear roles, less paperwork and a reason to trust the ngo.' },
      { name: 'ngos', need: 'reach, more registrations and a clear way to tell people about their work.' },
    ],
  },
  survey: {
    heading: 'what the survey said',
    sub: 'five questions from the screening survey, each titled with what it asked.',
    note: 'source: survey of 11 people (4 who have volunteered, 7 who haven’t). “how did volunteers find their opportunity” covers group a; the three search charts cover the 10 who would look online, with each problem asked separately.',
    charts: [
      { title: 'how did volunteers find their opportunity?', data: [{ label: 'friends', value: 25 }, { label: 'other ways', value: 75 }] },
      { title: 'would you look for opportunities online?', data: [{ label: 'yes', value: 90.9 }, { label: 'no', value: 9.1 }] },
      { title: 'any trouble with search engine results?', data: [{ label: 'had trouble', value: 80 }, { label: 'no trouble', value: 20 }] },
      { title: 'any trouble with volunteer websites?', data: [{ label: 'had trouble', value: 50 }, { label: 'no trouble', value: 50 }] },
      { title: 'any trouble with social media results?', data: [{ label: 'had trouble', value: 40 }, { label: 'no trouble', value: 60 }] },
    ],
  },
  boards: {
    heading: 'the research boards',
    sub: 'the working boards from the ngo and user research. open any to see it full size.',
    cols: 2,
    items: [
      { image: 'bp-ngo-map.jpg', caption: 'ngo research: ngos by level and orientation, what their websites show, and the kinds of volunteering.', wide: true },
      { image: 'bp-questions.jpg', caption: 'the direction of questions for group a (have volunteered) and group b (haven’t).', wide: true },
      { image: 'bp-motivations.jpg', caption: 'why people volunteer: reasons you can’t measure (left) and ones you can (right).' },
      { image: 'bp-barriers.jpg', caption: 'group b: the stereotypes (left) and the pains (right).' },
    ],
  },
  existing: {
    heading: 'what already exists',
    sub: 'an app and two ngo websites, to see what works and what gets in the way.',
    items: [
      {
        name: 'donate my time',
        kind: 'volunteering app',
        images: [],
        empty: 'the app wouldn’t open past a network error, so there was nothing to capture.',
        good: [],
        bad: ['it showed a network error on sign-up and when continuing without logging in.', 'reviews said the same: no way to sign up, and no projects listed since 2019.', 'it seems to be discontinued; i couldn’t find out why.'],
      },
      {
        name: 'ngo darpan',
        kind: 'government ngo directory',
        images: ['bp-darpan-search.jpg', 'bp-darpan-types.jpg'],
        good: ['a search filter by state, district, sector and ngo type.'],
        bad: ['choices like “ngo type” are hard to use if you don’t already know what they mean.'],
      },
      {
        name: 'goonj',
        kind: 'ngo website',
        images: ['bp-goonj-top.jpg', 'bp-goonj-page.jpg'],
        good: ['many ways to help, from collection camps to sharing skills.'],
        bad: ['lots of important text and embedded links, so it’s hard to focus.', 'a long registration procedure.'],
      },
    ],
  },
  insights: {
    heading: 'from findings to decisions',
    sub: 'each finding became part of the design direction.',
    note: 'sources: the survey of 11 people, the group b board and the existing-solution review.',
    rows: [
      { stat: '1 in 4', finding: 'volunteers found their opportunity through friends or acquaintances', meaning: 'word of mouth still leads.', decision: 'connect with friends, and share on social media.' },
      { stat: '10/11', finding: 'would look for opportunities online', meaning: 'people want one place to look.', decision: 'an app that lists ngos by level — international to community.' },
      { stat: '8/10', finding: 'had trouble with search engine results', meaning: 'general search buries opportunities.', decision: 'updates on availability, type and how many volunteers are needed.' },
      { stat: '5/10', finding: 'had trouble with volunteer websites', meaning: 'every ngo site works differently.', decision: 'the same information architecture for every ngo.' },
      { stat: 'group b', finding: 'lots of paperwork, no clear description of work, no feedback', meaning: 'the effort comes before any reward.', decision: 'one-time registration, precise information and reviews.' },
      { stat: 'group b', finding: 'people don’t get a driving force to sign up', meaning: 'motivation fades after the first time.', decision: 'rewards, monthly goals and a personalised message from the ngo.' },
    ],
  },
  archetypes: {
    heading: 'who we designed for',
    sub: 'one persona from the ngo research, one archetype from group b.',
    answerLabel: 'what the app must do',
    items: [
      {
        name: 'abhinav, 28',
        from: 'ngo representative · human rights forum',
        goal: '100 member registrations, more kinds of work, and funding.',
        friction: 'slow reach, convincing people, and deciding how to communicate.',
        answer: 'listings by level, a uniform ngo page, and a personalised message to each volunteer.',
      },
      {
        name: 'the first-time volunteer',
        from: 'group b · left or never started',
        goal: 'give time to a cause that matters to them.',
        friction: 'unaware of opportunities, put off by paperwork, unsure the ngo can be trusted.',
        answer: 'recommendations, reviews on the ngo page, and one-time registration.',
      },
    ],
  },
  storyboard: {
    heading: 'the big picture',
    sub: 'register, browse, enroll, volunteer — then the reasons to come back.',
    cols: 4,
    items: [
      { image: 'bp-story-1.jpg', caption: 'register' },
      { image: 'bp-story-2.jpg', caption: 'browse' },
      { image: 'bp-story-3.jpg', caption: 'enroll' },
      { image: 'bp-story-4.jpg', caption: 'volunteer' },
      { image: 'bp-story-5.jpg', caption: 'earn a reward' },
      { image: 'bp-story-6.jpg', caption: 'a thank-you from the ngo' },
      { image: 'bp-story-7.jpg', caption: 'share on social media' },
      { image: 'bp-story-8.jpg', caption: 'hit the monthly goal' },
    ],
  },
  flow: {
    heading: 'from sign-up to reward',
    sub: 'the storyboard as steps: sign up once, then volunteer, get thanked and keep going.',
    steps: [
      { title: 'register', body: 'sign up once, with google, and create an avatar.' },
      { title: 'browse', body: 'recommendations based on your likes, sorted by level.' },
      { title: 'enroll', body: 'read a uniform ngo page, then re-confirm.' },
      { title: 'volunteer', body: 'the event lands in your calendar, with a reminder.' },
      { title: 'get thanked', body: 'a thank-you video from the ngo, and a reward.' },
      { title: 'keep going', body: 'share on social media and chase your monthly goal.' },
    ],
  },
  appJourney: {
    heading: 'the journey through the app',
    sub: 'registration, onboarding and the first session: what people do, think and need.',
    cols: 1,
    items: [
      { image: 'bp-journey-onboard.jpg', caption: 'registration and onboarding. the low point is “why is the training so long”, so the training gets shorter.' },
      { image: 'bp-journey-session.jpg', caption: 'the first session. the low points — slow loading, an event alert ten minutes before, a missed target — become a smaller app, a reminder a day before, and an uplifting message.' },
    ],
  },
  flowMap: {
    heading: 'the user flow',
    sub: 'from opening the app to registering for a role.',
    cols: 1,
    items: [
      { image: 'bp-flow.jpg', caption: 'sign up, an optional training, then home, saved, chat and account. an ngo page leads to volunteering — highlights, roles, location, dates, schedule, accommodation and fees — and then registration.' },
    ],
  },
  wireframes: {
    heading: 'low-fidelity wireframes',
    sub: 'one of the flows: a recommendation, the ngo page, a re-confirmation and the summary.',
    cols: 4,
    phone: true,
    items: [
      { image: 'bp-wire-2.jpg', caption: 'recommendations — projects based on your likes.' },
      { image: 'bp-wire-3.jpg', caption: 'the ngo page, with a video and the key details.' },
      { image: 'bp-wire-4.jpg', caption: 're-confirmation before you sign up.' },
      { image: 'bp-wire-5.jpg', caption: 'the summary, with the date in your calendar.' },
    ],
  },
  a11y: {
    heading: 'accessibility considerations',
    sub: 'three things the ui has to get right.',
    items: [
      { title: 'readable type', body: 'font and size chosen for reading on a phone and other screens.' },
      { title: 'colour and contrast', body: 'colours and contrast that work for people with colour blindness.' },
      { title: 'feedback', body: 'feedback, haptics and re-confirmations at every step.' },
    ],
  },
  reflection: {
    heading: 'reflection & next steps',
    highlight: ['first', 'solo'],
    learned: 'this was my first solo project. i learnt to manage time and document the process, and got to practise the tools.',
    next: [
      { title: 'information architecture', body: 'map the ia for the rest of the app’s screens.' },
      { title: 'test it', body: 'decide kpis, a script and tasks for each stage, and change the design after each.' },
      { title: 'design the ui', body: 'take every screen from low-fi wireframes to a proper ui.' },
    ],
  },
}
