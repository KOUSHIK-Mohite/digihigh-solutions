'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  description: string;
  deliverables: string[];
}

const services: ServiceItem[] = [
  {
    number: '01',
    slug: 'social-media-management',
    title: 'SOCIAL MEDIA MANAGEMENT',
    description: 'Build thriving brand communities and drive high-engagement campaigns across Instagram, LinkedIn, and Twitter.',
    deliverables: ['Content Strategy', 'Community Growth', 'Analytics & Reports'],
  },
  {
    number: '02',
    slug: 'digital-marketing',
    title: 'DIGITAL MARKETING & ADS',
    description: 'Scale revenue with data-driven performance marketing, high-ROI paid ads, and holistic multi-channel funnels.',
    deliverables: ['PPC & Meta Ads', 'Conversion Optimization', 'Retargeting Funnels'],
  },
  {
    number: '03',
    slug: 'seo-keyword-optimization',
    title: 'SEO & KEYWORD OPTIMIZATION',
    description: 'Dominate search rankings and capture organic high-intent traffic with technical SEO and authoritative content architecture.',
    deliverables: ['Technical Audit', 'Keyword Dominance', 'Backlink Building'],
  },
  {
    number: '04',
    slug: 'ai-content-creation',
    title: 'AI-POWERED CONTENT CREATION',
    description: 'Supercharge your brand voice with bleeding-edge generative AI workflows, copywriting, and dynamic visual media.',
    deliverables: ['Generative Copy', 'Visual Asset Scaling', 'Personalized Messaging'],
  },
  {
    number: '05',
    slug: 'website-development',
    title: 'WEBSITE DEVELOPMENT',
    description: 'Architect lightning-fast, conversion-optimized, and visually stunning web experiences built for modern enterprises.',
    deliverables: ['Next.js / React', 'Immersive UI/UX', 'Blazing Performance'],
  },
];

export default function ServicesArc() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = listRef.current?.children;
    if (!items) return;

    gsap.fromTo(
      items,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
              [ OUR CAPABILITIES ]
            </span>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]">
              Everything your brand needs to <span className="italic font-serif text-[#E85D3F]">move</span>.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center text-sm font-bold text-[#111111] hover:text-[#E85D3F] transition-colors group pb-2 font-mono"
          >
            <span>VIEW ALL SERVICES</span>
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Oversized Editorial Services Index List */}
        <div ref={listRef} className="space-y-6">
          {services.map((service) => (
            <motion.div
              key={service.slug}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-10 shadow-sm hover:border-[#111111] transition-all duration-300 hover:shadow-md"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div className="flex items-start space-x-6 max-w-3xl">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-[#E85D3F] mt-1">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-[#111111] mb-3 group-hover:text-[#E85D3F] transition-colors tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-[#52525B] text-base leading-relaxed font-light mb-6">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((item, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-[#FAF9F6] text-[#52525B] border border-[#E4E4E7]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 w-full lg:w-auto flex justify-end">
                  <Link
                    href={`/services/${service.slug}`}
                    className="w-full lg:w-auto inline-flex items-center justify-center px-7 py-4 text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-sm transition-all duration-300"
                  >
                    <span>EXPLORE SERVICE &rarr;</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
