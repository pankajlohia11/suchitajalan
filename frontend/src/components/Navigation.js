import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95'
      }`}
      data-testid="main-navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-xl font-bold text-conservative-blue hover:text-conservative-blue/80 transition-colors"
              data-testid="logo-button"
            >
              Suchita Jalan
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-conservative-blue transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('platform')}
              className="text-gray-700 hover:text-conservative-blue transition-colors"
              data-testid="nav-platform"
            >
              Platform
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-gray-700 hover:text-conservative-blue transition-colors"
              data-testid="nav-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('get-involved')}
              className="text-gray-700 hover:text-conservative-blue transition-colors"
              data-testid="nav-get-involved"
            >
              Get Involved
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-conservative-blue transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('get-involved')}
              className="bg-conservative-blue hover:bg-conservative-blue/90 text-white"
              data-testid="nav-donate-button"
            >
              Donate
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-conservative-blue"
              data-testid="mobile-menu-button"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t" data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-conservative-blue hover:bg-gray-50 rounded-md"
              data-testid="mobile-nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('platform')}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-conservative-blue hover:bg-gray-50 rounded-md"
              data-testid="mobile-nav-platform"
            >
              Platform
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-conservative-blue hover:bg-gray-50 rounded-md"
              data-testid="mobile-nav-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('get-involved')}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-conservative-blue hover:bg-gray-50 rounded-md"
              data-testid="mobile-nav-get-involved"
            >
              Get Involved
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-conservative-blue hover:bg-gray-50 rounded-md"
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('get-involved')}
              className="w-full bg-conservative-blue hover:bg-conservative-blue/90 text-white mt-2"
              data-testid="mobile-donate-button"
            >
              Donate
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
