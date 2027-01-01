export interface NavItem {
  id: string;
  label: string;
}

export interface JourneyStage {
  period: string;
  label: string;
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
  note: string;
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
    label: 'The First Step',
    title: 'A simple vision from home',
    description:
      'Every big journey begins with a small step. Ours began in 2019 with a clear goal — helping businesses build their identity in the digital world through reliable website development.',
  },
  {
    period: '2019 — 2021',
    label: 'Early Foundation',
    title: 'Two years of hands-on building',
    description:
      'Working independently from home, we built our early client base through freelancing, personal connections and word-of-mouth referrals. Each website project sharpened our understanding of real business challenges and market visibility.',
  },
  {
    period: 'Next Chapter',
    label: 'A Bigger Vision',
    title: 'Hassan introduces digital marketing',
    description:
      'Our Founder, Hassan, envisioned moving beyond website development alone — helping businesses grow through digital platforms, creative communication and strategic marketing. That vision laid the foundation for Brand Pillars Studios.',
    highlight: true,
  },
  {
    period: 'Today',
    label: 'Full-Service Agency',
    title: 'One partner for digital growth',
    description:
      'Today, Brand Pillars Studios brings together digital marketing, website and app development, branding, creative production, influencer marketing and platform growth solutions under one roof.',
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
    description:
      'We create strategic digital marketing campaigns that help businesses increase visibility, connect with potential customers, and generate meaningful business opportunities.',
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
    systemRole: 'Drives targeted visibility, qualified enquiries and sustained audience demand.',
  },
  {
    number: '02',
    title: 'Creative & Content Production',
    description:
      "We create engaging and impactful content that communicates your brand's message, captures attention, and builds meaningful connections with your audience.",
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
    systemRole: 'Translates strategy into stories, visuals and campaigns people remember.',
  },
  {
    number: '03',
    title: 'Search Engine & Online Visibility',
    description:
      'We help brands improve their online discoverability and establish a stronger presence across search engines, local searches, and AI-powered platforms.',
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
    systemRole: 'Places your business clearly in front of search, local and AI-driven discovery.',
  },
  {
    number: '04',
    title: 'Website & App Development',
    description:
      'We design and develop modern, responsive, and user-friendly digital platforms that help businesses establish credibility, connect with customers, and grow online.',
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
    originNote: 'Where Brand Pillars Studios began in 2019',
    image: '/images/service-web.webp',
    imageAlt: 'Contemporary web and app design desk with wide monitor displaying colorful interface blocks',
    systemRole: 'Our foundational craft since 2019 — reliable platforms built for credibility and conversion.',
  },
  {
    number: '05',
    title: 'Branding & Personal Branding',
    description:
      'We help businesses and individuals build distinctive brand identities that communicate their vision, establish credibility, and create a lasting impression.',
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
    systemRole: 'Defines how your brand looks, speaks and earns instant trust in the market.',
  },
  {
    number: '06',
    title: 'Influencer & Creator Marketing',
    description:
      'We connect brands with relevant creators and influencers to build authentic collaborations, increase brand awareness, and reach engaged audiences.',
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
    systemRole: 'Extends brand trust through relevant voices and community-driven content.',
  },
  {
    number: '07',
    title: 'Marketplace & Digital Platform Marketing',
    description:
      'We help businesses expand their reach across leading digital platforms through targeted advertising, content strategies, and marketplace growth solutions.',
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
    systemRole: 'Expands commercial reach across marketplaces, video and audio platforms.',
  },
];

export const INVESTMENT_FACTORS: InvestmentFactor[] = [
  {
    number: '01',
    title: 'Business Requirements',
    description: 'Understanding your industry, business model, and objectives.',
  },
  {
    number: '02',
    title: 'Scope of Work',
    description: 'Services, platforms, and deliverables involved.',
  },
  {
    number: '03',
    title: 'Marketing Strategy',
    description: 'Campaign planning, creative direction, and execution requirements.',
  },
  {
    number: '04',
    title: 'Project Complexity',
    description: 'The resources, expertise, and time required.',
  },
  {
    number: '05',
    title: 'Growth Objectives',
    description: 'Your desired outcomes and long-term business goals.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    number: '01',
    title: 'Monthly Retainers',
    description:
      'For businesses looking for consistent marketing, creative services, and ongoing digital growth support.',
    bestFor: 'Ongoing Growth & Visibility',
  },
  {
    number: '02',
    title: 'Project-Based Pricing',
    description:
      'For specific projects such as website development, app development, branding, and creative production.',
    bestFor: 'Defined Launches & Builds',
  },
  {
    number: '03',
    title: 'Performance Marketing Management',
    description:
      'Customized management plans for Meta Ads, Google Ads, lead generation, and advertising campaigns.',
    bestFor: 'Targeted Paid Acquisition',
  },
  {
    number: '04',
    title: 'Complete Digital Growth Solutions',
    description:
      'Integrated solutions combining multiple services to build and strengthen your overall digital presence.',
    bestFor: 'End-to-End Brand Partnership',
  },
];

/**
 * Contact details are intentional placeholders until official Brand Pillars Studios details are supplied.
 * Update once here to reflect across the Contact section, WhatsApp buttons, and Footer.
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
    note: 'Replace with official WhatsApp number',
  },
  {
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    note: 'Placeholder email',
  },
  {
    label: 'Instagram',
    value: '@brandpillarsstudios.placeholder',
    href: 'https://instagram.com/',
    note: 'Replace with Instagram handle',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/company/brand-pillars-studios-placeholder',
    href: 'https://linkedin.com/',
    note: 'Replace with LinkedIn URL',
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICE_CATEGORIES.map((s) => s.title),
  'Complete Digital Growth Solutions',
];
