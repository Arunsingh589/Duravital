import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-brand-red text-white hover:bg-brand-dark-red shadow-red hover:shadow-red-lg',
  outline: 'border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white',
  white: 'bg-white text-brand-text hover:bg-brand-off-white',
  ghost: 'text-white border border-white/30 hover:bg-white/10',
  dark: 'bg-brand-text text-white hover:bg-brand-red',
};

const sizes = {
  sm: 'px-5 py-2.5 text-xs tracking-widest',
  md: 'px-7 py-3.5 text-sm tracking-widest',
  lg: 'px-10 py-4 text-base tracking-widest',
};

const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      className = '',
      loading = false,
      disabled = false,
      icon,
      iconPosition = 'right',
      onClick,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'relative inline-flex items-center justify-center gap-2.5 font-display font-semibold uppercase rounded-none transition-all duration-300 cursor-pointer select-none overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed';

    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
        whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
        {...props}
      >
        {/* Red sweep overlay for outline variant */}
        <span className="absolute inset-0 bg-brand-red scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 -z-0 pointer-events-none" />

        {loading ? (
          <span className="flex items-center gap-2 relative z-10">
            <svg
              className="animate-spin w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Processing...
          </span>
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <span className="relative z-10">{icon}</span>
            )}
            <span className="relative z-10">{children}</span>
            {icon && iconPosition === 'right' && (
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                {icon}
              </span>
            )}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
