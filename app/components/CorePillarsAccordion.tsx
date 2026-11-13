'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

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
    <section id="pillars" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7] relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-[11px] font-semibold tracking-wider uppercase text-[#E85D3F] whitespace-nowrap shadow-xs mb-3">
            Core Pillars
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]">
            Engineered for <span className="italic font-serif text-[#E85D3F]">Excellence</span>
          </h2>
          <p className="text-[#52525B] text-lg font-light mt-4">
            Five core principles guiding how we strategize, create, and scale your brand.
          </p>
        </div>

        {/* Desktop Expanding Spotlight Accordion (lg:flex) */}
        <div className="hidden lg:flex flex-row gap-4 h-[380px] w-full">
          {pillars.map((pillar, idx) => {
            const isActive = activeIndex === idx;

            return (
              <motion.div
                key={pillar.number}
                layout
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                transition={{ type: 'spring', stiffness: 240, damping: 26 }}
                style={{ flex: isActive ? 2.6 : 1 }}
                className={`bg-white border rounded-3xl p-7 shadow-sm cursor-pointer relative overflow-hidden flex flex-col justify-between transition-colors duration-300 ${
                  isActive ? 'border-[#E85D3F] bg-gradient-to-br from-white via-white to-[#FFF5F2]' : 'border-[#E4E4E7] hover:border-stone-400'
                }`}
              >
                {/* Top Header */}
                <div className="flex justify-between items-start z-10">
                  <span
                    className={`text-xs font-mono font-bold px-3 py-1 rounded-full border transition-colors ${
                      isActive ? 'bg-[#FAF9F6] text-[#E85D3F] border-[#FED7AA]' : 'bg-[#FAF9F6] text-stone-500 border-stone-200'
                    }`}
                  >
                    {pillar.badge}
                  </span>
                </div>

                {/* Middle Micro-Visual & Expanded Content */}
                <div className="my-auto relative z-10 space-y-4">
                  {/* Bespoke SVG Micro-Visual */}
                  <div className="h-16 flex items-center">
                    {idx === 0 && (
                      <div className="flex items-center space-x-2">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="w-10 h-10 rounded-2xl bg-[#E85D3F]/10 border border-[#E85D3F]/30 flex items-center justify-center text-xl text-[#E85D3F]"
                        >
                          ⚡
                        </motion.div>
                        <div className="flex space-x-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E85D3F] animate-ping" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                        </div>
                      </div>
                    )}
                    {idx === 1 && (
                      <div className="flex items-center space-x-2">
                        <motion.div
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-lg text-rose-500"
                        >
                          ❤️
                        </motion.div>
                        <div className="w-8 h-1 bg-rose-200 rounded-full overflow-hidden">
                          <motion.div
                            animate={{ width: ['0%', '100%', '0%'] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="h-full bg-rose-500"
                          />
                        </div>
                      </div>
                    )}
                    {idx === 2 && (
                      <div className="flex items-center space-x-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                          className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-lg text-amber-600"
                        >
                          🧭
                        </motion.div>
                        <span className="text-xs font-mono text-amber-700 font-bold">100% DATA</span>
                      </div>
                    )}
                    {idx === 3 && (
                      <div className="flex items-center space-x-2">
                        <div className="px-2.5 py-1 bg-teal-50 border border-teal-200 rounded-xl text-xs font-mono font-bold text-[#0D9488] flex items-center space-x-1">
                          <span>Next.js</span>
                          <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-pulse" />
                        </div>
                      </div>
                    )}
                    {idx === 4 && (
                      <div className="flex items-center space-x-2">
                        <div className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-mono font-bold text-emerald-700 flex items-center space-x-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                          <span>24/7 IST ONLINE</span>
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
                      transition={{ duration: 0.3 }}
                      className="text-sm text-[#52525B] font-light leading-relaxed"
                    >
                      {pillar.desc}
                    </motion.p>
                  )}
                </div>

                {/* Giant Watermark Number */}
                <div className="absolute -bottom-6 -right-4 pointer-events-none select-none">
                  <span
                    className={`text-8xl font-black font-mono transition-colors duration-300 ${
                      isActive ? 'text-[#E85D3F]/15' : 'text-stone-900/[0.04]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Stack Layout (< lg) */}
        <div className="block lg:hidden space-y-4">
          {pillars.map((pillar, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={pillar.number}
                onClick={() => setActiveIndex(idx)}
                className={`bg-white border rounded-3xl p-6 shadow-sm cursor-pointer transition-all duration-300 ${
                  isActive ? 'border-[#E85D3F] bg-[#FFF5F2]' : 'border-[#E4E4E7]'
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-stone-100 text-[#111111] border">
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
