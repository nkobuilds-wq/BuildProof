// ==========================================
// BuildProof UI Components
// ==========================================

import React from 'react';
import { cn } from '@/lib/utils';
import type { StatusBadgeVariant, PriorityVariant } from '@/lib/utils';

// ==========================================
// Status Badge Component
// ==========================================
interface StatusBadgeProps {
  status: StatusBadgeVariant;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusStyles: Record<StatusBadgeVariant, string> = {
    draft: 'bg-gray-100 text-gray-700',
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    revision_requested: 'bg-orange-100 text-orange-800',
    expired: 'bg-gray-200 text-gray-600',
    submitted: 'bg-amber-100 text-amber-800',
    implemented: 'bg-blue-100 text-blue-800',
    invoiced: 'bg-purple-100 text-purple-800',
    paid: 'bg-emerald-100 text-emerald-800',
    overdue: 'bg-orange-100 text-orange-800',
    part_paid: 'bg-yellow-100 text-yellow-800',
    not_due: 'bg-gray-100 text-gray-600',
    due: 'bg-amber-100 text-amber-800',
    not_started: 'bg-gray-100 text-gray-500',
    in_progress: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    delayed: 'bg-orange-100 text-orange-800',
    blocked: 'bg-red-100 text-red-800',
    planning: 'bg-gray-100 text-gray-600',
    active: 'bg-green-100 text-green-800',
    on_hold: 'bg-orange-100 text-orange-800',
    archived: 'bg-gray-200 text-gray-600',
    published: 'bg-green-100 text-green-800',
  };

  const formatStatus = (s: string) => {
    return s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  return (
    <span className={cn(
      'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
      statusStyles[status] || 'bg-gray-100 text-gray-700',
      className
    )}>
      {formatStatus(status)}
    </span>
  );
}

// ==========================================
// Priority Badge Component
// ==========================================
interface PriorityBadgeProps {
  priority: PriorityVariant;
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const priorityStyles: Record<PriorityVariant, string> = {
    low: 'bg-gray-100 text-gray-600',
    normal: 'bg-blue-100 text-blue-700',
    high: 'bg-orange-100 text-orange-700',
    critical: 'bg-red-100 text-red-700',
  };

  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium uppercase',
      priorityStyles[priority] || priorityStyles.normal,
      className
    )}>
      {priority}
    </span>
  );
}

// ==========================================
// Card Component
// ==========================================
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className, onClick }: CardProps) {
  return (
    <div 
      className={cn(
        'bg-surface rounded-card shadow-card p-6',
        onClick && 'cursor-pointer hover:shadow-subtle transition-shadow',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

// ==========================================
// Button Component
// ==========================================
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90',
    secondary: 'bg-surface border border-line text-ink hover:bg-line',
    gold: 'bg-accent-gold text-white hover:bg-accent-gold/90',
    danger: 'bg-danger text-white hover:bg-danger/90',
    ghost: 'bg-transparent text-muted hover:text-ink hover:bg-line/50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-5 py-2.5 text-base rounded-md',
    lg: 'px-6 py-3 text-lg rounded-lg',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
}

// ==========================================
// Input Component
// ==========================================
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({ label, error, hint, className, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-ink mb-2">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          'w-full px-4 py-3 border border-line rounded-md bg-surface text-ink placeholder:text-muted',
          'focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold',
          'transition-colors',
          error && 'border-danger focus:ring-danger/30 focus:border-danger',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
      {hint && !error && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

// ==========================================
// Textarea Component
// ==========================================
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Textarea({ label, error, hint, className, id, ...props }: TextareaProps) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-ink mb-2">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(
          'w-full px-4 py-3 border border-line rounded-md bg-surface text-ink placeholder:text-muted',
          'focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold',
          'transition-colors resize-none',
          error && 'border-danger focus:ring-danger/30 focus:border-danger',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
      {hint && !error && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

// ==========================================
// Select Component
// ==========================================
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, id, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-ink mb-2">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full px-4 py-3 border border-line rounded-md bg-surface text-ink',
          'focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold',
          'transition-colors cursor-pointer',
          error && 'border-danger focus:ring-danger/30 focus:border-danger',
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}

// ==========================================
// Empty State Component
// ==========================================
interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && <div className="mb-4 text-muted">{icon}</div>}
      <h3 className="text-lg font-semibold text-ink mb-2">{title}</h3>
      {description && <p className="text-muted mb-6 max-w-sm">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}

// ==========================================
// Loading Spinner Component
// ==========================================
interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Spinner({ size = 'md', className }: SpinnerProps) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <svg
      className={cn('animate-spin text-accent-gold', sizes[size], className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );
}

// ==========================================
// Metric Card Component
// ==========================================
interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: { value: string; positive: boolean };
  className?: string;
}

export function MetricCard({ title, value, subtitle, icon, trend, className }: MetricCardProps) {
  return (
    <Card className={cn('flex flex-col', className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted mb-1">{title}</p>
          <p className="text-2xl font-bold text-ink">{value}</p>
        </div>
        {icon && <div className="text-accent-gold">{icon}</div>}
      </div>
      {(subtitle || trend) && (
        <div className="mt-auto flex items-center gap-2">
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
          {trend && (
            <span className={cn(
              'text-sm font-medium',
              trend.positive ? 'text-success' : 'text-danger'
            )}>
              {trend.positive ? '+' : ''}{trend.value}
            </span>
          )}
        </div>
      )}
    </Card>
  );
}

// ==========================================
// Health Score Component
// ==========================================
interface HealthScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export function HealthScore({ score, size = 'md', showLabel = true, className }: HealthScoreProps) {
  const getColor = (s: number) => {
    if (s >= 80) return { bg: 'bg-success', text: 'text-white', ring: 'ring-success' };
    if (s >= 60) return { bg: 'bg-warning', text: 'text-white', ring: 'ring-warning' };
    return { bg: 'bg-danger', text: 'text-white', ring: 'ring-danger' };
  };
  
  const colors = getColor(score);
  const sizes = {
    sm: { container: 'w-16 h-16', text: 'text-lg', ring: 'ring-4' },
    md: { container: 'w-20 h-20', text: 'text-2xl', ring: 'ring-4' },
    lg: { container: 'w-28 h-28', text: 'text-3xl', ring: 'ring-4' },
  };

  return (
    <div className={cn('flex flex-col items-center', className)}>
      <div 
        className={cn(
          'rounded-full flex items-center justify-center font-bold',
          colors.bg,
          colors.text,
          sizes[size].ring,
          'ring-offset-2',
          sizes[size].container
        )}
      >
        {score}
      </div>
      {showLabel && (
        <p className={cn('mt-2 text-sm font-medium', colors.text)}>
          Project Health
        </p>
      )}
    </div>
  );
}

// ==========================================
// Avatar Component
// ==========================================
interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (src) {
    return (
      <img 
        src={src} 
        alt={name} 
        className={cn('rounded-full object-cover', sizes[size], className)} 
      />
    );
  }

  return (
    <div className={cn(
      'rounded-full bg-accent-gold/20 text-accent-gold flex items-center justify-center font-medium',
      sizes[size],
      className
    )}>
      {initials}
    </div>
  );
}

// ==========================================
// Table Components
// ==========================================
interface TableProps {
  children: React.ReactNode;
  className?: string;
}

export function Table({ children, className }: TableProps) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full">{children}</table>
    </div>
  );
}

export function TableHeader({ children }: { children: React.ReactNode }) {
  return (
    <thead className="bg-line/50">
      {children}
    </thead>
  );
}

export function TableBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <tr className={cn('border-b border-line hover:bg-line/30 transition-colors', onClick && 'cursor-pointer', className)} onClick={onClick}>
      {children}
    </tr>
  );
}

export function TableHead({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <th className={cn('px-4 py-3 text-left text-sm font-medium text-muted uppercase tracking-wide', className)}>
      {children}
    </th>
  );
}

export function TableCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <td className={cn('px-4 py-3 text-sm text-ink', className)}>
      {children}
    </td>
  );
}
