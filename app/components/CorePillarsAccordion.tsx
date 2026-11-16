'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Heart, Compass, Code, Clock } from 'lucide-react';

interface Pillar {
  number: string;
  title: string;
  desc: string;
  badge: string;
}

const pillars: Pillar[] = [
  {
    number: '01',
    title: 'Bold Ideas',
    badge: 'Creative Spark',
    desc: 'Uncompromising creative concepts that cut through the noise and capture instant audience attention.',
  },
  {
    number: '02',
    title: 'Human Stories',
    badge: 'Emotional Connection',
    desc: 'Narratives engineered to build genuine trust, loyalty, and deep community resonance.',
  },
  {
    number: '03',
    title: 'Insight-Led Strategy',
    badge: 'Precision Analytics',
    desc: 'Data-backed performance marketing, continuous optimization, and rigorous conversion audits.',
  },
  {
    number: '04',
    title: 'Seamless Presence',
    badge: 'Next.js Architecture',
    desc: 'Lightning-fast, highly responsive web experiences and pristine multi-device UI/UX.',
  },
  {
    number: '05',
    title: '24/7 Execution',
    badge: 'Always-On IST Support',
    desc: 'Round-the-clock campaign management ensuring your brand never misses a growth opportunity.',
  },
];

export default function CorePillarsAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="pillars" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7] relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#E4E4E7] text-xs font-semibold tracking-wider uppercase text-[#E85D3F] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E85D3F]" />
            <span>Core Pillars</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]">
            Engineered for <span className="italic font-serif text-[#E85D3F]">Excellence</span>
          </h2>
          <p className="text-[#52525B] text-lg font-light mt-4">
            Five core principles guiding how we strategize, create, and scale your brand.
          </p>
        </div>

        {/* Desktop Expanding Spotlight Accordion */}
        <div className="hidden lg:flex flex-row gap-4 h-[380px] w-full">
          {pillars.map((pillar, idx) => {
            const isActive = activeIndex === idx;

            return (
              <motion.div
                key={pillar.number}
                layout
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                transition={{ type: 'spring', stiffness: 220, damping: 25 }}
                style={{ flex: isActive ? 2.6 : 1 }}
                className={`bg-white border rounded-3xl p-7 shadow-sm cursor-pointer relative overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                  isActive ? 'border-[#E85D3F] bg-white' : 'border-[#E4E4E7] hover:border-stone-400'
                }`}
              >
                <div className="flex justify-between items-start z-10">
                  <span
                    className={`text-xs font-mono font-bold px-3 py-1 rounded-md border transition-colors ${
                      isActive ? 'bg-[#FAF9F6] text-[#E85D3F] border-[#E85D3F]/30' : 'bg-[#FAF9F6] text-stone-500 border-[#E4E4E7]'
                    }`}
                  >
                    {pillar.badge}
                  </span>
                </div>

                <div className="my-auto relative z-10 space-y-4">
                  <div className="h-16 flex items-center">
                    {idx === 0 && (
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-xl bg-[#E85D3F]/10 border border-[#E85D3F]/30 flex items-center justify-center text-[#E85D3F]">
                          <Zap className="w-5 h-5" />
                        </div>
                      </div>
                    )}
                    {idx === 1 && (
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500">
                          <Heart className="w-5 h-5" />
                        </div>
                      </div>
                    )}
                    {idx === 2 && (
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                          <Compass className="w-5 h-5" />
                        </div>
                      </div>
                    )}
                    {idx === 3 && (
                      <div className="flex items-center space-x-2">
                        <div className="px-3 py-1.5 bg-teal-50 border border-teal-200 rounded-xl text-xs font-mono font-bold text-[#0D9488] flex items-center space-x-1.5">
                          <Code className="w-4 h-4" />
                          <span>Next.js</span>
                        </div>
                      </div>
                    )}
                    {idx === 4 && (
                      <div className="flex items-center space-x-2">
                        <div className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-mono font-bold text-emerald-700 flex items-center space-x-1.5">
                          <Clock className="w-4 h-4" />
                          <span>24/7 IST</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#111111] tracking-tight">
                    {pillar.title}
                  </h3>

                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm text-[#52525B] font-light leading-relaxed"
                    >
                      {pillar.desc}
                    </motion.p>
                  )}
                </div>

                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span
                    className={`text-8xl font-black font-mono transition-colors duration-200 ${
                      isActive ? 'text-[#E85D3F]/10' : 'text-stone-900/[0.04]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Stack Layout */}
        <div className="block lg:hidden space-y-4">
          {pillars.map((pillar) => {
            return (
              <div
                key={pillar.number}
                className="bg-white border border-[#E4E4E7] rounded-3xl p-6 shadow-sm"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-md bg-[#FAF9F6] text-[#111111] border border-[#E4E4E7]">
                    {pillar.badge}
                  </span>
                  <span className="text-2xl font-black font-mono text-[#E85D3F]">{pillar.number}</span>
                </div>
                <h3 className="text-xl font-bold text-[#111111] mb-2">{pillar.title}</h3>
                <p className="text-[#52525B] text-sm leading-relaxed font-light">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
