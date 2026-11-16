'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

function WithoutDirectionIllustration() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,63,0.06),transparent_70%)] pointer-events-none" />

      <div className="flex items-center space-x-3 mb-2">
        <div className="px-2.5 py-1 bg-stone-200 border border-stone-300 rounded-md text-[10px] font-mono text-stone-700 flex items-center space-x-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-sm bg-rose-500 animate-pulse" />
          <span>BATTERY: 10% (SLOW SETUP)</span>
        </div>
        <span className="text-xs font-mono text-stone-500">
          ? ? ?
        </span>
      </div>

      <motion.div
        animate={{ y: [0, 3, 0], rotate: [-1, 1, -1] }}
        transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
        className="relative w-44 h-36 flex items-center justify-center"
      >
        <svg viewBox="0 0 200 160" className="w-full h-full drop-shadow-sm">
          <rect x="50" y="125" width="100" height="20" rx="6" fill="#E7E5E4" stroke="#D6D3D1" strokeWidth="2" />
          <path d="M 85 95 Q 100 115 115 95 L 110 130 L 90 130 Z" fill="#D6D3D1" />
          <circle cx="100" cy="75" r="28" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M 88 74 Q 93 78 98 74" fill="none" stroke="#78716C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 102 74 Q 107 78 112 74" fill="none" stroke="#78716C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 93 90 Q 100 85 107 90" fill="none" stroke="#78716C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>

      <span className="text-[11px] font-mono text-stone-500 mt-1 italic">
        "Where are our leads? Everything is manual..."
      </span>
    </div>
  );
}

function EnergizedFounderIllustration() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.1),transparent_70%)] pointer-events-none" />

      <div className="flex items-center space-x-2 mb-2">
        <div className="px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-md text-[10px] font-mono text-emerald-800 flex items-center space-x-2 shadow-sm">
          <span className="w-2 h-2 rounded-sm bg-emerald-500 animate-pulse" />
          <span className="font-bold">ALL CHANNELS SYNCHRONIZED</span>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        className="relative w-56 h-40 flex items-center justify-center"
      >
        <svg viewBox="0 0 340 220" className="w-full h-full drop-shadow-md overflow-visible">
          <circle cx="170" cy="110" r="65" fill="#0D9488" opacity="0.1" filter="blur(15px)" />
          <ellipse cx="170" cy="110" rx="130" ry="55" fill="none" stroke="#0D9488" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />

          <path d="M 145 120 L 195 120 L 205 170 L 135 170 Z" fill="#E85D3F" stroke="#B9381A" strokeWidth="2" />
          <path d="M 160 120 L 170 150 L 180 120 Z" fill="#111111" />

          <path d="M 195 130 Q 220 100 230 85" fill="none" stroke="#E85D3F" strokeWidth="10" strokeLinecap="round" />
          <circle cx="233" cy="80" r="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />

          <circle cx="170" cy="85" r="30" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <path d="M 158 80 Q 163 74 168 80" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d="M 172 80 Q 177 74 182 80" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <path d="M 158 93 Q 170 105 182 93" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" />

          <g>
            <rect x="35" y="45" width="64" height="28" rx="6" fill="#FFFFFF" stroke="#E85D3F" strokeWidth="2" />
            <text x="67" y="63" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              SOCIAL
            </text>
          </g>

          <g>
            <rect x="240" y="45" width="64" height="28" rx="6" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
            <text x="272" y="63" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              SEO 310%
            </text>
          </g>

          <g>
            <rect x="25" y="145" width="70" height="28" rx="6" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
            <text x="60" y="163" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              AI STUDIO
            </text>
          </g>

          <g>
            <rect x="235" y="145" width="75" height="28" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
            <text x="272" y="163" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              NEXT.JS 100
            </text>
          </g>
        </svg>
      </motion.div>

      <span className="text-[11px] font-mono text-[#0D9488] mt-1 italic font-semibold">
        "All systems growing smoothly & automated!"
      </span>
    </div>
  );
}

export default function BrandMakeoverSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section id="transformation" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7] relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#E4E4E7] text-xs font-semibold tracking-wider uppercase text-[#E85D3F] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E85D3F]" />
            <span>Interactive Comparison Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#111111] mb-4">
            See the <span className="italic font-serif text-[#E85D3F]">Transformation</span>
          </h2>
          <p className="text-[#52525B] text-base font-light">
            Drag the handle left or right to compare fragmented brand execution against DigiHigh's executive studio architecture.
          </p>
        </div>

        <div
          ref={containerRef}
          onTouchMove={handleTouchMove}
          onPointerDown={() => setIsDragging(true)}
          className="relative h-[480px] sm:h-[520px] rounded-3xl border border-[#E4E4E7] overflow-hidden select-none cursor-ew-resize shadow-sm bg-white"
        >
          {/* Right Base Layer: WITHOUT DIRECTION */}
          <div className="absolute inset-0 w-full h-full bg-[#FAF9F6] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center pointer-events-none">
            <div className="hidden md:flex md:col-start-1 items-center justify-center">
              <WithoutDirectionIllustration />
            </div>

            <div className="space-y-4 md:col-start-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-stone-200 text-stone-700 border border-stone-300 inline-block">
                WITHOUT DIRECTION
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-stone-700 tracking-tight">
                Fragmented Brand & Slow Setup
              </h3>
              <p className="text-sm text-stone-600 font-light leading-relaxed">
                Disconnected social posts, generic templates, manual reporting, and unclear audience messaging.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <div className="px-3 py-1 rounded-md bg-white border border-stone-300 text-xs font-mono text-stone-700">
                  Generic Templates
                </div>
                <div className="px-3 py-1 rounded-md bg-white border border-stone-300 text-xs font-mono text-stone-700">
                  Scattered Posts
                </div>
                <div className="px-3 py-1 rounded-md bg-white border border-stone-300 text-xs font-mono text-stone-700">
                  Manual Reporting
                </div>
              </div>
            </div>
          </div>

          {/* Top Clipped Layer: DESIGNED BY DIGIHIGH */}
          <div
            className="absolute inset-0 w-full h-full bg-white p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center pointer-events-none border-r border-[#E85D3F]"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <div className="space-y-4 md:col-start-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 inline-block">
                DESIGNED BY DIGIHIGH
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#111111] tracking-tight">
                Cohesive, Fast & High-Conversion Ecosystem
              </h3>
              <p className="text-sm text-[#52525B] font-light leading-relaxed">
                Unified brand identity, modern Next.js web architecture, AI content workflows, and 24/7 IST support.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <div className="px-3 py-1 rounded-md bg-[#FAF9F6] border border-[#E4E4E7] text-xs font-mono text-[#111111]">
                  Next.js Web Stack
                </div>
                <div className="px-3 py-1 rounded-md bg-[#FAF9F6] border border-[#E4E4E7] text-xs font-mono text-[#111111]">
                  AI Content Workflows
                </div>
                <div className="px-3 py-1 rounded-md bg-[#FAF9F6] border border-[#E4E4E7] text-xs font-mono text-[#111111]">
                  24/7 IST Support
                </div>
              </div>
            </div>

            <div className="hidden md:block md:col-start-2 h-full">
              <EnergizedFounderIllustration />
            </div>
          </div>

          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#E85D3F] z-30 cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
          />

          <div
            className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-[#E85D3F] text-white font-bold text-xs px-3.5 py-2 rounded-md shadow-lg border border-white/20 whitespace-nowrap cursor-ew-resize z-40 pointer-events-none"
            style={{ left: `clamp(48px, ${sliderPosition}%, calc(100% - 48px))` }}
          >
            DRAG TO COMPARE
          </div>
        </div>
      </div>
    </section>
  );
}
