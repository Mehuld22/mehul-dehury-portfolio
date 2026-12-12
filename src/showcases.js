// Screen showcases for the client work. Every title, description and step caption is the text
// from the flow headers in the Figma redesign files; the screens are exported from those files.

const s = (src, caption, kind) => ({ src: `rw/${src}.jpg`, caption, ...(kind ? { kind } : {}) })

export const showcases = {
  verdis: {
    slug: 'verdis',
    title: 'verdis',
    tagline: 'product redesign',
    intro: 'Every planning, approval and configuration screen rebuilt on one light system with a single blue accent.',
    about: 'Contributed to a B2B SaaS platform for clients like MG and Honda by implementing modular UI and standardized design systems for consistency.',
    tint: '#3b82f6',
    theme: { ink: '#060b16', ink2: '#0a1120', ink3: '#0f1a30', line: '#7aa5ff' },
    light: true, // the product is light, so screens sit on a light stage
    cover: 'rw/verdis-cover.jpg',
    meta: [
      { label: 'client', value: 'mg and honda' },
      { label: 'product', value: 'b2b saas platform' },
      { label: 'platform', value: 'desktop web' },
      { label: 'scope', value: 'product redesign' },
    ],
    stats: [
      { value: 49, label: 'screens' },
      { value: 15, label: 'flows' },
      { value: 6, label: 'modules' },
      { value: 5, label: 'components' },
    ],
    compare: {
      sub: 'three originals beside their redesigns, at the same scale. drag the handle to compare.',
      items: [
        { title: 'national pool management', before: 'rw/verdis-before-pool.jpg', after: 'rw/verdis-after-pool.jpg' },
        { title: 'po approval', before: 'rw/verdis-before-po.jpg', after: 'rw/verdis-after-po.jpg' },
        { title: 'user special request', before: 'rw/verdis-before-request.jpg', after: 'rw/verdis-after-request.jpg' },
      ],
    },
    flows: [
      { module: 'management', title: 'stock pool management', body: 'National, zonal and reserve stock pools, each with summary tiles, removable filter chips and an expandable reservations table.', screens: [s('verdis-pool-national', 'national pool'), s('verdis-pool-zonal', 'zonal pool'), s('verdis-pool-reserve', 'reserve pool')] },
      { module: 'management', title: 'po approval', body: 'Purchase orders with coverage bars, a colour-coded stock grid by VSN and the dealer table, which can be hidden.', screens: [s('verdis-po', 'po approval'), s('verdis-po-hidden', 'summary table hidden')] },
      { module: 'management', title: 'user special request', body: 'The special request form, with the same fields grouped into two clean cards.', screens: [s('verdis-request', 'request form')] },
      { module: 'heatmap', title: 'demand heatmap', body: 'Demand by plant on a softer red-to-yellow heatmap with a legend, and the loading state that comes before it.', screens: [s('verdis-demand', 'demand heatmap'), s('verdis-demand-loading', 'loading')] },
      { module: 'heatmap', title: 'demand analysis & trending', body: 'Plant tiles and tabs for analysing demand, then the trending view.', screens: [s('verdis-demand-analysis', 'demand analysis'), s('verdis-trending', 'trending')] },
      { module: 'planning', title: 'planning home', body: 'The expanded navigation menu and the top-level modules, each a folder card on a tinted tile.', screens: [s('verdis-nav', 'navigation menu'), s('verdis-performance', 'performance'), s('verdis-dashboard', 'dashboard'), s('verdis-strategic', 'strategic planning'), s('verdis-leading', 'leading indicators')] },
      { module: 'planning', title: 's&op and supply planning', body: 'From S&OP Planning into Demand and Supply Planning, then Manufacturing and Procurement. The breadcrumb grows at every level.', screens: [s('verdis-sop', 's&op planning'), s('verdis-demand-planning', 'demand planning'), s('verdis-supply', 'supply planning'), s('verdis-manufacturing', 'manufacturing'), s('verdis-procurement', 'procurement')] },
      { module: 'planning', title: 'logistics planning', body: 'Logistics Planning and its dispatch allocation and transporter share-of-business folders.', screens: [s('verdis-logistics', 'logistics planning'), s('verdis-dispatch', 'dispatch allocation'), s('verdis-transporter', 'transporter share of business')] },
      { module: 'planning', title: 'distribution & replenishment', body: 'Distribution through replenishment and allocation planning to primary, secondary and reverse primary distribution.', screens: [s('verdis-distribution', 'distribution'), s('verdis-replenishment', 'replenishment allocation'), s('verdis-primary', 'primary distribution'), s('verdis-secondary', 'secondary distribution'), s('verdis-reverse', 'reverse primary distribution')] },
      { module: 'overlays', title: 'validate files: explorations', body: 'Five explorations of the file validation dialog, from a plain list of mapping errors to a step tracker.', screens: [s('verdis-explore1', 'exploration 1', 'dialog'), s('verdis-explore2', 'exploration 2', 'dialog'), s('verdis-explore3', 'exploration 3', 'dialog'), s('verdis-explore4', 'exploration 4', 'dialog'), s('verdis-explore5', 'exploration 5', 'dialog')] },
      { module: 'overlays', title: 'validate files: final', body: 'The final dialog with its step tracker, error banner, download and failed results, on its own and over the page.', screens: [s('verdis-validate', 'final dialog', 'dialog'), s('verdis-validate-overlay', 'overlay variant', 'dialog'), s('verdis-validate-alt', 'alternate layout', 'dialog'), s('verdis-validate-page', 'over the page')] },
      { module: 'overlays', title: 'validation states', body: 'The dialog when validation hits an error, and after every step passes.', screens: [s('verdis-state-error', 'error while validating', 'dialog'), s('verdis-state-passed', 'all steps passed', 'dialog'), s('verdis-state-passed2', 'all steps passed, variant', 'dialog')] },
      { module: 'configuration', title: 'filter mapping', body: 'The filter list with search, the create form, and two layouts for Create New Filter Master.', screens: [s('verdis-filters', 'filter list'), s('verdis-filter-create', 'create filter'), s('verdis-filter-master1', 'filter master: option 1'), s('verdis-filter-master2', 'filter master: option 2')] },
      { module: 'configuration', title: 'configuration & schedule', body: 'Building a configuration from inputs, files and outputs, then updating a data source schedule.', screens: [s('verdis-config', 'create configuration'), s('verdis-schedule', 'update schedule'), s('verdis-schedule-outlined', 'update schedule, outlined')] },
      { module: 'access', title: 'access management', body: 'Create, read, update and delete permissions in one clean table, and the read-only view of the same roles.', screens: [s('verdis-access', 'role permissions'), s('verdis-access-read', 'read-only view')] },
    ],
    system: {
      image: 'rw/verdis-system.jpg',
      type: 'Inter · regular, medium, semi bold, bold',
      colors: [
        ['background', '#F4F6FB'], ['surface', '#FFFFFF'], ['line', '#E2E8F0'], ['heading', '#0F172A'], ['body', '#334155'],
        ['muted', '#64748B'], ['blue', '#1463FF'], ['blue tint', '#EAF1FF'], ['success', '#067647'], ['warning', '#B54708'],
      ],
    },
    links: { figma: 'https://www.figma.com/design/R4x7Mop3foAAKd6a5uOxSb/Verdis-Design---MG-Module-s?node-id=1-2017&t=wp1N9uqXBRjpuPGj-1' },
  },

  'binge-networks': {
    slug: 'binge-networks',
    title: 'binge networks',
    tagline: 'product redesign',
    intro: 'Every screen rebuilt as one dark, cinematic system: the film comes first, and magenta marks what to do next.',
    about: 'The Binge Networks Client Earnings Dashboard streamlines client interactions with tools for deal memos, licensing management, earnings reports, and content uploads.',
    tint: '#ec1c8c',
    theme: { ink: '#0b0709', ink2: '#120a0f', ink3: '#1a0f16', line: '#ff5cae' },
    cover: 'rw/binge-cover.jpg',
    meta: [
      { label: 'client', value: 'binge networks' },
      { label: 'product', value: 'client earnings dashboard' },
      { label: 'platform', value: 'desktop web' },
      { label: 'scope', value: 'product redesign' },
    ],
    stats: [
      { value: 23, label: 'screens' },
      { value: 8, label: 'flows' },
      { value: 2, label: 'typefaces' },
    ],
    compare: {
      sub: 'three originals beside their redesigns, at the same scale. drag the handle to compare.',
      items: [
        { title: 'my titles', before: 'rw/binge-before-titles.jpg', after: 'rw/binge-after-titles.jpg' },
        { title: 'title details', before: 'rw/binge-before-details.jpg', after: 'rw/binge-after-details.jpg' },
        { title: 'reporting', before: 'rw/binge-before-reporting.jpg', after: 'rw/binge-after-reporting.jpg' },
      ],
    },
    flows: [
      { title: 'sign in', body: 'A single focused card on a dark stage, with the Binge mark and one magenta call to action.', screens: [s('binge-signin', 'login')] },
      { title: 'title library', body: 'The catalogue of titles, with search, a filter and an Add menu. Shown empty, with a title, and with the sidebar collapsed.', screens: [s('binge-titles-empty', 'empty library'), s('binge-titles', 'library with a title'), s('binge-titles-collapsed', 'sidebar collapsed')] },
      { title: 'title details', body: 'A full-width banner puts the film first, with tabs for profile, artwork, captions, avails, documents, licenses and deal memos.', screens: [s('binge-details-licenses', 'licenses'), s('binge-details-memos', 'deal memos'), s('binge-details-option2', 'option 2: side filters')] },
      { title: 'add a title', body: 'Uploading a new title in six steps, starting with the video, captions, chapters and trailer, with progress saved from a sticky bar.', screens: [s('binge-new-title', 'upload with step tabs'), s('binge-new-title-option2', 'option 2: side steps')] },
      { title: 'distribution updates', body: 'One table of updates by date, channel, title and status, shown in its empty state.', screens: [s('binge-distribution', 'empty state')] },
      { title: 'my deals', body: 'Every deal with its partner and status, and a notification badge when a new deal arrives.', screens: [s('binge-deals', 'deals list'), s('binge-deals-new', 'new deal notification'), s('binge-deals-selected', 'notification selected'), s('binge-deals-collapsed', 'sidebar collapsed')] },
      { title: 'deal memo & signing', body: 'Reading the memo beside the film, signing it on screen or uploading a signature, then previewing the pages.', screens: [s('binge-memo-film', 'memo with film details'), s('binge-memo-sign', 'sign or upload'), s('binge-memo-preview1', 'preview: two pages'), s('binge-memo-preview2', 'preview: one page, centred'), s('binge-memo-preview3', 'preview: one page, left')] },
      { title: 'reporting', body: 'Total earnings with a transfer action, filters by date, title and channel, monthly and platform charts, and every transaction.', screens: [s('binge-reporting', 'transactions'), s('binge-reporting-collapsed', 'transactions, sidebar collapsed'), s('binge-report-full', 'full report'), s('binge-report-full-collapsed', 'full report, sidebar collapsed')] },
    ],
    system: {
      image: 'rw/binge-system.jpg',
      type: 'Inter for the interface · Satisfy for the wordmark only',
      colors: [
        ['background', '#0B0B0E'], ['sidebar', '#111115'], ['surface', '#151519'], ['line', '#24242B'], ['text', '#F4F4F6'],
        ['muted', '#8B8B96'], ['magenta', '#EC1C8C'], ['violet', '#8B5CF6'], ['success', '#22C55E'],
      ],
    },
    links: { figma: 'https://www.figma.com/design/yd20zjnArTFwp9NXEOqqX7/Binge-Networks?node-id=0-1&t=igC8f3LZl7sIq7v8-1' },
  },
}
