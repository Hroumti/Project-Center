import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero = ({ onPrimaryClick, onSecondaryClick }) => {
  return (
    <section 
      id="hero" 
      className="relative responsive-padding-section responsive-padding-container overflow-hidden min-h-[80vh] flex items-center"
      aria-labelledby="hero-heading"
      role="banner"
    >
      {/* Background mesh gradients and visual effects */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Primary gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/40 via-white to-primary-100/30" />
        
        {/* Subtle mesh overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-primary-50/20 to-transparent" />
        
        {/* Radial gradient for depth */}
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-radial from-primary-100/30 to-transparent rounded-full blur-3xl" />
        
        {/* Secondary accent gradient */}
        <div className="absolute bottom-0 right-0 w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 bg-gradient-to-tl from-primary-50/25 to-transparent rounded-full blur-2xl" />
      </div>
      
      <div className="relative max-w-4xl mx-auto text-center z-10 w-full">
        {/* Glassmorphism accent container */}
        <div className="glass-card p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl backdrop-blur-sm bg-white/20 border border-white/30 shadow-glass-lg mb-6 sm:mb-8">
          {/* Main headline */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="responsive-text-hero font-bold text-gray-900 mb-4 sm:mb-6 text-balance leading-tight"
          >
            Take Control of Your Gym—No Internet Required
          </motion.h1>

          {/* Sub-headline emphasizing privacy and offline benefits */}
          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="text-base sm:text-lg lg:text-body-lg text-slate-600 mb-6 sm:mb-8 max-w-2xl mx-auto text-balance leading-relaxed"
          >
            Privacy-focused, offline-first gym management system. Your data stays on your machine—no cloud subscriptions, no internet dependency, complete control over your business information.
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
          role="group"
          aria-label="Download options"
        >
          {/* Primary CTA - Download for Windows */}
          <button
            onClick={onPrimaryClick}
            className="btn-primary flex items-center gap-2 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto sm:min-w-[200px] shadow-xl hover:shadow-2xl touch-target"
            aria-label="Download gym management system for Windows"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            Download for Windows
          </button>

          {/* Secondary CTA - View All Platforms */}
          <button
            onClick={onSecondaryClick}
            className="btn-secondary flex items-center gap-2 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto sm:min-w-[200px] backdrop-blur-sm bg-white/30 border-white/40 touch-target"
            aria-label="View download options for all supported platforms"
          >
            View All Platforms
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;