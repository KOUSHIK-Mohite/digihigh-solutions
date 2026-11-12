'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const [completed, setCompleted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('digihigh_preloader_shown');
    if (hasShown) {
      setCompleted(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('digihigh_preloader_shown', 'true');
        setCompleted(true);
      },
    });

    const obj = { val: 0 };

    tl.to(obj, {
      val: 100,
      duration: 1.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = `${Math.round(obj.val)}%`;
        }
        if (barRef.current) {
          barRef.current.style.width = `${obj.val}%`;
        }
      },
    })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut',
      });

    return () => {
      tl.kill();
    };
  }, []);

  if (completed) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#FAF7F2] text-[#18181B] flex flex-col justify-between p-8 md:p-16 select-none"
    >
      <div className="flex justify-between items-center text-xs tracking-widest text-stone-500 uppercase font-mono">
        <span>DigiHigh Creative Studio</span>
        <span>Est. 2026</span>
      </div>

      <div className="my-auto max-w-4xl mx-auto w-full text-center">
        <p className="text-xs md:text-sm uppercase tracking-widest text-[#FF5722] mb-4 font-mono font-semibold">
          [ Creative Marketing & Technology Studio ]
        </p>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-[#18181B]">
          DIGIHIGH SOLUTIONS
        </h1>

        <div className="mt-8 max-w-md mx-auto w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
          <div ref={barRef} className="bg-[#FF5722] h-full w-0" />
        </div>
      </div>

      <div className="flex justify-between items-end text-sm md:text-base font-mono text-stone-600">
        <span className="text-stone-400">Loading Sunlit Showroom</span>
        <span ref={counterRef} className="text-2xl md:text-4xl font-bold tracking-tighter text-[#18181B]">0%</span>
      </div>
    </div>
  );
}
