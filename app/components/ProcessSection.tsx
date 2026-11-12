'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

interface RadarNode {
  title: string;
  subtitle: string;
  deliverables: string[];
  description: string;
  color: string;
  sphereColor: string; // 3D sphere radial gradient colors
}

const radarNodes: RadarNode[] = [
  {
    title: 'Social Media',
    subtitle: 'Community & Engagement',
    deliverables: ['Content Strategy', 'Community Growth', 'Reels & Stories'],
    description: 'Building thriving brand communities and driving high-engagement campaigns across Instagram, LinkedIn, and Twitter.',
    color: '#E85D3F',
    sphereColor: 'from-[#FF8A65] via-[#E85D3F] to-[#8C1D04]',
  },
  {
    title: 'Paid Ads',
    subtitle: 'Performance Marketing',
    deliverables: ['PPC & Meta Ads', 'Conversion Funnels', 'Retargeting'],
    description: 'Scaling revenue with data-driven performance marketing, high-ROI paid ads, and holistic multi-channel funnels.',
    color: '#F59E0B',
    sphereColor: 'from-[#FCD34D] via-[#F59E0B] to-[#78350F]',
  },
  {
    title: 'SEO',
    subtitle: 'Organic Visibility',
    deliverables: ['Technical Audit', 'Keyword Dominance', 'Backlink Building'],
    description: 'Dominating search rankings and capturing organic high-intent traffic with technical SEO and authoritative content architecture.',
    color: '#10B981',
    sphereColor: 'from-[#34D399] via-[#10B981] to-[#064E3B]',
  },
  {
    title: 'AI Content',
    subtitle: 'Generative Media',
    deliverables: ['Generative Copy', 'Visual Asset Scaling', 'Personalized Messaging'],
    description: 'Supercharging your brand voice with bleeding-edge generative AI workflows, copywriting, and dynamic visual media.',
    color: '#7C3AED',
    sphereColor: 'from-[#A78BFA] via-[#7C3AED] to-[#3B0764]',
  },
  {
    title: 'Web Dev',
    subtitle: 'Next.js Architecture',
    deliverables: ['Next.js / React', 'Immersive UI/UX', 'Blazing Performance'],
    description: 'Architecting lightning-fast, conversion-optimized, and visually stunning web experiences built for modern enterprises.',
    color: '#0D9488',
    sphereColor: 'from-[#2DD4BF] via-[#0D9488] to-[#134E4A]',
  },
];

export default function ProcessSection() {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [angleOffset, setAngleOffset] = useState(0);
  const animationRef = useRef<number | null>(null);

  // Smooth celestial orbital rotation loop
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      if (!isPaused) {
        setAngleOffset((prev) => prev + delta * 0.28); // cinematic speed
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPaused]);

  const activeNode = radarNodes[activeNodeIndex];
  const rx = 145; // ellipse x radius
  const ry = 95;  // ellipse y radius (tilted 3D effect)

  // Calculate active node coordinates on the tilted ellipse
  const activeAngle = (activeNodeIndex * 2 * Math.PI) / radarNodes.length + angleOffset;
  const activeX = Math.cos(activeAngle) * rx;
  const activeY = Math.sin(activeAngle) * ry;

  return (
    <section
      id="process"
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
            [ CELESTIAL TWILIGHT PORTAL & SOLAR ECLIPSE HUB ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111] mb-4">
            The DigiHigh <span className="italic font-serif text-[#E85D3F]">Growth Engine</span>
          </h2>
          <p className="text-[#52525B] text-lg font-light">
            Hover over the celestial twilight portal or click any orbiting planet to inspect our integrated digital capabilities.
          </p>
        </div>

        {/* Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Framer Celestial Twilight Portal (lg:col-span-7) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-7 relative h-[480px] bg-gradient-to-br from-[#090D16] via-[#111827] to-[#1A1325] rounded-3xl border border-stone-800/80 shadow-2xl p-8 flex items-center justify-center overflow-hidden cursor-pointer"
          >
            {/* SVG Starfield Particles, Tilted Elliptical Orbits & Solar Corona Rays */}
            <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" viewBox="-200 -200 400 400">
              {/* Rotating Solar Corona Rays Background */}
              <g className="animate-spin-slow" opacity="0.35">
                <line x1="0" y1="-120" x2="0" y2="120" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 8" />
                <line x1="-120" y1="0" x2="120" y2="0" stroke="#E85D3F" strokeWidth="1.5" strokeDasharray="4 8" />
                <line x1="-85" y1="-85" x2="85" y2="85" stroke="#FCD34D" strokeWidth="1" strokeDasharray="3 6" />
                <line x1="-85" y1="85" x2="85" y2="-85" stroke="#F43F5E" strokeWidth="1" strokeDasharray="3 6" />
              </g>

              {/* Tilted 3D Elliptical Orbit Tracks */}
              <ellipse
                cx="0"
                cy="0"
                rx={rx}
                ry={ry}
                fill="none"
                stroke="rgba(245, 158, 11, 0.25)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                transform="rotate(-12)"
              />
              <ellipse
                cx="0"
                cy="0"
                rx={rx * 0.75}
                ry={ry * 0.75}
                fill="none"
                stroke="rgba(232, 93, 63, 0.2)"
                strokeWidth="1"
                transform="rotate(15)"
              />

              {/* Twinkling Starfield Motes */}
              <g className="animate-pulse" opacity="0.8">
                <circle cx="-140" cy="-110" r="1.5" fill="#FFFFFF" />
                <circle cx="150" cy="-90" r="2" fill="#FCD34D" />
                <circle cx="-120" cy="130" r="1.5" fill="#38BDF8" />
                <circle cx="130" cy="120" r="2" fill="#F43F5E" />
                <circle cx="0" cy="-160" r="1" fill="#FFFFFF" />
                <circle cx="-170" cy="0" r="1.5" fill="#FCD34D" />
              </g>

              {/* Glowing Golden-Coral Energy Beam to Active Planet */}
              <line
                x1="0"
                y1="0"
                x2={activeX}
                y2={activeY}
                stroke={activeNode.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.9"
              />
              <circle cx={activeX} cy={activeY} r="5" fill="#FFFFFF" />
            </svg>

            {/* Central Total Solar Eclipse & Diamond-Ring Flare */}
            <div className="absolute z-20 flex items-center justify-center">
              {/* Wide Soft Radial Amber-Coral Atmospheric Haze */}
              <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#E85D3F]/30 via-[#F59E0B]/35 to-transparent blur-3xl animate-pulse pointer-events-none" />

              {/* Crisp Obsidian Moon Disc with Diamond-Ring Flare on Upper-Right */}
              <div
                className="w-24 h-24 rounded-full bg-[#05070C] text-white flex flex-col items-center justify-center relative z-20 text-center p-2 border border-stone-800"
                style={{
                  boxShadow: '0 0 35px rgba(245, 158, 11, 0.5), -4px 4px 20px rgba(232, 93, 63, 0.4)',
                }}
              >
                {/* Diamond-Ring Flare Highlight */}
                <div className="absolute top-1 right-2 w-3 h-3 bg-amber-200 rounded-full blur-[1px] animate-ping" />
                <div className="absolute top-1.5 right-2.5 w-2 h-2 bg-white rounded-full shadow-[0_0_12px_#F59E0B]" />

                <span className="text-[9px] font-mono text-[#F59E0B] font-bold tracking-widest">CORE</span>
                <span className="text-xs font-bold tracking-wider text-white">DIGIHIGH</span>
              </div>
            </div>

            {/* Orbiting Service Planets & 3D Spheres */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              {radarNodes.map((node, index) => {
                const angle = (index * 2 * Math.PI) / radarNodes.length + angleOffset;
                // Apply 12 degree rotation tilt to coordinates to match ellipse transform
                const cosTilt = Math.cos((-12 * Math.PI) / 180);
                const sinTilt = Math.sin((-12 * Math.PI) / 180);
                const rawX = Math.cos(angle) * rx;
                const rawY = Math.sin(angle) * ry;
                const x = rawX * cosTilt - rawY * sinTilt;
                const y = rawX * sinTilt + rawY * cosTilt;
                const isActive = activeNodeIndex === index;

                return (
                  <div
                    key={node.title}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      position: 'absolute',
                    }}
                    className="pointer-events-auto flex items-center space-x-2 -translate-x-1/2 -translate-y-1/2"
                  >
                    {/* 3D-Shaded Glowing Planet Sphere */}
                    <div
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${node.sphereColor} shadow-[0_0_15px_rgba(255,255,255,0.3)] border border-white/30 flex items-center justify-center`}
                    >
                      <div className="w-2 h-2 rounded-full bg-white/70 blur-[0.5px] -translate-x-1 -translate-y-1" />
                    </div>

                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveNodeIndex(index);
                      }}
                      onMouseEnter={() => setActiveNodeIndex(index)}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-3 py-1.5 rounded-xl border shadow-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                        isActive
                          ? 'bg-[#111111] text-white border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)] ring-2 ring-amber-400/80 scale-105'
                          : 'bg-[#111827]/90 text-stone-200 border-stone-700 hover:border-amber-400 backdrop-blur-md'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: node.color }} />
                      <span className="whitespace-nowrap">{node.title}</span>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Crisp White Strategy Inspector Card (lg:col-span-5) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-[#E4E4E7] rounded-3xl p-8 shadow-sm relative overflow-hidden"
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full filter blur-3xl opacity-20 pointer-events-none"
                  style={{ backgroundColor: activeNode.color }}
                />

                <span
                  className="text-xs font-mono font-bold px-3 py-1 rounded-full border shadow-sm inline-block mb-4"
                  style={{ color: activeNode.color, borderColor: '#E4E4E7', backgroundColor: '#FAF9F6' }}
                >
                  ✦ {activeNode.subtitle}
                </span>

                <h3 className="text-3xl font-black text-[#111111] mb-3 tracking-tight">
                  {activeNode.title}
                </h3>
                <p className="text-[#52525B] text-base leading-relaxed font-light mb-6">
                  {activeNode.description}
                </p>

                <div className="space-y-2 mb-8">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#52525B] font-bold block mb-2">
                    [ CHANNEL DELIVERABLES ]
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.deliverables.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-[#FAF9F6] text-[#52525B] border border-[#E4E4E7]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center w-full px-7 py-4 text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-sm transition-all duration-300"
                >
                  <span>GET A QUOTE &rarr;</span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
