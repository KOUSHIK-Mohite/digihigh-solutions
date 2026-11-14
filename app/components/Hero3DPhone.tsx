'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';

const pillars = [
  {
    id: 'social',
    slug: 'social-media-management',
    title: 'Social Media Management',
    badge: 'Social Reels',
    color: '#E85D3F',
    desc: 'High-engagement community building & viral campaign storytelling.',
    image: '/images/phone-social.webp',
  },
  {
    id: 'ads',
    slug: 'digital-marketing',
    title: 'Digital Marketing & Ads',
    badge: 'Targeted Ads',
    color: '#F59E0B',
    desc: 'Precision PPC & multi-channel ad funnels for scalable revenue.',
    image: '/images/phone-ads.webp',
  },
  {
    id: 'seo',
    slug: 'seo-keyword-optimization',
    title: 'SEO & Keyword Optimization',
    badge: 'SEO Growth',
    color: '#10B981',
    desc: 'Dominating search rankings and organic high-intent traffic.',
    image: '/images/phone-seo.webp',
  },
  {
    id: 'ai',
    slug: 'ai-content-creation',
    title: 'AI-Powered Content Creation',
    badge: 'AI Content',
    color: '#7C3AED',
    desc: 'Generative AI copywriting and dynamic visual media workflows.',
    image: '/images/phone-ai.webp',
  },
  {
    id: 'web',
    slug: 'website-development',
    title: 'Website Development',
    badge: 'Next.js Web',
    color: '#0D9488',
    desc: 'Lightning-fast, conversion-optimized Next.js web architectures.',
    image: '/images/phone-web.webp',
  },
] as const;

export default function Hero3DPhone() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['4deg', '-4deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-4deg', '4deg']);

  // Auto-playing story loop (paused when offscreen or hovered)
  useEffect(() => {
    if (isPaused || !isInView) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pillars.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, isInView]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    x.set(0);
    y.set(0);
  };

  const currentPillar = pillars[activeIndex];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={isMobile ? undefined : { perspective: 1000 }}
      className="w-full flex items-center justify-center py-4 relative"
    >
      <motion.div
        style={isMobile ? undefined : { rotateX, rotateY }}
        className="relative w-full h-[480px] sm:h-[520px] flex items-center justify-center overflow-visible"
      >
        {/* Ambient Glow Backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#E85D3F]/10 via-[#0D9488]/10 to-transparent rounded-[40px] filter blur-2xl pointer-events-none" />

        {/* Centerpiece 3D Smartphone Mockup (z-10) */}
        <div
          onMouseEnter={() => {
            if (!isMobile) setIsPaused(true);
          }}
          onMouseLeave={() => {
            if (!isMobile) setIsPaused(false);
          }}
          className="relative z-10 w-[260px] sm:w-[285px] mx-auto h-[440px] sm:h-[470px] bg-[#111111] rounded-[48px] p-3.5 shadow-2xl border-4 border-[#27272A]"
        >
          {/* Phone Inner Bezel & Screen */}
          <div className="relative w-full h-full bg-[#FAF9F6] rounded-[38px] overflow-hidden flex flex-col justify-between p-3.5 border border-[#E4E4E7]">
            {/* Dynamic Island / Notch */}
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-[#111111] rounded-full flex items-center justify-center z-40">
              <span className="w-2 h-2 rounded-full bg-[#E85D3F] animate-pulse mr-2" />
              <span className="text-[10px] font-mono text-white font-bold tracking-widest">DIGIHIGH</span>
            </div>

            {/* Story-Style Progress Indicator Bars */}
            <div className="pt-7 grid grid-cols-5 gap-1 px-1 z-40">
              {pillars.map((p, idx) => {
                const isPassed = idx < activeIndex;
                const isCurrent = idx === activeIndex;
                return (
                  <div key={p.id} className="h-1 bg-stone-300 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#E85D3F]"
                      initial={{ width: '0%' }}
                      animate={{
                        width: isPassed ? '100%' : isCurrent ? '100%' : '0%',
                      }}
                      transition={{
                        duration: isCurrent && !isPaused && isInView ? 3.5 : 0.3,
                        ease: 'linear',
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Smartphone 3D Render Image Stage with Crossfade */}
            <div className="my-1.5 relative w-full h-[220px] sm:h-[235px] rounded-2xl overflow-hidden border border-[#E4E4E7] shadow-inner bg-[#FAF9F6]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={currentPillar.image}
                    alt={currentPillar.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />

                  <div className="absolute bottom-2 left-2 right-2 bg-white/95 p-2 rounded-xl border border-[#E4E4E7] shadow-sm flex items-center justify-between z-30">
                    <div>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#FAF9F6] text-[#E85D3F] border border-[#E4E4E7]">
                        0{activeIndex + 1} // {currentPillar.badge}
                      </span>
                      <h4 className="text-xs font-black text-[#111111] mt-0.5">{currentPillar.title}</h4>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: currentPillar.color }} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Crisp 1-line Concept Caption & Footer Link */}
            <div className="space-y-1.5 mb-1 z-30">
              <p className="text-[11px] text-[#52525B] font-light text-center px-1">
                {currentPillar.id === 'social' && 'Viral video storytelling & active community engagement.'}
                {currentPillar.id === 'ads' && 'Precision audience targeting & targeted PPC & conversion funnels.'}
                {currentPillar.id === 'seo' && 'Climbing search rankings & organic high-intent discovery.'}
                {currentPillar.id === 'ai' && 'Generative prompt-to-content automated workflows.'}
                {currentPillar.id === 'web' && 'Lightning-fast responsive desktop & mobile Next.js web.'}
              </p>

              <Link
                href={`/services/${currentPillar.slug}`}
                className="bg-[#111111] hover:bg-[#E85D3F] text-white py-2 px-4 rounded-xl flex items-center justify-between text-xs font-mono font-bold transition-colors cursor-pointer z-30 shadow-sm"
              >
                <span>EXPLORE SERVICE</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 5 Interactive Floating Service Pills Rendered in Front at z-50 */}
        <div className="absolute inset-0 pointer-events-none z-50 overflow-visible">
          {pillars.map((p, idx) => {
            const isActive = activeIndex === idx;
            const positions = [
              'top-6 left-0 sm:left-2',
              'top-20 right-0 sm:right-2',
              'bottom-24 left-0 sm:left-2',
              'bottom-12 right-0 sm:right-2',
              'top-1/2 -left-2 sm:left-0',
            ];

            return (
              <motion.div
                key={p.id}
                animate={isMobile ? { y: 0 } : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                transition={isMobile ? {} : { duration: 4 + idx * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                style={isMobile ? undefined : { transform: 'translateZ(60px)' }}
                onMouseEnter={() => {
                  if (!isMobile) {
                    setIsPaused(true);
                    setActiveIndex(idx);
                  }
                }}
                onMouseLeave={() => {
                  if (!isMobile) setIsPaused(false);
                }}
                className={`absolute ${positions[idx]} pointer-events-auto z-50`}
              >
                <Link
                  href={`/services/${p.slug}`}
                  className={`px-3.5 py-2 rounded-2xl border shadow-md text-xs font-mono font-bold transition-all flex items-center space-x-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white border-amber-400 ring-2 ring-amber-400/80 scale-105 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                      : 'bg-white text-[#111111] border-stone-200/90 hover:border-amber-400'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                  <span className="whitespace-nowrap">{p.badge}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
