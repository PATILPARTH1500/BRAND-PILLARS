export interface NavItem {
  id: string;
  label: string;
}

export interface JourneyStage {
  period: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface IndustryItem {
  number: string;
  name: string;
}

export interface ServiceCategory {
  number: string;
  title: string;
  description: string;
  services: string[];
  isOrigin?: boolean;
  originNote?: string;
  image: string;
  imageAlt: string;
  systemRole: string;
}

export interface InvestmentFactor {
  number: string;
  title: string;
  description: string;
}

export interface EngagementModel {
  number: string;
  title: string;
  description: string;
  bestFor: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
}

export const BRAND_NAME = 'Brand Pillars Studios';
export const BRAND_ESTABLISHED = '2019';
export const BRAND_FOUNDER = 'Hassan';
export const BRAND_TAGLINE = 'Building Brands. Creating Possibilities. Driving Growth.';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    period: '2019',
    title: 'Started from home',
    description: 'Launched with a focus on helping businesses establish their identity via website development.',
  },
  {
    period: '2019–2021',
    title: 'Built through referrals',
    description: 'Grew independently through freelancing, personal connections and word-of-mouth website projects.',
  },
  {
    period: 'Next Chapter',
    title: 'Hassan added digital marketing',
    description: 'Founder Hassan expanded beyond websites into digital platforms, creative content and strategic marketing.',
    highlight: true,
  },
  {
    period: 'Today',
    title: 'Full-service growth agency',
    description: 'Marketing, websites, apps, branding, production and creator growth unified under one roof.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  { number: '01', name: 'Fashion, Apparel & Lifestyle' },
  { number: '02', name: 'Jewellery & Luxury Brands' },
  { number: '03', name: 'Real Estate & Property' },
  { number: '04', name: 'Food, Restaurants & Hospitality' },
  { number: '05', name: 'Healthcare & Wellness' },
  { number: '06', name: 'Education & E-learning' },
  { number: '07', name: 'Events, Entertainment & Influencer Industry' },
  { number: '08', name: 'Travel & Tourism' },
  { number: '09', name: 'E-commerce & Retail' },
  { number: '10', name: 'Fitness & Personal Branding' },
  { number: '11', name: 'Local Businesses, Startups & Established Enterprises' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    number: '01',
    title: 'Digital Marketing & Growth',
    description: 'Targeted campaigns built to increase visibility, reach buyers and drive enquiries.',
    services: [
      'Digital Marketing Strategy',
      'Social Media Marketing (SMM)',
      'Social Media Optimization (SMO)',
      'Performance Marketing',
      'Meta Ads (Facebook & Instagram)',
      'Google Ads & Search Campaigns',
      'Lead Generation Campaigns',
      'Remarketing & Retargeting',
    ],
    image: '/images/service-marketing.webp',
    imageAlt: 'Bright sunlit digital marketing desk with laptop analytics charts, smartphone and coffee cup',
    systemRole: 'Drives targeted visibility, qualified enquiries and sustained demand.',
  },
  {
    number: '02',
    title: 'Creative & Content Production',
    description: 'Scroll-stopping content and video designed to express your brand clearly.',
    services: [
      'Social Media Content Creation',
      'Professional Video Production',
      'Reels & Short-Form Video Editing',
      'Graphic Design & Creative Posts',
      'Product Photography & Videography',
      'Brand Storytelling',
      'Advertising Creatives & Promotional Videos',
    ],
    image: '/images/service-creative.webp',
    imageAlt: 'Modern creative content production studio with camera, lighting and colorful backdrops',
    systemRole: 'Turns strategy into visuals, stories and ads people remember.',
  },
  {
    number: '03',
    title: 'Search Engine & Online Visibility',
    description: 'Higher discoverability across Google search, local listings and AI-powered platforms.',
    services: [
      'Search Engine Optimization (SEO)',
      'Local SEO',
      'Generative Engine Optimization (GEO)',
      'Google Business Profile Management',
      'Website SEO & Technical Optimization',
      'Online Reputation Management',
      'Search Visibility & Brand Positioning',
    ],
    image: '/images/service-branding.webp',
    imageAlt: 'Colorful brand identity flat-lay representing search visibility and brand positioning',
    systemRole: 'Puts your business in front of active search and local buyers.',
  },
  {
    number: '04',
    title: 'Website & App Development',
    description: 'Fast, responsive websites and apps built for credibility and online growth.',
    services: [
      'Business Website Development',
      'E-commerce Website Development',
      'Landing Page Development',
      'Custom Web Application Development',
      'Android & iOS App Development',
      'UI/UX Design',
      'Website Maintenance & Optimization',
    ],
    isOrigin: true,
    originNote: 'Core origin since 2019',
    image: '/images/service-web.webp',
    imageAlt: 'Contemporary web and app design desk with wide monitor displaying colorful interface blocks',
    systemRole: 'Our 2019 foundation — dependable platforms built to convert.',
  },
  {
    number: '05',
    title: 'Branding & Personal Branding',
    description: 'Distinctive identities for businesses and founders that earn instant trust.',
    services: [
      'Brand Identity Development',
      'Logo & Visual Identity Design',
      'Brand Strategy & Positioning',
      'Personal Branding',
      'Founder & Business Branding',
      'Brand Communication',
      'Creative Brand Campaigns',
    ],
    image: '/images/service-branding.webp',
    imageAlt: 'Vibrant coral, cobalt blue and marigold stationery cards and color swatch fan on light oak desk',
    systemRole: 'Defines how your brand looks, speaks and stands apart.',
  },
  {
    number: '06',
    title: 'Influencer & Creator Marketing',
    description: 'Authentic creator collaborations that expand reach with engaged audiences.',
    services: [
      'Influencer Marketing',
      'Creator Collaborations',
      'Influencer Campaign Management',
      'UGC Content Creation',
      'Creator Profile Management',
      'Influencer Discovery & Coordination',
    ],
    image: '/images/service-creative.webp',
    imageAlt: 'Bright creative production studio with vibrant backdrops for creator and influencer campaigns',
    systemRole: 'Builds trust through relevant voices and authentic content.',
  },
  {
    number: '07',
    title: 'Marketplace & Digital Platform Marketing',
    description: 'Targeted growth across Amazon, Flipkart, YouTube and Spotify.',
    services: [
      'Amazon & Flipkart Marketing',
      'Marketplace Advertising',
      'Product Listing Optimization',
      'YouTube Channel Growth & Marketing',
      'YouTube Advertising',
      'Spotify Promotion & Advertising',
      'E-commerce Growth Strategy',
    ],
    image: '/images/service-marketing.webp',
    imageAlt: 'Modern marketing workstation representing marketplace, video and digital platform growth',
    systemRole: 'Scales reach across marketplaces, video and audio channels.',
  },
];

export const INVESTMENT_FACTORS: InvestmentFactor[] = [
  {
    number: '01',
    title: 'Business Requirements',
    description: 'Your industry, model and goals.',
  },
  {
    number: '02',
    title: 'Scope of Work',
    description: 'Services, platforms and deliverables.',
  },
  {
    number: '03',
    title: 'Marketing Strategy',
    description: 'Planning, creatives and execution.',
  },
  {
    number: '04',
    title: 'Project Complexity',
    description: 'Time, expertise and resources.',
  },
  {
    number: '05',
    title: 'Growth Objectives',
    description: 'Desired outcomes and scale.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    number: '01',
    title: 'Monthly Retainers',
    description: 'Ongoing marketing, creatives and consistent digital growth support.',
    bestFor: 'Ongoing growth',
  },
  {
    number: '02',
    title: 'Project-Based Pricing',
    description: 'Fixed scope for websites, apps, branding or creative production.',
    bestFor: 'Defined launches',
  },
  {
    number: '03',
    title: 'Performance Marketing Management',
    description: 'Custom plans for Meta Ads, Google Ads and lead generation.',
    bestFor: 'Paid acquisition',
  },
  {
    number: '04',
    title: 'Complete Digital Growth Solutions',
    description: 'Integrated multi-service execution across your entire digital presence.',
    bestFor: 'End-to-end partner',
  },
];

/**
 * Contact details are intentional placeholders until official Brand Pillars Studios details are supplied.
 */
export const CONTACT_EMAIL = 'hello@brandpillarsstudios.placeholder';
export const WHATSAPP_DISPLAY = '+91 00000 00000';
export const WHATSAPP_DEFAULT_URL =
  'https://wa.me/?text=Hello%20Brand%20Pillars%20Studios%2C%20I%20would%20like%20to%20discuss%20my%20business%20requirements%20and%20get%20a%20custom%20proposal.';

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY,
    href: WHATSAPP_DEFAULT_URL,
  },
  {
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    label: 'Instagram',
    value: '@brandpillarsstudios.placeholder',
    href: 'https://instagram.com/',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/company/brand-pillars-studios-placeholder',
    href: 'https://linkedin.com/',
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICE_CATEGORIES.map((s) => s.title),
  'Complete Digital Growth Solutions',
];
