'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import MagneticButton from './MagneticButton';

const growthStages = [
  {
    stage: 0,
    label: 'Foundation',
    title: '01. Foundation',
    badge: 'Baseline Presence',
    color: '#71717A',
    barHeight: '25%',
    description: 'Initial brand setup with nascent online footprint and minimal organic visibility.',
  },
  {
    stage: 1,
    label: 'Social & Ads',
    title: '02. + Social & Ads',
    badge: 'Audience Reach & Engagement',
    color: '#E85D3F',
    barHeight: '50%',
    description: 'Active community building and high-ROI ad funnels driving consistent prospective traffic.',
  },
  {
    stage: 2,
    label: 'SEO & AI',
    title: '03. + SEO & AI Content',
    badge: 'Organic Discovery & Content',
    color: '#F59E0B',
    barHeight: '75%',
    description: 'Dominating search engine results and scaling high-velocity AI-powered content streams.',
  },
  {
    stage: 3,
    label: 'Next.js Web',
    title: '04. + Next.js Web',
    badge: 'Full Conversion & Brand Growth',
    color: '#0D9488',
    barHeight: '100%',
    description: 'Lightning-fast, conversion-optimized Next.js architecture transforming visitors into loyal customers.',
  },
];

function BrandCharacter({ isSummit }: { isSummit: boolean }) {
  return (
    <motion.div
      layoutId="growth-mascot"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        y: [0, -28, 0],
        rotate: [0, -5, 5, 0],
      }}
      transition={{
        layout: { type: 'spring', stiffness: 260, damping: 22 },
        y: { duration: 0.45, ease: 'easeOut' },
        rotate: { duration: 0.45, ease: 'easeOut' },
      }}
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-40 flex flex-col items-center pointer-events-none"
    >
      {isSummit && (
        <div className="absolute -top-7 flex space-x-1.5 animate-bounce">
          <span className="text-amber-400 text-xs">✨</span>
          <span className="text-[#E85D3F] text-xs">⭐</span>
          <span className="text-amber-400 text-xs">✨</span>
        </div>
      )}

      <svg width="40" height="48" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
        <defs>
          <radialGradient id="faceGrad" cx="30%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#FFEDD5" />
            <stop offset="100%" stopColor="#FDBA74" />
          </radialGradient>
          <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#E85D3F" />
          </linearGradient>
        </defs>

        <circle cx="20" cy="12" r="10" fill="url(#faceGrad)" />
        <path d="M11 10C11 6 15 3 20 3C25 3 29 6 29 10C29 12 27 13 27 13C27 13 25 9 20 9C15 9 13 13 13 13C13 13 11 12 11 10Z" fill="#111111" />
        <circle cx="16" cy="12" r="1.2" fill="#111111" />
        <circle cx="24" cy="12" r="1.2" fill="#111111" />
        <path d="M18 15C18 16 22 16 22 15" stroke="#111111" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M12 22C12 20 16 19 20 19C24 19 28 20 28 22V36C28 38 24 39 20 39C16 39 12 38 12 36V22Z" fill="url(#hoodieGrad)" />
        <path d="M20 24L18 28H22L20 32" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        {isSummit ? (
          <>
            <path d="M12 24L5 17" stroke="#E85D3F" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M28 24L35 17" stroke="#E85D3F" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M12 25L6 30" stroke="#E85D3F" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M28 25L34 20" stroke="#E85D3F" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        <path d="M16 39L13 45" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 39L27 44" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

function SleepingMascot() {
  return (
    <motion.div
      animate={{ scaleY: [1, 1.04, 1] }}
      transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-40 flex flex-col items-center pointer-events-none"
    >
      <motion.div
        animate={{ y: [0, -8, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="absolute -top-6 text-[11px] font-mono font-bold text-[#78716C] tracking-wider whitespace-nowrap"
      >
        Z z z...
      </motion.div>

      <svg width="40" height="48" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
        <defs>
          <radialGradient id="sleepFace" cx="30%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#FFEDD5" />
            <stop offset="100%" stopColor="#FDBA74" />
          </radialGradient>
          <linearGradient id="sleepHoodie" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A8A29E" />
            <stop offset="100%" stopColor="#78716C" />
          </linearGradient>
        </defs>

        <circle cx="20" cy="14" r="10" fill="url(#sleepFace)" />
        <path d="M11 12C11 8 15 5 20 5C25 5 29 8 29 12C29 14 27 15 27 15C27 15 25 11 20 11C15 11 13 15 13 15C13 15 11 14 11 12Z" fill="#111111" />
        <path d="M 14 14 Q 16 16 18 14" fill="none" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 22 14 Q 24 16 26 14" fill="none" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="18" r="1" fill="#111111" />
        <path d="M12 24C12 22 16 21 20 21C24 21 28 22 28 24V36C28 38 24 39 20 39C16 39 12 38 12 36Z" fill="url(#sleepHoodie)" />
        <path d="M12 27L6 32" stroke="#78716C" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M28 27L34 32" stroke="#78716C" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 39L13 44" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 39L27 44" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

export default function BrandMetaphorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [activeTab, setActiveTab] = useState<'without' | 'with'>('with');
  const [activeStage, setActiveStage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-playing compounding growth loop (paused when offscreen)
  useEffect(() => {
    if (activeTab === 'without' || isPaused || !isInView) return;

    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % growthStages.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [activeTab, isPaused, isInView]);

  const currentStage = growthStages[activeStage];

  return (
    <section id="metaphor" ref={sectionRef} className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-[11px] font-semibold tracking-wider uppercase text-[#E85D3F] whitespace-nowrap shadow-xs mb-3">
            Visual Storytelling & Metaphor
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111] mb-6">
            The difference between <span className="italic font-serif text-[#E85D3F]">standing still</span> and moving forward.
          </h2>
          <p className="text-[#52525B] text-lg font-light">
            Compare a brand operating without direction vs. a brand powered by DigiHigh Solutions.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white border border-[#E4E4E7] rounded-full p-1.5 shadow-sm">
            <button
              onClick={() => setActiveTab('without')}
              className={`px-6 py-3 rounded-full text-xs font-mono font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'without'
                  ? 'bg-[#111111] text-white shadow-md'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              WITHOUT STRATEGY
            </button>
            <button
              onClick={() => setActiveTab('with')}
              className={`px-6 py-3 rounded-full text-xs font-mono font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'with'
                  ? 'bg-[#E85D3F] text-white shadow-md'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              ✦ POWERED BY DIGIHIGH
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#E85D3F]/10 via-[#FDBA74]/15 to-transparent rounded-full filter blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold block">
                {activeTab === 'without' ? '⚠️ STATE 01 / MISALIGNED EFFORTS' : '✦ STATE 02 / COMPOUNDING GROWTH'}
              </span>

              <h3 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                {activeTab === 'without'
                  ? 'Stuck on manual wheels with zero momentum.'
                  : 'The leap to high-performance creative digital growth.'}
              </h3>

              <p className="text-[#52525B] text-base leading-relaxed font-light">
                {activeTab === 'without'
                  ? 'Scattered social posts without a strategy, invisible organic search rankings, inconsistent brand voice, and sluggish web interfaces that cause potential customers to bounce.'
                  : 'A synchronized powerhouse combining community-driven social media, laser-focused paid ad funnels, dominant SEO architecture, AI-powered content creation, and lightning-fast Next.js web apps.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#111111] block mb-0.5">Unified Channels</span>
                  <span className="text-[11px] text-[#52525B] font-mono">Social, Ads & SEO Aligned</span>
                </div>
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#111111] block mb-0.5">AI-Powered Studio</span>
                  <span className="text-[11px] text-[#52525B] font-mono">Faster Creative Output</span>
                </div>
                <div className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E4E4E7]">
                  <span className="text-xs font-bold text-[#111111] block mb-0.5">Modern Web Stack</span>
                  <span className="text-[11px] text-[#52525B] font-mono">Built for Conversion</span>
                </div>
              </div>

              <div className="pt-4">
                <MagneticButton>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-8 py-4 text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg transition-all duration-300"
                  >
                    <span>START YOUR UPGRADE &rarr;</span>
                  </Link>
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="h-[390px] sm:h-[420px] rounded-2xl border border-stone-200/80 bg-[#FAF9F6] relative overflow-hidden flex flex-col justify-between p-6 shadow-inner cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200/90 shadow-xs text-[11px] sm:text-xs font-semibold text-[#111111] whitespace-nowrap">
                    {activeTab === 'without' ? '⚠️ STATIC BASELINE' : `✦ ${currentStage.badge}`}
                  </span>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-stone-400 whitespace-nowrap">
                    {activeTab === 'with' ? 'LIVE SEQUENCE' : 'Manual Mode'}
                  </span>
                </div>

                <div className="relative my-auto pt-6 pb-2 flex items-end justify-between h-44 px-3 sm:px-6 z-10">
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 180" preserveAspectRatio="none">
                    <path
                      d={
                        activeTab === 'without'
                          ? 'M 20 145 Q 160 145 300 145'
                          : activeStage === 0
                          ? 'M 20 145 Q 160 140 300 135'
                          : activeStage === 1
                          ? 'M 20 145 Q 160 110 300 95'
                          : activeStage === 2
                          ? 'M 20 145 Q 160 80 300 55'
                          : 'M 20 145 Q 160 55 300 15'
                      }
                      fill="none"
                      stroke={activeTab === 'without' ? '#D1D5DB' : '#E85D3F'}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  {growthStages.map((stg) => {
                    const isVisible = activeTab === 'without' ? stg.stage === 0 : stg.stage <= activeStage;
                    const isCurrent = activeTab === 'with' && stg.stage === activeStage;
                    const isSummit = stg.stage === 3 && activeTab === 'with' && activeStage === 3;
                    const isSleeping = activeTab === 'without' && stg.stage === 0;

                    return (
                      <div key={stg.stage} className="flex flex-col items-center h-full justify-end relative z-20 w-14 sm:w-16">
                        <motion.div
                          initial={{ height: '15%' }}
                          animate={{
                            height: isVisible ? stg.barHeight : '15%',
                          }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                          className={`w-full rounded-t-xl transition-all duration-300 relative flex items-start justify-center pt-2 ${
                            isCurrent
                              ? 'bg-gradient-to-t from-[#111111] to-[#E85D3F] shadow-lg ring-2 ring-orange-400/50'
                              : isVisible
                              ? 'bg-[#111111]/90'
                              : 'bg-stone-200'
                          }`}
                        >
                          {isCurrent && <BrandCharacter isSummit={isSummit} />}
                          {isSleeping && <SleepingMascot />}

                          {stg.stage === 3 && activeTab === 'with' && (
                            <motion.div
                              animate={{
                                scale: isSummit ? [1, 1.15, 1] : 1,
                                rotate: isSummit ? [0, 6, -6, 0] : 0,
                              }}
                              transition={{ repeat: isSummit ? Infinity : 0, duration: 1.5 }}
                              className={`absolute bottom-full right-1 mb-1 flex flex-col items-center z-30 transition-all ${
                                isSummit ? 'opacity-100 scale-105' : 'opacity-30 grayscale'
                              }`}
                            >
                              <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded-md bg-[#E85D3F] text-white shadow-md border border-amber-300 whitespace-nowrap">
                                SUCCESS 🚩
                              </span>
                              <div className="w-0.5 h-3 bg-[#111111]" />
                            </motion.div>
                          )}
                        </motion.div>
                      </div>
                    );
                  })}
                </div>

                {/* 4 Bar Labels Below the Chart */}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-3 text-center mt-2.5 z-10 px-1">
                  {growthStages.map((stg) => {
                    const mobileLabel = stg.stage === 1 ? 'Social' : stg.stage === 3 ? 'Web Dev' : stg.label;
                    const desktopLabel = stg.label;
                    return (
                      <span key={stg.stage} className="text-[10px] sm:text-xs font-medium text-stone-600 leading-tight break-words">
                        <span className="sm:hidden">{mobileLabel}</span>
                        <span className="hidden sm:inline">{desktopLabel}</span>
                      </span>
                    );
                  })}
                </div>

                {activeTab === 'with' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-stone-200/80 z-10">
                    {growthStages.map((stg) => {
                      const isActive = stg.stage === activeStage;
                      return (
                        <button
                          key={stg.stage}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveStage(stg.stage);
                          }}
                          className={`px-3 py-2 rounded-full text-xs font-semibold text-center whitespace-nowrap transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#111111] text-white shadow-md ring-1 ring-amber-400'
                              : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400 shadow-sm'
                          }`}
                        >
                          {stg.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-2.5 px-3 rounded-xl bg-amber-50 border border-amber-200 text-center z-10">
                    <span className="text-[11px] font-mono text-amber-800 font-bold">
                      ⚠️ Static baseline: No active scaling sequence.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
