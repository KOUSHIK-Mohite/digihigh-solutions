import type { Metadata } from 'next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesArc from './components/ServicesArc';
import BrandMetaphorSection from './components/BrandMetaphorSection';
import BrandMakeoverSlider from './components/BrandMakeoverSlider';
import CorePillarsAccordion from './components/CorePillarsAccordion';
import GrowthTreeSection from './components/GrowthTreeSection';
import Philosophy from './components/Philosophy';
import WhyUs from './components/WhyUs';
import Portfolio from './components/Portfolio';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import PageAmbientBackdrop from './components/PageAmbientBackdrop';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'DigiHigh Solutions — Creative Digital Marketing & Web Studio Bengaluru',
  description: 'Strategic social media management, targeted digital marketing, SEO optimization, AI-powered content creation, and custom Next.js websites crafted to stay with people.',
  alternates: {
    canonical: 'https://digihighsolutions.com',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FAF9F6] text-[#111111] relative">
      <PageAmbientBackdrop />

      <div className="relative z-10">
        <Navbar />
        <Hero />

        {/* Meaningful Services & Support Ticker */}
        <div className="py-4 bg-[#111111] text-white overflow-hidden whitespace-nowrap border-y border-[#E4E4E7]">
          <div className="inline-block animate-marquee text-xs font-mono font-bold tracking-widest text-[#FAF9F6]">
            SOCIAL MEDIA MANAGEMENT &nbsp;&bull;&nbsp; DIGITAL MARKETING & ADS &nbsp;&bull;&nbsp; SEO & KEYWORD OPTIMIZATION &nbsp;&bull;&nbsp; AI-POWERED CONTENT CREATION &nbsp;&bull;&nbsp; WEBSITE DEVELOPMENT &nbsp;&bull;&nbsp; 24/7 IST SUPPORT &nbsp;&bull;&nbsp;
          </div>
        </div>

        <ServicesArc />

        {/* Brand Metaphor Section with Alternating Contrast Band & Giant Watermark */}
        <div className="relative bg-[#F4EFE6]/70 border-y border-stone-200/70 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[14vw] font-black text-stone-900/[0.035] tracking-tighter uppercase whitespace-nowrap">
              GROWTH
            </span>
          </div>
          <div className="relative z-10">
            <BrandMetaphorSection />
          </div>
        </div>

        {/* Brand Makeover Slider */}
        <BrandMakeoverSlider />

        {/* Core Pillars with Background Watermark */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[14vw] font-black text-stone-900/[0.035] tracking-tighter uppercase whitespace-nowrap">
              PILLARS
            </span>
          </div>
          <div className="relative z-10">
            <CorePillarsAccordion />
          </div>
        </div>

        {/* Why Us with Alternating Contrast Band & Giant Watermark */}
        <div className="relative bg-[#F4EFE6]/70 border-y border-stone-200/70 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[14vw] font-black text-stone-900/[0.035] tracking-tighter uppercase whitespace-nowrap">
              STORY
            </span>
          </div>
          <div className="relative z-10">
            <WhyUs />
          </div>
        </div>

        {/* Growth Tree Section */}
        <GrowthTreeSection />

        <Philosophy />

        {/* Portfolio with Background Watermark */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[14vw] font-black text-stone-900/[0.035] tracking-tighter uppercase whitespace-nowrap">
              WORK
            </span>
          </div>
          <div className="relative z-10">
            <Portfolio />
          </div>
        </div>

        <FaqSection />

        {/* Closing CTA Banner (Obsidian & Golden-Coral Spotlight Card) */}
        <section className="relative z-10 py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-[#0F1117] via-[#161922] to-[#1E1518] text-white border border-stone-800 rounded-3xl py-14 md:py-20 px-6 sm:px-12 shadow-2xl text-center relative overflow-hidden">
              {/* Soft Radial Ambient Glow */}
              <div
                className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(232,93,63,0.22) 0%, rgba(245,158,11,0.14) 70%, transparent 100%)' }}
              />
              <div
                className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-3xl pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(13,148,136,0.15) 0%, rgba(232,93,63,0.1) 70%, transparent 100%)' }}
              />

              <div className="relative z-10 space-y-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/25 text-[11px] font-semibold tracking-wider uppercase text-amber-300 whitespace-nowrap shadow-xs mx-auto">
                  Ready to Move
                </span>
                <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
                  Ready to elevate your <span className="italic font-serif text-[#E85D3F]">brand?</span>
                </h2>
                <p className="text-lg text-stone-300 max-w-2xl mx-auto font-light">
                  Share a brief and we'll start shaping your next digital move. Available 24/7 in IST for initial consultations.
                </p>
                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-10 py-5 text-lg font-bold text-white bg-[#E85D3F] hover:bg-[#D1492C] rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <span>LET'S TALK &rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
