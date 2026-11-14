'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import HeroMarketingBackdrop from './HeroMarketingBackdrop';
import Hero3DPhone from './Hero3DPhone';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (leftColRef.current && rightColRef.current) {
      gsap.fromTo(
        leftColRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, stagger: 0.1, ease: 'power3.out' }
      );
      gsap.fromTo(
        rightColRef.current,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );
    }
  }, []);

  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#services';
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[calc(100vh-80px)] w-full max-w-full overflow-x-hidden flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 text-[#111111]"
    >
      <HeroMarketingBackdrop />

      {/* Subtle Gen-Z Film-Grain Texture Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#111111_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-[0.035] pointer-events-none z-1" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left Column: Bold Editorial Copy (lg:col-span-6) */}
        <div ref={leftColRef} className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E4E4E7] shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E85D3F] md:animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#111111] font-bold">
              CREATIVE DIGITAL MARKETING & WEB STUDIO &mdash; BENGALURU
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-[#111111]">
            BRANDS IN MOTION.{' '}
            <span className="block italic font-serif text-[#E85D3F] font-normal text-4xl sm:text-6xl mt-2">
              Built to Connect & Grow.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#52525B] max-w-2xl leading-relaxed font-light">
            Strategic social media management, targeted digital marketing, SEO optimization, AI-powered content creation, and custom websites crafted to stay with people.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <MagneticButton className="w-full sm:w-auto">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
                >
                  <span>START YOUR PROJECT &rarr;</span>
                </Link>
              </motion.div>
            </MagneticButton>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#services"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-[#111111] bg-white/90 backdrop-blur-md hover:bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl shadow-sm transition-all duration-300 cursor-pointer w-full sm:w-auto"
              >
                EXPLORE SERVICES &darr;
              </a>
            </motion.div>
          </div>

          {/* Bottom 3-Column Authentic Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#E4E4E7]/80">
            <div className="flex items-center space-x-2.5 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#E4E4E7] text-xs font-mono text-[#52525B] font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#E85D3F]" />
              <span>Tailored Brand Strategy</span>
            </div>
            <div className="flex items-center space-x-2.5 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#E4E4E7] text-xs font-mono text-[#52525B] font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#E85D3F]" />
              <span>Transparent Reporting</span>
            </div>
            <div className="flex items-center space-x-2.5 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-[#E4E4E7] text-xs font-mono text-[#52525B] font-semibold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#E85D3F]" />
              <span>24/7 IST Support</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Smartphone & Social Burst Stage (lg:col-span-6) */}
        <div ref={rightColRef} className="lg:col-span-6">
          <Hero3DPhone />
        </div>
      </div>
    </section>
  );
}
