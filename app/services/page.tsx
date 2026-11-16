import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageSquare, TrendingUp, Search, Cpu, Zap } from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'All Services - DigiHigh Solutions',
  description: 'Explore our complete suite of digital marketing, social media management, SEO optimization, AI content creation, and custom website development services.',
  alternates: {
    canonical: 'https://digihighsolutions.com/services',
  },
};

const services = [
  {
    number: '01',
    slug: 'social-media-management',
    title: 'Social Media Management',
    description: 'Build thriving brand communities and drive high-engagement campaigns across Instagram, LinkedIn, and Twitter.',
    deliverables: ['Content Strategy', 'Community Growth', 'Analytics & Reports'],
    icon: <MessageSquare className="w-6 h-6 text-[#E85D3F]" />,
  },
  {
    number: '02',
    slug: 'digital-marketing',
    title: 'Digital Marketing & Ads',
    description: 'Scale revenue with data-driven performance marketing, high-ROI paid ads, and holistic multi-channel funnels.',
    deliverables: ['PPC & Meta Ads', 'Conversion Optimization', 'Retargeting Funnels'],
    icon: <TrendingUp className="w-6 h-6 text-[#E85D3F]" />,
  },
  {
    number: '03',
    slug: 'seo-keyword-optimization',
    title: 'SEO & Keyword Optimization',
    description: 'Dominate search rankings and capture organic high-intent traffic with technical SEO and authoritative content architecture.',
    deliverables: ['Technical Audit', 'Keyword Dominance', 'Backlink Building'],
    icon: <Search className="w-6 h-6 text-[#E85D3F]" />,
  },
  {
    number: '04',
    slug: 'ai-content-creation',
    title: 'AI-Powered Content Creation',
    description: 'Supercharge your brand voice with bleeding-edge generative AI workflows, copywriting, and dynamic visual media.',
    deliverables: ['Generative Copy', 'Visual Asset Scaling', 'Personalized Messaging'],
    icon: <Cpu className="w-6 h-6 text-[#E85D3F]" />,
  },
  {
    number: '05',
    slug: 'website-development',
    title: 'Website Development',
    description: 'Architect lightning-fast, conversion-optimized, and visually stunning web experiences built for modern enterprises.',
    deliverables: ['Next.js / React', 'Immersive UI/UX', 'Blazing Performance'],
    icon: <Zap className="w-6 h-6 text-[#E85D3F]" />,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] w-full max-w-full overflow-x-hidden">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-20 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-b border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono mb-3 block font-bold">
            [ ALL CAPABILITIES ]
          </span>
          <h1 className="text-4xl sm:text-7xl font-black tracking-tight mb-6 text-[#111111]">
            Services Crafted to Be <span className="italic font-serif text-[#E85D3F]">Remembered</span>
          </h1>
          <p className="text-xl text-[#52525B] max-w-2xl mx-auto leading-relaxed font-light">
            Comprehensive digital marketing and web engineering solutions tailored to accelerate your business growth.
          </p>
        </div>
      </section>

      {/* Services List Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto space-y-8">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-white border border-[#E4E4E7] rounded-3xl p-8 sm:p-12 shadow-sm hover:border-[#111111] transition-all duration-300 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8"
            >
              <div className="max-w-3xl space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl font-black font-mono text-[#E85D3F]">{service.number}</span>
                  <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E4E4E7] flex items-center justify-center">
                    {service.icon}
                  </div>
                </div>
                <h2 className="text-3xl font-black text-[#111111] tracking-tight">{service.title}</h2>
                <p className="text-[#52525B] text-base leading-relaxed font-light">{service.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {service.deliverables.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-[#FAF9F6] text-[#52525B] border border-[#E4E4E7]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex-shrink-0 w-full lg:w-auto flex justify-end">
                <Link
                  href={`/services/${service.slug}`}
                  className="w-full lg:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-lg shadow-sm transition-all duration-200"
                >
                  <span>EXPLORE SERVICE &rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6] border-t border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto text-center bg-white border border-[#E4E4E7] rounded-3xl p-10 sm:p-16 shadow-sm space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#E85D3F] font-mono font-bold">
            [ READY TO GROW? ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#111111]">Let's discuss your custom strategy</h2>
          <p className="text-lg text-[#52525B] max-w-xl mx-auto font-light">
            Contact our team today for a comprehensive consultation and transparent proposal.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-9 py-4 text-base font-bold text-white bg-[#111111] hover:bg-[#E85D3F] rounded-lg shadow-sm transition-all"
            >
              GET A QUOTE &rarr;
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
