'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useInView, useMotionValue, useAnimationFrame } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  color: string;
  badge: string;
  sphereColor: string;
}

const services: ServiceItem[] = [
  {
    number: '01',
    slug: 'social-media-management',
    title: 'SOCIAL MEDIA MANAGEMENT',
    shortLabel: '01 Social Media',
    subtitle: 'Community & Engagement',
    description: 'Build thriving brand communities and drive high-engagement campaigns across Instagram, LinkedIn, and Twitter.',
    deliverables: ['Content Strategy', 'Community Growth', 'Analytics & Reports'],
    color: '#E85D3F',
    badge: 'COMMUNITY',
    sphereColor: 'from-[#FF8A65] via-[#E85D3F] to-[#8C1D04]',
  },
  {
    number: '02',
    slug: 'digital-marketing',
    title: 'DIGITAL MARKETING & ADS',
    shortLabel: '02 Digital Ads',
    subtitle: 'Performance Marketing',
    description: 'Scale revenue with data-driven performance marketing, high-ROI paid ads, and holistic multi-channel funnels.',
    deliverables: ['PPC & Meta Ads', 'Conversion Optimization', 'Retargeting Funnels'],
    color: '#F59E0B',
    badge: 'CORE CAPABILITY',
    sphereColor: 'from-[#FCD34D] via-[#F59E0B] to-[#78350F]',
  },
  {
    number: '03',
    slug: 'seo-keyword-optimization',
    title: 'SEO & KEYWORD OPTIMIZATION',
    shortLabel: '03 SEO Growth',
    subtitle: 'Organic Visibility',
    description: 'Dominate search rankings and capture organic high-intent traffic with technical SEO and authoritative content architecture.',
    deliverables: ['Technical Audit', 'Keyword Dominance', 'Backlink Building'],
    color: '#10B981',
    badge: 'TOP RANK',
    sphereColor: 'from-[#34D399] via-[#10B981] to-[#064E3B]',
  },
  {
    number: '04',
    slug: 'ai-content-creation',
    title: 'AI-POWERED CONTENT CREATION',
    shortLabel: '04 AI Content',
    subtitle: 'Generative Media',
    description: 'Supercharge your brand voice with bleeding-edge generative AI workflows, copywriting, and dynamic visual media.',
    deliverables: ['Generative Copy', 'Visual Asset Scaling', 'Personalized Messaging'],
    color: '#D97706',
    badge: 'BRAND VOICE',
    sphereColor: 'from-[#FBBF24] via-[#D97706] to-[#78350F]',
  },
  {
    number: '05',
    slug: 'website-development',
    title: 'WEBSITE DEVELOPMENT',
    shortLabel: '05 Web Dev',
    subtitle: 'Next.js Architecture',
    description: 'Architecting lightning-fast, conversion-optimized, and visually stunning web experiences built for modern enterprises.',
    deliverables: ['Next.js / React', 'Immersive UI/UX', 'Blazing Performance'],
    color: '#0D9488',
    badge: 'LIGHTNING FAST',
    sphereColor: 'from-[#2DD4BF] via-[#0D9488] to-[#134E4A]',
  },
];

interface OrbitPlanetProps {
  service: ServiceItem;
  index: number;
  total: number;
  isActive: boolean;
  isPaused: boolean;
  isInView: boolean;
  onSelect: () => void;
  onHover: () => void;
  registerPos: (index: number, x: number, y: number, isActivePlanet: boolean) => void;
}

function OrbitPlanet({
  service,
  index,
  total,
  isActive,
  isPaused,
  isInView,
  onSelect,
  onHover,
  registerPos,
}: OrbitPlanetProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const angleRef = useRef((index * 2 * Math.PI) / total);

  useAnimationFrame((_, delta) => {
    if (!isPaused && isInView) {
      angleRef.current += (delta / 1000) * 0.35;
    }
    const angle = angleRef.current;

    const rx = 195;
    const ry = 120;
    const tiltRad = (-14 * Math.PI) / 180;

    const rawX = Math.cos(angle) * rx;
    const rawY = Math.sin(angle) * ry;

    const tiltedX = rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
    const tiltedY = rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad);

    x.set(tiltedX);
    y.set(tiltedY);
    scale.set(0.92 + ((Math.sin(angle) + 1) / 2) * 0.14);

    registerPos(index, tiltedX, tiltedY, isActive);
  });

  return (
    <motion.div
      style={{ x, y, scale, position: 'absolute' }}
      className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-30 cursor-pointer"
      onMouseEnter={onHover}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${service.sphereColor} shadow-md border border-white/30 flex items-center justify-center`}>
        <div className="w-3 h-3 rounded-full bg-white/75 blur-[0.5px] -translate-x-0.5 -translate-y-0.5" />
      </div>

      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-md border shadow-sm font-mono text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer flex items-center space-x-1 whitespace-nowrap z-30 pointer-events-auto ${
          isActive
            ? 'bg-[#111111] text-white border-amber-400 ring-2 ring-amber-400/80'
            : 'bg-[#111827]/95 text-stone-200 border-stone-700 hover:border-amber-400'
        }`}
      >
        <span className="w-2 h-2 rounded-sm flex-shrink-0" style={{ backgroundColor: service.color }} />
        <span className="whitespace-nowrap">{service.shortLabel}</span>
      </motion.button>
    </motion.div>
  );
}

export default function ServicesArc() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const portalRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(portalRef, { amount: 0.01 });

  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const activeLineOuterRef = useRef<SVGLineElement | null>(null);
  const activeLineInnerRef = useRef<SVGLineElement | null>(null);
  const positionsRef = useRef<{ x: number; y: number }[]>(Array(5).fill({ x: 0, y: 0 }));

  const activeService = services[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  const registerPos = (index: number, x: number, y: number, isActivePlanet: boolean) => {
    positionsRef.current[index] = { x, y };
    const line = lineRefs.current[index];
    if (line) {
      line.setAttribute('x2', String(x));
      line.setAttribute('y2', String(y));
    }
    if (isActivePlanet) {
      if (activeLineOuterRef.current) {
        activeLineOuterRef.current.setAttribute('x2', String(x));
        activeLineOuterRef.current.setAttribute('y2', String(y));
      }
      if (activeLineInnerRef.current) {
        activeLineInnerRef.current.setAttribute('x2', String(x));
        activeLineInnerRef.current.setAttribute('y2', String(y));
      }
    }
  };

  useEffect(() => {
    const pos = positionsRef.current[activeIndex];
    if (pos && activeLineOuterRef.current && activeLineInnerRef.current) {
      activeLineOuterRef.current.setAttribute('x2', String(pos.x));
      activeLineOuterRef.current.setAttribute('y2', String(pos.y));
      activeLineInnerRef.current.setAttribute('x2', String(pos.x));
      activeLineInnerRef.current.setAttribute('y2', String(pos.y));
    }
  }, [activeIndex]);

  return (
    <section
      id="services"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#E4E4E7] text-xs font-semibold tracking-wider uppercase text-[#0D9488] mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Solar Eclipse Orbital Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111111]">
              Everything your brand needs to <span className="italic font-serif text-[#E85D3F]">move</span>.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center text-xs font-bold text-[#111111] hover:text-[#E85D3F] transition-colors group pb-1 font-mono"
          >
            <span>VIEW ALL SERVICES</span>
            <svg className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* 12-Column Side-by-Side Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Solar Eclipse Orbit Stage */}
          <div
            ref={portalRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-7 w-full h-[320px] sm:h-[380px] lg:h-[420px] relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#090D16] via-[#111827] to-[#1F2937] border border-stone-800 shadow-sm flex items-center justify-center cursor-pointer select-none"
          >
            <div className="absolute inset-0 flex items-center justify-center scale-[0.6] sm:scale-[0.8] lg:scale-[0.95] origin-center pointer-events-none">
              <div className="absolute z-20 flex items-center justify-center pointer-events-none">
                <div className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-[#E85D3F]/30 via-[#F59E0B]/35 to-transparent blur-2xl pointer-events-none" />
                <div
                  className="w-28 h-28 rounded-full bg-[#05070C] text-white flex flex-col items-center justify-center relative z-20 text-center p-2 border border-stone-800 shadow-lg"
                >
                  <div className="absolute top-2 right-3 w-2 h-2 bg-white rounded-full" />
                  <span className="text-[10px] font-mono text-[#F59E0B] font-bold tracking-widest">CORE</span>
                  <span className="text-xs font-bold tracking-wider text-white">DIGIHIGH</span>
                </div>
              </div>

              <div className="absolute left-1/2 top-1/2 w-0 h-0 pointer-events-none z-15">
                <svg className="overflow-visible" width="1" height="1">
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="195"
                    ry="120"
                    transform="rotate(-14)"
                    fill="none"
                    stroke="rgba(245, 158, 11, 0.25)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="152"
                    ry="94"
                    transform="rotate(-14)"
                    fill="none"
                    stroke="rgba(232, 93, 63, 0.18)"
                    strokeWidth="1"
                  />

                  {services.map((_, idx) => (
                    <line
                      key={idx}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="0"
                      stroke="rgba(255, 255, 255, 0.08)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      ref={(el) => { lineRefs.current[idx] = el; }}
                    />
                  ))}

                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="0"
                    stroke={activeService.color}
                    strokeWidth="6"
                    strokeLinecap="round"
                    opacity="0.35"
                    ref={activeLineOuterRef}
                  />

                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="0"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="8 6"
                    className="animate-pulse"
                    ref={activeLineInnerRef}
                  />
                </svg>
              </div>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {services.map((service, index) => (
                  <OrbitPlanet
                    key={service.slug}
                    service={service}
                    index={index}
                    total={services.length}
                    isActive={activeIndex === index}
                    isPaused={isPaused}
                    isInView={isInView}
                    onSelect={() => setActiveIndex(index)}
                    onHover={() => setActiveIndex(index)}
                    registerPos={registerPos}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Service Inspector Card */}
          <div className="lg:col-span-5 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-[#E4E4E7] rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden w-full"
              >
                <div className="flex justify-between items-center mb-4">
                  <span
                    className="text-[11px] font-mono font-bold px-3 py-1 rounded-md border shadow-sm"
                    style={{ color: activeService.color, borderColor: '#E4E4E7', backgroundColor: '#FAF9F6' }}
                  >
                    {activeService.badge}
                  </span>
                  <div className="flex items-center space-x-2.5">
                    <button
                      onClick={handlePrev}
                      className="w-7 h-7 rounded-md border border-stone-200 bg-[#FAF9F6] text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center font-mono text-xs transition-colors cursor-pointer"
                      title="Previous Service"
                    >
                      &larr;
                    </button>
                    <span className="text-xl font-black font-mono" style={{ color: activeService.color }}>
                      {activeService.number}
                    </span>
                    <button
                      onClick={handleNext}
                      className="w-7 h-7 rounded-md border border-stone-200 bg-[#FAF9F6] text-[#111111] hover:bg-[#111111] hover:text-white flex items-center justify-center font-mono text-xs transition-colors cursor-pointer"
                      title="Next Service"
                    >
                      &rarr;
                    </button>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-[#111111] mb-1 tracking-tight">
                  {activeService.title}
                </h3>
                <p className="text-[11px] font-mono font-bold text-[#0D9488] mb-2">{activeService.subtitle}</p>
                <p className="text-[#52525B] text-sm leading-relaxed font-light mb-6">
                  {activeService.description}
                </p>

                <div className="space-y-1.5 mb-6">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 font-bold block mb-2">
                    Core Deliverables
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeService.deliverables.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono font-medium px-3 py-1 rounded-md bg-[#FAF9F6] text-[#52525B] border border-[#E4E4E7]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/services/${activeService.slug}`}
                  className="inline-flex items-center justify-center w-full px-6 py-3.5 text-xs sm:text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-lg shadow-sm transition-all duration-200"
                >
                  <span>EXPLORE SERVICE &rarr;</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
