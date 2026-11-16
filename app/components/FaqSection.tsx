'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What are DigiHigh's 5 core digital growth pillars?",
    answer: "Our five core pillars are Social Media Management, Digital Marketing & Ads, SEO & Keyword Optimization, AI-Powered Content Creation, and Website Development. Each pillar is engineered to seamlessly integrate and drive maximum brand momentum.",
  },
  {
    question: "How are custom digital marketing strategies tailored to our brand?",
    answer: "We begin with a thorough brand discovery and audit of your current digital footprint and audience. From there, we construct a bespoke roadmap tailored specifically to your industry, revenue goals, and target demographics.",
  },
  {
    question: "Can we combine custom website development with ongoing social media & ads?",
    answer: "Absolutely. In fact, many of our clients partner with us for high-performance Next.js website development coupled with ongoing performance marketing and social media management for a cohesive, high-converting digital presence.",
  },
  {
    question: "How does DigiHigh's 24/7 IST support operate for clients?",
    answer: "Our dedicated team operates around the clock in Indian Standard Time (IST) to ensure your campaigns are monitored, questions are answered instantly, and your brand never misses an engagement opportunity.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7] scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#E4E4E7] text-xs font-semibold tracking-wider uppercase text-[#E85D3F] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E85D3F]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#111111]">
            Everything you need to <span className="italic font-serif text-[#E85D3F]">know</span>.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-[#E4E4E7] rounded-3xl overflow-hidden shadow-sm transition-colors duration-200 hover:border-[#111111]"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 sm:p-8 flex justify-between items-center focus:outline-none cursor-pointer"
                >
                  <span className="text-lg sm:text-xl font-bold text-[#111111] pr-4">
                    {faq.question}
                  </span>
                  <span className={`w-8 h-8 rounded-md bg-[#FAF9F6] border border-[#E4E4E7] flex items-center justify-center font-mono text-[#E85D3F] font-bold transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-45 bg-[#111111] text-white' : ''}`}>
                    +
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 sm:px-8 pb-8 pt-2 text-[#52525B] text-base leading-relaxed font-light border-t border-[#E4E4E7]/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
