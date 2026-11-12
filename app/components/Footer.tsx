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
    <footer className="bg-white text-slate-700 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-black text-[#0F172A] mb-4">
              DigiHigh Solutions<span className="text-[#2563EB]">.</span>
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Elevating your digital presence with innovative marketing, high-performance web engineering, and AI-powered growth strategies.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#0F172A] mb-4 font-mono">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/services"
                  onClick={(e) => handleQuickLinkClick(e, 'services')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-us"
                  onClick={(e) => handleQuickLinkClick(e, 'why-us')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Why Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#our-work"
                  onClick={(e) => handleQuickLinkClick(e, 'our-work')}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2563EB] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#0F172A] mb-4 font-mono">Direct Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="tel:918762833812" className="flex items-center hover:text-[#2563EB] transition-colors">
                <svg className="w-5 h-5 mr-2 text-[#2563EB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 87628 33812
              </a>
              <a href="mailto:info@digihighsolutions.com" className="flex items-center hover:text-[#2563EB] transition-colors">
                <svg className="w-5 h-5 mr-2 text-[#2563EB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@digihighsolutions.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; 2026 DigiHigh Solutions. All rights reserved.</p>
          <p className="mt-4 sm:mt-0 font-mono">Available 24/7 for Client Support & Inquiries in IST</p>
        </div>
      </div>
    </footer>
  );
}
