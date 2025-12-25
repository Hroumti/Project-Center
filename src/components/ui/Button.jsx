import { motion } from 'framer-motion';
import { forwardRef } from 'react';

const Button = forwardRef(({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  onClick, 
  disabled = false, 
  icon: Icon,
  className = '',
  ...props 
}, ref) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl hover:scale-105 focus:ring-primary-500',
    secondary: 'bg-transparent border-2 border-primary-500 text-primary-600 hover:bg-primary-50 focus:ring-primary-500',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-300'
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-[36px] min-w-[36px]', // Minimum 36px for accessibility
    md: 'px-6 py-3 text-base min-h-[44px] min-w-[44px]', // Minimum 44px touch target
    lg: 'px-8 py-4 text-lg min-h-[48px] min-w-[48px]' // Minimum 48px for large buttons
  };
  
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  const hoverAnimation = {
    rest: { scale: 1 },
    hover: { 
      scale: variant === 'primary' ? 1.05 : 1.02,
      transition: { duration: 0.2, ease: 'easeInOut' }
    },
    tap: { 
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  };

  return (
    <motion.button
      ref={ref}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      variants={hoverAnimation}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      {...props}
    >
      {Icon && (
        <Icon 
          className={`${size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'} ${children ? 'mr-2' : ''}`} 
        />
      )}
      {children}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;