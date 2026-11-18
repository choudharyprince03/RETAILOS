export type GroupKey =
  | 'store-space-planning'
  | 'catalogue-intelligence'
  | 'location-intelligence'
  | 'ai-product-imagery'
  | 'ai-assisted-selling';

export interface CapabilityGroup {
  key: GroupKey;
  title: string;
  /** One sentence shown on the card. */
  sentence: string;
  timeline: string;
  stats: { value: string; label: string }[];
  problem: string;
  approach: string;
  outcome: string;
  /** Label for `outcome`. Defaults to "The result" on the page and "What it delivers" in the stage popup. */
  outcomeLabel?: string;
  includes: string[];
  /** Solution ids (from retailos-data) listed under this group. */
  solutionIds: string[];
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    key: 'store-space-planning',
    title: 'Store & Space Planning',
    sentence:
      'Planograms tuned to each store cluster, so every shelf earns its space.',
    timeline: '4–8 weeks',
    stats: [
      { value: '44%', label: 'Fewer shelf gaps' },
    ],
    problem:
      'National planograms ignore local sales velocity, fixture sizes and stockout risk, so strong products lose space and slow ones keep it.',
    approach:
      'We build bay and shelf plans for each store cluster, optimise facings and capacity against return on space, and check compliance from store photos.',
    outcome:
      'Higher sales per linear foot and simpler store resets, with visual proof that every plan was executed.',
    includes: [
      'Cluster-specific planograms',
      'Facing and capacity optimisation',
      'Fixture and bay rules',
      'Photo compliance checks',
    ],
    solutionIds: ['space_planning', 'assortment', 'store_obs', 'store_perf', 'workforce', 'pricing_promo'],
  },
  {
    key: 'catalogue-intelligence',
    title: 'Catalogue Intelligence',
    sentence:
      'Turns raw supplier files into complete, channel-ready product listings.',
    timeline: 'A few weeks',
    stats: [
      { value: '75%', label: 'Shorter catalogue publication lead time' },
    ],
    problem:
      'Supplier spreadsheets arrive with missing attributes, inconsistent sizes and copy nobody can search, which stalls launches and triggers marketplace rejections.',
    approach:
      'We read product images and raw text, extract 20+ structured attributes, map your taxonomy and write channel-ready copy, with specialists reviewing the output.',
    outcome:
      'Catalogue backlogs cleared in days, with better search visibility and fewer rejected listings.',
    includes: [
      'Attribute extraction from images and text',
      'Taxonomy mapping',
      'Catalogue health scoring',
      'Multi-marketplace syndication',
    ],
    solutionIds: ['ai_catalog_intel', 'pdp', 'asset_qa', 'content_compliance', 'marketplace_ops', 'plm', 'vendor_collab'],
  },
  {
    key: 'location-intelligence',
    title: 'Location Intelligence',
    sentence:
      'Scores new store sites on catchment income, footfall and nearby competition.',
    timeline: 'A quarter',
    stats: [
      { value: '60%', label: 'Shorter site-assessment cycle' },
    ],
    problem:
      'Expansion decisions rely on stale or incomplete location data, so stores open where demand is thinner than expected.',
    approach:
      'A continuously refreshed map of places is scored for catchment income, footfall and store overlap, then ranked against your own best-performing sites.',
    outcome:
      'A ranked shortlist of sites with a clear view of expected payback before you commit.',
    includes: [
      'Catchment and footfall scoring',
      'Competitor and overlap mapping',
      'Demand signals by micro-market',
      'Continuous data refresh',
    ],
    solutionIds: ['geo_intel', 'catchment', 'competitor_map', 'demand_intel'],
  },
  {
    key: 'ai-product-imagery',
    title: 'AI Product Imagery',
    sentence:
      'Turns one flat packshot into on-model and lifestyle images in 48 hours.',
    timeline: 'A few weeks',
    stats: [
      { value: '85%', label: 'Shorter imagery approval time' },
    ],
    problem:
      'Studio shoots take weeks and cost a fortune per SKU, so long-tail products launch with weak or inconsistent imagery.',
    approach:
      'From a single packshot we generate on-model, lifestyle and campaign images in every channel ratio, reviewed by MOAR specialists against your brand rules.',
    outcome:
      'Consistent imagery across the whole catalogue, delivered in days at a fraction of studio cost.',
    includes: [
      'On-model and lifestyle imagery',
      'Product video',
      'Channel-ready crops and formats',
      'Brand-rule review',
    ],
    solutionIds: ['ai_product_imagery', 'ar_tryon', 'immersive_px'],
  },
  {
    key: 'ai-assisted-selling',
    title: 'AI Avatar for Social Selling',
    sentence:
      'POC in progress: AI product presentation and supported answers from approved knowledge and scripts, with operator supervision.',
    timeline: 'A quarter',
    stats: [
      { value: '50%', label: 'Expected reduction in staff effort per live-selling session' },
    ],
    problem:
      'Live social selling needs a presenter on screen for every session, and the staff effort of preparing, hosting and answering viewers limits how often you can go live.',
    approach:
      'A branded AI avatar presents products from your live catalogue, answers viewer questions on size, fit and stock, and points viewers to the right product during the session.',
    outcome:
      'Expected reduction from four to two combined staff-hours per one-hour live session, with the operator present.',
    outcomeLabel: 'Expected POC result',
    includes: [
      'Product presentation from approved knowledge',
      'Answers based on approved product information',
      'Operator controls and human fallback',
    ],
    solutionIds: ['shopping_assistant', 'copilot', 'knowledge_agent', 'review_sentiment', 'returns_intel'],
  },
];

export const groupByKey = (key: string | null | undefined) =>
  CAPABILITY_GROUPS.find((g) => g.key === key);

export const RESULTS_NOTE =
  'Illustrative results. Actual outcomes depend on scope, data quality and adoption.';

export const groupForSolution = (id: string) =>
  CAPABILITY_GROUPS.find((g) => g.solutionIds.includes(id));
