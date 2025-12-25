import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

const Navigation = ({ onDownloadClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Privacy', href: '#privacy' },
    { name: 'Platforms', href: '#platforms' },
    { name: 'Download', href: '#download' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      
      // Focus management for accessibility
      // Set focus to the target section for screen readers
      element.setAttribute('tabindex', '-1');
      element.focus();
      
      // Remove tabindex after focus to avoid affecting normal tab order
      setTimeout(() => {
        element.removeAttribute('tabindex');
      }, 100);
    }
    setIsMobileMenuOpen(false);
  };

  const handleDownloadClick = () => {
    if (onDownloadClick) {
      onDownloadClick();
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              Gym Management System
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8" role="menubar">
            {navigationLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-gray-600 hover:text-primary-600 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-md px-2 py-1"
                role="menuitem"
                aria-label={`Navigate to ${link.name} section`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex">
            <button
              onClick={handleDownloadClick}
              className="btn-primary flex items-center touch-target"
              aria-label="Download gym management system"
            >
              <Download className="w-4 h-4 mr-2" aria-hidden="true" />
              Download Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-md p-2 touch-target"
              aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-md"
              role="menu"
              aria-label="Mobile navigation menu"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigationLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-gray-50 font-medium transition-colors duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 touch-target"
                    role="menuitem"
                    aria-label={`Navigate to ${link.name} section`}
                  >
                    {link.name}
                  </button>
                ))}
                <div className="pt-2">
                  <button
                    onClick={handleDownloadClick}
                    className="btn-primary w-full flex items-center justify-center touch-target"
                    aria-label="Download gym management system"
                  >
                    <Download className="w-4 h-4 mr-2" aria-hidden="true" />
                    Download Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;