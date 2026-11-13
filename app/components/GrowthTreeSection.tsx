'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';

const treeStages = [
  {
    stage: 0,
    label: '01 Brand Seed',
    shortTitle: 'Brand Foundation',
    title: 'Stage 01 — Brand Foundation',
    badge: 'Foundation',
    description: 'Establishing your core identity, positioning, and initial online presence.',
  },
  {
    stage: 1,
    label: '02 Social & Ads',
    shortTitle: 'Audience Reach',
    title: 'Stage 02 — Audience Reach',
    badge: '+ Social Media & Ads',
    description: 'Nurturing awareness with consistent social storytelling and targeted paid campaigns.',
  },
  {
    stage: 2,
    label: '03 SEO & AI',
    shortTitle: 'Organic Momentum',
    title: 'Stage 03 — Organic Momentum',
    badge: '+ SEO & AI Content',
    description: 'Fueling long-term search visibility with keyword strategy and AI-assisted content.',
  },
  {
    stage: 3,
    label: '04 Next.js Web',
    shortTitle: 'Conversion Engine',
    title: 'Stage 04 — Conversion Engine',
    badge: '+ Next.js Web & Optimization',
    description: 'Supporting every visitor with a fast, responsive Next.js website built to convert.',
  },
  {
    stage: 4,
    label: '05 Brand Growth',
    shortTitle: 'Lasting Harvest',
    title: 'Stage 05 — Lasting Harvest',
    badge: 'Business Success & Growth',
    description: 'Compounding brand authority, qualified enquiries, and sustainable digital growth.',
  },
];

export default function GrowthTreeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [activeStage, setActiveStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-playing growth tree loop (paused when offscreen or hovered)
  useEffect(() => {
    if (isPaused || !isInView) return;

    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % treeStages.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [isPaused, isInView]);

  const currentStage = treeStages[activeStage];

  return (
    <section id="growth" ref={sectionRef} className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-[11px] font-semibold tracking-wider uppercase text-[#E85D3F] whitespace-nowrap shadow-xs mb-3">
            Organic & Compounding Growth
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111] mb-6">
            Nurturing Brands from a <span className="italic font-serif text-[#E85D3F]">Small Sprout</span> to Full Harvest.
          </h2>
          <p className="text-[#52525B] text-lg font-light">
            Watch how consistent strategy, creative content, and modern web engineering compound over time.
          </p>
        </div>

        <div className="max-w-6xl mx-auto bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#E85D3F]/10 via-[#FDBA74]/15 to-transparent rounded-full filter blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold block">
                ✦ STAGE {activeStage + 1} / {currentStage.badge}
              </span>

              <h3 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                {currentStage.title}
              </h3>

              <p className="text-[#52525B] text-base leading-relaxed font-light">
                {currentStage.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#111111] block mb-0.5">Brand Positioning</span>
                  <span className="text-[11px] text-[#52525B] font-mono">Clear Market Identity</span>
                </div>
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#111111] block mb-0.5">Organic & AI Engine</span>
                  <span className="text-[11px] text-[#52525B] font-mono">SEO & Content Flow</span>
                </div>
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#111111] block mb-0.5">Conversion Web</span>
                  <span className="text-[11px] text-[#52525B] font-mono">Next.js Speed & Leads</span>
                </div>
              </div>

              <div className="pt-4">
                <MagneticButton>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-8 py-4 text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg transition-all duration-300"
                  >
                    <span>PLANT YOUR STRATEGY &rarr;</span>
                  </Link>
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="rounded-2xl border border-stone-200/80 bg-[#FAF9F6] relative overflow-hidden flex flex-col justify-between shadow-inner cursor-pointer"
              >
                <div className="w-full flex items-center justify-between gap-3 px-5 pt-5 z-10">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200/90 shadow-xs text-xs font-semibold text-[#111111] whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                    <span>Stage 0{activeStage + 1} &bull; {currentStage.shortTitle}</span>
                  </span>
                  <span className="text-[11px] font-mono text-stone-400 whitespace-nowrap hidden sm:inline">
                    LIVE SEQUENCE
                  </span>
                </div>

                <div className="relative my-auto flex items-center justify-center h-52 sm:h-56 z-10 py-4">
                  <div className="relative w-full h-full flex items-center justify-center">
                    {activeStage >= 3 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-amber-400/20 via-orange-300/10 to-transparent blur-xl pointer-events-none"
                      />
                    )}

                    <svg className="w-52 h-52 relative z-20" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <ellipse cx="100" cy="170" rx="60" ry="16" fill="#D4D4D8" />
                      <ellipse cx="100" cy="172" rx="45" ry="10" fill="#A1A1AA" />

                      {activeStage >= 0 && (
                        <motion.path
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.6 }}
                          d="M 100 170 Q 95 140 90 125"
                          stroke="#0D9488"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      )}
                      {activeStage === 0 && (
                        <motion.path
                          animate={{ rotate: [-5, 5, -5] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          d="M 90 125 Q 75 115 80 105 Q 90 115 90 125 Z"
                          fill="#0D9488"
                        />
                      )}

                      {activeStage >= 1 && (
                        <>
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.6 }}
                            d="M 100 170 Q 98 120 100 90"
                            stroke="#0D9488"
                            strokeWidth="5"
                            strokeLinecap="round"
                          />
                          <motion.path
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.4 }}
                            d="M 100 130 Q 75 115 70 125 Q 85 135 100 130 Z"
                            fill="#14B8A6"
                          />
                          <motion.path
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            d="M 100 115 Q 125 100 130 110 Q 115 120 100 115 Z"
                            fill="#14B8A6"
                          />
                          <motion.circle
                            animate={{ y: [-20, 20], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.2 }}
                            cx="85"
                            cy="90"
                            r="2.5"
                            fill="#38BDF8"
                          />
                          <motion.circle
                            animate={{ y: [-15, 25], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.4, delay: 0.4 }}
                            cx="115"
                            cy="85"
                            r="2"
                            fill="#38BDF8"
                          />
                        </>
                      )}

                      {activeStage >= 2 && (
                        <>
                          <path d="M 94 170 Q 94 110 96 75 L 104 75 Q 106 110 106 170 Z" fill="#78350F" />
                          <motion.circle
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                            cx="100"
                            cy="65"
                            r="32"
                            fill="#059669"
                          />
                          <motion.circle
                            animate={{ y: [10, -10], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            cx="90"
                            cy="140"
                            r="3"
                            fill="#F59E0B"
                          />
                          <motion.circle
                            animate={{ y: [15, -15], opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }}
                            cx="110"
                            cy="130"
                            r="2.5"
                            fill="#F59E0B"
                          />
                        </>
                      )}

                      {activeStage >= 3 && (
                        <motion.g
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <circle cx="70" cy="65" r="26" fill="#10B981" />
                          <circle cx="130" cy="65" r="26" fill="#10B981" />
                          <circle cx="100" cy="42" r="30" fill="#34D399" />
                        </motion.g>
                      )}

                      {activeStage >= 4 && (
                        <motion.g
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        >
                          <circle cx="75" cy="58" r="6" fill="#E85D3F" />
                          <circle cx="125" cy="58" r="6" fill="#F59E0B" />
                          <circle cx="95" cy="35" r="6" fill="#E85D3F" />
                          <circle cx="112" cy="72" r="6" fill="#F59E0B" />
                          <circle cx="62" cy="76" r="5" fill="#E85D3F" />
                          <circle cx="138" cy="76" r="5" fill="#E85D3F" />
                        </motion.g>
                      )}
                    </svg>

                    {activeStage === 4 && (
                      <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="absolute bottom-1 px-3 py-1 bg-[#E85D3F] text-white rounded-full text-[10px] font-mono font-bold shadow-md z-30"
                      >
                        ✦ BRAND SUCCESS & GROWTH 🌟
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="w-full px-5 pb-5 pt-2 flex flex-wrap items-center justify-center gap-2 z-10 border-t border-stone-200">
                  {treeStages.map((stg) => {
                    const isActive = stg.stage === activeStage;
                    return (
                      <button
                        key={stg.stage}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStage(stg.stage);
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#111111] text-white shadow-sm ring-1 ring-amber-400'
                            : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400 shadow-2xs'
                        }`}
                      >
                        {stg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
