import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  rounded?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = false,
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200';
  
  const variantStyles = {
    primary: 'bg-primary/40 text-white border border-primary/60 font-semibold',
    secondary: 'bg-accent/40 text-white border border-accent/60 font-semibold',
    success: 'bg-green-500/30 text-green-300 border border-green-500/50',
    warning: 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50',
    error: 'bg-red-500/30 text-red-300 border border-red-500/50',
    info: 'bg-blue-500/30 text-blue-300 border border-blue-500/50',
    outline: 'bg-transparent text-soft-gray border border-soft-gray/30',
    accent: 'bg-accent/40 text-white border border-accent/60',
  };
  
  const sizeStyles = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-5 py-2 text-base',
  };
  
  const roundedStyle = rounded ? 'rounded-full' : 'rounded-md';
  
  return (
    <span
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${roundedStyle} ${className}`}
    >
      {children}
    </span>
  );
};
