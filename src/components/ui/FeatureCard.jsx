import { motion } from 'framer-motion';
import { forwardRef } from 'react';
import GlassCard from './GlassCard';

const FeatureCard = forwardRef(({ 
  icon: Icon, 
  title, 
  description, 
  features = [],
  delay = 0,
  className = '',
  ...props 
}, ref) => {
  // Animation variants for entrance effects
  const fadeInUpVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut', delay }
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
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate="visible"
      variants={fadeInUpVariants}
      whileHover="hover"
      className={`group h-full ${className}`}
      {...props}
    >
      <motion.div variants={hoverVariants} className="h-full">
        <GlassCard className="p-4 sm:p-6 h-full transition-all duration-200 hover:shadow-glass-lg flex flex-col">
          {/* Icon */}
          {Icon && (
            <div className="mb-3 sm:mb-4 flex-shrink-0">
              <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-500 group-hover:text-primary-600 transition-colors duration-200" />
            </div>
          )}
          
          {/* Title */}
          <h3 className="responsive-text-card font-semibold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors duration-200 flex-shrink-0">
            {title}
          </h3>
          
          {/* Description */}
          <p className="text-sm sm:text-base text-slate-500 mb-3 sm:mb-4 leading-relaxed flex-shrink-0">
            {description}
          </p>
          
          {/* Features list - grows to fill remaining space */}
          {features.length > 0 && (
            <ul className="space-y-2 flex-grow">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: delay + 0.1 + (index * 0.05),
                    ease: 'easeOut'
                  }}
                  className="flex items-start text-sm text-gray-600"
                >
                  <span className="inline-block w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {feature}
                </motion.li>
              ))}
            </ul>
          )}
        </GlassCard>
      </motion.div>
    </motion.div>
  );
});

FeatureCard.displayName = 'FeatureCard';

export default FeatureCard;