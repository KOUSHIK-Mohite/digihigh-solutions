'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const handleQuickLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (isHomePage) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative z-20 w-full bg-[#F4EFE6] border-t border-stone-200 text-[#111111] pt-16 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-2xl font-black text-[#111111] tracking-tight">
              DigiHigh Solutions<span className="text-[#E85D3F]">.</span>
            </h3>
            <p className="text-stone-600 text-sm leading-relaxed font-light">
              Elevating your digital presence with innovative marketing, high-performance web engineering, and AI-powered growth strategies.
            </p>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white border border-stone-200 rounded-md text-xs font-mono text-stone-700 shadow-sm">
              <span className="w-2 h-2 rounded-sm bg-[#E85D3F] animate-pulse" />
              <span>24/7 IST &bull; BENGALURU, INDIA</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#111111] font-mono">
              [ QUICK LINKS ]
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-stone-600 hover:text-[#E85D3F] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-us"
                  onClick={(e) => handleQuickLinkClick(e, 'why-us')}
                  className="text-stone-600 hover:text-[#E85D3F] transition-colors"
                >
                  Why Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#our-work"
                  onClick={(e) => handleQuickLinkClick(e, 'our-work')}
                  className="text-stone-600 hover:text-[#E85D3F] transition-colors"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#111111] font-mono">
              [ CORE SERVICES ]
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/social-media-management" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  Social Media Management
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  Digital Marketing & Ads
                </Link>
              </li>
              <li>
                <Link href="/services/seo-keyword-optimization" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  SEO & Keyword Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/ai-content-creation" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  AI-Powered Content Creation
                </Link>
              </li>
              <li>
                <Link href="/services/website-development" className="text-stone-600 hover:text-[#E85D3F] transition-colors">
                  Website Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#111111] font-mono">
              [ DIRECT CONTACT ]
            </h4>
            <div className="space-y-3 text-sm">
              <a href="tel:918762833812" className="flex items-center text-stone-600 hover:text-[#E85D3F] transition-colors">
                <svg className="w-5 h-5 mr-3 text-[#E85D3F] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 87628 33812
              </a>
              <a href="mailto:info@digihighsolutions.com" className="flex items-center text-stone-600 hover:text-[#E85D3F] transition-colors truncate">
                <svg className="w-5 h-5 mr-3 text-[#E85D3F] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@digihighsolutions.com
              </a>
              <div className="flex items-start text-stone-600 text-sm pt-1">
                <svg className="w-5 h-5 mr-3 text-[#E85D3F] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Bengaluru, Karnataka, India &bull; Open 24/7 (All Days) - IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links Bar */}
        <div className="border-t border-stone-200 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500 font-mono">
          <p>&copy; 2026 DigiHigh Solutions. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <Link href="/privacy" className="hover:text-[#E85D3F] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#E85D3F] transition-colors">
              Terms & Conditions
            </Link>
            <span>Available 24/7 IST</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
