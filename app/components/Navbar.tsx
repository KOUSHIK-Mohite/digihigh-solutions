'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId?: string) => {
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
    <header className="fixed top-0 w-full z-50">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-[#E4E4E7] shadow-sm py-4'
            : 'bg-[#FAF9F6]/80 backdrop-blur-sm py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0">
              <Link
                href="/"
                className="text-2xl font-black tracking-tight text-[#111111] font-mono"
              >
                DigiHigh<span className="text-[#E85D3F]">.</span>
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/"
                onClick={(e) => handleNavClick(e, '/', 'home')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1"
              >
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                href="/#our-work"
                onClick={(e) => handleNavClick(e, '/#our-work', 'our-work')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1"
              >
                Our Work
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                href="/services"
                onClick={(e) => handleNavClick(e, '/services', isHomePage ? 'services' : undefined)}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1"
              >
                Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                href="/#why-us"
                onClick={(e) => handleNavClick(e, '/#why-us', 'why-us')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1"
              >
                Why Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </Link>
              <Link
                href="/contact"
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1"
              >
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </Link>

              <MagneticButton>
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-7 py-3 rounded-full text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    GET A QUOTE &rarr;
                  </Link>
                </motion.div>
              </MagneticButton>
            </div>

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

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden pt-4 pb-6 border-t border-[#E4E4E7] mt-3 bg-white rounded-2xl p-6 shadow-xl overflow-hidden"
              >
                <div className="flex flex-col space-y-4">
                  <Link
                    href="/"
                    onClick={(e) => handleNavClick(e, '/', 'home')}
                    className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                  >
                    Home
                  </Link>
                  <Link
                    href="/#our-work"
                    onClick={(e) => handleNavClick(e, '/#our-work', 'our-work')}
                    className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                  >
                    Our Work
                  </Link>
                  <Link
                    href="/services"
                    onClick={(e) => handleNavClick(e, '/services', isHomePage ? 'services' : undefined)}
                    className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                  >
                    Services
                  </Link>
                  <Link
                    href="/#why-us"
                    onClick={(e) => handleNavClick(e, '/#why-us', 'why-us')}
                    className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                  >
                    Why Us
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                  >
                    Contact
                  </Link>
                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center w-full px-6 py-3 rounded-full text-sm font-bold text-white bg-[#111111] shadow-md"
                    >
                      GET A QUOTE &rarr;
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </header>
  );
}
