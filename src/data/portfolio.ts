export type VerticalId =
  | 'Media'
  | 'Tech'
  | 'Hospitality'
  | 'Private Equity'
  | 'Venture Capital'
  | 'Collectibles'
  | 'Sports';

export type PlateVariant =
  | 'arch'
  | 'lens'
  | 'grid'
  | 'columns'
  | 'orbit'
  | 'dial'
  | 'pitch';

export interface VerticalMeta {
  id: VerticalId;
  pillarGroup: 'Institutional capital' | 'Cultural and experiential';
  headline: string;
  shortDesc: string;
  mandateThesis: string;
  typicalStructures: string;
  plate: PlateVariant;
}

export interface Holding {
  id: string;
  name: string;
  vertical: VerticalId;
  structure: string;
  region: string;
  status: string;
  horizon: string;
  featured?: boolean;
  summary: string;
  thesis: string;
  highlights: string[];
  plate: PlateVariant;
}

export const VERTICALS: VerticalMeta[] = [
  {
    id: 'Media',
    pillarGroup: 'Cultural and experiential',
    headline: 'Independent studios and retained intellectual property',
    shortDesc: 'Film, documentary, publishing, and creator-led rights libraries.',
    mandateThesis:
      'Backing creator-led film, television, publishing, and rights catalogs where durable audience affinity builds long-tail library value.',
    typicalStructures: 'Lead equity, project co-financing, and rights ownership',
    plate: 'lens',
  },
  {
    id: 'Tech',
    pillarGroup: 'Institutional capital',
    headline: 'Applied intelligence and reliable software infrastructure',
    shortDesc: 'Vertical enterprise software and operational orchestration.',
    mandateThesis:
      'Partnering with technical founders building systems of record and high-reliability infrastructure across enterprise and industrial workflows.',
    typicalStructures: 'Direct growth equity and Series A to C co-leads',
    plate: 'grid',
  },
  {
    id: 'Hospitality',
    pillarGroup: 'Cultural and experiential',
    headline: 'Landmark properties anchored by freehold ownership',
    shortDesc: 'Boutique hotels, private clubs, and enduring dining rooms.',
    mandateThesis:
      'Combining irreplaceable real estate with disciplined operational craft to build places that anchor neighborhoods and hold multi-decade loyalty.',
    typicalStructures: 'Control equity and real estate joint ventures',
    plate: 'arch',
  },
  {
    id: 'Private Equity',
    pillarGroup: 'Institutional capital',
    headline: 'Cash-flowing operating companies built to last',
    shortDesc: 'Control buyouts and direct sponsor co-investments.',
    mandateThesis:
      'Acquiring and scaling founder-owned operating platforms with defensible unit economics, conservative leverage, and patient board stewardship.',
    typicalStructures: 'Direct buyouts and sponsor co-investments',
    plate: 'columns',
  },
  {
    id: 'Venture Capital',
    pillarGroup: 'Institutional capital',
    headline: 'Concentrated early-stage managers and direct follow-ons',
    shortDesc: 'Specialist seed funds paired with direct founder partnerships.',
    mandateThesis:
      'Asymmetric early-stage exposure through flagship specialist fund commitments paired with high-conviction direct follow-on allocations.',
    typicalStructures: 'Anchor LP commitments and direct follow-ons',
    plate: 'orbit',
  },
  {
    id: 'Collectibles',
    pillarGroup: 'Cultural and experiential',
    headline: 'Museum-grade horology, fine art, and rare archives',
    shortDesc: 'Curated physical holdings selected for provenance and permanence.',
    mandateThesis:
      'Curating scarce physical assets of historical and artistic significance, acquired for permanence, scholarship, and uncorrelated store of value.',
    typicalStructures: 'Direct collection and curatorial partnerships',
    plate: 'dial',
  },
  {
    id: 'Sports',
    pillarGroup: 'Cultural and experiential',
    headline: 'Global clubs, venues, and live media ecosystems',
    shortDesc: 'Minority club stakes, hospitality venues, and league rights.',
    mandateThesis:
      'Long-term ownership in live sporting franchises, venue ecosystems, and media rights that sit at the center of global civic culture.',
    typicalStructures: 'Minority stakes and ownership syndicates',
    plate: 'pitch',
  },
];

export const SAMPLE_PORTFOLIO_NOTE =
  'Illustrative sample holdings shown across all seven verticals, ready to be replaced with your investment roster.';

export const HOLDINGS: Holding[] = [
  {
    id: 'aurelia-hospitality',
    name: 'Aurelia Hospitality Group',
    vertical: 'Hospitality',
    structure: 'Control equity',
    region: 'New York and Lake Como',
    status: 'Core holding',
    horizon: 'Permanent hold',
    featured: true,
    summary:
      'Boutique members residences and seasonal Mediterranean properties anchored by freehold real estate ownership.',
    thesis:
      'Aurelia acquires and restores architecturally significant urban clubs and coastal retreats where freehold real estate underpins resilient hospitality cash flows and lasting cultural cachet.',
    highlights: [
      'Freehold ownership across flagship urban and lakeside assets',
      'Private membership roster with high multi-year retention',
      'In-house culinary and architectural preservation studio',
    ],
    plate: 'arch',
  },
  {
    id: 'meridian-pictures',
    name: 'Meridian Pictures',
    vertical: 'Media',
    structure: 'Lead investor',
    region: 'Los Angeles and London',
    status: 'Board seat',
    horizon: 'Long-term strategic',
    featured: true,
    summary:
      'Independent film, documentary, and prestige television studio backing creator-owned intellectual property.',
    thesis:
      'Meridian partners with acclaimed directors and showrunners under disciplined production budgets, retaining global library and licensing rights that compound across theatrical and streaming windows.',
    highlights: [
      'Multi-title prestige slate across cinema and limited series',
      'Retained catalog ownership with international distribution partners',
      'Co-production presence in Los Angeles and London',
    ],
    plate: 'lens',
  },
  {
    id: 'kestrel-systems',
    name: 'Kestrel Systems',
    vertical: 'Tech',
    structure: 'Series B co-lead',
    region: 'San Francisco',
    status: 'Growth stage',
    horizon: 'Multi-cycle growth',
    featured: true,
    summary:
      'Applied intelligence and operational orchestration software embedded inside mission-critical industrial workflows.',
    thesis:
      'Kestrel delivers deterministic decision and automation infrastructure for complex logistics, energy, and regulated enterprise operations where reliability and auditability drive deep switching costs.',
    highlights: [
      'Deployed across Fortune 500 operational stacks',
      'High net dollar retention with disciplined enterprise margins',
      'Direct board partnership alongside technical founders',
    ],
    plate: 'grid',
  },
  {
    id: 'alder-ridge',
    name: 'Alder & Ridge Partners',
    vertical: 'Private Equity',
    structure: 'Direct co-investment',
    region: 'New York',
    status: 'Operating platform',
    horizon: '7 to 10+ years',
    summary:
      'Lower middle-market buyout platform focused on founder-owned specialty manufacturing and technical services.',
    thesis:
      'Partners directly with second-generation and founder-led industrial companies featuring recurring aftermarket demand, high free-cash-flow conversion, and measured commercial modernization.',
    highlights: [
      'Conservative capital structure designed for full-cycle resilience',
      'Add-on acquisition cadence in fragmented regional niches',
      'Aligned executive equity participation across operating subsidiaries',
    ],
    plate: 'columns',
  },
  {
    id: 'northstar-frontier',
    name: 'Northstar Frontier',
    vertical: 'Venture Capital',
    structure: 'Anchor LP and directs',
    region: 'San Francisco and New York',
    status: 'Multi-vintage',
    horizon: '10+ years',
    summary:
      'Concentrated early-stage venture partnerships across AI infrastructure, longevity science, and financial primitives.',
    thesis:
      'Combines anchor LP positions in disciplined sub-$250M specialist seed managers with direct VB Inc. co-investment rights in breakout Series A and B portfolio leaders.',
    highlights: [
      'Access to curated founder networks across major technical hubs',
      'Direct pro-rata and co-investment allocation sleeve',
      'Consistent vintage pacing across market cycles',
    ],
    plate: 'orbit',
  },
  {
    id: 'vb-archive',
    name: 'The VB Archive',
    vertical: 'Collectibles',
    structure: 'Direct collection',
    region: 'Geneva and New York',
    status: 'Permanent collection',
    horizon: 'Generational',
    summary:
      'Curated private holdings spanning independent haute horlogerie, post-war art, and rare provenance editions.',
    thesis:
      'Stewards museum-grade physical objects selected with curatorial rigor, emphasizing independent watchmakers, significant post-war canvases, and documented provenance with institutional loan eligibility.',
    highlights: [
      'Focus on low-production independent Geneva horology',
      'Select post-war and contemporary works on canvas and paper',
      'Vaulted archival management with curatorial documentation',
    ],
    plate: 'dial',
  },
  {
    id: 'valence-athletics',
    name: 'Valence Athletics',
    vertical: 'Sports',
    structure: 'Minority ownership',
    region: 'Europe and North America',
    status: 'Strategic stake',
    horizon: 'Permanent hold',
    summary:
      'Strategic stakes across European football, motorsport hospitality, and emerging global league media rights.',
    thesis:
      'Participates alongside institutional ownership groups in scarce live-sports assets that combine global broadcast economics, matchday hospitality real estate, and multi-generational fan devotion.',
    highlights: [
      'Exposure to premier international club and venue ecosystems',
      'Commercial synergy with hospitality and media holdings',
      'Scarcity-protected franchise valuation trajectory',
    ],
    plate: 'pitch',
  },
  {
    id: 'casa-solenne',
    name: 'Casa Solenne',
    vertical: 'Hospitality',
    structure: 'Joint venture',
    region: 'Milan and Aspen',
    status: 'Development',
    horizon: 'Long-term hold',
    summary:
      'Design-forward alpine and urban dining sanctuaries pairing Italian gastronomy with private salon culture.',
    thesis:
      'Develops intimate, high-margin dining rooms and seasonal alpine venues anchored by culinary leadership and bespoke architectural interiors.',
    highlights: [
      'Flagship Milan dining salon paired with seasonal alpine residence',
      'Direct partnership with renowned culinary and interior principals',
      'Strong operating leverage driven by private dining and events',
    ],
    plate: 'arch',
  },
  {
    id: 'veridian-industrial',
    name: 'Veridian Industrial Holdings',
    vertical: 'Private Equity',
    structure: 'Control buyout',
    region: 'Chicago and Zurich',
    status: 'Core holding',
    horizon: 'Permanent hold',
    summary:
      'Precision instrumentation and automated testing systems serving aerospace and medical device manufacturers.',
    thesis:
      'Acquired directly from its founding family, Veridian benefits from mission-critical certification barriers, recurring calibration revenues, and a global installed base.',
    highlights: [
      'Recurring service and calibration revenue exceeding 55%',
      'Long-tenured engineering leadership across US and Swiss facilities',
      'Self-funded R&D pipeline driving organic margin expansion',
    ],
    plate: 'columns',
  },
];
