import { forwardRef } from 'react';

const GlassCard = forwardRef(({ 
  children, 
  className = '', 
  blur = 'md', 
  opacity = 10,
  ...props 
}, ref) => {
  // Base glassmorphism classes
  const baseClasses = 'relative overflow-hidden rounded-lg';
  
  // Blur level configurations with fallback
  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md', 
    lg: 'backdrop-blur-lg'
  };
  
  // Get blur class with fallback to 'md' for invalid values
  const getBlurClass = (blurValue) => {
    return blurClasses[blurValue] || blurClasses.md;
  };
  
  // Opacity configurations (using Tailwind's opacity scale)
  const getOpacityClass = (opacityValue) => {
    // Clamp opacity between 5 and 25 for glassmorphism effect
    const clampedOpacity = Math.max(5, Math.min(25, opacityValue));
    return `bg-white/${clampedOpacity}`;
  };
  
  // Border and shadow classes for glassmorphism
  const glassEffectClasses = 'border border-white/20 shadow-glass';
  
  const combinedClasses = `${baseClasses} ${getBlurClass(blur)} ${getOpacityClass(opacity)} ${glassEffectClasses} ${className}`;
  
  return (
    <div
      ref={ref}
      className={combinedClasses}
      {...props}
    >
      {/* Optional subtle gradient overlay for enhanced glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Content container */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
});

GlassCard.displayName = 'GlassCard';

export default GlassCard;