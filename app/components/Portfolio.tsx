'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface IndustryProject {
  id: string;
  category: string;
  title: string;
  description: string;
  deliverables: string[];
}

const industries: IndustryProject[] = [
  {
    id: 'ecommerce',
    category: 'E-Commerce',
    title: 'Online Retail Platform',
    description: 'Complete digital transformation including website redesign, SEO optimization, and social media strategy for high-conversion retail ecosystems.',
    deliverables: ['Next.js Storefront', 'Conversion Funnels', 'Performance SEO'],
  },
  {
    id: 'healthcare',
    category: 'Healthcare',
    title: 'Medical Practice Website',
    description: 'Modern, accessible medical website featuring secure patient portals, instant appointment booking UI, and HIPAA-ready architecture.',
    deliverables: ['Patient Portal', 'Secure Booking UI', 'HIPAA-Ready UX'],
  },
  {
    id: 'technology',
    category: 'Technology',
    title: 'SaaS Product Launch',
    description: 'Full digital marketing campaign including high-impact content creation, paid advertising, and cloud-synced SaaS workspace UI.',
    deliverables: ['Product Workspace', 'Cloud Sync UI', 'Growth Analytics'],
  },
  {
    id: 'hospitality',
    category: 'Hospitality',
    title: 'Restaurant Chain Marketing',
    description: 'Social media management, local SEO, and influencer partnerships driving foot traffic, viral social reels, and online food orders.',
    deliverables: ['Social Reel Campaigns', 'Local SEO Grid', 'Table Reservation'],
  },
  {
    id: 'education',
    category: 'Education',
    title: 'Online Learning Platform',
    description: 'Custom web application with video hosting, interactive curriculum modules, student progress tracking, and integrated payments.',
    deliverables: ['Module Player', 'Progress Tracker', 'Student Dashboard'],
  },
  {
    id: 'realestate',
    category: 'Real Estate',
    title: 'Property Showcase Site',
    description: 'Interactive property listings with 3D virtual tours, architectural galleries, advanced search filters, and instant lead generation tools.',
    deliverables: ['3D Exterior View', 'Interior Suites', 'Interactive Map'],
  },
];

export default function Portfolio() {
  const [activeId, setActiveId] = useState('ecommerce');

  // Interactive states
  const [selectedSwatch, setSelectedSwatch] = useState<'Coral' | 'Obsidian' | 'Sand'>('Coral');
  const [addedToBag, setAddedToBag] = useState(false);

  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM');
  const [slotReserved, setSlotReserved] = useState(false);

  const [saasStep, setSaasStep] = useState<number>(1);

  const [tableReserved, setTableReserved] = useState(false);

  const [activeModule, setActiveModule] = useState<number>(1);

  const [realEstateMode, setRealEstateMode] = useState<'Exterior' | 'Suite' | 'Location'>('Exterior');

  const activeProject = industries.find((p) => p.id === activeId) || industries[0];

  return (
    <section id="our-work" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20">
      <div id="portfolio" className="absolute top-0" />
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-8 md:mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-[11px] font-semibold tracking-wider uppercase text-[#E85D3F] whitespace-nowrap shadow-xs mb-3">
            Capability Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-2.5 text-[#111111]">
            Proven Track Record of <span className="italic font-serif text-[#E85D3F]">Impact</span>
          </h2>
          <p className="text-[#52525B] text-base font-light mb-1">
            Explore sample high-performance project categories we excel at delivering
          </p>
          <p className="text-xs text-stone-400 italic">
            * Domain expertise categories across diverse industries
          </p>
        </motion.div>

        {/* Compact Horizontal Industry Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {industries.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                  isActive
                    ? 'bg-[#111111] text-white shadow-md scale-105'
                    : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400 shadow-xs'
                }`}
              >
                {isActive && <span className="w-2 h-2 rounded-full bg-[#E85D3F]" />}
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Showcase Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Active Project Details (lg:col-span-5) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-lg flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FAF9F6] text-[#E85D3F] border border-stone-200 mb-3">
                    ✦ {activeProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#111111] mb-3 tracking-tight">
                    {activeProject.title}
                  </h3>
                  <p className="text-[#52525B] text-sm leading-relaxed font-light">
                    {activeProject.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-stone-400 font-bold block">
                    Core Deliverables
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.deliverables.map((del, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono font-medium px-3 py-1 rounded-xl bg-[#FAF9F6] text-stone-700 border border-stone-200"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t border-stone-100 mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center w-full px-6 py-3.5 text-xs font-mono font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-2xl shadow-sm transition-all duration-300 group"
              >
                <span>Discuss Similar Project</span>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Dual-Device Spatial Studio Showcase (lg:col-span-7) */}
          <div className="lg:col-span-7 relative rounded-3xl bg-gradient-to-br from-[#F4EFE6] via-[#FAF9F6] to-[#EDE5D6] border border-stone-200/90 p-6 sm:p-8 overflow-hidden flex items-center justify-center min-h-[360px]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,63,0.06),transparent_70%)] pointer-events-none" />

            <AnimatePresence mode="wait">
              {/* 01 E-COMMERCE */}
              {activeId === 'ecommerce' && (
                <motion.div
                  key="ecommerce-preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full relative flex items-center justify-center"
                >
                  {/* Desktop Studio Card */}
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-stone-500">STOREFRONT ENGINE</span>
                      <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Live Preview
                      </span>
                    </div>

                    <div className={`w-full h-28 rounded-xl mb-3 flex items-center justify-center transition-colors duration-300 shadow-inner ${
                      selectedSwatch === 'Coral' ? 'bg-gradient-to-tr from-[#E85D3F] to-amber-500' :
                      selectedSwatch === 'Obsidian' ? 'bg-gradient-to-tr from-[#111111] to-stone-800' :
                      'bg-gradient-to-tr from-[#D1C7BD] to-[#F4EFE6]'
                    }`}>
                      <span className="text-white font-black text-base tracking-wider drop-shadow-md">
                        {selectedSwatch} Studio Bag
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono font-bold text-stone-700">Finish:</span>
                      <div className="flex space-x-1.5">
                        {(['Coral', 'Obsidian', 'Sand'] as const).map((s) => (
                          <button
                            key={s}
                            onClick={() => { setSelectedSwatch(s); setAddedToBag(false); }}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer transition-all ${
                              selectedSwatch === s
                                ? 'bg-[#E85D3F] text-white shadow-xs'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setAddedToBag(true)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs font-mono transition-all cursor-pointer shadow-sm ${
                        addedToBag ? 'bg-emerald-600 text-white' : 'bg-[#111111] hover:bg-[#E85D3F] text-white'
                      }`}
                    >
                      {addedToBag ? '✓ Added to Bag Successfully!' : 'Add to Bag'}
                    </button>
                  </div>

                  {/* Overlapping Floating Mobile Companion Frame */}
                  <motion.div
                    animate={{ y: [-4, 4, -4] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                    className="absolute -bottom-6 -right-2 sm:-right-4 w-36 bg-stone-900 border-2 border-stone-700 rounded-2xl p-3 shadow-2xl text-white hidden sm:block"
                  >
                    <div className="w-8 h-1 bg-stone-700 rounded-full mx-auto mb-2" />
                    <span className="text-[9px] font-mono text-amber-400 font-bold block mb-1">MOBILE APP</span>
                    <div className="w-full h-16 bg-gradient-to-tr from-[#E85D3F] to-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-inner">
                      Checkout
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* 02 HEALTHCARE */}
              {activeId === 'healthcare' && (
                <motion.div
                  key="healthcare-preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#0D9488]">TELEHEALTH HUB</span>
                      <span className="text-[10px] font-mono text-[#0D9488] font-bold bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                        Active Pulse
                      </span>
                    </div>

                    <div className="w-full h-12 bg-[#090D16] rounded-xl mb-3 flex items-center justify-center px-3 overflow-hidden border border-stone-800">
                      <svg className="w-full h-8" viewBox="0 0 240 40" fill="none">
                        <motion.path
                          d="M 0 20 L 50 20 L 70 4 L 90 36 L 110 12 L 130 28 L 150 20 L 240 20"
                          stroke="#0D9488"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        />
                      </svg>
                    </div>

                    <div className="space-y-1.5 mb-3">
                      <span className="text-[10px] font-mono font-bold text-stone-700 block">Select Slot:</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['10:30 AM', '02:00 PM', '05:15 PM']).map((slot) => (
                          <button
                            key={slot}
                            onClick={() => { setSelectedSlot(slot); setSlotReserved(false); }}
                            className={`py-1.5 rounded-lg text-[10px] font-mono font-bold cursor-pointer transition-all border ${
                              selectedSlot === slot
                                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#0D9488]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setSlotReserved(true)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs font-mono transition-all cursor-pointer shadow-sm ${
                        slotReserved ? 'bg-emerald-600 text-white' : 'bg-[#111111] hover:bg-[#0D9488] text-white'
                      }`}
                    >
                      {slotReserved ? `✓ Slot ${selectedSlot} Reserved!` : 'Confirm Appointment'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* 03 TECHNOLOGY */}
              {activeId === 'technology' && (
                <motion.div
                  key="technology-preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#E85D3F]">SAAS PIPELINE WORKSPACE</span>
                      <div className="flex space-x-1">
                        {[1, 2, 3].map((step) => (
                          <button
                            key={step}
                            onClick={() => setSaasStep(step)}
                            className={`px-2 py-0.5 rounded-lg text-[9px] font-mono font-bold cursor-pointer transition-all ${
                              saasStep === step ? 'bg-[#E85D3F] text-white' : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            Step {step}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="w-full h-28 bg-stone-900 rounded-xl p-4 flex flex-col justify-between text-white mb-3 border border-stone-800">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-amber-400 font-bold">NODE PIPELINE ACTIVE</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <div className="font-mono text-xs text-stone-300">
                        &gt; Executing Stage {saasStep}: Cloud AI Sync & Next.js Build
                      </div>
                    </div>

                    <div className="w-full py-2.5 bg-[#111111] text-white rounded-xl font-mono text-xs font-bold text-center">
                      ⚡ Automated Workflow Synchronized
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 04 HOSPITALITY */}
              {activeId === 'hospitality' && (
                <motion.div
                  key="hospitality-preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xl relative">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-rose-600">CULINARY CAMPAIGN HUB</span>
                      <span className="text-[10px] font-mono text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                        Viral Feed
                      </span>
                    </div>

                    <div className="w-full h-28 bg-gradient-to-br from-rose-50 to-amber-50 rounded-xl p-4 flex flex-col items-center justify-center text-center mb-3 border border-rose-200">
                      <span className="text-2xl mb-1">🍷</span>
                      <h4 className="font-bold text-sm text-[#111111]">Chef's Table Experience</h4>
                      <p className="text-[11px] text-stone-600">Engagement & Local SEO Grid</p>
                    </div>

                    <button
                      onClick={() => setTableReserved(true)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs font-mono transition-all cursor-pointer shadow-sm ${
                        tableReserved ? 'bg-emerald-600 text-white' : 'bg-rose-600 hover:bg-rose-700 text-white'
                      }`}
                    >
                      {tableReserved ? '✓ Table Reserved Successfully!' : 'Reserve Table Online'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* 05 EDUCATION */}
              {activeId === 'education' && (
                <motion.div
                  key="education-preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#0D9488]">ACADEMY MODULES</span>
                      <span className="text-[10px] font-mono text-stone-500 font-bold">
                        Module {activeModule} of 3
                      </span>
                    </div>

                    <div className="space-y-2 mb-3">
                      {[1, 2, 3].map((mod) => (
                        <div
                          key={mod}
                          onClick={() => setActiveModule(mod)}
                          className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                            activeModule === mod
                              ? 'bg-teal-50 border-teal-300 text-teal-900 font-bold shadow-xs'
                              : 'bg-stone-50 border-stone-200 text-stone-700'
                          }`}
                        >
                          <span className="text-xs font-mono">Module 0{mod}: Mastery Track</span>
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${activeModule === mod ? 'bg-teal-600 text-white' : 'bg-stone-200 text-stone-400'}`}>
                            {activeModule === mod ? '✓' : ''}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#0D9488] h-full transition-all duration-300"
                        style={{ width: `${(activeModule / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 06 REAL ESTATE */}
              {activeId === 'realestate' && (
                <motion.div
                  key="realestate-preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#E85D3F]">PROPERTY SHOWCASE</span>
                      <div className="flex space-x-1">
                        {(['Exterior', 'Suite', 'Location'] as const).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => setRealEstateMode(mode)}
                            className={`px-2 py-0.5 rounded-lg text-[9px] font-mono font-bold cursor-pointer transition-all ${
                              realEstateMode === mode ? 'bg-[#E85D3F] text-white' : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="w-full h-28 bg-gradient-to-tr from-stone-900 to-stone-800 rounded-xl p-4 flex flex-col items-center justify-center text-center mb-3 text-white border border-stone-700">
                      <span className="text-2xl mb-1">📍</span>
                      <h4 className="font-bold text-sm mb-0.5">{realEstateMode} View Mode</h4>
                      <span className="text-[10px] font-mono text-amber-400">Interactive 360° Architectural Tour</span>
                    </div>

                    <div className="w-full py-2.5 bg-[#111111] text-white rounded-xl font-mono text-xs font-bold text-center">
                      ✓ Virtual Tour Ready & Verified
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
