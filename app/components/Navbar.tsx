'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const handleNavClick = (sectionId: string) => {
    if (isHomePage) {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsOpen(false);
      } else {
        scrollToSection(sectionId);
      }
    } else {
      if (sectionId === 'home') {
        window.location.href = '/';
      } else {
        window.location.href = `/#${sectionId}`;
      }
    }
  };

  return (
    <header className="fixed top-0 w-full z-50">
      <nav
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
              <button
                onClick={() => handleNavClick('home')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1 cursor-pointer"
              >
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </button>
              <button
                onClick={() => handleNavClick('portfolio')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1 cursor-pointer"
              >
                Work
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </button>
              <button
                onClick={() => handleNavClick('services')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1 cursor-pointer"
              >
                Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </button>
              <button
                onClick={() => handleNavClick('why-us')}
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1 cursor-pointer"
              >
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </button>
              <Link
                href="/contact"
                className="text-[#52525B] hover:text-[#111111] transition-colors text-sm font-medium relative group py-1"
              >
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E85D3F] transition-all duration-300 group-hover:w-full" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3 rounded-full text-sm font-bold text-white bg-[#111111] hover:bg-[#E85D3F] shadow-md hover:shadow-lg transition-all duration-300"
              >
                GET A QUOTE &rarr;
              </Link>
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

          {isOpen && (
            <div className="md:hidden pt-4 pb-6 border-t border-[#E4E4E7] mt-3 bg-white rounded-2xl p-6 shadow-xl">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => handleNavClick('home')}
                  className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                >
                  Home
                </button>
                <button
                  onClick={() => handleNavClick('portfolio')}
                  className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                >
                  Work
                </button>
                <button
                  onClick={() => handleNavClick('services')}
                  className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                >
                  Services
                </button>
                <button
                  onClick={() => handleNavClick('why-us')}
                  className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                >
                  About
                </button>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="text-[#111111] hover:text-[#E85D3F] transition-colors text-left font-medium"
                >
                  Contact
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-bold text-white bg-[#111111] shadow-md"
                >
                  GET A QUOTE &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
