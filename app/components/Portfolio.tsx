'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import TiltCard from './TiltCard';

const projects = [
  {
    category: 'E-Commerce',
    title: 'Online Retail Platform',
    description: 'Complete digital transformation including website redesign, SEO optimization, and social media strategy.',
  },
  {
    category: 'Healthcare',
    title: 'Medical Practice Website',
    description: 'Modern, accessible website with patient portal, appointment booking, and content management system.',
  },
  {
    category: 'Technology',
    title: 'SaaS Product Launch',
    description: 'Full digital marketing campaign including content creation, paid advertising, and conversion optimization.',
  },
  {
    category: 'Hospitality',
    title: 'Restaurant Chain Marketing',
    description: 'Social media management, local SEO, and influencer partnerships driving foot traffic and online orders.',
  },
  {
    category: 'Education',
    title: 'Online Learning Platform',
    description: 'Custom web application with video hosting, user management, and integrated payment processing.',
  },
  {
    category: 'Real Estate',
    title: 'Property Showcase Site',
    description: 'Interactive property listings with virtual tours, advanced search, and lead generation tools.',
  },
];

export default function Portfolio() {
  return (
    <section id="our-work" className="py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-24">
      <div id="portfolio" className="absolute top-0" />
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
            [ CAPABILITY SHOWCASE ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 text-[#111111]">
            Proven Track Record of <span className="italic font-serif text-[#E85D3F]">Impact</span>
          </h2>
          <p className="text-[#52525B] text-lg font-light mb-2">
            Explore sample high-performance project categories we excel at delivering
          </p>
          <p className="text-xs text-stone-400 italic">
            * Domain expertise categories across diverse industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <TiltCard key={index} className="w-full h-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white border border-[#E4E4E7] rounded-3xl p-8 hover:border-[#111111] transition-all duration-300 shadow-sm flex flex-col justify-between h-full cursor-pointer"
              >
                <div>
                  {/* Full-Canvas Modern Animated UI Stage */}
                  <div className="h-44 rounded-2xl bg-gradient-to-br from-[#FAF9F6] to-[#F3EFE6] border border-stone-200/80 mb-5 overflow-hidden relative flex items-center justify-center p-4">
                    {index === 0 && (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,63,0.12),transparent_70%)]" />
                        <motion.div
                          animate={{ y: [-4, 4, -4], rotate: [-1, 1, -1] }}
                          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                          className="w-48 bg-white border border-stone-200 rounded-2xl p-4 shadow-lg relative overflow-hidden"
                        >
                          <motion.div
                            animate={{ x: [-150, 200] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', repeatDelay: 1 }}
                            className="absolute inset-0 w-24 bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-12 pointer-events-none"
                          />
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-8 h-8 rounded-xl bg-[#E85D3F]/10 flex items-center justify-center text-[#E85D3F] font-bold text-sm">
                              🛍️
                            </div>
                            <div>
                              <div className="w-20 h-2 bg-stone-800 rounded-full mb-1" />
                              <div className="w-12 h-1.5 bg-stone-300 rounded-full" />
                            </div>
                          </div>
                          <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                            <span className="text-[10px] font-mono text-stone-500">Secure Checkout</span>
                            <motion.div
                              animate={{ scale: [1, 1.08, 1] }}
                              transition={{ repeat: Infinity, duration: 1.8 }}
                              className="px-2.5 py-1 bg-[#E85D3F] text-white rounded-lg text-[10px] font-mono font-bold shadow-sm"
                            >
                              Add to Bag
                            </motion.div>
                          </div>
                        </motion.div>
                        <motion.span
                          animate={{ y: [0, -25], opacity: [0, 1, 0] }}
                          transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                          className="absolute text-xs"
                        >
                          ✨
                        </motion.span>
                      </div>
                    )}

                    {index === 1 && (
                      <div className="relative w-full h-full flex flex-col items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.1),transparent_70%)]" />
                        <div className="absolute top-3 left-4 flex items-center space-x-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="w-2 h-2 rounded-full bg-[#0D9488]"
                          />
                          <span className="text-[10px] font-mono font-bold text-[#0D9488]">Live Telehealth Hub</span>
                        </div>
                        <div className="w-full h-16 flex items-center justify-center px-2">
                          <svg className="w-full h-12" viewBox="0 0 240 40" fill="none">
                            <motion.path
                              d="M 0 20 L 50 20 L 70 5 L 90 35 L 110 10 L 130 30 L 150 20 L 240 20"
                              stroke="#0D9488"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                            />
                          </svg>
                        </div>
                        <span className="text-[10px] font-mono text-stone-500 bg-white px-3 py-1 rounded-full border border-stone-200 shadow-sm">
                          Instant Appointment Ready &bull; Verified
                        </span>
                      </div>
                    )}

                    {index === 2 && (
                      <div className="relative w-full h-full flex items-center justify-center perspective-500">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.1),transparent_70%)]" />
                        <div className="relative w-44 h-28 flex flex-col justify-between">
                          <motion.div
                            animate={{ y: [-2, 2, -2] }}
                            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                            className="h-7 bg-white border border-stone-200 rounded-xl shadow-sm px-3 flex items-center justify-between text-[10px] font-mono font-bold text-[#111111]"
                          >
                            <span>UI Engine</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          </motion.div>
                          <motion.div
                            animate={{ y: [2, -2, 2] }}
                            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                            className="h-7 bg-gradient-to-r from-amber-500 to-[#E85D3F] rounded-xl shadow-md px-3 flex items-center justify-between text-[10px] font-mono font-bold text-white mx-2"
                          >
                            <span>Cloud Sync</span>
                            <span>⚡ Active</span>
                          </motion.div>
                          <motion.div
                            animate={{ y: [-1, 3, -1] }}
                            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                            className="h-7 bg-white border border-stone-200 rounded-xl shadow-sm px-3 flex items-center justify-between text-[10px] font-mono font-bold text-[#111111]"
                          >
                            <span>Growth Analytics</span>
                            <span className="text-[#E85D3F]">&rarr;</span>
                          </motion.div>
                        </div>
                      </div>
                    )}

                    {index === 3 && (
                      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,63,0.15),transparent_70%)]" />
                        <div className="w-36 h-36 bg-white border border-stone-200 rounded-2xl shadow-md p-3 relative flex flex-col items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-[#E85D3F]/10 flex items-center justify-center text-xl mb-2">
                            🍷
                          </div>
                          <span className="text-xs font-bold text-[#111111]">Culinary Spotlight</span>
                          <span className="text-[9px] font-mono text-stone-500">Live Campaign Stream</span>

                          <motion.div
                            animate={{ y: [0, -35], opacity: [0, 1, 0], x: [-10, 10] }}
                            transition={{ repeat: Infinity, duration: 2.2 }}
                            className="absolute bottom-6 left-2 px-2 py-0.5 bg-rose-50 border border-rose-200 rounded-full text-[9px] text-rose-600 font-bold"
                          >
                            ❤️ Love
                          </motion.div>
                          <motion.div
                            animate={{ y: [0, -40], opacity: [0, 1, 0], x: [10, -5] }}
                            transition={{ repeat: Infinity, duration: 2.8, delay: 0.8 }}
                            className="absolute bottom-6 right-2 px-2 py-0.5 bg-amber-50 border border-amber-200 rounded-full text-[9px] text-amber-600 font-bold"
                          >
                            🔥 Viral
                          </motion.div>
                        </div>
                      </div>
                    )}

                    {index === 4 && (
                      <div className="relative w-full h-full flex flex-col items-center justify-center px-4">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.1),transparent_70%)]" />
                        <span className="text-[10px] font-mono font-bold text-stone-600 mb-4">Interactive Curriculum Mastery</span>
                        <div className="w-full flex items-center justify-between relative max-w-xs">
                          <div className="absolute top-1/2 left-0 right-0 h-1 bg-stone-200 -translate-y-1/2 z-0" />
                          <motion.div
                            animate={{ width: ['0%', '100%', '100%'] }}
                            transition={{ repeat: Infinity, duration: 3 }}
                            className="absolute top-1/2 left-0 h-1 bg-[#0D9488] -translate-y-1/2 z-0"
                          />

                          {[1, 2, 3, 4].map((node) => (
                            <motion.div
                              key={node}
                              animate={{ scale: [1, 1.15, 1] }}
                              transition={{ repeat: Infinity, duration: 1.5, delay: node * 0.3 }}
                              className="w-8 h-8 rounded-full bg-white border-2 border-[#0D9488] shadow-md flex items-center justify-center text-xs font-mono font-bold text-[#0D9488] relative z-10"
                            >
                              ✓
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {index === 5 && (
                      <div className="relative w-full h-full flex flex-col items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,63,0.1),transparent_70%)]" />
                        <div className="relative flex flex-col items-center">
                          <motion.div
                            animate={{ y: [-8, 0, -8] }}
                            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                            className="text-2xl mb-1 filter drop-shadow-md"
                          >
                            📍
                          </motion.div>
                          <div className="w-16 h-1 bg-stone-300 rounded-full animate-pulse" />
                        </div>
                        <div className="mt-4 px-3 py-1.5 bg-white border border-stone-200 rounded-xl shadow-sm flex items-center space-x-2">
                          <span className="w-2 h-2 rounded-full bg-[#E85D3F] animate-ping" />
                          <span className="text-[10px] font-mono font-bold text-[#111111]">360° Immersive Virtual Tour</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full bg-[#FAF9F6] text-[#E85D3F] border border-[#E4E4E7] mb-4">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-[#111111] mb-3 group-hover:text-[#E85D3F] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#52525B] text-sm leading-relaxed font-light mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between text-xs font-mono font-bold text-[#111111]">
                  <Link href="/contact" className="hover:text-[#E85D3F] transition-colors flex items-center space-x-1">
                    <span>Discuss Similar Project</span>
                    <span className="text-[#E85D3F]">&rarr;</span>
                  </Link>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
