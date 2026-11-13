'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function WhyUs() {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start 0.8', 'start 0.3'],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);

  // Spotlight mouse tracking state for Mission & Vision cards
  const [missionMouse, setMissionMouse] = useState({ x: 0, y: 0, opacity: 0 });
  const [visionMouse, setVisionMouse] = useState({ x: 0, y: 0, opacity: 0 });

  return (
    <section
      id="why-us"
      className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full space-y-16">
        {/* The Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-[11px] font-semibold tracking-wider uppercase text-[#E85D3F] whitespace-nowrap shadow-xs">
              The Story
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-[#111111] leading-tight">
              Shaping brands from the inside out.
            </h2>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-white border border-[#E4E4E7] rounded-full text-xs font-mono text-[#52525B] font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#E85D3F] animate-pulse" />
              <span>BENGALURU &bull; GLOBAL 24/7 IST</span>
            </div>
          </div>

          {/* Top-Right Story Card with Scroll-Driven Ink Illumination */}
          <div ref={storyRef} className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#E85D3F]/10 to-transparent rounded-full filter blur-3xl pointer-events-none" />

            <motion.p
              style={{ opacity: textOpacity }}
              className="text-lg sm:text-xl text-[#111111] leading-relaxed font-normal mb-6 transition-colors duration-200"
            >
              We shape brands from the inside out — strategy, content, and digital experiences that move people. Honest conversations, sharp thinking, and campaigns built for real growth.
            </motion.p>
            <p className="text-base text-[#52525B] leading-relaxed font-light">
              Based in Bengaluru and operating globally with 24/7 IST support, we partner with ambitious founders and enterprises to deliver uncompromising digital excellence.
            </p>
          </div>
        </div>

        {/* Mission & Vision Split with Full-Scale Animated SVG Scenes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -4 }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setMissionMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top, opacity: 1 });
            }}
            onMouseLeave={() => setMissionMouse((prev) => ({ ...prev, opacity: 0 }))}
            className="bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden cursor-pointer"
          >
            {/* Cursor Spotlight Effect */}
            <div
              className="absolute pointer-events-none transition-opacity duration-300 rounded-full blur-2xl"
              style={{
                left: missionMouse.x - 100,
                top: missionMouse.y - 100,
                width: 200,
                height: 200,
                background: 'radial-gradient(circle, rgba(232,93,63,0.15) 0%, rgba(245,158,11,0.05) 60%, transparent 100%)',
                opacity: missionMouse.opacity,
              }}
            />

            <div>
              {/* Mission Animated Visual Stage: Full-Scale Team Pulling MISSION Block */}
              <div className="h-48 w-full rounded-2xl bg-gradient-to-br from-[#FAF9F6] to-[#F3EFE6] border border-stone-200/80 mb-6 overflow-hidden relative shadow-inner">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,63,0.08),transparent_70%)]" />

                <svg viewBox="0 0 440 190" className="w-full h-full relative z-10">
                  {/* Ground Line */}
                  <line x1="30" y1="158" x2="410" y2="158" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />

                  {/* Coordinated Heave-Ho Group Animation */}
                  <motion.g
                    animate={{ x: [0, 10, 0], rotate: [0, -1.5, 0] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    {/* 3D Extruded MISSION Block Monument (Left) */}
                    <g transform="translate(35, 75)">
                      <rect x="0" y="0" width="135" height="65" rx="10" fill="#111111" />
                      <rect x="-4" y="-4" width="135" height="65" rx="10" fill="#E85D3F" stroke="#111111" strokeWidth="3" />
                      <text x="63" y="38" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="monospace" textAnchor="middle">
                        MISSION
                      </text>
                      {/* Contact shadow */}
                      <ellipse cx="67" cy="85" rx="55" ry="6" fill="rgba(17,17,17,0.15)" />
                    </g>

                    {/* Thick Taut Braided Golden Rope */}
                    <path d="M 170 105 Q 275 105 340 105" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" fill="none" />

                    {/* 3 Human Worker Silhouettes/Characters Pulling */}
                    {/* Worker 1 */}
                    <g transform="translate(315, 85)">
                      <line x1="15" y1="20" x2="0" y2="70" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
                      <line x1="15" y1="20" x2="30" y2="70" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
                      <line x1="15" y1="10" x2="15" y2="40" stroke="#111111" strokeWidth="7" strokeLinecap="round" />
                      <circle cx="15" cy="0" r="10" fill="#111111" />
                    </g>
                    {/* Worker 2 */}
                    <g transform="translate(345, 80)">
                      <line x1="15" y1="20" x2="5" y2="75" stroke="#E85D3F" strokeWidth="5" strokeLinecap="round" />
                      <line x1="15" y1="20" x2="25" y2="75" stroke="#E85D3F" strokeWidth="5" strokeLinecap="round" />
                      <line x1="15" y1="10" x2="15" y2="40" stroke="#E85D3F" strokeWidth="7" strokeLinecap="round" />
                      <circle cx="15" cy="0" r="10" fill="#E85D3F" />
                    </g>
                    {/* Worker 3 */}
                    <g transform="translate(375, 85)">
                      <line x1="15" y1="20" x2="0" y2="70" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
                      <line x1="15" y1="20" x2="30" y2="70" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
                      <line x1="15" y1="10" x2="15" y2="40" stroke="#111111" strokeWidth="7" strokeLinecap="round" />
                      <circle cx="15" cy="0" r="10" fill="#111111" />
                    </g>
                  </motion.g>

                  {/* Floating Golden Effort Sparkles */}
                  <motion.text
                    animate={{ y: [0, -15, 0], opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                    x="250"
                    y="80"
                    fontSize="16"
                  >
                    ✨
                  </motion.text>
                  <motion.text
                    animate={{ y: [0, -18, 0], opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1.9, delay: 0.5 }}
                    x="210"
                    y="75"
                    fontSize="14"
                  >
                    ⭐
                  </motion.text>
                </svg>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl flex items-center justify-center text-[#E85D3F] font-mono font-bold">
                  01
                </div>
                <span className="text-xs font-mono font-bold text-[#E85D3F] uppercase tracking-wider">
                  Aligned Execution
                </span>
              </div>

              <h3 className="text-2xl font-black text-[#111111] mb-4">Our Mission</h3>
              <p className="text-[#52525B] text-base leading-relaxed font-light">
                To empower businesses with magnetic digital marketing, bleeding-edge generative workflows, and lightning-fast web engineering that convert attention into enduring brand loyalty.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -4 }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setVisionMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top, opacity: 1 });
            }}
            onMouseLeave={() => setVisionMouse((prev) => ({ ...prev, opacity: 0 }))}
            className="bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col justify-between relative overflow-hidden cursor-pointer"
          >
            {/* Cursor Spotlight Effect */}
            <div
              className="absolute pointer-events-none transition-opacity duration-300 rounded-full blur-2xl"
              style={{
                left: visionMouse.x - 100,
                top: visionMouse.y - 100,
                width: 200,
                height: 200,
                background: 'radial-gradient(circle, rgba(13,148,136,0.15) 0%, rgba(245,158,11,0.05) 60%, transparent 100%)',
                opacity: visionMouse.opacity,
              }}
            />

            <div>
              {/* Vision Animated Visual Stage: Full-Scale Founder with Telescope on Rising Arrows */}
              <div className="h-48 w-full rounded-2xl bg-gradient-to-br from-[#FAF9F6] to-[#F3EFE6] border border-stone-200/80 mb-6 overflow-hidden relative shadow-inner">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.08),transparent_70%)]" />

                <svg viewBox="0 0 440 190" className="w-full h-full relative z-10">
                  {/* Glowing North Star (Horizon) */}
                  <circle cx="75" cy="45" r="8" fill="#F59E0B" opacity="0.9" />
                  <circle cx="75" cy="45" r="16" fill="#F59E0B" opacity="0.3" className="animate-ping" />

                  {/* Sweeping Golden Vision Light Cone */}
                  <motion.path
                    animate={{ opacity: [0.3, 0.7, 0.3], rotate: [-3, 3, -3] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    d="M 235 75 L 75 45 L 90 120 Z"
                    fill="url(#visionBeam)"
                  />

                  <defs>
                    <linearGradient id="visionBeam" x1="1" y1="0" x2="0" y2="0">
                      <stop offset="0%" stopColor="rgba(245,158,11,0.4)" />
                      <stop offset="100%" stopColor="rgba(245,158,11,0)" />
                    </linearGradient>
                  </defs>

                  {/* Ascending Growth Steps & Arrows */}
                  <g transform="translate(0, 15)">
                    <rect x="290" y="90" width="110" height="70" rx="6" fill="#E4E4E7" />
                    <rect x="200" y="65" width="100" height="95" rx="6" fill="#0D9488" opacity="0.3" />
                    <rect x="110" y="40" width="100" height="120" rx="6" fill="#0D9488" />
                  </g>

                  {/* Drifting Background Arrows */}
                  <motion.g
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  >
                    <path d="M 340 50 L 350 40 L 360 50" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" fill="none" />
                    <path d="M 350 40 L 350 70" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" fill="none" />
                  </motion.g>

                  {/* Founder on Summit with Oversized Telescope */}
                  <g transform="translate(145, 65)">
                    {/* Founder Body */}
                    <rect x="15" y="25" width="20" height="40" rx="4" fill="#111111" />
                    <rect x="22" y="30" width="6" height="35" rx="2" fill="#E85D3F" />
                    <circle cx="25" cy="15" r="10" fill="#111111" />

                    {/* Detailed Telescope */}
                    <motion.g
                      animate={{ rotate: [-2, 2, -2] }}
                      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                      transform="translate(20, 20)"
                    >
                      <rect x="-35" y="-12" width="50" height="12" rx="4" fill="#F59E0B" stroke="#111111" strokeWidth="2" />
                      <rect x="-42" y="-15" width="10" height="18" rx="2" fill="#111111" />
                    </motion.g>
                  </g>
                </svg>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl flex items-center justify-center text-[#0D9488] font-mono font-bold">
                  02
                </div>
                <span className="text-xs font-mono font-bold text-[#0D9488] uppercase tracking-wider">
                  Future Horizon
                </span>
              </div>

              <h3 className="text-2xl font-black text-[#111111] mb-4">Our Vision</h3>
              <p className="text-[#52525B] text-base leading-relaxed font-light">
                To redefine creative technology agency standards through radical transparency, exceptional craft, and a relentless focus on measurable client outcomes.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
