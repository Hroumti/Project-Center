import { useState, useEffect } from 'react';

/**
 * Custom hook to detect user's motion preference
 * @returns {boolean} - Returns true if user prefers reduced motion
 */
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if window is available (for SSR compatibility)
    if (typeof window === 'undefined') {
      return;
    }

    // Create media query for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches);

    // Create event handler for changes
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    // Add event listener
    mediaQuery.addEventListener('change', handleChange);

    // Cleanup function
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
};

/**
 * Hook that returns animation configuration based on motion preference
 * @param {Object} normalConfig - Normal animation configuration
 * @param {Object} reducedConfig - Reduced motion configuration (optional)
 * @returns {Object} - Animation configuration object
 */
export const useAccessibleAnimation = (normalConfig, reducedConfig = null) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    // Return reduced motion config or instant state changes
    return reducedConfig || {
      initial: normalConfig.animate || normalConfig.visible || {},
      animate: normalConfig.animate || normalConfig.visible || {},
      transition: { duration: 0 }
    };
  }

  return normalConfig;
};

/**
 * Hook that conditionally applies animations based on motion preference
 * @param {Object} animationProps - Framer Motion animation props
 * @returns {Object} - Conditional animation props
 */
export const useConditionalAnimation = (animationProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    // Return props that disable animations
    return {
      initial: false,
      animate: false,
      transition: { duration: 0 },
      // Preserve layout and styling props
      style: animationProps.style,
      className: animationProps.className,
    };
  }

  return animationProps;
};

/**
 * Hook for creating motion-safe animation variants
 * @param {Object} variants - Animation variants object
 * @returns {Object} - Motion-safe variants
 */
export const useMotionSafeVariants = (variants) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    // Create instant variants that preserve final state without animation
    const safeVariants = {};
    
    Object.keys(variants).forEach(key => {
      const variant = variants[key];
      if (typeof variant === 'object' && variant !== null) {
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