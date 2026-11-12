'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero3DScene() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power3.out', delay: 0.2 }
      );
    }
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#FAF9F6]">
      {/* Fine architectural dot grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:36px_36px] opacity-[0.05] pointer-events-none" />

      {/* Soft warm-coral ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#E85D3F]/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Floating Editorial Agency Preview Cards */}
      <div ref={cardsRef} className="absolute inset-0 max-w-7xl mx-auto px-4 hidden lg:block pointer-events-none">
        {/* Top Left Card - Social Media Campaign */}
        <div className="absolute top-28 left-8 w-72 bg-white/90 backdrop-blur-xl border border-[#E4E4E7] rounded-2xl p-4 shadow-sm animate-float">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 rounded-xl bg-[#FAF9F6] text-[#E85D3F] flex items-center justify-center font-bold text-xs font-mono border border-[#E4E4E7]">
              01
            </div>
            <div>
              <p className="text-xs font-bold text-[#111111]">Social Media Growth</p>
              <p className="text-[10px] text-[#52525B]">Instagram & LinkedIn Scale</p>
            </div>
          </div>
          <div className="w-full bg-[#FAF9F6] h-2 rounded-full overflow-hidden border border-[#E4E4E7]">
            <div className="bg-[#E85D3F] h-full w-[88%]" />
          </div>
          <div className="flex justify-between items-center mt-2 text-[10px] font-mono text-[#52525B]">
            <span>Engagement Rate</span>
            <span className="text-[#E85D3F] font-bold">+310%</span>
          </div>
        </div>

        {/* Top Right Card - SEO Dominance */}
        <div className="absolute top-36 right-8 w-72 bg-white/90 backdrop-blur-xl border border-[#E4E4E7] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 rounded-xl bg-[#FAF9F6] text-[#E85D3F] flex items-center justify-center font-bold text-xs font-mono border border-[#E4E4E7]">
              02
            </div>
            <div>
              <p className="text-xs font-bold text-[#111111]">SEO Keyword Ranking</p>
              <p className="text-[10px] text-[#52525B]">Organic Traffic Engine</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs font-semibold text-[#111111] bg-[#FAF9F6] p-2 rounded-xl border border-[#E4E4E7]">
            <span>Top 3 SERP Positions</span>
            <span className="text-[#E85D3F] font-mono font-bold">58 Keywords</span>
          </div>
        </div>

        {/* Bottom Right Card - Web Architecture */}
        <div className="absolute bottom-16 right-12 w-80 bg-white/90 backdrop-blur-xl border border-[#E4E4E7] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 rounded-xl bg-[#FAF9F6] text-[#E85D3F] flex items-center justify-center font-bold text-xs font-mono border border-[#E4E4E7]">
              03
            </div>
            <div>
              <p className="text-xs font-bold text-[#111111]">Next.js Web Architecture</p>
              <p className="text-[10px] text-[#52525B]">Lightning Fast Performance</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
            <div className="bg-[#FAF9F6] p-1.5 rounded-lg border border-[#E4E4E7]">
              <p className="text-zinc-400">Speed</p>
              <p className="font-bold text-[#E85D3F]">100/100</p>
            </div>
            <div className="bg-[#FAF9F6] p-1.5 rounded-lg border border-[#E4E4E7]">
              <p className="text-zinc-400">SEO</p>
              <p className="font-bold text-[#E85D3F]">100%</p>
            </div>
            <div className="bg-[#FAF9F6] p-1.5 rounded-lg border border-[#E4E4E7]">
              <p className="text-zinc-400">Uptime</p>
              <p className="font-bold text-[#E85D3F]">99.9%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
