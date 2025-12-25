/**
 * Accessibility-aware animation utilities
 * These utilities automatically respect user's motion preferences
 */

/**
 * Creates motion-safe animation variants that respect prefers-reduced-motion
 * @param {Object} variants - Original animation variants
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} - Motion-safe variants
 */
export const createMotionSafeVariants = (variants, prefersReducedMotion = false) => {
  if (prefersReducedMotion) {
    const safeVariants = {};
    
    Object.keys(variants).forEach(key => {
      const variant = variants[key];
      if (typeof variant === 'object' && variant !== null) {
        // Preserve final state but remove animation
        safeVariants[key] = {
          ...variant,
          transition: { duration: 0 }
        };
      } else {
        safeVariants[key] = variant;
      }
    });

    return safeVariants;
  }

  return variants;
};

/**
 * Motion-safe fade-in-up variants
 */
export const motionSafeFadeInUp = (prefersReducedMotion = false) => {
  const baseVariants = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: 'easeOut' 
      },
    },
  };

  return createMotionSafeVariants(baseVariants, prefersReducedMotion);
};

/**
 * Motion-safe stagger container variants
 */
export const motionSafeStaggerContainer = (prefersReducedMotion = false) => {
  const baseVariants = {
    hidden: { 
      opacity: 0 
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  if (prefersReducedMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0 }
      }
    };
  }

  return baseVariants;
};

/**
 * Motion-safe hover variants
 */
export const motionSafeHover = (prefersReducedMotion = false) => {
  const baseVariants = {
    rest: { 
      scale: 1,
      transition: { 
        duration: 0.2, 
        ease: 'easeInOut' 
      }
    },
    hover: {
      scale: 1.05,
      transition: { 
        duration: 0.2, 
        ease: 'easeInOut' 
      },
    },
  };

  if (prefersReducedMotion) {
    return {
      rest: { scale: 1 },
      hover: { scale: 1 } // No scale change for reduced motion
    };
  }

  return baseVariants;
};

/**
 * Creates accessible animation props for Framer Motion components
 * @param {Object} animationProps - Original animation props
 * @param {boolean} prefersReducedMotion - Whether user prefers reduced motion
 * @returns {Object} - Accessible animation props
 */
export const createAccessibleAnimationProps = (animationProps, prefersReducedMotion = false) => {
  if (prefersReducedMotion) {
    // Return props that show final state immediately
    const finalState = animationProps.animate || animationProps.variants?.visible || {};
    
    return {
      initial: finalState,
      animate: finalState,
      transition: { duration: 0 },
      // Preserve non-animation props
      className: animationProps.className,
      style: animationProps.style,
      variants: animationProps.variants ? 
        createMotionSafeVariants(animationProps.variants, true) : 
        undefined
    };
  }

  return animationProps;
};

/**
 * Utility to check if animations should be disabled based on media query
 * @returns {boolean} - Whether animations should be disabled
 */
export const shouldDisableAnimations = () => {
  if (typeof window === 'undefined') {
    return false; // Default to animations enabled for SSR
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Creates a media query listener for motion preferences
 * @param {Function} callback - Callback function to execute when preference changes
 * @returns {Function} - Cleanup function to remove the listener
 */
export const createMotionPreferenceListener = (callback) => {
  if (typeof window === 'undefined') {
    return () => {}; // No-op for SSR
  }

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  
  // Call callback with initial value
  callback(mediaQuery.matches);
  
  // Add listener for changes
  const handleChange = (event) => {
    callback(event.matches);
  };
  
  mediaQuery.addEventListener('change', handleChange);
  
  // Return cleanup function
  return () => {
    mediaQuery.removeEventListener('change', handleChange);
  };
};

/**
 * Accessibility-aware animation configuration constants
 */
export const ACCESSIBLE_ANIMATION_CONFIG = {
  // Reduced motion durations (instant)
  REDUCED_DURATION: 0,
  
  // Normal durations (preserved from original config)
  NORMAL_FAST: 0.2,
  NORMAL_MEDIUM: 0.4,
  NORMAL_SLOW: 0.6,
  
  // Reduced motion easings (instant)
  REDUCED_EASING: 'linear',
  
  // Normal easings
  NORMAL_EASE_OUT: 'easeOut',
  NORMAL_EASE_IN_OUT: 'easeInOut',
  
  // Accessibility guidelines
  RESPECT_MOTION_PREFERENCE: true,
  PROVIDE_INSTANT_FALLBACKS: true,
  MAINTAIN_CONTENT_ACCESSIBILITY: true,
};

/**
 * Higher-order function to create motion-safe animation variants
 * @param {Function} variantCreator - Function that creates animation variants
 * @returns {Function} - Motion-safe variant creator
 */
export const withMotionSafety = (variantCreator) => {
  return (...args) => {
    const variants = variantCreator(...args);
    const prefersReducedMotion = shouldDisableAnimations();
    
    return createMotionSafeVariants(variants, prefersReducedMotion);
  };
};

/**
 * Utility to create instant state changes for reduced motion
 * @param {Object} finalState - The final state to show immediately
 * @returns {Object} - Animation props for instant state change
 */
export const createInstantStateChange = (finalState) => ({
  initial: finalState,
  animate: finalState,
  transition: { duration: 0 }
});