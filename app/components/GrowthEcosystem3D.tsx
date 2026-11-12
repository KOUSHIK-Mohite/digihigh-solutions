'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ServiceTab {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  mockupData: {
    metricLabel: string;
    metricValue: string;
    statusText: string;
    items: string[];
  };
}

const serviceTabs: ServiceTab[] = [
  {
    id: 'social-media',
    title: 'Social Media',
    category: 'Social Media Management',
    subtitle: 'Build Thriving Brand Communities',
    description: 'We craft high-impact social media strategies, daily content calendars, and viral community engagement campaigns across Instagram, LinkedIn, and Twitter.',
    deliverables: ['Content Strategy', 'Community Growth', 'Analytics & Reports'],
    mockupData: {
      metricLabel: 'Monthly Engagement Growth',
      metricValue: '+310%',
      statusText: 'Active Campaign (Instagram & LinkedIn)',
      items: ['Reels & Carousel Strategy', 'Community Moderation', 'Influencer Outreach'],
    },
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Digital Marketing & Ads',
    subtitle: 'Scale Revenue with High-ROI Ads',
    description: 'Precision-targeted performance marketing campaigns across Meta and Google Ads designed to acquire qualified leads and maximize conversion rates.',
    deliverables: ['PPC & Meta Ads', 'Conversion Optimization', 'Retargeting Funnels'],
    mockupData: {
      metricLabel: 'Average Return on Ad Spend',
      metricValue: '4.8x ROAS',
      statusText: 'Active PPC Funnel Running',
      items: ['A/B Testing Creatives', 'Landing Page Conversion Audit', 'Custom Audience Retargeting'],
    },
  },
  {
    id: 'seo',
    title: 'SEO & Search',
    category: 'SEO & Keyword Optimization',
    subtitle: 'Dominate Search Engine Rankings',
    description: 'Capture high-intent organic traffic with comprehensive technical SEO audits, semantic keyword architecture, and authoritative backlink building.',
    deliverables: ['Technical Audit', 'Keyword Dominance', 'Backlink Building'],
    mockupData: {
      metricLabel: 'Top 3 SERP Keywords',
      metricValue: '58 Ranking',
      statusText: 'Organic Growth Engine Optimized',
      items: ['Core Web Vitals Fixes', 'Semantic Topic Clusters', 'High-Authority Backlinks'],
    },
  },
  {
    id: 'ai-content',
    title: 'AI Content',
    category: 'AI-Powered Content Creation',
    subtitle: 'Bleeding-Edge Generative Workflows',
    description: 'Supercharge your brand messaging and asset scaling using state-of-the-art generative AI copywriting and dynamic visual media workflows.',
    deliverables: ['Generative Copy', 'Visual Asset Scaling', 'Personalized Messaging'],
    mockupData: {
      metricLabel: 'Content Velocity Increase',
      metricValue: '5x Output',
      statusText: 'AI Studio Pipeline Active',
      items: ['Automated Blog Scaling', 'Dynamic Ad Copy Variations', 'Multi-Language Localization'],
    },
  },
  {
    id: 'web-dev',
    title: 'Web Dev',
    category: 'Website Development',
    subtitle: 'High-Performance Web Architecture',
    description: 'Architect lightning-fast, conversion-optimized, and visually stunning Next.js web experiences engineered for modern enterprises.',
    deliverables: ['Next.js / React', 'Immersive UI/UX', 'Blazing Performance'],
    mockupData: {
      metricLabel: 'Lighthouse Performance Score',
      metricValue: '100 / 100',
      statusText: 'Production Deployment Live',
      items: ['Server-Side Rendering (SSR)', 'Responsive Mobile UI', 'Secure Supabase Integration'],
    },
  },
];

export default function GrowthEcosystem3D() {
  const [activeTabId, setActiveTabId] = useState('social-media');
  const activeService = serviceTabs.find((t) => t.id === activeTabId) || serviceTabs[0];

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F1F5F9] via-[#F8FAFC] to-[#FFFFFF] text-[#0F172A] relative w-full max-w-full overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#2563EB] font-mono mb-3 block font-bold">
            [ GROWTH ECOSYSTEM SHOWROOM ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0F172A] mb-6">
            Interactive Agency Capabilities
          </h2>
          <p className="text-lg text-slate-600 font-light">
            Select any service pillar below to inspect our proven methodology and live deliverable framework.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {serviceTabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`px-6 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 shadow-sm border ${
                  isActive
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md scale-105'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {tab.title}
              </button>
            );
          })}
        </div>

        {/* Interactive UI Preview Stage */}
        <div className="bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {idCardContent(activeService)}
        </div>
      </div>
    </section>
  );
}

function idCardContent(service: ServiceTab) {
  return (
    <>
      <div className="lg:col-span-6 space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-xl text-xs font-mono text-[#2563EB] font-bold">
          <span>{service.category}</span>
        </div>
        <h3 className="text-3xl font-black text-[#0F172A] tracking-tight">{service.subtitle}</h3>
        <p className="text-slate-600 text-base leading-relaxed font-light">{service.description}</p>

        <div className="space-y-3 pt-2">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-mono font-bold">Core Deliverables:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {service.deliverables.map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-700 text-center">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex items-center space-x-4">
          <Link
            href={`/services/${service.id}`}
            className="inline-flex items-center px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-2xl font-semibold shadow-md transition-all duration-300"
          >
            <span>Explore Service Details &rarr;</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 rounded-2xl font-semibold transition-all duration-300"
          >
            <span>Request Proposal</span>
          </Link>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="bg-gradient-to-br from-slate-900 to-[#0F172A] text-white rounded-3xl p-8 shadow-2xl border border-slate-800 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
            </div>
            <span className="text-xs font-mono text-slate-400">{service.mockupData.statusText}</span>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 backdrop-blur-md">
            <p className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-1">{service.mockupData.metricLabel}</p>
            <p className="text-4xl font-black font-mono text-[#60A5FA]">{service.mockupData.metricValue}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-slate-400">Execution Highlights:</p>
            {service.mockupData.items.map((it, i) => (
              <div key={i} className="flex items-center space-x-3 bg-slate-800/50 border border-slate-700/50 p-3 rounded-xl text-xs font-mono text-slate-200">
                <span className="text-[#60A5FA] font-bold">&check;</span>
                <span>{it}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
