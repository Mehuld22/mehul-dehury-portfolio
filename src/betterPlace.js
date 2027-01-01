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
  hero: [],
  codedHero: ['home', 'ngo', 'done'],
  meta: [
    { label: 'role', value: 'ux research (solo)' },
    { label: 'type', value: 'ux research assignment' },
    { label: 'platform', value: 'mobile app' },
    { label: 'duration', value: '3 days · 22–24 sept' },
    { label: 'scope', value: 'research → final screens' },
  ],
  links: {},
  glance: {
    problem: 'people who want to volunteer can’t find opportunities near them, get lost in long ngo pages and forms, and get little reason to come back.',
    did: ['a survey of 11 people', 'interviews & task analysis', 'ngo research', '3 existing solutions reviewed', 'a storyboard, journey maps & a user flow', 'low-fi wireframes & final screens'],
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
    { stage: 'design', title: 'wireframes to final', icon: 'pen', did: 'drew low-fi wireframes for one flow, then took them to final screens with accessibility in mind.', keys: ['wireframes', 'moreScreens', 'a11y'] },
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
    sub: 'the ngo research and the user research, redrawn from the working boards.',
    ngoMap: {
      center: 'ngo',
      branches: [
        { side: 'left', title: 'info shown on the website', items: ['campaign', 'donate', 'volunteer', 'additional points'] },
        { side: 'left', title: 'types of volunteering', items: ['traditional', 'internship', 'voluntourism', 'online volunteering', 'micro volunteering'] },
        { side: 'right', title: 'level of operation', items: ['international', 'national', 'city', 'community based'] },
        { side: 'right', title: 'types by orientation', items: ['charitable', 'service', 'participatory', 'empowerment'] },
      ],
    },
    questions: [
      {
        letter: 'a',
        name: 'have volunteered',
        chains: [
          ['which ngo', 'how many times'],
          ['how did they know', 'what medium', 'problems faced', ['searching', 'desired results']],
          ['why did they volunteer', 'what type of work they did', 'received feedback', 'still connected with them?', ['why', 'why not']],
        ],
      },
      {
        letter: 'b',
        name: 'left or never started',
        chains: [['why'], ['in future?', ['yes — why', 'no — why']]],
      },
    ],
    stickies: [
      {
        title: 'why people volunteer',
        clusters: [
          { title: 'you can’t measure', color: '#7fd3cf', notes: ['values', 'enhancement', 'understanding', 'satisfaction', 'positive life experience', 'social recognition'] },
          { title: 'you can measure', color: '#9fdc8f', notes: ['career', 'responsibility', 'protective', 'time', 'job', 'interpersonal contact', 'community contribution', 'extrinsic rewards'] },
        ],
      },
      {
        title: 'what stops group b',
        clusters: [
          { title: 'stereotypes', color: '#ec9cc1', notes: ['lack of time', 'requires experience', 'expenditure', 'lot of people already there', 'they don’t measure up to other volunteers'] },
          { title: 'pains', color: '#f7c6da', notes: ['unaware about opportunity', 'no clear description of work', 'not trustable', 'information overload', 'lot of paperwork', 'no feedback', 'no previous records to review'] },
        ],
      },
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
    sub: 'registration, onboarding and the first session: what people do, use, think — and what we can do about it.',
    boards: [
      {
        title: 'registration & onboarding',
        caption: 'the one low point is “why is the training so long”, so the training gets shorter.',
        phases: [
          {
            name: 'registration',
            color: '#4049b2',
            dark: true,
            steps: [
              { actions: 'opens the app', touch: 'login page', thoughts: { t: 'ui considering a11y', m: 1 }, opps: 'a11y' },
              { actions: 'sign in / log in', touch: 'call to action button', thoughts: { t: 'this is easy, i can sign up with my google account', m: 1 }, opps: 'gamification of avatar' },
              { actions: 'provides details', touch: 'main page', thoughts: { t: 'efficient filling of the details', m: 1 }, opps: 'only important details' },
            ],
          },
          {
            name: 'onboarding',
            color: '#f6c453',
            steps: [
              { actions: 'goes through the training', touch: 'training interface', thoughts: { t: 'why is the training so long', m: -1 }, opps: 'make the training shorter' },
              { actions: 'set up your dashboard', touch: 'proper icons and colours', opps: 'interactive ui' },
              { actions: 'option to connect with friends', touch: 'friends profile and social media options', thoughts: { t: 'i can see my friends and their progress', m: 1 }, opps: 'chat with friends and share progress' },
              { actions: 'interested areas of volunteering', touch: 'ngo pages with briefs', thoughts: { t: 'easy sorted info', m: 1 }, opps: 'simple info template to follow' },
            ],
          },
        ],
      },
      {
        title: 'the first session',
        caption: 'the low points — slow loading, an alert only ten minutes before, no map on a two-wheeler, a missed target — become a smaller app, a reminder a day before, an interactive map and an uplifting message.',
        phases: [
          {
            name: 'first session',
            color: '#f29bb9',
            steps: [
              { actions: 'open an ngo page with reviews', touch: 'new section', thoughts: { t: 'i can know the past of this ngo and see if it suits me', m: 1 }, opps: 'previous reviews and images' },
              { actions: 'go through the details and requirements', touch: 'uniform details with headings and images', thoughts: { t: 'it takes time to load', m: -1 }, opps: 'considering app size' },
              { actions: 'easy apply for the volunteer role', touch: 'link with the dashboard to collect information', thoughts: { t: 'i don’t have to enter details again', m: 1 } },
              { actions: 'chat in the discussion panel with other volunteers', touch: 'chat box with live chat enabled', thoughts: { t: 'people are so excited to work', m: 1 } },
              { actions: 'get the event notification in your calendar', touch: 'time and date in calendar', thoughts: { t: 'event in 10 minutes! oh no', m: -1 }, opps: 'event reminder a day before' },
              { actions: 'go and volunteer', touch: 'physical / online reporting' },
              { actions: 'come back home', touch: 'map provided', thoughts: { t: 'how do i see the map on a two-wheeler?', m: -1 }, opps: 'interactive feature with map' },
              { actions: 'get your rewards', touch: 'badges or tokens in rewards section', thoughts: { t: 'i can redeem these for stuff', m: 1 }, opps: 'collaboration with different companies' },
              { actions: 'get a thank-you video from the ngo', touch: 'reward section', thoughts: { t: 'this is so sweet', m: 1 } },
              { actions: 'share on social media', touch: 'link with the accounts' },
              {
                actions: 'follow up on monthly missions',
                touch: 'mission section',
                thoughts: [
                  { t: 'i achieved my targets, wohoo', m: 1 },
                  { t: 'i couldn’t achieve my target', m: -1 },
                ],
                opps: 'uplifting message even if failed',
              },
            ],
          },
        ],
      },
    ],
  },
  flowMap: {
    heading: 'the user flow',
    sub: 'from opening the app to registering for a role, redrawn from the original board.',
  },
  wireframes: {
    heading: 'final designs',
    sub: 'the low-fi wireframes taken to final screens — and one screen the flow needed that the wireframes didn’t have yet. switch to “wireframe” to compare.',
    note: 'the ngo, its event and the people on these screens are sample content, written for the designs.',
    items: [
      { screen: 'home', wire: 'bp-wire-2.jpg', title: 'home', body: 'recommendations sorted by level, with the monthly goal up top — the wireframe’s feed, with a reason to come back.' },
      { screen: 'ngo', wire: 'bp-wire-3.jpg', title: 'ngo page', body: 'a video from the team, reviews, friends going, and the same seven details on every ngo.' },
      { screen: 'confirm', wire: 'bp-wire-4.jpg', title: 're-confirm', body: 'one last look at the role, date, time and place before you sign up.' },
      { screen: 'done', wire: 'bp-wire-5.jpg', title: 'you’re in', body: 'the date lands in your calendar with a reminder a day before — the fix for “event in 10 minutes! oh no”.' },
      { screen: 'rewards', title: 'your impact', body: 'level, monthly goal, badges, the ngo’s thank-you and friends — the account dashboard from the flow.' },
    ],
  },
  moreScreens: {
    heading: 'the rest of the flow',
    sub: 'every other screen in the user flow, designed in the same system: getting in, finding your cause, staying in touch, and the day itself.',
    groups: [
      {
        title: 'getting in',
        sub: 'sign up once, with training on the first visit and a quick log-in after that.',
        items: [
          { screen: 'welcome', title: 'welcome', body: 'what the app does in one line, with a way in for new and returning volunteers.', from: 'open the app' },
          { screen: 'signup', title: 'sign up', body: 'one account for every ngo — the fix for filling a new form on each website.', from: 'new user → sign up' },
          { screen: 'login', title: 'log in', body: 'returning volunteers skip the training and land back where they left off.', from: 'returning user → log in' },
          { screen: 'details', title: 'your details', body: 'city, time and the way you like to help, filled in once and shared when you register.', from: 'training · step 2' },
        ],
      },
      {
        title: 'making it yours',
        sub: 'the training the flow asks for on a first visit: an avatar, a tour, your causes and your friends.',
        items: [
          { screen: 'avatar', title: 'make your avatar', body: 'a character that grows with you, with looks that unlock as you level up.', from: 'training · create avatar' },
          { screen: 'tour', title: 'quick tour', body: 'three cards on how the app works, with a way to skip.', from: 'training · app tour' },
          { screen: 'interests', title: 'your causes', body: 'pick three or more, and the home feed starts from them.', from: 'training · interests' },
          { screen: 'friends', title: 'add friends', body: 'people in the research wanted to go with friends, so friends come in before the first event.', from: 'training · add friends' },
        ],
      },
      {
        title: 'staying in touch',
        sub: 'the saved and chat tabs, and a way to help when the dates don’t work.',
        items: [
          { screen: 'saved', title: 'saved', body: 'enrolled events up top with a countdown, a group chat and directions; saved ones below.', from: 'tab · saved' },
          { screen: 'help', title: 'other ways to help', body: 'donate, share, give a skill or drop off books, for when you can’t make the dates.', from: 'ngo page → other ways to help' },
          { screen: 'chats', title: 'chat', body: 'friends and the ngos you’ve joined in one list, filtered either way.', from: 'tab · chat' },
          { screen: 'eventChat', title: 'event chat', body: 'every volunteer on a drive in one group, with the ngo’s note pinned on top.', from: 'chat → ngos joined' },
        ],
      },
      {
        title: 'the day and after',
        sub: 'the journey map’s low points — getting there, and feeling it mattered — answered on screen.',
        items: [
          { screen: 'eventDay', title: 'on the way', body: 'two-wheeler directions with voice, your arrival time and which friends are already there.', from: 'journey · travel' },
          { screen: 'thanks', title: 'a thank-you', body: 'a video from the ngo, what your day did, and the points and badge it earned.', from: 'journey · after the event' },
          { screen: 'mission', title: 'monthly mission', body: 'when the goal is missed, it counts what you did give and lets you carry hours over.', from: 'account → monthly goal' },
        ],
      },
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
      { title: 'test the full flow', body: 'all twenty screens now have a final ui; put them in front of volunteers and ngos as one prototype.' },
    ],
  },
}
