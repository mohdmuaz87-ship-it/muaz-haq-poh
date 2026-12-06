export type Insight = {
  slug: string
  cadence: 'Daily' | 'Weekly' | 'Monthly' | 'Meeting'
  title: string
  dek: string
  image: string
  imageAlt: string
  body: string[]
}

export type ResultMetric = {
  id: string
  label: string
  before: string
  months: [string, string, string, string, string, string]
  change: string
}

export type CustomerResult = {
  id: string
  name: string
  why: string
  summary: ResultMetric[]
  groups: { title: string; metrics: ResultMetric[] }[]
}

export type Service = {
  id: string
  index: string
  name: string
  headline: string
  summary: string
  looksLike: string[]
  tone: 'paper' | 'moss' | 'copper' | 'ink'
}

export const statement =
  'I read demand before I write a strategy. Search data shows what people already want, so the first work is the nearest commercial yes. After that harvest is in motion, we climb into comparison, education, and the wider top of the funnel.'

export type Client = {
  name: string
  logo: string
}

export const clients: Client[] = [
  { name: 'Plastik Malaysia', logo: '/clients/plastik-malaysia-mono.png' },
  { name: 'Elektrika', logo: '/clients/elektrika-mono.png' },
  { name: 'Sekurimas', logo: '/clients/sekurimas-mono.svg' },
  { name: 'Halal Standard', logo: '/clients/halal-standard-mono.svg' },
]

export const proof = [
  { label: 'Businesses helped', value: '4', note: 'Draft running total' },
  { label: 'Client meetings', value: '46', note: 'Draft this quarter' },
  { label: 'Organic traffic lift', value: '+37%', note: 'Draft median across active work' },
  { label: 'Journeys started', value: '1,240', note: 'Draft visits that reached a commercial page' },
]

export const services: Service[] = [
  {
    id: 'audit',
    index: '01',
    name: 'Demand audit',
    headline: 'Find the queries that are already close to a sale.',
    summary:
      'I map current search demand, intent, rankings, and the pages that can convert. The audit ends with a nearest-fruit list, not a 90-page theory deck.',
    looksLike: [
      'Search demand and intent map',
      'Commercial and transactional query shortlist',
      'Page, snippet, and internal-link gaps',
      '90-day capture plan',
    ],
    tone: 'paper',
  },
  {
    id: 'capture',
    index: '02',
    name: 'Capture the nearest yes',
    headline: 'Work the bottom of the funnel before chasing volume.',
    summary:
      'We fix the pages, offers, and queries closest to commercial intent. This is where SEO earns its keep: rankings that can become calls, WhatsApp taps, and sales.',
    looksLike: [
      'Transactional and commercial landing pages',
      'Local and service-intent coverage',
      'Snippet and CTR work on near-ranking queries',
      'Conversion paths from search to enquiry',
    ],
    tone: 'moss',
  },
  {
    id: 'climb',
    index: '03',
    name: 'Climb the funnel',
    headline: 'After the nearest demand is captured, widen the map.',
    summary:
      'MOFU and TOFU come next. Comparison pages, useful explainers, and category education are built from the same demand data, so the climb stays measurable.',
    looksLike: [
      'Comparison and consideration content',
      'Topic clusters tied to proven demand',
      'Internal links from education to commercial pages',
      'Monthly query expansion review',
    ],
    tone: 'copper',
  },
  {
    id: 'retain',
    index: '04',
    name: 'Monthly operating',
    headline: 'Keep the ledger open. Ship, measure, explain, repeat.',
    summary:
      'I stay inside the work: meetings, page updates, ranking movement, and a monthly note on why the numbers moved. The site you are reading is the same habit.',
    looksLike: [
      'Weekly operating notes',
      'Monthly demand and journey ledger',
      'Priority fixes and publishing',
      'Direct WhatsApp access for decisions',
    ],
    tone: 'ink',
  },
]

export const insights: Insight[] = [
  {
    slug: 'daily-before-a-client-meeting',
    cadence: 'Daily',
    title: 'What I check before a client meeting',
    image: '/insights/before-a-client-meeting.jpg',
    imageAlt: 'Mohd Muaz Haq Poh',
    dek: 'The meeting starts with demand, not opinions. I want the nearest queries, the pages that already get seen, and the commercial actions that did or did not happen.',
    body: [
      'Before I sit with a business owner, I pull the last 28 days of search demand, the queries sitting just outside the click zone, and the landing pages that already attract commercial intent.',
      'Then I ask one question: which of these queries is closest to a sale, and what is stopping the page from earning that visit? That is the agenda.',
    ],
  },
  {
    slug: 'weekly-commercial-cluster',
    cadence: 'Weekly',
    title: 'A week inside one commercial query cluster',
    image: '/insights/commercial-query-cluster.jpg',
    imageAlt: 'Laptop showing a website analytics dashboard on a desk',
    dek: 'Weekly work is usually unglamorous. I group nearby queries, rewrite the page that should own them, and watch whether impressions turn into visits.',
    body: [
      'This week the cluster was service + location + price intent. The pages existed, but they answered a general question and buried the offer.',
      'The fix was not more blog posts. It was a clearer commercial page, tighter titles, and internal links from the supporting articles that already had impressions.',
    ],
  },
  {
    slug: 'monthly-impressions-before-clicks',
    cadence: 'Monthly',
    title: 'Why impressions moved before clicks',
    image: '/insights/impressions-before-clicks.jpg',
    imageAlt: 'Monitor showing traffic charts for load time, views, and sessions',
    dek: 'A rising impression line is demand appearing. Clicks follow only when the ranking and the snippet match the intent.',
    body: [
      'In a draft monthly review, impressions can rise while clicks stay flat. That usually means the site is being shown for more queries, often at a depth where people still scroll past.',
      'The useful reading is not “traffic is up.” It is: which new queries appeared, how close they are to a transaction, and which pages need to move from being seen to being chosen.',
    ],
  },
  {
    slug: 'meeting-start-with-transactional-pages',
    cadence: 'Meeting',
    title: 'The first meeting always starts at the transactional pages',
    image: '/insights/transactional-pages.jpg',
    imageAlt: 'People reviewing a website on laptops around a meeting table',
    dek: 'I do not open with brand storytelling. I open with the pages a ready buyer would land on, because that is the nearest hanging fruit.',
    body: [
      'In client meetings I walk the offer page, the contact path, and the queries that should feed both. If those are weak, a content calendar is premature.',
      'Once that path is clear, we can talk about the climb: comparison content, education, and the wider demand that feeds the commercial pages later.',
    ],
  },
]

export const resultsNote =
  'Draft: these are sample figures until the live results are connected. I help you find people already looking for what you sell, bring those visits to a page that can take an enquiry or a sale, and only then widen the topics.'

export const resultMonths = ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'] as const

function metric(
  id: string,
  label: string,
  before: string,
  months: [string, string, string, string, string, string],
  change: string,
): ResultMetric {
  return { id, label, before, months, change }
}

export const customerResults: CustomerResult[] = [
  {
    id: 'plastik-malaysia',
    name: 'Plastik Malaysia',
    why: resultsNote,
    summary: [
      metric('impressions', 'Search appearances', '18.4K', ['19.1K', '21.6K', '24.2K', '27.0K', '29.4K', '31.8K'], '+73%'),
      metric('clicks', 'Visits from search', '214', ['238', '271', '312', '358', '401', '446'], '+108%'),
      metric('commercial', 'Visits to a sales page', '86', ['102', '128', '161', '198', '236', '274'], '+219%'),
      metric('enquiries', 'Enquiries', '7', ['9', '11', '14', '17', '20', '24'], '+243%'),
    ],
    groups: [
      {
        title: 'How often people found the site',
        metrics: [
          metric('impressions', 'Search appearances', '18.4K', ['19.1K', '21.6K', '24.2K', '27.0K', '29.4K', '31.8K'], '+73%'),
          metric('clicks', 'Visits from search', '214', ['238', '271', '312', '358', '401', '446'], '+108%'),
          metric('ctr', 'Share of searches that clicked', '1.2%', ['1.2%', '1.3%', '1.3%', '1.3%', '1.4%', '1.4%'], '+0.2 pt'),
        ],
      },
      {
        title: 'Whether those visits could become a sale',
        metrics: [
          metric('sessions', 'Website visits', '860', ['910', '1,020', '1,160', '1,310', '1,470', '1,640'], '+91%'),
          metric('commercial', 'Visits to a sales page', '86', ['102', '128', '161', '198', '236', '274'], '+219%'),
          metric('enquiries', 'Enquiries', '7', ['9', '11', '14', '17', '20', '24'], '+243%'),
          metric('conversations', 'Sales conversations', '4', ['5', '6', '8', '9', '11', '13'], '+225%'),
        ],
      },
    ],
  },
  {
    id: 'elektrika',
    name: 'Elektrika',
    why: resultsNote,
    summary: [
      metric('impressions', 'Search appearances', '22.8K', ['24.1K', '26.8K', '30.4K', '34.1K', '37.6K', '41.2K'], '+81%'),
      metric('clicks', 'Visits from search', '286', ['318', '362', '418', '474', '531', '592'], '+107%'),
      metric('commercial', 'Visits to a sales page', '104', ['126', '158', '196', '238', '281', '328'], '+215%'),
      metric('enquiries', 'Enquiries', '9', ['11', '14', '17', '21', '25', '29'], '+222%'),
    ],
    groups: [
      {
        title: 'How often people found the site',
        metrics: [
          metric('impressions', 'Search appearances', '22.8K', ['24.1K', '26.8K', '30.4K', '34.1K', '37.6K', '41.2K'], '+81%'),
          metric('clicks', 'Visits from search', '286', ['318', '362', '418', '474', '531', '592'], '+107%'),
          metric('ctr', 'Share of searches that clicked', '1.3%', ['1.3%', '1.4%', '1.4%', '1.4%', '1.4%', '1.4%'], '+0.1 pt'),
        ],
      },
      {
        title: 'Whether those visits could become a sale',
        metrics: [
          metric('sessions', 'Website visits', '1,040', ['1,120', '1,260', '1,430', '1,610', '1,800', '2,010'], '+93%'),
          metric('commercial', 'Visits to a sales page', '104', ['126', '158', '196', '238', '281', '328'], '+215%'),
          metric('enquiries', 'Enquiries', '9', ['11', '14', '17', '21', '25', '29'], '+222%'),
          metric('conversations', 'Sales conversations', '5', ['6', '8', '10', '12', '14', '16'], '+220%'),
        ],
      },
    ],
  },
  {
    id: 'sekurimas',
    name: 'Sekurimas',
    why: resultsNote,
    summary: [
      metric('impressions', 'Search appearances', '14.6K', ['15.4K', '17.1K', '19.3K', '21.8K', '24.2K', '26.7K'], '+83%'),
      metric('clicks', 'Visits from search', '168', ['186', '214', '248', '286', '324', '366'], '+118%'),
      metric('commercial', 'Visits to a sales page', '62', ['74', '92', '116', '142', '171', '202'], '+226%'),
      metric('enquiries', 'Enquiries', '5', ['6', '8', '10', '12', '15', '18'], '+260%'),
    ],
    groups: [
      {
        title: 'How often people found the site',
        metrics: [
          metric('impressions', 'Search appearances', '14.6K', ['15.4K', '17.1K', '19.3K', '21.8K', '24.2K', '26.7K'], '+83%'),
          metric('clicks', 'Visits from search', '168', ['186', '214', '248', '286', '324', '366'], '+118%'),
          metric('ctr', 'Share of searches that clicked', '1.2%', ['1.2%', '1.3%', '1.3%', '1.3%', '1.3%', '1.4%'], '+0.2 pt'),
        ],
      },
      {
        title: 'Whether those visits could become a sale',
        metrics: [
          metric('sessions', 'Website visits', '640', ['690', '770', '870', '980', '1,100', '1,230'], '+92%'),
          metric('commercial', 'Visits to a sales page', '62', ['74', '92', '116', '142', '171', '202'], '+226%'),
          metric('enquiries', 'Enquiries', '5', ['6', '8', '10', '12', '15', '18'], '+260%'),
          metric('conversations', 'Sales conversations', '3', ['4', '5', '6', '7', '9', '10'], '+233%'),
        ],
      },
    ],
  },
  {
    id: 'halal-standard',
    name: 'Halal Standard',
    why: resultsNote,
    summary: [
      metric('impressions', 'Search appearances', '11.2K', ['12.0K', '13.4K', '15.2K', '17.1K', '19.0K', '21.1K'], '+88%'),
      metric('clicks', 'Visits from search', '142', ['158', '181', '209', '241', '274', '308'], '+117%'),
      metric('commercial', 'Visits to a sales page', '48', ['58', '72', '91', '112', '134', '158'], '+229%'),
      metric('enquiries', 'Enquiries', '6', ['7', '9', '11', '14', '16', '19'], '+217%'),
    ],
    groups: [
      {
        title: 'How often people found the site',
        metrics: [
          metric('impressions', 'Search appearances', '11.2K', ['12.0K', '13.4K', '15.2K', '17.1K', '19.0K', '21.1K'], '+88%'),
          metric('clicks', 'Visits from search', '142', ['158', '181', '209', '241', '274', '308'], '+117%'),
          metric('ctr', 'Share of searches that clicked', '1.3%', ['1.3%', '1.4%', '1.4%', '1.4%', '1.4%', '1.5%'], '+0.2 pt'),
        ],
      },
      {
        title: 'Whether those visits could become a sale',
        metrics: [
          metric('sessions', 'Website visits', '520', ['560', '630', '710', '800', '900', '1,010'], '+94%'),
          metric('commercial', 'Visits to a sales page', '48', ['58', '72', '91', '112', '134', '158'], '+229%'),
          metric('enquiries', 'Enquiries', '6', ['7', '9', '11', '14', '16', '19'], '+217%'),
          metric('conversations', 'Sales conversations', '3', ['4', '5', '6', '8', '9', '11'], '+267%'),
        ],
      },
    ],
  },
]

export const principles = [
  {
    name: 'Demand',
    line: 'Start with what people already search for.',
  },
  {
    name: 'Intent',
    line: 'Separate browsing from buying language.',
  },
  {
    name: 'Nearest fruit',
    line: 'Capture commercial and transactional queries first.',
  },
  {
    name: 'Climb',
    line: 'Then build the MOFU and TOFU paths that feed them.',
  },
  {
    name: 'Ledger',
    line: 'Publish the numbers, and the reason they moved.',
  },
]
