import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  hover = false,
  className = '',
  onClick,
  ...rest
}) => {
  const baseStyles = 'rounded-xl transition-all duration-300';
  
  const variantStyles = {
    default: 'bg-surface border border-white/10',
    glass: 'glass',
    elevated: 'glass-strong shadow-xl',
  };
  
  const paddingStyles = {
    none: '',
    sm: 'p-6',
    md: 'p-8',
    lg: 'p-10',
  };
  
  const hoverStyles = hover 
    ? 'cursor-pointer hover:scale-[1.02] hover:shadow-2xl hover:border-white/20' 
    : '';
  
  const interactiveStyles = onClick ? 'cursor-pointer' : '';
  
  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${paddingStyles[padding]} ${hoverStyles} ${interactiveStyles} ${className}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  );
};
