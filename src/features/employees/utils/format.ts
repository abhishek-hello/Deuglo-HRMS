import type { EmployeeStatus } from '../types/employee.types';

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
}

const avatarPalette = [
  { bg: '#EEF2FF', fg: '#4338CA' },
  { bg: '#FEF3C7', fg: '#92400E' },
  { bg: '#DCFCE7', fg: '#166534' },
  { bg: '#FCE7F3', fg: '#9D174D' },
  { bg: '#E0F2FE', fg: '#075985' },
  { bg: '#F3E8FF', fg: '#6B21A8' },
];

export function avatarColors(seed: string): { bg: string; fg: string } {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return avatarPalette[h % avatarPalette.length] as { bg: string; fg: string };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export interface StatusBadgeProps {
  label: string;
  dot: string;
  bg: string;
  fg: string;
}

const STATUS_BADGE: Record<EmployeeStatus, StatusBadgeProps> = {
  active: { label: 'Active', dot: '#10B981', bg: '#D1FAE5', fg: '#065F46' },
  on_leave: { label: 'On Leave', dot: '#6366F1', bg: '#EEF2FF', fg: '#3730A3' },
  onboarding: { label: 'Onboarding', dot: '#F59E0B', bg: '#FEF3C7', fg: '#92400E' },
  archived: { label: 'Archived', dot: '#94A3B8', bg: '#F1F5F9', fg: '#475569' },
};

export function statusBadgeProps(status: EmployeeStatus): StatusBadgeProps {
  return STATUS_BADGE[status];
}

export function formatRange(page: number, pageSize: number, total: number): string {
  if (total === 0) return 'No results';
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  return `Showing ${start.toLocaleString()}-${end.toLocaleString()} of ${total.toLocaleString()}`;
}
