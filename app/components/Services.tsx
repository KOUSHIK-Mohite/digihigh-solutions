'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Share2, TrendingUp, Search, Cpu, Code2, ArrowRight, Sparkles } from 'lucide-react';

const services = [
  {
    title: 'Social Media Management',
    slug: 'social-media-management',
    description: 'Build and engage your audience across all major platforms with strategic content, community management, and viral storytelling.',
    icon: <Share2 className="w-8 h-8 text-[#E85D3F]" />,
    tag: 'Engagement & Scale',
  },
  {
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'Data-driven campaigns that maximize ROI through targeted advertising, high-conversion funnels, and performance marketing.',
    icon: <TrendingUp className="w-8 h-8 text-[#E85D3F]" />,
    tag: 'ROI Optimization',
  },
  {
    title: 'SEO & Keyword Optimization',
    slug: 'seo-keyword-optimization',
    description: 'Dominate search rankings with comprehensive SEO strategies, technical audits, and organic traffic engines.',
    icon: <Search className="w-8 h-8 text-[#E85D3F]" />,
    tag: 'SERP Dominance',
  },
  {
    title: 'AI-Powered Content Creation',
    slug: 'ai-content-creation',
    description: 'Leverage cutting-edge AI and human editorial brilliance to create compelling copy, visual assets, and immersive brand stories.',
    icon: <Cpu className="w-8 h-8 text-[#E85D3F]" />,
    tag: 'Next-Gen Content',
  },
  {
    title: 'Website Development',
    slug: 'website-development',
    description: 'Custom-built Next.js & WebGL websites crafted with blazing-edge performance, fluid animations, and flawless conversion paths.',
    icon: <Code2 className="w-8 h-8 text-[#E85D3F]" />,
    tag: 'Immersive Web',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] relative overflow-hidden">
      {/* Background Architectural Grid & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:36px_36px] opacity-[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#E85D3F]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#E4E4E7] shadow-sm text-xs font-mono uppercase tracking-widest text-[#111111]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E85D3F]" />
            <span>OUR CORE EXPERTISE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]"
          >
            Engineered for <span className="italic font-serif text-[#E85D3F] font-normal">Hypergrowth</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[#52525B] font-light"
          >
            Comprehensive digital solutions combining cutting-edge design, AI intelligence, and performance marketing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/services/${service.slug}`}
                className="h-full p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E4E4E7] hover:border-[#E85D3F]/50 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E85D3F]/5 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#FAF9F6] border border-[#E4E4E7] flex items-center justify-center group-hover:bg-[#E85D3F]/10 transition-colors duration-300">
                      {service.icon}
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E4E4E7] text-[#52525B]">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#111111] mb-3 group-hover:text-[#E85D3F] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#52525B] text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center text-sm font-bold text-[#111111] group-hover:text-[#E85D3F] transition-colors pt-4 border-t border-[#E4E4E7]/60">
                  <span>Explore Service</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
