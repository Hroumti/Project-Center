import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Monitor, Apple, Smartphone } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const Platforms = () => {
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

  // Hover animation variants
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

  // Platform data as per requirements 5.1, 5.2, 5.3
  const platforms = [
    {
      id: 'windows',
      name: 'Windows',
      icon: Monitor,
      versions: ['Windows 10', 'Windows 11'],
      packageTypes: ['NSIS Installer'],
      description: 'Full-featured desktop application with native Windows integration.',
      requirements: ['64-bit processor', '4GB RAM minimum', '500MB disk space']
    },
    {
      id: 'macos',
      name: 'macOS',
      icon: Apple,
      versions: ['macOS 11+', 'Intel & Apple Silicon'],
      packageTypes: ['DMG Package'],
      description: 'Native macOS application optimized for both Intel and Apple Silicon.',
      requirements: ['macOS 11 or later', '4GB RAM minimum', '500MB disk space']
    },
    {
      id: 'linux',
      name: 'Linux',
      icon: Smartphone,
      versions: ['Ubuntu 20.04+', 'Debian 11+', 'Fedora 35+'],
      packageTypes: ['AppImage'],
      description: 'Portable Linux application compatible with major distributions.',
      requirements: ['64-bit Linux', '4GB RAM minimum', '500MB disk space']
    }
  ];

  return (
    <section id="platforms" className="responsive-padding-section responsive-padding-container bg-white" data-testid="platforms-section">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="responsive-text-section font-bold text-gray-900 mb-3 sm:mb-4">
            Cross-Platform Compatibility
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Run your gym management system on any major operating system with native performance and reliability.
          </p>
        </motion.div>

        {/* Platform Cards Grid */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {platforms.map((platform) => (
            <motion.div
              key={platform.id}
              variants={cardVariants}
              whileHover="hover"
              className="group"
              data-testid={`platform-card-${platform.id}`}
            >
              <motion.div variants={hoverVariants}>
                <GlassCard className="p-6 h-full transition-all duration-200 hover:shadow-glass-lg">
                  {/* Platform Icon */}
                  <div className="mb-4 flex justify-center">
                    <platform.icon className="w-12 h-12 text-primary-500 group-hover:text-primary-600 transition-colors duration-200" />
                  </div>
                  
                  {/* Platform Name */}
                  <h3 className="responsive-text-card font-semibold text-gray-900 mb-2 text-center group-hover:text-primary-700 transition-colors duration-200">
                    {platform.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-500 mb-4 leading-relaxed text-center">
                    {platform.description}
                  </p>
                  
                  {/* Supported Versions */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Supported Versions:</h4>
                    <ul className="space-y-1">
                      {platform.versions.map((version, index) => (
                        <li
                          key={index}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <span className="inline-block w-1.5 h-1.5 bg-primary-400 rounded-full mr-3 flex-shrink-0" />
                          {version}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Package Types */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Package Type:</h4>
                    <div className="flex flex-wrap gap-2">
                      {platform.packageTypes.map((packageType, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                          data-testid={`package-type-${platform.id}-${index}`}
                        >
                          {packageType}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* System Requirements */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Requirements:</h4>
                    <ul className="space-y-1">
                      {platform.requirements.map((requirement, index) => (
                        <li
                          key={index}
                          className="flex items-start text-xs text-gray-600"
                        >
                          <span className="inline-block w-1 h-1 bg-gray-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                          {requirement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Platforms;