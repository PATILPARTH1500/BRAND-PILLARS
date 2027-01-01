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
  id: 'footwear' | 'hospital' | 'garment';
  title: string;
  platform: string;
  focus: string;
  headlineMetric: string;
}

export const CASE_STUDY_OVERVIEW: CaseStudyOverviewRow[] = [
  {
    number: '01',
    id: 'footwear',
    title: 'Delhi Footwear',
    platform: 'Meta Ads',
    focus: 'Direct online sales',
    headlineMetric: '≈7X ROAS',
  },
  {
    number: '02',
    id: 'hospital',
    title: 'Hospital',
    platform: 'Meta Ads',
    focus: 'Patient footfall & enquiries',
    headlineMetric: '22.5X / 9X ROAS',
  },
  {
    number: '03',
    id: 'garment',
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
  objective: 'Drive consistent footwear purchases on Meta Ads while maintaining strong efficiency.',
  strategySummary:
    'Product-focused creatives, conversion campaigns, targeted audiences and ongoing optimization tied strictly to purchases.',
  strategyPoints: [
    'Product-focused creatives',
    'Conversion-focused campaigns',
    'Relevant audience targeting',
    'Continuous creative optimization',
    'Budget monitoring & analysis',
    'Tested around actual purchases',
  ],
  metrics: [
    { label: 'Daily spend', value: 3000, prefix: '₹', indianFormat: true },
    { label: 'Avg. price', value: 999, prefix: '₹', indianFormat: true },
    { label: 'Daily sales', value: 21, prefix: '~', suffix: ' pairs' },
    { label: 'Daily revenue', value: 20979, prefix: '₹', indianFormat: true, sublabel: 'Snapshot: ~₹21K' },
    {
      label: 'Calculated ROAS',
      value: 6.99,
      suffix: 'X',
      decimals: 2,
      sublabel: 'Rounded: ≈7X approx.',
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
    { step: '01', title: 'Product Creatives', detail: 'Purchase-led visuals' },
    { step: '02', title: 'Targeted Reach', detail: 'Relevant Meta buyers' },
    { step: '03', title: 'Conversion Setup', detail: 'Purchase optimization' },
    { step: '04', title: 'Orders', detail: '~21 pairs/day' },
  ] as FunnelStep[],
  outcome:
    'At ₹3,000/day spend, the campaign generated ~21 pairs/day (₹999 ASP), calculated daily revenue of ₹20,979 and 6.99X ROAS (≈7X rounded).',
  principle: 'Turning ad spend into measurable sales, not vanity likes.',
  dataNote: 'Supplied figures; ~21 pairs and ≈7X are approximate. Not independently audited revenue.',
  serviceLink: 'Digital Marketing & Growth',
};

export const HOSPITAL_CASE = {
  id: 'case-hospital',
  number: '02',
  title: 'Hospital',
  subtitle: 'Gastroenterology & Orthopaedics',
  industry: 'Healthcare',
  platform: 'Meta Ads (Facebook & Instagram)',
  image: '/images/case-hospital.webp',
  imageAlt: 'Warm sunlit modern hospital and specialist clinic corridor representing the Hospital healthcare marketing case study',
  objective: 'Increase patient footfall and OPD consultations for Gastroenterology and Orthopaedics.',
  strategySummary:
    'Patient education and specialist awareness campaigns on Meta Ads driving OPD visits and subsequent medical evaluations.',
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
    { step: '01', title: 'Meta Awareness', detail: 'Specialist trust content' },
    { step: '02', title: 'OPD Visits', detail: '50 Gastro / 30 Ortho' },
    { step: '03', title: 'Medical Review', detail: 'Doctor evaluation' },
    { step: '04', title: 'IPD Admissions', detail: '8 (16%) / 6 (20%)' },
  ] as FunnelStep[],
  healthcareDisclaimer:
    'Healthcare disclaimer: Awareness case study only. Advertising does not determine medical treatment or guarantee patient outcomes.',
  dataNote: 'Reported revenue (₹9,00,000 and ₹3,60,000) is supplied data, not independently audited.',
  serviceLink: 'Digital Marketing & Growth',
};

export const LOCAL_GARMENT = {
  id: 'case-local-garment',
  number: '03',
  title: 'Local Garment Business',
  industry: 'Fashion & Retail',
  platform: 'Meta Ads + WhatsApp Marketing',
  image: '/images/case-garment.webp',
  imageAlt: 'Sunlit modern fashion boutique displaying coral, cobalt blue, amber and ivory cotton outfits representing the Local Garment Business case study',
  objective: 'Increase product enquiries and consistent daily sales via Meta Ads and WhatsApp.',
  strategySummary:
    'Directed shoppers straight to WhatsApp to browse collections, check sizes and pricing, and complete orders via chat.',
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
    { label: 'Product checks', displayText: '490–530' },
    { label: 'WhatsApp leads', displayText: '50–60' },
    { label: 'Daily sales', value: 5 },
    { label: 'Cost per sale', value: 300, prefix: '₹', indianFormat: true },
    { label: 'Avg. order value', value: 2000, prefix: '₹', indianFormat: true },
    { label: 'Daily revenue', value: 10000, prefix: '₹', indianFormat: true },
    { label: 'ROAS', value: 6.67, suffix: 'X', decimals: 2, accent: true },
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
    { step: '01', title: 'Awareness', detail: '₹300/day reach' },
    { step: '02', title: 'Interest', detail: '490–530 checks' },
    { step: '03', title: 'WhatsApp', detail: '50–60 leads' },
    { step: '04', title: 'Conversation', detail: 'Sizes & pricing' },
    { step: '05', title: 'Purchase', detail: '5 orders/day' },
  ] as FunnelStep[],
  durationNote:
    'Source PDF notes a 30-day campaign duration (p.7) and separately states results followed 2 months of testing and Meta training (p.8).',
  dataNote: 'Supplied figures; not independently audited revenue.',
  serviceLink: 'Digital Marketing & Growth',
};
