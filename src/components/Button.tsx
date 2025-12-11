import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed smooth-hover';
  
  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-primary-hover active:bg-primary-active focus:ring-primary shadow-lg hover:shadow-xl',
    secondary: 'bg-accent text-white hover:bg-accent-hover active:scale-95 focus:ring-accent shadow-lg hover:shadow-xl',
    outline: 'bg-transparent border-2 border-white/80 text-white hover:bg-white/20 hover:border-white focus:ring-white/50 shadow-md',
    ghost: 'bg-transparent text-white hover:bg-white/20 active:bg-white/25 focus:ring-white/50',
  };
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm gap-2 min-h-[38px]',
    md: 'px-6 py-3 text-base gap-2.5 min-h-[44px]',
    lg: 'px-8 py-4 text-lg gap-3 min-h-[52px]',
  };
  
  const widthStyle = fullWidth ? 'w-full' : '';
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${className}`}
      disabled={disabled}
      {...props}
    >
      {leftIcon && <span className="inline-flex">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="inline-flex">{rightIcon}</span>}
    </button>
  );
};
