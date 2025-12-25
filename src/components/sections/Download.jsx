import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download as DownloadIcon, Monitor, Apple, Smartphone } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

const Download = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  });

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  // Animation variants for individual cards
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  // Hover animation variants for download cards
  const hoverVariants = {
    rest: { 
      scale: 1,
      y: 0,
      transition: { duration: 0.2, ease: 'easeInOut' }
    },
    hover: { 
      scale: 1.05,
      y: -8,
      transition: { duration: 0.2, ease: 'easeInOut' }
    }
  };

  // Download handler function as per requirement 6.2
  const handleDownloadClick = (platform) => {
    // Navigate to placeholder URL as specified in requirements
    window.location.href = 'https://example.com/download/latest';
  };

  // Platform download data as per requirements 6.1, 6.3, 6.4
  const downloadOptions = [
    {
      id: 'windows',
      name: 'Windows',
      icon: Monitor,
      version: 'Windows 10/11',
      packageType: 'NSIS Installer',
      size: '45 MB',
      isPrimary: true, // Featured prominently as per requirement 6.3
      description: 'Full-featured desktop application with native Windows integration.',
      buttonText: 'Download for Windows'
    },
    {
      id: 'macos',
      name: 'macOS',
      icon: Apple,
      version: 'macOS 11+',
      packageType: 'DMG Package',
      size: '42 MB',
      isPrimary: false,
      description: 'Native macOS application optimized for Intel and Apple Silicon.',
      buttonText: 'Download for macOS'
    },
    {
      id: 'linux',
      name: 'Linux',
      icon: Smartphone,
      version: 'Ubuntu 20.04+',
      packageType: 'AppImage',
      size: '48 MB',
      isPrimary: false,
      description: 'Portable Linux application compatible with major distributions.',
      buttonText: 'Download for Linux'
    }
  ];

  return (
    <section id="download" className="responsive-padding-section responsive-padding-container bg-gradient-to-br from-slate-50 to-white" data-testid="download-section">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="responsive-text-section font-bold text-gray-900 mb-3 sm:mb-4">
            Download Your Gym Management System
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Get started with your offline-first gym management system. Choose your platform and start managing your gym with complete privacy and control.
          </p>
        </motion.div>

        {/* Download Cards Grid - Card-based layout as per requirement 6.1 */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {downloadOptions.map((option) => (
            <motion.div
              key={option.id}
              variants={cardVariants}
              whileHover="hover"
              className={`group ${option.isPrimary ? 'lg:col-start-2 lg:row-start-1' : ''}`}
              data-testid={`download-card-${option.id}`}
            >
              <motion.div variants={hoverVariants}>
                <GlassCard 
                  className={`p-6 h-full transition-all duration-200 hover:shadow-glass-lg ${
                    option.isPrimary 
                      ? 'ring-2 ring-primary-200 bg-gradient-to-br from-primary-50/50 to-white/50' 
                      : ''
                  }`}
                >
                  {/* Primary Badge for Windows */}
                  {option.isPrimary && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-500 text-white shadow-lg">
                        Recommended
                      </span>
                    </div>
                  )}
                  
                  {/* Platform Icon */}
                  <div className="mb-4 flex justify-center">
                    <option.icon className={`w-12 h-12 transition-colors duration-200 ${
                      option.isPrimary 
                        ? 'text-primary-600 group-hover:text-primary-700' 
                        : 'text-primary-500 group-hover:text-primary-600'
                    }`} />
                  </div>
                  
                  {/* Platform Name */}
                  <h3 className={`responsive-text-card font-semibold mb-2 text-center transition-colors duration-200 ${
                    option.isPrimary 
                      ? 'text-primary-800 group-hover:text-primary-900' 
                      : 'text-gray-900 group-hover:text-primary-700'
                  }`}>
                    {option.name}
                  </h3>
                  
                  {/* Version and Package Info */}
                  <div className="text-center mb-4">
                    <p className="text-sm text-slate-600 mb-1">{option.version}</p>
                    <p className="text-xs text-slate-500">{option.packageType} • {option.size}</p>
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-500 mb-6 leading-relaxed text-center">
                    {option.description}
                  </p>
                  
                  {/* Download Button */}
                  <div className="flex justify-center">
                    <Button
                      variant={option.isPrimary ? 'primary' : 'secondary'}
                      size="md"
                      icon={DownloadIcon}
                      onClick={() => handleDownloadClick(option.id)}
                      className="w-full"
                      data-testid={`download-button-${option.id}`}
                    >
                      {option.buttonText}
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-slate-500 mb-4">
            All downloads are free and include the complete gym management system with no limitations.
          </p>
          <p className="text-xs text-slate-400">
            System requirements: 4GB RAM minimum, 500MB disk space, 64-bit processor
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Download;