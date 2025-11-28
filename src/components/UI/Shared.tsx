import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className }) => {
  const variants = {
    success: 'bg-green-100 text-green-800 border-green-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    danger: 'bg-red-100 text-red-800 border-red-200',
    neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  return (
    <span className={cn("px-2 py-0.5 rounded text-xs font-medium border", variants[variant], className)}>
      {children}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  let variant: BadgeProps['variant'] = 'neutral';
  if (['compliant', 'passed', 'ok'].includes(status.toLowerCase())) variant = 'success';
  if (['non_compliant', 'failed'].includes(status.toLowerCase())) variant = 'danger';
  if (['pending', 'in_review', 'in_progress'].includes(status.toLowerCase())) variant = 'warning';

  return (
    <Badge variant={variant}>
      {status.replace('_', ' ')}
    </Badge>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const Card: React.FC<CardProps> = ({ children, className, title }) => (
  <div className={cn("bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden", className)}>
    {title && (
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
        <h3 className="font-semibold text-gray-700 text-sm">{title}</h3>
      </div>
    )}
    <div className="p-4">{children}</div>
  </div>
);
