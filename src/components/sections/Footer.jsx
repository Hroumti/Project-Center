import { motion } from 'framer-motion';

const Footer = () => {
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
      element.setAttribute('tabindex', '-1');
      element.focus();
      
      // Remove tabindex after focus to avoid affecting normal tab order
      setTimeout(() => {
        element.removeAttribute('tabindex');
      }, 100);
    }
  };

  return (
    <footer className="bg-gray-900 text-white responsive-padding-section responsive-padding-container">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col items-center space-y-6 sm:space-y-8 md:space-y-12">
          {/* Brand/Logo */}
          <div className="text-center">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              Gym Management System
            </h3>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
            {navigationLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-gray-300 hover:text-white font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded-md px-2 py-1 touch-target"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Tagline */}
          <div className="text-center">
            <p className="text-gray-400 text-base sm:text-lg font-medium">
              Made for gym owners who value privacy
            </p>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            Made by PIE Temp Group
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;