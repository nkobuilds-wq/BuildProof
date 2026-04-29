// ==========================================
// BuildProof Utility Functions
// ==========================================

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { 
  DecisionStatus, 
  VariationStatus, 
  PaymentStatus, 
  StageStatus, 
  ProjectStatus,
  HealthScoreBreakdown
} from '@/types';

// ==========================================
// Class Merging
// ==========================================
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ==========================================
// Date Formatting
// ==========================================
export function formatDate(date: string | Date | undefined | null): string {
  if (!date) return '—';
  const d = new Date(date);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(date: string | Date | undefined | null): string {
  if (!date) return '—';
  const d = new Date(date);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeDate(date: string | Date | undefined | null): string {
  if (!date) return '—';
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return formatDate(date);
}

export function isOverdue(date: string | Date | undefined | null): boolean {
  if (!date) return false;
  return new Date(date) < new Date();
}

// ==========================================
// Currency Formatting
// ==========================================
export function formatCurrency(
  amount: number, 
  currency: string = 'GHS',
  showDecimals: boolean = true
): string {
  const formatter = new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency,
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });
  return formatter.format(amount);
}

export function formatCompactCurrency(amount: number, currency: string = 'GHS'): string {
  if (amount >= 1000000) {
    return `${currency} ${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `${currency} ${(amount / 1000).toFixed(1)}K`;
  }
  return formatCurrency(amount, currency, false);
}

// ==========================================
// Number Formatting
// ==========================================
export function formatPercentage(value: number | undefined | null): string {
  if (value === undefined || value === null) return '—';
  return `${value}%`;
}

export function formatNumber(value: number | undefined | null): string {
  if (value === undefined || value === null) return '—';
  return new Intl.NumberFormat('en-GH').format(value);
}

// ==========================================
// Status Badge Helpers
// ==========================================
export type StatusBadgeVariant = 
  | 'draft' 
  | 'pending' 
  | 'approved' 
  | 'rejected' 
  | 'overdue' 
  | 'paid'
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'delayed'
  | 'blocked'
  | 'submitted'
  | 'implemented'
  | 'invoiced'
  | 'part_paid'
  | 'not_due'
  | 'due'
  | 'revision_requested'
  | 'expired'
  | 'planning'
  | 'active'
  | 'on_hold'
  | 'archived'
  | 'published';

const statusBadgeStyles: Record<StatusBadgeVariant, string> = {
  // Decision statuses
  draft: 'bg-gray-100 text-gray-700',
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  revision_requested: 'bg-orange-100 text-orange-800',
  expired: 'bg-gray-200 text-gray-600',
  
  // Variation statuses
  submitted: 'bg-amber-100 text-amber-800',
  implemented: 'bg-blue-100 text-blue-800',
  invoiced: 'bg-purple-100 text-purple-800',
  
  // Payment statuses
  paid: 'bg-emerald-100 text-emerald-800',
  overdue: 'bg-orange-100 text-orange-800',
  part_paid: 'bg-yellow-100 text-yellow-800',
  not_due: 'bg-gray-100 text-gray-600',
  due: 'bg-amber-100 text-amber-800',
  
  // Stage statuses
  not_started: 'bg-gray-100 text-gray-500',
  in_progress: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  delayed: 'bg-orange-100 text-orange-800',
  blocked: 'bg-red-100 text-red-800',
  
  // Project statuses
  planning: 'bg-gray-100 text-gray-600',
  active: 'bg-green-100 text-green-800',
  on_hold: 'bg-orange-100 text-orange-800',
  archived: 'bg-gray-200 text-gray-600',

  // Site report statuses
  published: 'bg-green-100 text-green-800',
};

export function getStatusBadgeClass(status: StatusBadgeVariant): string {
  return statusBadgeStyles[status] || 'bg-gray-100 text-gray-700';
}

export function formatStatus(status: string): string {
  return status
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// ==========================================
// Priority Helpers
// ==========================================
export type PriorityVariant = 'low' | 'normal' | 'high' | 'critical';

const priorityStyles: Record<PriorityVariant, string> = {
  low: 'bg-gray-100 text-gray-600',
  normal: 'bg-blue-100 text-blue-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
};

export function getPriorityBadgeClass(priority: PriorityVariant): string {
  return priorityStyles[priority] || priorityStyles.normal;
}

// ==========================================
// Health Score Calculation
// ==========================================
export function calculateHealthScore(
  pendingDecisions: number = 0,
  pendingVariations: number = 0,
  overduePayments: number = 0,
  overdueStages: number = 0
): HealthScoreBreakdown {
  const base = 100;
  const deductions = {
    pendingDecisions: pendingDecisions * 5,
    pendingVariations: pendingVariations * 10,
    overduePayments: overduePayments * 15,
    overdueStages: overdueStages * 5,
  };
  
  return {
    base,
    ...deductions,
    total: Math.max(0, base - Object.values(deductions).reduce((a, b) => a + b, 0)),
  };
}

export function getHealthScoreColor(score: number): string {
  if (score >= 80) return 'text-success';
  if (score >= 60) return 'text-warning';
  return 'text-danger';
}

export function getHealthScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-green-100';
  if (score >= 60) return 'bg-amber-100';
  return 'bg-red-100';
}

// ==========================================
// Reference Number Generation
// ==========================================
export function generateRefNo(prefix: string, number: number): string {
  return `${prefix}-${String(number).padStart(4, '0')}`;
}

// ==========================================
// Text Helpers
// ==========================================
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function pluralize(count: number, singular: string, plural?: string): string {
  if (count === 1) return singular;
  return plural || singular + 's';
}

// ==========================================
// Validation Helpers
// ==========================================
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 8;
}

// ==========================================
// Array Helpers
// ==========================================
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const groupKey = String(item[key]);
    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(item);
    return groups;
  }, {} as Record<string, T[]>);
}

export function sortByDate<T extends { created_at?: string; createdAt?: string }>(
  array: T[], 
  ascending: boolean = false
): T[] {
  return [...array].sort((a, b) => {
    const dateA = new Date(a.created_at || a.createdAt || '').getTime();
    const dateB = new Date(b.created_at || b.createdAt || '').getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
}
