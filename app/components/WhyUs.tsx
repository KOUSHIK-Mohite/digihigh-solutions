'use client';

import { motion } from 'framer-motion';

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full space-y-24">
        {/* The Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold">
              [ THE STORY ]
            </span>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-[#111111]">
              Shaping brands from the inside out.
            </h2>
          </div>
          <motion.div
            whileHover={{ y: -4 }}
            className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm transition-all duration-300"
          >
            <p className="text-lg sm:text-xl text-[#52525B] leading-relaxed font-light mb-6">
              We shape brands from the inside out — strategy, content, and digital experiences that move people. Honest conversations, sharp thinking, and campaigns built for real growth.
            </p>
            <p className="text-base text-[#52525B] leading-relaxed font-light">
              Based in Bengaluru and operating globally with 24/7 IST support, we partner with ambitious founders and enterprises to deliver uncompromising digital excellence.
            </p>
          </motion.div>
        </motion.div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl flex items-center justify-center text-[#E85D3F] font-mono font-bold mb-6">
                01
              </div>
              <h3 className="text-2xl font-black text-[#111111] mb-4">Our Mission</h3>
              <p className="text-[#52525B] text-base leading-relaxed font-light">
                To empower businesses with magnetic digital marketing, bleeding-edge generative workflows, and lightning-fast web engineering that convert attention into enduring brand loyalty.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-[#FAF9F6] border border-[#E4E4E7] rounded-2xl flex items-center justify-center text-[#E85D3F] font-mono font-bold mb-6">
                02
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
