import { useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * Custom hook for scroll-triggered animations with intersection observer
 * @param {Object} options - Configuration options for the intersection observer
 * @param {boolean} options.once - Whether to trigger animation only once (default: true)
 * @param {string} options.margin - Root margin for intersection observer (default: '-100px')
 * @param {number} options.threshold - Intersection threshold (default: 0.1)
 * @returns {Object} - Returns ref and isInView state
 */
export const useScrollAnimation = (options = {}) => {
  const {
    once = true,
    margin = '-100px',
    threshold = 0.1,
  } = options;

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once,
    margin,
    threshold,
  });

  return { ref, isInView };
};

/**
 * Hook for staggered animations with configurable delay
 * @param {Object} options - Configuration options
 * @param {number} options.delay - Base delay for staggered animations (default: 0.1)
 * @param {boolean} options.once - Whether to trigger animation only once (default: true)
 * @param {string} options.margin - Root margin for intersection observer (default: '-100px')
 * @returns {Object} - Returns ref, isInView state, and stagger delay calculator
 */
export const useStaggeredAnimation = (options = {}) => {
  const {
    delay = 0.1,
    once = true,
    margin = '-100px',
  } = options;

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once,
    margin,
  });

  /**
   * Calculate staggered delay for child elements
   * @param {number} index - Index of the child element
   * @returns {number} - Calculated delay
   */
  const getStaggerDelay = (index) => delay * index;

  return { ref, isInView, getStaggerDelay };
};

/**
 * Hook for scroll-triggered animations with custom viewport configuration
 * @param {Object} options - Configuration options
 * @param {number} options.rootMargin - Root margin in pixels (default: 100)
 * @param {boolean} options.triggerOnce - Whether to trigger only once (default: true)
 * @param {number} options.threshold - Intersection threshold (default: 0.1)
 * @returns {Object} - Returns ref and animation state
 */
export const useViewportAnimation = (options = {}) => {
  const {
    rootMargin = 100,
    triggerOnce = true,
    threshold = 0.1,
  } = options;

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: triggerOnce,
    margin: `-${rootMargin}px`,
    threshold,
  });

  return { ref, isInView };
};