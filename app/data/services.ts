export interface Service {
  title: string;
  slug: string;
  shortDescription: string;
  detailedOverview: string;
  icon: string;
  deliverables: {
    title: string;
    description: string;
  }[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  benefits: string[];
}

export const services: Service[] = [
  {
    title: 'Social Media Management',
    slug: 'social-media-management',
    shortDescription: 'Build and engage your audience across all major platforms with strategic content and community management.',
    detailedOverview: 'In today\'s digital landscape, your social media presence is often the first interaction customers have with your brand. Our social media management service goes beyond posting content—we create comprehensive strategies that build communities, drive engagement, and convert followers into customers. We handle everything from content creation and scheduling to community management and performance analytics, ensuring your brand maintains a consistent and compelling presence across all relevant platforms.',
    icon: 'chat',
    deliverables: [
      {
        title: 'Content Strategy & Planning',
        description: 'Customized content calendars aligned with your business goals and audience preferences, ensuring consistent posting schedules.'
      },
      {
        title: 'Creative Content Production',
        description: 'Professional graphics, videos, and copy crafted to resonate with your target audience and reflect your brand identity.'
      },
      {
        title: 'Community Engagement',
        description: 'Active monitoring and response to comments, messages, and mentions to build meaningful relationships with your audience.'
      },
      {
        title: 'Platform Management',
        description: 'Expert handling of Facebook, Instagram, LinkedIn, Twitter, and other relevant platforms for your business.'
      },
      {
        title: 'Analytics & Reporting',
        description: 'Monthly performance reports with actionable insights on reach, engagement, growth, and ROI.'
      }
    ],
    process: [
      {
        step: 1,
        title: 'Discovery & Audit',
        description: 'We analyze your current social media presence, competitors, and target audience to identify opportunities and develop a tailored strategy.'
      },
      {
        step: 2,
        title: 'Strategy & Content Creation',
        description: 'Our team develops a comprehensive content strategy and creates engaging posts, graphics, and videos aligned with your brand voice.'
      },
      {
        step: 3,
        title: 'Management & Optimization',
        description: 'We execute the strategy, actively engage with your community, and continuously optimize based on performance data.'
      }
    ],
    benefits: [
      'Consistent brand presence across multiple platforms',
      'Increased engagement and follower growth',
      'More time to focus on your core business operations',
      'Professional content that reflects your brand quality',
      'Data-driven insights for continuous improvement'
    ]
  },
  {
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    shortDescription: 'Data-driven campaigns that maximize ROI through targeted advertising, email marketing, and conversion optimization.',
    detailedOverview: 'Digital marketing is the engine that drives measurable business growth in the online world. Our comprehensive digital marketing service combines strategic planning, creative execution, and data analysis to deliver campaigns that generate real results. Whether you need to increase brand awareness, generate qualified leads, or boost online sales, we craft multi-channel strategies that reach your ideal customers at the right time with the right message. From paid advertising to email campaigns and conversion rate optimization, we ensure every marketing dollar works hard for your business.',
    icon: 'chart',
    deliverables: [
      {
        title: 'Paid Advertising Campaigns',
        description: 'Strategic Google Ads, Facebook Ads, and other PPC campaigns optimized for maximum return on ad spend.'
      },
      {
        title: 'Email Marketing',
        description: 'Segmented email campaigns with compelling copy and design that nurture leads and drive conversions.'
      },
      {
        title: 'Conversion Rate Optimization',
        description: 'Systematic testing and optimization of landing pages and user journeys to maximize conversion rates.'
      },
      {
        title: 'Marketing Automation',
        description: 'Automated workflows that nurture leads, re-engage customers, and streamline your marketing efforts.'
      },
      {
        title: 'Performance Analytics',
        description: 'Comprehensive tracking and reporting on campaign performance, customer acquisition costs, and ROI.'
      }
    ],
    process: [
      {
        step: 1,
        title: 'Research & Strategy',
        description: 'We analyze your market, competitors, and customer journey to develop a data-driven marketing strategy aligned with your business objectives.'
      },
      {
        step: 2,
        title: 'Campaign Development',
        description: 'Our team creates compelling ad copy, designs conversion-focused landing pages, and sets up tracking for all key metrics.'
      },
      {
        step: 3,
        title: 'Execute & Optimize',
        description: 'We launch campaigns, continuously monitor performance, and make data-driven adjustments to improve results over time.'
      }
    ],
    benefits: [
      'Measurable return on marketing investment',
      'Targeted reach to your ideal customer segments',
      'Scalable campaigns that grow with your business',
      'Transparent reporting on all key performance metrics',
      'Expert management of complex marketing technologies'
    ]
  },
  {
    title: 'SEO and Keyword Optimization',
    slug: 'seo-keyword-optimization',
    shortDescription: 'Dominate search rankings with comprehensive SEO strategies, technical optimization, and keyword research.',
    detailedOverview: 'Search Engine Optimization is a long-term investment that delivers compounding returns. Our SEO service goes beyond simple keyword targeting—we implement comprehensive strategies that improve your website\'s visibility in search results, drive qualified organic traffic, and establish your authority in your industry. From technical SEO audits and on-page optimization to strategic content development and link building, we handle every aspect of improving your search presence. Our approach is based on proven methodologies and stays current with search engine algorithm updates to ensure sustainable results.',
    icon: 'search',
    deliverables: [
      {
        title: 'Technical SEO Audit',
        description: 'Comprehensive analysis of site speed, mobile-friendliness, crawlability, and technical issues affecting search performance.'
      },
      {
        title: 'Keyword Research & Strategy',
        description: 'In-depth keyword analysis to identify high-value search terms and content opportunities for your business.'
      },
      {
        title: 'On-Page Optimization',
        description: 'Optimization of page titles, meta descriptions, headers, content structure, and internal linking for target keywords.'
      },
      {
        title: 'Content Optimization',
        description: 'Strategic content improvements and new content creation to target valuable keywords and answer user search intent.'
      },
      {
        title: 'Performance Monitoring',
        description: 'Regular tracking of keyword rankings, organic traffic, and search visibility with detailed monthly reports.'
      }
    ],
    process: [
      {
        step: 1,
        title: 'Audit & Analysis',
        description: 'We conduct a thorough technical audit, competitive analysis, and keyword research to identify opportunities and create a prioritized action plan.'
      },
      {
        step: 2,
        title: 'Implementation',
        description: 'Our team implements technical fixes, optimizes existing pages, and develops new content targeting high-value keywords.'
      },
      {
        step: 3,
        title: 'Monitor & Refine',
        description: 'We track performance metrics, analyze results, and continuously refine our strategy to improve rankings and traffic.'
      }
    ],
    benefits: [
      'Sustainable organic traffic growth over time',
      'Higher visibility for searches relevant to your business',
      'Improved website user experience and performance',
      'Better qualified leads from search engines',
      'Long-term cost efficiency compared to paid advertising'
    ]
  },
  {
    title: 'AI-Powered Content Creation',
    slug: 'ai-content-creation',
    shortDescription: 'Leverage artificial intelligence to create compelling, high-quality content that resonates with your audience.',
    detailedOverview: 'Content is the foundation of digital marketing, but creating high-quality content consistently can be resource-intensive. Our AI-powered content creation service combines cutting-edge artificial intelligence tools with human expertise to produce engaging, on-brand content at scale. We use AI to accelerate research, generate ideas, and create initial drafts, while our experienced content team ensures every piece meets high quality standards, aligns with your brand voice, and delivers value to your audience. This hybrid approach allows us to produce more content without sacrificing quality, helping you maintain a strong content presence across all your marketing channels.',
    icon: 'lightbulb',
    deliverables: [
      {
        title: 'Blog Posts & Articles',
        description: 'Well-researched, SEO-optimized blog content that educates your audience and drives organic traffic.'
      },
      {
        title: 'Social Media Content',
        description: 'Engaging posts, captions, and copy tailored for each social platform and optimized for engagement.'
      },
      {
        title: 'Email Campaigns',
        description: 'Compelling email copy with attention-grabbing subject lines that drive opens, clicks, and conversions.'
      },
      {
        title: 'Website Copy',
        description: 'Clear, persuasive website content that communicates your value proposition and guides visitors to take action.'
      },
      {
        title: 'Content Strategy',
        description: 'Comprehensive content plans aligned with your marketing goals and audience needs.'
      }
    ],
    process: [
      {
        step: 1,
        title: 'Strategy & Planning',
        description: 'We work with you to understand your brand voice, target audience, and content goals, then develop a strategic content calendar.'
      },
      {
        step: 2,
        title: 'AI-Assisted Creation',
        description: 'Our team uses AI tools to accelerate research and draft creation, ensuring efficient production of content at scale.'
      },
      {
        step: 3,
        title: 'Human Review & Refinement',
        description: 'Every piece undergoes expert review and editing to ensure accuracy, brand alignment, and quality before publication.'
      }
    ],
    benefits: [
      'Consistent content output without overwhelming your team',
      'Cost-effective content production at scale',
      'SEO-optimized content that improves search visibility',
      'Fresh perspectives and ideas from AI assistance',
      'Human oversight ensures quality and brand consistency'
    ]
  },
  {
    title: 'Website Development',
    slug: 'website-development',
    shortDescription: 'Custom-built, responsive websites that deliver exceptional user experiences and drive business growth.',
    detailedOverview: 'Your website is often the most important marketing asset you own. Our website development service creates custom, high-performance websites that not only look beautiful but also drive business results. We build responsive, fast-loading sites optimized for both user experience and search engines. Whether you need a professional business website, an e-commerce platform, or a complex web application, our development team uses modern technologies and best practices to deliver solutions that scale with your business. Every website we build is mobile-first, accessibility-compliant, and designed with conversion in mind.',
    icon: 'code',
    deliverables: [
      {
        title: 'Custom Website Design',
        description: 'Unique, professional designs tailored to your brand identity and business objectives, with user experience as the priority.'
      },
      {
        title: 'Responsive Development',
        description: 'Mobile-first development ensuring your site works flawlessly across all devices and screen sizes.'
      },
      {
        title: 'Content Management System',
        description: 'Easy-to-use CMS implementation allowing you to update content, images, and pages without technical knowledge.'
      },
      {
        title: 'Performance Optimization',
        description: 'Speed optimization, image compression, and technical enhancements for fast loading times and better search rankings.'
      },
      {
        title: 'Security & Maintenance',
        description: 'SSL certificates, security updates, regular backups, and ongoing technical support to keep your site secure and running smoothly.'
      }
    ],
    process: [
      {
        step: 1,
        title: 'Discovery & Planning',
        description: 'We collaborate with you to understand your business goals, target audience, and requirements, then create detailed wireframes and project specifications.'
      },
      {
        step: 2,
        title: 'Design & Development',
        description: 'Our designers create visual mockups for your approval, then our developers build a fully functional, responsive website using modern technologies.'
      },
      {
        step: 3,
        title: 'Testing & Launch',
        description: 'We thoroughly test across devices and browsers, train you on the CMS, and handle the complete launch process and post-launch support.'
      }
    ],
    benefits: [
      'Professional online presence that builds credibility',
      'Mobile-responsive design reaches customers on any device',
      'SEO-friendly structure improves search visibility',
      'Easy content management without technical expertise',
      'Scalable platform that grows with your business'
    ]
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map(service => service.slug);
}
