import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useMotionPreference';
import { createAccessibleAnimationProps } from '../../utils/accessibleAnimations';

/**
 * Accessibility-aware motion component that respects user's motion preferences
 */
export const AccessibleMotion = ({ children, ...animationProps }) => {
  const prefersReducedMotion = useReducedMotion();
  const accessibleProps = createAccessibleAnimationProps(animationProps, prefersReducedMotion);

  return (
    <motion.div {...accessibleProps}>
      {children}
    </motion.div>
  );
};

/**
 * Higher-order component that wraps any motion component with accessibility support
 */
export const withAccessibleMotion = (MotionComponent) => {
  return ({ children, ...props }) => {
    const prefersReducedMotion = useReducedMotion();
    const accessibleProps = createAccessibleAnimationProps(props, prefersReducedMotion);

    return (
      <MotionComponent {...accessibleProps}>
        {children}
      </MotionComponent>
    );
  };
};

/**
 * Accessibility-aware motion.div
 */
export const AccessibleMotionDiv = withAccessibleMotion(motion.div);

/**
 * Accessibility-aware motion.section
 */
export const AccessibleMotionSection = withAccessibleMotion(motion.section);

/**
 * Accessibility-aware motion.button
 */
export const AccessibleMotionButton = withAccessibleMotion(motion.button);

/**
 * Hook for creating motion components that respect accessibility preferences
 */
export const useAccessibleMotionComponent = (Component = motion.div) => {
  const prefersReducedMotion = useReducedMotion();
  
  return ({ children, ...animationProps }) => {
    const accessibleProps = createAccessibleAnimationProps(animationProps, prefersReducedMotion);
    
    return (
      <Component {...accessibleProps}>
        {children}
      </Component>
    );
  };
};