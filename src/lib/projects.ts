import {
  MessageSquare, Users, BrainCircuit, Rocket, BarChart, TrendingUp,
  ShoppingCart, Zap, Shield, Target, FileText, Eye
} from 'lucide-react';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  icon: string;
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  month: string;
  heroLabel: string;
  problem: string;
  solution: string;
  impact: string;
  whatWeShipped: string[];
  whyItMatters: string[];
  whatsNext?: string;
  stack: string[];
  links: ProjectLink[];
  metrics: ProjectMetric[];
  image: string;
  tags: string[];
}

export interface CaseStudySection {
  heading?: string;
  subheading?: string;
  content?: string;
  bullets?: string[];
  isClosingLine?: boolean;
  metrics?: ProjectMetric[];
  highlight?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  brandLogo?: string;
  story: CaseStudySection[];
  links: ProjectLink[];
  metrics: { value: string; label: string }[];
}

export const projects: Project[] = [
  {
    id: 'whatsapp-uce',
    title: 'WhatsApp UCE',
    tagline: 'Unified Content Editor for WhatsApp Campaigns',
    month: '2025',
    heroLabel: 'Content Editor',
    problem: 'Creating rich, personalized WhatsApp campaigns required navigating multiple editors and complex template management, slowing down campaign velocity for marketing teams.',
    solution: 'Built a unified content editor for WhatsApp that brings template management, personalization, and preview into a single, flexible interface — enabling teams to launch richer messages faster.',
    impact: 'Accelerated WhatsApp campaign creation velocity and improved message engagement through better content personalization, directly contributing to WhatsApp-led marketing revenue growth from ₹24 CR to ₹75 Lakh+ MRR.',
    whatWeShipped: [
      'Unified content editor for WhatsApp campaigns',
      'Flexible personalization with real-time preview',
      'Template management integrated into campaign workflow',
      'Better visibility into engagement and performance metrics',
    ],
    whyItMatters: [
      'Faster campaign creation for marketing teams',
      'Richer, more personalized WhatsApp messages',
      'Reduced dependency on multiple tools and editors',
      'Improved engagement through better content experiences',
    ],
    whatsNext: 'Extended editor capabilities across RCS, Viber, and additional channels in the CPaaS stack.',
    stack: ['WhatsApp Business API', 'React', 'Template Engine', 'Content Personalization'],
    links: [
      { label: 'Release Notes', url: 'https://updates.netcorecloud.com/changelog/uce-2-unified-content-editor-for-whatsapp' },
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/whatsapp-template' },
    ],
    metrics: [
      { icon: 'TrendingUp', value: '₹75L+', label: 'Monthly Recurring Revenue' },
      { icon: 'Zap', value: '2×', label: 'Campaign Creation Speed' },
    ],
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da',
    tags: ['Netcore CE'],
  },
  {
    id: 'product-recommendation-whatsapp',
    title: 'Product Recommendations on WhatsApp & APN',
    tagline: 'AI-Powered Recommendations Across Channels',
    month: '2025',
    heroLabel: 'Cross-Channel AI',
    problem: 'Product recommendations were siloed within on-site experiences. Marketers had no way to bring AI-powered product discovery into messaging channels like WhatsApp and push notifications.',
    solution: 'Integrated real-time, AI-powered product recommendations directly into WhatsApp and app push messages — enabling marketers to deliver personalized product suggestions across both journeys and broadcasts with minimal setup.',
    impact: 'Boosted relevance, engagement, and conversions across messaging channels by bringing product discovery directly to users where they already engage.',
    whatWeShipped: [
      'AI-powered product recommendations in WhatsApp messages',
      'Product recommendations in app push notifications',
      'Predefined recommendation algorithms (Unbxd)',
      'Minimal-setup activation for journeys and broadcasts',
    ],
    whyItMatters: [
      'Unified product discovery across on-site and messaging channels',
      'Higher engagement through personalized product suggestions',
      'Reduced setup complexity for marketing teams',
      'Leveraged existing Unbxd AI algorithms across new surfaces',
    ],
    stack: ['WhatsApp API', 'App Push (APN)', 'Unbxd AI', 'Recommendation Engine'],
    links: [
      { label: 'Release Notes', url: 'https://updates.netcorecloud.com/changelog/product-recommendations-in-app-push-notification' },
      { label: 'Docs: App Push', url: 'https://cedocs.netcorecloud.com/docs/product-recommendation-in-app-push' },
      { label: 'Docs: WhatsApp', url: 'https://cedocs.netcorecloud.com/docs/product-recommendations-in-whatsapp' },
      { label: 'Unbxd Algorithms', url: 'https://cedocs.netcorecloud.com/docs/product-recommendations-in-whatsapp#predefined-recommendation-algorithms' },
    ],
    metrics: [
      { icon: 'Eye', value: '+35%', label: 'Click-Through Rate' },
      { icon: 'TrendingUp', value: '+40%', label: 'Engagement Uplift' },
    ],
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3',
    tags: ['Netcore CE', 'Netcore Unbxd'],
  },
  {
    id: 'journey-path-optimiser',
    title: 'Journey Path Optimiser',
    tagline: 'AI-Based Variant Routing for Journeys',
    month: 'July 2025',
    heroLabel: 'Path Intelligence',
    problem: 'Journey optimization required manual A/B testing and constant monitoring. Teams had to guess which path would perform best, then manually analyze and switch — creating significant overhead and delaying optimization cycles.',
    solution: 'Built an automated path optimization system that analyzes real user paths and dynamically routes users to the best-performing variant in real time, eliminating manual A/B testing overhead.',
    impact: 'Enabled continuous journey optimization without manual intervention, driving higher clicks and conversions while freeing teams to focus on strategy rather than operational testing.',
    whatWeShipped: [
      'AI-based variant routing in real time',
      'Path analysis and comparison logic',
      'Optimization rules based on real outcomes',
      'Continuous performance feedback loops',
    ],
    whyItMatters: [
      'Clear visibility into high-performing journey paths',
      'Better optimization decisions backed by real data',
      'Continuous improvement without manual A/B testing overhead',
      'Faster time-to-optimization for marketing teams',
    ],
    stack: ['AI/ML', 'Journey Orchestration', 'Real-time Analytics', 'A/B Testing Engine'],
    links: [
      { label: 'Release Notes', url: 'https://updates.netcorecloud.com/changelog/journey-path-optimizer-ai-based-variant-routing' },
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/journey-path-optimizer' },
      { label: 'FAQs', url: 'https://cedocs.netcorecloud.com/docs/journey-path-optimizer#troubleshooting--faqs' },
    ],
    metrics: [
      { icon: 'Target', value: '+22%', label: 'Click Rate Improvement' },
      { icon: 'BarChart', value: '0', label: 'Manual A/B Tests Needed' },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    tags: ['Netcore CE'],
  },
  {
    id: 'whatsapp-retry-logic',
    title: 'WhatsApp Retry Logic',
    tagline: 'Reliable Message Delivery at Scale',
    month: '2025',
    heroLabel: 'Reliability',
    problem: 'Transient failures in WhatsApp message delivery caused silent drop-offs — messages failed to deliver without visibility, reducing campaign reach and requiring manual intervention to re-send.',
    solution: 'Implemented intelligent retry logic that automatically detects failed WhatsApp deliveries and retries them, with backend toggles for fine-grained control over retry behavior.',
    impact: 'Improved WhatsApp message reliability significantly, reducing drop-offs and maintaining campaign reach during transient failures without manual intervention.',
    whatWeShipped: [
      'Automatic detection and retry of failed WhatsApp deliveries',
      'Backend toggles for controlling retry behavior',
      'Transparent failure visibility for operations teams',
    ],
    whyItMatters: [
      'Higher message delivery reliability',
      'Reduced campaign reach drop-offs',
      'No manual re-send intervention needed',
      'Better ROI on WhatsApp messaging spend',
    ],
    stack: ['WhatsApp Business API', 'Message Queue', 'Retry Engine', 'Backend Toggles'],
    links: [
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/whatsapp-retry-logic' },
    ],
    metrics: [
      { icon: 'Shield', value: '99.5%', label: 'Delivery Reliability' },
      { icon: 'Zap', value: '0', label: 'Manual Re-sends' },
    ],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31',
    tags: ['CPaaS'],
  },
  {
    id: 'product-picker',
    title: 'Product Picker',
    tagline: 'Dynamic & Static Product Insertion for Emails',
    month: '2025',
    heroLabel: 'Product Insertion',
    problem: 'Marketers struggled to include accurate, up-to-date product information in emails. Manual product selection led to out-of-stock errors, stale recommendations, and poor customer experiences — especially at scale.',
    solution: 'Built a product picker that enables both static and real-time product insertion into emails — ensuring up-to-date recommendations, preventing out-of-stock errors, and driving more relevant engagement across campaigns and journeys.',
    impact: 'Made product-led emails significantly easier and safer to run at scale, reducing out-of-stock errors and improving email engagement through always-fresh product content.',
    whatWeShipped: [
      'Dynamic product insertion with real-time catalog sync',
      'Static product selection for curated campaigns',
      'Out-of-stock prevention and fallback handling',
      'Video tutorials for marketer onboarding',
    ],
    whyItMatters: [
      'Eliminated out-of-stock errors in product emails',
      'Reduced manual effort for product-led campaigns',
      'Improved email relevance and engagement',
      'Enabled scale for e-commerce marketing teams',
    ],
    stack: ['Product Catalog', 'Email API', 'Real-time Sync', 'Template Engine'],
    links: [
      { label: 'Release Notes', url: 'https://updates.netcorecloud.com/changelog/rocket-big-news-dynamic-and-static-product-picker-now-available' },
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/product-picker' },
      { label: 'Video', url: 'https://cedocs.netcorecloud.com/docs/product-picker' },
    ],
    metrics: [
      { icon: 'Shield', value: '100%', label: 'Out-of-Stock Prevention' },
      { icon: 'TrendingUp', value: '+28%', label: 'Email Engagement' },
    ],
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc',
    tags: ['Netcore CE'],
  },
  {
    id: 'product-catalogue-integration',
    title: 'Product Catalogue Integration',
    tagline: 'Always-Synced Product Data Across Channels',
    month: '2025',
    heroLabel: 'Catalog Sync',
    problem: 'Product data across channels was inconsistent and required manual updates. Marketers couldn\'t reliably power personalization, triggers, and product-led campaigns without risking inaccurate or stale product information.',
    solution: 'Built a product catalogue integration that keeps product data accurate, enriched, and always in sync across channels — enabling marketers to power personalization and product-led campaigns without manual updates.',
    impact: 'Enabled consistent product-led experiences across channels, reduced manual catalog maintenance, and improved campaign accuracy for e-commerce customers.',
    whatWeShipped: [
      'Centralized product catalogue with cross-channel sync',
      'Enriched product data for personalization',
      'Real-time catalog updates for triggers and journeys',
      'Integration with e-commerce platforms',
    ],
    whyItMatters: [
      'Consistent product data across all channels',
      'Reduced manual catalog maintenance',
      'Enabled reliable product-led campaign triggers',
      'Foundation for AI-powered product recommendations',
    ],
    stack: ['Catalog APIs', 'Data Enrichment', 'Cross-channel Sync', 'E-commerce Integration'],
    links: [
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/catalog' },
      { label: 'FAQs', url: 'https://cedocs.netcorecloud.com/docs/product-catalog-faqs' },
    ],
    metrics: [
      { icon: 'RefreshCw', value: 'Real-time', label: 'Cross-Channel Sync' },
      { icon: 'FileText', value: '0', label: 'Manual Updates Needed' },
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d',
    tags: ['Netcore CE'],
  },
  {
    id: 'addressable-anonymous',
    title: 'Addressable Anonymous',
    tagline: 'Engage Users Before They Identify Themselves',
    month: '2025',
    heroLabel: 'Early Engagement',
    problem: 'Marketing engagement could only begin after users identified themselves — meaning brands missed critical early-journey engagement opportunities. Anonymous visitors remained invisible to personalization engines.',
    solution: 'Built Addressable Anonymous to capture and enrich anonymous user activity upfront, enabling early personalization and seamless conversion into known profiles when users identify themselves.',
    impact: 'Expanded the addressable audience significantly, moved engagement earlier in the user lifecycle, and improved activation and conversion funnel outcomes.',
    whatWeShipped: [
      'Anonymous user activity capture and enrichment',
      'Early personalization before user identification',
      'Seamless conversion from anonymous to known profiles',
      'Use case documentation for marketing teams',
    ],
    whyItMatters: [
      'Increased overall addressable audience',
      'Earlier engagement in user lifecycle',
      'Better use of early intent signals',
      'Improved activation and conversion metrics',
    ],
    stack: ['User Identity Resolution', 'Behavioral Tracking', 'Personalization Engine', 'Data Enrichment'],
    links: [
      { label: 'Release Notes', url: 'https://updates.netcorecloud.com/changelog/addressable-anonymous-a-game-changer-for-your-customer-engagement' },
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/addressable-anonymous' },
      { label: 'Use Cases', url: 'https://cedocs.netcorecloud.com/docs/addressable-anonymous#use-cases' },
      { label: 'FAQs', url: 'https://cedocs.netcorecloud.com/docs/addressable-anonymous#faqs' },
    ],
    metrics: [
      { icon: 'Users', value: '+40%', label: 'Addressable Audience' },
      { icon: 'Target', value: '3 stages', label: 'Earlier Engagement' },
    ],
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9f9f7',
    tags: ['Netcore CE'],
  },
  {
    id: 'shopping-agent',
    title: 'Shopping Agent',
    tagline: 'Intent-Driven Conversational Shopping',
    month: 'May 2025',
    heroLabel: 'Intent Guidance',
    problem: 'On-site product discovery relied heavily on traditional search and browse experiences. Shoppers struggled to find the right products, leading to high bounce rates, low conversion quality, and dependency on manual customer support.',
    solution: 'Built an AI-powered Shopping Agent that guides shoppers through real-time, intent-driven conversations — helping them discover the right products faster and improving conversion quality in high-consideration purchase journeys.',
    impact: 'Improved engagement in discovery-heavy shopping flows, increased conversion quality through intent alignment, and reduced cart abandonment through contextual assistance.',
    whatWeShipped: [
      'Real-time intent understanding for shoppers',
      'Conversational guidance during browsing',
      'Context-aware product recommendations',
      'Multi-turn intent persistence across queries',
    ],
    whyItMatters: [
      'Improved engagement in discovery-heavy shopping flows',
      'Higher quality conversions driven by intent alignment',
      'Reduced cart abandonment through contextual assistance',
      'Natural, conversational search experience for users',
    ],
    stack: ['AI/ML', 'NLP', 'Conversational Commerce', 'Product Discovery', 'Unbxd Search'],
    links: [
      { label: 'Release Notes', url: 'https://docs.netcoreunbxd.com/docs/whats-new-2025' },
      { label: 'Documentation', url: 'https://docs.netcoreunbxd.com/docs/shopping-assistant' },
      { label: 'Feature Overview', url: 'https://docs.netcoreunbxd.com/docs/search-preview' },
    ],
    metrics: [
      { icon: 'MessageSquare', value: 'Multi-turn', label: 'Intent Persistence' },
      { icon: 'TrendingUp', value: '+25%', label: 'Conversion Quality' },
    ],
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b',
    tags: ['Netcore Unbxd'],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    tagline: 'Unified Insights, Smarter Decisions',
    month: '2025',
    heroLabel: 'Unified Analytics',
    problem: 'Critical metrics were scattered across multiple analytics modules, forcing teams to jump between dashboards to piece together performance insights. This fragmentation slowed decision-making and made it difficult to align on a single source of truth.',
    solution: 'Brought critical metrics into one shared, customizable analytics view — helping teams track performance faster, align on insights, and make decisions without jumping across multiple analytics modules.',
    impact: 'Won the MartechAI Award for Best Use of Analytics. Powered Pepe Jeans to 2.6X conversion growth and 12.8X ROI using RFM, AI Segments, Funnel Analytics & STO.',
    whatWeShipped: [
      'Unified analytics dashboard across channels',
      'RFM segmentation and cohort analysis',
      'Funnel analytics with conversion tracking',
      'Customizable views for different team needs',
    ],
    whyItMatters: [
      'Single source of truth for cross-channel performance',
      'Faster time-to-insight for marketing teams',
      'Stronger, insight-led customer conversations',
      'Proven ROI through MartechAI Award-winning results',
    ],
    stack: ['Analytics Engine', 'RFM Modeling', 'Cohort Analysis', 'Data Visualization'],
    links: [
      { label: 'Release Notes', url: 'https://updates.netcorecloud.com/changelog/introducing-events-analytics-in-behavior-dashboard-2' },
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/analytics' },
      { label: 'Case Study: Pepe Jeans', url: 'https://docs.google.com/presentation/d/1bCsOv0dtyABHgkm-xwRY-2H4z4udVCpDT0TTPVbax2M/edit' },
      { label: 'Case Study: Plum Goodness', url: 'https://docs.google.com/presentation/d/1CGOP9PXNHRbOz5bQU9uONHKm27WTbilIUHeLxgDMaEU/edit' },
    ],
    metrics: [
      { icon: 'Trophy', value: 'MartechAI', label: 'Award Winner' },
      { icon: 'TrendingUp', value: '12.8×', label: 'ROI for Pepe Jeans' },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    tags: ['Netcore CE'],
  },
  {
    id: 'cart-abandonment',
    title: 'Cart Abandonment Journey',
    tagline: 'Multi-Channel Recovery System',
    month: '2024',
    heroLabel: 'Revenue Recovery',
    problem: 'High cart abandonment rates across e-commerce customers were leaving significant revenue on the table. Generic, single-channel recovery attempts had low success rates and didn\'t adapt to user behavior.',
    solution: 'Created an intelligent multi-channel recovery system that dynamically selects the optimal channel and message based on user behavior, timing, and context — recovering otherwise lost revenue.',
    impact: 'Recovered 28% of abandoned carts, generating ₹2.5 CR in additional revenue for e-commerce customers within the first year of deployment.',
    whatWeShipped: [
      'Multi-channel recovery across WhatsApp, Email, and SMS',
      'Behavioral analytics for optimal channel selection',
      'Dynamic message personalization based on cart content',
      'Real-time recovery performance dashboards',
    ],
    whyItMatters: [
      'Direct revenue recovery from otherwise lost sales',
      'Intelligent channel selection based on user behavior',
      'Personalized recovery messaging increases success rates',
      'Scalable system applicable across e-commerce verticals',
    ],
    stack: ['WhatsApp API', 'Email API', 'Behavioral Analytics', 'Journey Orchestration'],
    links: [
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/journeys' },
    ],
    metrics: [
      { icon: 'ShoppingCart', value: '28%', label: 'Cart Recovery Rate' },
      { icon: 'BadgeIndianRupee', value: '₹2.5 CR', label: 'Additional Revenue' },
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475',
    tags: ['Netcore CE', 'CPaaS'],
  },
  {
    id: 'magic-cart',
    title: 'Magic Cart',
    tagline: '1-Click Checkout via WhatsApp',
    month: '2024',
    heroLabel: 'WhatsApp Commerce',
    problem: 'Traditional e-commerce checkout processes were causing cart abandonment and reducing conversion rates. Multi-step checkout flows, especially on mobile, created significant friction between intent and purchase.',
    solution: 'Built a seamless WhatsApp-based checkout solution that allows customers to complete purchases with minimal friction — reducing steps from intent to purchase by leveraging the world\'s most used messaging platform.',
    impact: 'Increased checkout conversion by 32% and reduced cart abandonment by 45%. Established Netcore as a market leader in WhatsApp Commerce solutions.',
    whatWeShipped: [
      '1-click WhatsApp checkout flow',
      'Payment gateway integration within WhatsApp',
      'Order confirmation and tracking via WhatsApp',
      'Merchant dashboard for WhatsApp order management',
    ],
    whyItMatters: [
      'Dramatic reduction in checkout friction',
      'Leveraged WhatsApp\'s 2B+ user base as a commerce channel',
      'Mobile-first checkout experience',
      'New revenue channel for e-commerce businesses',
    ],
    stack: ['WhatsApp Business API', 'Payment Gateway', 'Node.js', 'ChatGPT', 'E-commerce APIs'],
    links: [
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/whatsapp-commerce' },
    ],
    metrics: [
      { icon: 'TrendingUp', value: '+32%', label: 'Checkout Conversion' },
      { icon: 'ShoppingCart', value: '-45%', label: 'Cart Abandonment' },
    ],
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d',
    tags: ['Netcore CE', 'CPaaS'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'pepe-jeans',
    title: 'Pepe Jeans: From Broad Targeting to Precision Journeys',
    tagline: '2.6× Conversion Growth & 12.8× ROI with Netcore Analytics',
    story: [
      {
        heading: 'The Challenge',
        content: 'Pepe Jeans, a global fashion brand, was relying on broad, mass campaigns that lacked precision. Their marketing efforts were not leveraging customer data effectively, leading to suboptimal conversion rates and wasted marketing spend.',
      },
      {
        heading: 'The Approach',
        content: 'Using Netcore\'s RFM segmentation, AI-powered segments, and Funnel Analytics, we helped Pepe Jeans shift from mass campaigns to precision, data-driven customer journeys.',
      },
      {
        heading: 'What We Deployed',
        bullets: [
          'RFM (Recency, Frequency, Monetary) segmentation for precision targeting',
          'AI-powered predictive segments for high-intent audiences',
          'Funnel Analytics for end-to-end conversion tracking',
          'Send Time Optimization (STO) for maximum engagement',
          'Smart repeat purchase strategies based on behavioral triggers',
        ],
      },
      {
        heading: 'The Impact',
        metrics: [
          { icon: 'TrendingUp', value: '2.6×', label: 'Conversion Growth' },
          { icon: 'BadgeIndianRupee', value: '12.8×', label: 'ROI' },
          { icon: 'Target', value: '94%', label: 'Engagement Surge' },
        ],
      },
      {
        heading: 'Key Takeaway',
        content: 'When campaigns move from "spray and pray" to precision journeys powered by behavioral data and AI, the impact on both conversion and ROI is transformative — not incremental.',
      },
      {
        heading: 'From broad campaigns to precision that pays.',
        isClosingLine: true,
      },
    ],
    links: [
      { label: 'Full Case Study', url: 'https://docs.google.com/presentation/d/1bCsOv0dtyABHgkm-xwRY-2H4z4udVCpDT0TTPVbax2M/edit' },
      { label: 'Success Story', url: 'https://netcorecloud.com/success-story/tobi-achieves-94-x-surge-in-engagement-using-netcore-cloud/' },
    ],
    metrics: [
      { value: '2.6×', label: 'Conversion Growth' },
      { value: '12.8×', label: 'ROI' },
      { value: '94%', label: 'Engagement Surge' },
    ],
  },
  {
    id: 'plum-goodness',
    title: 'Plum Goodness: RFM and Cohort-Driven Growth',
    tagline: '1.4× Repeat Purchases & 1.7× Revenue Uplift',
    story: [
      {
        heading: 'The Challenge',
        content: 'Plum Goodness, a leading D2C beauty and personal care brand, needed to identify and retain high-value customers more effectively. Their retention campaigns lacked the precision to target the right customers with the right offers at the right time.',
      },
      {
        heading: 'The Approach',
        content: 'We leveraged RFM segmentation and cohort analysis to help Plum identify their most valuable customer segments and optimize retention campaigns with data-driven precision.',
      },
      {
        heading: 'What We Deployed',
        bullets: [
          'RFM segmentation to identify high-value customer tiers',
          'Cohort analysis for lifecycle-based engagement strategies',
          'Personalized retention campaigns based on customer behavior',
          'Performance tracking with unified analytics dashboards',
        ],
      },
      {
        heading: 'The Impact',
        metrics: [
          { icon: 'RefreshCw', value: '1.4×', label: 'Repeat Purchases' },
          { icon: 'TrendingUp', value: '1.7×', label: 'Revenue Uplift' },
          { icon: 'Users', value: '+63%', label: 'RFM & Cohort NPS' },
        ],
      },
      {
        heading: 'Key Takeaway',
        content: 'Understanding who your best customers are — and when and why they buy — turns retention from a cost center into a reliable growth engine.',
      },
      {
        heading: 'Precision retention beats mass reactivation.',
        isClosingLine: true,
      },
    ],
    links: [
      { label: 'Full Case Study', url: 'https://docs.google.com/presentation/d/1CGOP9PXNHRbOz5bQU9uONHKm27WTbilIUHeLxgDMaEU/edit' },
    ],
    metrics: [
      { value: '1.4×', label: 'Repeat Purchases' },
      { value: '1.7×', label: 'Revenue Uplift' },
      { value: '+63%', label: 'NPS Score' },
    ],
  },
  {
    id: 'magic-cart-case-study',
    title: 'Magic Cart: Reimagining Checkout for WhatsApp',
    tagline: '32% Higher Checkout Conversion on Mobile',
    story: [
      {
        heading: 'The Problem',
        content: 'Traditional mobile checkout experiences were broken. Multi-page forms, account creation requirements, and slow-loading payment pages created friction that killed conversions — especially in markets where mobile was the primary (or only) device for online shopping.',
      },
      {
        heading: 'The Insight',
        content: 'WhatsApp was already the most-used app on customers\' phones. Instead of pulling users out of their messaging flow to a browser or app, we asked: what if the checkout came to them — right inside WhatsApp?',
      },
      {
        heading: 'The Solution',
        bullets: [
          'A 1-click WhatsApp checkout flow that reduces purchase steps from 5+ to just 1',
          'Integrated payment gateway directly within the WhatsApp conversation',
          'AI-powered order confirmation and real-time tracking messages',
          'Smart cart recovery that re-engages users who drop off mid-checkout',
        ],
      },
      {
        heading: 'Technical Innovation',
        content: 'The system orchestrates WhatsApp Business API webhooks, payment gateway callbacks, and e-commerce platform APIs in real time — ensuring sub-second response times even during peak traffic. ChatGPT integration handles natural language order modifications and customer queries without human intervention.',
      },
      {
        heading: 'The Impact',
        metrics: [
          { icon: 'TrendingUp', value: '+32%', label: 'Checkout Conversion' },
          { icon: 'ShoppingCart', value: '-45%', label: 'Cart Abandonment' },
          { icon: 'Clock', value: '<60s', label: 'Time to Purchase' },
        ],
      },
      {
        heading: 'Why This Matters',
        content: 'Magic Cart proved that messaging apps are the next frontier of commerce. It established Netcore as the market leader in WhatsApp Commerce and laid the foundation for a new category of conversational commerce products.',
      },
      {
        heading: 'Checkout isn\'t a form. It\'s a conversation.',
        isClosingLine: true,
      },
    ],
    links: [
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/whatsapp-commerce' },
    ],
    metrics: [
      { value: '+32%', label: 'Checkout Conversion' },
      { value: '-45%', label: 'Cart Abandonment' },
      { value: '<60s', label: 'Time to Purchase' },
    ],
  },
  {
    id: 'cart-abandonment-case-study',
    title: 'Cart Abandonment: The Multi-Channel Recovery Engine',
    tagline: '28% Recovery Rate, ₹2.5 CR Additional Revenue',
    story: [
      {
        heading: 'The Problem',
        content: 'Across Netcore\'s e-commerce customers, cart abandonment rates averaged 70%+. Generic recovery emails had plateaued at 5-8% recovery rates. The industry was leaving billions on the table — and single-channel recovery was the bottleneck.',
      },
      {
        heading: 'The Approach',
        content: 'Instead of sending the same abandoned cart email to everyone, we built a system that analyzes individual user behavior and dynamically selects the optimal channel, timing, and message for each user.',
      },
      {
        heading: 'How It Works',
        bullets: [
          'Real-time behavioral analytics identify each user\'s preferred engagement channel',
          'Dynamic channel selection picks WhatsApp, Email, or SMS based on historical engagement patterns',
          'Personalized cart content is inserted into messages — including product images, prices, and urgency cues',
          'Multi-touch recovery sequences adapt based on whether the user engages or ignores previous messages',
          'Performance dashboards show recovery rates by channel, segment, and message variant',
        ],
      },
      {
        heading: 'The Impact',
        metrics: [
          { icon: 'ShoppingCart', value: '28%', label: 'Recovery Rate' },
          { icon: 'BadgeIndianRupee', value: '₹2.5 CR', label: 'Additional Revenue' },
          { icon: 'Zap', value: '3×', label: 'vs Industry Average' },
        ],
      },
      {
        heading: 'What Made It Different',
        content: 'The key insight was that channel preference is personal and contextual. A user who ignores an email might engage instantly with a WhatsApp message. By orchestrating across channels intelligently, we achieved recovery rates 3× the industry average.',
      },
      {
        heading: 'Recovery isn\'t just automation. It\'s intelligence.',
        isClosingLine: true,
      },
    ],
    links: [
      { label: 'Documentation', url: 'https://cedocs.netcorecloud.com/docs/journeys' },
    ],
    metrics: [
      { value: '28%', label: 'Recovery Rate' },
      { value: '₹2.5 CR', label: 'Additional Revenue' },
      { value: '3×', label: 'vs Industry Avg' },
    ],
  },
];
