'use client';

import { motion } from 'framer-motion';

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
    <section id="our-work" className="py-32 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] text-[#0F172A] relative w-full max-w-full overflow-hidden border-t border-slate-200 scroll-mt-24">
      <div id="portfolio" className="absolute top-0" />
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-xs uppercase tracking-widest text-[#2563EB] font-mono mb-3 block font-bold">
            [ FEATURED CASE STUDIES ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 text-[#0F172A]">
            Proven Track Record of <span className="italic font-serif text-[#2563EB]">Impact</span>
          </h2>
          <p className="text-slate-600 text-lg font-light mb-2">
            Explore sample high-performance project categories we excel at delivering
          </p>
          <p className="text-xs text-slate-400 italic">
            * Domain expertise categories across diverse industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-white/95 backdrop-blur-md border border-slate-200 rounded-3xl p-8 hover:border-slate-400 transition-all duration-300 shadow-sm flex flex-col justify-between cursor-pointer"
            >
              <div>
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full bg-blue-50 text-[#2563EB] border border-blue-100 mb-6">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
