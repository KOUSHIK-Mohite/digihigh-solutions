'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    if (isHomePage && sectionId) {
      e.preventDefault();
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm'
            : 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-stone-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="font-bold text-xl tracking-tight text-[#111111] font-mono"
          >
            DigiHigh<span className="text-[#E85D3F]">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, 'home')}
              className="hover:text-[#111111] transition-colors relative group py-1"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/#our-work"
              onClick={(e) => handleNavClick(e, 'our-work')}
              className="hover:text-[#111111] transition-colors relative group py-1"
            >
              Our Work
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/services"
              onClick={(e) => handleNavClick(e, isHomePage ? 'services' : undefined)}
              className="hover:text-[#111111] transition-colors relative group py-1"
            >
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/#why-us"
              onClick={(e) => handleNavClick(e, 'why-us')}
              className="hover:text-[#111111] transition-colors relative group py-1"
            >
              Why Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="hover:text-[#111111] transition-colors relative group py-1"
            >
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
            </Link>
          </nav>

          {/* Right Desktop */}
          <div className="hidden md:inline-flex">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#E85D3F] text-white text-xs font-semibold tracking-wide transition-colors shadow-sm"
            >
              GET A QUOTE &rarr;
            </Link>
          </div>

          {/* Right Mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#111111] hover:text-[#E85D3F] focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Sibling Full-Screen Mobile Drawer Rendered OUTSIDE <header> */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#FAF9F6] px-6 py-8 flex flex-col justify-between overflow-y-auto md:hidden shadow-2xl"
          >
            <nav className="flex flex-col gap-6 text-2xl font-bold text-[#111111] pt-4">
              <Link
                href="/"
                onClick={(e) => handleNavClick(e, 'home')}
                className="hover:text-[#E85D3F] transition-colors"
              >
                Home
              </Link>
              <Link
                href="/#our-work"
                onClick={(e) => handleNavClick(e, 'our-work')}
                className="hover:text-[#E85D3F] transition-colors"
              >
                Our Work
              </Link>
              <Link
                href="/services"
                onClick={(e) => handleNavClick(e, isHomePage ? 'services' : undefined)}
                className="hover:text-[#E85D3F] transition-colors"
              >
                Services
              </Link>
              <Link
                href="/#why-us"
                onClick={(e) => handleNavClick(e, 'why-us')}
                className="hover:text-[#E85D3F] transition-colors"
              >
                Why Us
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#E85D3F] transition-colors"
              >
                Contact
              </Link>
            </nav>

            <div className="pt-6 pb-4">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full py-4 rounded-full bg-[#111111] hover:bg-[#E85D3F] text-white text-center text-sm font-semibold tracking-wide transition-colors shadow-lg block"
              >
                GET A QUOTE &rarr;
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
