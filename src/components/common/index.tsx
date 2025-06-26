import React, { ReactNode } from 'react';
import { Link, LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonType = 'button' | 'link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  as?: ButtonType;
  className?: string;
  to?: string;
}

// Enhanced button component with consistent styling
export const Button = ({ 
  children, 
  variant = 'primary',
  size = 'md',
  as = 'button',
  className = '',
  ...props 
}: ButtonProps) => {
  const baseClasses = 'rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50',
    secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 focus:ring-primary/30',
    outline: 'bg-transparent text-primary border border-primary hover:bg-primary/5 focus:ring-primary/30',
  };
  
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
    if (as === 'link' && props.to) {
    const { to, ...rest } = props;
    return <Link className={classes} to={to} {...(rest as Omit<LinkProps, 'to'>)}>{children}</Link>;
  }
  
  return <button className={classes} {...props}>{children}</button>;
};

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

// Enhanced section heading component
export const SectionHeading = ({ 
  title, 
  subtitle,
  centered = true,
  className = '',
}: SectionHeadingProps) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
      {subtitle && (
        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

// Card component for consistent styling
export const Card = ({
  children,
  className = '',
  hover = true,
  ...props
}: CardProps) => {
  return (
    <div 
      className={`
        bg-white p-6 rounded-xl border border-gray-100
        ${hover ? 'transition-all hover:shadow-md hover:-translate-y-1' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

type BadgeVariant = 'primary' | 'success' | 'warning' | 'info';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

// Badge component
export const Badge = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}: BadgeProps) => {
  const variantClasses: Record<BadgeVariant, string> = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-emerald-100 text-emerald-800',
    warning: 'bg-orange-100 text-orange-800',
    info: 'bg-blue-100 text-blue-800',
  };
  
  return (
    <span 
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

type ContainerSize = 'small' | 'default' | 'large';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  size?: ContainerSize;
}

// Container component
export const Container = ({
  children,
  className = '',
  size = 'default',
  ...props
}: ContainerProps) => {
  const sizeClasses: Record<ContainerSize, string> = {
    small: 'max-w-4xl',
    default: 'max-w-6xl',
    large: 'max-w-7xl',
  };
  
  return (
    <div 
      className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
