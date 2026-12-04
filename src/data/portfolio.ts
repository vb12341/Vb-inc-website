export type VerticalId =
  | 'Media'
  | 'Tech'
  | 'Hospitality'
  | 'Private Equity'
  | 'Venture Capital'
  | 'Collectibles'
  | 'Sports';

export interface VerticalMeta {
  id: VerticalId;
  index: string;
  pillarGroup: 'Institutional Capital' | 'Cultural & Experiential';
  shortDesc: string;
  mandateThesis: string;
  typicalStructures: string;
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
  plate: 'arch' | 'lens' | 'grid' | 'columns' | 'orbit' | 'dial' | 'pitch';
}

export const VERTICALS: VerticalMeta[] = [
  {
    id: 'Media',
    index: '01',
    pillarGroup: 'Cultural & Experiential',
    shortDesc: 'Independent studios, prestige IP, and enduring storytelling platforms.',
    mandateThesis:
      'Backing creator-led film, television, publishing, and rights catalogs where durable audience affinity creates long-tail library value.',
    typicalStructures: 'Lead Equity · Project Co-Financing · Rights Ownership',
  },
  {
    id: 'Tech',
    index: '02',
    pillarGroup: 'Institutional Capital',
    shortDesc: 'Applied intelligence, vertical software, and resilient infrastructure.',
    mandateThesis:
      'Partnering with technical founders building software of record and high-reliability infrastructure across enterprise and consumer categories.',
    typicalStructures: 'Direct Growth Equity · Series A–C Co-Lead',
  },
  {
    id: 'Hospitality',
    index: '03',
    pillarGroup: 'Cultural & Experiential',
    shortDesc: 'Boutique hotels, private clubs, and iconic dining institutions.',
    mandateThesis:
      'Combining irreplaceable real estate with disciplined operational craft to build places that anchor neighborhoods and command multi-decade loyalty.',
    typicalStructures: 'Control Equity · Real Estate Joint Ventures',
  },
  {
    id: 'Private Equity',
    index: '04',
    pillarGroup: 'Institutional Capital',
    shortDesc: 'Control buyouts and co-investments in cash-flowing businesses.',
    mandateThesis:
      'Acquiring and scaling founder-owned operating platforms with defensible unit economics, disciplined leverage, and patient capital stewardship.',
    typicalStructures: 'Direct Buyouts · Sponsor Co-Investments',
  },
  {
    id: 'Venture Capital',
    index: '05',
    pillarGroup: 'Institutional Capital',
    shortDesc: 'Concentrated early-stage managers and direct founder partnerships.',
    mandateThesis:
      'Asymmetric early-stage exposure through flagship specialist fund commitments paired with high-conviction direct follow-on allocations.',
    typicalStructures: 'Anchor LP Commitments · Seed & Direct Follow-Ons',
  },
  {
    id: 'Collectibles',
    index: '06',
    pillarGroup: 'Cultural & Experiential',
    shortDesc: 'Museum-grade horology, fine art, and rare provenance archives.',
    mandateThesis:
      'Curating scarce physical assets of historical and artistic significance — acquired for permanence, scholarship, and uncorrelated store of value.',
    typicalStructures: 'Direct Collection · Curatorial Partnerships',
  },
  {
    id: 'Sports',
    index: '07',
    pillarGroup: 'Cultural & Experiential',
    shortDesc: 'Global clubs, emerging leagues, and next-generation rights.',
    mandateThesis:
      'Long-term ownership in live sporting franchises, venue ecosystems, and media rights that sit at the center of global civic culture.',
    typicalStructures: 'Minority Stakes · Ownership Syndicates',
  },
];

export const SAMPLE_PORTFOLIO_NOTE =
  'Illustrative sample holdings shown across all seven verticals — ready to be replaced with your investment roster.';

export const HOLDINGS: Holding[] = [
  {
    id: 'aurelia-hospitality',
    name: 'Aurelia Hospitality Group',
    vertical: 'Hospitality',
    structure: 'Control Equity',
    region: 'New York & Lake Como',
    status: 'Active · Core Holding',
    horizon: 'Permanent Hold',
    featured: true,
    summary:
      'Boutique members residences and seasonal Mediterranean properties anchored by long-term real estate ownership.',
    thesis:
      'Aurelia acquires and restores architecturally significant urban clubs and coastal retreats where freehold real estate underpins resilient hospitality cash flows and enduring cultural cachet.',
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
    structure: 'Lead Investor',
    region: 'Los Angeles & London',
    status: 'Active · Board Seat',
    horizon: 'Long-Term Strategic',
    featured: true,
    summary:
      'Independent film, documentary, and prestige television studio backing auteur-led intellectual property.',
    thesis:
      'Meridian partners with acclaimed directors and showrunners under disciplined production budgets, retaining global library and licensing rights that compound across streaming and theatrical windows.',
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
    structure: 'Series B Co-Lead',
    region: 'San Francisco',
    status: 'Active · Growth Stage',
    horizon: 'Multi-Cycle Growth',
    featured: true,
    summary:
      'Applied intelligence and operational orchestration software embedded inside mission-critical industrial workflows.',
    thesis:
      'Kestrel delivers deterministic decision and automation infrastructure for complex logistics, energy, and regulated enterprise operations where reliability and auditability drive high switching costs.',
    highlights: [
      'Deeply embedded across Fortune 500 operational stacks',
      'High net dollar retention with disciplined enterprise margins',
      'Direct board-level partnership alongside technical founders',
    ],
    plate: 'grid',
  },
  {
    id: 'alder-ridge',
    name: 'Alder & Ridge Partners',
    vertical: 'Private Equity',
    structure: 'Direct Co-Investment',
    region: 'New York',
    status: 'Active · Operating Platform',
    horizon: '7–10+ Years',
    summary:
      'Lower middle-market buyout platform focused on founder-owned specialty manufacturing and technical services.',
    thesis:
      'Partners directly with second-generation and founder-led industrial companies featuring recurring aftermarket demand, high free-cash-flow conversion, and organic commercial modernization.',
    highlights: [
      'Conservative capital structure designed for full-cycle resilience',
      'Add-on acquisition cadence in fragmented regional niches',
      'Aligned executive equity participation across portfolio companies',
    ],
    plate: 'columns',
  },
  {
    id: 'northstar-frontier',
    name: 'Northstar Frontier',
    vertical: 'Venture Capital',
    structure: 'Anchor LP & Directs',
    region: 'San Francisco & New York',
    status: 'Active · Multi-Vintage',
    horizon: '10+ Years',
    summary:
      'Concentrated early-stage venture partnerships across AI infrastructure, longevity science, and financial primitives.',
    thesis:
      'Combines anchor LP positions in disciplined, sub-$250M specialist seed managers with direct VB Inc. co-investment rights in breakout Series A and B portfolio leaders.',
    highlights: [
      'Access to curated founder networks across key technical hubs',
      'Direct pro-rata and co-investment allocation sleeve',
      'Consistent vintage pacing across market cycles',
    ],
    plate: 'orbit',
  },
  {
    id: 'vb-archive',
    name: 'The VB Archive',
    vertical: 'Collectibles',
    structure: 'Direct Collection',
    region: 'Geneva & New York',
    status: 'Permanent Collection',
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
    structure: 'Minority Ownership',
    region: 'Europe & North America',
    status: 'Active · Strategic Stake',
    horizon: 'Permanent Hold',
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
    structure: 'Joint Venture',
    region: 'Milan & Aspen',
    status: 'Active · Development',
    horizon: 'Long-Term Hold',
    summary:
      'Design-forward alpine and urban dining sanctuaries blending heritage Italian gastronomy with private salon culture.',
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
    id: 'veridian-capital-group',
    name: 'Veridian Industrial Holdings',
    vertical: 'Private Equity',
    structure: 'Control Buyout',
    region: 'Chicago & Zurich',
    status: 'Active · Core Holding',
    horizon: 'Permanent Hold',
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
