export interface MetricItem {
  label: string;
  value?: number;
  displayText?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  indianFormat?: boolean;
  sublabel?: string;
  accent?: boolean;
}

export interface FunnelStep {
  step: string;
  title: string;
  detail: string;
}

export interface CalculationRow {
  metric: string;
  value: string;
  note?: string;
}

export interface HospitalDepartment {
  id: 'gastro' | 'ortho';
  name: string;
  adSpend: string;
  opdPatients: number;
  ipdAdmissions: number;
  opdRevenueFormula: string;
  ipdRevenueFormula: string;
  totalRevenueNumeric: number;
  totalRevenueShort: string;
  totalRevenueExact: string;
  conversionRate: number;
  roasNumeric: number;
  roasDisplay: string;
}

export interface BudgetAllocation {
  label: string;
  amount: string;
  sharePercent: number;
  tone: 'blue' | 'teal' | 'coral';
}

export interface CaseStudyOverviewRow {
  number: string;
  id: string;
  title: string;
  platform: string;
  focus: string;
  headlineMetric: string;
}

export const CASE_STUDY_OVERVIEW: CaseStudyOverviewRow[] = [
  {
    number: '01',
    id: 'case-delhi-footwear',
    title: 'Delhi Footwear',
    platform: 'Meta Ads',
    focus: 'Online sales',
    headlineMetric: '≈7X ROAS (6.99X calc.)',
  },
  {
    number: '02',
    id: 'case-hospital',
    title: 'Hospital',
    platform: 'Meta Ads',
    focus: 'Patient footfall & enquiries',
    headlineMetric: '22.5X / 9X ROAS',
  },
  {
    number: '03',
    id: 'case-local-garment',
    title: 'Local Garment Business',
    platform: 'Meta + WhatsApp',
    focus: 'Enquiries & daily sales',
    headlineMetric: '6.67X ROAS',
  },
];

export const DELHI_FOOTWEAR = {
  id: 'case-delhi-footwear',
  number: '01',
  title: 'Delhi Footwear',
  industry: 'Footwear',
  platform: 'Meta Ads',
  image: '/images/case-footwear.webp',
  imageAlt: 'Vibrant commercial studio photograph of unbranded athletic sneaker in white, coral and royal blue for the Delhi Footwear Meta Ads case study',
  objective:
    'Generate consistent footwear sales through Meta Ads while maintaining strong advertising efficiency. The campaign was built around one core metric: purchase, instead of likes, reach or engagement.',
  strategySummary:
    'The strategy focused on product-focused creatives, conversion-focused campaigns, relevant audience targeting, continuous creative optimization, budget monitoring and performance analysis.',
  strategyPoints: [
    'Product-focused creatives',
    'Conversion-focused campaigns',
    'Relevant audience targeting',
    'Continuous creative optimization',
    'Budget monitoring & performance analysis',
    'Testing campaigns around actual purchases',
  ],
  metrics: [
    {
      label: 'Daily ad spend',
      value: 3000,
      prefix: '₹',
      indianFormat: true,
    },
    {
      label: 'Average selling price',
      value: 999,
      prefix: '₹',
      indianFormat: true,
    },
    {
      label: 'Daily sales (approx.)',
      value: 21,
      prefix: '~',
      suffix: ' pairs',
    },
    {
      label: 'Calculated daily revenue',
      value: 20979,
      prefix: '₹',
      indianFormat: true,
      sublabel: 'Snapshot: ~₹21K',
    },
    {
      label: 'Calculated ROAS',
      value: 6.99,
      suffix: 'X',
      decimals: 2,
      sublabel: 'Rounded: ≈7X (approx.)',
      accent: true,
    },
  ] as MetricItem[],
  calculationTable: [
    { metric: 'Daily Ad Spend', value: '₹3,000' },
    { metric: 'Average Selling Price', value: '₹999' },
    { metric: 'Daily Sales', value: '~21 pairs (approximate)' },
    { metric: 'Calculated Daily Revenue', value: '₹999 × 21 = ₹20,979' },
    { metric: 'Calculated ROAS', value: '₹20,979 ÷ ₹3,000 = 6.99X' },
    { metric: 'Rounded ROAS', value: '≈7X (approximately 7X)' },
  ] as CalculationRow[],
  funnel: [
    { step: '01', title: 'Product Creatives', detail: 'Clear, purchase-oriented footwear visuals' },
    { step: '02', title: 'Targeted Reach', detail: 'Relevant Meta Ads buyer audiences' },
    { step: '03', title: 'Conversion Campaign', detail: 'Optimized for purchases, not vanity likes' },
    { step: '04', title: 'Measurable Orders', detail: '~21 pairs/day at ₹3,000/day ad spend' },
  ] as FunnelStep[],
  outcome:
    'With a controlled ₹3,000/day advertising budget, the campaign generated approximately 21 footwear sales per day at an average selling price of ₹999. Based on those supplied figures, calculated daily revenue is ₹20,979 and calculated ROAS is 6.99X (approximately 7X rounded).',
  principle: 'The focus was not just getting traffic. It was turning ad spend into measurable sales.',
  dataNote:
    'Metrics reflect supplied case-study figures. Daily sales (~21 pairs) and rounded ROAS (≈7X) are marked as approximate. Reported revenue is calculated from supplied inputs and is not independently audited.',
  serviceLink: 'Digital Marketing & Growth',
};

export const HOSPITAL_CASE = {
  id: 'case-hospital',
  number: '02',
  title: 'Hospital',
  subtitle: 'Gastroenterology & Orthopaedics',
  industry: 'Healthcare',
  platform: 'Meta Ads (Facebook & Instagram)',
  campaignObjectiveTag: 'Brand Awareness & Patient Enquiries',
  image: '/images/case-hospital.webp',
  imageAlt: 'Warm sunlit modern hospital and specialist clinic corridor representing the Hospital healthcare marketing case study',
  objective:
    'Increase patient footfall for the Gastroenterology and Orthopaedics departments through awareness campaigns and patient enquiries while improving OPD consultations.',
  strategySummary:
    'Awareness campaigns focused on educating patients, building trust in specialist doctors, and increasing OPD consultations. Patients requiring advanced treatment were admitted to the IPD after medical evaluation.',
  departments: [
    {
      id: 'gastro',
      name: 'Gastroenterology',
      adSpend: '₹40,000',
      opdPatients: 50,
      ipdAdmissions: 8,
      opdRevenueFormula: '50 × ₹2,000 = ₹1,00,000',
      ipdRevenueFormula: '8 × ₹1,00,000 = ₹8,00,000',
      totalRevenueNumeric: 900000,
      totalRevenueShort: '₹9L',
      totalRevenueExact: '₹9,00,000',
      conversionRate: 16,
      roasNumeric: 22.5,
      roasDisplay: '22.5X',
    },
    {
      id: 'ortho',
      name: 'Orthopaedics',
      adSpend: '₹40,000',
      opdPatients: 30,
      ipdAdmissions: 6,
      opdRevenueFormula: '30 × ₹2,000 = ₹60,000',
      ipdRevenueFormula: '6 × ₹50,000 = ₹3,00,000',
      totalRevenueNumeric: 360000,
      totalRevenueShort: '₹3.6L',
      totalRevenueExact: '₹3,60,000',
      conversionRate: 20,
      roasNumeric: 9,
      roasDisplay: '9X',
    },
  ] as HospitalDepartment[],
  funnel: [
    { step: '01', title: 'Meta Awareness', detail: 'Educational campaigns building specialist trust' },
    { step: '02', title: 'OPD Consultations', detail: '50 Gastro / 30 Ortho patient visits' },
    { step: '03', title: 'Medical Evaluation', detail: 'Clinical assessment by specialist doctors' },
    { step: '04', title: 'IPD Admissions', detail: '8 Gastro (16%) / 6 Ortho (20%) where required' },
  ] as FunnelStep[],
  outcome:
    'The campaigns generated qualified OPD consultations across both specialist departments (₹40,000 ad spend each) and supported patient awareness leading to medical evaluations and reported department revenue of ₹9,00,000 (Gastroenterology, 22.5X ROAS) and ₹3,60,000 (Orthopaedics, 9X ROAS).',
  healthcareDisclaimer:
    'Healthcare marketing disclaimer: This is presented strictly as a healthcare awareness and enquiry case study. Advertising does not determine medical treatment, clinical decisions, or guarantee patient outcomes. All IPD admissions followed independent medical evaluation.',
  dataNote:
    'Reported revenue figures (₹9,00,000 and ₹3,60,000) reflect the supplied case-study material and are not independently audited financial statements.',
  serviceLink: 'Digital Marketing & Growth',
};

export const LOCAL_GARMENT = {
  id: 'case-local-garment',
  number: '03',
  title: 'Local Garment Business',
  industry: 'Fashion & Retail',
  platform: 'Meta Ads (Facebook & Instagram) + WhatsApp Marketing',
  image: '/images/case-garment.webp',
  imageAlt: 'Sunlit modern fashion boutique displaying coral, cobalt blue, amber and ivory cotton outfits representing the Local Garment Business case study',
  objective:
    'Increase product enquiries and generate consistent daily sales using Meta Ads and WhatsApp Marketing.',
  strategySummary:
    'Instead of sending users to a website, customers were directed to WhatsApp, where they explored the latest collection, received pricing and size details, and completed their purchase through personalized conversations.',
  dailySpend: '₹1,500',
  allocations: [
    { label: 'Awareness', amount: '₹300/day', sharePercent: 20, tone: 'blue' },
    { label: 'WhatsApp Leads', amount: '₹900/day', sharePercent: 60, tone: 'teal' },
    { label: 'Retargeting', amount: '₹300/day', sharePercent: 20, tone: 'coral' },
  ] as BudgetAllocation[],
  winningCreatives: [
    'Offer & Discount Campaigns',
    'New Collection Launch',
    'Product Carousel Ads',
  ],
  metrics: [
    {
      label: 'Product checks',
      displayText: '490–530',
    },
    {
      label: 'WhatsApp leads',
      displayText: '50–60',
    },
    {
      label: 'Daily sales',
      value: 5,
    },
    {
      label: 'Cost per sale',
      value: 300,
      prefix: '₹',
      indianFormat: true,
    },
    {
      label: 'Average order value',
      value: 2000,
      prefix: '₹',
      indianFormat: true,
    },
    {
      label: 'Daily revenue',
      value: 10000,
      prefix: '₹',
      indianFormat: true,
    },
    {
      label: 'Calculated ROAS',
      value: 6.67,
      suffix: 'X',
      decimals: 2,
      accent: true,
    },
  ] as MetricItem[],
  calculationTable: [
    { metric: 'Daily Advertising Spend', value: '₹1,500 (₹300 + ₹900 + ₹300)' },
    { metric: 'Product Checks', value: '490–530' },
    { metric: 'WhatsApp Leads', value: '50–60' },
    { metric: 'Daily Sales', value: '5 orders/day' },
    { metric: 'Cost Per Sale', value: '₹300 (₹1,500 ÷ 5)' },
    { metric: 'Average Order Value', value: '₹2,000' },
    { metric: 'Daily Revenue', value: '₹10,000 (₹2,000 × 5)' },
    { metric: 'ROAS', value: '6.67X (₹10,000 ÷ ₹1,500)' },
  ] as CalculationRow[],
  funnel: [
    { step: '01', title: 'Local Awareness', detail: '₹300/day discovery reach in local market' },
    { step: '02', title: 'Product Interest', detail: '490–530 product checks from creatives' },
    { step: '03', title: 'WhatsApp Enquiry', detail: '50–60 leads driven at ₹900/day allocation' },
    { step: '04', title: 'Personalized Chat', detail: 'Collection browsing, pricing & size support' },
    { step: '05', title: 'Purchase', detail: '5 daily orders · ₹10,000 revenue · 6.67X ROAS' },
  ] as FunnelStep[],
  outcome:
    'This direct Meta-to-WhatsApp funnel helped generate consistent daily orders (5/day at ₹300 cost per sale, ₹2,000 average order value, ₹10,000 daily revenue and 6.67X ROAS) while keeping customer acquisition straightforward and conversational.',
  durationNote:
    'Duration note from source PDF: Page 7 lists a 30-day campaign duration, while Page 8 notes the result was achieved after 2 months of testing different ad campaigns and Meta training. These two source references are shown separately and not merged into a single duration.',
  dataNote:
    'All figures reflect supplied case-study material and are not independently audited revenue statements.',
  serviceLink: 'Digital Marketing & Growth',
};
