'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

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
    <section id="our-work" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] text-[#111111] relative w-full max-w-full overflow-hidden border-t border-[#E4E4E7] scroll-mt-20">
      <div id="portfolio" className="absolute top-0" />
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#E4E4E7] text-xs font-semibold tracking-wider uppercase text-[#E85D3F] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E85D3F]" />
            <span>Capability Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 text-[#111111]">
            Proven Track Record of <span className="italic font-serif text-[#E85D3F]">Impact</span>
          </h2>
          <p className="text-[#52525B] text-base font-light mb-1">
            Explore sample high-performance project categories we excel at delivering
          </p>
          <p className="text-xs text-stone-400 italic">
            * Domain expertise categories across diverse industries
          </p>
        </div>

        {/* Compact Horizontal Industry Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {industries.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center space-x-2 ${
                  isActive
                    ? 'bg-[#111111] text-white shadow-sm scale-105'
                    : 'bg-white border border-[#E4E4E7] text-stone-600 hover:border-stone-400 shadow-sm'
                }`}
              >
                {isActive && <span className="w-2 h-2 rounded-sm bg-[#E85D3F]" />}
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Showcase Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Active Project Details */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E4E4E7] p-8 shadow-sm flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-[#FAF9F6] text-[#E85D3F] border border-[#E4E4E7] mb-3">
                    {activeProject.category}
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
                        className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-[#FAF9F6] text-stone-700 border border-[#E4E4E7]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t border-[#E4E4E7] mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center w-full px-6 py-3.5 text-xs font-mono font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-lg shadow-sm transition-all duration-200 group"
              >
                <span>Discuss Similar Project</span>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Dual-Device Spatial Studio Showcase */}
          <div className="lg:col-span-7 relative rounded-3xl bg-[#FAF9F6] border border-[#E4E4E7] p-8 overflow-hidden flex items-center justify-center min-h-[380px]">
            <AnimatePresence mode="wait">
              {activeId === 'ecommerce' && (
                <motion.div
                  key="ecommerce-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-stone-500">STOREFRONT ENGINE</span>
                      <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                        Live Preview
                      </span>
                    </div>

                    <div className={`w-full h-28 rounded-xl mb-3 flex items-center justify-center transition-colors duration-300 ${
                      selectedSwatch === 'Coral' ? 'bg-[#E85D3F]' :
                      selectedSwatch === 'Obsidian' ? 'bg-[#111111]' :
                      'bg-stone-300'
                    }`}>
                      <span className="text-white font-black text-base tracking-wider">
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
                            className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold cursor-pointer transition-all ${
                              selectedSwatch === s
                                ? 'bg-[#E85D3F] text-white shadow-sm'
                                : 'bg-[#FAF9F6] text-stone-600 border border-[#E4E4E7] hover:bg-stone-100'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setAddedToBag(true)}
                      className={`w-full py-2.5 rounded-lg font-bold text-xs font-mono transition-all cursor-pointer shadow-sm ${
                        addedToBag ? 'bg-emerald-600 text-white' : 'bg-[#111111] hover:bg-[#E85D3F] text-white'
                      }`}
                    >
                      {addedToBag ? 'Added to Bag Successfully' : 'Add to Bag'}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeId === 'healthcare' && (
                <motion.div
                  key="healthcare-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#0D9488]">TELEHEALTH HUB</span>
                      <span className="text-[10px] font-mono text-[#0D9488] font-bold bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
                        Active Pulse
                      </span>
                    </div>

                    <div className="space-y-1.5 mb-3">
                      <span className="text-[10px] font-mono font-bold text-stone-700 block">Select Slot:</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['10:30 AM', '02:00 PM', '05:15 PM']).map((slot) => (
                          <button
                            key={slot}
                            onClick={() => { setSelectedSlot(slot); setSlotReserved(false); }}
                            className={`py-1.5 rounded-md text-[10px] font-mono font-bold cursor-pointer transition-all border ${
                              selectedSlot === slot
                                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                                : 'bg-[#FAF9F6] text-stone-700 border-[#E4E4E7] hover:border-[#0D9488]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setSlotReserved(true)}
                      className={`w-full py-2.5 rounded-lg font-bold text-xs font-mono transition-all cursor-pointer shadow-sm ${
                        slotReserved ? 'bg-emerald-600 text-white' : 'bg-[#111111] hover:bg-[#0D9488] text-white'
                      }`}
                    >
                      {slotReserved ? `Slot ${selectedSlot} Reserved` : 'Confirm Appointment'}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeId === 'technology' && (
                <motion.div
                  key="technology-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#E85D3F]">SAAS PIPELINE</span>
                      <div className="flex space-x-1">
                        {[1, 2, 3].map((step) => (
                          <button
                            key={step}
                            onClick={() => setSaasStep(step)}
                            className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold cursor-pointer transition-all ${
                              saasStep === step ? 'bg-[#E85D3F] text-white' : 'bg-[#FAF9F6] text-stone-600 border border-[#E4E4E7]'
                            }`}
                          >
                            Step {step}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="w-full h-28 bg-[#111111] rounded-xl p-4 flex flex-col justify-between text-white mb-3">
                      <span className="text-[10px] font-mono text-[#E85D3F] font-bold">NODE PIPELINE ACTIVE</span>
                      <div className="font-mono text-xs text-stone-300">
                        &gt; Executing Stage {saasStep}: Cloud AI Sync & Next.js Build
                      </div>
                    </div>

                    <div className="w-full py-2.5 bg-[#111111] text-white rounded-lg font-mono text-xs font-bold text-center">
                      Automated Workflow Synchronized
                    </div>
                  </div>
                </motion.div>
              )}

              {activeId === 'hospitality' && (
                <motion.div
                  key="hospitality-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-stone-700">CULINARY CAMPAIGN HUB</span>
                      <span className="text-[10px] font-mono text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                        Viral Feed
                      </span>
                    </div>

                    <div className="w-full h-28 bg-[#FAF9F6] rounded-xl p-4 flex flex-col items-center justify-center text-center mb-3 border border-[#E4E4E7]">
                      <h4 className="font-bold text-sm text-[#111111] mb-1">Chef's Table Experience</h4>
                      <p className="text-[11px] text-stone-600 font-light">Engagement & Local SEO Grid</p>
                    </div>

                    <button
                      onClick={() => setTableReserved(true)}
                      className={`w-full py-2.5 rounded-lg font-bold text-xs font-mono transition-all cursor-pointer shadow-sm ${
                        tableReserved ? 'bg-emerald-600 text-white' : 'bg-[#111111] hover:bg-[#E85D3F] text-white'
                      }`}
                    >
                      {tableReserved ? 'Table Reserved Successfully' : 'Reserve Table Online'}
                    </button>
                  </div>
                </motion.div>
              )}

              {activeId === 'education' && (
                <motion.div
                  key="education-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm">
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
                              ? 'bg-teal-50 border-teal-300 text-teal-900 font-bold shadow-sm'
                              : 'bg-[#FAF9F6] border-[#E4E4E7] text-stone-700'
                          }`}
                        >
                          <span className="text-xs font-mono">Module 0{mod}: Mastery Track</span>
                          <CheckCircle2 className={`w-4 h-4 ${activeModule === mod ? 'text-teal-600' : 'text-stone-300'}`} />
                        </div>
                      ))}
                    </div>

                    <div className="w-full bg-stone-100 h-2 rounded-md overflow-hidden">
                      <div
                        className="bg-[#0D9488] h-full transition-all duration-300"
                        style={{ width: `${(activeModule / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeId === 'realestate' && (
                <motion.div
                  key="realestate-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full relative flex items-center justify-center"
                >
                  <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E4E4E7] p-5 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-mono font-bold text-[#E85D3F]">PROPERTY SHOWCASE</span>
                      <div className="flex space-x-1">
                        {(['Exterior', 'Suite', 'Location'] as const).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => setRealEstateMode(mode)}
                            className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold cursor-pointer transition-all ${
                              realEstateMode === mode ? 'bg-[#E85D3F] text-white' : 'bg-[#FAF9F6] text-stone-600 border border-[#E4E4E7]'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="w-full h-28 bg-[#111111] rounded-xl p-4 flex flex-col items-center justify-center text-center mb-3 text-white">
                      <MapPin className="w-6 h-6 text-[#E85D3F] mb-1" />
                      <h4 className="font-bold text-sm mb-0.5">{realEstateMode} View Mode</h4>
                      <span className="text-[10px] font-mono text-stone-300">Interactive 360 Architectural Tour</span>
                    </div>

                    <div className="w-full py-2.5 bg-[#111111] text-white rounded-lg font-mono text-xs font-bold text-center">
                      Virtual Tour Verified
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
