'use client';

import { motion } from 'framer-motion';

const studioPromises = [
  {
    number: '01',
    title: 'Direct Founder Collaboration',
    desc: 'Work directly with expert strategists and engineers—no account managers or middlemen slowing down momentum.',
    badge: 'Unfiltered Agility',
  },
  {
    number: '02',
    title: 'Transparent Campaign Reporting',
    desc: 'Real-time dashboards and honest, metric-driven insights so you always know where every rupee and hour goes.',
    badge: 'Absolute Clarity',
  },
  {
    number: '03',
    title: '24/7 IST Dedicated Support',
    desc: 'Round-the-clock availability and prompt execution tailored for ambitious domestic and global enterprises.',
    badge: 'Always-On Impact',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20">
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-[11px] font-semibold tracking-wider uppercase text-[#E85D3F] whitespace-nowrap shadow-xs mb-3">
            Human-First Philosophy
          </span>
          <h2 className="text-[clamp(2.25rem,5vw,4.5rem)] font-black tracking-tight mb-8 leading-[1.08] text-[#111111]">
            Great digital work starts with{' '}
            <span className="italic font-serif text-[#E85D3F]">
              empathy
            </span>
            .
          </h2>
          <p className="text-lg sm:text-xl text-[#52525B] leading-relaxed font-light">
            We don’t just write code or run ad campaigns. We partner deeply with founders to understand the human heartbeat behind every venture, translating complex visions into magnetic digital realities.
          </p>
        </div>

        {/* Authentic DigiHigh Studio Promise Card Deck */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {studioPromises.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white border border-[#E4E4E7] rounded-3xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden group cursor-pointer hover:border-[#E85D3F] transition-colors duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#E85D3F]/10 to-transparent rounded-full filter blur-2xl pointer-events-none" />

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E4E4E7] text-[#E85D3F]">
                    {item.badge}
                  </span>
                  <span className="text-xl font-mono font-black text-stone-300 group-hover:text-[#E85D3F] transition-colors">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#111111] mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[#52525B] text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E4E4E7] flex items-center justify-between text-xs font-mono font-bold text-[#111111]">
                <span>DIGIHIGH PROMISE</span>
                <span className="text-[#E85D3F] group-hover:translate-x-1 transition-transform">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
