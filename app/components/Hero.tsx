'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import HeroMarketingBackdrop from './HeroMarketingBackdrop';

const heroServices = [
  {
    number: '01',
    slug: 'social-media-management',
    title: 'Social Media Management',
    desc: 'Communities, growth & engaging campaigns',
  },
  {
    number: '02',
    slug: 'digital-marketing',
    title: 'Digital Marketing & Ads',
    desc: 'Performance marketing & high-ROI paid ads',
  },
  {
    number: '03',
    slug: 'seo-keyword-optimization',
    title: 'SEO & Keyword Optimization',
    desc: 'Organic search rankings & technical audits',
  },
  {
    number: '04',
    slug: 'ai-content-creation',
    title: 'AI-Powered Content Creation',
    desc: 'Generative AI workflows & visual media',
  },
  {
    number: '05',
    slug: 'website-development',
    title: 'Website Development',
    desc: 'Lightning-fast, conversion-optimized Next.js apps',
  },
];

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
        rightColRef.current.children,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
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

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        {/* Left Column */}
        <div ref={leftColRef} className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E4E4E7] shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E85D3F] animate-pulse" />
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
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <span>START YOUR PROJECT &rarr;</span>
              </Link>
            </motion.div>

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

        {/* Right Column: All 5 Clickable Services Stack */}
        <div ref={rightColRef} className="lg:col-span-5 space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold mb-2">
            [ EXPLORE OUR 5 CORE PILLARS ]
          </p>
          {heroServices.map((service) => (
            <motion.div
              key={service.slug}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href={`/services/${service.slug}`}
                className="group block bg-white/95 backdrop-blur-md border border-[#E4E4E7] rounded-2xl p-4 shadow-sm hover:border-[#111111] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3.5">
                    <span className="w-9 h-9 rounded-xl bg-[#FAF9F6] text-[#E85D3F] flex items-center justify-center font-bold font-mono text-xs border border-[#E4E4E7] group-hover:bg-[#111111] group-hover:text-white transition-colors">
                      {service.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#E85D3F] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[11px] text-[#52525B] font-light mt-0.5">{service.desc}</p>
                    </div>
                  </div>
                  <span className="text-slate-400 group-hover:text-[#E85D3F] group-hover:translate-x-1 transition-all text-sm font-mono font-bold pr-1">
                    &rarr;
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
