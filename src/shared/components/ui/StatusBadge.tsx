import type { EmployeeStatus } from '@/src/features/employees/types/employee.types';
import { statusBadgeProps } from '@/src/features/employees/utils/format';

export function StatusBadge({ status }: { status: EmployeeStatus }): JSX.Element {
  const { label, dot, bg, fg } = statusBadgeProps(status);
  return (
    <span
      className='inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium'
      style={{ backgroundColor: bg, color: fg }}
    >
      <span className='h-1.5 w-1.5 rounded-full' style={{ backgroundColor: dot }} />
      {label}
    </span>
  );
}
