'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const stages = [
  { id: 'launch', label: 'New Launch', desc: 'Establishing initial market footprint & foundational assets.' },
  { id: 'growing', label: 'Growing Brand', desc: 'Expanding community reach & scaling targeted ad funnels.' },
  { id: 'scaling', label: 'Scaling Fast', desc: 'Enterprise architecture, high-intent SEO, & AI content systems.' },
];

const availableChannels = [
  { id: 'social', label: 'Social Media Management', desc: 'Instagram, LinkedIn & community storytelling' },
  { id: 'ads', label: 'Digital Marketing & Ads', desc: 'PPC performance funnels & retargeting' },
  { id: 'seo', label: 'SEO & Keyword Optimization', desc: 'Organic search dominance & technical audit' },
  { id: 'ai', label: 'AI-Powered Content', desc: 'Generative copywriting & visual scaling' },
  { id: 'web', label: 'Website Development', desc: 'Blazing-fast Next.js architecture' },
];

export default function StrategyBlueprintBuilder() {
  const [selectedStage, setSelectedStage] = useState('growing');
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['social', 'ads', 'web']);

  const toggleChannel = (id: string) => {
    setSelectedChannels((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const contactQueryString = selectedChannels.length > 0 ? `?channels=${selectedChannels.join(',')}` : '';

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#06110C] border-t border-[#262626] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#A31C1B] font-mono mb-3 block font-bold">
            [ INTERACTIVE BLUEPRINT CONFIGURATOR ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F4] mb-4">
            Build Your Custom <span className="italic font-serif text-[#A31C1B]">90-Day Strategy</span>
          </h2>
          <p className="text-[#A8A29E] text-base font-light">
            Select your business stage and growth channels below to instantly generate a tailored 3-phase execution roadmap.
          </p>
        </div>

        {/* 2-Column Charcoal Studio Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 spatial-glass rounded-3xl p-6 sm:p-10 border border-[#262626] bg-[#171717] shadow-2xl">

          {/* Left Column: Interactive Selectors (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Step 1: Business Stage */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-[#A8A29E] font-bold block mb-3">
                  Step 1: Select Business Stage
                </label>
                <div className="space-y-3">
                  {stages.map((stage) => {
                    const isSelected = selectedStage === stage.id;
                    return (
                      <div
                        key={stage.id}
                        onClick={() => setSelectedStage(stage.id)}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#1F1F1F] border-[#A31C1B] shadow-sm'
                            : 'bg-[#111111] border-[#262626] hover:border-zinc-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`font-bold text-sm ${isSelected ? 'text-[#F5F5F4]' : 'text-[#A8A29E]'}`}>
                            {stage.label}
                          </span>
                          <span className={`w-3 h-3 rounded-full border flex items-center justify-center ${isSelected ? 'border-[#A31C1B] bg-[#A31C1B]' : 'border-[#262626]'}`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </div>
                        <p className="text-xs text-[#A8A29E] font-light mt-1">{stage.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Toggle Desired Channels */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-[#A8A29E] font-bold block mb-3">
                  Step 2: Toggle Desired Channels ({selectedChannels.length} Selected)
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableChannels.map((ch) => {
                    const isSelected = selectedChannels.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => toggleChannel(ch.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer border ${
                          isSelected
                            ? 'bg-[#A31C1B] text-white border-[#A31C1B] shadow-sm'
                            : 'bg-[#111111] text-[#A8A29E] border-[#262626] hover:text-[#F5F5F4]'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '} {ch.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#262626]">
              <Link
                href={`/contact${contactQueryString}`}
                className="w-full inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#A31C1B] hover:bg-[#C82827] rounded-2xl shadow-lg transition-all duration-300 text-center"
              >
                <span>LOCK IN THIS BLUEPRINT &rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Generated Strategy Blueprint (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-[#111111] border border-[#262626] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#A31C1B]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between border-b border-[#262626] pb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#A31C1B] font-bold uppercase tracking-widest">
                    [ GENERATED ROADMAP ]
                  </span>
                  <h3 className="text-xl font-black text-[#F5F5F4] mt-1">
                    90-Day Execution Blueprint ({selectedStage.toUpperCase()} STAGE)
                  </h3>
                </div>
                <div className="px-3 py-1 bg-[#1F1F1F] border border-[#262626] rounded-full text-xs font-mono text-[#10B981] font-bold">
                  {selectedChannels.length} Channels Active
                </div>
              </div>

              {/* 3-Phase Execution Roadmap */}
              <div className="space-y-4">
                {/* Phase 1 */}
                <div className="p-4 rounded-xl bg-[#171717] border border-[#262626] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#A31C1B]">[ MONTH 1 ]</span>
                    <span className="text-xs font-mono text-[#A8A29E]">Foundation & Asset Setup</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F5F4]">Brand Architecture & Technical Audit</h4>
                  <p className="text-xs text-[#A8A29E] font-light">
                    {selectedStage === 'launch' && 'Initial brand identity positioning, baseline social setup, and landing page wireframing.'}
                    {selectedStage === 'growing' && 'Comprehensive funnel audit, asset refresh across selected channels, and tracking setup.'}
                    {selectedStage === 'scaling' && 'Enterprise infrastructure review, deep technical SEO crawl, and multi-channel synchronization.'}
                  </p>
                </div>

                {/* Phase 2 */}
                <div className="p-4 rounded-xl bg-[#171717] border border-[#262626] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#A31C1B]">[ MONTH 2 ]</span>
                    <span className="text-xs font-mono text-[#A8A29E]">Traffic & Content Engine</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F5F4]">Campaign Launch & Active Engagement</h4>
                  <p className="text-xs text-[#A8A29E] font-light">
                    Deploying consistent content workflows, active community building, and high-intent targeted ad campaigns across selected networks.
                  </p>
                </div>

                {/* Phase 3 */}
                <div className="p-4 rounded-xl bg-[#171717] border border-[#262626] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#A31C1B]">[ MONTH 3 ]</span>
                    <span className="text-xs font-mono text-[#A8A29E]">Conversion & Scale</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F5F4]">Optimization & Revenue Acceleration</h4>
                  <p className="text-xs text-[#A8A29E] font-light">
                    Rigorous data reporting, conversion rate optimization (CRO), retargeting funnels, and ongoing 24/7 IST support.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#262626] flex items-center justify-between text-xs font-mono text-[#A8A29E]">
              <span>* Zero fake metrics &bull; Real deliverables</span>
              <span className="text-[#10B981] font-bold">Ready to Deploy</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
