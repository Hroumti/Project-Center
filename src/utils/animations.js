/**
 * Animation variants for fade-in-up effects
 */
export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 60,
    transition: { 
      duration: 0.6, 
      ease: 'easeOut' 
    },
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

/**
 * Animation variants for fade-in effects without vertical movement
 */
export const fadeIn = {
  hidden: {
    opacity: 0,
    transition: { 
      duration: 0.4, 
      ease: 'easeOut' 
    },
  },
  visible: {
    opacity: 1,
    transition: { 
      duration: 0.4, 
      ease: 'easeOut' 
    },
  },
};

/**
 * Container variants for staggered animations
 */
export const staggerContainer = {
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

/**
 * Item variants for staggered children
 */
export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

/**
 * Hover animation variants
 */
export const hoverScale = {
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

/**
 * Hover animation with glow effect
 */
export const hoverGlow = {
  rest: { 
    scale: 1,
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: { 
      duration: 0.2, 
      ease: 'easeInOut' 
    }
  },
  hover: {
    scale: 1.02,
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    transition: { 
      duration: 0.2, 
      ease: 'easeInOut' 
    },
  },
};

/**
 * Slide in from left animation
 */
export const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

/**
 * Slide in from right animation
 */
export const slideInRight = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

/**
 * Scale in animation
 */
export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

/**
 * Custom stagger container with configurable delay
 * @param {number} staggerDelay - Delay between child animations (default: 0.1)
 * @param {number} delayChildren - Initial delay before children start (default: 0.2)
 * @returns {Object} - Animation variants object
 */
export const createStaggerContainer = (staggerDelay = 0.1, delayChildren = 0.2) => ({
  hidden: { 
    opacity: 0 
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

/**
 * Custom fade-in-up with configurable parameters
 * @param {number} yOffset - Vertical offset for animation (default: 60)
 * @param {number} duration - Animation duration (default: 0.6)
 * @param {string} easing - Animation easing (default: 'easeOut')
 * @returns {Object} - Animation variants object
 */
export const createFadeInUp = (yOffset = 60, duration = 0.6, easing = 'easeOut') => ({
  hidden: {
    opacity: 0,
    y: yOffset,
    transition: { 
      duration, 
      ease: easing 
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration, 
      ease: easing 
    },
  },
});

/**
 * Animation configuration constants
 */
export const ANIMATION_CONFIG = {
  // Default durations
  FAST: 0.2,
  NORMAL: 0.4,
  SLOW: 0.6,
  
  // Default easings
  EASE_OUT: 'easeOut',
  EASE_IN_OUT: 'easeInOut',
  EASE_IN: 'easeIn',
  
  // Default offsets
  SMALL_OFFSET: 20,
  MEDIUM_OFFSET: 40,
  LARGE_OFFSET: 60,
  
  // Stagger delays
  FAST_STAGGER: 0.05,
  NORMAL_STAGGER: 0.1,
  SLOW_STAGGER: 0.2,
};

/**
 * Creates accessibility-aware animation variants
 * @param {Object} variants - Original animation variants
 * @param {boolean} respectMotionPreference - Whether to check for reduced motion preference
 * @returns {Object} - Accessibility-aware variants
 */
export const createAccessibleVariants = (variants, respectMotionPreference = true) => {
  if (!respectMotionPreference) {
    return variants;
  }

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    const accessibleVariants = {};
    
    Object.keys(variants).forEach(key => {
      const variant = variants[key];
      if (typeof variant === 'object' && variant !== null) {
        accessibleVariants[key] = {
          ...variant,
          transition: { duration: 0 }
        };
      } else {
        accessibleVariants[key] = variant;
      }
    });

    return accessibleVariants;
  }

  return variants;
};

/**
 * Accessibility-aware fade-in-up variants
 */
export const accessibleFadeInUp = createAccessibleVariants(fadeInUp);

/**
 * Accessibility-aware stagger container variants
 */
export const accessibleStaggerContainer = createAccessibleVariants(staggerContainer);

/**
 * Accessibility-aware hover scale variants
 */
export const accessibleHoverScale = createAccessibleVariants(hoverScale);