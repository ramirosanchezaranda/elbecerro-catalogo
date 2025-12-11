import React, { forwardRef } from 'react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      size = 'md',
      className = '',
      ...props
    },
    ref
  ) => {
    const hasError = !!error;
    
    const wrapperStyles = fullWidth ? 'w-full' : '';
    
    const sizeStyles = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-3 text-base',
      lg: 'px-5 py-4 text-lg',
    };
    
    const widthStyles = fullWidth ? 'w-full' : '';
    
    const inputBaseStyles = 'bg-surface-elevated border rounded-lg font-sans text-text placeholder:text-text-tertiary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent';
    
    const inputStateStyles = hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50'
      : 'border-white/15 hover:border-accent/50 focus:border-accent focus:ring-accent/50';
    
    const iconPaddingStyles = leftIcon ? 'pl-11' : rightIcon ? 'pr-11' : '';
    
    return (
      <div className={wrapperStyles}>
        {label && (
          <label className="block text-sm font-medium text-text-secondary mb-2">
            {label}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            className={`${inputBaseStyles} ${widthStyles} ${sizeStyles[size]} ${inputStateStyles} ${iconPaddingStyles} ${className}`}
            {...props}
          />
          
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              {rightIcon}
            </div>
          )}
        </div>
        
        {(error || helperText) && (
          <p className={`mt-2 text-sm ${hasError ? 'text-red-400' : 'text-text-tertiary'}`}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
